"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { scrollState } from "@/lib/scrollProgress";

const COUNT = 90;

function seededRandom(seed: number) {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

// 5 keyframes across the whole page: hero, explode, ecosystem, showcase, finale
function buildKeyframes(count: number) {
  const hero: THREE.Vector3[] = [];
  const explode: THREE.Vector3[] = [];
  const ecosystem: THREE.Vector3[] = [];
  const showcase: THREE.Vector3[] = [];
  const finale: THREE.Vector3[] = [];

  for (let i = 0; i < count; i++) {
    const r1 = seededRandom(i + 1);
    const r2 = seededRandom(i + 2);
    const r3 = seededRandom(i + 3);

    // Hero: tight orbiting shells around the center
    const heroRadius = 1.6 + (i % 5) * 0.45;
    const heroTheta = r1 * Math.PI * 2;
    const heroPhi = Math.acos(2 * r2 - 1);
    hero.push(
      new THREE.Vector3(
        heroRadius * Math.sin(heroPhi) * Math.cos(heroTheta),
        heroRadius * Math.cos(heroPhi) * 0.6,
        heroRadius * Math.sin(heroPhi) * Math.sin(heroTheta)
      )
    );

    // Explode: big chaotic scatter sphere
    const expRadius = 5 + r3 * 7;
    const expTheta = r2 * Math.PI * 2;
    const expPhi = Math.acos(2 * r1 - 1);
    explode.push(
      new THREE.Vector3(
        expRadius * Math.sin(expPhi) * Math.cos(expTheta),
        expRadius * Math.cos(expPhi),
        expRadius * Math.sin(expPhi) * Math.sin(expTheta)
      )
    );

    // Ecosystem: loose 3D web/grid spread on a wide plane-ish volume
    const gx = (r1 - 0.5) * 9;
    const gy = (r2 - 0.5) * 5;
    const gz = (r3 - 0.5) * 6 - 1;
    ecosystem.push(new THREE.Vector3(gx, gy, gz));

    // Showcase: surface of a torus, like a rotating product shell
    const u = (i / count) * Math.PI * 2;
    const v = r1 * Math.PI * 2;
    const R = 2.4;
    const tube = 0.7;
    showcase.push(
      new THREE.Vector3(
        (R + tube * Math.cos(v)) * Math.cos(u),
        tube * Math.sin(v),
        (R + tube * Math.cos(v)) * Math.sin(u)
      )
    );

    // Finale: converge to center
    finale.push(new THREE.Vector3(0, 0, 0));
  }

  return [hero, explode, ecosystem, showcase, finale];
}

function smoothstep(t: number) {
  const c = Math.min(Math.max(t, 0), 1);
  return c * c * (3 - 2 * c);
}

export default function Particles() {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const keyframes = useMemo(() => buildKeyframes(COUNT), []);
  const seeds = useMemo(
    () => new Array(COUNT).fill(0).map((_, i) => seededRandom(i + 42)),
    []
  );

  const currentPositions = useMemo(
    () => new Array(COUNT).fill(0).map(() => new THREE.Vector3()),
    []
  );

  const colorA = useMemo(() => new THREE.Color("#7dd3fc"), []);
  const colorB = useMemo(() => new THREE.Color("#f0abfc"), []);
  const colorC = useMemo(() => new THREE.Color("#ffffff"), []);

  const lineGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(COUNT * 2 * 3);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const progress = scrollState.progress;

    const stageCount = keyframes.length - 1; // 4 transitions
    const scaled = progress * stageCount;
    const stage = Math.min(Math.floor(scaled), stageCount - 1);
    const localT = smoothstep(scaled - stage);

    const from = keyframes[stage];
    const to = keyframes[stage + 1];

    const mesh = meshRef.current;
    if (!mesh) return;

    // overall scene rotation tied to scroll for cinematic motion
    mesh.rotation.y = progress * Math.PI * 1.4 + t * 0.05;
    mesh.rotation.x = Math.sin(progress * Math.PI) * 0.15;

    let lineIndex = 0;
    const linePositions = lineGeometry.attributes.position.array as Float32Array;
    const showLines = progress > 0.38 && progress < 0.66;

    for (let i = 0; i < COUNT; i++) {
      const p = currentPositions[i];
      p.lerpVectors(from[i], to[i], localT);

      // organic floating jitter
      const seed = seeds[i];
      const float = Math.sin(t * 0.6 + seed * 20) * 0.12;
      const floatX = Math.cos(t * 0.4 + seed * 14) * 0.1;

      dummy.position.set(p.x + floatX, p.y + float, p.z);

      const overallScale = 0.55 + Math.sin(seed * 6.28 + t * 0.5) * 0.08;
      dummy.scale.setScalar(overallScale);
      dummy.rotation.set(t * 0.3 + seed, t * 0.2, seed * 3);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      // color blends across the journey
      const mixed =
        progress < 0.5
          ? colorA.clone().lerp(colorB, progress * 2)
          : colorB.clone().lerp(colorC, (progress - 0.5) * 2);
      mesh.setColorAt(i, mixed);

      if (showLines && i % 2 === 0 && i + 1 < COUNT) {
        const a = currentPositions[i];
        const b = currentPositions[i + 1];
        linePositions[lineIndex++] = a.x;
        linePositions[lineIndex++] = a.y;
        linePositions[lineIndex++] = a.z;
        linePositions[lineIndex++] = b.x;
        linePositions[lineIndex++] = b.y;
        linePositions[lineIndex++] = b.z;
      }
    }

    if (lineIndex < linePositions.length) {
      linePositions.fill(0, lineIndex);
    }

    lineGeometry.attributes.position.needsUpdate = true;
    if (linesRef.current) {
      linesRef.current.visible = showLines;
      (linesRef.current.material as THREE.Material).opacity = showLines
        ? smoothstep(Math.min(progress - 0.38, 0.66 - progress) * 6)
        : 0;
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
        <capsuleGeometry args={[0.16, 0.34, 4, 8]} />
        <meshStandardMaterial
          roughness={0.15}
          metalness={0.85}
          envMapIntensity={1.4}
        />
      </instancedMesh>
      <lineSegments ref={linesRef} geometry={lineGeometry}>
        <lineBasicMaterial color="#a5f3fc" transparent opacity={0} />
      </lineSegments>
    </group>
  );
}
