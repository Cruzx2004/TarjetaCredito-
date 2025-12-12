const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, 'cards.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    masked_number TEXT NOT NULL,
    last4 TEXT NOT NULL,
    exp TEXT NOT NULL,
    token TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`);
  console.log('DB inicializada en', dbPath);
});

db.close();
