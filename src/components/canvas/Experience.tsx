"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import Particles from "./Particles";
import CameraRig from "./CameraRig";

export default function Experience() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.8]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 7.5], fov: 42 }}
      >
        <color attach="background" args={["#05050a"]} />
        <fog attach="fog" args={["#05050a", 8, 20]} />

        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} color="#bfe9ff" />
        <pointLight position={[-5, -3, -4]} intensity={2} color="#f0abfc" />
        <pointLight position={[3, -2, 4]} intensity={1.2} color="#7dd3fc" />

        <Environment preset="city" />

        <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
          <Particles />
        </Float>

        <Sparkles count={60} scale={9} size={1.4} speed={0.3} color="#a5f3fc" opacity={0.5} />

        <CameraRig />

        <EffectComposer>
          <Bloom intensity={0.65} luminanceThreshold={0.15} luminanceSmoothing={0.9} mipmapBlur />
          <Vignette eskil={false} offset={0.2} darkness={0.9} />
          <Noise opacity={0.02} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
