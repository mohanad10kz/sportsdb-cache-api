const redisClient = require('../config/redisClient');
const { TTL } = require('../utils/constants');

const getOrSetCache = async (key, ttl = TTL.ONE_HOUR, cb) => {
  try {
    const data = await redisClient.get(key);
    if (data !== null) {
      console.log('Cache HIT');
      // Redis stores 'null' as a string 'null', so we need to handle it
      return data === 'null' ? null : JSON.parse(data);
    }
  } catch (error) {
    console.error('Redis GET error:', error.message);
  }

  console.log('Cache MISS');
  const freshData = await cb();
  // We should cache the data as long as it's not undefined to avoid repeated lookups for null responses.
  if (freshData !== undefined) {
    try {
      // When freshData is null, we store the string 'null'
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
