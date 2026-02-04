import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { CONFIG } from '../../constants/config';

// Fix for default marker icons in Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export const MapContainer = ({
    userLocation,
    places,
    selectedPlace,
    onSelectPlace
}) => {
    const mapRef = useRef(null);
    const mapInstanceRef = useRef(null);
    const markersRef = useRef([]);
    const userMarkerRef = useRef(null);

    // Initialize map
    useEffect(() => {
        if (!mapRef.current || mapInstanceRef.current) return;

        const map = L.map(mapRef.current, {
            center: [51.505, -0.09], // Default center
            zoom: CONFIG.MAP_DEFAULT_ZOOM,
            zoomControl: true,
        });

        L.tileLayer(CONFIG.MAP_TILE_URL, {
            attribution: CONFIG.MAP_ATTRIBUTION,
            maxZoom: CONFIG.MAP_MAX_ZOOM,
        }).addTo(map);

        mapInstanceRef.current = map;

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, []);

    // Update user location marker
    useEffect(() => {
        if (!mapInstanceRef.current || !userLocation) return;

        // Remove old user marker
        if (userMarkerRef.current) {
            mapInstanceRef.current.removeLayer(userMarkerRef.current);
        }

        // Custom user location icon
        const userIcon = L.divIcon({
            className: 'custom-user-marker',
            html: `
        <div class="relative">
          <div class="absolute -translate-x-1/2 -translate-y-1/2">
            <div class="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
            <div class="w-10 h-10 bg-blue-500/30 rounded-full border-2 border-blue-500/50 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping"></div>
          </div>
        </div>
      `,
            iconSize: [40, 40],
            iconAnchor: [20, 20],
        });

        const marker = L.marker([userLocation.lat, userLocation.lng], {
            icon: userIcon,
        }).addTo(mapInstanceRef.current);

        marker.bindPopup('<strong>You are here</strong>').openPopup();
        userMarkerRef.current = marker;

        // Center map on user location
        mapInstanceRef.current.setView([userLocation.lat, userLocation.lng], CONFIG.MAP_DEFAULT_ZOOM);
    }, [userLocation]);

    // Update place markers
    useEffect(() => {
        if (!mapInstanceRef.current) return;

        // Remove old markers
        markersRef.current.forEach(marker => {
            mapInstanceRef.current.removeLayer(marker);
        });
        markersRef.current = [];

        if (!places || places.length === 0) return;

        // Add new markers
        places.forEach((place) => {
            const isSelected = selectedPlace?.id === place.id;

            // Custom place icon
            const placeIcon = L.divIcon({
                className: 'custom-place-marker',
                html: `
          <div class="relative group cursor-pointer">
            <div class="${isSelected ? 'scale-125' : ''} transition-transform duration-300 group-hover:scale-110">
              <div class="w-10 h-10 ${isSelected ? 'bg-primary-500' : 'bg-orange-500'} rounded-full border-4 border-white shadow-lg flex items-center justify-center transform -translate-x-1/2 -translate-y-full">
                <svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              ${isSelected ? '<div class="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full w-12 h-12 bg-primary-500/30 rounded-full animate-ping"></div>' : ''}
            </div>
          </div>
        `,
                iconSize: [40, 40],
                iconAnchor: [20, 40],
            });

            const marker = L.marker([place.lat, place.lon], {
                icon: placeIcon,
            }).addTo(mapInstanceRef.current);

            marker.bindPopup(`
        <div class="text-sm">
          <strong class="text-base">${place.name}</strong><br/>
          <span class="text-gray-600">${place.type}</span>
        </div>
      `);

            marker.on('click', () => {
                onSelectPlace(place);
            });

            markersRef.current.push(marker);
        });

        // Fit bounds to show all markers
        if (userLocation && places.length > 0) {
            const bounds = L.latLngBounds([
                [userLocation.lat, userLocation.lng],
                ...places.map(p => [p.lat, p.lon]),
            ]);
            mapInstanceRef.current.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [places, selectedPlace, onSelectPlace, userLocation]);

    // Pan to selected place
    useEffect(() => {
        if (!mapInstanceRef.current || !selectedPlace) return;

        mapInstanceRef.current.setView(
            [selectedPlace.lat, selectedPlace.lon],
            Math.max(mapInstanceRef.current.getZoom(), 15),
            { animate: true }
        );
    }, [selectedPlace]);

    return (
        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-dark-700/50">
            <div ref={mapRef} className="w-full h-full bg-dark-900" />

            {/* Map overlay controls */}
            <div className="absolute top-4 right-4 z-[1000] space-y-2">
                <button
                    onClick={() => {
                        if (mapInstanceRef.current && userLocation) {
                            mapInstanceRef.current.setView(
                                [userLocation.lat, userLocation.lng],
                                CONFIG.MAP_DEFAULT_ZOOM
                            );
                        }
                    }}
                    className="w-10 h-10 bg-white/90 backdrop-blur-sm hover:bg-white rounded-xl shadow-lg flex items-center justify-center transition-all duration-200 group"
                    title="Re-center map"
                >
                    <svg className="w-5 h-5 text-dark-700 group-hover:text-primary-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                </button>
            </div>

            {/* Place count badge */}
            {places && places.length > 0 && (
                <div className="absolute bottom-4 left-4 z-[1000] bg-dark-900/90 backdrop-blur-md border border-dark-700 rounded-xl px-4 py-2 shadow-lg">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-bold text-white">{places.length} places found</span>
                    </div>
                </div>
            )}
        </div>
    );
};