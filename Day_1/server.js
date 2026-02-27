// Day 1: Basic Express Server Setup
const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Basic Routes
app.get('/', (req, res) => {
  res.send('Welcome to Day 1 - Express Server Setup!');
});

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from Express!' });
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
