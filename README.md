# Sistem Arsip Dokumen Google Drive

Aplikasi web untuk mengelola dan mengarsipkan dokumen secara otomatis dengan integrasi Google Drive.

## 📋 Fitur

- ✅ Dashboard dengan statistik dan visualisasi data
- ✅ Upload dokumen ke Google Drive
- ✅ Manajemen 7 kategori dokumen:
  - CRM Paket 2 dan 3
  - Sosialisasi
  - Koordinasi
  - Joint Venture
  - MoM (Minutes of Meeting)
  - MoE (Memorandum of Exchange)
  - Persil Pipe
- ✅ Pencarian dan filter dokumen
- ✅ Database lokal untuk metadata
- ✅ Integrasi penuh dengan Google Drive API
- ✅ UI modern dan responsif dengan Tailwind CSS

## 🛠️ Teknologi

**Backend:**
- Node.js + Express.js
- SQLite3 untuk database
- Google Drive API
- Multer untuk file upload

**Frontend:**
- React + Vite
- Tailwind CSS
- Recharts untuk visualisasi
- Axios untuk HTTP requests

## 📦 Instalasi

### 1. Clone atau Download Project

```bash
cd /vercel/sandbox
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Buat file `.env` di folder `backend`:

```env
PORT=5000

GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:5000/api/drive/callback
GOOGLE_REFRESH_TOKEN=your_refresh_token_here
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

## 🔐 Setup Google Drive API

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih yang sudah ada
3. Aktifkan **Google Drive API** di Library
4. Buat **OAuth 2.0 credentials** (Web application)
5. Tambahkan Authorized redirect URI: `http://localhost:5000/api/drive/callback`
6. Copy **Client ID** dan **Client Secret** ke file `.env`
7. Jalankan backend server
8. Buka aplikasi dan masuk ke tab "Setup Drive"
9. Klik "Generate Auth URL" dan ikuti instruksi untuk mendapatkan refresh token
10. Tambahkan refresh token ke file `.env`
11. Restart backend server

## 🚀 Menjalankan Aplikasi

### Terminal 1 - Backend Server

```bash
cd backend
npm start
```

Server akan berjalan di `http://localhost:5000`

### Terminal 2 - Frontend Development Server

```bash
cd frontend
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

## 📖 Cara Penggunaan

1. **Dashboard**: Lihat statistik dan overview semua dokumen
2. **Dokumen**: Browse, cari, dan filter dokumen yang sudah diupload
3. **Upload**: Upload dokumen baru ke Google Drive dengan kategori tertentu
4. **Setup Drive**: Konfigurasi integrasi Google Drive API

## 📁 Struktur Project

```
/vercel/sandbox/
├── backend/
│   ├── server.js           # Express server
│   ├── database.js         # SQLite setup
│   ├── routes/
│   │   ├── database.js     # CRUD endpoints
│   │   └── drive.js        # Google Drive endpoints
│   ├── uploads/            # Temporary upload folder
│   ├── .env.example        # Environment variables template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── DocumentList.jsx
│   │   │   ├── UploadForm.jsx
│   │   │   └── DriveSetup.jsx
│   │   ├── App.jsx
│   │   └── index.css
│   ├── index.html
│   └── package.json
└── README.md
```

## 🔧 API Endpoints

### Documents
- `GET /api/documents` - Get all documents (with optional filters)
- `GET /api/documents/categories` - Get all categories
- `GET /api/documents/stats` - Get statistics
- `POST /api/documents` - Add new document metadata
- `PUT /api/documents/:id` - Update document
- `DELETE /api/documents/:id` - Delete document

### Google Drive
- `GET /api/drive/auth-url` - Get OAuth URL
- `GET /api/drive/callback` - OAuth callback
- `POST /api/drive/upload` - Upload file to Drive
- `GET /api/drive/list/:folderId?` - List files from Drive
- `GET /api/drive/download/:fileId` - Download file
- `DELETE /api/drive/:fileId` - Delete file from Drive

## 🎨 Screenshots

Dashboard menampilkan:
- Total dokumen, kategori, dan ukuran file
- Bar chart dokumen per kategori
- Pie chart distribusi dokumen
- Daftar lengkap semua kategori dengan statistik

## 📝 Catatan

- Database SQLite akan dibuat otomatis saat pertama kali menjalankan backend
- File yang diupload akan disimpan sementara di folder `uploads/` sebelum dikirim ke Google Drive
- Pastikan port 5000 (backend) dan 5173 (frontend) tidak digunakan aplikasi lain
- Untuk production, gunakan environment variables yang aman dan jangan commit file `.env`

## 🤝 Kontribusi

Dibuat oleh Putra Wijaya Tua Tamba untuk keperluan manajemen arsip dokumen.

## 📄 Lisensi

MIT License
