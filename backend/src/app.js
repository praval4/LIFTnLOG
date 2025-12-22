const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const cookieParser = require('cookie-parser');
const app = express();
const userRoutes = require('./routes/user.routes');
const weightRoutes = require('./routes/weight.routes');
const planRoutes = require('./routes/plan.routes');
const workoutRoutes = require('./routes/workout.routes');
const exerciseRoutes = require('./routes/exercise.routes');
const elogRoutes = require('./routes/elog.routes');
const setRoutes = require('./routes/set.routes');

// Middleware
app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.url} from origin: ${req.headers.origin}`);
  next();
});
app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://liftnlog.netlify.app"
  ],
  credentials: true,
}));


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use('/api', userRoutes);
app.use('/api', weightRoutes);
app.use('/api', planRoutes);
app.use('/api', workoutRoutes);
app.use('/api', exerciseRoutes);
app.use('/api', elogRoutes);
app.use('/api', setRoutes);
app.get('/', (req, res) => {
  res.send('API is running...');
});

module.exports = app;
