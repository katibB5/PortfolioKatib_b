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

  // Theme 3: Flashlight cursor mask position + [F] key toggle (default ON)
  const flashlightBgRef = useRef<HTMLDivElement>(null);
  const flashlightVeilRef = useRef<HTMLDivElement>(null);
  const [flashlightOn, setFlashlightOn] = useState(true);
  const [ripple, setRipple] = useState<{ x: number; y: number; id: number } | null>(
    null
  );

  useEffect(() => {
    if (theme !== "realme") return;

    const updatePoint = (x: number, y: number) => {
      if (flashlightBgRef.current) {
        flashlightBgRef.current.style.setProperty("--mx", `${x}px`);
        flashlightBgRef.current.style.setProperty("--my", `${y}px`);
      }
      if (flashlightVeilRef.current) {
        flashlightVeilRef.current.style.setProperty("--mx", `${x}px`);
        flashlightVeilRef.current.style.setProperty("--my", `${y}px`);
      }
    };

    const handleMove = (e: MouseEvent) => {
      updatePoint(e.clientX, e.clientY);
    };

    const handleTouch = (e: TouchEvent) => {
      const pt = e.touches[0];
      if (pt) updatePoint(pt.clientX, pt.clientY);
    };

    const handleClick = (e: MouseEvent) => {
      setRipple({ x: e.clientX, y: e.clientY, id: Date.now() });
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key.toLowerCase() === "f") {
        setFlashlightOn((prev) => !prev);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    window.addEventListener("click", handleClick, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("touchmove", handleTouch);
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("click", handleClick);
      window.removeEventListener("keydown", handleKeyDown);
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

  // Theme 3: The Real Me — Dark Purple Theme + Softly Diffused Warm White-Yellow Flashlight ([F] Toggle)
  return (
    <>
      {/* Softly diffused background texture revealed when flashlight is ON */}
      <div
        ref={flashlightBgRef}
        aria-hidden="true"
        style={
          {
            "--mx": "50vw",
            "--my": "45vh",
          } as React.CSSProperties
        }
        className={`fixed inset-0 pointer-events-none z-0 overflow-hidden transition-opacity duration-300 ${
          flashlightOn ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 realme-flicker"
          style={{
            backgroundImage: `
              radial-gradient(circle 540px at var(--mx) var(--my), rgba(255, 248, 218, 0.2), rgba(255, 232, 158, 0.09) 34%, rgba(176, 38, 255, 0.04) 62%, transparent 100%),
              repeating-linear-gradient(0deg, rgba(255, 243, 196, 0.04) 0px, rgba(255, 243, 196, 0.04) 1px, transparent 1px, transparent 28px),
              repeating-linear-gradient(90deg, rgba(176, 38, 255, 0.04) 0px, rgba(176, 38, 255, 0.04) 1px, transparent 1px, transparent 56px),
              repeating-linear-gradient(-75deg, rgba(255, 238, 173, 0.07) 0px, rgba(255, 238, 173, 0.07) 1px, transparent 1px, transparent 22px)
            `,
            WebkitMaskImage:
              "radial-gradient(circle 520px at var(--mx) var(--my), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.18) 65%, rgba(0,0,0,0) 100%)",
            maskImage:
              "radial-gradient(circle 520px at var(--mx) var(--my), rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.18) 65%, rgba(0,0,0,0) 100%)",
          }}
        />
      </div>

      {/* FOREGROUND DARKNESS VEIL — Ultra-smooth feathered light diffusion (NO hard circle edge) */}
      <div
        ref={flashlightVeilRef}
        aria-hidden="true"
        style={
          {
            "--mx": "50vw",
            "--my": "45vh",
            background: flashlightOn
              ? "radial-gradient(circle 540px at var(--mx) var(--my), rgba(255, 249, 224, 0.11) 0%, rgba(255, 238, 180, 0.05) 14%, rgba(16, 10, 26, 0.14) 30%, rgba(8, 4, 18, 0.48) 52%, rgba(5, 2, 12, 0.74) 74%, rgba(4, 2, 10, 0.86) 100%)"
              : "rgba(4, 2, 10, 0.88)",
          } as React.CSSProperties
        }
        className="fixed inset-0 pointer-events-none z-30 transition-[background] duration-300"
      >
        {/* Warm white-yellow puddle ripple on click (when flashlight is on) */}
        {flashlightOn && ripple && (
          <motion.div
            key={ripple.id}
            initial={{ scale: 0.2, opacity: 0.55 }}
            animate={{ scale: 2.6, opacity: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            style={{
              left: ripple.x - 45,
              top: ripple.y - 45,
            }}
            className="fixed w-[90px] h-[90px] rounded-full border border-[#fff3c4]/55 blur-[1px]"
          />
        )}
      </div>

      {/* Subtle [F] Flashlight Toggle Hint Pill (elevated above bottom corner buttons on mobile) */}
      <button
        type="button"
        onClick={() => setFlashlightOn((prev) => !prev)}
        className="fixed bottom-20 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 theme-glass px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-mono text-[10px] tracking-widest uppercase text-[var(--text-secondary)] hover:text-[#fff3c4] flex items-center gap-2 transition-all whitespace-nowrap"
      >
        <span
          className={`w-2 h-2 rounded-full transition-all ${
            flashlightOn
              ? "bg-[#fff3c4] shadow-[0_0_10px_#ffeaa8]"
              : "bg-slate-600"
          }`}
        />
        <span>[F] FLASHLIGHT {flashlightOn ? "ON" : "OFF"}</span>
      </button>
    </>
  );
}
