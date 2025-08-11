import React from "react";
import { Home, Search, Music } from "lucide-react";

export default function Sidebar({ active, setActive }) {
  return (
    <div className="w-70 h-screen fixed bg-gray-800 p-4 flex flex-col justify-between">
      <div>
        <h1 className="text-2xl font-bold mb-6 text-white"> Music</h1>
        <nav className="space-y-2">
          <NavItem
            icon={Home}
            label="Home"
            active={active}
            setActive={setActive}
          />
          <NavItem
            icon={Search}
            label="Search"
            active={active}
            setActive={setActive}
          />
          <NavItem
            icon={Music}
            label="Library"
            active={active}
            setActive={setActive}
          />
        </nav>
      </div>

      <div className="text-xs text-gray-400 mt-6 border-t pt-3 border-gray-700">
        <p>
          This app uses YouTube IFrame API to stream music directly from
          YouTube.
        </p>
        <p>We do not download, store, or host any music or video content.</p>
        <p>All rights belong to their original owners.</p>
        <p>
          This app is for educational purposes only and follows YouTube API
          guidelines.
        </p>
      </div>
    </div>
  );
}

function NavItem({ icon: Icon, label, active, setActive }) {
  return (
    <button
      className={`flex items-center space-x-2 p-2 rounded-lg w-full text-white ${
        active === label.toLowerCase() ? "bg-gray-700" : "hover:bg-gray-700"
      }`}
      onClick={() => setActive(label.toLowerCase())}
    >
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );
}
