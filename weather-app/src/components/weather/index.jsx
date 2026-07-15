import { useEffect, useState } from "react";
import Search from "../search";

export default function Weather() {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [weatherData, setWeatherData] = useState(null);

  const API_KEY = "ae8ffc25acf10d7cdc58b17d7780c6d2";
  async function fetchWeatherdata(city) {
    if (!city.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`,
      );

      const data = await response.json();

      if (data.cod === 200) {
        setWeatherData(data);
      } else {
        alert(data.message);
        setWeatherData(null);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  function handleSearch() {
    fetchWeatherdata(search);
  }

  function getCurrentDate() {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  useEffect(() => {
    fetchWeatherdata("Lahore");
  }, []);

  return (
    <div className="container">
      <div className="weather-app">
        <Search
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
        />

        {loading ? (
          <div className="loading">Loading...</div>
        ) : weatherData ? (
          <>
            <div className="city-name">
              <h2>
                {weatherData.name}, <span>{weatherData.sys.country}</span>
              </h2>
            </div>

            <div className="date">
              <span>{getCurrentDate()}</span>
            </div>

            <div className="temperature">
              <h1>{Math.round(weatherData.main.temp)}°C</h1>
              <p className="description">
                {weatherData.weather?.[0]?.description}
              </p>
            </div>

            <div className="weather-info">
              <div>
                <p>{weatherData.wind.speed} m/s</p>
                <p>Wind Speed</p>
              </div>

              <div>
                <p>{weatherData.main.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
          </>
        ) : (
          <p>No weather data available.</p>
        )}
      </div>
    </div>
  );
}
