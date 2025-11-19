const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'documents.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS documents (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      file_type TEXT,
      file_size INTEGER,
      drive_id TEXT,
      drive_url TEXT,
      upload_date DATETIME DEFAULT CURRENT_TIMESTAMP,
      last_modified DATETIME DEFAULT CURRENT_TIMESTAMP,
      description TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT,
      folder_id TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  const categories = [
    { name: 'CRM Paket 2 dan 3', description: 'Press release paket 2 dan 3', folder_id: null },
    { name: 'Sosialisasi', description: 'Dokumen sosialisasi', folder_id: null },
    { name: 'Koordinasi', description: 'Dokumen koordinasi', folder_id: null },
    { name: 'Joint Venture', description: 'Dokumen joint venture', folder_id: null },
    { name: 'MoM', description: 'Minutes of Meeting', folder_id: null },
    { name: 'MoE', description: 'Memorandum of Exchange', folder_id: null },
    { name: 'Persil Pipe', description: 'Dokumen Persil Pipe', folder_id: null }
  ];

  const stmt = db.prepare('INSERT OR IGNORE INTO categories (name, description, folder_id) VALUES (?, ?, ?)');
  categories.forEach(cat => {
    stmt.run(cat.name, cat.description, cat.folder_id);
  });
  stmt.finalize();
});

module.exports = db;
