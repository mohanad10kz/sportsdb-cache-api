const express = require('express');
const { getLeagueDetails } = require('../controllers/leagueController');

const router = express.Router();

router.get('/:id', getLeagueDetails);

module.exports = router;
