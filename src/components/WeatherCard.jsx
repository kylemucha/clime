import failedIcon from "../images/not-found.png";
import { icons } from "../../weatherCodeToIcons";



export default function WeatherCard(props) {

  function getIcon(code) {
    return icons[code];
  }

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
          <div className="success-main">
            <div>
              <p className="success-location">
                {props.weatherData.city.toLowerCase()}, {props.weatherData.state.toLowerCase()}
              </p>
              <p className="success-current-weather">current weather</p>
              {<p className="success-temperature">
                {props.tempScale === "F"
                  ? `${Math.floor(props.weatherData.temperature * 1.8 + 32)}°F`
                  : `${props.weatherData.temperature}°C`}
              </p>}
              <p className="success-description">{props.weatherData.weatherDescription}</p>
            </div>
            <img src={getIcon(props.weatherData.weather_code)}width="100" height="100" />
          </div>
          <div className="divider"></div>
          <div className="success-footer">
            <div>
              <img />
              <p>humidity</p>
              <p>{props.weatherData.humidity}%</p>
            </div>
            <div>
              <img />
              <p>wind</p>
              <p>{props.weatherData.wind_speed} mph</p>
            </div>
            <div>
              <img />
              <p>feels like</p>
              <p>
                {props.tempScale === "F"
                  ? `${Math.floor(props.weatherData.feels_like * 1.8 + 32)}°F`
                  : `${props.weatherData.feels_like}°C`}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
