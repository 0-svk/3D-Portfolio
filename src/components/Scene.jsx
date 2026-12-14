import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";

import {
  OrbitControls,
  Stage
} from "@react-three/drei";

import Car from "./Car";

export default function Scene() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{
        position: [3.8, 0.85, 4.4], // Low 3/4 front angle showing the left side
        fov: 32, // Tighter lens reduces distortion for a studio hero look
        near: 0.1,
        far: 1000
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance"
      }}
    >
      <color attach="background" args={["#101014"]} />

      <Suspense fallback={null}>
        <Stage
          environment="city"
          intensity={0.7}
          shadows="contact"
          adjustCamera={false}
          preset="rembrandt"
        >
          <Car />
        </Stage>
      </Suspense>

      <OrbitControls
        makeDefault
        target={[0, 0, 0]} // Centers the car vertically and horizontally
        enableDamping
        dampingFactor={0.08}
        minDistance={3}
        maxDistance={12}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}