// ============================================================
// HOURLY FORECAST SLIDER — Horizontally scrollable hourly
// forecast with animated weather icons and smooth hover.
// ============================================================

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { formatTime } from '../utils/helpers';

const HourlyForecast = ({ hourlyData }) => {
  const scrollRef = useRef(null);

  // Scroll handler for navigation arrows
  const scroll = (direction) => {
    if (scrollRef.current) {
      const amount = 200;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -amount : amount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative"
    >
      {/* Section header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <span className="text-xl">🕐</span> Hourly Forecast
        </h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-xl bg-white/10 dark:bg-white/5 backdrop-blur-sm
              border border-white/15 dark:border-white/10 hover:bg-white/20
              dark:hover:bg-white/10 transition-all"
          >
            <ChevronLeft className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-xl bg-white/10 dark:bg-white/5 backdrop-blur-sm
              border border-white/15 dark:border-white/10 hover:bg-white/20
              dark:hover:bg-white/10 transition-all"
          >
            <ChevronRight className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          </button>
        </div>
      </div>

      {/* Scrollable container */}
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto scrollbar-hide pb-2"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {hourlyData.slice(0, 24).map((hour, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03, duration: 0.4 }}
            whileHover={{ scale: 1.08, y: -8, transition: { duration: 0.2 } }}
            className="flex-shrink-0 w-24 p-3 rounded-2xl
              bg-white/10 dark:bg-white/5 backdrop-blur-xl
              border border-white/15 dark:border-white/10
              hover:border-indigo-400/40 hover:bg-indigo-500/10
              transition-all duration-300 cursor-default
              flex flex-col items-center gap-2"
          >
            {/* Time */}
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400">
              {i === 0 ? 'Now' : formatTime(hour.dt)}
            </span>

            {/* Animated icon */}
            <WeatherIcon condition={hour.weather?.[0]?.main || 'Clear'} size={36} />

            {/* Temperature */}
            <span className="text-base font-bold text-gray-800 dark:text-white">
              {Math.round(hour.temp)}°
            </span>

            {/* Rain probability */}
            {hour.pop > 0.1 && (
              <span className="text-xs text-blue-400 font-medium">
                💧 {Math.round(hour.pop * 100)}%
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default HourlyForecast;
