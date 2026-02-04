import { useState, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { MoodSelector } from './components/filters/MoodSelector';
import { FilterPanel } from './components/filters/FilterPanel';
import { GeolocationButton } from './components/location/GeolocationButton';
import { LocationSearchModal } from './components/location/LocationSearchModal';
import { MapContainer } from './components/map/MapContainer';
import { PlacesList } from './components/places/PlacesList';
import { PlaceDetails } from './components/places/PlaceDetails';
import { Button } from './components/common/Button';
import { useGeolocation } from './hooks/useGeolocation';
import { usePlaces } from './hooks/usePlaces';
import { useFilters } from './hooks/useFilters';
import { CONFIG } from './constants/config';
import './index.css';
import Squares from './components/Squares';
import BlobCursor from './components/BlobCursor';
import React from 'react';
import { Cover } from "./components/ui/cover";



function App() {
  const [selectedMood, setSelectedMood] = useState(null);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [searchRadius, setSearchRadius] = useState(CONFIG.DEFAULT_RADIUS);

  const { location, loading: locationLoading, error: locationError, getCurrentLocation, setManualLocation } = useGeolocation();
  const { places, loading: placesLoading, error: placesError, fetchPlaces, clearPlaces } = usePlaces();
  const { filters, updateFilter, sortBy, setSortBy, filteredAndSorted, availableTypes } = useFilters(places);

  // Auto-fetch location on mount
  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  // Sync results when dependencies change
  useEffect(() => {
    if (selectedMood && location) {
      fetchPlaces(selectedMood, location, searchRadius);
    }
  }, [selectedMood, location, searchRadius, fetchPlaces]);

  // Handle mood selection
  const handleMoodSelect = (moodId) => {
    if (!location) {
      alert('Please enable location access first');
      return;
    }

    setSelectedMood(moodId);
    setSelectedPlace(null);
  };

  // Handle place selection
  const handlePlaceSelect = (place) => {
    setSelectedPlace(place);
    setIsDetailsOpen(true);
  };

  // Handle search again
  const handleSearchAgain = () => {
    setSelectedMood(null);
    setSelectedPlace(null);
    clearPlaces();
  };

  // Handle manual location selection
  const handleLocationSelect = (locationData) => {
    setManualLocation(locationData.lat, locationData.lon, locationData.name);
    setIsSearchModalOpen(false);
  };

  return (
    <div
      className="min-h-screen flex flex-col relative"
      style={{ cursor: !selectedMood ? 'none' : 'default' }}
    >      {/* BlobCursor - Only on Landing Page */}
      {!selectedMood && (
        <BlobCursor
          blobType="circle"
          fillColor="#efeef2"
          trailCount={5}
          sizes={[81, 61, 61, 61, 61]}
          innerSizes={[40, 20, 20, 20, 20]}
          innerColor="rgba(255,255,255,0.8)"
          opacities={[0.6, 0.6, 0.6, 0.6, 0.6]}
          shadowColor="#781111"
          shadowBlur={5}
          shadowOffsetX={10}
          shadowOffsetY={10}
          filterStdDeviation={30}
          useFilter={true}
          fastDuration={0.1}
          slowDuration={0.5}
          zIndex={1000}
        />
      )}
      {/* Background Squares Animation */}
      <div className="fixed inset-0 w-full h-full z-0">
        <Squares
          speed={0.5}
          squareSize={40}
          direction="diagonal"
          borderColor="#271E37"
          hoverFillColor="#222"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          {!selectedMood ? (
            /* Initial State - Mood Selection */
            <div className="space-y-8 max-w-6xl mx-auto animate-fade-in">
              <GeolocationButton
                onGetLocation={() => getCurrentLocation(true)}
                onManualSearch={() => setIsSearchModalOpen(true)}
                loading={locationLoading}
                error={locationError}
                location={location}
              />

              <MoodSelector
                selectedMood={selectedMood}
                onSelectMood={handleMoodSelect}
                disabled={!location || locationLoading}
              />

              {location && (
                <div className="text-center animate-slide-up">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-dark-800/50 backdrop-blur-md rounded-xl border border-dark-700/50">
                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-dark-300 text-sm">
                      Location ready • Select a mood to discover places
                    </span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Results State - Map & Places */
            <div className="space-y-6 animate-fade-in">
              {/* Header Actions */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-4xl font-bold text-white mb-1">
                    <Cover >Discover Your Perfect Spot</Cover>
                  </h2>
                  <p className="text-dark-400">
                    {filteredAndSorted.length} places match your vibe
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setIsSearchModalOpen(true)}
                    className="flex items-center gap-2"
                  >
                    <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setIsSearchModalOpen(true)}
                    className="flex items-center gap-2"
                  >
                    <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    Change Location
                  </Button>

                  <Button
                    variant="outline"
                    onClick={handleSearchAgain}
                    className="flex items-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                    Change Mood
                  </Button>
                </div>
              </div>

              {/* Error Message */}
              {placesError && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 animate-slide-down">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <p className="text-red-400 font-medium">Error loading places</p>
                      <p className="text-red-300/80 text-sm mt-1">{placesError}</p>
                      <button
                        onClick={() => fetchPlaces(selectedMood, location, searchRadius)}
                        className="mt-2 text-red-400 hover:text-red-300 text-sm font-medium underline"
                      >
                        Try again
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Main Content Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Filters & Places List */}
                <div className="lg:col-span-1 space-y-6">
                  <FilterPanel
                    filters={filters}
                    onUpdateFilter={updateFilter}
                    availableTypes={availableTypes}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                    resultCount={filteredAndSorted.length}
                  />

                  <div className="max-h-[600px] overflow-y-auto pr-2 space-y-4">
                    <PlacesList
                      places={filteredAndSorted}
                      loading={placesLoading}
                      onSelectPlace={handlePlaceSelect}
                      selectedPlace={selectedPlace}
                    />
                  </div>
                </div>

                {/* Right Column - Map */}
                <div className="lg:col-span-2 h-[600px] lg:h-[800px]">
                  <MapContainer
                    userLocation={location}
                    places={filteredAndSorted}
                    selectedPlace={selectedPlace}
                    onSelectPlace={handlePlaceSelect}
                  />
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Place Details Modal */}
        <PlaceDetails
          place={selectedPlace}
          userLocation={location}
          isOpen={isDetailsOpen}
          onClose={() => setIsDetailsOpen(false)}
        />

        {/* Manual Location Search Modal */}
        <LocationSearchModal
          isOpen={isSearchModalOpen}
          onClose={() => setIsSearchModalOpen(false)}
          onSelectLocation={handleLocationSelect}
        />


      </div>
    </div>
  );
}

export default App;