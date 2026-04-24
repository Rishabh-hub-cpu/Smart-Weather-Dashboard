// ============================================================
// AI INTERPRETER ENGINE
// Rule-based intelligence system that converts raw weather
// data into human-readable insights and recommendations.
// Runs entirely on the frontend — no backend needed.
// ============================================================

import { kelvinToCelsius, msToKmh, getCurrentSeason } from '../utils/helpers';

/**
 * Main AI interpretation function.
 * Takes current weather data and returns categorized insights.
 *
 * @param {Object} current - Current weather object (temps in Kelvin, wind in m/s)
 * @param {number} aqi - Air Quality Index (0–500)
 * @returns {Object} Categorized AI insights
 */
export const interpretWeather = (current, aqi = 50) => {
  const temp = kelvinToCelsius(current.temp);
  const feelsLike = kelvinToCelsius(current.feels_like);
  const humidity = current.humidity;
  const windKmh = msToKmh(current.wind_speed);
  const uvi = current.uvi || 0;
  const visibility = (current.visibility || 10000) / 1000; // km
  const condition = current.weather?.[0]?.main || 'Clear';
  const season = getCurrentSeason();

  return {
    overall: getOverallAssessment(temp, humidity, condition, windKmh),
    activity: getActivityRecommendation(temp, condition, windKmh, uvi, humidity),
    health: getHealthAdvisory(temp, humidity, uvi, aqi, feelsLike),
    agriculture: getAgricultureInsight(temp, humidity, condition, season, windKmh),
    travel: getTravelAdvisory(temp, condition, windKmh, visibility, humidity),
    severeWeather: getSevereWeatherWatch(temp, windKmh, condition, humidity, uvi),
  };
};

// -----------------------------------------------------------
// OVERALL ASSESSMENT
// -----------------------------------------------------------
const getOverallAssessment = (temp, humidity, condition, wind) => {
  let score = 100; // Start with perfect score
  let notes = [];

  // Temperature scoring
  if (temp > 40) { score -= 40; notes.push('Extreme heat detected'); }
  else if (temp > 35) { score -= 25; notes.push('High temperatures prevailing'); }
  else if (temp > 30) { score -= 10; notes.push('Warm conditions'); }
  else if (temp < 5) { score -= 30; notes.push('Very cold conditions'); }
  else if (temp < 15) { score -= 10; notes.push('Cool weather'); }
  else { notes.push('Pleasant temperature range'); }

  // Humidity scoring
  if (humidity > 85) { score -= 20; notes.push('Oppressive humidity'); }
  else if (humidity > 70) { score -= 10; notes.push('Elevated humidity'); }
  else if (humidity < 20) { score -= 10; notes.push('Very dry air'); }

  // Condition scoring
  if (condition === 'Thunderstorm') { score -= 35; notes.push('Thunderstorm activity'); }
  else if (condition === 'Rain') { score -= 15; notes.push('Rainfall ongoing'); }
  else if (condition === 'Snow') { score -= 20; notes.push('Snowfall detected'); }

  // Wind scoring
  if (wind > 40) { score -= 25; notes.push('Dangerous wind speeds'); }
  else if (wind > 25) { score -= 10; notes.push('Strong winds'); }

  score = Math.max(0, Math.min(100, score));

  let rating, emoji, color;
  if (score >= 80) { rating = 'Excellent'; emoji = '🌟'; color = 'emerald'; }
  else if (score >= 60) { rating = 'Good'; emoji = '👍'; color = 'blue'; }
  else if (score >= 40) { rating = 'Fair'; emoji = '⚠️'; color = 'yellow'; }
  else if (score >= 20) { rating = 'Poor'; emoji = '🔴'; color = 'orange'; }
  else { rating = 'Severe'; emoji = '🚨'; color = 'red'; }

  return {
    title: 'Overall Assessment',
    icon: '🧠',
    score,
    rating,
    emoji,
    color,
    summary: `${rating} conditions (${score}/100). ${notes[0]}.`,
    details: notes,
  };
};

