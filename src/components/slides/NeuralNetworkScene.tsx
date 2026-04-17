"use client";

/**
 * Порт демо «Neural Network» (Sean Bradley / SBCODE):
 * https://editor.sbcode.net/13e2dc0d5ac4e00edb757c9042d3a61d2c6cd00b
 * Исходник: GET https://editor.sbcode.net/edit/{hash}
 * OrbitControls убраны — не перехватывают колесо мыши у презентации.
 */

import { Canvas, useFrame } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import {
  AdditiveBlending,
  Vector3,
  type BufferGeometry,
  type Group,
} from "three";

const maxParticleCount = 1000;
const particleCount = 500;
const r = 10;
const rHalf = r / 2;
const maxConnections = 20;
const minDistance = 2.5;
const segments = maxParticleCount * maxParticleCount;

function NeuralNetwork() {
  const groupRef = useRef<Group>(null);
  const particlesRef = useRef<BufferGeometry>(null);
  const linesGeometryRef = useRef<BufferGeometry>(null);

  const positions = useMemo(() => new Float32Array(segments * 3), []);
  const colors = useMemo(() => new Float32Array(segments * 3), []);

  const particlePositions = useMemo(() => {
    const arr = new Float32Array(maxParticleCount * 3);
    for (let i = 0; i < maxParticleCount; i++) {
      arr[i * 3] = Math.random() * r - r / 2;
      arr[i * 3 + 1] = Math.random() * r - r / 2;
      arr[i * 3 + 2] = Math.random() * r - r / 2;
    }
    return arr;
  }, []);

  const particlesData = useMemo(
    () =>
      Array.from({ length: maxParticleCount }, () => ({
        velocity: new Vector3(
          -1 + Math.random() * 2,
          -1 + Math.random() * 2,
          -1 + Math.random() * 2,
        )
          .normalize()
          .divideScalar(50),
        numConnections: 0,
      })),
    [],
  );

  const v = useMemo(() => new Vector3(), []);

  useLayoutEffect(() => {
    particlesRef.current?.setDrawRange(0, particleCount);
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current || !particlesRef.current || !linesGeometryRef.current)
      return;

    let vertexpos = 0;
    let colorpos = 0;
    let numConnected = 0;

    for (let i = 0; i < particleCount; i++) particlesData[i].numConnections = 0;

    for (let i = 0; i < particleCount; i++) {
      const particleData = particlesData[i];

      v.set(
        particlePositions[i * 3],
        particlePositions[i * 3 + 1],
        particlePositions[i * 3 + 2],
      )
        .add(particleData.velocity)
        .setLength(10);
      particlePositions[i * 3] = v.x;
      particlePositions[i * 3 + 1] = v.y;
      particlePositions[i * 3 + 2] = v.z;

      if (
        particlePositions[i * 3 + 1] < -rHalf ||
        particlePositions[i * 3 + 1] > rHalf
      )
        particleData.velocity.y = -particleData.velocity.y;

      if (particlePositions[i * 3] < -rHalf || particlePositions[i * 3] > rHalf)
        particleData.velocity.x = -particleData.velocity.x;

      if (
        particlePositions[i * 3 + 2] < -rHalf ||
        particlePositions[i * 3 + 2] > rHalf
      )
        particleData.velocity.z = -particleData.velocity.z;

      if (particleData.numConnections >= maxConnections) continue;

      for (let j = i + 1; j < particleCount; j++) {
        const particleDataB = particlesData[j];
        if (particleDataB.numConnections >= maxConnections) continue;

        const dx = particlePositions[i * 3] - particlePositions[j * 3];
        const dy = particlePositions[i * 3 + 1] - particlePositions[j * 3 + 1];
        const dz = particlePositions[i * 3 + 2] - particlePositions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < minDistance) {
          particleData.numConnections++;
          particleDataB.numConnections++;

          const alpha = 1.0 - dist / minDistance;

          positions[vertexpos++] = particlePositions[i * 3];
          positions[vertexpos++] = particlePositions[i * 3 + 1];
          positions[vertexpos++] = particlePositions[i * 3 + 2];

          positions[vertexpos++] = particlePositions[j * 3];
          positions[vertexpos++] = particlePositions[j * 3 + 1];
          positions[vertexpos++] = particlePositions[j * 3 + 2];

          colors[colorpos++] = alpha;
          colors[colorpos++] = alpha;
          colors[colorpos++] = alpha;

          colors[colorpos++] = alpha;
          colors[colorpos++] = alpha;
          colors[colorpos++] = alpha;

          numConnected++;
        }
      }
    }

    const geom = linesGeometryRef.current;
    geom.setDrawRange(0, numConnected * 2);
    geom.attributes.position!.needsUpdate = true;
    geom.attributes.color!.needsUpdate = true;

    particlesRef.current.attributes.position!.needsUpdate = true;

    groupRef.current.rotation.y += delta / 5;
  });

  return (
    <group ref={groupRef} dispose={null}>
      <points>
        <bufferGeometry ref={particlesRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#7dd3fc"
          size={3}
          blending={AdditiveBlending}
          transparent
          sizeAttenuation={false}
        />
      </points>
      <lineSegments>
        <bufferGeometry ref={linesGeometryRef}>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          blending={AdditiveBlending}
          transparent
        />
      </lineSegments>
    </group>
  );
}

export default function NeuralNetworkScene() {
  return (
    <Canvas
      className="h-full w-full touch-none"
      camera={{ position: [0, 0, 17.5], fov: 50 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      dpr={[1, 1.75]}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
      }}
    >
      <NeuralNetwork />
    </Canvas>
  );
}
