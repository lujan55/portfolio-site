"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "GSAP",
  "Sanity",
  "App Router",
  "Server Components",
];

export function StackMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const tween = gsap.to(track, {
      xPercent: -50,
      duration: 22,
      ease: "none",
      repeat: -1,
    });
    return () => {
      tween.kill();
    };
  }, []);

  const items = [...STACK, ...STACK];

  return (
    <div className="overflow-hidden border-y border-border bg-surface py-5">
      <div ref={trackRef} className="flex w-max items-center gap-10">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 font-mono text-sm tracking-wide text-muted"
          >
            {item}
            <span className="text-border-strong" aria-hidden>
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
