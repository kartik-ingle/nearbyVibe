import { MOOD_LIST } from '../../constants/moods';
import { Card } from '../common/Card';
import ElectricBorder from '../ElectricBorder'


export const MoodSelector = ({ selectedMood, onSelectMood, disabled }) => {
    return (
        <div className="space-y-6">
            <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-white">
                    What's your vibe today?
                </h2>
                <p className="text-dark-400 text-lg">
                    Choose a mood and discover perfect spots nearby
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {MOOD_LIST.map((mood, index) => {
                    const isSelected = selectedMood === mood.id;

                    return (
                        <ElectricBorder
                            color="#7df9ff"
                            speed={1}
                            chaos={0.12}
                            thickness={2}
                            style={{ borderRadius: 16 }}
                        >
                            <div>
                                <p style={{ margin: '6px 0 0', opacity: 0.8 }}>

                                </p>
                            </div>
                            <Card
                                key={mood.id}
                                hover={!disabled}
                                onClick={() => !disabled && onSelectMood(mood.id)}
                                className={`
                p-6 relative overflow-hidden group
                ${isSelected ? 'ring-2 ring-primary-500 shadow-lg shadow-primary-500/20' : ''}
                ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
                transition-all duration-300
              `}
                                style={{
                                    animationDelay: `${index * 0.1}s`,
                                }}
                            >
                                {/* Gradient overlay */}
                                <div
                                    className={`absolute inset-0 bg-gradient-to-br ${mood.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                                ></div>

                                {/* Content */}
                                <div className="relative z-10 space-y-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-5xl">{mood.icon}</span>
                                        {isSelected && (
                                            <div className="w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center animate-scale-in">
                                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>

                                    <div>
                                        <h3 className="text-xl font-bold text-white mb-1">
                                            {mood.label}
                                        </h3>
                                        <p className="text-dark-400 text-sm leading-relaxed">
                                            {mood.description}
                                        </p>
                                    </div>

                                    {/* Decorative element */}
                                    <div className={`h-1 w-0 group-hover:w-full bg-gradient-to-r ${mood.gradient} rounded-full transition-all duration-500`}></div>
                                </div>

                                {/* Animated corner decoration */}
                                {isSelected && (
                                    <div className="absolute top-0 right-0 w-20 h-20">
                                        <div className={`absolute top-0 right-0 w-full h-full bg-gradient-to-bl ${mood.gradient} opacity-20 rounded-bl-full animate-pulse`}></div>
                                    </div>
                                )}
                            </Card>
                        </ElectricBorder>
                    );
                })}
            </div>
        </div>
    );
};