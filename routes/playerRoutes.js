const express = require("express");
const {
  getPlayerDetails,
  getPlayerHonours,
  getPlayerFormerTeams,
  getPlayerContracts,
  getPlayerMilestones,
  getPlayerResults,
} = require("../controllers/playerController");

const router = express.Router();

router.get("/players/:id", getPlayerDetails);
router.get("/players/:id/honours", getPlayerHonours);
router.get("/players/:id/formerteams", getPlayerFormerTeams);
router.get("/players/:id/contracts", getPlayerContracts);
router.get("/players/:id/milestones", getPlayerMilestones);
router.get("/players/:id/results", getPlayerResults);
module.exports = router;
