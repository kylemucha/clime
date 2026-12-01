import "./App.css";
import { useState } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import Welcome from "./components/Welcome";
import WeatherCard from "./components/WeatherCard";

export default function App() {
  const [tempScale, setTempScale] = useState("F");
  const [status, setStatus] = useState("landing");

  async function getLocation(location) {
    setStatus("loading");
    const locationUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1`;

    try {
      const response = await fetch(locationUrl);

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }

      const data = await response.json();
      if (!data.results?.length) {
        setStatus("error");
        return;
      }
      const {
        latitude,
        longitude,
        name: city,
        admin1: state,
      } = data.results[0];

      const weather = await getWeather(latitude, longitude);
      
    } catch (error) {
      console.error(error.message);
      setStatus("error");
    }
  }

  async function getWeather(latitude, longitude) {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=relative_humidity_2m,temperature_2m,wind_speed_10m,apparent_temperature,weather_code&wind_speed_unit=mph`;

    try {
      const response = await fetch(weatherUrl);

      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json();
      if (!data.current) {
        setStatus("error");
        return;
      }

      const {
        relative_humidity_2m: humidity,
        temperature_2m: temperature,
        wind_speed_10m: wind_speed,
        apparent_temperature: feels_like,
        weather_code,
      } = data.current;
      console.log({
  humidity,
  temperature,
  wind_speed,
  feels_like,
  weather_code,
});
    } catch (error) {
      console.error(error.message);
      setStatus("error");
    }
  }

  return (
    <main>
      <Header tempScale={tempScale} setTempScale={setTempScale} />
      {status === "landing" && <Welcome />}
      <div className="main-content">
        <SearchBar getLocation={getLocation} />

        {status !== "landing" && (
          <WeatherCard status={status} setStatus={setStatus} />
        )}
      </div>
    </main>
  );
}
