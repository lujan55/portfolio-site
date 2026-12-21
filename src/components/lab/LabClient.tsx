"use client";

import dynamic from "next/dynamic";

const Scene = dynamic(() => import("@/components/lab/Scene").then((m) => m.Scene), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-muted">
      loading scene…
    </div>
  ),
});

export function LabClient() {
  return (
    <div className="h-full w-full">
      <Scene />
    </div>
  );
}
