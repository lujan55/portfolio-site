"use client";

import { useEffect, useState } from "react";

const MESSAGES = [
  "this page is the portfolio",
  "built with the stack it's applying to work in",
  "react · next.js · typescript · tailwind · gsap · sanity",
];

function formatTime(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/Argentina/Buenos_Aires",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

export function StatusBar() {
  const [time, setTime] = useState<string | null>(null);
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    // La hora solo puede conocerse en el cliente (evita un mismatch de
    // hidratación si se calculara durante el render del servidor), así que
    // se sincroniza acá a propósito en vez de en el estado inicial.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTime(formatTime(new Date()));
    const clock = setInterval(() => setTime(formatTime(new Date())), 1000);
    const rotate = setInterval(
      () => setMessageIndex((i) => (i + 1) % MESSAGES.length),
      3400,
    );
    return () => {
      clearInterval(clock);
      clearInterval(rotate);
    };
  }, []);

  return (
    <div className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-2.5 font-mono text-[11px] text-muted sm:text-xs">
        <span className="flex items-center gap-2 truncate">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green" aria-hidden />
          <span className="text-text">$</span>
          <span className="truncate">{MESSAGES[messageIndex]}</span>
        </span>
        <span className="hidden shrink-0 items-center gap-3 sm:flex">
          <span>GMT-3</span>
          <span className="text-text">{time ?? "--:--:--"}</span>
        </span>
      </div>
    </div>
  );
}
