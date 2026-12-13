import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import { AdditiveBlending, Color, type Points } from "three";

const STAR_COUNT = 6000;

/** Random points on a thick shell (radius 50 to 200), in pale blue-violet tints. */
function createStars() {
  const positions = new Float32Array(STAR_COUNT * 3);
  const colors = new Float32Array(STAR_COUNT * 3);
  const color = new Color();

  for (let i = 0; i < STAR_COUNT; i++) {
    const r = 50 + Math.random() * 150;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(Math.random() * 2 - 1);

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    color.setHSL(Math.random() * 0.2 + 0.5, 0.5, Math.random() * 0.3 + 0.7);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  return { positions, colors };
}

export function Starfield() {
  const pointsRef = useRef<Points>(null);
  const [{ positions, colors }] = useState(createStars);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y -= delta * 0.01;
    pointsRef.current.rotation.x -= delta * 0.005;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
}
