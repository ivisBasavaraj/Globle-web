// config/db.js
// MongoDB connection setup using Mongoose
const mongoose = require('mongoose');

let isConnected = false;

async function connectDB(uri) {
  if (isConnected) return mongoose.connection;
  try {
    if (!uri) throw new Error('Missing MongoDB URI. Set MONGODB_URI in your environment.');

    mongoose.set('strictQuery', true);

    await mongoose.connect(uri, {
      dbName: process.env.MONGODB_DB_NAME || undefined,
      // Pool and retry options reasonable for production
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10000,
    });

    isConnected = true;
    console.log('MongoDB connected');
    return mongoose.connection;
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    throw err;
  }
}

module.exports = { connectDB };