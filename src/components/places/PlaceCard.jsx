import { Card } from '../common/Card';
import { getPlaceTypeInfo } from '../../constants/placeTypes';
import { formatDistance, getWalkingTime } from '../../utils/distance';

export const PlaceCard = ({ place, onClick, isSelected }) => {
    const typeInfo = getPlaceTypeInfo(place.type);

    return (
        <Card
            hover
            onClick={onClick}
            className={`
        p-5 transition-all duration-300
        ${isSelected ? 'ring-2 ring-primary-500 shadow-xl shadow-primary-500/20 scale-[1.02]' : ''}
      `}
        >
            <div className="flex gap-4">
                {/* Icon */}
                <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-2xl flex items-center justify-center text-3xl border border-primary-500/30 shadow-lg">
                        {typeInfo.icon}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 space-y-2">
                    {/* Title & Type */}
                    <div>
                        <h3 className="text-lg font-bold text-white truncate">
                            {place.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-dark-700 rounded-lg text-xs font-medium text-dark-300">
                                <span>{typeInfo.icon}</span>
                                <span>{typeInfo.label}</span>
                            </span>
                            {place.cuisine && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-dark-700 rounded-lg text-xs font-medium text-dark-300">
                                    🍽️ {place.cuisine}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Distance & Time */}
                    <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1.5 text-primary-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            </svg>
                            <span className="font-bold">{formatDistance(place.distance)}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-dark-400">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-xs">{getWalkingTime(place.distance)} walk</span>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2">
                        {place.wifi && (
                            <span className="inline-flex items-center gap-1 text-xs text-green-400">
                                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                                </svg>
                                WiFi
                            </span>
                        )}
                        {place.outdoor && (
                            <span className="inline-flex items-center gap-1 text-xs text-blue-400">
                                ☀️ Outdoor
                            </span>
                        )}
                        {place.wheelchair && (
                            <span className="inline-flex items-center gap-1 text-xs text-purple-400">
                                ♿ Accessible
                            </span>
                        )}
                    </div>

                    {/* Address */}
                    {place.address && (
                        <p className="text-xs text-dark-400 truncate">{place.address}</p>
                    )}
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0 self-center">
                    <svg
                        className={`w-6 h-6 text-dark-500 transition-all duration-300 ${isSelected ? 'rotate-90 text-primary-500' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </div>
            </div>

            {/* Hover effect line */}
            <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full transition-all duration-500 mt-4 ${isSelected ? 'w-full' : ''}`}></div>
        </Card>
    );
};