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
  const [isFreeRoam, setIsFreeRoam] = useState(false);

  const handleHome = () => {
    setActiveSection(null);
    setIsFreeRoam(false);
    setIsHeroVisible(true);
    setCommand((previous) => ({
      type: "reset",
      id: previous.id + 1
    }));
  };

  const handleFreeRoam = () => {
    setActiveSection(null);
    setIsHeroVisible(false);
    setIsFreeRoam(true);
  };

  const handleSelectSection = (section) => {
    if (!section) {
      handleHome();
      return;
    }
    setIsFreeRoam(false);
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
        isFreeRoam={isFreeRoam}
        onSelect={handleSelectSection}
      />

      {!isFreeRoam && (
        <PortfolioUI
          showHero={isHeroVisible}
          onExplore={() => handleSelectSection("about")}
        />
      )}

      <PortfolioSections
        activeSection={activeSection}
        isFreeRoam={isFreeRoam}
        onSelect={handleSelectSection}
        onHome={handleHome}
        onFreeRoam={handleFreeRoam}
      />

      <Navigation
        onNavigate={handleNavigate}
        isFreeRoam={isFreeRoam}
        onToggleFreeRoam={() => (isFreeRoam ? handleHome() : handleFreeRoam())}
      />

      <MusicPlayer />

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