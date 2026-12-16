const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const dbPath = process.env.DB_PATH || './data/students.db';
const resolvedPath = path.resolve(dbPath);
const dirName = path.dirname(resolvedPath);

if (!fs.existsSync(dirName)) {
  fs.mkdirSync(dirName, { recursive: true });
}

const db = new DatabaseSync(resolvedPath);
console.log('Connected to SQLite database at:', resolvedPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    age INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;