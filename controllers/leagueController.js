const { getOrSetCache } = require('../services/cacheService');
const { fetchLeagueDetailsById } = require('../services/sportsDBService');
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

module.exports = {
  getLeagueDetails,
};
