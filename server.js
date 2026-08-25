import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();

//middleware

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
  res.send('Server is working!');
});


// auth routes

import authRoutes from './routes/auth.js';
app.use ('/api/auth', authRoutes);

//event routes

import eventRoutes from './routes/events.js';
app.use ('/api/events', eventRoutes);

//attendance routes
import attendanceRoutes from './routes/attendance.js';
app.use ('/api/attendances', attendanceRoutes);

//error handling

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

//start server

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
