import { Button } from '../common/Button';

export const GeolocationButton = ({ onGetLocation, onManualSearch, loading, error, location }) => {
    const hasLocation = !!location;

    return (
        <div className="space-y-3">
            <Button
                onClick={onGetLocation}
                loading={loading}
                disabled={loading}
                variant={hasLocation ? 'secondary' : 'primary'}
                className="w-full"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {loading ? 'Getting location...' : hasLocation ? 'Use Current Location' : 'Use My Location'}
            </Button>

            {!loading && (
                <button
                    onClick={onManualSearch}
                    className="w-full py-2 text-dark-400 hover:text-primary-400 text-sm font-medium transition-colors flex items-center justify-center gap-2 group"
                >
                    <svg className="w-4 h-4 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Or enter location manually
                </button>
            )}

            {error && (
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 animate-slide-down">
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <p className="text-red-400 text-sm font-medium">Location Error</p>
                            <p className="text-red-300/80 text-xs mt-1">{error}</p>
                        </div>
                    </div>
                </div>
            )}

            {hasLocation && !error && (
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 animate-slide-down">
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                            <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <div className="flex-1">
                            <p className="text-green-400 text-sm font-medium">
                                {location.name ? 'Location set manually' : 'Location detected successfully'}
                            </p>
                            {location.name && (
                                <p className="text-green-300/80 text-xs mt-1 line-clamp-2">{location.name}</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};