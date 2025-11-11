const express = require("express");
const eventController = require("../controllers/eventController");

const router = express.Router();

router.get("/by-day", eventController.getEventsByDay);

module.exports = router;
