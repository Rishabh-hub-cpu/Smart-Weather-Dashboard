// ============================================================
// TRAVEL SUGGESTIONS — Smart destination recommendations
// based on weather + season. Each suggestion explains WHY.
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { getTravelSuggestions } from '../engine/travelEngine';

const TravelSuggestions = ({ weatherData }) => {
  const suggestions = getTravelSuggestions(weatherData.current);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Section header */}
      <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
        <span className="text-xl">✈️</span> Smart Travel Suggestions
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {suggestions.map((suggestion, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6, type: 'spring' }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="relative group overflow-hidden"
          >
            <div className="relative p-5 rounded-2xl
              bg-white/10 dark:bg-white/5 backdrop-blur-2xl
              border border-white/15 dark:border-white/10
              hover:border-indigo-400/30
              transition-all duration-300 h-full"
            >
              {/* Background gradient on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                transition-opacity duration-500
                bg-gradient-to-br from-purple-500/5 via-indigo-500/5 to-cyan-500/5" />

              <div className="relative">
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{suggestion.image}</span>
                    <div>
                      <h3 className="font-bold text-gray-800 dark:text-white text-sm">
                        {suggestion.destination}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 font-medium">
                          {suggestion.type}
                        </span>
                        {suggestion.idealTemp && (
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            🌡️ {suggestion.idealTemp}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <span className="text-2xl">{suggestion.icon}</span>
                </div>

                {/* WHY this is recommended */}
                <div className="p-3 rounded-xl bg-white/5 dark:bg-white/5 border border-white/10 mb-3">
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-semibold mb-1 uppercase tracking-wider">
                    Why recommended
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {suggestion.reason}
                  </p>
                </div>

                {/* Activities */}
                <div className="flex flex-wrap gap-1.5">
                  {suggestion.activities.map((activity, j) => (
                    <motion.span
                      key={j}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + j * 0.1 }}
                      className="text-xs px-2.5 py-1 rounded-full
                        bg-white/10 dark:bg-white/5 text-gray-600 dark:text-gray-300
                        border border-white/10"
                    >
                      {activity}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TravelSuggestions;
