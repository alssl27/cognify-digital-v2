"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useReducedMotion } from "framer-motion";
import { Suspense, useRef } from "react";
import type { Mesh } from "three";

function ChromeForm({ animate }: { animate: boolean }) {
  const mesh = useRef<Mesh>(null);

  useFrame((state, delta) => {
    if (!animate || !mesh.current) return;
    mesh.current.rotation.x += delta * 0.08;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.14;
  });

  return (
    <Float speed={animate ? 1.15 : 0} rotationIntensity={animate ? 0.32 : 0} floatIntensity={animate ? 0.42 : 0}>
      <mesh ref={mesh} rotation={[0.35, -0.3, 0.15]}>
        <torusKnotGeometry args={[1.08, 0.38, 192, 32]} />
        <meshPhysicalMaterial
          color="#bca2ff"
          metalness={1}
          roughness={0.08}
          clearcoat={1}
          clearcoatRoughness={0.08}
          iridescence={0.35}
          iridescenceIOR={1.6}
          envMapIntensity={1.2}
        />
      </mesh>
    </Float>
  );
}

export default function ChromeScene() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.2], fov: 42 }}
        frameloop={reduceMotion ? "demand" : "always"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 4, 4]} intensity={5} color="#ffffff" />
        <pointLight position={[-4, -2, 3]} intensity={55} color="#7138e8" distance={10} />
        <pointLight position={[3, 0, 2]} intensity={38} color="#c8b2ff" distance={8} />
        <Suspense fallback={null}>
          <ChromeForm animate={!reduceMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
