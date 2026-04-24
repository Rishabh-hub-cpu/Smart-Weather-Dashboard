// ============================================================
// CONSTANTS — Shared configuration values for the dashboard
// ============================================================

// OpenWeatherMap free-tier API key placeholder.
// Replace with your own key from https://openweathermap.org/api
export const API_KEY = ''; // Users should add their own key

// Base URLs for weather API
export const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Condition-to-icon mapping (animated SVG keywords)
export const CONDITION_MAP = {
  Clear: 'sunny',
  Clouds: 'cloudy',
  Rain: 'rainy',
  Drizzle: 'rainy',
  Thunderstorm: 'storm',
  Snow: 'snowy',
  Mist: 'foggy',
  Fog: 'foggy',
  Haze: 'foggy',
  Smoke: 'foggy',
};

// Severity color map for alerts
export const SEVERITY_COLORS = {
  low: { bg: 'bg-blue-500/20', border: 'border-blue-400', text: 'text-blue-300', glow: 'shadow-blue-500/30' },
  moderate: { bg: 'bg-yellow-500/20', border: 'border-yellow-400', text: 'text-yellow-300', glow: 'shadow-yellow-500/30' },
  high: { bg: 'bg-orange-500/20', border: 'border-orange-400', text: 'text-orange-300', glow: 'shadow-orange-500/30' },
  extreme: { bg: 'bg-red-500/20', border: 'border-red-400', text: 'text-red-300', glow: 'shadow-red-500/30' },
};

// Day names
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const SHORT_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
