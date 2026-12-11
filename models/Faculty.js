const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  facultyId: { type: String, required: true, unique: true, trim: true, uppercase: true },
  firstName: { type: String, required: true, trim: true, maxlength: 50 },
  lastName: { type: String, trim: true, maxlength: 50, default: '' },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, trim: true, default: '' },
  department: { type: String, required: true, trim: true },
  designation: { type: String, required: true, trim: true },
  experience: { type: Number, min: 0, max: 60, default: 0 },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
}, { timestamps: true });

module.exports = mongoose.model('Faculty', facultySchema);
