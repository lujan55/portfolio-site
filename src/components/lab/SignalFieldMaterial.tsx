"use client";

import { shaderMaterial } from "@react-three/drei";
import { extend, type ThreeElement } from "@react-three/fiber";
import * as THREE from "three";

// Puntos muestreados sobre la superficie de un toro, desplazados a lo largo
// de su dirección radial local (aRadial) por unas pocas ondas seno propias
// (no ruido de terceros) en función del ángulo mayor/menor (aTheta/aPhi) y
// el tiempo — de ahí la "distorsión". El mouse suma una onda extra que
// viaja alrededor del anillo.
const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseActive;
  uniform float uMouseSpeed;
  attribute vec3 aRadial;
  attribute float aTheta;
  attribute float aPhi;
  varying float vDistort;

  void main() {
    float wave =
      sin(aTheta * 3.0 + uTime * 0.8) * 0.22 +
      sin(aPhi * 4.0 - uTime * 1.1) * 0.16 +
      sin(aTheta * 6.0 + aPhi * 2.0 + uTime * 1.6) * 0.09;

    float speedKick = 0.35 + uMouseSpeed * 2.2;
    float mouseWave =
      sin(aTheta * 5.0 + uMouse.x * 6.2831 - uTime * 2.0) *
      0.42 * speedKick * (0.5 + 0.5 * uMouse.y) * uMouseActive;

    float distort = wave + mouseWave;
    vDistort = distort;

    vec3 pos = position + aRadial * distort;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = 2.6 * (280.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColorLow;
  uniform vec3 uColorHigh;
  varying float vDistort;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;

    float alpha = smoothstep(0.5, 0.0, d);
    float t = clamp(vDistort * 1.1 + 0.5, 0.0, 1.0);
    vec3 color = mix(uColorLow, uColorHigh, t);
    gl_FragColor = vec4(color, alpha);
  }
`;

export const SignalFieldMaterial = shaderMaterial(
  {
    uTime: 0,
    uMouse: new THREE.Vector2(0, 0),
    uMouseActive: 0,
    uMouseSpeed: 0,
    uColorLow: new THREE.Color("#7C3AED"), // violeta
    uColorHigh: new THREE.Color("#FF6EC7"), // rosa
  },
  vertexShader,
  fragmentShader,
);

extend({ SignalFieldMaterial });

export type SignalFieldMaterialInstance = InstanceType<typeof SignalFieldMaterial>;

declare module "@react-three/fiber" {
  interface ThreeElements {
    signalFieldMaterial: ThreeElement<typeof SignalFieldMaterial>;
  }
}
