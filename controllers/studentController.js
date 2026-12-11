const Student = require('../models/Student');
const makeController = require('./recordController');
module.exports = makeController(Student, 'studentId', ['studentId', 'firstName', 'lastName', 'email', 'department', 'course']);
