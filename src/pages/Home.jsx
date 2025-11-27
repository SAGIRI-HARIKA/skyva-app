
import React, { useState } from "react";
import "./Home.css";

const API_KEY = "75fa778179508d1dcb324c4db8da6c15";

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);

  const getWeather = async () => {
    if (!city) return;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    );
    const data = await res.json();
    setWeather(data);

    const res2 = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`
    );
    const data2 = await res2.json();
    setForecast(data2);
  };

  return (
    <div className="home">
     <div className="search-container">
  <div className="search-box">
    <span className="location-icon"></span>
    <input
      type="text"
      placeholder="Enter city"
      value={city}
      onChange={(e) => setCity(e.target.value)}
    />
  </div>
  <button onClick={getWeather} className="search-btn">🔍</button>
</div>



{weather && weather.main && (
  <div className="weather-card">
    <div className="weather-header">
      <div>
        <h2 className="city">{weather.name}</h2>
        <p className="date">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>
      <div className="weather-icon">
        <img
          src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt="icon"
        />
      </div>
    </div>

    <div className="weather-main">
      <h1 className="temp">{Math.round(weather.main.temp)}°</h1>
      <div>
        <p>{weather.weather[0].main}</p>
        <p>Feels like {Math.round(weather.main.feels_like)}°</p>
      </div>
    </div>

    <div className="weather-details">
      <div>
        <p>💧 Humidity: {weather.main.humidity}%</p>
        <p>🌬️ Wind: {weather.wind.speed} m/s</p>
        <p>👁️ Visibility: {weather.visibility / 1000} km</p>
      </div>
      <div>
        <p>🌅 Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
        <p>🌇 Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</p>
        <p>🌡️ UV Index: 7</p> {/* Hardcoded unless you use One Call API */}
      </div>
    </div>

    <div className="weather-tags">
      <span className="tag">Air Quality: Good</span>
      <span className="tag">Pollen: Low</span>
    </div>
  </div>
)}

      {forecast && (
        <>
          <h3>Hourly Forecast</h3>
          <div className="forecast-grid">
            {forecast.list.slice(0, 6).map((f, i) => (
              <div key={i} className="forecast-card">
                <p>{new Date(f.dt * 1000).toLocaleTimeString([], { hour: "2-digit" })}</p>
                <img
                  src={`http://openweathermap.org/img/wn/${f.weather[0].icon}@2x.png`}
                  alt="icon"
                />
                <p>{f.main.temp}°C</p>
              </div>
            ))}
          </div>

          <h3>5-Day Forecast</h3>
          <div className="forecast-grid">
            {forecast.list
              .filter((_, i) => i % 8 === 0)
              .map((f, i) => (
                <div key={i} className="forecast-card">
                  <p>{new Date(f.dt * 1000).toLocaleDateString()}</p>
                  <img
                    src={`http://openweathermap.org/img/wn/${f.weather[0].icon}@2x.png`}
                    alt="icon"
                  />
                  <p>{f.main.temp}°C</p>
                  <p>{f.weather[0].main}</p>
                </div>
              ))}
          </div>
        </>
      )}
    </div>
  );
}