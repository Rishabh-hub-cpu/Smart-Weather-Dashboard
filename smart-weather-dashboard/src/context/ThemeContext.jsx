// ============================================================
// THEME CONTEXT — Provides dark/light mode toggling
// across the entire application via React Context API.
// ============================================================

import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

/**
 * ThemeProvider wraps the app and manages dark/light mode state.
 * Persists preference in localStorage.
 */
export const ThemeProvider = ({ children }) => {
  // Initialize from localStorage, default to dark mode
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('weather-dashboard-theme');
    return saved !== null ? JSON.parse(saved) : true;
  });

  // Apply/remove the 'dark' class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('weather-dashboard-theme', JSON.stringify(isDark));
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

/**
 * Custom hook to access theme context from any component
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
};
