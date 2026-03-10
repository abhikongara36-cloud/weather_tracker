import React, { useState } from 'react';
import axios from 'axios';

const Weather = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  const apiKey = 'd374f9ba177b524b86143ae8beef87d2';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }

    if (!apiKey) {
      setError('Missing API key. Add VITE_OPENWEATHER_API_KEY to your .env.local file.');
      setWeather(null);
      return;
    }

    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
      const response = await axios.get(apiUrl);
      setWeather(response.data);
      setError(null);
    } catch (requestError) {
      const apiMessage = requestError?.response?.data?.message;
      setError(apiMessage || 'Could not fetch weather data. Please try again.');
      setWeather(null);
    }
  };

  return (
    <div className="weather-app">
      <h1 className="weather-title">Weather App</h1>
      <form className="weather-form" onSubmit={handleSubmit}>
        <input
          className="weather-input"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button className="weather-button" type="submit">Get Weather</button>
      </form>
      {error ? (
        <p className="error-message">{error}</p>
      ) : weather ? (
        <div className="weather-data">
          <h2>{weather.name}</h2>
          <p><span>Temperature</span> {weather.main?.temp}°C</p>
          <p><span>Humidity</span> {weather.main?.humidity}%</p>
          <p><span>Condition</span> {weather.weather?.[0]?.description}</p>
        </div>
      ) : null}
    </div>
  );
}
export default Weather;