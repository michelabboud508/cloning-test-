import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/header";
import StickyNotification from "./components/StickyNotification";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import Upgrade from "./components/upgrade";
import Error from "./components/Error";
import CreatePlaylist from "./components/CreatePlaylist"; // ✅ Import create playlist page

import "@fortawesome/fontawesome-free/css/all.min.css";
import "./App.css";

function App() {
  const [showUpgrade, setShowUpgrade] = useState(false);

  return (
    <BrowserRouter>
      <div className="App">
        <Header onUpgradeClick={() => setShowUpgrade(true)} />
        <StickyNotification />

        <main className="main-wrapper">
          <Routes>
            <Route path="/" element={<MainContent />} />
            <Route path="/error" element={<Error />} />
            <Route path="/create-playlist" element={<CreatePlaylist />} /> {/* ✅ Route added */}
          </Routes>
        </main>

        <Footer />
        {showUpgrade && <Upgrade onClose={() => setShowUpgrade(false)} />}
      </div>
    </BrowserRouter>
  );
}

export default App;
