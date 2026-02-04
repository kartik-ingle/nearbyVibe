export const PLACE_TYPES = {
    // Amenities
    cafe: { label: 'Café', icon: '☕', category: 'food' },
    restaurant: { label: 'Restaurant', icon: '🍽️', category: 'food' },
    fast_food: { label: 'Fast Food', icon: '🍔', category: 'food' },
    bar: { label: 'Bar', icon: '🍺', category: 'entertainment' },
    pub: { label: 'Pub', icon: '🍻', category: 'entertainment' },
    library: { label: 'Library', icon: '📚', category: 'work' },
    cinema: { label: 'Cinema', icon: '🎬', category: 'entertainment' },
    theatre: { label: 'Theatre', icon: '🎭', category: 'entertainment' },
    ice_cream: { label: 'Ice Cream', icon: '🍦', category: 'food' },
    food_court: { label: 'Food Court', icon: '🍱', category: 'food' },
    marketplace: { label: 'Marketplace', icon: '🏪', category: 'shopping' },
    coworking_space: { label: 'Coworking Space', icon: '💼', category: 'work' },
    community_centre: { label: 'Community Centre', icon: '🏛️', category: 'work' },

    // Shops
    bakery: { label: 'Bakery', icon: '🥖', category: 'food' },
    convenience: { label: 'Convenience Store', icon: '🏪', category: 'shopping' },
    supermarket: { label: 'Supermarket', icon: '🛒', category: 'shopping' },
    books: { label: 'Bookstore', icon: '📖', category: 'shopping' },

    // Leisure
    park: { label: 'Park', icon: '🌳', category: 'outdoor' },

    // Default
    default: { label: 'Place', icon: '📍', category: 'other' },
};

export const getPlaceTypeInfo = (type) => {
    return PLACE_TYPES[type] || PLACE_TYPES.default;
};