const studentModel = require('../models/studentModel');

function parseId(rawId) {
  // Sudhu porno-sonkhya ID (jemon "1", "2") allow korbe
  if (!/^\d+$/.test(String(rawId))) {
    return null;
  }
  const id = Number(rawId);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

function isUniqueEmailError(err) {
  if (!err) return false;
  const codeMatch = err.code === 'SQLITE_CONSTRAINT' || err.code === 'SQLITE_CONSTRAINT_UNIQUE';
  const msgMatch = typeof err.message === 'string' && err.message.includes('UNIQUE constraint failed');
  return codeMatch || msgMatch;
}

function addStudent(req, res, next) {
  try {
    const { name, email, age } = req.body;
    const created = studentModel.createStudent({ name, email, age });
    return res.status(201).json({
      message: 'Student created successfully',
      data: created,
    });
  } catch (err) {
    if (isUniqueEmailError(err)) {
      return res.status(409).json({ error: 'A student with this email already exists.' });
    }
    return next(err);
  }
}

function fetchAllStudents(req, res, next) {
  try {
    const students = studentModel.getAllStudents();
    return res.status(200).json({
      count: students.length,
      data: students,
    });
  } catch (err) {
    return next(err);
  }
}

function fetchStudentById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }

    const student = studentModel.getStudentById(id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    return res.status(200).json({ data: student });
  } catch (err) {
    return next(err);
  }
}

function editStudent(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }

    const existing = studentModel.getStudentById(id);
    if (!existing) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    const { name, email, age } = req.body;
    studentModel.updateStudentById(id, { name, email, age });
    const updated = studentModel.getStudentById(id);

    return res.status(200).json({
      message: 'Student updated successfully',
      data: updated,
    });
  } catch (err) {
    if (isUniqueEmailError(err)) {
      return res.status(409).json({ error: 'A student with this email already exists.' });
    }
    return next(err);
  }
}

function removeStudent(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: 'Invalid student ID.' });
    }

    const changes = studentModel.deleteStudentById(id);
    if (changes === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }

    return res.status(200).json({ message: 'Student deleted successfully' });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  addStudent,
  fetchAllStudents,
  fetchStudentById,
  editStudent,
  removeStudent,
};