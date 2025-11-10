const Redis = require("ioredis");
require("dotenv").config();

const redisUrl = process.env.UPSTASH_REDIS_URL;

if (!redisUrl) {
  throw new Error(
    "UPSTASH_REDIS_URL is not defined in the environment variables."
  );
}

const redisClient = new Redis(redisUrl, {
  // Upstash requires TLS, and this option is often necessary.
  tls: {
    rejectUnauthorized: false,
  },
  // More robust retry strategy
  retryStrategy(times) {
    const delay = Math.min(times * 100, 3000); // e.g., 100ms, 200ms, ..., 3s
    console.log(`Attempting to reconnect to Redis (attempt ${times})...`);
    return delay;
  },
  // Disable maxRetriesPerRequest to allow ioredis to keep trying to reconnect
  // according to the retryStrategy.
  maxRetriesPerRequest: null,
  // Keep the connection alive by sending PING commands.
  // This is crucial for long-running applications to prevent idle connection timeouts.
  keepAlive: 30 * 1000, // 30 seconds
});

redisClient.on("connect", () => {
  console.log("Connected to Redis successfully.");
});

redisClient.on("reconnecting", () => {
  console.log("Reconnecting to Redis...");
});

redisClient.on("error", (err) => {
  console.error("Redis Error:", err.message);
});

redisClient.on("close", () => {
  console.log("Redis connection closed. Will attempt to reconnect...");
});

module.exports = redisClient;