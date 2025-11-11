const { getOrSetCache } = require('../services/cacheService');
const {
  fetchPlayerDetailsById,
  fetchPlayerHonoursById,
  fetchPlayerFormerTeamsById,
  fetchPlayerContractsById,
  fetchPlayerMilestonesById,
  fetchPlayerResultsById,
} = require('../services/sportsDBService');
const { TTL } = require('../utils/constants');

const getPlayerDetails = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `player:${id}`;

  try {
    const data = await getOrSetCache(cacheKey, TTL.STRICT, () => fetchPlayerDetailsById(id));
    if (data) {
      res.json(data);
    } else {
      res.status(404).json({ message: 'Player not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPlayerHonours = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `honours:player:${id}`;

  try {
    const data = await getOrSetCache(cacheKey, TTL.MEDIUM, () => fetchPlayerHonoursById(id));
    if (data) {
      res.json(data);
    } else {
      res.status(404).json({ message: 'Honours not found for this player' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPlayerFormerTeams = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `formerteams:player:${id}`;

  try {
    const data = await getOrSetCache(cacheKey, TTL.MEDIUM, () => fetchPlayerFormerTeamsById(id));
    if (data) {
      res.json(data);
    } else {
      res.status(404).json({ message: 'Former teams not found for this player' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPlayerContracts = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `contracts:player:${id}`;

  try {
    const data = await getOrSetCache(cacheKey, TTL.STRICT, () => fetchPlayerContractsById(id));
    if (data) {
      res.json(data);
    } else {
      res.status(404).json({ message: 'Contracts not found for this player' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPlayerMilestones = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `milestones:player:${id}`;

  try {
    const data = await getOrSetCache(cacheKey, TTL.MEDIUM, () => fetchPlayerMilestonesById(id));
    if (data) {
      res.json(data);
    } else {
      res.status(404).json({ message: 'Milestones not found for this player' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getPlayerResults = async (req, res) => {
  const { id } = req.params;
  const cacheKey = `results:player:${id}`;

  try {
    const data = await getOrSetCache(cacheKey, TTL.MEDIUM, () => fetchPlayerResultsById(id));
    if (data) {
      res.json(data);
    } else {
      res.status(404).json({ message: 'Results not found for this player' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPlayerDetails,
  getPlayerHonours,
  getPlayerFormerTeams,
  getPlayerContracts,
  getPlayerMilestones,
  getPlayerResults,
};
