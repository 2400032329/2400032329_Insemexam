import React, { useState } from "react";

export default function WeatherApp() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mock API Data (you can replace with actual API later)
    const mockData = {
      main: { temp: 28, humidity: 70 },
      weather: [{ main: "Cloudy" }],
      name: city,
    };

    // Set weather data dynamically
    setWeather({
      temperature: mockData.main.temp,
      humidity: mockData.main.humidity,
      condition: mockData.weather[0].main,
      city: mockData.name,
    });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h2>🌤 React Weather App</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{ padding: "8px", fontSize: "16px" }}
          required
        />
        <button
          type="submit"
          style={{
            padding: "8px 12px",
            marginLeft: "8px",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Get Weather
        </button>
      </form>

      {weather && (
        <div style={{ marginTop: "30px" }}>
          <h3>Weather in {weather.city}</h3>
          <p>🌡 Temperature: {weather.temperature}°C</p>
          <p>💧 Humidity: {weather.humidity}%</p>
          <p>☁ Condition: {weather.condition}</p>
        </div>
      )}
    </div>
  );
}