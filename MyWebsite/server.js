const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Temporary database (array me data store karne ke liye)
let contacts = [];

// Test route
app.get('/', (req, res) => {
  res.send('Server is running');
});

// ✅ POST /contact (data save karne ke liye)
app.post('/contact', (req, res) => {
  const { name, email, phone, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, msg: 'Required fields missing' });
  }

  const newContact = { name, email, phone, message };
  contacts.push(newContact);

  console.log('New contact saved:', newContact);

  res.json({ success: true, msg: 'Message received successfully!', data: newContact });
});

// ✅ GET /contact (data dekhne ke liye)
app.get('/contact', (req, res) => {
  res.json({ success: true, data: contacts });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
