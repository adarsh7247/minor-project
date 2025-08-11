import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Home from "./components/Home";
import Search from "./components/Search";
import MusicPlayer from "./components/MusicPlayer";

export default function App() {
  const [active, setActive] = useState("home");
  const [playingVideo, setPlayingVideo] = useState(null);

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar active={active} setActive={setActive} />

      <div className="ml-64 flex-1 p-6 bg-gray-900 max-h-screen">
        {active === "home" && <Home setPlayingVideo={setPlayingVideo} />}
        {active === "search" && <Search setPlayingVideo={setPlayingVideo} />}
      </div>

      <MusicPlayer videoId={playingVideo} />
    </div>
  );
}
