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

  const handleNavigate = (type) => {
    if (type === "reset") {
      setActiveSection(null);
    }
    setCommand((previous) => ({
      type,
      id: previous.id + 1
    }));
  };

  // Press Escape to close any open section panel
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setActiveSection(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="portfolio">
      <Scene
        command={command}
        activeSection={activeSection}
        onSelect={setActiveSection}
      />

      <PortfolioUI
        onExplore={() => setActiveSection("about")}
      />

      <PortfolioSections
        activeSection={activeSection}
        onSelect={setActiveSection}
      />

      <Navigation onNavigate={handleNavigate} />
    </main>
  );
}

export default App;