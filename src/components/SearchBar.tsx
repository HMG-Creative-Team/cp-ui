import React from 'react';
import { Search, MapPin } from 'lucide-react';
import { AdvancedSearchPanel } from './AdvancedSearchPanel';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  location: string;
  setLocation: (location: string) => void;
  onSearch: () => void;
  onLocationSuggestionClick?: (location: string) => void;
}

export function SearchBar({ searchTerm, setSearchTerm, location, setLocation, onSearch, onLocationSuggestionClick }: SearchBarProps) {
  const [showAdvancedSearch, setShowAdvancedSearch] = React.useState(false);
  const [showLocationSuggestions, setShowLocationSuggestions] = React.useState(false);
  const [locationSuggestions] = React.useState([
    'Seattle, WA',
    'San Francisco, CA',
    'Austin, TX',
    'New York, NY',
    'Los Angeles, CA',
    'Denver, CO',
    'Chicago, IL',
    'Boston, MA'
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  const handleLocationSuggestionClick = (suggestedLocation: string) => {
    if (onLocationSuggestionClick) {
      onLocationSuggestionClick(suggestedLocation);
    }
    setShowLocationSuggestions(false);
  };
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Job Search Input */}
          <div className="space-y-2">
            <label className="flex items-center text-sm font-medium text-gray-900">
              <Search className="w-4 h-4 mr-2" />
              What are you looking for?
            </label>
            <input
              type="text"
              placeholder="Job title, skills or keywords"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-500"
            />
          </div>

          {/* Location Input */}
          <div className="space-y-2 relative">
            <label className="flex items-center text-sm font-medium text-gray-900">
              <MapPin className="w-4 h-4 mr-2" />
              Where do you want to work?
            </label>
            <input
              type="text"
              placeholder="City or State"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              onFocus={() => setShowLocationSuggestions(true)}
              onBlur={() => setTimeout(() => setShowLocationSuggestions(false), 200)}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-gray-900 placeholder-gray-500"
            />
            
            {/* Location Suggestions Dropdown */}
            {showLocationSuggestions && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto">
                {locationSuggestions
                  .filter(suggestion => 
                    suggestion.toLowerCase().includes(location.toLowerCase()) ||
                    location === ''
                  )
                  .map((suggestion, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleLocationSuggestionClick(suggestion)}
                      className="w-full text-left px-4 py-3 hover:bg-blue-50 hover:text-blue-700 transition-colors text-sm border-b border-gray-100 last:border-b-0"
                    >
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-gray-400" />
                        {suggestion}
                      </div>
                    </button>
                  ))
                }
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <button
            type="button"
            onClick={() => setShowAdvancedSearch(!showAdvancedSearch)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium underline"
          >
            {showAdvancedSearch ? 'Hide Advanced Search' : 'Advanced Search'}
          </button>
          
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 sm:w-auto w-full"
          >
            Search
          </button>
        </div>
      </form>

      <AdvancedSearchPanel 
        isOpen={showAdvancedSearch}
        onClose={() => setShowAdvancedSearch(false)}
      />
    </div>
  );
}