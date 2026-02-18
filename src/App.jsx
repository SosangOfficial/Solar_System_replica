import React, { useRef, useState } from "react";
import SpaceCanvas from "./components/SpaceCanvas";

function App() {
  const sceneRef = useRef();
  const [speed, setSpeed] = useState(1);
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  const handleSpeedChange = (newSpeed) => {
    setSpeed(newSpeed);
    if (sceneRef.current) sceneRef.current.setSpeed(newSpeed);
  };

  return (
    <div className="w-full h-screen bg-[#010103] relative overflow-hidden font-mono text-white">
      {/* 3D Render Layer */}
      <div className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing">
        <SpaceCanvas sceneRef={sceneRef} onPlanetClick={setSelectedPlanet} />
      </div>

      {/* TOP HUD: Header */}
      <div className="absolute top-10 left-10 z-10 pointer-events-none">
        <div className="border-l-2 border-orange-600 pl-4">
          <h1 className="text-5xl font-black tracking-tighter uppercase italic leading-none">
            Solaris <span className="text-orange-600 font-thin not-italic">v5</span>
          </h1>
          <p className="text-white/30 text-[10px] tracking-[0.5em] mt-1 uppercase">
            Deep Space Simulation // Real-Time Sync
          </p>
        </div>
      </div>

      {/* BOTTOM CENTER: Speed Control Panel */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 p-2 rounded-full flex gap-1">
          {[0, 1, 10, 50].map((s) => (
            <button
              key={s}
              onClick={() => handleSpeedChange(s)}
              className={`px-6 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all cursor-pointer
                ${speed === s ? 'bg-orange-600 text-white' : 'hover:bg-white/10 text-white/40'}`}
            >
              {s === 0 ? "Pause" : `${s}x`}
            </button>
          ))}
        </div>
        <p className="text-[9px] text-white/20 tracking-[0.3em] uppercase">
          Orbital Velocity Multiplier
        </p>
      </div>

      {/* RIGHT SIDE: Planet Info Card */}
      {selectedPlanet && (
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 bg-black/90 backdrop-blur-2xl border-l-4 border-orange-600 p-8 z-30 animate-in fade-in slide-in-from-right duration-500">
          <button 
            onClick={() => setSelectedPlanet(null)} 
            className="absolute top-4 right-4 text-white/40 hover:text-white cursor-pointer p-2"
          >
            ✕
          </button>
          <p className="text-orange-600 text-[10px] font-bold tracking-[0.4em] uppercase mb-2">Subject Identified</p>
          <h2 className="text-5xl font-black uppercase italic leading-none mb-6">{selectedPlanet.name}</h2>
          
          <div className="space-y-4 text-[11px] text-white/60 leading-relaxed border-t border-white/10 pt-6">
            <div className="flex justify-between">
              <span className="uppercase tracking-widest text-white/30">Orbital Period</span>
              <span className="text-white font-bold">{selectedPlanet.period} Earth Days</span>
            </div>
            <div className="flex justify-between">
              <span className="uppercase tracking-widest text-white/30">Axial Tilt</span>
              <span className="text-white font-bold">{selectedPlanet.tilt}°</span>
            </div>
            <div className="h-px bg-white/5 w-full my-4"></div>
            <p>
              Current position is calculated using the J2000 epoch relative to 
              <strong> {new Date().toLocaleDateString()}</strong>. 
              {selectedPlanet.name === "Uranus" && " Note Uranus' unique 97° tilt—it literally rolls through its orbit."}
            </p>
          </div>
        </div>
      )}

      {/* Decorative Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-20 border-[20px] border-white/5"></div>
    </div>
  );
}

export default App;