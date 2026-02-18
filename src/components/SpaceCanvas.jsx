import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Sparkles } from "@react-three/drei";
import Planet from "./Planet";

const planetData = [
  { name: "Mercury", color: "#A5A5A5", size: 0.6, distance: 25, period: 88, tilt: 0.03 },
  { name: "Venus", color: "#E3BB76", size: 0.9, distance: 35, period: 224, tilt: 177 },
  { name: "Earth", color: "#2277FF", size: 1.1, distance: 50, period: 365, tilt: 23.5 },
  { name: "Mars", color: "#FF4422", size: 0.8, distance: 65, period: 687, tilt: 25 },
  { name: "Jupiter", color: "#D39C7E", size: 3.8, distance: 95, period: 4333, tilt: 3 },
  { name: "Saturn", color: "#C5AB6E", size: 3.2, distance: 125, period: 10759, tilt: 26, hasRings: true },
  { name: "Uranus", color: "#B5E3E3", size: 2.1, distance: 155, period: 30687, tilt: 97 },
  { name: "Neptune", color: "#6081FF", size: 2.0, distance: 180, period: 60190, tilt: 28 },
  { name: "Pluto", color: "#968477", size: 0.5, distance: 205, period: 90560, tilt: 122 },
];

const Scene = forwardRef(({ onPlanetClick }, ref) => {
  const timeScale = useRef(1);

  useImperativeHandle(ref, () => ({
    setSpeed: (value) => { timeScale.current = value; }
  }));

  return (
    <>
      <color attach="background" args={["#010103"]} />
      <ambientLight intensity={0.7} />
      <pointLight position={[0, 0, 0]} intensity={12000} color="#FFDD00" decay={1.5} />
      
      <Stars radius={500} depth={50} count={15000} factor={6} fade />
      <Sparkles count={200} scale={250} size={2} speed={0.3} />
      
      {/* The Sun */}
      <mesh>
        <sphereGeometry args={[12, 64, 64]} />
        <meshStandardMaterial emissive="#FFCC00" emissiveIntensity={2} color="#FFDD00" />
      </mesh>

      {planetData.map((p) => (
        <Planet 
          key={p.name} 
          data={p} 
          timeScale={timeScale} 
          onClick={() => onPlanetClick(p)} 
        />
      ))}
      
      <OrbitControls 
        makeDefault 
        enableDamping 
        dampingFactor={0.05} 
        minDistance={40} 
        maxDistance={500}
      />
    </>
  );
});

export default function SpaceCanvas({ sceneRef, onPlanetClick }) {
  return (
    <div className="w-full h-full">
      <Canvas shadows camera={{ position: [150, 150, 150], fov: 45 }}>
        <Scene ref={sceneRef} onPlanetClick={onPlanetClick} />
      </Canvas>
    </div>
  );
}