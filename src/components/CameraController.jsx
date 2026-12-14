import { useEffect, useRef } from "react";
import { CameraControls } from "@react-three/drei";

const DEFAULT_POS = [4.5, 0.95, 5.2]; // Closer than [5.4, 1.1, 6.2] for a bigger hero presence
const DEFAULT_TARGET = [0, 0, 0];
const HERO_OFFSET = [-0.95, -0.12, 0]; // Keeps the larger car clear of text and bottom controls

export default function CameraController({ command }) {
  const controlsRef = useRef(null);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    controls.setLookAt(...DEFAULT_POS, ...DEFAULT_TARGET, false);
    controls.setFocalOffset(...HERO_OFFSET, false);
  }, []);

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
        controls.rotate(0, -Math.PI / 14, true);
        break;

      case "down":
        controls.rotate(0, Math.PI / 14, true);
        break;

      case "reset":
        controls.setLookAt(...DEFAULT_POS, ...DEFAULT_TARGET, true);
        controls.setFocalOffset(...HERO_OFFSET, true);
        break;

      default:
        break;
    }
  }, [command]);

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      smoothTime={1.1}           // Silkier, cinematic glide on button clicks & reset
      draggingSmoothTime={0.25}  // Buttery inertia when dragging with the mouse
      azimuthRotateSpeed={0.65}
      polarRotateSpeed={0.65}
      dollySpeed={0.6}
      minDistance={3.5}
      maxDistance={10}
      minPolarAngle={Math.PI / 6} // Prevents flipping awkwardly over the roof
      maxPolarAngle={Math.PI / 2}
    />
  );
}