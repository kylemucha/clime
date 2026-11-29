import { clsx } from "clsx";
import favicon from "../images/favicon.png";

export default function Header(props) {
  return (
    <header>
      <div className="brand">
        <img className="brand-icon" src={favicon} />
        <p>clime.</p>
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
