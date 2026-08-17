const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.post('/api/admissions', (req, res) => {
  const { name, phone, preferredLanguage, course } = req.body;
  // Save student to MongoDB via Mongoose model
  res.status(201).json({ success: true, message: 'Student registered successfully!' });
});

app.listen(5000, () => console.log('Backend running on port 5000'));