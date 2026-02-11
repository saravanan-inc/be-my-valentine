"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noAttempts, setNoAttempts] = useState(0);

  useEffect(() => {
    if (noAttempts < 4) return;
    const timer = setTimeout(() => {
      setNoAttempts(0);
      setNoPosition({ x: 0, y: 0 });
    }, 10000);
    return () => clearTimeout(timer);
  }, [noAttempts]);

  const handleNoInteraction = () => {
    setNoAttempts((prev) => {
      const next = prev + 1;

      if (next >= 4) {
        return next;
      }

      // Move within a bounded area so the button stays visible (same on mobile & desktop)
      const minRadius = 100;
      const maxRadius = 140;
      const angle = Math.random() * Math.PI * 2;
      const radius = minRadius + Math.random() * (maxRadius - minRadius);

      let x = Math.cos(angle) * radius;
      let y = Math.sin(angle) * radius;

      // Clamp to keep button inside the button area (works for mobile and desktop)
      const maxX = 120;
      const maxY = 60;
      x = Math.max(-maxX, Math.min(maxX, x));
      y = Math.max(-maxY, Math.min(maxY, y));

      setNoPosition({ x, y });

      return next;
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-br from-pink-100 via-rose-50 to-red-100 px-4 text-rose-900">
      <main className="relative w-full max-w-xl rounded-3xl border border-white/60 bg-white/80 px-8 py-12 text-center shadow-2xl shadow-rose-200/80 backdrop-blur-xl">
        <div className="pointer-events-none absolute -left-20 -top-24 h-40 w-40 rounded-full bg-pink-300/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -right-24 h-48 w-48 rounded-full bg-rose-400/40 blur-3xl" />

        <div className="relative flex flex-col items-center gap-8">
          {noAttempts < 4 ? (
            <>
              <span className="inline-flex items-center rounded-full border border-rose-100 bg-rose-50 px-4 py-1 text-xs font-medium uppercase tracking-[0.25em] text-rose-500">
                For someone special
              </span>

              <h1 className="text-balance text-4xl font-semibold leading-tight text-rose-900 sm:text-5xl">
                Will you be my valentine? 💖
              </h1>

              <p className="max-w-md text-sm text-rose-500 sm:text-base">
                Take a breath, feel the butterflies, and choose with your heart.
              </p>

              <div className="mt-4 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
                <button
                  type="button"
                  className="inline-flex w-full items-center justify-center rounded-full bg-linear-to-r from-rose-500 to-pink-500 px-10 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-300/70 transition-all hover:-translate-y-0.5 hover:shadow-rose-400/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2 focus-visible:ring-offset-rose-50 sm:w-auto"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onMouseEnter={handleNoInteraction}
                  onClick={handleNoInteraction}
                  style={{
                    transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
                  }}
                  className="inline-flex w-full shrink-0 items-center justify-center rounded-full border border-rose-200 bg-white/80 px-10 py-3.5 text-sm font-semibold text-rose-500 shadow-sm transition-transform duration-150 ease-out hover:border-rose-300 hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-200 focus-visible:ring-offset-2 focus-visible:ring-offset-rose-50 sm:w-auto"
                >
                  No
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-6">
              <h1 className="text-balance text-4xl font-semibold leading-tight text-rose-900 sm:text-5xl">
                Hey, cut it out! Please <span className="ml-1">😤</span>
              </h1>
              <img
                src="./Cute Cat GIF.gif"
                alt="Cute, slightly annoyed cat illustration"
                className="h-96 w-96 rounded-2xl object-cover shadow-md shadow-rose-200"
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
