const express = require("express");
const cors = require("cors");
const path = require("path");
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Serve frontend files
app.use(express.static(path.join(__dirname, "frontend")));

// In-memory storage
let activities = [];
let goals = { calories: null, duration: null };

// API routes
app.post("/api/activities", (req, res) => {
  const { type, duration, calories } = req.body;
  if (!type || !duration || !calories)
    return res.status(400).json({ error: "All fields required" });

  const newActivity = {
    id: activities.length + 1,
    type,
    duration: parseInt(duration),
    calories: parseInt(calories),
    date: new Date()
  };
  activities.push(newActivity);
  res.json(newActivity);
});

app.get("/api/activities", (req, res) => {
  res.json(activities.sort((a, b) => b.date - a.date));
});

app.delete("/api/activities/:id", (req, res) => {
  const id = parseInt(req.params.id);
  activities = activities.filter(a => a.id !== id);
  res.json({ message: "Deleted", id });
});

app.post("/api/goals", (req, res) => {
  const { calories, duration } = req.body;
  goals.calories = calories ? parseInt(calories) : null;
  goals.duration = duration ? parseInt(duration) : null;
  res.json(goals);
});

app.get("/api/goals", (req, res) => {
  res.json(goals);
});

// Catch-all route: serve index.html
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
