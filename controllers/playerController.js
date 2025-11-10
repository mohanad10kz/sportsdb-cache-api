const { getOrSetCache } = require('../services/cacheService');
const { fetchPlayerDetailsById } = require('../services/sportsDBService');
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

module.exports = {
  getPlayerDetails,
};
