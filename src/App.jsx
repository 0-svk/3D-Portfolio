
import { useState } from "react";

import Scene from "./components/Scene";
import Navigation from "./components/Navigation";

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

      <Navigation onNavigate={handleNavigate} />

    </main>
  );
}

export default App;
