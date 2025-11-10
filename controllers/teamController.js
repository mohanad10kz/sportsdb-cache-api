const { getOrSetCache } = require("../services/cacheService");
const { fetchTeamDetailsById } = require("../services/sportsDBService.js");
const { TTL } = require("../utils/constants");

/**
 * Controller خاص بكل ما يتعلق بالفرق (Teams)
 */

/**
 * يجلب تفاصيل فريق واحد
 */
const getTeamDetails = async (req, res) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(400).json({ message: "Team ID is required" });
    }

    const cacheKey = `team:${id}`; // مثال: "team:133602"

    // (قيد 1/دقيقة) - نستخدم TTL صارم جداً
    const data = await getOrSetCache(cacheKey, TTL.STRICT, () =>
      fetchTeamDetailsById(id)
    );

    if (!data) {
      return res.status(404).json({ message: "Team not found" });
    }

    res.status(200).json(data);
  } catch (error) {
    console.error(`Error in getTeamDetails: ${error.message}`);
    if (error.message.includes("not found")) {
      return res.status(404).json({ message: error.message });
    }
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  getTeamDetails,
};
