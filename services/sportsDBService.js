const axios = require("axios");
const { BASE_URL } = require("../utils/constants");

// Using the free test API key '3' from TheSportsDB.
// TODO: Replace '3' with your actual SPORTSDB_API_KEY from your .env file once you have a valid one.
const apiKey = "123";

const fetchLeagueDetailsById = async (leagueId) => {
  const url = `${BASE_URL}/${apiKey}/lookupleague.php?id=${leagueId}`;
  // Log a sanitized URL to avoid leaking the key in logs
  console.log(
    `Fetching data from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookupleague.php?id=${leagueId}`
  );

  try {
    const response = await axios.get(url);

    // TheSportsDB API returns { leagues: null } for an ID that doesn't exist.
    // We check for this and return null, which our controller will interpret as a 404.
    if (response.data && response.data.leagues === null) {
      console.warn(
        `No league found for ID: ${leagueId}. The API returned 'leagues: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error("Error fetching from TheSportsDB API:", error.message);
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      // The request was made but no response was received
      console.error("API Request Error:", error.request);
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error("Axios Error:", error.message);
    }
    // Re-throwing the error to be handled by the controller.
    throw new Error("Failed to fetch data from TheSportsDB API");
  }
};

const fetchLeagueStandingsById = async (leagueId, season = "2023-2024") => {
  const url = `${BASE_URL}/${apiKey}/lookuptable.php`;
  console.log(
    `Fetching standings from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookuptable.php?l=${leagueId}&s=${season}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        l: leagueId,
        s: season,
      },
    });

    if (response.data && response.data.table === null) {
      console.warn(
        `No standings found for league ID: ${leagueId} and season: ${season}. The API returned 'table: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching standings from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error("Failed to fetch standings data from TheSportsDB API");
  }
};

const fetchTeamsByLeagueId = async (leagueId) => {
  const url = `${BASE_URL}/${apiKey}/lookup_all_teams.php`;
  console.log(
    `Fetching teams from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookup_all_teams.php?id=${leagueId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: leagueId,
      },
    });

    if (response.data && response.data.teams === null) {
      console.warn(
        `No teams found for league ID: ${leagueId}. The API returned 'teams: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error("Error fetching teams from TheSportsDB API:", error.message);
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error("Failed to fetch teams data from TheSportsDB API");
  }
};

const fetchTeamDetailsById = async (teamId) => {
  const url = `${BASE_URL}/${apiKey}/lookupteam.php`;
  console.log(
    `Fetching team details from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookupteam.php?id=${teamId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: teamId,
      },
    });

    if (response.data && response.data.teams === null) {
      console.warn(
        `No team found for ID: ${teamId}. The API returned 'teams: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching team details from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error("Failed to fetch team details data from TheSportsDB API");
  }
};

const fetchPlayersByTeamId = async (teamId) => {
  const url = `${BASE_URL}/${apiKey}/lookup_all_players.php`;
  console.log(
    `Fetching players from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookup_all_players.php?id=${teamId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: teamId,
      },
    });

    if (response.data && response.data.player === null) {
      console.warn(
        `No players found for team ID: ${teamId}. The API returned 'player: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching players from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error("Failed to fetch players data from TheSportsDB API");
  }
};

const fetchPlayerDetailsById = async (playerId) => {
  const url = `${BASE_URL}/${apiKey}/lookupplayer.php`;
  console.log(
    `Fetching player details from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookupplayer.php?id=${playerId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: playerId,
      },
    });

    if (response.data && response.data.players === null) {
      console.warn(
        `No player found for ID: ${playerId}. The API returned 'players: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching player details from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error("Failed to fetch player details data from TheSportsDB API");
  }
};

const fetchPlayerHonoursById = async (playerId) => {
  const url = `${BASE_URL}/${apiKey}/lookuphonours.php`;
  console.log(
    `Fetching player honours from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookuphonours.php?id=${playerId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: playerId,
      },
    });

    if (response.data && response.data.honours === null) {
      console.warn(
        `No honours found for player ID: ${playerId}. The API returned 'honours: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching player honours from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error("Failed to fetch player honours data from TheSportsDB API");
  }
};

const fetchPlayerFormerTeamsById = async (playerId) => {
  const url = `${BASE_URL}/${apiKey}/lookupformerteams.php`;
  console.log(
    `Fetching player former teams from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookupformerteams.php?id=${playerId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: playerId,
      },
    });

    if (response.data && response.data.formerteam === null) {
      console.warn(
        `No former teams found for player ID: ${playerId}. The API returned 'formerteam: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching player former teams from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error(
      "Failed to fetch player former teams data from TheSportsDB API"
    );
  }
};

const fetchPlayerContractsById = async (playerId) => {
  const url = `${BASE_URL}/${apiKey}/lookupcontracts.php`;
  console.log(
    `Fetching player contracts from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookupcontracts.php?id=${playerId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: playerId,
      },
    });

    if (response.data && response.data.contracts === null) {
      console.warn(
        `No contracts found for player ID: ${playerId}. The API returned 'contracts: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching player contracts from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error(
      "Failed to fetch player contracts data from TheSportsDB API"
    );
  }
};

const fetchPlayerMilestonesById = async (playerId) => {
  const url = `${BASE_URL}/${apiKey}/lookupmilestones.php`;
  console.log(
    `Fetching player milestones from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookupmilestones.php?id=${playerId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: playerId,
      },
    });

    if (response.data && response.data.milestones === null) {
      console.warn(
        `No milestones found for player ID: ${playerId}. The API returned 'milestones: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching player milestones from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error(
      "Failed to fetch player milestones data from TheSportsDB API"
    );
  }
};

const fetchPlayerResultsById = async (playerId) => {
  const url = `${BASE_URL}/${apiKey}/playerresults.php`;
  console.log(
    `Fetching player results from TheSportsDB API: ${BASE_URL}/[API_KEY]/playerresults.php?id=${playerId}`
  );

  try {
    const response = await axios.get(url, {
      params: {
        id: playerId,
      },
    });

    if (response.data && response.data.results === null) {
      console.warn(
        `No results found for player ID: ${playerId}. The API returned 'results: null'.`
      );
      return null;
    }

    return response.data;
  } catch (error) {
    console.error(
      "Error fetching player results from TheSportsDB API:",
      error.message
    );
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error("Failed to fetch player results data from TheSportsDB API");
  }
};

const fetchEventsByDay = async (date) => {
  console.log(`FETCHING from API: Events for date ${date}`);
  try {
    const url = `${BASE_URL}/${apiKey}/eventsday.php`;

    const response = await axios.get(url, {
      params: { d: date },
    });

    if (response.data && response.data.events) {
      return response.data;
    } else {
      // Even if the response is 200 OK, the data might be empty
      return { events: null };
    }
  } catch (error) {
    console.error(`Error fetching events for date ${date}:`, error.message);
    throw new Error(`Failed to fetch events for date ${date}.`);
  }
};

const fetchNextLeagueEvents = async (leagueId) => {
  console.log(`FETCHING from API: Next events for league ${leagueId}`);
  try {
    const url = `${BASE_URL}/${apiKey}/eventsnextleague.php`;

    const response = await axios.get(url, {
      params: { id: leagueId },
    });

    if (response.data && response.data.events) {
      return response.data;
    } else {
      return { events: null };
    }
  } catch (error) {
    console.error(
      `Error fetching next events for league ${leagueId}:`,
      error.message
    );
    throw new Error(`Failed to fetch next events for league ${leagueId}.`);
  }
};

const fetchPastLeagueEvents = async (leagueId) => {
  console.log(`FETCHING from API: Past events for league ${leagueId}`);
  try {
    const url = `${BASE_URL}/${apiKey}/eventspastleague.php`;

    const response = await axios.get(url, {
      params: { id: leagueId },
    });

    if (response.data && response.data.events) {
      return response.data;
    } else {
      return { events: null };
    }
  } catch (error) {
    console.error(
      `Error fetching past events for league ${leagueId}:`,
      error.message
    );
    throw new Error(`Failed to fetch past events for league ${leagueId}.`);
  }
};

const fetchEventDetails = async (eventId) => {
  console.log(`FETCHING from API: Details for event ${eventId}`);
  try {
    const url = `${BASE_URL}/${apiKey}/lookupevent.php`;

    const response = await axios.get(url, {
      params: { id: eventId }
    });

    if (response.data && response.data.events) {
      return response.data;
    } else {
      return { events: null };
    }
  } catch (error) {
    console.error(`Error fetching details for event ${eventId}:`, error.message);
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error(`Failed to fetch details for event ${eventId}.`);
  }
};

const fetchEventStats = async (eventId) => {
  console.log(`FETCHING from API: Stats for event ${eventId}`);
  try {
    const url = `${BASE_URL}/${apiKey}/lookupeventstats.php`;

    const response = await axios.get(url, {
      params: { id: eventId }
    });

    if (response.data && response.data.eventstats) {
      return response.data;
    } else {
      return { eventstats: null };
    }
  } catch (error) {
    console.error(`Error fetching stats for event ${eventId}:`, error.message);
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error(`Failed to fetch stats for event ${eventId}.`);
  }
};

const fetchEventLineup = async (eventId) => {
  console.log(`FETCHING from API: Lineup for event ${eventId}`);
  try {
    const url = `${BASE_URL}/${apiKey}/lookuplineup.php`;

    const response = await axios.get(url, {
      params: { id: eventId }
    });

    if (response.data && response.data.lineup) {
      return response.data;
    } else {
      return { lineup: null };
    }
  } catch (error) {
    console.error(`Error fetching lineup for event ${eventId}:`, error.message);
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error(`Failed to fetch lineup for event ${eventId}.`);
  }
};

const fetchEventTV = async (eventId) => {
  console.log(`FETCHING from API: TV Broadcasters for event ${eventId}`);
  try {
    const url = `${BASE_URL}/${apiKey}/lookuptv.php`;

    const response = await axios.get(url, {
      params: { id: eventId }
    });

    if (response.data && response.data.tvevent) {
      return response.data;
    } else {
      return { tvevent: null };
    }
  } catch (error) {
    console.error(`Error fetching TV broadcasters for event ${eventId}:`, error.message);
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error(`Failed to fetch TV broadcasters for event ${eventId}.`);
  }
};

const fetchEventResults = async (eventId) => {
  console.log(`FETCHING from API: Results for event ${eventId}`);
  try {
    const url = `${BASE_URL}/${apiKey}/eventresults.php`;

    const response = await axios.get(url, {
      params: { id: eventId }
    });

    if (response.data && response.data.results) {
      return response.data;
    } else {
      return { results: null };
    }
  } catch (error) {
    console.error(`Error fetching results for event ${eventId}:`, error.message);
    if (error.response) {
      console.error("API Response Status:", error.response.status);
      console.error("API Response Data:", error.response.data);
    } else if (error.request) {
      console.error("API Request Error:", error.request);
    } else {
      console.error("Axios Error:", error.message);
    }
    throw new Error(`Failed to fetch results for event ${eventId}.`);
  }
};

module.exports = {
  fetchLeagueDetailsById,
  fetchLeagueStandingsById,
  fetchTeamsByLeagueId,
  fetchTeamDetailsById,
  fetchPlayersByTeamId,
  fetchPlayerDetailsById,
  fetchPlayerHonoursById,
  fetchPlayerFormerTeamsById,
  fetchPlayerContractsById,
  fetchPlayerMilestonesById,
  fetchPlayerResultsById,
  fetchEventsByDay,
  fetchNextLeagueEvents,
  fetchPastLeagueEvents,
  fetchEventDetails,
  fetchEventStats,
  fetchEventLineup,
  fetchEventTV,
  fetchEventResults,
};
