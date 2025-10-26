import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, Vector3 } from "three";
import { Line } from "@react-three/drei";
import { easing } from "maath";

function PenModel({ texture, position, isDrawing }) {
  return (
    <group position={position}>
      {/* Larger flat pen (front view) */}
      <mesh>
        <boxGeometry args={[0.8, 10, 0.4]} /> {/* doubled size */}
        <meshStandardMaterial
          map={texture}
          metalness={0}
          roughness={1}
          color={"#ffffff"}
        />
      </mesh>

      {/* Tip indicator */}
      <mesh position={[0, -5, 0.22]}>
        <boxGeometry args={[0.2, 0.6, 0.2]} />
        <meshStandardMaterial color={isDrawing ? "white" : "gray"} />
      </mesh>
    </group>
  );
}

function PenScene() {
  const penRef = useRef();
  const [isDrawing, setIsDrawing] = useState(false);
  const [trail, setTrail] = useState([]);
  const [texture] = useLoader(TextureLoader, ["/textures/pen.jpg"]);

  const basePos = new Vector3(0, 0, 0);
  const [position, setPosition] = useState(basePos.clone());

  // Toggle drawing mode on click anywhere
  useEffect(() => {
    const handleClick = () => {
      if (isDrawing) {
        // If pen was active, reset everything
        setIsDrawing(false);
        setTrail([]);
        setPosition(basePos.clone());
      } else {
        // Activate drawing
        setIsDrawing(true);
      }
    };
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [isDrawing]);

  // Move pen only when in drawing mode
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDrawing) return;
      const x = (e.clientX / window.innerWidth) * 10 - 5;
      const y = -(e.clientY / window.innerHeight) * 6 + 3;
      const newPos = new Vector3(x, y, 0);
      setPosition(newPos);
      setTrail((prev) => [...prev.slice(-500), newPos.clone()]);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isDrawing]);

  // Smooth return when stopped (optional, can be removed)
  useFrame((_, delta) => {
    if (!isDrawing && penRef.current) {
      easing.damp3(penRef.current.position, basePos, 0.3, delta);
    }
  });

  return (
    <>
      <group ref={penRef}>
        <PenModel texture={texture} position={position} isDrawing={isDrawing} />
      </group>

      {/* Draw white line from tip */}
      {trail.length > 1 && (
        <Line
          points={trail.map((v) => [v.x, v.y - 5, v.z - 0.1])} // draw from bottom tip
          color="white"
          lineWidth={5}
          transparent={false}
        />
      )}
    </>
  );
}

export default function Pen() {
  return (
    <div
      className="w-[300px] h-[300px] cursor-pointer"
      style={{ position: "relative", zIndex: 1000 }}
    >
      <Canvas
        camera={{ position: [0, 0, 10] }}
        style={{ position: "absolute", top: 0, left: 0 }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} />
        <Suspense fallback={null}>
          <PenScene />
        </Suspense>
      </Canvas>
    </div>
  );
}
