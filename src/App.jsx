import { useEffect, useState } from "react";

import Scene from "./components/Scene";
import Navigation from "./components/Navigation";
import PortfolioUI from "./components/PortfolioUI";
import PortfolioSections from "./components/PortfolioSections";
import MusicPlayer from "./components/MusicPlayer";

import "./App.css";

function App() {
  const [command, setCommand] = useState({
    type: null,
    id: 0
  });

  const [activeSection, setActiveSection] = useState(null);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  const handleHome = () => {
    setActiveSection(null);
    setIsHeroVisible(true);
    setCommand((previous) => ({
      type: "reset",
      id: previous.id + 1
    }));
  };

  const handleSelectSection = (section) => {
    if (!section) {
      handleHome();
      return;
    }
    setActiveSection(section);
    setIsHeroVisible(false);
  };

  const handleNavigate = (type) => {
    if (type === "reset") {
      handleHome();
      return;
    }
    setIsHeroVisible(false);
    setCommand((previous) => ({
      type,
      id: previous.id + 1
    }));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleHome();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="portfolio">
      <Scene
        command={command}
        activeSection={activeSection}
        onSelect={handleSelectSection}
      />

      <PortfolioUI
        showHero={isHeroVisible}
        onExplore={() => handleSelectSection("about")}
      />

      <PortfolioSections
        activeSection={activeSection}
        onSelect={handleSelectSection}
        onHome={handleHome}
      />

      <Navigation onNavigate={handleNavigate} />

      <MusicPlayer />
    {/* Shown automatically on phones held vertically */}
      <div className="rotate-overlay">
        <div className="rotate-card">
          <div className="rotate-phone-icon" />
          <h2>ROTATE YOUR DEVICE</h2>
          <p>This 3D experience is designed for horizontal view.</p>
        </div>
      </div>  
    </main>
  );
}

export default App;