// -----------------------------------------------------------
// ACTIVITY RECOMMENDATION
// -----------------------------------------------------------
const getActivityRecommendation = (temp, condition, wind, uvi, humidity) => {
  const activities = [];

  // Outdoor activities
  if (temp >= 18 && temp <= 30 && condition === 'Clear' && wind < 20) {
    activities.push({ name: 'Outdoor jogging', suitability: 'Excellent', icon: '🏃' });
    activities.push({ name: 'Cycling', suitability: 'Great', icon: '🚴' });
    activities.push({ name: 'Picnic in the park', suitability: 'Perfect', icon: '🧺' });
  }

  if (temp >= 25 && temp <= 35 && condition === 'Clear') {
    activities.push({ name: 'Swimming', suitability: 'Highly recommended', icon: '🏊' });
  }

  if (condition === 'Rain' || condition === 'Thunderstorm') {
    activities.push({ name: 'Indoor gym workout', suitability: 'Recommended', icon: '🏋️' });
    activities.push({ name: 'Movie marathon', suitability: 'Perfect weather for it', icon: '🎬' });
    activities.push({ name: 'Reading / Cafe visit', suitability: 'Ideal', icon: '📚' });
  }

  if (condition === 'Clouds' && temp >= 15 && temp <= 28) {
    activities.push({ name: 'Nature walk', suitability: 'Good — mild weather', icon: '🌿' });
    activities.push({ name: 'Photography', suitability: 'Great diffused light', icon: '📸' });
  }

  if (temp < 10) {
    activities.push({ name: 'Hot cocoa at home', suitability: 'Stay warm', icon: '☕' });
    activities.push({ name: 'Board games', suitability: 'Great indoor option', icon: '🎲' });
  }

  if (uvi > 6) {
    activities.push({ name: 'Avoid prolonged sun exposure', suitability: 'UV is high', icon: '🧴' });
  }

  if (wind > 20) {
    activities.push({ name: 'Kite flying', suitability: 'Windy — perfect for kites!', icon: '🪁' });
  }

  // Fallback
  if (activities.length === 0) {
    activities.push({ name: 'Light outdoor walk', suitability: 'Generally okay', icon: '🚶' });
  }

  return {
    title: 'Activity Recommendation',
    icon: '🎯',
    activities: activities.slice(0, 4),
    summary: `${activities.length} activities suggested for current conditions.`,
  };
};

// -----------------------------------------------------------
// HEALTH & COMFORT ADVISORY
// -----------------------------------------------------------
const getHealthAdvisory = (temp, humidity, uvi, aqi, feelsLike) => {
  const warnings = [];

  // Heat stress
  if (temp > 35 || feelsLike > 38) {
    warnings.push({
      level: 'high',
      message: 'Risk of heat stroke. Stay hydrated, avoid direct sun.',
      icon: '🌡️',
    });
  } else if (temp > 30) {
    warnings.push({
      level: 'moderate',
      message: 'Warm conditions. Drink plenty of water.',
      icon: '💧',
    });
  }

  // Humidity discomfort
  if (humidity > 80) {
    warnings.push({
      level: 'moderate',
      message: 'High humidity may cause discomfort and fatigue.',
      icon: '😰',
    });
  }

  // UV exposure
  if (uvi > 8) {
    warnings.push({
      level: 'high',
      message: 'Very high UV index. Apply SPF 50+ sunscreen, wear sunglasses.',
      icon: '☀️',
    });
  } else if (uvi > 5) {
    warnings.push({
      level: 'moderate',
      message: 'Moderate-high UV. Sunscreen recommended.',
      icon: '🧴',
    });
  }

  // Air quality
  if (aqi > 200) {
    warnings.push({
      level: 'extreme',
      message: 'Hazardous air quality. Stay indoors, use air purifier.',
      icon: '🏭',
    });
  } else if (aqi > 100) {
    warnings.push({
      level: 'high',
      message: 'Unhealthy air quality. Sensitive groups should limit outdoor time.',
      icon: '😷',
    });
  } else if (aqi > 50) {
    warnings.push({
      level: 'moderate',
      message: 'Moderate air quality. Generally acceptable.',
      icon: '🌬️',
    });
  }

  // Cold
  if (temp < 5) {
    warnings.push({
      level: 'high',
      message: 'Risk of hypothermia. Bundle up in warm layers.',
      icon: '🥶',
    });
  }

  // Comfort score
  let comfort = 100;
  if (Math.abs(feelsLike - 22) > 0) comfort -= Math.abs(feelsLike - 22) * 3;
  if (humidity > 60) comfort -= (humidity - 60);
  if (aqi > 50) comfort -= (aqi - 50) * 0.3;
  comfort = Math.max(0, Math.min(100, Math.round(comfort)));

  return {
    title: 'Health & Comfort',
    icon: '❤️',
    comfort,
    warnings: warnings.length > 0 ? warnings : [{ level: 'low', message: 'No health concerns. Enjoy your day!', icon: '✅' }],
    summary: `Comfort level: ${comfort}/100. ${warnings.length} advisory${warnings.length !== 1 ? 'ies' : 'y'} active.`,
  };
};

