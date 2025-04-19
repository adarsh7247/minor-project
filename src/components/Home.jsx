import React, { useState, useEffect } from "react";

export default function HomePage() {
  const [trendingSongs, setTrendingSongs] = useState([]);
  const [playingSong, setPlayingSong] = useState(null);

  useEffect(() => {
    const fetchTrendingSongs = async () => {
      const apiKey = "AIzaSyAD6vG8VC8ztPCGnO6Ows29FyR6uQ_ysBc" // अपना API key यहां डालें
      const regionCode = "IN";  // इंडिया के ट्रेंडिंग गाने
      const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=${regionCode}&videoCategoryId=10&maxResults=15&key=${apiKey}`;

      try {
        const response = await fetch(url);
        const data = await response.json();
        setTrendingSongs(data.items || []);
      } catch (error) {
        console.error("YouTube API Error:", error);
      }
    };

    fetchTrendingSongs();
  }, []);

  return (
    <div className=" flex-1 p-6">
      <h2 className="text-xl font-semibold text-white">🎵 Trending Bollywood Songs</h2>

      {/* Currently Playing Song */}
      {playingSong && (
        <div className="mt-4 bg-gray-800 p-4 rounded-lg mb-8">
          <h3 className="text-lg text-white text-center truncate">
            {playingSong.title}
          </h3>
          <iframe
            width="560"
            height="315"
            src={`https://www.youtube.com/embed/${playingSong.id}?autoplay=1`}
            title="YouTube Video Player"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
          ></iframe>
        </div>
      )}

      {/* Trending Songs List */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {trendingSongs.map((song, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-lg">
            {/* Song Thumbnail */}
            <img
              src={song.snippet.thumbnails.high.url}
              alt={song.snippet.title}
              className="w-full h-27 object-cover rounded-lg mb-4"
            />

            {/* Song Title */}
            <h3 className="text-lg text-white text-center truncate">
              {song.snippet.title}
            </h3>

            {/* Play Button */}
            <button
              className={`bg-blue-500 text-white px-4 py-2 rounded-md mt-2 w-full ${
                playingSong && playingSong.id === song.id ? "bg-green-500" : ""
              }`}
              onClick={() =>
                setPlayingSong({ id: song.id, title: song.snippet.title })
              }
            >
              Play ▶
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
