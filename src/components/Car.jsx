import { useGLTF, Html } from "@react-three/drei";
import "./Car.css";

function Hotspot({ position, label, onClick }) {
  return (
    <Html
      position={position}
      center
      distanceFactor={4.5}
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

export default function Car({ onSelect, activeSection, isFreeRoam }) {
  const { scene } = useGLTF("/models/car/scene.gltf");
  const showHotspots = !activeSection && !isFreeRoam;

  return (
    <group>
      <primitive object={scene} />

      {showHotspots && (
        <>
          <Hotspot
            position={[0, 0.5, 2.2]}
            label="ABOUT"
            onClick={() => onSelect("about")}
          />

          <Hotspot
            position={[-1.05, 0.45, 0.2]}
            label="SKILLS"
            onClick={() => onSelect("skills")}
          />

          <Hotspot
            position={[1.05, 0.45, 0.2]}
            label="EXPERIENCE"
            onClick={() => onSelect("experience")}
          />

          <Hotspot
            position={[0, 0.55, -2.2]}
            label="PROJECTS"
            onClick={() => onSelect("projects")}
          />

          <Hotspot
            position={[0, 1.05, -0.1]}
            label="CONTACT"
            onClick={() => onSelect("contact")}
          />
        </>
      )}
    </group>
  );
}

useGLTF.preload("/models/car/scene.gltf");