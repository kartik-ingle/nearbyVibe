import { useState } from 'react';
import { CONFIG } from '../../constants/config';
import { getPlaceTypeInfo } from '../../constants/placeTypes';
import { Card } from '../common/Card';

export const FilterPanel = ({
    filters,
    onUpdateFilter,
    availableTypes,
    sortBy,
    onSortChange,
    resultCount
}) => {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <Card className="p-4 space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center">
                        <svg className="w-5 h-5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                        </svg>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-white">Filters & Sort</h3>
                        <p className="text-sm text-dark-400">{resultCount} places found</p>
                    </div>
                </div>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="lg:hidden w-10 h-10 bg-dark-700 hover:bg-dark-600 rounded-xl flex items-center justify-center transition-colors"
                >
                    <svg
                        className={`w-5 h-5 text-white transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>

            {/* Filters */}
            <div className={`space-y-4 ${isExpanded ? 'block' : 'hidden lg:block'}`}>
                {/* Distance Filter */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        </svg>
                        Max Distance
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                        {CONFIG.DISTANCE_PRESETS.map((preset) => (
                            <button
                                key={preset.value}
                                onClick={() => onUpdateFilter('maxDistance', preset.value)}
                                className={`
                  px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${filters.maxDistance === preset.value
                                        ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                                        : 'bg-dark-700 text-dark-300 hover:bg-dark-600'
                                    }
                `}
                            >
                                {preset.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Sort By */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                        </svg>
                        Sort By
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                        <button
                            onClick={() => onSortChange('distance')}
                            className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${sortBy === 'distance'
                                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                                    : 'bg-dark-700 text-dark-300 hover:bg-dark-600'
                                }
              `}
                        >
                            Distance
                        </button>
                        <button
                            onClick={() => onSortChange('name')}
                            className={`
                px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${sortBy === 'name'
                                    ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                                    : 'bg-dark-700 text-dark-300 hover:bg-dark-600'
                                }
              `}
                        >
                            Name
                        </button>
                    </div>
                </div>

                {/* Place Types */}
                {availableTypes.length > 0 && (
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                            Filter by Type
                        </label>
                        <div className="flex flex-wrap gap-2">
                            {availableTypes.slice(0, 8).map((type) => {
                                const typeInfo = getPlaceTypeInfo(type);
                                const isSelected = filters.types.includes(type);

                                return (
                                    <button
                                        key={type}
                                        onClick={() => {
                                            const newTypes = isSelected
                                                ? filters.types.filter((t) => t !== type)
                                                : [...filters.types, type];
                                            onUpdateFilter('types', newTypes);
                                        }}
                                        className={`
                      px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5
                      ${isSelected
                                                ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
                                                : 'bg-dark-700 text-dark-300 hover:bg-dark-600'
                                            }
                    `}
                                    >
                                        <span>{typeInfo.icon}</span>
                                        <span>{typeInfo.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Search */}
                <div className="space-y-2">
                    <label className="text-sm font-medium text-dark-300 flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        Search
                    </label>
                    <input
                        type="text"
                        placeholder="Search places..."
                        value={filters.searchQuery}
                        onChange={(e) => onUpdateFilter('searchQuery', e.target.value)}
                        className="w-full px-4 py-2 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                    />
                </div>
            </div>
        </Card>
    );
};