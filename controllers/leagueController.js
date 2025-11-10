const { getOrSetCache } = require('../services/cacheService');
const {
  fetchLeagueDetailsById,
  fetchLeagueStandingsById,
  fetchTeamsByLeagueId,
} = require('../services/sportsDBService');
const { TTL } = require('../utils/constants');

const getLeagueDetails = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `league:${id}`;

  try {
    const leagueDetails = await getOrSetCache(
      cacheKey,
      () => fetchLeagueDetailsById(id),
      TTL.ONE_DAY
    );

    if (leagueDetails && leagueDetails.leagues) {
      res.status(200).json(leagueDetails);
    } else {
      res.status(404).json({ message: 'League not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getLeagueStandings = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `standings:${id}`;

  try {
    const leagueStandings = await getOrSetCache(
      cacheKey,
      () => fetchLeagueStandingsById(id),
      TTL.MEDIUM
    );

    if (leagueStandings && leagueStandings.table) {
      res.status(200).json(leagueStandings);
    } else {
      res.status(404).json({ message: 'Standings not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getLeagueTeams = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `teams:league:${id}`;

  try {
    const leagueTeams = await getOrSetCache(
      cacheKey,
      () => fetchTeamsByLeagueId(id),
      TTL.SHORT // Rate limit is 10/min, so a short TTL is appropriate
    );

    if (leagueTeams && leagueTeams.teams) {
      res.status(200).json(leagueTeams);
    } else {
      res.status(404).json({ message: 'Teams not found for this league' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getLeagueDetails,
  getLeagueStandings,
  getLeagueTeams,
};
