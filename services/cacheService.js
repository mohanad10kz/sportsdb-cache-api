const redisClient = require('../config/redisClient');
const { TTL } = require('../utils/constants');

const getOrSetCache = async (key, ttl = TTL.ONE_HOUR, cb) => {
  try {
    const data = await redisClient.get(key);
    if (data) {
      console.log('Cache HIT');
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Redis GET error:', error.message);
  }

  console.log('Cache MISS');
  const freshData = await cb();
  if (freshData) {
    try {
      await redisClient.setex(key, ttl, JSON.stringify(freshData));
    } catch (error) {
      console.error('Redis SETEX error:', error.message);
    }
  }
  return freshData;
};

module.exports = {
  getOrSetCache,
};
