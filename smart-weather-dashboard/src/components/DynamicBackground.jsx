// ============================================================
// DYNAMIC BACKGROUND — Changes according to weather condition
// Sunny → glowing particles, Rain → falling drops,
// Cloudy → drifting clouds, Storm → lightning flashes
// ============================================================

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const DynamicBackground = ({ condition = 'Clear' }) => {
  // Generate particles/elements based on weather condition
  const elements = useMemo(() => {
    switch (condition) {
      case 'Clear':
        // Floating glowing particles
        return Array.from({ length: 30 }, (_, i) => ({
          id: i,
          type: 'particle',
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: 2 + Math.random() * 4,
          delay: Math.random() * 5,
          duration: 3 + Math.random() * 4,
        }));

      case 'Rain':
      case 'Drizzle':
        // Rain drops
        return Array.from({ length: 60 }, (_, i) => ({
          id: i,
          type: 'rain',
          x: Math.random() * 100,
          delay: Math.random() * 2,
          duration: 0.5 + Math.random() * 0.5,
          opacity: 0.2 + Math.random() * 0.3,
        }));

      case 'Clouds':
        // Drifting cloud shapes
        return Array.from({ length: 6 }, (_, i) => ({
          id: i,
          type: 'cloud',
          y: 10 + Math.random() * 60,
          size: 100 + Math.random() * 200,
          delay: i * 4,
          duration: 20 + Math.random() * 15,
          opacity: 0.05 + Math.random() * 0.1,
        }));

      case 'Thunderstorm':
        // Lightning flashes + rain
        return [
          ...Array.from({ length: 40 }, (_, i) => ({
            id: i,
            type: 'rain',
            x: Math.random() * 100,
            delay: Math.random() * 2,
            duration: 0.4 + Math.random() * 0.3,
            opacity: 0.15 + Math.random() * 0.2,
          })),
          ...Array.from({ length: 3 }, (_, i) => ({
            id: 100 + i,
            type: 'lightning',
            delay: 2 + i * 3,
            duration: 6 + Math.random() * 4,
          })),
        ];

      case 'Snow':
        return Array.from({ length: 40 }, (_, i) => ({
          id: i,
          type: 'snow',
          x: Math.random() * 100,
          delay: Math.random() * 5,
          duration: 3 + Math.random() * 4,
          size: 3 + Math.random() * 5,
        }));

      default:
        return Array.from({ length: 15 }, (_, i) => ({
          id: i,
          type: 'particle',
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: 2 + Math.random() * 3,
          delay: Math.random() * 5,
          duration: 4 + Math.random() * 4,
        }));
    }
  }, [condition]);

  // Background gradient based on condition
  const bgGradient = {
    Clear: 'from-amber-900/20 via-orange-900/10 to-sky-900/20',
    Clouds: 'from-slate-800/30 via-gray-800/20 to-slate-900/30',
    Rain: 'from-blue-900/30 via-slate-900/20 to-indigo-900/30',
    Drizzle: 'from-blue-900/20 via-slate-900/15 to-indigo-900/20',
    Thunderstorm: 'from-gray-900/40 via-purple-900/20 to-slate-900/40',
    Snow: 'from-blue-100/10 via-white/5 to-indigo-100/10',
    Mist: 'from-gray-600/20 via-slate-600/10 to-gray-700/20',
    Fog: 'from-gray-600/20 via-slate-600/10 to-gray-700/20',
    Haze: 'from-yellow-900/10 via-gray-800/10 to-orange-900/10',
  }[condition] || 'from-indigo-900/20 via-purple-900/10 to-blue-900/20';

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden bg-gradient-to-br ${bgGradient} z-0`}>
      {elements.map((el) => {
        if (el.type === 'particle') {
          return (
            <motion.div
              key={el.id}
              className="absolute rounded-full bg-yellow-400/30"
              style={{
                left: `${el.x}%`,
                top: `${el.y}%`,
                width: el.size,
                height: el.size,
              }}
              animate={{
                y: [-20, 20, -20],
                x: [-10, 10, -10],
                opacity: [0.2, 0.6, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: el.duration,
                repeat: Infinity,
                delay: el.delay,
                ease: 'easeInOut',
              }}
            />
          );
        }

        if (el.type === 'rain') {
          return (
            <motion.div
              key={el.id}
              className="absolute w-0.5 h-4 bg-blue-400/40 rounded-full"
              style={{ left: `${el.x}%` }}
              animate={{ y: ['-10vh', '110vh'] }}
              transition={{
                duration: el.duration,
                repeat: Infinity,
                delay: el.delay,
                ease: 'linear',
              }}
            />
          );
        }

        if (el.type === 'cloud') {
          return (
            <motion.div
              key={el.id}
              className="absolute rounded-full bg-white/5 dark:bg-white/5 blur-xl"
              style={{
                top: `${el.y}%`,
                width: el.size,
                height: el.size * 0.4,
              }}
              animate={{ x: ['-200px', 'calc(100vw + 200px)'] }}
              transition={{
                duration: el.duration,
                repeat: Infinity,
                delay: el.delay,
                ease: 'linear',
              }}
            />
          );
        }

        if (el.type === 'lightning') {
          return (
            <motion.div
              key={el.id}
              className="absolute inset-0 bg-white/10"
              animate={{ opacity: [0, 0, 0, 1, 0, 0.5, 0, 0, 0] }}
              transition={{
                duration: el.duration,
                repeat: Infinity,
                delay: el.delay,
              }}
            />
          );
        }

        if (el.type === 'snow') {
          return (
            <motion.div
              key={el.id}
              className="absolute rounded-full bg-white/60"
              style={{
                left: `${el.x}%`,
                width: el.size,
                height: el.size,
              }}
              animate={{
                y: ['-5vh', '105vh'],
                x: [-20, 20, -20],
                rotate: [0, 360],
              }}
              transition={{
                duration: el.duration,
                repeat: Infinity,
                delay: el.delay,
                ease: 'linear',
              }}
            />
          );
        }

        return null;
      })}
    </div>
  );
};

export default DynamicBackground;
