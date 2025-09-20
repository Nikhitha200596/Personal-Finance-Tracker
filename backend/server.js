// Load environment variables
const dotenv = require('dotenv');
const result = dotenv.config();

if (result.error) {
  console.error('Failed to load .env file:', result.error);
  process.exit(1);
}

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const txRoutes = require('./routes/transactions');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Debug: check if env vars are loaded
console.log('MONGO_URI:', process.env.MONGO_URI);
console.log('PORT:', process.env.PORT);

// Validate essential env variables
if (!process.env.MONGO_URI) {
  console.error('Error: MONGO_URI is not set in .env');
  process.exit(1);
}

// Connect to MongoDB
connectDB(process.env.MONGO_URI);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/transactions', txRoutes);

// Test route
app.get('/', (req, res) => res.send('Personal Finance Tracker API'));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
