import { useRef, useState } from "react";
import song from "../video/song.mp3"; // ✅ make sure this import path is correct

function BackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        await audio.play(); // ✅ wait for play() to complete
        setIsPlaying(true);
      }
    } catch (error) {
      console.error("Playback error:", error);
    }
  };

  return (
    <div style={{ position: "fixed", bottom: "20px", right: "20px" }}>
      <audio ref={audioRef} loop src={song}></audio>

      <button
        onClick={toggleMusic}
        style={{
          padding: "12px",
          borderRadius: "50%",
          border: "none",
          cursor: "pointer",
          background: isPlaying
            ? "linear-gradient(135deg, #ff6a00, #ee0979)"
            : "linear-gradient(135deg, #6a11cb, #2575fc)",
          color: "white",
          fontWeight: "bold",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        }}
      >
        {isPlaying ? "🔊" : "▶️"}
      </button>
    </div>
  );
}

export default BackgroundMusic;
