// ============================================================
// MOCK DATA — Realistic weather data used as fallback
// when no API key is provided or API call fails.
// ============================================================

/**
 * Generates mock hourly forecast data (24 hours)
 */
const generateHourlyData = (baseTemp, condition) => {
  const now = Math.floor(Date.now() / 1000);
  const conditions = ['Clear', 'Clouds', 'Clear', 'Rain', 'Clouds', 'Clear'];
  return Array.from({ length: 24 }, (_, i) => ({
    dt: now + i * 3600,
    temp: baseTemp + Math.sin(i / 4) * 5 + (Math.random() * 3 - 1.5),
    feels_like: baseTemp + Math.sin(i / 4) * 4,
    humidity: 55 + Math.random() * 30,
    wind_speed: 8 + Math.random() * 15,
    pop: Math.max(0, Math.min(1, 0.3 + Math.sin(i / 6) * 0.4)),
    weather: [{ main: conditions[i % conditions.length], description: conditions[i % conditions.length].toLowerCase() }],
  }));
};

/**
 * Generates mock 7-day forecast data
 */
const generateDailyData = (baseTemp) => {
  const now = Math.floor(Date.now() / 1000);
  const conditions = ['Clear', 'Clouds', 'Rain', 'Clear', 'Thunderstorm', 'Clouds', 'Clear'];
  const descriptions = ['clear sky', 'scattered clouds', 'moderate rain', 'sunny', 'thunderstorm', 'overcast clouds', 'clear sky'];
  return Array.from({ length: 7 }, (_, i) => ({
    dt: now + i * 86400,
    temp: {
      day: baseTemp + Math.sin(i) * 4,
      min: baseTemp - 4 + Math.random() * 2,
      max: baseTemp + 6 + Math.random() * 2,
      night: baseTemp - 5 + Math.random() * 2,
    },
    feels_like: { day: baseTemp + Math.sin(i) * 3 },
    humidity: 50 + Math.random() * 35,
    wind_speed: 5 + Math.random() * 20,
    pop: Math.random() * 0.8,
    uvi: 3 + Math.random() * 8,
    weather: [{ main: conditions[i], description: descriptions[i] }],
    sunrise: now + i * 86400 + 21600,
    sunset: now + i * 86400 + 64800,
  }));
};

/**
 * Main mock data object — simulates full API response
 */
export const getMockWeatherData = (city = 'New Delhi') => {
  const baseTemp = 32; // Base temperature in Celsius

  return {
    city,
    current: {
      dt: Math.floor(Date.now() / 1000),
      temp: baseTemp + 273.15,                 // Kelvin
      feels_like: baseTemp + 2 + 273.15,
      humidity: 65,
      pressure: 1013,
      wind_speed: 14,
      visibility: 8000,
      uvi: 7.5,
      dew_point: 22 + 273.15,
      clouds: 40,
      weather: [{ main: 'Clear', description: 'clear sky', icon: '01d' }],
      sunrise: Math.floor(Date.now() / 1000) - 18000,
      sunset: Math.floor(Date.now() / 1000) + 25200,
    },
    hourly: generateHourlyData(baseTemp, 'Clear'),
    daily: generateDailyData(baseTemp),
    aqi: 85, // Air Quality Index (0–500 scale)
  };
};

/**
 * Generates temperature trend data for charts
 */
export const generateTempTrendData = (hourlyData) => {
  return hourlyData.slice(0, 12).map((h, i) => ({
    time: `${i === 0 ? 'Now' : `+${i}h`}`,
    temp: Math.round(h.temp),
    feelsLike: Math.round(h.feels_like),
    humidity: Math.round(h.humidity),
    rain: Math.round(h.pop * 100),
  }));
};

/**
 * Generates weekly temperature data for charts
 */
export const generateWeeklyData = (dailyData) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return dailyData.map((d) => {
    const date = new Date(d.dt * 1000);
    return {
      day: days[date.getDay()],
      high: Math.round(d.temp.max),
      low: Math.round(d.temp.min),
      humidity: Math.round(d.humidity),
      rain: Math.round(d.pop * 100),
    };
  });
};
