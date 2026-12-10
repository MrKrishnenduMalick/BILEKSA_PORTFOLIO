"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BileksaRibbon3DProps {
  progress?: number;
  className?: string;
  reducedMotion?: boolean;
  scale?: number;
}

/**
 * Builds a flat-ribbon 3D BufferGeometry along a 3D CatmullRomCurve3 shaped like
 * the folded BILEKSA "B" ribbon with per-vertex gradient colors matching the official logo.
 */
function buildRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  width: number,
  thickness: number
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(segments, false);
  const positions: number[] = [];
  const colors: number[] = [];
  const indices: number[] = [];

  const stops = [
    new THREE.Color("#00c2ff"), // cyan
    new THREE.Color("#2563eb"), // electric blue
    new THREE.Color("#4f46e5"), // royal blue
    new THREE.Color("#8b5cf6"), // violet
    new THREE.Color("#ec4899"), // magenta
    new THREE.Color("#f97316"), // orange
    new THREE.Color("#facc15"), // yellow
  ];

  const sampleColor = (t: number) => {
    const scaled = Math.min(Math.max(t, 0), 1) * (stops.length - 1);
    const idx = Math.min(Math.floor(scaled), stops.length - 2);
    const frac = scaled - idx;
    return stops[idx].clone().lerp(stops[idx + 1], frac);
  };

  // Cross-section rectangle (4 vertices per ring) oriented along normal (width) and binormal (thickness)
  const halfW = width * 0.5;
  const halfT = thickness * 0.5;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    const twistAngle = t * Math.PI * 1.1;
    const cosA = Math.cos(twistAngle);
    const sinA = Math.sin(twistAngle);

    const wDir = new THREE.Vector3()
      .addScaledVector(n, cosA)
      .addScaledVector(b, sinA)
      .normalize();
    const tDir = new THREE.Vector3()
      .addScaledVector(n, -sinA)
      .addScaledVector(b, cosA)
      .normalize();

    const col = sampleColor(t);

    const offsets = [
      [-halfW, -halfT],
      [halfW, -halfT],
      [halfW, halfT],
      [-halfW, halfT],
    ];

    for (const [ox, oy] of offsets) {
      const vx = p.x + wDir.x * ox + tDir.x * oy;
      const vy = p.y + wDir.y * ox + tDir.y * oy;
      const vz = p.z + wDir.z * ox + tDir.z * oy;
      positions.push(vx, vy, vz);
      colors.push(col.r, col.g, col.b);
    }
  }

  for (let i = 0; i < segments; i++) {
    const a = i * 4;
    const b = (i + 1) * 4;
    for (let side = 0; side < 4; side++) {
      const nextSide = (side + 1) % 4;
      const v0 = a + side;
      const v1 = a + nextSide;
      const v2 = b + nextSide;
      const v3 = b + side;
      indices.push(v0, v1, v2, v0, v2, v3);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function RibbonMesh({
  progress = 0.5,
  reducedMotion = false,
  baseScale = 1,
}: {
  progress: number;
  reducedMotion: boolean;
  baseScale: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => {
    // Sculpted 3D "B" continuous folded ribbon curve
    const points = [
      new THREE.Vector3(-0.78, -1.05, -0.05),
      new THREE.Vector3(-0.56, 0.05, -0.18),
      new THREE.Vector3(-0.36, 1.05, 0.14),
      new THREE.Vector3(0.42, 1.06, 0.24),
      new THREE.Vector3(0.95, 0.64, 0.08),
      new THREE.Vector3(0.58, 0.14, -0.18),
      new THREE.Vector3(-0.32, -0.12, 0.15),
      new THREE.Vector3(-0.68, -0.78, 0.22),
      new THREE.Vector3(0.32, -0.96, 0.12),
      new THREE.Vector3(0.98, -0.52, -0.1),
      new THREE.Vector3(0.62, 0.02, -0.22),
      new THREE.Vector3(-0.22, 0.22, -0.04),
    ];
    const curve = new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.45);
    return buildRibbonGeometry(curve, 220, 0.36, 0.085);
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotY = -0.35 + progress * Math.PI * 1.15 + (reducedMotion ? 0 : Math.sin(t * 0.65) * 0.14);
    const targetRotX = 0.12 + Math.cos(progress * Math.PI) * 0.14 + (reducedMotion ? 0 : Math.cos(t * 0.45) * 0.06);
    const targetScale = baseScale * (0.9 + Math.sin(progress * Math.PI) * 0.12);

    const lerpFactor = reducedMotion ? 1 : Math.min(1, delta * 5);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, lerpFactor);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, lerpFactor);
    groupRef.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.9) * 0.06;
    groupRef.current.scale.setScalar(
      THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, lerpFactor)
    );
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          vertexColors
          roughness={0.16}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.1}
          reflectivity={0.9}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export function BileksaRibbon3D({
  progress = 0.5,
  className = "",
  reducedMotion = false,
  scale = 1,
}: BileksaRibbon3DProps) {
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (!gl) setWebglReady(false);
    } catch {
      setWebglReady(false);
    }
  }, []);

  if (!webglReady) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        {/* Fallback clean official emblem */}
        <Image
          src="/images/bileksa-logo.png"
          alt="BILEKSA 3D Ribbon Emblem"
          width={176}
          height={176}
          className="h-44 w-44 object-contain drop-shadow-[0_24px_45px_rgba(59,130,246,0.22)]"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full ${className}`} aria-label="BILEKSA 3D Ribbon Logo">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 4.1], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.45} color="#ffffff" />
        <directionalLight position={[4, 5, 5]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[-4, 2, 3]} intensity={1.2} color="#a5f3fc" />
        <pointLight position={[3, -3, 2]} intensity={1.4} color="#fbcfe8" />
        <pointLight position={[0, -4, 3]} intensity={1.1} color="#fed7aa" />
        <RibbonMesh progress={progress} reducedMotion={reducedMotion} baseScale={scale} />
      </Canvas>
    </div>
  );
}
