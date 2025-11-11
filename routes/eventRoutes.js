const express = require("express");
const eventController = require("../controllers/eventController");

const router = express.Router();

router.get("/by-day", eventController.getEventsByDay);
router.get("/next-by-league/:leagueId", eventController.getNextLeagueEvents);
router.get("/past-by-league/:leagueId", eventController.getPastLeagueEvents);
router.get("/details/:eventId", eventController.getEventDetails);
router.get("/stats/:eventId", eventController.getEventStats);
router.get("/lineup/:eventId", eventController.getEventLineup);
router.get("/tv/:eventId", eventController.getEventTV);
router.get("/results/:eventId", eventController.getEventResults);

module.exports = router;
