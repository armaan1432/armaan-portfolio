// src/components/Laptop.jsx
import React, { useRef, useState, Suspense } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

/**
 * Simple 3D laptop component.
 * - Click the screen to toggle ON/OFF
 * - Small, realistic-ish model using basic geometries
 * - Sized to fit a ~200x200 px canvas
 *
 * Put textures in public/textures/laptop_off.jpg and public/textures/laptop_on.jpg
 * (optional). If not present, it will use emissive color for the "on" state.
 */

function LaptopModel({ screenOn, onToggle }) {
  const screenRef = useRef();

  // optional textures (if you add them to public/textures/)
  const offTex = useLoader(TextureLoader, "/textures/laptop_off.jpg", (loader) => {
    // loader will try — if file absent, it will throw; but many setups tolerate it.
  }, undefined);
  // we will attempt to load the "on" texture but fallback to emissive color if missing
  let onTex;
  try {
    onTex = useLoader(TextureLoader, "/textures/laptop_on.jpg");
  } catch (e) {
    onTex = null;
  }

  // slight idle animation for realism
  useFrame((_, dt) => {
    if (screenRef.current) {
      screenRef.current.rotation.y = Math.sin(Date.now() / 4000) * 0.005;
    }
  });

  return (
    <group rotation={[0, 0, 0]}>
      {/* Base of laptop */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[2.0, 0.08, 1.2]} />
        <meshStandardMaterial color="#111111" metalness={0.4} roughness={0.45} />
      </mesh>

      {/* Keyboard wedge (slightly inset) */}
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[1.8, 0.02, 0.95]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.2} roughness={0.6} />
      </mesh>

      {/* Screen (thin plane) - clickable */}
      <group position={[0, 0.62, 0]} rotation={[-0.25, 0, 0]} ref={screenRef}>
        {/* screen frame */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.95, 1.13, 0.06]} />
          <meshStandardMaterial color="#0b0b0b" metalness={0.25} roughness={0.35} />
        </mesh>

        {/* screen surface (front) */}
        <mesh
          position={[0, 0, 0.035]}
          onPointerDown={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          // cursor pointer handled by CSS container; user can click
        >
          <planeGeometry args={[1.75, 0.95]} />
          <meshStandardMaterial
            // use provided 'on' texture if available
            map={screenOn && onTex ? onTex : !screenOn && offTex ? offTex : null}
            color={screenOn ? "#0a0a0a" : "#050505"}
            emissive={screenOn ? "#58f0ff" : "#000000"}
            emissiveIntensity={screenOn ? 0.9 : 0}
            metalness={0.05}
            roughness={0.2}
          />
        </mesh>

        {/* tiny camera dot */}
        <mesh position={[0, 0.5, 0.04]}>
          <sphereGeometry args={[0.015, 8, 6]} />
          <meshStandardMaterial color="#444" />
        </mesh>
      </group>

      {/* hinge (back) */}
      <mesh position={[0, 0.35, -0.56]}>
        <cylinderGeometry args={[0.06, 0.06, 0.9, 24]} />
        <meshStandardMaterial color="#0f0f0f" metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
}

export default function Laptop({ width = 200, height = 200 }) {
  const [screenOn, setScreenOn] = useState(false);

  return (
    <div
      className="inline-block align-middle"
      style={{
        width: `${width}px`,
        height: `${height}px`,
        cursor: "pointer",
      }}
    >
      <Canvas camera={{ position: [0, 0, 3.5], fov: 50 }} dpr={window.devicePixelRatio || 1}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={null}>
          <LaptopModel
            screenOn={screenOn}
            onToggle={() => setScreenOn((s) => !s)}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
