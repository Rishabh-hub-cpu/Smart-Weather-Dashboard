// ============================================================
// DATA VISUALIZATION — Animated charts using Recharts.
// Includes: Temperature trend, Humidity, Rain probability,
// AQI meter, and Comfort level scale.
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadialBarChart, RadialBar, Legend,
} from 'recharts';
import { generateTempTrendData, generateWeeklyData } from '../utils/mockData';
import { kelvinToCelsius, msToKmh } from '../utils/helpers';
import { interpretWeather } from '../engine/aiInterpreter';

// Glassmorphism card wrapper for charts
const ChartCard = ({ title, icon, children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.6, type: 'spring' }}
    className="p-5 rounded-2xl
      bg-white/10 dark:bg-white/5 backdrop-blur-2xl
      border border-white/15 dark:border-white/10
      hover:border-indigo-400/20 transition-all duration-300"
  >
    <h3 className="text-sm font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
      <span>{icon}</span> {title}
    </h3>
    {children}
  </motion.div>
);

// Custom tooltip style
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="p-3 rounded-xl bg-gray-900/90 backdrop-blur-xl border border-white/10 shadow-xl">
      <p className="text-xs text-gray-400 mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {entry.value}{entry.unit || ''}
        </p>
      ))}
    </div>
  );
};

const DataVisualization = ({ weatherData }) => {
  const { current, hourly, daily, aqi } = weatherData;

  // Prepare data for charts
  const tempTrendData = hourly.slice(0, 12).map((h, i) => ({
    time: i === 0 ? 'Now' : `+${i}h`,
    temp: Math.round(h.temp),
    feelsLike: Math.round(h.feels_like),
  }));

  const humidityData = hourly.slice(0, 12).map((h, i) => ({
    time: i === 0 ? 'Now' : `+${i}h`,
    humidity: Math.round(h.humidity),
  }));

  const rainData = hourly.slice(0, 12).map((h, i) => ({
    time: i === 0 ? 'Now' : `+${i}h`,
    rain: Math.round(h.pop * 100),
  }));

  // AQI gauge data
  const aqiData = [
    { name: 'AQI', value: aqi, fill: aqi > 200 ? '#EF4444' : aqi > 100 ? '#F59E0B' : aqi > 50 ? '#EAB308' : '#22C55E' },
  ];

  // Comfort level (from AI engine)
  const insights = interpretWeather(current, aqi);
  const comfortLevel = insights.health.comfort;
  const comfortData = [
    { name: 'Comfort', value: comfortLevel, fill: comfortLevel > 70 ? '#22C55E' : comfortLevel > 40 ? '#EAB308' : '#EF4444' },
  ];

  return (
    <div>
      {/* Section header */}
      <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
        <span className="text-xl">📊</span> Smart Data Visualization
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. TEMPERATURE TREND */}
        <ChartCard title="Temperature Trend" icon="🌡️" delay={0}>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={tempTrendData}>
              <defs>
                <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="feelsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fill: '#9CA3AF', fontSize: 11 }} axisLine={false} />
              <YAxis tick={{ fill: '#9CA3AF', fontSize: 11 }} axisLine={false} domain={['auto', 'auto']} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="temp" name="Temperature" stroke="#F59E0B" fill="url(#tempGrad)" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="feelsLike" name="Feels Like" stroke="#8B5CF6" fill="url(#feelsGrad)" strokeWidth={2} dot={false} strokeDasharray="5 5" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-4 justify-center mt-2 text-xs">
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-amber-500 rounded" /> Temperature</span>
            <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-purple-500 rounded border-dashed" /> Feels Like</span>
          </div>
        </ChartCard>

        {/* 2. HUMIDITY TREND */}
        <ChartCard title="Humidity Trend" icon="💧" delay={0.1}>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={humidityData}>
              <defs>
                <linearGradient id="humGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fill: '#9CA3AF', fontSize: 11 }} axisLine={false} />
              <YAxis tick={{ fill: '#9CA3AF', fontSize: 11 }} axisLine={false} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="humidity" name="Humidity (%)" stroke="#3B82F6" fill="url(#humGrad)" strokeWidth={2} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 3. RAIN PROBABILITY */}
        <ChartCard title="Rain Probability" icon="🌧️" delay={0.2}>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={rainData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="time" tick={{ fill: '#9CA3AF', fontSize: 11 }} axisLine={false} />
              <YAxis tick={{ fill: '#9CA3AF', fontSize: 11 }} axisLine={false} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="rain" name="Rain (%)" fill="#6366F1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* 4. AQI METER + COMFORT LEVEL */}
        <ChartCard title="Air Quality & Comfort" icon="🌬️" delay={0.3}>
          <div className="flex items-center justify-around h-[200px]">
            {/* AQI Gauge */}
            <div className="text-center">
              <ResponsiveContainer width={140} height={140}>
                <RadialBarChart
                  cx="50%" cy="50%"
                  innerRadius="60%" outerRadius="90%"
                  barSize={12}
                  data={aqiData}
                  startAngle={180}
                  endAngle={0}
                >
                  <RadialBar
                    background={{ fill: 'rgba(255,255,255,0.05)' }}
                    dataKey="value"
                    cornerRadius={10}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="-mt-16 text-center">
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{aqi}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  AQI — {aqi > 200 ? 'Hazardous' : aqi > 100 ? 'Unhealthy' : aqi > 50 ? 'Moderate' : 'Good'}
                </p>
              </div>
            </div>

            {/* Comfort Level */}
            <div className="text-center">
              <ResponsiveContainer width={140} height={140}>
                <RadialBarChart
                  cx="50%" cy="50%"
                  innerRadius="60%" outerRadius="90%"
                  barSize={12}
                  data={comfortData}
                  startAngle={180}
                  endAngle={0}
                >
                  <RadialBar
                    background={{ fill: 'rgba(255,255,255,0.05)' }}
                    dataKey="value"
                    cornerRadius={10}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="-mt-16 text-center">
                <p className="text-2xl font-bold text-gray-800 dark:text-white">{comfortLevel}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Comfort — {comfortLevel > 70 ? 'Good' : comfortLevel > 40 ? 'Fair' : 'Poor'}
                </p>
              </div>
            </div>
          </div>
        </ChartCard>
      </div>
    </div>
  );
};

export default DataVisualization;
