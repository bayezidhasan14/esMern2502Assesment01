require('dotenv').config();
const express = require('express');
const logger = require('./middleware/logger');
const studentRoutes = require('./routes/studentRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Built-in & custom middleware
app.use(express.json());
app.use(logger);

// Health check
app.get('/', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Student REST API is running' });
});

// Student routes
app.use('/api/students', studentRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Central error handler (prevents server crash)
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err.message);
  res.status(500).json({ error: 'Internal server error.' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server listening on http://0.0.0.0:${PORT}`);
});

console.log(app.use)