const express = require('express');
const path = require('path');
const app = express();
const dotenv = require('dotenv');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');

dotenv.config();
require('./config/db');
app.use(morgan('dev'));
// app.use(cors());
app.use(cors({
  origin: process.env.FRONTEND_URL || true,
  credentials: true
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Health Check
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: "Backend is running ..." });
});

// Routes
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/firewall', require('./routes/firewallRoutes'));

// Server Start
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
