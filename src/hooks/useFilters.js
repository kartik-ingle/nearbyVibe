import { useState, useMemo, useCallback } from 'react';

export const useFilters = (places) => {
    const [filters, setFilters] = useState({
        maxDistance: 5000,
        types: [],
        searchQuery: '',
    });

    const [sortBy, setSortBy] = useState('distance');

    const updateFilter = useCallback((key, value) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value,
        }));
    }, []);

    const resetFilters = useCallback(() => {
        setFilters({
            maxDistance: 5000,
            types: [],
            searchQuery: '',
        });
        setSortBy('distance');
    }, []);

    const filteredAndSorted = useMemo(() => {
        if (!places || places.length === 0) return [];

        let result = [...places];

        // Filter by distance
        if (filters.maxDistance) {
            result = result.filter((place) => place.distance <= filters.maxDistance);
        }

        // Filter by types
        if (filters.types.length > 0) {
            result = result.filter((place) => filters.types.includes(place.type));
        }

        // Filter by search query
        if (filters.searchQuery) {
            const query = filters.searchQuery.toLowerCase();
            result = result.filter(
                (place) =>
                    place.name.toLowerCase().includes(query) ||
                    place.type.toLowerCase().includes(query) ||
                    (place.cuisine && place.cuisine.toLowerCase().includes(query))
            );
        }

        // Sort results
        switch (sortBy) {
            case 'distance':
                result.sort((a, b) => a.distance - b.distance);
                break;
            case 'name':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }

        return result;
    }, [places, filters, sortBy]);

    // Get unique place types from current places
    const availableTypes = useMemo(() => {
        if (!places || places.length === 0) return [];

        const types = new Set(places.map((p) => p.type));
        return Array.from(types).sort();
    }, [places]);

    return {
        filters,
        updateFilter,
        resetFilters,
        sortBy,
        setSortBy,
        filteredAndSorted,
        availableTypes,
    };
};