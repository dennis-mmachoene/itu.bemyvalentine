"use client";

import { useMemo, useState } from "react";
import { Heart, Sparkles, Gift } from "lucide-react";
import Image from "next/image";
import { clamp } from "@/lib/utils";
import FloatingHearts from "@/components/FloatingHearts";

const phrases = [
  "No",
  "Are you sure?",
  "Really sure??",
  "Pookie please 🥺",
  "Don't do me like this 💔",
  "Think again 😭",
  "Last chance!",
  "I'll cry fr 😢",
  "Ok but… I got chocolates 🍫",
  "What if I say pretty please? 💘",
  "You're breaking my heart 💔",
  "I’ll be the best Valentine ever 😤💞",
  "Just press Yes already 😭💖",
];

export default function ValentinePage() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [bearImageOk, setBearImageOk] = useState(true);

  const currentPhrase = useMemo(
    () => phrases[Math.min(noCount, phrases.length - 1)],
    [noCount]
  );

  // --- Scaling + effects (clamped to stay premium) ---
  const yesScale = clamp(1 + noCount * 0.15, 1, 2.6);
  const glowAlpha = clamp(0.42 + noCount * 0.04, 0.42, 0.8);
  const glowBlur = clamp(18 + noCount * 6, 18, 55);
  const glowSpread = clamp(6 + noCount * 2, 6, 18);

  // Make "No" wiggle feel intentional: faster early, then stabilizes.
  const noWiggleDuration = clamp(0.55 + (1 / (noCount + 1)) * 0.8, 0.38, 1.2);

  // Small, tasteful drift as "No" becomes less relevant (still clickable).
  const noDriftX = clamp(noCount * 2.5, 0, 26);
  const noDriftY = clamp(noCount * 0.8, 0, 10);

  const handleNoClick = () => setNoCount((prev) => prev + 1);
  const handleYesClick = () => setYesPressed(true);
  const handleReset = () => {
    setNoCount(0);
    setYesPressed(false);
    setBearImageOk(true);
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-gradient-to-br from-rose-400 via-fuchsia-500 to-violet-700">
      {/* Ambient background layers */}
      <div className="pointer-events-none absolute inset-0">
        {/* Gradient blobs */}
        <div className="absolute -left-44 -top-44 h-[28rem] w-[28rem] animate-blob rounded-full bg-pink-200/25 blur-3xl" />
        <div className="animation-delay-2000 absolute -right-44 -top-24 h-[28rem] w-[28rem] animate-blob rounded-full bg-purple-200/25 blur-3xl" />
        <div className="animation-delay-4000 absolute -bottom-44 left-24 h-[28rem] w-[28rem] animate-blob rounded-full bg-rose-200/25 blur-3xl" />

        {/* Vignette for depth */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06),rgba(0,0,0,0.35))]" />

        {/* Grain overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')] opacity-25" />
      </div>

      <FloatingHearts />

      {/* Main content */}
      <div className="relative flex min-h-screen items-center justify-center px-4 py-12">
        {!yesPressed ? (
          // Asking View
          <div className="group w-full max-w-md animate-fade-in">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/25 bg-white/10 p-8 shadow-[0_25px_80px_-30px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-all duration-500 hover:translate-y-[-2px] hover:shadow-[0_35px_100px_-35px_rgba(0,0,0,0.65)] sm:p-12">
              {/* Inner sheen */}
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/12 via-white/4 to-transparent opacity-70" />
              {/* Edge highlight */}
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />

              <div className="relative space-y-8">
                {/* Header */}
                <div className="space-y-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Heart className="h-8 w-8 fill-rose-200 text-rose-200 motion-safe:animate-pulse" />
                    <Sparkles className="h-6 w-6 text-amber-200 motion-safe:animate-pulse animation-delay-300" />
                  </div>

                  <h1 className="bg-gradient-to-r from-white via-rose-100 to-white bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
                   Itu, Will you be my Valentine?
                  </h1>

                  <p className="text-lg leading-relaxed text-rose-50/90">
                    Be honest… 😌💘
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col items-center gap-4 pt-4">
                  {/* Yes Button */}
                  <button
                    onClick={handleYesClick}
                    aria-label="Yes, I will be your Valentine"
                    className="group/yes relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-400 to-pink-500 px-12 py-4 font-semibold text-white shadow-lg shadow-rose-500/40 ring-1 ring-white/15 backdrop-blur-sm transition-[transform,box-shadow,filter] duration-300 ease-out hover:brightness-[1.05] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-200/70 active:brightness-[0.98]"
                    style={{
                      // Important: we control transform so scaling doesn't fight tailwind hover transforms.
                      transform: `scale(${yesScale})`,
                      boxShadow: `0 0 ${glowBlur}px ${glowSpread}px rgba(251, 113, 133, ${glowAlpha})`,
                      filter: `drop-shadow(0 18px 30px rgba(0,0,0,0.25))`,
                    }}
                  >
                    {/* Shimmer */}
                    <div className="absolute inset-0 -translate-x-full motion-safe:animate-shimmer bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                    <span className="relative flex items-center justify-center gap-2 text-lg tracking-wide">
                      <Heart className="h-5 w-5 fill-current" />
                      Yes!
                      <Sparkles className="h-5 w-5" />
                    </span>
                  </button>

                  {/* No Button */}
                  <button
                    onClick={handleNoClick}
                    aria-label="No, I won't be your Valentine"
                    className="rounded-xl bg-white/15 px-8 py-3 font-medium text-white/90 shadow-md ring-1 ring-white/25 backdrop-blur-sm transition-all duration-200 hover:bg-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40 active:scale-95 motion-safe:animate-wiggle"
                    style={{
                      animationDuration: `${noWiggleDuration}s`,
                      transform: `translate(${noDriftX}px, ${noDriftY}px)`,
                    }}
                  >
                    {currentPhrase}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Celebration View
          <div className="w-full max-w-2xl animate-pop-in">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/30 bg-white/15 p-8 shadow-[0_30px_100px_-40px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:p-16">
              {/* Celebration glow */}
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] bg-gradient-to-br from-rose-400/20 via-pink-400/15 to-purple-400/20 opacity-80 blur-2xl" />
              <div className="pointer-events-none absolute inset-0 rounded-[2rem] ring-1 ring-inset ring-white/10" />

              <div className="relative space-y-8 text-center">
                {/* Success header */}
                <div className="space-y-4">
                  <div className="flex items-center justify-center gap-3">
                    <Sparkles className="h-10 w-10 motion-safe:animate-spin-slow text-amber-300" />
                    <Heart className="h-12 w-12 fill-rose-300 text-rose-300 motion-safe:animate-heartbeat" />
                    <Sparkles className="h-10 w-10 motion-safe:animate-spin-slow animation-delay-1000 text-amber-300" />
                  </div>

                  <h1 className="bg-gradient-to-r from-rose-100 via-pink-100 to-rose-100 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
                    YAYYY!! 💖
                  </h1>

                  <p className="text-xl leading-relaxed text-rose-50 sm:text-2xl">
                    I knew you’d say yes. This Valentine’s is officially ours.
                  </p>

                  <p className="text-lg text-rose-100/80">
                    See you on Valentine’s Day.
                  </p>
                </div>

                {/* Gift/Bears image */}
                <div className="flex justify-center py-6">
                  <div className="group/gift relative">
                    <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-rose-400/20 to-pink-400/20 blur-2xl transition-all group-hover/gift:blur-3xl" />
                    <div className="relative overflow-hidden rounded-2xl border border-white/25 bg-white/10 p-6 shadow-2xl backdrop-blur-sm transition-all duration-300 group-hover/gift:scale-[1.03]">
                      <div className="relative h-64 w-64">
                        {bearImageOk ? (
                          <Image
                            src="/bears-kiss.png"
                            alt="Two teddy bears kissing"
                            fill
                            className="object-contain transition-transform duration-300 group-hover/gift:scale-105"
                            onError={() => setBearImageOk(false)}
                            priority
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-3">
                            <Gift className="h-24 w-24 text-rose-200" />
                            <p className="text-sm text-white/80">
                              Add <span className="font-semibold">public/bears-kiss.png</span>{" "}
                              for the full effect ✨
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reset */}
                <button
                  onClick={handleReset}
                  className="mx-auto mt-2 flex items-center gap-2 rounded-full bg-white/10 px-6 py-2 text-sm font-medium text-white/80 ring-1 ring-white/20 backdrop-blur-sm transition-all hover:bg-white/20 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
                >
                  Start over
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
