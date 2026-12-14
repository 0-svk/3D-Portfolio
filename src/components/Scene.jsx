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
        position: [0, 1.4, 5.5], // X=0 for dead-on front, Y=1.4 to show the hood, Z=5.5 for framing
        fov: 40,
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
        target={[0, 0, 0]} // Lowered from 0.4 to move the car up into the center
        enableDamping
        dampingFactor={0.08}
        minDistance={3}
        maxDistance={12}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}