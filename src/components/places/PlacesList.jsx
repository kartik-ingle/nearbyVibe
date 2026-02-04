import { PlaceCard } from './PlaceCard';
import { SkeletonList } from '../common/Loader';

export const PlacesList = ({ places, loading, onSelectPlace, selectedPlace }) => {
    if (loading) {
        return (
            <div className="space-y-4">
                <SkeletonList count={5} />
            </div>
        );
    }

    if (!places || places.length === 0) {
        return (
            <div className="bg-dark-800/30 backdrop-blur-sm rounded-2xl border border-dark-700/50 p-12 text-center animate-fade-in">
                <div className="w-20 h-20 bg-dark-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">No places found</h3>
                <p className="text-dark-400 max-w-md mx-auto">
                    Try adjusting your filters or search radius to discover more places nearby
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {places.map((place, index) => (
                <div
                    key={place.id}
                    className="animate-slide-up"
                    style={{
                        animationDelay: `${index * 0.05}s`,
                        animationFillMode: 'backwards',
                    }}
                >
                    <div className="cursor-pointer group overflow-hidden p-5 duration-1000 hover:duration-1000 relative w-full h-auto bg-neutral-800 rounded-xl">
                        {/* Animated decorative elements */}
                        <div className="group-hover:-rotate-45 bg-transparent group-hover:scale-150 -top-12 -left-12 absolute shadow-yellow-800 shadow-inner rounded-xl transition-all ease-in-out group-hover:duration-1000 duration-1000 w-24 h-24"></div>
                        <div className="group-hover:rotate-45 bg-transparent group-hover:scale-150 top-44 left-14 absolute shadow-red-800 shadow-inner rounded-xl transition-all ease-in-out group-hover:duration-1000 duration-1000 w-24 h-24"></div>
                        <div className="group-hover:-rotate-45 bg-transparent group-hover:scale-150 top-24 left-56 absolute shadow-sky-800 shadow-inner rounded-xl transition-all ease-in-out group-hover:duration-1000 duration-1000 w-24 h-24"></div>
                        <div className="group-hover:-rotate-45 bg-transparent group-hover:scale-150 top-12 left-12 absolute shadow-red-800 shadow-inner rounded-xl transition-all ease-in-out group-hover:duration-1000 duration-1000 w-12 h-12"></div>
                        <div className="group-hover:rotate-45 bg-transparent group-hover:scale-150 top-12 left-12 absolute shadow-green-800 shadow-inner rounded-xl transition-all ease-in-out group-hover:duration-1000 duration-1000 w-44 h-44"></div>
                        <div className="group-hover:rotate-45 bg-transparent group-hover:scale-150 -top-24 -left-12 absolute shadow-sky-800 shadow-inner rounded-xl transition-all ease-in-out group-hover:duration-1000 duration-1000 w-64 h-64"></div>
                        <div className="group-hover:-rotate-45 bg-transparent group-hover:scale-150 top-24 left-12 absolute shadow-sky-500 shadow-inner rounded-xl transition-all ease-in-out group-hover:duration-1000 duration-1000 w-4 h-4"></div>

                        {/* Content container with PlaceCard */}
                        <div className="w-full h-full relative z-10">
                            <PlaceCard
                                place={place}
                                onClick={() => onSelectPlace(place)}
                                isSelected={selectedPlace?.id === place.id}
                            />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};