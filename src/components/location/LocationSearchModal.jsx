import { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { searchLocation } from '../../services/nominatimAPI';
import { Button } from '../common/Button';

export const LocationSearchModal = ({ isOpen, onClose, onSelectLocation }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!isOpen) {
            setQuery('');
            setResults([]);
            setError(null);
        }
    }, [isOpen]);

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!query.trim() || query.length < 3) return;

        setLoading(true);
        setError(null);
        try {
            const data = await searchLocation(query);
            setResults(data);
            if (data.length === 0) {
                setError('No locations found. Try a more specific search.');
            }
        } catch (err) {
            setError('Failed to search location. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Search Location">
            <div className="space-y-6">
                <form onSubmit={handleSearch} className="relative">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Enter city, address or landmark..."
                        className="w-full bg-dark-800 border border-dark-700 rounded-xl px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
                        autoFocus
                    />
                    <div className="absolute right-2 top-1.5">
                        <Button
                            type="submit"
                            variant="primary"
                            size="sm"
                            loading={loading}
                            disabled={query.length < 3}
                        >
                            Search
                        </Button>
                    </div>
                </form>

                <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                    {loading && (
                        <div className="flex flex-col items-center justify-center py-8 text-dark-400">
                            <div className="w-8 h-8 border-4 border-primary-500/20 border-t-primary-500 rounded-full animate-spin mb-3"></div>
                            <p className="text-sm">Searching locations...</p>
                        </div>
                    )}

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 text-center">
                            <p className="text-red-400 text-sm">{error}</p>
                        </div>
                    )}

                    {!loading && !error && results.map((result, index) => (
                        <button
                            key={index}
                            onClick={() => onSelectLocation(result)}
                            className="w-full text-left p-4 bg-dark-800/50 hover:bg-dark-700/50 border border-dark-700/50 rounded-xl transition-all group animate-fade-in"
                        >
                            <div className="flex items-start gap-3">
                                <div className="mt-1 w-8 h-8 bg-dark-700 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500/20 transition-colors">
                                    <svg className="w-5 h-5 text-dark-400 group-hover:text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-white font-medium line-clamp-2">{result.name}</p>
                                    <p className="text-dark-400 text-xs mt-1 capitalize">{result.type || 'Location'}</p>
                                </div>
                            </div>
                        </button>
                    ))}

                    {!loading && !error && query === '' && (
                        <div className="text-center py-12 text-dark-500">
                            <svg className="w-12 h-12 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <p>Search for a place to set your location</p>
                        </div>
                    )}
                </div>
            </div>
        </Modal>
    );
};
