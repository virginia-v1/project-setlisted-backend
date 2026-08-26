//Loading the environment variables from .env //

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();

// middleware - needs to be before the routes.
// cors() - allows frontend to make requests to server


app.use(cors());
app.use(express.json());

// connects to MongoDB through Mongoose and gives feedback on whether it's connected or there's an error
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err))

//Test route to check if server if working

app.get('/', (req, res) => {
  res.send('Server is working!');
});


// auth routes : signup, login and verify

import authRoutes from './routes/auth.js';
app.use ('/api/auth', authRoutes);

//event routes : browsing the events (Read Only for Users)

import eventRoutes from './routes/events.js';
app.use ('/api/events', eventRoutes);

//attendance routes : includes full CRUD for the person's event list
import attendanceRoutes from './routes/attendance.js';
app.use ('/api/attendances', attendanceRoutes);

//error handling - the centralized handler that catches errors from any route
//has to be the last thing after the routes

app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ message: err.message || 'Server error' });
});

//starting server

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
