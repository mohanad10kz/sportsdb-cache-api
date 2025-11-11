const sportsDBService = require("../services/sportsDBService");
const cacheService = require("../services/cacheService");
const { TTL } = require("../utils/constants");

// Helper function to get current date in YYYY-MM-DD format
const getTodayDateString = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getEventsByDay = async (req, res) => {
  console.log("Full Original URL received by server:", req.originalUrl);

  const { date } = req.query;
  console.log("Received date from req.query:", date); // Debug log

  const dateToFetch = date || getTodayDateString(); // Use provided date or default to today's date
  const cacheKey = `events:day:${dateToFetch}`;

  try {
    const events = await cacheService.getOrSetCache(cacheKey, TTL.SHORT, () =>
      sportsDBService.fetchEventsByDay(dateToFetch)
    );

    if (!events || events.events === null) {
      return res
        .status(404)
        .json({ message: "No events found for the specified date." });
    }

    res.json(events);
  } catch (error) {
    console.error("Error in getEventsByDay:", error);
    res
      .status(500)
      .json({
        message: "Failed to retrieve events by day",
        error: error.message,
      });
  }
};

const getNextLeagueEvents = async (req, res) => {
  const { leagueId } = req.params;
  const cacheKey = `events:next:${leagueId}`;

  try {
    const data = await cacheService.getOrSetCache(cacheKey, TTL.STRICT, () =>
      sportsDBService.fetchNextLeagueEvents(leagueId)
    );

    if (data.events === null) {
      return res.status(404).json({ message: "No upcoming events found for this league." });
    }

    res.json(data);
  } catch (error) {
    console.error("Error in getNextLeagueEvents:", error);
    res.status(500).json({
      message: "Failed to retrieve next league events",
      error: error.message,
    });
  }
};

const getPastLeagueEvents = async (req, res) => {
  const { leagueId } = req.params;
  const cacheKey = `events:past:${leagueId}`;

  try {
    const data = await cacheService.getOrSetCache(cacheKey, TTL.STRICT, () =>
      sportsDBService.fetchPastLeagueEvents(leagueId)
    );

    if (data.events === null) {
      return res.status(404).json({ message: "No past events found for this league." });
    }

    res.json(data);
  } catch (error) {
    console.error("Error in getPastLeagueEvents:", error);
    res.status(500).json({
      message: "Failed to retrieve past league events",
      error: error.message,
    });
  }
};

const getEventDetails = async (req, res) => {
  const { eventId } = req.params;
  const cacheKey = `event:details:${eventId}`;

  try {
    const data = await cacheService.getOrSetCache(cacheKey, TTL.STRICT, () =>
      sportsDBService.fetchEventDetails(eventId)
    );

    if (data.events === null) {
      return res.status(404).json({ message: "No details found for this event." });
    }

    res.json(data);
  } catch (error) {
    console.error("Error in getEventDetails:", error);
    throw new Error(`Failed to fetch details for event ${eventId}.`);
  }
};

const getEventStats = async (req, res) => {
  const { eventId } = req.params;
  const cacheKey = `event:stats:${eventId}`;

  try {
    const data = await cacheService.getOrSetCache(cacheKey, TTL.MEDIUM, () =>
      sportsDBService.fetchEventStats(eventId)
    );

    if (data.eventstats === null) {
      return res.status(404).json({ message: "No stats found for this event." });
    }

    res.json(data);
  } catch (error) {
    console.error("Error in getEventStats:", error);
    res.status(500).json({
      message: "Failed to retrieve event stats",
      error: error.message,
    });
  }
};

const getEventLineup = async (req, res) => {
  const { eventId } = req.params;
  const cacheKey = `event:lineup:${eventId}`;

  try {
    const data = await cacheService.getOrSetCache(cacheKey, TTL.MEDIUM, () =>
      sportsDBService.fetchEventLineup(eventId)
    );

    if (data.lineup === null) {
      return res.status(404).json({ message: "No lineup found for this event." });
    }

    res.json(data);
  } catch (error) {
    console.error("Error in getEventLineup:", error);
    res.status(500).json({
      message: "Failed to retrieve event lineup",
      error: error.message,
    });
  }
};

const getEventTV = async (req, res) => {
  const { eventId } = req.params;
  const cacheKey = `event:tv:${eventId}`;

  try {
    const data = await cacheService.getOrSetCache(cacheKey, TTL.MEDIUM, () =>
      sportsDBService.fetchEventTV(eventId)
    );

    if (data.tvevent === null) {
      return res.status(404).json({ message: "No TV broadcasters found for this event." });
    }

    res.json(data);
  } catch (error) {
    console.error("Error in getEventTV:", error);
    res.status(500).json({
      message: "Failed to retrieve event TV broadcasters",
      error: error.message,
    });
  }
};

const getEventResults = async (req, res) => {
  const { eventId } = req.params;
  const cacheKey = `event:results:${eventId}`;

  try {
    const data = await cacheService.getOrSetCache(cacheKey, TTL.MEDIUM, () =>
      sportsDBService.fetchEventResults(eventId)
    );

    if (data.results === null) {
      return res.status(404).json({ message: "No results found for this event." });
    }

    res.json(data);
  } catch (error) {
    console.error("Error in getEventResults:", error);
    res.status(500).json({
      message: "Failed to retrieve event results",
      error: error.message,
    });
  }
};

module.exports = {
  getEventsByDay,
  getNextLeagueEvents,
  getPastLeagueEvents,
  getEventDetails,
  getEventStats,
  getEventLineup,
  getEventTV,
  getEventResults,
};
