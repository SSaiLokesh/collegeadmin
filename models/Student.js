const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true, trim: true, uppercase: true },
  firstName: { type: String, required: true, trim: true, maxlength: 50 },
  lastName: { type: String, trim: true, maxlength: 50, default: '' },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, trim: true, default: '' },
  department: { type: String, required: true, trim: true },
  course: { type: String, trim: true, default: '' },
  year: { type: Number, min: 1, max: 6, required: true },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
