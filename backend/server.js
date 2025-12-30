const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectDB = require('./database/db');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: ['https://aganitha-task-sooty.vercel.app'],
}));
app.use(express.json());

// Health check
app.get('/api/healthz', async (req, res) => {
  try {
    await mongoose.connection.db.admin().ping();
    res.json({ ok: true });
  } catch (error) {
    res.status(500).json({ ok: false });
  }
});

// Routes
app.use('/api/pastes', require('./routes/api/pasteRoutes'));
app.use('/p', require('./routes/view/pasteRoutes'));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});