
import "./Navigation.css";

export default function Navigation({ onNavigate }) {
  return (
    <div className="navigation">

      <button
        className="nav-button"
        onClick={() => onNavigate("left")}
        title="Rotate left"
      >
        &#8592;
      </button>

      <button
        className="nav-button"
        onClick={() => onNavigate("up")}
        title="Look up"
      >
        &#8593;
      </button>

      <button
        className="nav-button"
        onClick={() => onNavigate("down")}
        title="Look down"
      >
        &#8595;
      </button>

      <button
        className="nav-button"
        onClick={() => onNavigate("right")}
        title="Rotate right"
      >
        &#8594;
      </button>

      <button
        className="nav-button reset-button"
        onClick={() => onNavigate("reset")}
        title="Reset camera"
      >
        &#8635;
      </button>

    </div>
  );
}
