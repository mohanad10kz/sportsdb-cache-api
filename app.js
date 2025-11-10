const express = require('express');
const cors = require('cors');
require('dotenv').config();
require('./config/redisClient'); // To initialize redis connection

const leagueRoutes = require('./routes/leagueRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/leagues', leagueRoutes);

// Health check route
app.get('/', (req, res) => {
  res.send('TheSportsDB API Caching Server is running!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
