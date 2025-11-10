const axios = require('axios');
const { BASE_URL } = require('../utils/constants');

// Using the free test API key '3' from TheSportsDB.
// TODO: Replace '3' with your actual SPORTSDB_API_KEY from your .env file once you have a valid one.
const apiKey = '3';

const fetchLeagueDetailsById = async (leagueId) => {
  const url = `${BASE_URL}/${apiKey}/lookupleague.php?id=${leagueId}`;
  // Log a sanitized URL to avoid leaking the key in logs
  console.log(`Fetching data from TheSportsDB API: ${BASE_URL}/[API_KEY]/lookupleague.php?id=${leagueId}`);

  try {
    const response = await axios.get(url);

    // TheSportsDB API returns { leagues: null } for an ID that doesn't exist.
    // We check for this and return null, which our controller will interpret as a 404.
    if (response.data && response.data.leagues === null) {
      console.warn(`No league found for ID: ${leagueId}. The API returned 'leagues: null'.`);
      return null;
    }

    return response.data;
  } catch (error) {
    console.error('Error fetching from TheSportsDB API:', error.message);
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      console.error('API Response Status:', error.response.status);
      console.error('API Response Data:', error.response.data);
    } else if (error.request) {
      // The request was made but no response was received
      console.error('API Request Error:', error.request);
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error('Axios Error:', error.message);
    }
    // Re-throwing the error to be handled by the controller.
    throw new Error('Failed to fetch data from TheSportsDB API');
  }
};

module.exports = {
  fetchLeagueDetailsById,
};
