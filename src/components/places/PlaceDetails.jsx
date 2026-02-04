import { Modal } from '../common/Modal';
import { getPlaceTypeInfo } from '../../constants/placeTypes';
import { formatDistance, getWalkingTime } from '../../utils/distance';
import { formatOpeningHours } from '../../utils/formatters';

export const PlaceDetails = ({ place, userLocation, isOpen, onClose }) => {
    if (!place) return null;

    const typeInfo = getPlaceTypeInfo(place.type);
    const origin = userLocation ? `${userLocation.lat},${userLocation.lng}` : 'My Location';

    return (
        <Modal isOpen={isOpen} onClose={onClose} title={place.name}>
            <div className="space-y-6">
                {/* Header Info */}
                <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-2xl flex items-center justify-center text-4xl border border-primary-500/30 shadow-lg flex-shrink-0">
                        {typeInfo.icon}
                    </div>
                    <div className="flex-1">
                        <div className="flex flex-wrap gap-2 mb-2">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-dark-800 rounded-lg text-sm font-medium text-dark-200 border border-dark-700">
                                <span>{typeInfo.icon}</span>
                                <span>{typeInfo.label}</span>
                            </span>
                            {place.cuisine && (
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-dark-800 rounded-lg text-sm font-medium text-dark-200 border border-dark-700">
                                    🍽️ {place.cuisine}
                                </span>
                            )}
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-1.5 text-primary-400 font-bold">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                </svg>
                                <span>{formatDistance(place.distance)} away</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-dark-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>{getWalkingTime(place.distance)} walk</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 gap-3">
                    {place.wifi && (
                        <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-3">
                            <div className="flex items-center gap-2 text-green-400">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                                </svg>
                                <span className="font-medium text-sm">WiFi Available</span>
                            </div>
                        </div>
                    )}
                    {place.outdoor && (
                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-3">
                            <div className="flex items-center gap-2 text-blue-400">
                                <span className="text-xl">☀️</span>
                                <span className="font-medium text-sm">Outdoor Seating</span>
                            </div>
                        </div>
                    )}
                    {place.wheelchair && (
                        <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-3">
                            <div className="flex items-center gap-2 text-purple-400">
                                <span className="text-xl">♿</span>
                                <span className="font-medium text-sm">Accessible</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Details */}
                <div className="space-y-4">
                    {place.address && (
                        <div className="flex items-start gap-3 p-4 bg-dark-800/50 rounded-xl border border-dark-700/50">
                            <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-dark-300 mb-1">Address</p>
                                <p className="text-white">{place.address}</p>
                            </div>
                        </div>
                    )}

                    {place.openingHours && (
                        <div className="flex items-start gap-3 p-4 bg-dark-800/50 rounded-xl border border-dark-700/50">
                            <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-dark-300 mb-1">Opening Hours</p>
                                <p className="text-white font-mono text-sm">{formatOpeningHours(place.openingHours)}</p>
                            </div>
                        </div>
                    )}

                    {place.phone && (
                        <div className="flex items-start gap-3 p-4 bg-dark-800/50 rounded-xl border border-dark-700/50">
                            <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-dark-300 mb-1">Phone</p>
                                <a href={`tel:${place.phone}`} className="text-primary-400 hover:text-primary-300 transition-colors">
                                    {place.phone}
                                </a>
                            </div>
                        </div>
                    )}

                    {place.website && (
                        <div className="flex items-start gap-3 p-4 bg-dark-800/50 rounded-xl border border-dark-700/50">
                            <svg className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                            </svg>
                            <div>
                                <p className="text-sm font-medium text-dark-300 mb-1">Website</p>
                                <a
                                    href={place.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary-400 hover:text-primary-300 transition-colors break-all"
                                >
                                    {place.website}
                                </a>
                            </div>
                        </div>
                    )}
                </div>

                {/* Directions Button */}
                <a
                    href={`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${place.lat},${place.lon}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white py-4 rounded-xl font-bold text-center transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                >
                    <span className="flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                        </svg>
                        Get Directions
                    </span>
                </a>
            </div>
        </Modal>
    );
};