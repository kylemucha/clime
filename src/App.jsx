import "./App.css";
import { useState } from "react"
import Header from "./components/Header";
import Welcome from "./components/Welcome";
import SearchIcon from "./images/search-icon.png";

export default function App() {

  const [tempScale, setTempScale] = useState("F")

  return (
    <main>
      <Header 
        tempScale={tempScale}
        setTempScale={setTempScale}
      />
      <Welcome />
      <div className="main-content">
        <div className="search-bar">
          <img src={SearchIcon} />
          <input type="text" placeholder="search for a city..." />
        </div>
      </div>
    </main>
  );
}
