export const CONFIG = {
    // API Configuration
    OVERPASS_API_URL: import.meta.env.VITE_OVERPASS_API_URL || 'https://overpass-api.de/api/interpreter',
    NOMINATIM_API_URL: import.meta.env.VITE_NOMINATIM_API_URL || 'https://nominatim.openstreetmap.org',

    // Search Configuration
    DEFAULT_RADIUS: parseInt(import.meta.env.VITE_DEFAULT_RADIUS) || 1000,
    MIN_RADIUS: 100,
    MAX_RADIUS: 5000,

    // Map Configuration
    MAP_DEFAULT_ZOOM: parseInt(import.meta.env.VITE_MAP_DEFAULT_ZOOM) || 13,
    MAP_MAX_ZOOM: parseInt(import.meta.env.VITE_MAP_MAX_ZOOM) || 19,
    MAP_TILE_URL: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    MAP_ATTRIBUTION: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',

    // Request Configuration
    REQUEST_TIMEOUT: 15000, // 15 seconds
    DEBOUNCE_DELAY: 500, // 500ms

    // Results Configuration
    MAX_RESULTS: 200,

    // Distance Presets (in meters)
    DISTANCE_PRESETS: [
        { label: '500m', value: 500 },
        { label: '1km', value: 1000 },
        { label: '2km', value: 2000 },
        { label: '5km', value: 5000 },
    ],
};