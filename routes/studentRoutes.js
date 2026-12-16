const express = require('express');
const router = express.Router();
const controller = require('../controllers/studentController');
const validateStudent = require('../middleware/validateStudent');

router.post('/', validateStudent, controller.addStudent);
router.get('/', controller.fetchAllStudents);
router.get('/:id', controller.fetchStudentById);
router.put('/:id', validateStudent, controller.editStudent);
router.delete('/:id', controller.removeStudent);

module.exports = router;