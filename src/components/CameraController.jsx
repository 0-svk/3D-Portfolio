
import { useEffect, useRef } from "react";
import { CameraControls } from "@react-three/drei";

export default function CameraController({ command }) {
  const controlsRef = useRef(null);

  useEffect(() => {
    const controls = controlsRef.current;

    if (!controls || !command) return;

    switch (command.type) {
      case "left":
        controls.rotate(-Math.PI / 4, 0, true);
        break;

      case "right":
        controls.rotate(Math.PI / 4, 0, true);
        break;

      case "up":
        controls.rotate(0, -Math.PI / 12, true);
        break;

      case "down":
        controls.rotate(0, Math.PI / 12, true);
        break;

      case "reset":
        controls.setLookAt(
          3.8, 0.85, 4.4,
          0, 0, 0,
          true
        );
        break;

      default:
        break;
    }
  }, [command]);

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      smoothTime={0.8}
      minDistance={3}
      maxDistance={12}
      maxPolarAngle={Math.PI / 2}
    />
  );
}
