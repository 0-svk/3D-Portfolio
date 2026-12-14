
import "./PortfolioUI.css";

export default function PortfolioUI({ onExplore }) {
  return (
    <div className="portfolio-ui">

      <header className="top-header">
        <div className="brand">
          <span className="brand-icon">3D</span>
          <span>PORTFOLIO</span>
        </div>

        <div className="header-status">
          <span className="status-dot"></span>
          SOFTWARE ENGINEER
        </div>
      </header>

      <section className="hero-content">
        <p className="hero-label">
          WELCOME TO MY DIGITAL WORLD
        </p>

        <h1>
          BUILDING
          <br />
          <span>BEYOND</span>
          <br />
          LIMITS.
        </h1>

        <p className="hero-description">
          I build scalable software, explore emerging
          technologies and create interactive digital
          experiences.
        </p>

        <button
          className="explore-button"
          onClick={onExplore}
        >
          EXPLORE THE EXPERIENCE
          <span>↗</span>
        </button>
      </section>

      <div className="bottom-label">
        <span>INTERACTIVE 3D EXPERIENCE</span>
        <span>DRAG TO EXPLORE</span>
      </div>

    </div>
  );
}
