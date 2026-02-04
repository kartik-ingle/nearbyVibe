/**
 * Format opening hours for display
 * @param {string} hours - Opening hours string from OSM
 * @returns {string} Formatted hours
 */
export const formatOpeningHours = (hours) => {
    if (!hours) return 'Hours not available';

    // Simple formatting - OSM uses various formats
    // For production, use opening_hours library
    if (hours === '24/7') return 'Open 24/7';

    return hours;
};

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
export const truncate = (text, maxLength = 50) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

/**
 * Format phone number
 * @param {string} phone - Phone number
 * @returns {string} Formatted phone number
 */
export const formatPhone = (phone) => {
    if (!phone) return null;
    // Remove all non-numeric characters except + at start
    return phone.replace(/[^\d+]/g, '');
};

/**
 * Capitalize first letter of each word
 * @param {string} str - String to capitalize
 * @returns {string} Capitalized string
 */
export const capitalize = (str) => {
    if (!str) return '';
    return str
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
};

/**
 * Format address from OSM tags
 * @param {Object} tags - OSM tags object
 * @returns {string} Formatted address
 */
export const formatAddress = (tags) => {
    if (!tags) return 'Address not available';

    const parts = [];
    if (tags['addr:housenumber']) parts.push(tags['addr:housenumber']);
    if (tags['addr:street']) parts.push(tags['addr:street']);
    if (tags['addr:city']) parts.push(tags['addr:city']);
    if (tags['addr:postcode']) parts.push(tags['addr:postcode']);

    return parts.length > 0 ? parts.join(', ') : 'Address not available';
};