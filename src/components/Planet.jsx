import React, { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

export default function Planet({ data, timeScale, onClick }) {
  const ref = useRef();

  // Calculate starting position based on the current day of the year
  const initialRotation = useMemo(() => {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const diff = now - startOfYear;
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    // Returns an angle based on progress through the planet's specific year
    return (dayOfYear / data.period) * Math.PI * 2;
  }, [data.period]);

  useFrame(({ clock }) => {
    // Velocity logic: The inner planets move faster than outer ones
    const t = clock.getElapsedTime() * 0.5 * timeScale.current; 
    const angle = t * (365 / data.period) + initialRotation;
    
    if (ref.current) {
      ref.current.position.set(
        Math.sin(angle) * data.distance,
        Math.sin(angle * 0.1) * 2, // 3D Orbital inclination
        Math.cos(angle) * data.distance
      );
      // Self-rotation speed also scales with the simulation speed
      ref.current.rotation.y += 0.01 * timeScale.current;
    }
  });

  return (
    <group 
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'auto')}
    >
      {/* Visual Orbital Path */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[data.distance - 0.1, data.distance + 0.1, 128]} />
        <meshBasicMaterial color="white" opacity={0.08} transparent />
      </mesh>

      <group ref={ref}>
        {/* Apply Axial Tilt to the planet's body */}
        <group rotation={[0, 0, THREE.MathUtils.degToRad(data.tilt)]}>
          <mesh castShadow receiveShadow>
            <sphereGeometry args={[data.size, 64, 64]} />
            <meshStandardMaterial 
              color={data.color} 
              metalness={0.4} 
              roughness={0.7} 
              emissive={data.color}
              emissiveIntensity={0.15}
            />
          </mesh>
          
          {data.hasRings && (
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[data.size * 1.4, data.size * 2.4, 64]} />
              <meshStandardMaterial 
                color={data.color} 
                side={THREE.DoubleSide} 
                transparent 
                opacity={0.4} 
              />
            </mesh>
          )}
        </group>

        <Text 
          position={[0, data.size + 2, 0]} 
          fontSize={data.size * 0.7 + 0.5} 
          color="white"
          font="https://fonts.gstatic.com/s/roboto/v18/KFOmCnqEu92Fr1Mu4mxM.woff"
        >
          {data.name}
        </Text>
      </group>
    </group>
  );
}