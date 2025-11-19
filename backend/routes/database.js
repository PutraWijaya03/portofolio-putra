const express = require('express');
const router = express.Router();
const db = require('../database');

router.get('/', (req, res) => {
  const { category, search } = req.query;
  let query = 'SELECT * FROM documents WHERE 1=1';
  const params = [];

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  if (search) {
    query += ' AND (name LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY upload_date DESC';

  db.all(query, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

router.get('/categories', (req, res) => {
  db.all('SELECT * FROM categories ORDER BY name', (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

router.get('/stats', (req, res) => {
  const query = `
    SELECT 
      category,
      COUNT(*) as count,
      SUM(file_size) as total_size
    FROM documents
    GROUP BY category
  `;

  db.all(query, (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});

router.post('/', (req, res) => {
  const { name, category, file_type, file_size, drive_id, drive_url, description } = req.body;

  const query = `
    INSERT INTO documents (name, category, file_type, file_size, drive_id, drive_url, description)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [name, category, file_type, file_size, drive_id, drive_url, description], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ id: this.lastID, message: 'Document added successfully' });
  });
});

router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { name, category, description } = req.body;

  const query = `
    UPDATE documents 
    SET name = ?, category = ?, description = ?, last_modified = CURRENT_TIMESTAMP
    WHERE id = ?
  `;

  db.run(query, [name, category, description, id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Document updated successfully' });
  });
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.run('DELETE FROM documents WHERE id = ?', [id], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json({ message: 'Document deleted successfully' });
  });
});

module.exports = router;
