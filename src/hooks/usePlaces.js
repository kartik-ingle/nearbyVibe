import { useState, useCallback } from 'react';
import { fetchNearbyPlaces } from '../services/overpassApi';

export const usePlaces = () => {
    const [places, setPlaces] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [lastFetch, setLastFetch] = useState(null);

    const fetchPlaces = useCallback(async (moodId, location, radius) => {
        if (!location || !moodId) {
            setError('Missing required parameters');
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const results = await fetchNearbyPlaces(
                moodId,
                location.lat,
                location.lng,
                radius
            );

            setPlaces(results);
            setLastFetch({
                moodId,
                location,
                radius,
                timestamp: Date.now(),
            });
            setError(null);
        } catch (err) {
            console.error('Error fetching places:', err);
            setError(err.message || 'Failed to fetch places. Please try again.');
            setPlaces([]);
        } finally {
            setLoading(false);
        }
    }, []);

    const clearPlaces = useCallback(() => {
        setPlaces([]);
        setError(null);
        setLastFetch(null);
    }, []);

    const refetch = useCallback(() => {
        if (lastFetch) {
            fetchPlaces(lastFetch.moodId, lastFetch.location, lastFetch.radius);
        }
    }, [lastFetch, fetchPlaces]);

    return {
        places,
        loading,
        error,
        fetchPlaces,
        clearPlaces,
        refetch,
        lastFetch,
    };
};