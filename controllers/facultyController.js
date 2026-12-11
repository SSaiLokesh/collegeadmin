const Faculty = require('../models/Faculty');
const makeController = require('./recordController');
module.exports = makeController(Faculty, 'facultyId', ['facultyId', 'firstName', 'lastName', 'email', 'department', 'designation']);
