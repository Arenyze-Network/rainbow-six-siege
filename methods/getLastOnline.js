const axiosInstance = require('../axiosInstance/axiosInstance');
const buildUrlAndParams = require('./util');

/**
 * Get Rainbow Six Siege player ban status
 * @param {Object} params - Parameters for the request
 * @param {string} params.nameOnPlatform - Player name on the platform
 * @param {string} params.platformType - Platform type (uplay, psn, xbl)
 * @returns {Promise<Object>} - Player ban status
 */
async function getLastOnline({ nameOnPlatform, platformType } = {}) {
  try {
    // Validate required parameters
    if (!nameOnPlatform || !platformType) {
      throw new Error('Missing required parameters: nameOnPlatform, platformType');
    }

    // Build the URL with parameters
    const params = {
      type: 'lastOnline',
      nameOnPlatform,
      platformType
    };

    const url = buildUrlAndParams('/stats', params);

    const response = await axiosInstance.get(url);
    
    return response.data;
  } catch (error) {
    console.error('Error during the getLastOnline request:', error.message);
    if (error.response && error.response.status === 401) {
      throw new Error('Authentication error');
    }
    throw error;
  }
}

module.exports = getLastOnline;
