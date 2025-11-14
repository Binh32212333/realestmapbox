const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// CORS configuration
const getCorsOrigin = () => {
  if (process.env.FRONTEND_URL) {
    return process.env.FRONTEND_URL;
  }
  if (process.env.CORS_ORIGIN) {
    // Handle comma-separated origins
    return process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim());
  }
  // Default origins for development
  return [
    'http://localhost:5173',
    'http://localhost:4173',
    'https://lamag.vn',
    'https://www.lamag.vn',
  ];
};

const corsOptions = {
  origin: getCorsOrigin(),
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api', routes);

app.use(errorHandler.notFound);
app.use(errorHandler.generic);

module.exports = app;

