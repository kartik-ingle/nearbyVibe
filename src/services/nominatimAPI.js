import { CONFIG } from '../constants/config';

/**
 * Search for location by query string
 * @param {string} query - Search query
 * @returns {Promise<Array>} Array of location results
 */
export const searchLocation = async (query) => {
    if (!query || query.trim().length < 3) {
        return [];
    }

    try {
        const url = `${CONFIG.NOMINATIM_API_URL}/search?format=json&q=${encodeURIComponent(
            query
        )}&limit=5`;

        const response = await fetch(url, {
            headers: {
                'User-Agent': 'SmartNearbyPlaces/1.0',
            },
        });

        if (!response.ok) {
            throw new Error(`Nominatim API error: ${response.status}`);
        }

        const data = await response.json();

        return data.map((item) => ({
            name: item.display_name,
            lat: parseFloat(item.lat),
            lon: parseFloat(item.lon),
            type: item.type,
            importance: item.importance,
        }));
    } catch (error) {
        console.error('Location search error:', error);
        throw error;
    }
};

/**
 * Reverse geocode coordinates to address
 * @param {number} lat - Latitude
 * @param {number} lon - Longitude
 * @returns {Promise<Object>} Address information
 */
export const reverseGeocode = async (lat, lon) => {
    try {
        const url = `${CONFIG.NOMINATIM_API_URL}/reverse?format=json&lat=${lat}&lon=${lon}`;

        const response = await fetch(url, {
            headers: {
                'User-Agent': 'SmartNearbyPlaces/1.0',
            },
        });

        if (!response.ok) {
            throw new Error(`Nominatim API error: ${response.status}`);
        }

        const data = await response.json();

        return {
            displayName: data.display_name,
            address: data.address,
            city: data.address?.city || data.address?.town || data.address?.village,
            country: data.address?.country,
        };
    } catch (error) {
        console.error('Reverse geocode error:', error);
        throw error;
    }
};