"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollProgress";

export default function CameraRig() {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3());

  useFrame(() => {
    const progress = scrollState.progress;

    // camera travels slightly through the scene across the journey
    const z = 7.5 - progress * 1.5 + Math.sin(progress * Math.PI * 2) * 0.4;
    const y = Math.sin(progress * Math.PI) * 0.6;
    const x = Math.cos(progress * Math.PI * 0.5) * 0.8;

    target.current.set(x, y, z);
    camera.position.lerp(target.current, 0.06);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
