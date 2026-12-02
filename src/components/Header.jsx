import { clsx } from "clsx";

export default function Header(props) {
  const favicon =
    "https://cdn.meteocons.com/3.0.0-next.10/svg/line/partly-cloudy-day.svg";

  return (
    <header>
      <div className="brand">
        <button onClick={()=>props.setStatus("landing")}>
          <img className="brand-icon" src={favicon} alt="clime icon" />
        </button>
        
        <button className="brand-title" onClick={()=>props.setStatus("landing")}>clime.</button>
      </div>
      <div className="toggle">
        <button
          className={clsx({
            "toggle-selected": props.tempScale === "F",
          })}
          onClick={() => props.setTempScale("F")}
        >
          °F
        </button>
        <button
          className={clsx({
            "toggle-selected": props.tempScale === "C",
          })}
          onClick={() => props.setTempScale("C")}
        >
          °C
        </button>
      </div>
    </header>
  );
}
