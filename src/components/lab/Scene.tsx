"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import { SignalField } from "./SignalField";
import { useReducedMotion } from "./useReducedMotion";
import { useWebglSupport } from "./useWebglSupport";

function LoadingFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
      loading scene…
    </div>
  );
}

function NoWebglFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_40%,#3b1f6e_0%,#0b0d10_70%)] px-6 text-center">
      <p className="font-mono text-xs text-muted">
        Your browser doesn&apos;t support WebGL, so this experiment can&apos;t run here.
      </p>
      <p className="font-mono text-xs text-muted-dim">
        Try a recent version of Chrome, Firefox, Safari or Edge.
      </p>
    </div>
  );
}

export function Scene() {
  const webglSupported = useWebglSupport();
  const reduced = useReducedMotion();

  if (webglSupported === false) {
    return <NoWebglFallback />;
  }

  return (
    <Suspense fallback={<LoadingFallback />}>
      <Canvas
        camera={{ position: [0, 1.6, 5.2], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <SignalField reduced={reduced} />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI - Math.PI / 4}
          autoRotate={!reduced}
          autoRotateSpeed={0.4}
        />
        <EffectComposer>
          <Bloom intensity={0.65} luminanceThreshold={0.15} luminanceSmoothing={0.4} mipmapBlur />
        </EffectComposer>
      </Canvas>
    </Suspense>
  );
}
