import type { Metadata } from "next";
import Link from "next/link";
import { LabClient } from "@/components/lab/LabClient";
import { StatusBar } from "@/components/StatusBar";

export const metadata: Metadata = {
  title: "Lab — Signal Field",
  description: "A WebGL experiment: a distorted, rotating torus made of points that responds to the cursor, built with React Three Fiber and a custom GLSL shader.",
};

export default function LabPage() {
  return (
    <main className="flex h-dvh flex-col">
      <StatusBar />

      <div className="relative flex-1">
        <div className="absolute inset-0">
          <LabClient />
        </div>

        <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto max-w-5xl px-6 pt-10 sm:pt-14">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">Lab · 01</p>
          <h1 className="mt-4 max-w-md font-[family-name:var(--font-display)] text-4xl font-medium leading-tight text-text sm:text-5xl">
            Signal Field
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
            A torus built from ~7,700 points, distorted along its own
            surface by layered waves and slowly rotating. React Three Fiber,
            a hand-written GLSL vertex/fragment shader, and bloom
            post-processing — no pre-baked animation.
          </p>
          <p className="pointer-events-auto mt-6">
            <Link
              href="/"
              className="font-mono text-xs text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
            >
              ← back to portfolio
            </Link>
          </p>
        </div>

        <p className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-8 text-center font-mono text-[11px] text-muted-dim sm:text-xs">
          move your cursor over it · drag to orbit
        </p>
      </div>
    </main>
  );
}
