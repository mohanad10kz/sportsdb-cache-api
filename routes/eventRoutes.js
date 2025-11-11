const express = require("express");
const eventController = require("../controllers/eventController");

const router = express.Router();

router.get("/by-day", eventController.getEventsByDay);
router.get("/next-by-league/:leagueId", eventController.getNextLeagueEvents);
router.get("/past-by-league/:leagueId", eventController.getPastLeagueEvents);

module.exports = router;
