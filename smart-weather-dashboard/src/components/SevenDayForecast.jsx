// ============================================================
// 7-DAY FORECAST — Daily forecast cards with gradient
// temperature bars and smooth entrance animations.
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import WeatherIcon from './WeatherIcon';
import { getDayName, formatDate } from '../utils/helpers';

const SevenDayForecast = ({ dailyData }) => {
  // Find global min/max for relative temperature bars
  const allTemps = dailyData.flatMap((d) => [d.temp.min, d.temp.max]);
  const globalMin = Math.min(...allTemps);
  const globalMax = Math.max(...allTemps);
  const range = globalMax - globalMin || 1;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Section header */}
      <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
        <span className="text-xl">📅</span> 7-Day Forecast
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
        {dailyData.map((day, i) => {
          const lowPercent = ((day.temp.min - globalMin) / range) * 100;
          const highPercent = ((day.temp.max - globalMin) / range) * 100;
          const condition = day.weather?.[0]?.main || 'Clear';
          const dayName = i === 0 ? 'Today' : getDayName(day.dt);

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{
                delay: i * 0.08,
                duration: 0.5,
                type: 'spring',
                stiffness: 100,
              }}
              whileHover={{
                scale: 1.05,
                y: -8,
                transition: { duration: 0.2 },
              }}
              className="p-4 rounded-2xl
                bg-white/10 dark:bg-white/5 backdrop-blur-xl
                border border-white/15 dark:border-white/10
                hover:border-indigo-400/30 hover:bg-indigo-500/10
                transition-all duration-300 cursor-default
                flex flex-col items-center gap-2"
            >
              {/* Day name */}
              <span className={`text-sm font-semibold
                ${i === 0 ? 'text-indigo-400' : 'text-gray-600 dark:text-gray-300'}`}>
                {dayName}
              </span>

              {/* Date */}
              <span className="text-xs text-gray-500 dark:text-gray-500">
                {formatDate(day.dt).split(', ')[1]}
              </span>

              {/* Weather icon */}
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
              >
                <WeatherIcon condition={condition} size={44} />
              </motion.div>

              {/* Condition text */}
              <span className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                {day.weather?.[0]?.description}
              </span>

              {/* Temperature range */}
              <div className="flex items-center gap-2 w-full mt-1">
                <span className="text-xs text-blue-400 font-medium w-8 text-right">
                  {Math.round(day.temp.min)}°
                </span>

                {/* Gradient temp bar */}
                <div className="flex-1 h-2 rounded-full bg-white/10 dark:bg-white/5 relative overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${highPercent - lowPercent + 10}%` }}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.8, ease: 'easeOut' }}
                    className="absolute h-full rounded-full bg-gradient-to-r from-blue-400 via-yellow-400 to-orange-500"
                    style={{ left: `${lowPercent}%` }}
                  />
                </div>

                <span className="text-xs text-orange-400 font-medium w-8">
                  {Math.round(day.temp.max)}°
                </span>
              </div>

              {/* Rain probability */}
              {day.pop > 0.1 && (
                <span className="text-xs text-blue-400/80">
                  💧 {Math.round(day.pop * 100)}%
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default SevenDayForecast;
