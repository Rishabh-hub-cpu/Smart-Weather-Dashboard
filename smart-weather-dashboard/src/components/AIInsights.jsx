// ============================================================
// AI INSIGHTS PANEL — Displays the rule-based AI engine
// output as animated glassmorphism cards. Shows:
// Overall Assessment, Activity, Health, Agriculture,
// Travel Advisory, and Severe Weather Watch.
// ============================================================

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { interpretWeather } from '../engine/aiInterpreter';

const AIInsights = ({ weatherData }) => {
  const { current, aqi } = weatherData;
  const insights = interpretWeather(current, aqi);
  const [expanded, setExpanded] = useState(null);

  // Cards to display
  const cards = [
    { key: 'overall', data: insights.overall },
    { key: 'activity', data: insights.activity },
    { key: 'health', data: insights.health },
    { key: 'agriculture', data: insights.agriculture },
    { key: 'travel', data: insights.travel },
    { key: 'severeWeather', data: insights.severeWeather },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Section header */}
      <h2 className="text-lg font-bold text-gray-800 dark:text-white flex items-center gap-2 mb-4">
        <span className="text-xl">🧠</span> AI Weather Interpretation
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(({ key, data }, i) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5, type: 'spring' }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            onClick={() => setExpanded(expanded === key ? null : key)}
            className="relative group cursor-pointer overflow-hidden"
          >
            {/* Glassmorphism card */}
            <div className="relative p-5 rounded-2xl
              bg-white/10 dark:bg-white/5 backdrop-blur-2xl
              border border-white/15 dark:border-white/10
              hover:border-indigo-400/30
              transition-all duration-300 h-full"
            >
              {/* Animated gradient border on hover */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                transition-opacity duration-500
                bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10" />

              <div className="relative">
                {/* Icon + Title */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{data.icon}</span>
                  <h3 className="font-bold text-gray-800 dark:text-white text-sm">
                    {data.title}
                  </h3>
                </div>

                {/* Summary */}
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                  {data.summary}
                </p>

                {/* Score bar (for overall assessment) */}
                {data.score !== undefined && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500 dark:text-gray-400">Score</span>
                      <span className={`font-bold ${
                        data.score >= 80 ? 'text-emerald-400' :
                        data.score >= 60 ? 'text-blue-400' :
                        data.score >= 40 ? 'text-yellow-400' :
                        'text-red-400'
                      }`}>
                        {data.score}/100
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${data.score}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 1, ease: 'easeOut' }}
                        className={`h-full rounded-full ${
                          data.score >= 80 ? 'bg-emerald-500' :
                          data.score >= 60 ? 'bg-blue-500' :
                          data.score >= 40 ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                      />
                    </div>
                  </div>
                )}

                {/* Comfort level (for health) */}
                {data.comfort !== undefined && (
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-500 dark:text-gray-400">Comfort</span>
                      <span className="font-bold text-cyan-400">{data.comfort}/100</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${data.comfort}%` }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
                      />
                    </div>
                  </div>
                )}

                {/* Details — expandable */}
                <AnimatePresence>
                  {expanded === key && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 border-t border-white/10 space-y-2">
                        {/* Activity list */}
                        {data.activities && data.activities.map((a, j) => (
                          <div key={j} className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <span>{a.icon}</span>
                            <span className="font-medium text-gray-700 dark:text-gray-200">{a.name}</span>
                            <span className="ml-auto text-gray-400">— {a.suitability}</span>
                          </div>
                        ))}

                        {/* Warnings list */}
                        {data.warnings && data.warnings.map((w, j) => (
                          <div key={j} className={`flex items-start gap-2 text-xs p-2 rounded-lg
                            ${w.level === 'extreme' ? 'bg-red-500/10 text-red-300' :
                              w.level === 'high' ? 'bg-orange-500/10 text-orange-300' :
                              w.level === 'moderate' ? 'bg-yellow-500/10 text-yellow-300' :
                              'bg-green-500/10 text-green-300'}`}>
                            <span>{w.icon}</span>
                            <span>{w.message}</span>
                          </div>
                        ))}

                        {/* Insights list (agriculture) */}
                        {data.insights && data.insights.map((ins, j) => (
                          <div key={j} className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400">
                            <span>{ins.icon}</span>
                            <span>{ins.tip}</span>
                          </div>
                        ))}

                        {/* Advisories (travel) */}
                        {data.advisories && data.advisories.map((adv, j) => (
                          <div key={j} className={`flex items-start gap-2 text-xs p-2 rounded-lg
                            ${adv.severity === 'extreme' ? 'bg-red-500/10 text-red-300' :
                              adv.severity === 'high' ? 'bg-orange-500/10 text-orange-300' :
                              adv.severity === 'moderate' ? 'bg-yellow-500/10 text-yellow-300' :
                              'bg-green-500/10 text-green-300'}`}>
                            <span>{adv.warning}</span>
                          </div>
                        ))}

                        {/* Severe watches */}
                        {data.watches && data.watches.length > 0 && data.watches.map((w, j) => (
                          <div key={j} className="flex items-start gap-2 text-xs p-2 rounded-lg bg-red-500/10 text-red-300">
                            <span>{w.icon}</span>
                            <div>
                              <span className="font-semibold">{w.type}</span>
                              <p className="text-red-400/80 mt-0.5">{w.description}</p>
                            </div>
                          </div>
                        ))}

                        {/* Details list (overall) */}
                        {data.details && (
                          <div className="space-y-1">
                            {data.details.map((d, j) => (
                              <p key={j} className="text-xs text-gray-500 dark:text-gray-400">• {d}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Expand indicator */}
                <div className="flex justify-center mt-2">
                  <motion.div
                    animate={{ rotate: expanded === key ? 180 : 0 }}
                    className="text-gray-500 text-xs"
                  >
                    {expanded === key ? '▲ less' : '▼ tap for details'}
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AIInsights;
