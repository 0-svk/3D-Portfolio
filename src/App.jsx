import { useEffect, useState } from "react";

import Scene from "./components/Scene";
import Navigation from "./components/Navigation";
import PortfolioUI from "./components/PortfolioUI";
import PortfolioSections from "./components/PortfolioSections";

import "./App.css";

function App() {
  const [command, setCommand] = useState({
    type: null,
    id: 0
  });

  const [activeSection, setActiveSection] = useState(null);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  const handleSelectSection = (section) => {
    setActiveSection(section);
    setIsHeroVisible(!section);
  };

  const handleNavigate = (type) => {
    if (type === "reset") {
      setActiveSection(null);
      setIsHeroVisible(true);
    } else {
      setIsHeroVisible(false);
    }

    setCommand((previous) => ({
      type,
      id: previous.id + 1
    }));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") handleSelectSection(null);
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
      />

      <Navigation onNavigate={handleNavigate} />
    </main>
  );
}

export default App;