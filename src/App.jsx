
import { useState } from "react";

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

  const handleNavigate = (type) => {
    setCommand((previous) => ({
      type,
      id: previous.id + 1
    }));
  };

  return (
    <main className="portfolio">

  <Scene command={command} />

  <PortfolioUI
    onExplore={() => handleNavigate("reset")}
  />

  <PortfolioSections />

  <Navigation onNavigate={handleNavigate} />

</main>
  );
}

export default App;
