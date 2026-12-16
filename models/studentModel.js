const db = require('../config/db');

function createStudent({ name, email, age }) {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const numericAge = Number(age);

  const stmt = db.prepare('INSERT INTO students (name, email, age) VALUES (?, ?, ?)');
  const result = stmt.run(cleanName, cleanEmail, numericAge);

  return {
    id: Number(result.lastInsertRowid),
    name: cleanName,
    email: cleanEmail,
    age: numericAge,
  };
}

function getAllStudents() {
  const stmt = db.prepare('SELECT id, name, email, age, created_at FROM students ORDER BY id ASC');
  return stmt.all();
}

function getStudentById(id) {
  const stmt = db.prepare('SELECT id, name, email, age, created_at FROM students WHERE id = ?');
  return stmt.get(id);
}

function updateStudentById(id, { name, email, age }) {
  const stmt = db.prepare('UPDATE students SET name = ?, email = ?, age = ? WHERE id = ?');
  const result = stmt.run(name.trim(), email.trim().toLowerCase(), Number(age), id);
  return Number(result.changes);
}

function deleteStudentById(id) {
  const stmt = db.prepare('DELETE FROM students WHERE id = ?');
  const result = stmt.run(id);
  return Number(result.changes);
}

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudentById,
  deleteStudentById,
};