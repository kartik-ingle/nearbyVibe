export const MOODS = {
    work: {
        id: 'work',
        label: 'Work & Focus',
        icon: '💼',
        gradient: 'from-blue-500 to-cyan-500',
        description: 'Find quiet spots to work and be productive',
        emoji: '💻',
        placeTypes: [
            { tag: 'amenity', value: 'cafe', priority: 1 },
            { tag: 'amenity', value: 'library', priority: 1 },
            { tag: 'amenity', value: 'coworking_space', priority: 1 },
            { tag: 'amenity', value: 'community_centre', priority: 2 },
            { tag: 'shop', value: 'books', priority: 3 },
        ],
        filters: {
            preferWifi: true,
            preferQuiet: true,
        },
    },
    date: {
        id: 'date',
        label: 'Date & Romance',
        icon: '💕',
        gradient: 'from-pink-500 to-rose-500',
        description: 'Perfect spots for romantic moments',
        emoji: '🌹',
        placeTypes: [
            { tag: 'amenity', value: 'restaurant', priority: 1 },
            { tag: 'amenity', value: 'bar', priority: 2 },
            { tag: 'amenity', value: 'cinema', priority: 2 },
            { tag: 'amenity', value: 'theatre', priority: 2 },
            { tag: 'leisure', value: 'park', priority: 3 },
            { tag: 'amenity', value: 'ice_cream', priority: 3 },
        ],
        filters: {
            preferAmbiance: true,
            avoidFastFood: true,
        },
    },
    quickBite: {
        id: 'quickBite',
        label: 'Quick Bite',
        icon: '🍔',
        gradient: 'from-orange-500 to-amber-500',
        description: 'Fast and convenient food nearby',
        emoji: '⚡',
        placeTypes: [
            { tag: 'amenity', value: 'fast_food', priority: 1 },
            { tag: 'amenity', value: 'cafe', priority: 1 },
            { tag: 'shop', value: 'bakery', priority: 2 },
            { tag: 'shop', value: 'convenience', priority: 3 },
            { tag: 'amenity', value: 'food_court', priority: 2 },
        ],
        filters: {
            maxDistance: 500,
            preferQuick: true,
        },
    },
    budget: {
        id: 'budget',
        label: 'Budget Friendly',
        icon: '💰',
        gradient: 'from-green-500 to-emerald-500',
        description: 'Affordable options nearby',
        emoji: '🤑',
        placeTypes: [
            { tag: 'amenity', value: 'fast_food', priority: 1 },
            { tag: 'amenity', value: 'food_court', priority: 1 },
            { tag: 'shop', value: 'supermarket', priority: 2 },
            { tag: 'amenity', value: 'marketplace', priority: 2 },
            { tag: 'shop', value: 'convenience', priority: 3 },
        ],
        filters: {
            avoidExpensive: true,
        },
    },
};

export const MOOD_LIST = Object.values(MOODS);