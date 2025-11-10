const express = require("express");
const { getTeamDetails } = require("../controllers/teamController.js");

const router = express.Router();

// GET /api/v1/teams/:id (الميزة الرابعة)
router.get("/:id", getTeamDetails);

// (مستقبلاً: سنضيف مسارات أخرى هنا مثل /teams/:id/players)

module.exports = router;
