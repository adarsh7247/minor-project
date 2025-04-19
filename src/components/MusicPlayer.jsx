import React from "react";
import { useEffect, useState } from "react";

export default function MusicPlayer({ videoId }) {
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (videoId) {
      setUrl(`https://www.youtube.com/embed/${videoId}?autoplay=1`);
    }
  }, [videoId]); // 🔥 जब भी नया वीडियो ID आएगा, URL अपडेट होगा

  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold"> </h3>
      {videoId ? (
        <iframe
          className="w-full h-64 rounded-lg"
          src={url}
          title="YouTube Video Player"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
        ></iframe>
      ) : (
        <p className="text-gray-400"></p>
      )}
    </div>
  );
}
