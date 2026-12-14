import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Stage } from "@react-three/drei";

import Car from "./Car";
import CameraController from "./CameraController";

export default function Scene({ command, activeSection, isFreeRoam, onSelect }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{
        position: [4.5, 0.95, 5.2],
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
          <Car
            onSelect={onSelect}
            activeSection={activeSection}
            isFreeRoam={isFreeRoam}
          />
        </Stage>
      </Suspense>

      <CameraController
        command={command}
        activeSection={activeSection}
        isFreeRoam={isFreeRoam}
      />
    </Canvas>
  );
}