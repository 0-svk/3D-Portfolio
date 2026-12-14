import "./Navigation.css";

export default function Navigation({
  onNavigate,
  isFreeRoam,
  onToggleFreeRoam
}) {
  return (
    <div className="navigation">
      <button
        className="nav-button"
        onClick={() => onNavigate("left")}
        aria-label="Rotate left"
      >
        &#8592;
      </button>

      <button
        className="nav-button"
        onClick={() => onNavigate("up")}
        aria-label="Tilt up"
      >
        &#8593;
      </button>

      <button
        className="nav-button"
        onClick={() => onNavigate("down")}
        aria-label="Tilt down"
      >
        &#8595;
      </button>

      <button
        className="nav-button"
        onClick={() => onNavigate("right")}
        aria-label="Rotate right"
      >
        &#8594;
      </button>

      <button
        className="nav-button reset-button"
        onClick={() => onNavigate("reset")}
        title="Reset view"
        aria-label="Reset view"
      >
        &#8634;
      </button>

      <button
        className={`free-roam-pill ${isFreeRoam ? "active" : ""}`}
        onClick={onToggleFreeRoam}
        title={isFreeRoam ? "Exit Free Roam" : "Enter Free Roam"}
      >
        {isFreeRoam ? "EXIT ROAM" : "FREE ROAM"}
      </button>
    </div>
  );
}