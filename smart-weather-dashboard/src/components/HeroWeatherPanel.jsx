// ============================================================
// HERO WEATHER PANEL — Main display with city name,
// animated temperature, condition, feels-like, real-time
// clock, and AI-generated summary sentence.
// ============================================================

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Thermometer, Eye, Clock } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import useClock from '../hooks/useClock';
import { kelvinToCelsius, msToKmh, getGreeting } from '../utils/helpers';
import { generateAISummary } from '../engine/aiInterpreter';

const HeroWeatherPanel = ({ weatherData }) => {
  const { current, city, aqi } = weatherData;
  const { formatted: clockTime, dateFormatted } = useClock();

  // Animated temperature counter
  const targetTemp = kelvinToCelsius(current.temp);
  const [displayTemp, setDisplayTemp] = useState(0);

  useEffect(() => {
    let frame;
    const start = displayTemp;
    const diff = targetTemp - start;
    const duration = 1000; // 1 second animation
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayTemp(Math.round(start + diff * eased));
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [targetTemp]);

  const feelsLike = kelvinToCelsius(current.feels_like);
  const condition = current.weather?.[0]?.main || 'Clear';
  const description = current.weather?.[0]?.description || 'clear sky';
  const aiSummary = generateAISummary(current, aqi);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="relative overflow-hidden rounded-3xl
        bg-white/10 dark:bg-white/5 backdrop-blur-2xl
        border border-white/20 dark:border-white/10
        shadow-2xl shadow-indigo-500/10"
    >
      {/* Animated gradient border glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 opacity-50 blur-xl" />

      <div className="relative p-6 md:p-8">
        {/* Top row: Location & Clock */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          {/* City */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2"
          >
            <MapPin className="w-5 h-5 text-indigo-400" />
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
              {city}
            </h1>
          </motion.div>

          {/* Clock */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-end"
          >
            <div className="flex items-center gap-2 text-indigo-400">
              <Clock className="w-4 h-4" />
              <span className="font-mono text-lg font-semibold">{clockTime}</span>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">{dateFormatted}</span>
          </motion.div>
        </div>

        {/* Main content: Temperature + Icon + Details */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Icon + Temp */}
          <div className="flex items-center gap-6">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <WeatherIcon condition={condition} size={100} />
            </motion.div>

            <div>
              {/* Animated temperature */}
              <motion.div
                className="flex items-start"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
              >
                <span className="text-7xl md:text-8xl font-black text-gray-800 dark:text-white leading-none">
                  {displayTemp}
                </span>
                <span className="text-3xl font-bold text-indigo-400 mt-2">°C</span>
              </motion.div>

              {/* Condition */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-lg capitalize text-gray-600 dark:text-gray-300 mt-1"
              >
                {description}
              </motion.p>
            </div>
          </div>

          {/* Right: Feels like & Greeting */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="text-center md:text-right space-y-3"
          >
            <div className="flex items-center gap-2 justify-center md:justify-end text-gray-600 dark:text-gray-300">
              <Thermometer className="w-4 h-4 text-orange-400" />
              <span>Feels like <strong className="text-gray-800 dark:text-white">{feelsLike}°C</strong></span>
            </div>
            <p className="text-indigo-400 font-semibold text-lg">{getGreeting()} ☀️</p>
            <div className="flex items-center gap-2 justify-center md:justify-end text-gray-500 dark:text-gray-400 text-xs">
              <Eye className="w-3 h-3" />
              <span>Wind: {msToKmh(current.wind_speed)} km/h</span>
            </div>
          </motion.div>
        </div>

        {/* AI Summary sentence */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-6 p-4 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/10
            border border-indigo-400/20"
        >
          <div className="flex items-start gap-3">
            <span className="text-lg">🤖</span>
            <div>
              <p className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">
                AI Weather Analysis
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                {aiSummary}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default HeroWeatherPanel;
