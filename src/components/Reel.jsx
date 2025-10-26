import React, { useState, Suspense } from "react";
import { Canvas, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

function ReelFrame({ img, position, onClick, selected }) {
  const texture = useLoader(TextureLoader, img);
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      scale={hovered ? 1.3 : 1} // hover scale
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      {/* Black border */}
      <mesh>
        <boxGeometry args={[1.5, 2, 0.1]} />
        <meshStandardMaterial
          color={selected ? "#FFD700" : "#000"} // highlight if selected
          metalness={0.2}
          roughness={0.5}
        />
      </mesh>

      {/* Inner image plane */}
      <mesh position={[0, 0, 0.06]}>
        <planeGeometry args={[1.2, 1.7]} />
        <meshStandardMaterial map={texture} />
      </mesh>

      {/* Perforations top & bottom */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={`top-${i}`} position={[-0.6 + i * 0.3, 1, 0.1]}>
          <cylinderGeometry args={[0.05, 0.05, 0.1, 16]} />
          <meshStandardMaterial color="#000" />
        </mesh>
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={`bottom-${i}`} position={[-0.6 + i * 0.3, -1, 0.1]}>
          <cylinderGeometry args={[0.05, 0.05, 0.1, 16]} />
          <meshStandardMaterial color="#000" />
        </mesh>
      ))}
    </group>
  );
}

export default function Reel() {
  const images = [
    "/textures/Reel1.jpg",
    "/textures/Reel2.jpg",
    "/textures/Reel3.jpg",
  ];

  // Updated positions for vertical stack (Y-axis)
  const [positions, setPositions] = useState([
    [0, 4, 0],
    [0, 0, 0],
    [0, -4, 0],
  ]);
  const [selected, setSelected] = useState([]);

  const handleClick = (index) => {
    if (selected.length === 0) {
      setSelected([index]);
    } else if (selected.length === 1 && selected[0] !== index) {
      // swap positions
      const newPositions = [...positions];
      [newPositions[selected[0]], newPositions[index]] = [
        newPositions[index],
        newPositions[selected[0]],
      ];
      setPositions(newPositions);
      setSelected([]);
    } else {
      setSelected([]);
    }
  };

  return (
    <div className="w-full h-[700px] cursor-pointer">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <Suspense fallback={null}>
          {images.map((img, i) => (
            <ReelFrame
              key={i}
              img={img}
              position={positions[i]}
              onClick={() => handleClick(i)}
              selected={selected.includes(i)}
            />
          ))}
        </Suspense>
      </Canvas>
    </div>
  );
}
