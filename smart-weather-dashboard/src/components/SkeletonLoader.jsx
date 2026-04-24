// ============================================================
// SKELETON LOADER — Animated placeholder shown while data loads
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';

const SkeletonLoader = () => {
  const shimmer = {
    animate: { opacity: [0.3, 0.6, 0.3] },
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 space-y-6">
      {/* Hero skeleton */}
      <motion.div
        {...shimmer}
        className="h-64 rounded-3xl bg-gradient-to-r from-slate-700/50 to-slate-600/50 dark:from-slate-800/50 dark:to-slate-700/50"
      />

      {/* Metrics skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            {...shimmer}
            transition={{ ...shimmer.transition, delay: i * 0.1 }}
            className="h-32 rounded-2xl bg-slate-700/30 dark:bg-slate-800/30"
          />
        ))}
      </div>

      {/* Charts skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Array.from({ length: 2 }).map((_, i) => (
          <motion.div
            key={i}
            {...shimmer}
            transition={{ ...shimmer.transition, delay: i * 0.2 }}
            className="h-48 rounded-2xl bg-slate-700/30 dark:bg-slate-800/30"
          />
        ))}
      </div>

      {/* Forecast skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.div
            key={i}
            {...shimmer}
            transition={{ ...shimmer.transition, delay: i * 0.08 }}
            className="h-40 rounded-2xl bg-slate-700/30 dark:bg-slate-800/30"
          />
        ))}
      </div>
    </div>
  );
};

export default SkeletonLoader;
