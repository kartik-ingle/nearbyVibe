export const Card = ({
    children,
    className = '',
    hover = false,
    onClick,
    gradient = false,
    ...props
}) => {
    const baseStyles = 'bg-dark-800/50 backdrop-blur-md rounded-2xl border border-dark-700/50 transition-all duration-300';
    const hoverStyles = hover ? 'hover:shadow-2xl hover:scale-[1.02] hover:border-primary-500/50 cursor-pointer' : '';
    const gradientStyles = gradient ? 'bg-gradient-to-br from-dark-800/80 to-dark-900/80' : '';

    return (
        <div
            className={`${baseStyles} ${hoverStyles} ${gradientStyles} ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
        </div>
    );
};