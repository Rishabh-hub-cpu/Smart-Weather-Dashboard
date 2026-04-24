// ============================================================
// APP.JSX — Root application component
// Orchestrates all panels, manages state, and renders
// the complete Smart Weather Dashboard Interpreter.
// ============================================================

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Zap } from 'lucide-react';

// Context
import { useTheme } from './context/ThemeContext';

// Hooks
import useWeather from './hooks/useWeather';

// Components
import SearchBar from './components/SearchBar';
import ThemeToggle from './components/ThemeToggle';
import HeroWeatherPanel from './components/HeroWeatherPanel';
import WeatherMetrics from './components/WeatherMetrics';
import HourlyForecast from './components/HourlyForecast';
import SevenDayForecast from './components/SevenDayForecast';
import AIInsights from './components/AIInsights';
import TravelSuggestions from './components/TravelSuggestions';
import AlertBanner from './components/AlertBanner';
import DataVisualization from './components/DataVisualization';
import DynamicBackground from './components/DynamicBackground';
import SkeletonLoader from './components/SkeletonLoader';

const App = () => {
  const { isDark } = useTheme();
  const { weatherData, loading, error, fetchWeather } = useWeather();
  const [showIntro, setShowIntro] = useState(true);

  // Dismiss intro after 2.5 seconds
  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // Determine current weather condition for dynamic background
  const condition = weatherData?.current?.weather?.[0]?.main || 'Clear';

  return (
    <div className={`min-h-screen relative transition-colors duration-500
      ${isDark
        ? 'bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950 text-white'
        : 'bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-gray-900'
      }`}
    >
      {/* Dynamic animated background */}
      {weatherData && <DynamicBackground condition={condition} />}

      {/* ========== PAGE LOAD ANIMATION ========== */}
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-50 flex items-center justify-center
              bg-gradient-to-br from-gray-950 via-indigo-950 to-gray-950"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.8, type: 'spring' }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600
                  flex items-center justify-center shadow-2xl shadow-indigo-500/30"
              >
                <Brain className="w-10 h-10 text-white" />
              </motion.div>
              <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
                Smart Weather Dashboard
              </h1>
              <p className="text-indigo-400 font-medium flex items-center justify-center gap-2">
                <Zap className="w-4 h-4" />
                AI-Powered Climate Intelligence
              </p>
              <motion.div
                animate={{ width: ['0%', '100%'] }}
                transition={{ duration: 2, ease: 'easeInOut' }}
                className="h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mt-6 mx-auto max-w-xs"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========== MAIN CONTENT ========== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-6">
        {/* ---- HEADER ---- */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600
              flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight text-gray-800 dark:text-white">
                Smart Weather
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 -mt-0.5">
                AI Dashboard Interpreter
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Status indicator */}
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full
              bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-emerald-400 font-medium">AI Active</span>
            </div>
            <ThemeToggle />
          </div>
        </motion.header>

        {/* ---- SEARCH BAR ---- */}
        <div className="mb-8">
          <SearchBar onSearch={fetchWeather} loading={loading} />
        </div>

        {/* ---- ERROR MESSAGE ---- */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30
                text-amber-300 text-sm text-center"
            >
              ⚠️ {error} — Showing demo data instead.
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---- LOADING STATE ---- */}
        {loading && <SkeletonLoader />}

        {/* ---- WEATHER DASHBOARD ---- */}
        <AnimatePresence mode="wait">
          {weatherData && !loading && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* ALERT BANNERS (if any) */}
              <AlertBanner weatherData={weatherData} />

              {/* HERO PANEL */}
              <HeroWeatherPanel weatherData={weatherData} />

              {/* WEATHER METRICS */}
              <WeatherMetrics current={weatherData.current} />

              {/* HOURLY FORECAST */}
              <HourlyForecast hourlyData={weatherData.hourly} />

              {/* DATA VISUALIZATION */}
              <DataVisualization weatherData={weatherData} />

              {/* AI INSIGHTS */}
              <AIInsights weatherData={weatherData} />

              {/* 7-DAY FORECAST */}
              <SevenDayForecast dailyData={weatherData.daily} />

              {/* TRAVEL SUGGESTIONS */}
              <TravelSuggestions weatherData={weatherData} />

              {/* FOOTER */}
              <motion.footer
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-center py-8 border-t border-white/5"
              >
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  ⚡ Smart Weather Dashboard Interpreter — AI-Powered Climate Intelligence
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-600 mt-1">
                  Built with React + Vite + TailwindCSS + Framer Motion + Recharts
                </p>
              </motion.footer>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ---- EMPTY STATE (before search) ---- */}
        {!weatherData && !loading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-32"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-7xl mb-6"
            >
              🌤️
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Search for a city to begin
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
              Enter any city name above to get AI-powered weather insights,
              forecasts, travel suggestions, and smart alerts.
            </p>

            {/* Animated gradient ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="w-32 h-32 mx-auto mt-8 rounded-full
                border-2 border-dashed border-indigo-500/20"
            />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default App;
