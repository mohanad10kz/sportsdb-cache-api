const express = require('express');
const {
  getLeagueDetails,
  getLeagueStandings,
  getLeagueTeams,
} = require('../controllers/leagueController');

const router = express.Router();

router.get('/:id', getLeagueDetails);
router.get('/:id/standings', getLeagueStandings);
router.get('/:id/teams', getLeagueTeams);

module.exports = router;
