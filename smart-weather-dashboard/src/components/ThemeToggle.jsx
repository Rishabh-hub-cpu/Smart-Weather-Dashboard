// ============================================================
// THEME TOGGLE — Dark/Light mode switch with smooth animation
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className="relative p-3 rounded-xl
        bg-white/10 dark:bg-white/5 backdrop-blur-sm
        border border-white/20 dark:border-white/10
        hover:bg-white/20 dark:hover:bg-white/10
        transition-all duration-300 group"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180 }}
        transition={{ duration: 0.5, type: 'spring' }}
      >
        {isDark ? (
          <Moon className="w-5 h-5 text-indigo-300 group-hover:text-indigo-200" />
        ) : (
          <Sun className="w-5 h-5 text-amber-500 group-hover:text-amber-400" />
        )}
      </motion.div>

      {/* Glow effect */}
      <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100
        transition-opacity duration-300
        ${isDark ? 'shadow-lg shadow-indigo-500/20' : 'shadow-lg shadow-amber-400/20'}`}
      />
    </motion.button>
  );
};

export default ThemeToggle;
