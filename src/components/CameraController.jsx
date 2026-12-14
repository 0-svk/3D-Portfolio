import { useEffect, useRef } from "react";
import { CameraControls } from "@react-three/drei";

const DEFAULT_POS = [4.5, 0.95, 5.2];
const DEFAULT_TARGET = [0, 0, 0];
const HERO_OFFSET = [-0.95, -0.12, 0];

// Smooth camera angles for each portfolio section (shifted slightly left so the right panel doesn't cover the car)
const SECTION_VIEWS = {
  about:      { pos: [0.8, 0.9, 5.2],   offset: [0.65, -0.05, 0] },
  skills:     { pos: [-4.8, 1.1, 2.2],  offset: [0.65, -0.05, 0] },
  experience: { pos: [4.8, 1.1, 2.2],   offset: [0.65, -0.05, 0] },
  projects:   { pos: [-3.6, 1.1, -4.4], offset: [0.65, -0.05, 0] },
  contact:    { pos: [3.6, 2.5, 4.2],   offset: [0.65, -0.05, 0] }
};

export default function CameraController({ command, activeSection }) {
  const controlsRef = useRef(null);
  const hasMounted = useRef(false);

  // Set initial hero framing immediately on load
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    controls.setLookAt(...DEFAULT_POS, ...DEFAULT_TARGET, false);
    controls.setFocalOffset(...HERO_OFFSET, false);
  }, []);

  // Glide camera when a portfolio section opens or closes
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

  // Handle bottom navigation arrows and reset button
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
      smoothTime={1.1}
      draggingSmoothTime={0.25}
      azimuthRotateSpeed={0.65}
      polarRotateSpeed={0.65}
      dollySpeed={0.6}
      minDistance={3.5}
      maxDistance={10}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2}
    />
  );
}