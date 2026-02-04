export const Loader = ({ size = 'md', text = '' }) => {
    const sizes = {
        sm: 'w-8 h-8',
        md: 'w-12 h-12',
        lg: 'w-16 h-16',
    };

    return (
        <div className="flex flex-col items-center justify-center gap-4 py-12">
            <div className="relative">
                <div className={`${sizes[size]} border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin`}></div>
                <div className={`${sizes[size]} border-4 border-transparent border-t-primary-400 rounded-full animate-spin absolute top-0 left-0`} style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}></div>
            </div>
            {text && (
                <p className="text-dark-300 text-sm font-medium animate-pulse">{text}</p>
            )}
        </div>
    );
};

export const SkeletonCard = () => {
    return (
        <div className="bg-dark-800/50 backdrop-blur-md rounded-2xl border border-dark-700/50 p-6 animate-pulse">
            <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-dark-700 rounded-xl"></div>
                <div className="flex-1 space-y-3">
                    <div className="h-5 bg-dark-700 rounded-lg w-3/4"></div>
                    <div className="h-4 bg-dark-700 rounded-lg w-1/2"></div>
                    <div className="h-4 bg-dark-700 rounded-lg w-2/3"></div>
                </div>
            </div>
        </div>
    );
};

export const SkeletonList = ({ count = 3 }) => {
    return (
        <div className="space-y-4">
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonCard key={i} />
            ))}
        </div>
    );
};