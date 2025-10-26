import React, { useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

function SpinningVinyl() {
  const ref = useRef();
  const [dragging, setDragging] = useState(false);
  const [lastX, setLastX] = useState(0);
  const [velocity, setVelocity] = useState(0); // momentum velocity

  const texture = useLoader(TextureLoader, "/textures/VR.jpg");
  const autoRotateSpeed = 0.01; // base auto-rotation

  useFrame(() => {
    if (ref.current) {
      if (dragging) {
        // while dragging, rotation is controlled by user
        ref.current.rotation.y += velocity;
      } else {
        // auto-rotation + momentum
        ref.current.rotation.y += autoRotateSpeed + velocity;

        // gradually slow down momentum
        setVelocity((v) => v * 0.95); // friction effect
      }
    }
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    setDragging(true);
    setLastX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (dragging && ref.current) {
      const deltaX = e.clientX - lastX;
      ref.current.rotation.y += deltaX * 0.01;
      setVelocity(deltaX * 0.01); // set momentum based on drag speed
      setLastX(e.clientX);
    }
  };

  const handlePointerUp = () => setDragging(false);

  return (
    <mesh
      ref={ref}
      rotation={[Math.PI / 2, 0, 0]}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
      scale={1}
    >
      <cylinderGeometry args={[0.9, 0.9, 0.05, 128]} />
      <meshStandardMaterial map={texture} metalness={0.4} roughness={0.5} />
    </mesh>
  );
}

export default function VinylRecord() {
  return (
    <div className="w-[200px] h-[200px] inline-block align-middle ml-3 cursor-grab">
      <Canvas camera={{ position: [0, 0, 3] }} dpr={window.devicePixelRatio}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[1, 2, 3]} intensity={1.5} />
        <SpinningVinyl />
      </Canvas>
    </div>
  );
}
