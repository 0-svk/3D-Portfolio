import { useEffect, useRef } from "react";
import { CameraControls } from "@react-three/drei";

const DEFAULT_POS = [4.5, 0.95, 5.2];
const DEFAULT_TARGET = [0, 0, 0];
const HERO_OFFSET = [-0.95, -0.12, 0];

// Pulled back + shifted left (X: 1.15) so the right panel never covers the car
const SECTION_VIEWS = {
  about:      { pos: [1.1, 1.05, 6.2],  offset: [1.15, -0.05, 0] },
  skills:     { pos: [-5.6, 1.2, 2.8],  offset: [1.15, -0.05, 0] },
  experience: { pos: [5.6, 1.2, 2.8],   offset: [1.15, -0.05, 0] },
  projects:   { pos: [-4.4, 1.2, -5.2], offset: [1.15, -0.05, 0] },
  contact:    { pos: [4.4, 2.8, 5.0],   offset: [1.15, -0.05, 0] }
};

export default function CameraController({ command, activeSection }) {
  const controlsRef = useRef(null);
  const hasMounted = useRef(false);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    controls.setLookAt(...DEFAULT_POS, ...DEFAULT_TARGET, false);
    controls.setFocalOffset(...HERO_OFFSET, false);
  }, []);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }

    const view = activeSection ? SECTION_VIEWS[activeSection] : null;
    if (view) {
      controls.setLookAt(...view.pos, ...DEFAULT_TARGET, true);
      controls.setFocalOffset(...view.offset, true);
    } else {
      controls.setLookAt(...DEFAULT_POS, ...DEFAULT_TARGET, true);
      controls.setFocalOffset(...HERO_OFFSET, true);
    }
  }, [activeSection]);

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
      smoothTime={0.55}          // Faster, snappier 60fps-like transitions
      draggingSmoothTime={0.14}  // Immediate, responsive mouse drag
      azimuthRotateSpeed={0.8}
      polarRotateSpeed={0.8}
      dollySpeed={0.75}
      minDistance={3.5}
      maxDistance={10}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2}
    />
  );
}