const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5000'], // Allow Vite and local routing
  credentials: true
}));
app.use(express.json());

// Establish Database Connection and set App Context
const startServer = async () => {
  const dbConnected = await connectDB();
  app.set('dbConnected', dbConnected);

  // Define API Routes
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/messages', require('./routes/messages'));

  // Base API route check
  app.get('/api/status', (req, res) => {
    res.json({
      status: 'online',
      database: dbConnected ? 'connected' : 'running in demo mode (in-memory)',
      googleAuth: !!process.env.GOOGLE_CLIENT_ID ? 'configured' : 'not configured (using mock login)'
    });
  });

  // Serve static assets in production if needed
  if (process.env.NODE_ENV === 'production') {
    const path = require('path');
    app.use(express.static(path.join(__dirname, '../frontend/dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, '../frontend', 'dist', 'index.html'));
    });
  }

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`\x1b[36m%s\x1b[0m`, `🚀 Server running on port ${PORT}`);
    if (!dbConnected) {
      console.log('\x1b[33m%s\x1b[0m', '💾 Local Demo Mode Active. MongoDB connection is bypassed.');
    }
  });
};

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
