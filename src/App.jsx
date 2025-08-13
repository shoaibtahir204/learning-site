import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import ResourcePage from "./components/ResourcePage";

export default function App() {
  const [mode, setMode] = useState("default"); // "default" or "resources"
  const [activePage, setActivePage] = useState("home");
  const [activeResource, setActiveResource] = useState("html");

  const goHome = () => {
    setMode("default");
    setActivePage("home");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        mode={mode}
        activePage={activePage}
        setActivePage={setActivePage}
        activeResource={activeResource}
        setActiveResource={setActiveResource}
        goHome={goHome}
        setMode={setMode}
      />

      {mode === "default" && activePage === "home" && <Home />}
      {mode === "default" && activePage === "about" && <About />}
      {mode === "default" && activePage === "contact" && <Contact />}
      {mode === "resources" && <ResourcePage resource={activeResource} />}
    </div>
  );
}
