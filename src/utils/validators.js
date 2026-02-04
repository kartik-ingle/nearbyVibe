/**
 * Validate coordinates are within valid range
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {boolean} True if valid
 */
export const validateCoordinates = (lat, lng) => {
    return (
        typeof lat === 'number' &&
        typeof lng === 'number' &&
        lat >= -90 &&
        lat <= 90 &&
        lng >= -180 &&
        lng <= 180 &&
        !isNaN(lat) &&
        !isNaN(lng)
    );
};

/**
 * Validate place object has required fields
 * @param {Object} place - Place object
 * @returns {boolean} True if valid
 */
export const validatePlace = (place) => {
    return (
        place &&
        typeof place === 'object' &&
        place.name &&
        typeof place.lat === 'number' &&
        typeof place.lon === 'number' &&
        validateCoordinates(place.lat, place.lon)
    );
};

/**
 * Validate search radius
 * @param {number} radius - Radius in meters
 * @returns {boolean} True if valid
 */
export const validateSearchRadius = (radius) => {
    return (
        typeof radius === 'number' &&
        radius >= 100 &&
        radius <= 50000 &&
        !isNaN(radius)
    );
};

/**
 * Sanitize user input
 * @param {string} input - User input
 * @returns {string} Sanitized input
 */
export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return '';
    return input.trim().replace(/[<>]/g, '');
};