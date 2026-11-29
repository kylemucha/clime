import "./App.css";
import { useState } from "react"
import Header from "./components/Header";
import SearchBar from "./components/SearchBar"
import Welcome from "./components/Welcome";
import WeatherCard from "./components/WeatherCard";

export default function App() {

  const [tempScale, setTempScale] = useState("F")
  const [status, setStatus] = useState("landing")
  const currentLocation = "";

  function getLocation(location) {
    console.log(location);
    setStatus("loading");
  }

  return (
    <main>
      <Header 
        tempScale={tempScale}
        setTempScale={setTempScale}
      />
      {status === "landing" && <Welcome />}
      <div className="main-content">
        <SearchBar 
          getLocation={getLocation}
        />

        {status !== "landing" && <WeatherCard 
          status={status}
          setStatus={setStatus}
        />}
      </div>
    </main>
  );
}
