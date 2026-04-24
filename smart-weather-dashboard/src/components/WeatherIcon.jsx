// ============================================================
// ANIMATED WEATHER ICONS — SVG-based animated weather icons
// Each icon animates with CSS keyframes + Framer Motion
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';

/**
 * Returns an animated SVG weather icon based on condition string
 * @param {string} condition - Weather condition (Clear, Clouds, Rain, etc.)
 * @param {number} size - Icon size in pixels (default: 64)
 */
const WeatherIcon = ({ condition = 'Clear', size = 64 }) => {
  const s = size;
  const half = s / 2;

  switch (condition) {
    case 'Clear':
      return (
        <motion.svg
          width={s} height={s} viewBox="0 0 100 100"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          {/* Sun body */}
          <circle cx="50" cy="50" r="20" fill="#FBBF24" />
          {/* Sun rays */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <motion.line
              key={i}
              x1="50" y1="15" x2="50" y2="8"
              stroke="#FBBF24" strokeWidth="3" strokeLinecap="round"
              transform={`rotate(${angle} 50 50)`}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
          {/* Glow */}
          <circle cx="50" cy="50" r="24" fill="none" stroke="#FDE68A" strokeWidth="1" opacity="0.5" />
        </motion.svg>
      );

    case 'Clouds':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          <motion.g
            animate={{ x: [-3, 3, -3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* Back cloud */}
            <ellipse cx="55" cy="52" rx="28" ry="18" fill="#94A3B8" opacity="0.6" />
            {/* Front cloud */}
            <ellipse cx="45" cy="55" rx="30" ry="20" fill="#CBD5E1" />
            <circle cx="32" cy="48" r="16" fill="#CBD5E1" />
            <circle cx="52" cy="42" r="18" fill="#CBD5E1" />
            <circle cx="68" cy="50" r="14" fill="#CBD5E1" />
          </motion.g>
        </svg>
      );

    case 'Rain':
    case 'Drizzle':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          {/* Cloud */}
          <ellipse cx="50" cy="35" rx="28" ry="16" fill="#64748B" />
          <circle cx="35" cy="30" r="14" fill="#64748B" />
          <circle cx="60" cy="28" r="12" fill="#64748B" />
          {/* Rain drops */}
          {[30, 45, 60, 70, 38, 55].map((x, i) => (
            <motion.line
              key={i}
              x1={x} y1={52 + (i % 3) * 5} x2={x - 3} y2={62 + (i % 3) * 5}
              stroke="#60A5FA" strokeWidth="2" strokeLinecap="round"
              animate={{ y: [0, 15, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.8 + i * 0.1, repeat: Infinity, delay: i * 0.15 }}
            />
          ))}
        </svg>
      );

    case 'Thunderstorm':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          {/* Dark cloud */}
          <ellipse cx="50" cy="30" rx="30" ry="18" fill="#475569" />
          <circle cx="33" cy="25" r="15" fill="#475569" />
          <circle cx="62" cy="23" r="13" fill="#475569" />
          {/* Lightning bolt */}
          <motion.polygon
            points="48,42 42,58 50,58 44,78 60,52 52,52 58,42"
            fill="#FBBF24"
            animate={{ opacity: [0, 1, 0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          {/* Rain */}
          {[35, 50, 65].map((x, i) => (
            <motion.line
              key={i}
              x1={x} y1={50} x2={x - 2} y2={60}
              stroke="#60A5FA" strokeWidth="1.5" strokeLinecap="round"
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </svg>
      );

    case 'Snow':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          {/* Cloud */}
          <ellipse cx="50" cy="30" rx="28" ry="15" fill="#94A3B8" />
          <circle cx="35" cy="26" r="13" fill="#94A3B8" />
          <circle cx="60" cy="24" r="12" fill="#94A3B8" />
          {/* Snowflakes */}
          {[30, 45, 60, 70, 38, 55].map((x, i) => (
            <motion.text
              key={i}
              x={x} y={55 + (i % 3) * 8}
              fill="white" fontSize="8" textAnchor="middle"
              animate={{ y: [0, 20, 0], opacity: [1, 0.3, 1], rotate: [0, 180, 360] }}
              transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
            >
              ❄
            </motion.text>
          ))}
        </svg>
      );

    case 'Mist':
    case 'Fog':
    case 'Haze':
      return (
        <svg width={s} height={s} viewBox="0 0 100 100">
          {[30, 42, 54, 66].map((y, i) => (
            <motion.line
              key={i}
              x1="20" y1={y} x2="80" y2={y}
              stroke="#94A3B8" strokeWidth="4" strokeLinecap="round"
              animate={{ opacity: [0.3, 0.7, 0.3], x: [-5, 5, -5] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
        </svg>
      );

    default:
      return (
        <motion.svg
          width={s} height={s} viewBox="0 0 100 100"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <circle cx="50" cy="50" r="20" fill="#FBBF24" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="#FDE68A" strokeWidth="1" opacity="0.4" />
        </motion.svg>
      );
  }
};

export default WeatherIcon;
