// server.js
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const { connectDB } = require('./config/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// DB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tale_global';
connectDB(MONGODB_URI).catch((err) => {
  console.error('Local MongoDB connection failed:', err.message);
  console.log('Please start MongoDB service or set MONGODB_URI in .env file');
  process.exit(1);
});

// Dynamic route mounting: each route file exports { basePath, router }
const routesDir = path.join(__dirname, 'routes');
fs.readdirSync(routesDir)
  .filter((file) => file.endsWith('Routes.js'))
  .forEach((file) => {
    // eslint-disable-next-line import/no-dynamic-require, global-require
    const { basePath, router } = require(path.join(routesDir, file));
    if (basePath && router) {
      app.use(basePath, router);
      console.log(`Mounted routes: ${basePath}`);
    }
  });

// Global error handler
// Ensures consistent error responses and hides internal details in production
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({ success: false, message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));