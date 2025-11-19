const express = require('express');
const router = express.Router();
const { google } = require('googleapis');
const multer = require('multer');
const fs = require('fs');
const path = require('path');

const upload = multer({ dest: 'uploads/' });

const SCOPES = ['https://www.googleapis.com/auth/drive.file'];

function getAuthClient() {
  if (!process.env.GOOGLE_CLIENT_ID || !process.env.GOOGLE_CLIENT_SECRET) {
    return null;
  }

  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    process.env.GOOGLE_REDIRECT_URI || 'http://localhost:5000/api/drive/callback'
  );

  if (process.env.GOOGLE_REFRESH_TOKEN) {
    oauth2Client.setCredentials({
      refresh_token: process.env.GOOGLE_REFRESH_TOKEN
    });
  }

  return oauth2Client;
}

router.get('/auth-url', (req, res) => {
  const auth = getAuthClient();
  if (!auth) {
    return res.status(500).json({ error: 'Google credentials not configured' });
  }

  const authUrl = auth.generateAuthUrl({
    access_type: 'offline',
    scope: SCOPES,
  });

  res.json({ url: authUrl });
});

router.get('/callback', async (req, res) => {
  const { code } = req.query;
  const auth = getAuthClient();

  try {
    const { tokens } = await auth.getToken(code);
    res.json({ 
      message: 'Authentication successful', 
      refresh_token: tokens.refresh_token,
      instructions: 'Add this refresh_token to your .env file as GOOGLE_REFRESH_TOKEN'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/upload', upload.single('file'), async (req, res) => {
  const auth = getAuthClient();
  if (!auth) {
    return res.status(500).json({ error: 'Google Drive not configured. Please set up credentials in .env file.' });
  }

  try {
    const drive = google.drive({ version: 'v3', auth });
    const { category, description } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileMetadata = {
      name: file.originalname,
      parents: []
    };

    const media = {
      mimeType: file.mimetype,
      body: fs.createReadStream(file.path)
    };

    const response = await drive.files.create({
      resource: fileMetadata,
      media: media,
      fields: 'id, name, webViewLink, size, mimeType'
    });

    fs.unlinkSync(file.path);

    res.json({
      success: true,
      file: {
        id: response.data.id,
        name: response.data.name,
        url: response.data.webViewLink,
        size: response.data.size,
        mimeType: response.data.mimeType
      }
    });
  } catch (error) {
    if (req.file && req.file.path) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ error: error.message });
  }
});

router.get('/list/:folderId?', async (req, res) => {
  const auth = getAuthClient();
  if (!auth) {
    return res.status(500).json({ error: 'Google Drive not configured' });
  }

  try {
    const drive = google.drive({ version: 'v3', auth });
    const { folderId } = req.params;

    let query = "trashed=false";
    if (folderId) {
      query += ` and '${folderId}' in parents`;
    }

    const response = await drive.files.list({
      q: query,
      fields: 'files(id, name, mimeType, size, createdTime, modifiedTime, webViewLink)',
      pageSize: 100,
      orderBy: 'modifiedTime desc'
    });

    res.json({ files: response.data.files });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/download/:fileId', async (req, res) => {
  const auth = getAuthClient();
  if (!auth) {
    return res.status(500).json({ error: 'Google Drive not configured' });
  }

  try {
    const drive = google.drive({ version: 'v3', auth });
    const { fileId } = req.params;

    const file = await drive.files.get({
      fileId: fileId,
      fields: 'name, mimeType'
    });

    const response = await drive.files.get(
      { fileId: fileId, alt: 'media' },
      { responseType: 'stream' }
    );

    res.setHeader('Content-Type', file.data.mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${file.data.name}"`);
    response.data.pipe(res);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.delete('/:fileId', async (req, res) => {
  const auth = getAuthClient();
  if (!auth) {
    return res.status(500).json({ error: 'Google Drive not configured' });
  }

  try {
    const drive = google.drive({ version: 'v3', auth });
    const { fileId } = req.params;

    await drive.files.delete({ fileId: fileId });
    res.json({ message: 'File deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
