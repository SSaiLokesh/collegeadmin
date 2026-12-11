require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');
const facultyRoutes = require('./routes/facultyRoutes');

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => res.json({ success: true, message: 'CampusDesk API is running' }));
app.get('/api/dashboard', async (req, res, next) => {
  try {
    const Student = require('./models/Student');
    const Faculty = require('./models/Faculty');
    const [students, faculty, activeStudents, activeFaculty] = await Promise.all([
      Student.countDocuments(), Faculty.countDocuments(),
      Student.countDocuments({ status: 'Active' }), Faculty.countDocuments({ status: 'Active' })
    ]);
    res.json({ success: true, data: { students, faculty, activeStudents, activeFaculty } });
  } catch (error) { next(error); }
});
app.use('/api/students', studentRoutes);
app.use('/api/faculty', facultyRoutes);
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));
app.use((error, req, res, next) => {
  console.error(error.message);
  if (error.code === 11000) return res.status(409).json({ success: false, message: `Duplicate value: ${Object.keys(error.keyValue || {}).join(', ')}` });
  if (error.name === 'ValidationError') return res.status(400).json({ success: false, message: Object.values(error.errors).map(e => e.message).join(', ') });
  res.status(500).json({ success: false, message: 'Server error. Check the backend terminal.' });
});

const PORT = process.env.PORT || 5000;
connectDB().then(() => app.listen(PORT, () => console.log(`CampusDesk running at http://localhost:${PORT}`)))
  .catch(error => { console.error(`Database connection failed: ${error.message}`); process.exit(1); });
