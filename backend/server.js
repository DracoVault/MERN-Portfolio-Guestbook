const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: '*', // Allow all origins on Vercel deployment (or customize as needed)
  credentials: true
}));
app.use(express.json());

// Set database status context
app.set('dbConnected', false);

// Establish database connection asynchronously in background
connectDB().then(dbConnected => {
  app.set('dbConnected', dbConnected);
}).catch(err => {
  console.error('Failed to establish database connection in background:', err);
});

// Define API Routes (registered synchronously so they are available immediately)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/messages', require('./routes/messages'));

// Base API route check
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    database: app.get('dbConnected') ? 'connected' : 'running in demo mode (in-memory)',
    googleAuth: !!process.env.GOOGLE_CLIENT_ID ? 'configured' : 'not configured (using mock login)'
  });
});

// Serve static assets in production if not running as serverless function
if (process.env.NODE_ENV === 'production' && process.env.VERCEL !== '1') {
  const path = require('path');
  app.use(express.static(path.join(__dirname, '../frontend/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, '../frontend', 'dist', 'index.html'));
  });
}

// Start HTTP listener only if NOT running as a Vercel Serverless Function
if (process.env.VERCEL !== '1') {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`\x1b[36m%s\x1b[0m`, `🚀 Server running on port ${PORT}`);
  });
}

module.exports = app;
