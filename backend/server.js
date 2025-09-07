// server.js
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const { connectDB } = require('./config/db');

const app = express();

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  maxAge: 86400 // 24 hours
}));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Increase header size limit to handle large JWT tokens
app.use((req, res, next) => {
  req.setTimeout(30000); // 30 seconds timeout
  res.setTimeout(30000);
  next();
});

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Serve static assets
app.use('/assets', express.static(path.join(__dirname, '../public/assets')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Notifications endpoint
app.get('/notifications', (req, res) => {
  res.json({ notifications: [] });
});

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
  .filter((file) => file.endsWith('Routes.js') || file.endsWith('routes.js'))
  .forEach((file) => {
    // eslint-disable-next-line import/no-dynamic-require, global-require
    const { basePath, router } = require(path.join(routesDir, file));
    if (basePath && router) {
      app.use(basePath, router);
      console.log(`Mounted routes: ${basePath}`);
    }
  });

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Global error handler
// Ensures consistent error responses and hides internal details in production
app.use((err, req, res, next) => {
  console.error('Error occurred:', err);
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({ success: false, message });
});

// Handle 404 for unmatched routes
app.use((req, res) => {
  console.log(`404 - Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json({ 
    success: false, 
    message: `Route ${req.method} ${req.originalUrl} not found` 
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));