import { useState, useCallback } from 'react';
import { validateCoordinates } from '../utils/validators';

export const useGeolocation = () => {
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getCurrentLocation = useCallback((forceUpdate = false) => {
        setLoading(true);
        setError(null);

        if (!navigator.geolocation) {
            setError('Geolocation is not supported by your browser');
            setLoading(false);
            return;
        }

        const options = {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: forceUpdate ? 0 : 300000, // 5 minutes or 0 for fresh update
        };

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                if (validateCoordinates(latitude, longitude)) {
                    setLocation({
                        lat: latitude,
                        lng: longitude,
                        accuracy: position.coords.accuracy,
                    });
                    setError(null);
                } else {
                    setError('Invalid coordinates received');
                }
                setLoading(false);
            },
            (err) => {
                let errorMessage = 'Unable to retrieve your location';

                switch (err.code) {
                    case err.PERMISSION_DENIED:
                        errorMessage = 'Location permission denied. Please enable location access.';
                        break;
                    case err.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information unavailable. Please try again.';
                        break;
                    case err.TIMEOUT:
                        errorMessage = 'Location request timed out. Please try again.';
                        break;
                    default:
                        errorMessage = 'An unknown error occurred while getting location.';
                }

                setError(errorMessage);
                setLoading(false);
            },
            options
        );
    }, []);

    const setManualLocation = useCallback((lat, lng, name = null) => {
        if (validateCoordinates(lat, lng)) {
            setLocation({
                lat,
                lng,
                name,
                manual: true,
            });
            setError(null);
            return true;
        }
        setError('Invalid coordinates');
        return false;
    }, []);

    const clearLocation = useCallback(() => {
        setLocation(null);
        setError(null);
    }, []);

    return {
        location,
        loading,
        error,
        getCurrentLocation,
        setManualLocation,
        clearLocation,
    };
};