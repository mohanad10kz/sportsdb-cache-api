const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
require("dotenv").config();
require("./config/redisClient"); // To initialize redis connection

const leagueRoutes = require("./routes/leagueRoutes");
const teamRoutes = require("./routes/teamRoutes");
const playerRoutes = require("./routes/playerRoutes");
const eventRoutes = require("./routes/eventRoutes"); // Import the new event routes

const app = express();

// Middleware
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      ...helmet.contentSecurityPolicy.getDefaultDirectives(),
      "default-src": ["'self'"],
      "connect-src": ["'self'", "http://localhost:3000"],
    },
  })
);
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1/leagues", leagueRoutes);
app.use("/api/v1/teams", teamRoutes);
app.use("/api/v1", playerRoutes);
app.use("/api/v1/events", eventRoutes); // Use the new event routes

// Health check route
app.get("/", (req, res) => {
  res.send("TheSportsDB API Caching Server is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
