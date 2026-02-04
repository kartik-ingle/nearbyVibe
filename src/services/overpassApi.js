import { CONFIG } from '../constants/config';
import { buildOverpassQuery } from '../utils/moodMapping';
import { calculateDistance } from '../utils/distance';
import { validatePlace } from '../utils/validators';

/**
 * Fetch nearby places from Overpass API
 * @param {string} moodId - Mood identifier
 * @param {number} lat - User latitude
 * @param {number} lng - User longitude
 * @param {number} radius - Search radius in meters
 * @returns {Promise<Array>} Array of place objects
 */
export const fetchNearbyPlaces = async (moodId, lat, lng, radius = CONFIG.DEFAULT_RADIUS) => {
    try {
        const query = buildOverpassQuery(moodId, lat, lng, radius);

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), CONFIG.REQUEST_TIMEOUT);

        const response = await fetch(CONFIG.OVERPASS_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `data=${encodeURIComponent(query)}`,
            signal: controller.signal,
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`Overpass API error: ${response.status}`);
        }

        const data = await response.json();

        // Process and transform OSM elements
        const places = processOverpassResponse(data, lat, lng);

        // Filter valid places and limit results
        const validPlaces = places
            .filter(validatePlace)
            .slice(0, CONFIG.MAX_RESULTS);

        return validPlaces;
    } catch (error) {
        if (error.name === 'AbortError') {
            throw new Error('Request timeout - please try again');
        }
        throw error;
    }
};

/**
 * Process Overpass API response
 * @param {Object} data - API response
 * @param {number} userLat - User latitude
 * @param {number} userLng - User longitude
 * @returns {Array} Processed places
 */
const processOverpassResponse = (data, userLat, userLng) => {
    if (!data.elements || !Array.isArray(data.elements)) {
        return [];
    }

    const places = [];
    const seenIds = new Set();

    for (const element of data.elements) {
        // Skip ways and relations without coordinates
        if (element.type !== 'node' && !element.center) {
            continue;
        }

        const lat = element.lat || element.center?.lat;
        const lon = element.lon || element.center?.lon;

        if (!lat || !lon || !element.tags) {
            continue;
        }

        // Create unique ID
        const id = element.id || `${lat}-${lon}`;

        // Skip duplicates
        if (seenIds.has(id)) {
            continue;
        }
        seenIds.add(id);

        // Extract place type
        const type = element.tags.amenity || element.tags.shop || element.tags.leisure || 'place';

        // Calculate distance
        const distance = calculateDistance(userLat, userLng, lat, lon);

        // Build place object
        const place = {
            id,
            name: element.tags.name || element.tags.brand || `Unnamed ${type}`,
            type,
            lat,
            lon,
            distance,
            address: formatAddress(element.tags),
            phone: element.tags.phone,
            website: element.tags.website,
            openingHours: element.tags.opening_hours,
            cuisine: element.tags.cuisine,
            wifi: element.tags.internet_access === 'wlan' || element.tags.internet_access === 'yes',
            outdoor: element.tags.outdoor_seating === 'yes',
            wheelchair: element.tags.wheelchair === 'yes',
            tags: element.tags,
        };

        places.push(place);
    }

    // Sort by distance
    return places.sort((a, b) => a.distance - b.distance);
};

/**
 * Format address from OSM tags
 * @param {Object} tags - OSM tags
 * @returns {string} Formatted address
 */
const formatAddress = (tags) => {
    const parts = [];

    if (tags['addr:housenumber']) parts.push(tags['addr:housenumber']);
    if (tags['addr:street']) parts.push(tags['addr:street']);
    if (tags['addr:city']) parts.push(tags['addr:city']);

    return parts.length > 0 ? parts.join(', ') : null;
};