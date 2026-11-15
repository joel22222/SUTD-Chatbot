import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Leva } from "leva";
import { Experience } from "./components/Experience";

function App() {
  const [mapOpen, setMapOpen] = useState(false);

  return (
    <>
      <Leva
        theme={{
          colors: {
            background: "#1B1F1A",
            accent1: "#B71C1C",
            accent2: "#2E7D32",
            accent3: "#81C784",
            elevation1: "#232A24",
            elevation2: "#2E362F",
            elevation3: "#39423A",
            interactive: "#A5D6A7",
            midtoneFill: "#E8F5E9",
            mid: "#C8E6C9",
            border: "#1B5E20",
            text: "#F7F9F3",
          },
        }}
      />
      <Canvas shadows camera={{ position: [0, 0, 8], fov: 42 }}>
        <color attach="background" args={["#1B1F1A"]} />
        <Experience onMapClick={() => setMapOpen(true)} />
      </Canvas>

      {mapOpen && (
        <div className="video-overlay" role="dialog" aria-modal="true" onClick={() => setMapOpen(false)}>
          <div className="video-modal" onClick={(e) => e.stopPropagation()}>
            <video controls autoPlay src="/videos/MAP-VIDEO-CHATBOT.mp4" />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
