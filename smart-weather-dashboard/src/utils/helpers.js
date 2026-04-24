// ============================================================
// HELPER FUNCTIONS — Utility functions used throughout the app
// ============================================================

import { DAYS, MONTHS } from './constants';

/**
 * Formats a Unix timestamp to a readable time string
 * @param {number} timestamp - Unix timestamp in seconds
 * @returns {string} Formatted time (e.g., "3:45 PM")
 */
export const formatTime = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
};

/**
 * Returns the day name from a Unix timestamp
 */
export const getDayName = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return DAYS[date.getDay()];
};

/**
 * Returns a short day name
 */
export const getShortDay = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return DAYS[date.getDay()].slice(0, 3);
};

/**
 * Formats a date as "Mon 12 Jan"
 */
export const formatDate = (timestamp) => {
  const date = new Date(timestamp * 1000);
  return `${DAYS[date.getDay()].slice(0, 3)}, ${date.getDate()} ${MONTHS[date.getMonth()]}`;
};

/**
 * Converts Kelvin to Celsius
 */
export const kelvinToCelsius = (k) => Math.round(k - 273.15);

/**
 * Converts m/s to km/h
 */
export const msToKmh = (ms) => Math.round(ms * 3.6);

/**
 * Converts meters to kilometers
 */
export const metersToKm = (m) => (m / 1000).toFixed(1);

/**
 * Returns a greeting based on the current hour
 */
export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  if (hour < 21) return 'Good Evening';
  return 'Good Night';
};

/**
 * Returns the current season based on month (Northern Hemisphere)
 */
export const getCurrentSeason = () => {
  const month = new Date().getMonth();
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'autumn';
  return 'winter';
};

/**
 * Debounce function for search input
 */
export const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Clamps a value between min and max
 */
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/**
 * Maps a value from one range to another
 */
export const mapRange = (value, inMin, inMax, outMin, outMax) => {
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};
