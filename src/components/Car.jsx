import { useGLTF, Html } from "@react-three/drei";
import "./Car.css";

function Hotspot({ position, label, onClick, hidden }) {
  if (hidden) return null;

  return (
    <Html
      position={position}
      center
      distanceFactor={4.5} // Smaller, sharper scale so it doesn't swallow the car
      zIndexRange={[10, 0]}
      style={{ pointerEvents: "auto" }}
    >
      <button
        className="car-hotspot"
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        aria-label={label}
      >
        <span className="hotspot-dot" />
        <span className="hotspot-label">{label}</span>
      </button>
    </Html>
  );
}

export default function Car({ onSelect, activeSection }) {
  const { scene } = useGLTF("/models/car/scene.gltf");
  const isPanelOpen = Boolean(activeSection);

  return (
    <group>
      <primitive object={scene} />

      <Hotspot
        position={[0, 0.5, 2.2]}
        label="ABOUT"
        hidden={isPanelOpen}
        onClick={() => onSelect("about")}
      />

      <Hotspot
        position={[-1.05, 0.45, 0.2]}
        label="SKILLS"
        hidden={isPanelOpen}
        onClick={() => onSelect("skills")}
      />

      <Hotspot
        position={[1.05, 0.45, 0.2]}
        label="EXPERIENCE"
        hidden={isPanelOpen}
        onClick={() => onSelect("experience")}
      />

      <Hotspot
        position={[0, 0.55, -2.2]}
        label="PROJECTS"
        hidden={isPanelOpen}
        onClick={() => onSelect("projects")}
      />

      <Hotspot
        position={[0, 1.05, -0.1]} // Raised slightly so it sits cleanly above the roof
        label="CONTACT"
        hidden={isPanelOpen}
        onClick={() => onSelect("contact")}
      />
    </group>
  );
}

useGLTF.preload("/models/car/scene.gltf");