// -----------------------------------------------------------
// AGRICULTURE INSIGHT
// -----------------------------------------------------------
const getAgricultureInsight = (temp, humidity, condition, season, wind) => {
  const insights = [];

  // Watering
  if (condition === 'Rain') {
    insights.push({ tip: 'Skip irrigation today — rainfall is providing natural watering.', icon: '🌧️' });
  } else if (temp > 35 && humidity < 40) {
    insights.push({ tip: 'Increase irrigation frequency. Hot, dry conditions accelerate evaporation.', icon: '💧' });
  } else if (temp > 28) {
    insights.push({ tip: 'Water crops during early morning or late evening to reduce evaporation.', icon: '🌅' });
  }

  // Frost warning
  if (temp < 3) {
    insights.push({ tip: 'Frost risk! Cover sensitive crops and seedlings overnight.', icon: '🥶' });
  }

  // Wind
  if (wind > 30) {
    insights.push({ tip: 'High winds may damage crops. Secure greenhouse covers and support tall plants.', icon: '💨' });
  }

  // Seasonal
  if (season === 'spring') {
    insights.push({ tip: 'Good time for planting warm-season vegetables.', icon: '🌱' });
  } else if (season === 'summer') {
    insights.push({ tip: 'Monitor for pest activity which increases in warmth.', icon: '🐛' });
  } else if (season === 'autumn') {
    insights.push({ tip: 'Prepare for harvest. Start composting fallen leaves.', icon: '🍂' });
  } else {
    insights.push({ tip: 'Plan crop rotation for the upcoming spring season.', icon: '📋' });
  }

  // Humidity-disease
  if (humidity > 85) {
    insights.push({ tip: 'Very high humidity increases fungal disease risk. Consider fungicide treatment.', icon: '🍄' });
  }

  return {
    title: 'Agriculture Insight',
    icon: '🌾',
    insights: insights.slice(0, 4),
    summary: `${insights.length} farming tip${insights.length !== 1 ? 's' : ''} for today.`,
  };
};

// -----------------------------------------------------------
// TRAVEL ADVISORY
// -----------------------------------------------------------
const getTravelAdvisory = (temp, condition, wind, visibility, humidity) => {
  const advisories = [];
  let riskLevel = 'low';

  if (condition === 'Thunderstorm') {
    advisories.push({ warning: 'Avoid travel during active thunderstorms.', severity: 'extreme' });
    riskLevel = 'extreme';
  }

  if (visibility < 2) {
    advisories.push({ warning: `Very low visibility (${visibility.toFixed(1)} km). Drive with fog lights.`, severity: 'high' });
    riskLevel = 'high';
  } else if (visibility < 5) {
    advisories.push({ warning: 'Reduced visibility. Maintain safe following distance.', severity: 'moderate' });
    if (riskLevel === 'low') riskLevel = 'moderate';
  }

  if (wind > 40) {
    advisories.push({ warning: 'Dangerous crosswinds for vehicles. Avoid highway travel.', severity: 'high' });
    riskLevel = 'high';
  } else if (wind > 25) {
    advisories.push({ warning: 'Strong winds. Use caution on open highways.', severity: 'moderate' });
    if (riskLevel === 'low') riskLevel = 'moderate';
  }

  if (condition === 'Rain') {
    advisories.push({ warning: 'Wet roads — increase braking distance.', severity: 'moderate' });
    if (riskLevel === 'low') riskLevel = 'moderate';
  }

  if (condition === 'Snow') {
    advisories.push({ warning: 'Icy/snowy roads. Use winter tires or chains.', severity: 'high' });
    riskLevel = 'high';
  }

  if (advisories.length === 0) {
    advisories.push({ warning: 'Road conditions look good. Safe travels!', severity: 'low' });
  }

  return {
    title: 'Travel Advisory',
    icon: '✈️',
    riskLevel,
    advisories: advisories.slice(0, 4),
    summary: `Travel risk: ${riskLevel.toUpperCase()}. ${advisories[0].warning}`,
  };
};

