require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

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

const authRoutes = require ('./routes/auth');
app.use ('/api/auth', authRoutes);

//event routes

const eventRoutes = require ('./routes/events');
app.use ('/api/events', eventRoutes);

//attendance routes

//start server

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
