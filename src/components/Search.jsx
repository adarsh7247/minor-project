import React, { useState } from "react";
import YouTube from "react-youtube";
import vader from "vader-sentiment"; // AI mood detection

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [currentVideo, setCurrentVideo] = useState(null);

  // Mood Mapping
  const moodToQuery = {
    happy: "latest bollywood happy songs",
    sad: "best bollywood sad songs",
    romantic: "top romantic bollywood songs",
    energetic: "bollywood dance party songs",
    calm: "relaxing hindi songs",
  };

  // AI Mood Analysis
  const analyzeMood = (text) => {
    const intensity = vader.SentimentIntensityAnalyzer.polarity_scores(text);
    const compound = intensity.compound;
    if (compound >= 0.5) return "happy";
    else if (compound <= -0.5) return "sad";
    else return "calm";
  };

  const handleSearch = async () => {
    const API_KEY = "AIzaSyAD6vG8VC8ztPCGnO6Ows29FyR6uQ_ysBc"; // apna API key daalo yahaan

    let searchQuery = query.trim().toLowerCase();

    // Mood-based smart detection
    if (searchQuery.split(" ").length > 2) {
      const mood = analyzeMood(searchQuery);
      searchQuery = moodToQuery[mood];
    } else {
      searchQuery = moodToQuery[searchQuery] || `${searchQuery} bollywood songs`;
    }

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${searchQuery}&type=video&videoCategoryId=10&maxResults=15&key=${API_KEY}`
    );
    const data = await response.json();

    if (data.items.length < 10) {
      const backupResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=bollywood hindi music&type=video&videoCategoryId=10&maxResults=15&key=${API_KEY}`
      );
      const backupData = await backupResponse.json();
      setSearchResults([...data.items, ...backupData.items].slice(0, 15));
    } else {
      setSearchResults(data.items.slice(0, 15));
    }
  };

  return (
    <div className="flex-1 p-6">
      <h2 className="text-xl font-semibold text-white">🎵 AI Mood-Based & Bollywood Song Search</h2>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Enter mood (happy, sad) or song name..."
        className="w-full p-2 rounded-md bg-gray-700 border border-gray-600 text-white mt-2"
      />
      <button
        onClick={handleSearch}
        className="mt-2 bg-green-500 px-4 py-2 rounded-md hover:bg-green-600"
      >
        Search
      </button>

      {currentVideo && (
        <div className="mt-4 bg-gray-800 p-4 rounded-lg mb-8">
          <h3 className="text-lg text-white text-center truncate">🎶 Now Playing</h3>
          <YouTube videoId={currentVideo} opts={{ width: "100%", height: "400" }} />
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {searchResults.map((song) => (
          <div
            key={song.id.videoId}
            className="bg-gray-800 p-4 rounded-lg cursor-pointer"
            onClick={() => setCurrentVideo(song.id.videoId)}
          >
            <img
              src={song.snippet.thumbnails.medium.url}
              alt={song.snippet.title}
              className="w-full rounded-md mb-4"
            />
            <p className="text-white">{song.snippet.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
