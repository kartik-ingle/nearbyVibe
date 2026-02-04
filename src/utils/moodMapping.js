import { MOODS } from '../constants/moods';

/**
 * Build Overpass API query from mood and location
 * @param {string} moodId - Mood identifier
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @param {number} radius - Search radius in meters
 * @returns {string} Overpass QL query
 */
export const buildOverpassQuery = (moodId, lat, lng, radius = 1000) => {
    const mood = MOODS[moodId];
    if (!mood) {
        throw new Error(`Unknown mood: ${moodId}`);
    }

    // Build query parts for each place type
    const queryParts = mood.placeTypes
        .map(
            ({ tag, value }) => `
    node["${tag}"="${value}"](around:${radius},${lat},${lng});
    way["${tag}"="${value}"](around:${radius},${lat},${lng});
    relation["${tag}"="${value}"](around:${radius},${lat},${lng});`
        )
        .join('');

    // Complete Overpass QL query
    return `
    [out:json][timeout:25];
    (
      ${queryParts}
    );
    out body;
    >;
    out skel qt;
  `;
};

/**
 * Get mood configuration by ID
 * @param {string} moodId - Mood identifier
 * @returns {Object} Mood configuration object
 */
export const getMoodConfig = (moodId) => {
    return MOODS[moodId] || null;
};