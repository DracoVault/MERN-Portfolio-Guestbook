const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoURI = process.env.MONGO_URI;
  if (!mongoURI) {
    console.warn('\x1b[33m%s\x1b[0m', '⚠️ WARNING: MONGO_URI is not defined in environment variables.');
    console.warn('\x1b[33m%s\x1b[0m', '💾 Server will run in Demo Mode using an in-memory mock database.');
    return false;
  }

  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`\x1b[32m%s\x1b[0m`, `🔌 MongoDB Connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`\x1b[31m%s\x1b[0m`, `❌ MongoDB Connection Error: ${error.message}`);
    console.warn('\x1b[33m%s\x1b[0m', '💾 Falling back to Demo Mode using an in-memory mock database.');
    return false;
  }
};

module.exports = connectDB;
