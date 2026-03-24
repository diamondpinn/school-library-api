const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// MOUNT ROUTES
app.use('/api/authors', require('./routes/authorRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/attendants', require('./routes/attendantRoutes'));
app.use('/api/books', require('./routes/bookRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));