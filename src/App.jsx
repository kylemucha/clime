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
    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(location)}&count=1`,
      );
      const data = await response.json();
      if (!data.results?.length) {
        setStatus("error");
        return;
      }
      setStatus("success");
      const {
        latitude,
        longitude,
        name: city,
        admin1: state,
      } = data.results[0];
    } catch (error) {}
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
