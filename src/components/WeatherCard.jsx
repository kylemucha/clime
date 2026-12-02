import failedIcon from "../images/not-found.png";
import { iconsDay, iconsNight } from "../../weatherCodeToIcons";

export default function WeatherCard(props) {
  const humidityIcon =
    "https://cdn.meteocons.com/3.0.0-next.10/svg/flat/raindrop.svg";
  const windIcon =
    "https://cdn.meteocons.com/3.0.0-next.10/svg/monochrome/wind.svg";
  const feelsLikeIcon =
    "https://cdn.meteocons.com/3.0.0-next.10/svg/fill/thermometer.svg";

  function getIcon(isDay, code) {
    if (isDay === 0) {
      return iconsNight[code];
    } else {
      return iconsDay[code];
    }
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
          <img className="error-icon" src={failedIcon} alt="error icon" />
          <p>city not found.</p>
          <p className="weather-card-footer">try searching for another city.</p>
        </div>
      )}

      {props.status === "success" && (
        <div className="success">
          <div className="success-main">
            <div>
              <p className="success-location">
                {props.weatherData.state
                  ? `${props.weatherData.city}, ${props.weatherData.state}`.toLowerCase()
                  : (
                      props.weatherData.country ?? props.weatherData.city
                    ).toLowerCase()}
              </p>
              <p className="success-current-weather">current weather</p>
              {
                <p className="success-temperature">
                  {props.tempScale === "F"
                    ? `${Math.floor(props.weatherData.temperature * 1.8 + 32)}°F`
                    : `${Math.floor(props.weatherData.temperature)}°C`}
                </p>
              }
              <p className="success-description">
                {props.weatherData.weatherDescription}
              </p>
            </div>
            <img
              src={getIcon(
                props.weatherData.is_day,
                props.weatherData.weather_code,
              )}
              width="150"
              height="150"
              alt="current weather icon"
            />
          </div>
          <div className="divider"></div>
          <div className="success-footer">
            <div className="success-footer-info">
              <img
                src={humidityIcon}
                width="50"
                height="50"
                alt="humidity icon"
              />
              <p className="success-footer-title">humidity</p>
              <p className="success-footer-number">
                {props.weatherData.humidity}%
              </p>
            </div>
            <div className="success-footer-info">
              <img src={windIcon} width="50" height="50" alt="wind icon" />
              <p className="success-footer-title">wind</p>
              <p className="success-footer-number">
                {Math.floor(props.weatherData.wind_speed)} mph
              </p>
            </div>
            <div className="success-footer-info">
              <img
                src={feelsLikeIcon}
                width="50"
                height="50"
                alt="feels like icon"
              />
              <p className="success-footer-title">feels like</p>
              <p className="success-footer-number">
                {props.tempScale === "F"
                  ? `${Math.floor(props.weatherData.feels_like * 1.8 + 32)}°F`
                  : `${Math.floor(props.weatherData.feels_like)}°C`}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
