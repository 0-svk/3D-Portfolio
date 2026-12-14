import "./PortfolioUI.css";

export default function PortfolioUI({ showHero = true, onExplore }) {
  return (
    <div className="portfolio-ui">
      {/* Top Bar */}
      <header className="ui-header">
        <div className="brand">
          <span className="brand-badge">3D</span>
          <span className="brand-title">PORTFOLIO</span>
        </div>

        <div className="status-badge">
          <span className="status-dot" />
          <span>SOFTWARE ENGINEER</span>
        </div>
      </header>

      {/* Left Hero Content (fades out when navigating or viewing a section) */}
      <section className={`hero-content ${showHero ? "" : "hero-hidden"}`}>
        <p className="hero-eyebrow">WELCOME TO MY DIGITAL WORLD</p>

        <h1 className="hero-title">
          <span>BUILDING</span>
          <span className="hero-accent">BEYOND</span>
          <span>LIMITS.</span>
        </h1>

        <p className="hero-description">
          I build scalable software, explore emerging technologies and create
          interactive digital experiences.
        </p>

        <button className="hero-cta" onClick={onExplore}>
          <span>EXPLORE THE EXPERIENCE</span>
          <span className="cta-arrow">&#8599;</span>
        </button>
      </section>

      {/* Bottom Bar */}
      <footer className="ui-footer">
        <span className="footer-label">INTERACTIVE 3D EXPERIENCE</span>
        <span className="footer-label">DRAG TO EXPLORE</span>
      </footer>
    </div>
  );
}