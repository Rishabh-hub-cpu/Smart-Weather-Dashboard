// ============================================================
// ALERT BANNER — Dynamic color-coded weather alerts
// with animated pulse/glow effects and severity icons.
// ============================================================

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { generateAlerts } from '../engine/alertEngine';

const AlertBanner = ({ weatherData }) => {
  const alerts = generateAlerts(weatherData.current, weatherData.aqi);

  if (alerts.length === 0) return null;

  // Color mappings for severity
  const colorMap = {
    red: {
      bg: 'bg-red-500/15',
      border: 'border-red-500/40',
      text: 'text-red-300',
      glow: 'shadow-red-500/20',
      pulse: 'bg-red-500',
    },
    orange: {
      bg: 'bg-orange-500/15',
      border: 'border-orange-500/40',
      text: 'text-orange-300',
      glow: 'shadow-orange-500/20',
      pulse: 'bg-orange-500',
    },
    yellow: {
      bg: 'bg-yellow-500/15',
      border: 'border-yellow-500/40',
      text: 'text-yellow-300',
      glow: 'shadow-yellow-500/20',
      pulse: 'bg-yellow-500',
    },
    blue: {
      bg: 'bg-blue-500/15',
      border: 'border-blue-500/40',
      text: 'text-blue-300',
      glow: 'shadow-blue-500/20',
      pulse: 'bg-blue-500',
    },
    purple: {
      bg: 'bg-purple-500/15',
      border: 'border-purple-500/40',
      text: 'text-purple-300',
      glow: 'shadow-purple-500/20',
      pulse: 'bg-purple-500',
    },
    cyan: {
      bg: 'bg-cyan-500/15',
      border: 'border-cyan-500/40',
      text: 'text-cyan-300',
      glow: 'shadow-cyan-500/20',
      pulse: 'bg-cyan-500',
    },
  };

  return (
    <AnimatePresence>
      <div className="space-y-3">
        {alerts.map((alert, i) => {
          const colors = colorMap[alert.color] || colorMap.blue;

          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ delay: i * 0.1, duration: 0.5, type: 'spring' }}
              className={`relative overflow-hidden rounded-2xl ${colors.bg}
                border ${colors.border} backdrop-blur-xl
                shadow-lg ${colors.glow}`}
            >
              {/* Animated pulse/glow bar for severe alerts */}
              {alert.pulse && (
                <motion.div
                  className={`absolute left-0 top-0 bottom-0 w-1 ${colors.pulse}`}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              )}

              <div className="relative p-4 pl-5 flex items-center gap-4">
                {/* Severity icon with animated pulse */}
                <div className="relative flex-shrink-0">
                  <span className="text-2xl">{alert.icon}</span>
                  {alert.pulse && (
                    <motion.div
                      className={`absolute inset-0 rounded-full ${colors.pulse} opacity-30`}
                      animate={{ scale: [1, 1.8, 1], opacity: [0.3, 0, 0.3] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </div>

                {/* Alert content */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-sm font-bold ${colors.text}`}>
                      {alert.type}
                    </span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}
                      border ${colors.border} font-medium uppercase`}>
                      {alert.severity}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {alert.message}
                  </p>
                </div>

                {/* Alert indicator */}
                <AlertTriangle className={`w-5 h-5 flex-shrink-0 ${colors.text} opacity-60`} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </AnimatePresence>
  );
};

export default AlertBanner;
