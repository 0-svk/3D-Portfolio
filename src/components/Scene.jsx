
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Stage } from "@react-three/drei";

import Car from "./Car";
import CameraController from "./CameraController";

export default function Scene({ command }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{
        position: [3.8, 0.85, 4.4],
        fov: 32,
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

      <CameraController command={command} />
    </Canvas>
  );
}
