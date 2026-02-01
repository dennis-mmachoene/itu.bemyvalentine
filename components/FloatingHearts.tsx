"use client";

import { useMemo } from "react";
import { Heart } from "lucide-react";

type HeartParticle = {
  id: string;
  leftPct: number;
  size: number;
  blur: number;
  opacity: number;
  duration: number;
  delay: number;
  drift: number; // px
  rotate: number; // deg
};

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function FloatingHearts() {
  const hearts = useMemo<HeartParticle[]>(() => {
    // deterministic-ish randomness so hearts don't jump on re-render
    const rand = mulberry32(Date.now() % 2 ** 31);

    return Array.from({ length: 18 }).map((_, i) => {
      const leftPct = rand() * 100;
      const size = 12 + rand() * 22; // 12..34
      const blur = rand() * 1.8; // 0..1.8
      const opacity = 0.08 + rand() * 0.18; // 0.08..0.26
      const duration = 9 + rand() * 6; // 9..15s
      const delay = rand() * 6; // 0..6s
      const drift = (rand() * 2 - 1) * 60; // -60..60px
      const rotate = (rand() * 2 - 1) * 25; // -25..25deg

      return {
        id: `heart-${i}-${Math.floor(rand() * 1e9)}`,
        leftPct,
        size,
        blur,
        opacity,
        duration,
        delay,
        drift,
        rotate,
      };
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute bottom-[-12%] will-change-transform animate-float-heart"
          style={
            {
              left: `${h.leftPct}%`,
              opacity: h.opacity,
              filter: `blur(${h.blur}px)`,
              animationDuration: `${h.duration}s`,
              animationDelay: `${h.delay}s`,
              // CSS variables used by the keyframes for drift/rotation
              ["--drift" as any]: `${h.drift}px`,
              ["--rot" as any]: `${h.rotate}deg`,
            } as React.CSSProperties
          }
        >
          <Heart className="fill-white text-white/90 drop-shadow-sm" size={h.size} />
        </div>
      ))}
    </div>
  );
}
