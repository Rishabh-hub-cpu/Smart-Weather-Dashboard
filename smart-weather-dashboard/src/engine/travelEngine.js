// ============================================================
// TRAVEL DESTINATION SUGGESTION ENGINE
// Recommends destinations based on current weather + season.
// Each suggestion includes a WHY explanation.
// ============================================================

import { kelvinToCelsius, getCurrentSeason } from '../utils/helpers';

/**
 * Generates smart travel destination suggestions
 * @param {Object} current - Current weather data
 * @returns {Array} List of destination suggestions with reasons
 */
export const getTravelSuggestions = (current) => {
  const temp = kelvinToCelsius(current.temp);
  const condition = current.weather?.[0]?.main || 'Clear';
  const season = getCurrentSeason();
  const suggestions = [];

  // -------------------------------------------------------
  // SUMMER HEAT → Hill stations
  // -------------------------------------------------------
  if (temp > 35 || (season === 'summer' && temp > 30)) {
    suggestions.push({
      destination: 'Shimla, India',
      type: 'Hill Station',
      icon: '🏔️',
      image: '🌄',
      reason: `Current temperature is ${temp}°C — escape the heat in the cool Himalayan hills where temperatures stay around 15-25°C.`,
      activities: ['Trekking', 'Sightseeing', 'Mall Road walk'],
      idealTemp: '15-25°C',
    });
    suggestions.push({
      destination: 'Darjeeling, India',
      type: 'Hill Station',
      icon: '🍵',
      image: '⛰️',
      reason: `Beat the ${temp}°C heat with cool mountain air, world-famous tea gardens, and stunning sunrise views over Kanchenjunga.`,
      activities: ['Tea garden tours', 'Toy train ride', 'Tiger Hill sunrise'],
      idealTemp: '12-22°C',
    });
    suggestions.push({
      destination: 'Swiss Alps, Switzerland',
      type: 'Mountains',
      icon: '🇨🇭',
      image: '🏔️',
      reason: `With temperatures soaring to ${temp}°C, the Alpine region offers crisp mountain air and breathtaking glacier views.`,
      activities: ['Skiing', 'Hiking', 'Scenic train rides'],
      idealTemp: '5-18°C',
    });
  }

  // -------------------------------------------------------
  // WINTER → Beach destinations
  // -------------------------------------------------------
  if (temp < 15 || season === 'winter') {
    suggestions.push({
      destination: 'Goa, India',
      type: 'Beach',
      icon: '🏖️',
      image: '🌊',
      reason: `It's ${temp}°C and cold — Goa's warm beaches (28-32°C) with golden sands are the perfect winter escape.`,
      activities: ['Beach parties', 'Water sports', 'Seafood dining'],
      idealTemp: '28-32°C',
    });
    suggestions.push({
      destination: 'Maldives',
      type: 'Tropical Island',
      icon: '🏝️',
      image: '🐠',
      reason: `Escape the ${temp}°C cold. Maldives offers pristine turquoise waters and temperatures around 28°C year-round.`,
      activities: ['Snorkeling', 'Diving', 'Overwater villa stay'],
      idealTemp: '27-30°C',
    });
    suggestions.push({
      destination: 'Bali, Indonesia',
      type: 'Tropical',
      icon: '🌺',
      image: '🌴',
      reason: `Trade the ${temp}°C chill for Bali's warm tropical climate, lush rice terraces, and vibrant culture.`,
      activities: ['Temple visits', 'Surfing', 'Rice terrace walks'],
      idealTemp: '25-30°C',
    });
  }

  // -------------------------------------------------------
  // RAINY SEASON → Monsoon scenic destinations
  // -------------------------------------------------------
  if (condition === 'Rain' || condition === 'Drizzle') {
    suggestions.push({
      destination: 'Munnar, India',
      type: 'Monsoon Scenic',
      icon: '🌿',
      image: '🍃',
      reason: `Rainy weather makes Munnar's tea plantations lush and misty — a photographer's paradise during monsoon.`,
      activities: ['Tea garden walks', 'Waterfall visits', 'Photography'],
      idealTemp: '15-25°C',
    });
    suggestions.push({
      destination: 'Cherrapunji, India',
      type: 'Monsoon Capital',
      icon: '🌧️',
      image: '🌈',
      reason: `Embrace the rain! Cherrapunji, one of the wettest places on Earth, offers living root bridges and dramatic waterfalls.`,
      activities: ['Root bridge trek', 'Waterfall hikes', 'Cave exploration'],
      idealTemp: '15-22°C',
    });
  }

  // -------------------------------------------------------
  // STORMS → Indoor / City destinations
  // -------------------------------------------------------
  if (condition === 'Thunderstorm') {
    suggestions.push({
      destination: 'Local Museum Visit',
      type: 'Indoor Activity',
      icon: '🏛️',
      image: '🎨',
      reason: `Thunderstorms make outdoor activities unsafe. Explore local museums, art galleries, or science centers instead.`,
      activities: ['Art galleries', 'Science museums', 'Historical exhibits'],
      idealTemp: 'Indoor',
    });
    suggestions.push({
      destination: 'Spa & Wellness Center',
      type: 'Indoor Relaxation',
      icon: '🧖',
      image: '💆',
      reason: `Storm outside? Perfect day for self-care. Enjoy a spa day with massages, steam rooms, and relaxation.`,
      activities: ['Massage', 'Steam bath', 'Yoga class'],
      idealTemp: 'Indoor',
    });
    suggestions.push({
      destination: 'Indoor Rock Climbing',
      type: 'Indoor Adventure',
      icon: '🧗',
      image: '💪',
      reason: `Don't let storms stop your adventure. Indoor climbing gyms offer a thrilling workout in any weather.`,
      activities: ['Bouldering', 'Top-rope climbing', 'Fitness training'],
      idealTemp: 'Indoor',
    });
  }

  // -------------------------------------------------------
  // PLEASANT WEATHER → Exploration
  // -------------------------------------------------------
  if (temp >= 18 && temp <= 28 && (condition === 'Clear' || condition === 'Clouds')) {
    suggestions.push({
      destination: 'Local Parks & Gardens',
      type: 'Outdoor',
      icon: '🌳',
      image: '🦋',
      reason: `At ${temp}°C with ${condition.toLowerCase()} skies, it's ideal weather for exploring botanical gardens and nature trails.`,
      activities: ['Nature walks', 'Bird watching', 'Picnic'],
      idealTemp: '18-28°C',
    });
    suggestions.push({
      destination: 'Countryside Drive',
      type: 'Road Trip',
      icon: '🚗',
      image: '🛤️',
      reason: `Perfect driving weather at ${temp}°C. Take a scenic countryside road trip with stops at local villages.`,
      activities: ['Scenic drives', 'Village exploration', 'Farm visits'],
      idealTemp: '18-28°C',
    });
  }

  // Ensure we always have at least 2 suggestions
  if (suggestions.length < 2) {
    suggestions.push({
      destination: 'Stay Home & Relax',
      type: 'Home Comfort',
      icon: '🏠',
      image: '🛋️',
      reason: `Sometimes the best trip is no trip. Enjoy a cozy day at home with good food and entertainment.`,
      activities: ['Cooking', 'Movies', 'Reading'],
      idealTemp: 'Room temp',
    });
  }

  return suggestions.slice(0, 4); // Return top 4 suggestions
};
