"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import "./SignalFieldMaterial";
import type { SignalFieldMaterialInstance } from "./SignalFieldMaterial";

const MAJOR_SEGMENTS = 160;
const MINOR_SEGMENTS = 48;
const MAJOR_RADIUS = 1.6;
const MINOR_RADIUS = 0.55;

function buildTorus() {
  const count = MAJOR_SEGMENTS * MINOR_SEGMENTS;
  const positions = new Float32Array(count * 3);
  const radials = new Float32Array(count * 3);
  const thetas = new Float32Array(count);
  const phis = new Float32Array(count);

  let i = 0;
  for (let a = 0; a < MAJOR_SEGMENTS; a++) {
    const theta = (a / MAJOR_SEGMENTS) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    for (let b = 0; b < MINOR_SEGMENTS; b++) {
      const phi = (b / MINOR_SEGMENTS) * Math.PI * 2;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);

      // Dirección radial local (del centro del tubo hacia el punto)
      const rx = cosP * cosT;
      const ry = sinP;
      const rz = cosP * sinT;

      const x = (MAJOR_RADIUS + MINOR_RADIUS * cosP) * cosT;
      const y = MINOR_RADIUS * sinP;
      const z = (MAJOR_RADIUS + MINOR_RADIUS * cosP) * sinT;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      radials[i * 3] = rx;
      radials[i * 3 + 1] = ry;
      radials[i * 3 + 2] = rz;

      thetas[i] = theta;
      phis[i] = phi;
      i++;
    }
  }

  return { positions, radials, thetas, phis };
}

export function SignalField({ reduced = false }: { reduced?: boolean }) {
  const materialRef = useRef<SignalFieldMaterialInstance>(null);
  const groupRef = useRef<THREE.Group>(null);
  const { positions, radials, thetas, phis } = useMemo(() => buildTorus(), []);
  const mouseActive = useRef(0);
  const mouseSpeed = useRef(0);
  const prevPointer = useRef(new THREE.Vector2());
  const frozenTime = useRef(0);

  const { pointer } = useThree();

  useFrame((state, delta) => {
    const mat = materialRef.current;
    if (!mat) return;

    // Con prefers-reduced-motion, la distorsión ambiental se congela: el
    // tiempo queda fijo y lo único que se mueve es la respuesta al cursor,
    // que la inicia la persona usando la página, no la página sola.
    if (!reduced) {
      mat.uTime = state.clock.elapsedTime;
      if (groupRef.current) groupRef.current.rotation.y += delta * 0.12;
    } else {
      mat.uTime = frozenTime.current;
    }

    const isOverCanvas = Math.abs(pointer.x) <= 1 && Math.abs(pointer.y) <= 1;
    const target = isOverCanvas ? 1 : 0;
    // Respuesta más inmediata (antes 0.06) para que se note al toque.
    mouseActive.current += (target - mouseActive.current) * 0.18;
    mat.uMouseActive = mouseActive.current;
    mat.uMouse.set(pointer.x, pointer.y);

    const dx = pointer.x - prevPointer.current.x;
    const dy = pointer.y - prevPointer.current.y;
    const rawSpeed = Math.min(Math.sqrt(dx * dx + dy * dy) * 45, 3);
    prevPointer.current.set(pointer.x, pointer.y);
    // Sube rápido cuando movés fuerte, baja más gradual (no se corta en seco).
    mouseSpeed.current +=
      (rawSpeed - mouseSpeed.current) * (rawSpeed > mouseSpeed.current ? 0.6 : 0.08);
    mat.uMouseSpeed = mouseSpeed.current;
  });

  return (
    <group ref={groupRef} rotation={[0.5, 0, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aRadial" args={[radials, 3]} />
          <bufferAttribute attach="attributes-aTheta" args={[thetas, 1]} />
          <bufferAttribute attach="attributes-aPhi" args={[phis, 1]} />
        </bufferGeometry>
        <signalFieldMaterial
          ref={materialRef}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
