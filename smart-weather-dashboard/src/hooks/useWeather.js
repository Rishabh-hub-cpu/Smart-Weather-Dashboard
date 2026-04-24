// ============================================================
// useWeather HOOK — Manages weather data fetching & state.
// Falls back to rich mock data when no API key is provided.
// ============================================================

import { useState, useCallback } from 'react';
import { API_KEY, BASE_URL } from '../utils/constants';
import { getMockWeatherData } from '../utils/mockData';

/**
 * Custom hook that provides weather data, loading state,
 * and a function to fetch weather for a given city.
 */
const useWeather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');

  /**
   * Fetches weather data for specified city.
   * If no API_KEY is set, uses mock data.
   */
  const fetchWeather = useCallback(async (cityName) => {
    if (!cityName || !cityName.trim()) return;

    setLoading(true);
    setError(null);
    setCity(cityName.trim());

    // If no API key, use realistic mock data
    if (!API_KEY) {
      await new Promise((r) => setTimeout(r, 800)); // Simulate network delay
      const mock = getMockWeatherData(cityName.trim());
      setWeatherData(mock);
      setLoading(false);
      return;
    }

    try {
      // Step 1: Get coordinates from city name
      const geoRes = await fetch(
        `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(cityName)}&limit=1&appid=${API_KEY}`
      );
      const geoData = await geoRes.json();

      if (!geoData.length) {
        throw new Error('City not found. Please check the spelling.');
      }

      const { lat, lon } = geoData[0];

      // Step 2: Get One Call API data (current + hourly + daily)
      const weatherRes = await fetch(
        `${BASE_URL}/onecall?lat=${lat}&lon=${lon}&exclude=minutely&appid=${API_KEY}`
      );
      const data = await weatherRes.json();

      if (data.cod && data.cod !== 200) {
        throw new Error(data.message || 'Failed to fetch weather data');
      }

      // Step 3: Get AQI
      let aqi = 50;
      try {
        const aqiRes = await fetch(
          `${BASE_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
        );
        const aqiData = await aqiRes.json();
        // Convert 1-5 scale to AQI approximation
        const aqiLevel = aqiData?.list?.[0]?.main?.aqi || 1;
        aqi = [0, 25, 60, 100, 180, 300][aqiLevel] || 50;
      } catch {
        // AQI fetch failed, use default
      }

      setWeatherData({
        city: cityName.trim(),
        current: data.current,
        hourly: data.hourly?.slice(0, 24) || [],
        daily: data.daily?.slice(0, 7) || [],
        aqi,
      });
    } catch (err) {
      setError(err.message);
      // Fallback to mock data on error
      const mock = getMockWeatherData(cityName.trim());
      setWeatherData(mock);
    } finally {
      setLoading(false);
    }
  }, []);

  return { weatherData, loading, error, city, fetchWeather };
};

export default useWeather;