// -----------------------------------------------------------
// SEVERE WEATHER WATCH
// -----------------------------------------------------------
const getSevereWeatherWatch = (temp, wind, condition, humidity, uvi) => {
  const watches = [];

  if (temp > 42) {
    watches.push({ type: 'Extreme Heat Alert', severity: 'extreme', description: 'Temperature exceeds 42°C. Life-threatening heat conditions.', icon: '🔥' });
  } else if (temp > 38) {
    watches.push({ type: 'Heatwave Warning', severity: 'high', description: 'Heatwave conditions. Limit outdoor activity.', icon: '🌡️' });
  }

  if (condition === 'Thunderstorm') {
    watches.push({ type: 'Thunderstorm Alert', severity: 'extreme', description: 'Active thunderstorms with lightning risk.', icon: '⛈️' });
  }

  if (wind > 50) {
    watches.push({ type: 'Hurricane-Force Winds', severity: 'extreme', description: 'Seek shelter immediately. Extremely dangerous winds.', icon: '🌀' });
  } else if (wind > 35) {
    watches.push({ type: 'Strong Wind Advisory', severity: 'high', description: 'Gale-force winds. Secure loose objects.', icon: '💨' });
  }

  if (humidity > 90 && temp > 30) {
    watches.push({ type: 'Heat Index Warning', severity: 'high', description: 'Dangerous heat index. Risk of heat-related illness.', icon: '🥵' });
  }

  if (temp < -10) {
    watches.push({ type: 'Extreme Cold Warning', severity: 'extreme', description: 'Frostbite risk within minutes. Stay indoors.', icon: '❄️' });
  }

  if (uvi > 10) {
    watches.push({ type: 'Extreme UV Alert', severity: 'high', description: 'UV index extremely high. Avoid outdoor exposure.', icon: '☀️' });
  }

  return {
    title: 'Severe Weather Watch',
    icon: '🚨',
    active: watches.length > 0,
    watches,
    summary: watches.length > 0
      ? `${watches.length} active alert${watches.length !== 1 ? 's' : ''}. ${watches[0].type}.`
      : 'No severe weather alerts. Conditions are stable.',
  };
};

/**
 * Generates the AI summary sentence shown in the Hero panel
 */
export const generateAISummary = (current, aqi) => {
  const temp = kelvinToCelsius(current.temp);
  const condition = current.weather?.[0]?.main || 'Clear';
  const humidity = current.humidity;
  const wind = msToKmh(current.wind_speed);

  const parts = [];

  // Condition description
  if (condition === 'Clear') parts.push(`Clear skies with ${temp}°C`);
  else if (condition === 'Clouds') parts.push(`Overcast at ${temp}°C`);
  else if (condition === 'Rain') parts.push(`Rainfall with ${temp}°C`);
  else if (condition === 'Thunderstorm') parts.push(`⚠️ Thunderstorm activity at ${temp}°C`);
  else if (condition === 'Snow') parts.push(`Snowfall at ${temp}°C`);
  else parts.push(`${condition} conditions at ${temp}°C`);

  // Comfort
  if (humidity > 75) parts.push('humidity making it feel muggy');
  else if (humidity < 30) parts.push('dry air');

  // Wind
  if (wind > 30) parts.push(`gusty winds at ${wind} km/h`);
  else if (wind > 15) parts.push(`breezy at ${wind} km/h`);

  // AQI
  if (aqi > 150) parts.push('unhealthy air quality — mask advised');
  else if (aqi > 100) parts.push('moderate air quality');

  return parts.join(', ') + '.';
};
