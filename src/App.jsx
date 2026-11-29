import "./App.css";
import { useState } from "react"
import Header from "./components/Header";
import Welcome from "./components/Welcome";
import WeatherCard from "./components/WeatherCard";
import SearchIcon from "./images/search-icon.png";

export default function App() {

  const [tempScale, setTempScale] = useState("F")
  const [status, setStatus] = useState("landing")

  return (
    <main>
      <Header 
        tempScale={tempScale}
        setTempScale={setTempScale}
      />
      {status === "landing" && <Welcome />}
      <div className="main-content">
        <div className="search-bar">
          <img src={SearchIcon} />
          <input type="text" placeholder="search for a city..." />
        </div>
        <WeatherCard />
      </div>
    </main>
  );
}
