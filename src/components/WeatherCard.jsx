import failedIcon from "../images/not-found.png"

export default function WeatherCard(props) {
  return (
    <div className="weather-card">
      {props.status === "loading" && (
        <div className="loading">
          <div className="loading-spinner"></div>
          <p>fetching weather...</p>
          <p className="weather-card-footer">just a moment.</p>
        </div>
      )}

      {props.status === "error" && (
        <div className="error">
          <img className="error-icon" src={failedIcon} />
          <p>city not found.</p>
          <p className="weather-card-footer">try searching for another city.</p>
        </div>
      )}

      {props.status === "success" && (
        <div className="success">
          <p>{props.weatherData.city}, {props.weatherData.state}</p>
          <p>current weather</p>
          <p>{props.tempScale === "F" ? Math.floor((props.weatherData.temperature) * 1.8 + 32) : props.weatherData.temperature}</p>
        </div>
      )}

    </div>

    
  );
}
