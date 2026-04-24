// ============================================================
// ALERT ENGINE
// Generates dynamic alert banners with severity levels,
// color-coding, and weather-specific warnings.
// ============================================================

import { kelvinToCelsius, msToKmh } from '../utils/helpers';

/**
 * Generates all active weather alerts based on current conditions
 * @param {Object} current - Current weather data
 * @param {number} aqi - Air Quality Index
 * @returns {Array} Array of alert objects
 */
export const generateAlerts = (current, aqi = 50) => {
  const temp = kelvinToCelsius(current.temp);
  const wind = msToKmh(current.wind_speed);
  const humidity = current.humidity;
  const condition = current.weather?.[0]?.main || 'Clear';
  const uvi = current.uvi || 0;
  const alerts = [];

  // -----------------------------------------------------------
  // HEATWAVE WARNING
  // -----------------------------------------------------------
  if (temp > 40) {
    alerts.push({
      id: 'heatwave-extreme',
      type: 'Extreme Heatwave',
      severity: 'extreme',
      icon: '🔥',
      message: `Extreme heat alert! Temperature at ${temp}°C. Avoid outdoor exposure. Stay in air-conditioned areas.`,
      color: 'red',
      pulse: true,
    });
  } else if (temp > 35) {
    alerts.push({
      id: 'heatwave',
      type: 'Heatwave Warning',
      severity: 'high',
      icon: '🌡️',
      message: `Heat warning: ${temp}°C. Drink plenty of fluids and limit sun exposure.`,
      color: 'orange',
      pulse: true,
    });
  }

  // -----------------------------------------------------------
  // STORM ALERT
  // -----------------------------------------------------------
  if (condition === 'Thunderstorm') {
    alerts.push({
      id: 'storm',
      type: 'Storm Alert',
      severity: 'extreme',
      icon: '⛈️',
      message: 'Active thunderstorm! Seek shelter immediately. Avoid open areas and tall structures.',
      color: 'red',
      pulse: true,
    });
  }

  // -----------------------------------------------------------
  // HEAVY RAINFALL
  // -----------------------------------------------------------
  if (condition === 'Rain' && humidity > 85) {
    alerts.push({
      id: 'heavy-rain',
      type: 'Heavy Rainfall',
      severity: 'high',
      icon: '🌧️',
      message: 'Heavy rainfall expected. Watch for flooding in low-lying areas. Carry an umbrella.',
      color: 'blue',
      pulse: false,
    });
  } else if (condition === 'Rain') {
    alerts.push({
      id: 'rain',
      type: 'Rainfall Advisory',
      severity: 'moderate',
      icon: '🌦️',
      message: 'Light to moderate rain. Keep an umbrella handy.',
      color: 'blue',
      pulse: false,
    });
  }

  // -----------------------------------------------------------
  // STRONG WIND
  // -----------------------------------------------------------
  if (wind > 50) {
    alerts.push({
      id: 'wind-extreme',
      type: 'Dangerous Winds',
      severity: 'extreme',
      icon: '🌀',
      message: `Hurricane-force winds at ${wind} km/h! Stay indoors, away from windows.`,
      color: 'red',
      pulse: true,
    });
  } else if (wind > 30) {
    alerts.push({
      id: 'wind-strong',
      type: 'Strong Wind Advisory',
      severity: 'high',
      icon: '💨',
      message: `Strong winds at ${wind} km/h. Secure outdoor items. Drive cautiously.`,
      color: 'orange',
      pulse: false,
    });
  }

  // -----------------------------------------------------------
  // POOR AIR QUALITY
  // -----------------------------------------------------------
  if (aqi > 200) {
    alerts.push({
      id: 'aqi-hazardous',
      type: 'Hazardous Air Quality',
      severity: 'extreme',
      icon: '🏭',
      message: `AQI at ${aqi} — Hazardous! Everyone should avoid outdoor activities. Use N95 masks if going out.`,
      color: 'purple',
      pulse: true,
    });
  } else if (aqi > 100) {
    alerts.push({
      id: 'aqi-unhealthy',
      type: 'Poor Air Quality',
      severity: 'high',
      icon: '😷',
      message: `AQI at ${aqi} — Unhealthy. Sensitive groups should stay indoors.`,
      color: 'orange',
      pulse: false,
    });
  }

  // -----------------------------------------------------------
  // UV ALERT
  // -----------------------------------------------------------
  if (uvi > 10) {
    alerts.push({
      id: 'uv-extreme',
      type: 'Extreme UV Radiation',
      severity: 'high',
      icon: '☀️',
      message: `UV Index at ${uvi.toFixed(1)} — Extremely high. Avoid sun 10am-4pm. SPF 50+ required.`,
      color: 'orange',
      pulse: false,
    });
  }

  // -----------------------------------------------------------
  // FREEZING
  // -----------------------------------------------------------
  if (temp < -5) {
    alerts.push({
      id: 'freeze',
      type: 'Freeze Warning',
      severity: 'extreme',
      icon: '❄️',
      message: `Dangerously cold: ${temp}°C. Risk of frostbite. Pipes may freeze.`,
      color: 'cyan',
      pulse: true,
    });
  } else if (temp < 2) {
    alerts.push({
      id: 'frost',
      type: 'Frost Advisory',
      severity: 'moderate',
      icon: '🥶',
      message: `Near-freezing temperatures at ${temp}°C. Watch for ice on roads.`,
      color: 'cyan',
      pulse: false,
    });
  }

  return alerts;
};
