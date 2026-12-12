"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "@/context/LanguageContext";

/**
 * Fixed background atmosphere layer (z-0, pointer-events-none).
 * NEVER transforms the root page wrapper, keeping all position:fixed modals/navbars safe.
 * - Theme 1 (exterior): Calm Renaissance classical arches + subtle Theta zoom breathing
 * - Theme 2 (creator): Top-center Lunar Eclipse + lush green scribble garden + Beta->Gamma wave pulse
 * - Theme 3 (realme): NO brainwave scroll; Flashlight Cursor Mask revealing hidden brick/collage/rain mood layer
 */
export default function ThemeAtmosphere() {
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();

  // Safe scroll-linked transforms applied strictly to background visual layers
  const thetaScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const creatorWaveY = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    [0, -14, 10, -22, 16]
  );

  // Track deep-scroll Gamma zone for Theme 2 (bottom 40% of page)
  const [isGammaZone, setIsGammaZone] = useState(false);

  useEffect(() => {
    if (theme !== "creator") {
      setIsGammaZone(false);
      return;
    }
    const unsub = scrollYProgress.on("change", (latest) => {
      setIsGammaZone(latest > 0.58);
    });
    return () => unsub();
  }, [theme, scrollYProgress]);

  // Theme 3: Flashlight cursor mask position (smoothly tracks mouse)
  const flashlightRef = useRef<HTMLDivElement>(null);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(
    null
  );

  useEffect(() => {
    if (theme !== "realme") return;

    const handleMove = (e: MouseEvent) => {
      if (flashlightRef.current) {
        flashlightRef.current.style.setProperty("--mx", `${e.clientX}px`);
        flashlightRef.current.style.setProperty("--my", `${e.clientY}px`);
      }
    };

    const handleClick = (e: MouseEvent) => {
      setRipple({ x: e.clientX, y: e.clientY, id: Date.now() });
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("click", handleClick);
    };
  }, [theme]);

  if (theme === "exterior") {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        <motion.div
          style={{ scale: thetaScale }}
          className="w-full h-full relative"
        >
          {/* Classical Renaissance Arch Framing */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[min(92vw,1120px)] h-[85vh] rounded-t-full border border-[#b89146]/15" />
          <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[min(86vw,1040px)] h-[80vh] rounded-t-full border border-[#8b7b9e]/10" />
          {/* Soft pastel fresco corner blooms */}
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#e6d5b8]/30 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-[#c4b5d6]/20 blur-3xl" />
        </motion.div>
      </div>
    );
  }

  if (theme === "creator") {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      >
        {/* Top-Center Lunar Eclipse Backdrop */}
        <motion.div
          animate={{
            scale: isGammaZone ? [1, 1.07, 0.98, 1.05, 1] : [1, 1.03, 1],
          }}
          transition={{
            duration: isGammaZone ? 0.55 : 1.0,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
        >
          {/* Outer emerald eclipse corona */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-[#32e875]/35 via-[#15803d]/20 to-transparent blur-2xl" />
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#040a06] border-2 border-[#32e875]/65 shadow-[0_0_55px_rgba(50,232,117,0.48),inset_0_0_24px_rgba(201,242,107,0.22)]">
            {/* Crescent eclipse sliver */}
            <div className="absolute -inset-1 rounded-full border border-dashed border-[#c9f26b]/45 animate-[spin_22s_linear_infinite]" />
          </div>
        </motion.div>

        {/* Beta -> Gamma Brainwave Oscillating Scribble Garden Layer */}
        <motion.div
          style={{ y: creatorWaveY }}
          animate={{
            y: isGammaZone ? [0, -7, 6, -4, 0] : [0, -5, 4, 0],
            opacity: isGammaZone ? [0.55, 0.85, 0.55] : [0.38, 0.58, 0.38],
          }}
          transition={{
            duration: isGammaZone ? 0.45 : 1.0,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0"
        >
          {/* Raw scribble SVG accents + fragmented puzzle corners */}
          <svg
            className="w-full h-full opacity-35"
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M-20 220 Q 180 140, 320 240 T 680 190 T 1060 260 T 1460 180"
              stroke="#32e875"
              strokeWidth="1.5"
              strokeDasharray="6 10"
            />
            <path
              d="M-20 680 Q 240 610, 440 720 T 880 650 T 1240 740 T 1460 660"
              stroke="#c9f26b"
              strokeWidth="1.2"
              strokeDasharray="4 12"
            />
            {/* Botanical vine / ghost-mist rings */}
            <circle
              cx="140"
              cy="460"
              r="72"
              stroke="#32e875"
              strokeWidth="1"
              strokeDasharray="3 9"
            />
            <circle
              cx="1310"
              cy="420"
              r="95"
              stroke="#22c55e"
              strokeWidth="1"
              strokeDasharray="8 8"
            />
          </svg>
        </motion.div>

        {/* Brainwave telemetry badge (bottom-center subtle HUD) */}
        <div className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 items-center gap-2 px-3 py-1 rounded-full bg-[#061009]/80 border border-[#32e875]/30 font-mono text-[10px] tracking-widest text-[#32e875]/80">
          <span
            className={`w-1.5 h-1.5 rounded-full bg-[#32e875] ${
              isGammaZone ? "animate-ping" : "animate-pulse"
            }`}
          />
          <span>
            {isGammaZone
              ? "GAMMA WAVE // HYPER-SYNTHESIS"
              : "BETA WAVE // 1000ms ANALYSIS"}
          </span>
        </div>
      </div>
    );
  }

  // Theme 3: The Real Me — Flashlight Cursor Mask + Gritty Brick/Collage/Rain Layer
  return (
    <div
      ref={flashlightRef}
      aria-hidden="true"
      style={
        {
          "--mx": "50vw",
          "--my": "38vh",
        } as React.CSSProperties
      }
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
    >
      {/* Hidden gritty collage / brick / neon rain texture revealed strictly inside the flashlight cone */}
      <div
        className="absolute inset-0 realme-flicker"
        style={{
          backgroundImage: `
            radial-gradient(circle 340px at var(--mx) var(--my), rgba(255, 46, 147, 0.22), rgba(56, 189, 248, 0.14) 45%, transparent 74%),
            repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.045) 0px, rgba(255, 255, 255, 0.045) 1px, transparent 1px, transparent 28px),
            repeating-linear-gradient(90deg, rgba(255, 46, 147, 0.045) 0px, rgba(255, 46, 147, 0.045) 1px, transparent 1px, transparent 56px),
            repeating-linear-gradient(-75deg, rgba(56, 189, 248, 0.09) 0px, rgba(56, 189, 248, 0.09) 1px, transparent 1px, transparent 22px)
          `,
          WebkitMaskImage:
            "radial-gradient(circle 330px at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 48%, rgba(0,0,0,0.06) 80%)",
          maskImage:
            "radial-gradient(circle 330px at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0.65) 48%, rgba(0,0,0,0.06) 80%)",
        }}
      />

      {/* Crisp spotlight ring glow */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(circle 280px at var(--mx) var(--my), rgba(255, 46, 147, 0.12), rgba(56, 189, 248, 0.06) 45%, transparent 72%)",
        }}
      />

      {/* Subtle puddle water-ripple on click */}
      {ripple && (
        <motion.div
          key={ripple.id}
          initial={{ scale: 0.2, opacity: 0.65 }}
          animate={{ scale: 2.6, opacity: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          style={{
            left: ripple.x - 45,
            top: ripple.y - 45,
          }}
          className="fixed w-[90px] h-[90px] rounded-full border border-[#38bdf8]/70 shadow-[0_0_24px_rgba(255,46,147,0.45)]"
        />
      )}
    </div>
  );
}
