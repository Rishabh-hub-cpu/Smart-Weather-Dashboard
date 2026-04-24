// ============================================================
// WEATHER METRICS PANEL — Animated cards for Humidity,
// Wind, Visibility, Pressure, UV Index, Dew Point.
// Cards animate in sequentially with glassmorphism style.
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Droplets, Wind, Eye, Gauge, Sun, Thermometer } from 'lucide-react';
import { kelvinToCelsius, msToKmh, metersToKm } from '../utils/helpers';

const MetricCard = ({ icon: Icon, label, value, unit, color, index, detail }) => (
  <motion.div
    initial={{ opacity: 0, y: 30, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{
      delay: 0.1 * index, // Sequential animation
      duration: 0.5,
      type: 'spring',
      stiffness: 100,
    }}
    whileHover={{
      scale: 1.05,
      y: -5,
      transition: { duration: 0.2 },
    }}
    className="relative group cursor-default"
  >
    {/* Hover glow effect */}
    <div className={`absolute inset-0 rounded-2xl ${color} opacity-0 group-hover:opacity-100
      transition-opacity duration-300 blur-xl`} />

    <div className="relative p-4 rounded-2xl
      bg-white/10 dark:bg-white/5 backdrop-blur-xl
      border border-white/15 dark:border-white/10
      hover:border-white/30 dark:hover:border-white/20
      transition-all duration-300 h-full"
    >
      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3
        ${color} bg-opacity-20`}>
        <Icon className="w-5 h-5" />
      </div>

      {/* Label */}
      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wider mb-1">
        {label}
      </p>

      {/* Value with animated counter */}
      <div className="flex items-baseline gap-1">
        <motion.span
          key={value}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-gray-800 dark:text-white"
        >
          {value}
        </motion.span>
        <span className="text-sm text-gray-500 dark:text-gray-400">{unit}</span>
      </div>

      {/* Detail text */}
      {detail && (
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{detail}</p>
      )}

      {/* Progress bar (visual indicator) */}
      <div className="mt-3 h-1 rounded-full bg-white/10 dark:bg-white/5 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, (parseFloat(value) / getMax(label)) * 100)}%` }}
          transition={{ delay: 0.2 * index, duration: 1, ease: 'easeOut' }}
          className={`h-full rounded-full ${color.replace('/20', '')} opacity-60`}
        />
      </div>
    </div>
  </motion.div>
);

// Helper to determine max value for progress bar
const getMax = (label) => {
  const maxMap = {
    'Humidity': 100,
    'Wind Speed': 60,
    'Visibility': 20,
    'Pressure': 1050,
    'UV Index': 12,
    'Dew Point': 30,
  };
  return maxMap[label] || 100;
};

// Get qualitative description for metrics
const getDetail = (label, value) => {
  switch (label) {
    case 'Humidity':
      if (value > 80) return 'Very humid — uncomfortable';
      if (value > 60) return 'Moderately humid';
      if (value > 40) return 'Comfortable humidity';
      return 'Dry air';
    case 'Wind Speed':
      if (value > 40) return 'Dangerous winds';
      if (value > 25) return 'Strong breeze';
      if (value > 10) return 'Light breeze';
      return 'Calm';
    case 'Visibility':
      if (value < 2) return 'Very poor visibility';
      if (value < 5) return 'Reduced visibility';
      if (value < 8) return 'Moderate visibility';
      return 'Clear visibility';
    case 'Pressure':
      if (value > 1020) return 'High pressure — fair weather';
      if (value < 1000) return 'Low pressure — storms possible';
      return 'Normal pressure';
    case 'UV Index':
      if (value > 8) return 'Very high — protection needed';
      if (value > 5) return 'High — sunscreen advised';
      if (value > 2) return 'Moderate';
      return 'Low exposure';
    case 'Dew Point':
      if (value > 20) return 'Muggy & uncomfortable';
      if (value > 15) return 'Noticeable humidity';
      return 'Comfortable dew point';
    default:
      return '';
  }
};

const WeatherMetrics = ({ current }) => {
  const metrics = [
    {
      icon: Droplets,
      label: 'Humidity',
      value: current.humidity,
      unit: '%',
      color: 'bg-blue-500/20 text-blue-400',
    },
    {
      icon: Wind,
      label: 'Wind Speed',
      value: msToKmh(current.wind_speed),
      unit: 'km/h',
      color: 'bg-teal-500/20 text-teal-400',
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: metersToKm(current.visibility || 10000),
      unit: 'km',
      color: 'bg-purple-500/20 text-purple-400',
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: current.pressure,
      unit: 'hPa',
      color: 'bg-orange-500/20 text-orange-400',
    },
    {
      icon: Sun,
      label: 'UV Index',
      value: (current.uvi || 0).toFixed(1),
      unit: '',
      color: 'bg-yellow-500/20 text-yellow-400',
    },
    {
      icon: Thermometer,
      label: 'Dew Point',
      value: kelvinToCelsius(current.dew_point || 295),
      unit: '°C',
      color: 'bg-cyan-500/20 text-cyan-400',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {metrics.map((metric, i) => (
        <MetricCard
          key={metric.label}
          {...metric}
          index={i}
          detail={getDetail(metric.label, parseFloat(metric.value))}
        />
      ))}
    </div>
  );
};

export default WeatherMetrics;
