const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(cors());

// In-memory storage (you can later replace with database)
let activities = [];
let goals = { steps: 10000, calories: 2000 };

// API routes
app.get('/api/activities', (req, res) => {
  res.json(activities);
});

app.post('/api/activities', (req, res) => {
  const activity = req.body;
  activities.push(activity);
  res.json({ message: 'Activity added!', activity });
});

app.get('/api/goals', (req, res) => {
  res.json(goals);
});

app.post('/api/goals', (req, res) => {
  goals = req.body;
  res.json({ message: 'Goals updated!', goals });
});

// ✅ Serve frontend (important for Render!)
app.use(express.static(path.join(__dirname, 'frontend')));

// For React/SPA or direct navigation
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
