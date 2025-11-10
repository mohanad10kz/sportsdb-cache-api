const express = require("express");
const {
  getTeamDetails,
  getTeamPlayers,
} = require("../controllers/teamController.js");

const router = express.Router();

// GET /api/v1/teams/:id (الميزة الرابعة)
router.get("/:id", getTeamDetails);

// GET /api/v1/teams/:id/players (الميزة الخامسة)
router.get("/:id/players", getTeamPlayers);

module.exports = router;
