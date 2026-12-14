
import { useGLTF } from "@react-three/drei";

export default function Car() {
  const { scene } = useGLTF("/models/car/scene.gltf");

  return (
    <primitive
      object={scene}
      position={[0, 0, 0]}
    />
  );
}

useGLTF.preload("/models/car/scene.gltf");
