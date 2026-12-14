import { useEffect, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { CameraControls } from "@react-three/drei";

const DEFAULT_POS = [4.5, 0.95, 5.2];
const DEFAULT_TARGET = [0, 0, 0];
const HERO_OFFSET = [-0.95, -0.12, 0];

const SECTION_VIEWS = {
  about:      { pos: [1.1, 1.05, 6.2],  offset: [1.15, -0.05, 0] },
  skills:     { pos: [-5.6, 1.2, 2.8],  offset: [1.15, -0.05, 0] },
  experience: { pos: [5.6, 1.2, 2.8],   offset: [1.15, -0.05, 0] },
  projects:   { pos: [-4.4, 1.2, -5.2], offset: [1.15, -0.05, 0] },
  contact:    { pos: [4.4, 2.8, 5.0],   offset: [1.15, -0.05, 0] }
};

function getResponsiveFraming(pos, offset, width, height) {
  const aspect = width / Math.max(height, 1);
  // 16:9 (~1.77) is the baseline. Narrower screens (4:3, tablets) pull camera back;
  // ultrawide / landscape phones keep it balanced.
  const distScale = aspect < 1.5 ? 1.65 / aspect : aspect > 2.1 ? 0.96 : 1;
  const offsetScale = aspect < 1.5 ? 0.72 : aspect > 2.1 ? 1.12 : 1;

  return {
    pos: [pos[0] * distScale, pos[1] * distScale, pos[2] * distScale],
    offset: [offset[0] * offsetScale, offset[1], offset[2]]
  };
}

export default function CameraController({ command, activeSection }) {
  const controlsRef = useRef(null);
  const hasMounted = useRef(false);
  const { size } = useThree();

  // Apply initial hero framing & adapt smoothly on window resize / rotation
  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    const base = activeSection ? SECTION_VIEWS[activeSection] : null;
    const rawPos = base ? base.pos : DEFAULT_POS;
    const rawOffset = base ? base.offset : HERO_OFFSET;
    const { pos, offset } = getResponsiveFraming(rawPos, rawOffset, size.width, size.height);

    const animate = hasMounted.current;
    hasMounted.current = true;

    controls.setLookAt(...pos, ...DEFAULT_TARGET, animate);
    controls.setFocalOffset(...offset, animate);
  }, [activeSection, size.width, size.height]);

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
      case "reset": {
        const { pos, offset } = getResponsiveFraming(
          DEFAULT_POS,
          HERO_OFFSET,
          size.width,
          size.height
        );
        controls.setLookAt(...pos, ...DEFAULT_TARGET, true);
        controls.setFocalOffset(...offset, true);
        break;
      }
      default:
        break;
    }
  }, [command]);

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      smoothTime={0.55}
      draggingSmoothTime={0.14}
      azimuthRotateSpeed={0.8}
      polarRotateSpeed={0.8}
      dollySpeed={0.75}
      minDistance={3.2}
      maxDistance={12}
      minPolarAngle={Math.PI / 6}
      maxPolarAngle={Math.PI / 2}
    />
  );
}