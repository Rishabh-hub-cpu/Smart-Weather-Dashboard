// ============================================================
// SEARCH BAR — City search with animated input & ripple button
// ============================================================

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, loading }) => {
  const [query, setQuery] = useState('');
  const [ripple, setRipple] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      // Trigger ripple animation
      setRipple(true);
      setTimeout(() => setRipple(false), 600);
      onSearch(query.trim());
    }
  };

  // Quick-access cities
  const quickCities = ['New Delhi', 'London', 'Tokyo', 'New York', 'Sydney', 'Dubai'];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-2xl mx-auto"
    >
      {/* Search form */}
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center">
          <MapPin className="absolute left-4 w-5 h-5 text-indigo-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a city..."
            className="w-full pl-12 pr-28 py-4 rounded-2xl
              bg-white/10 dark:bg-white/5 backdrop-blur-xl
              border border-white/20 dark:border-white/10
              text-gray-800 dark:text-white placeholder-gray-500 dark:placeholder-gray-400
              focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-400
              transition-all duration-300
              text-base font-medium"
          />
          <motion.button
            type="submit"
            disabled={loading || !query.trim()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`absolute right-2 px-6 py-2.5 rounded-xl
              bg-gradient-to-r from-indigo-600 to-purple-600
              hover:from-indigo-500 hover:to-purple-500
              text-white font-semibold text-sm
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-300 overflow-hidden
              ${ripple ? 'animate-pulse' : ''}`}
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4" />
                <span>Search</span>
              </div>
            )}
          </motion.button>
        </div>
      </form>

      {/* Quick city tags */}
      <div className="flex flex-wrap gap-2 mt-3 justify-center">
        {quickCities.map((city) => (
          <motion.button
            key={city}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setQuery(city);
              onSearch(city);
            }}
            className="px-3 py-1.5 text-xs rounded-full
              bg-white/10 dark:bg-white/5 backdrop-blur-sm
              border border-white/15 dark:border-white/10
              text-gray-600 dark:text-gray-300 hover:text-white
              hover:bg-indigo-600/30 hover:border-indigo-400/40
              transition-all duration-200 cursor-pointer"
          >
            {city}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default SearchBar;
