export default function Welcome() {

  const favicon = "https://cdn.meteocons.com/3.0.0-next.10/svg/line/partly-cloudy-day.svg"

  return (
    <div className="welcome-message">
      <div className="welcome-message-header">
        <p>Welcome to</p>
        <img className="welcome-message-icon"src={favicon} alt="clime icon" />
        <p className="welcome-message-brand">clime.</p>
      </div>
      <p className="welcome-message-body">a minimalistic way to check the weather</p>
      <p className="welcome-message-footer">search for your city to get started</p>
    </div>
  );
}
