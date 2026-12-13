"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "@/context/LanguageContext";

// Deterministic falling black rain streaks for Theme 3 (zero hydration mismatch)
const BLACK_RAIN_DROPS = Array.from({ length: 34 }, (_, i) => ({
  left: `${(i * 2.95 + (i % 3) * 1.1) % 100}%`,
  height: `${48 + (i % 5) * 18}px`,
  width: i % 4 === 0 ? "2.5px" : "1.8px",
  duration: `${0.75 + (i % 7) * 0.14}s`,
  delay: `${-((i * 0.23) % 1.8)}s`,
}));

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
        {/* Soft Pastel Fresco Sky & Blush Washes ("Pure yet Distant") */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(ellipse 68% 48% at 18% 12%, rgba(204, 223, 242, 0.34), transparent 65%),
              radial-gradient(ellipse 62% 46% at 84% 18%, rgba(240, 217, 224, 0.28), transparent 64%),
              radial-gradient(ellipse 70% 52% at 50% 92%, rgba(214, 192, 152, 0.24), transparent 68%)
            `,
          }}
        />

        {/* Cathedral Window Light Shafts (gentle diagonal golden rays) */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: `
              linear-gradient(122deg, transparent 14%, rgba(255, 250, 236, 0.55) 26%, transparent 38%),
              linear-gradient(122deg, transparent 54%, rgba(242, 224, 184, 0.32) 63%, transparent 74%)
            `,
          }}
        />

        {/* Theta Breathing Classical Architectural Geometry (Dome, Pediment, Golden Ratio Sightlines) */}
        <motion.div
          style={{ scale: thetaScale }}
          className="w-full h-full relative"
        >
          <svg
            className="w-full h-full"
            viewBox="0 0 1440 900"
            fill="none"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* Central Pantheonic Dome & Double Neoclassical Archway */}
            <path
              d="M 210 900 L 210 430 A 510 510 0 0 1 1230 430 L 1230 900"
              stroke="#b89146"
              strokeWidth="1"
              strokeOpacity="0.22"
            />
            <path
              d="M 248 900 L 248 442 A 472 472 0 0 1 1192 442 L 1192 900"
              stroke="#8b7b9e"
              strokeWidth="0.9"
              strokeOpacity="0.18"
              strokeDasharray="6 6"
            />
            {/* Classical Temple Pediment Triangle at Top */}
            <path
              d="M 290 145 L 720 42 L 1150 145 Z"
              stroke="#b89146"
              strokeWidth="1"
              strokeOpacity="0.24"
            />
            <line
              x1="260"
              y1="156"
              x2="1180"
              y2="156"
              stroke="#b89146"
              strokeWidth="0.9"
              strokeOpacity="0.2"
            />

            {/* Golden Ratio Sacred Geometry Circles & Axis Sightlines */}
            <circle
              cx="720"
              cy="450"
              r="310"
              stroke="#b89146"
              strokeWidth="0.8"
              strokeOpacity="0.16"
            />
            <circle
              cx="720"
              cy="450"
              r="192"
              stroke="#9eb5cc"
              strokeWidth="0.8"
              strokeOpacity="0.22"
              strokeDasharray="4 6"
            />
            {/* Vertical & Horizontal Symmetry Sightlines */}
            <line
              x1="720"
              y1="24"
              x2="720"
              y2="876"
              stroke="#b89146"
              strokeWidth="0.7"
              strokeOpacity="0.12"
            />
            <line
              x1="90"
              y1="450"
              x2="1350"
              y2="450"
              stroke="#b89146"
              strokeWidth="0.7"
              strokeOpacity="0.1"
            />

            {/* Left Fluted Neoclassical Pilaster Column */}
            <g stroke="#b89146" strokeOpacity="0.2" strokeWidth="0.9">
              <rect x="44" y="88" width="52" height="14" />
              <line x1="52" y1="102" x2="52" y2="810" />
              <line x1="63" y1="102" x2="63" y2="810" strokeOpacity="0.13" />
              <line x1="77" y1="102" x2="77" y2="810" strokeOpacity="0.13" />
              <line x1="88" y1="102" x2="88" y2="810" />
              <rect x="42" y="810" width="56" height="14" />
            </g>

            {/* Right Fluted Neoclassical Pilaster Column */}
            <g stroke="#b89146" strokeOpacity="0.2" strokeWidth="0.9">
              <rect x="1344" y="88" width="52" height="14" />
              <line x1="1352" y1="102" x2="1352" y2="810" />
              <line x1="1363" y1="102" x2="1363" y2="810" strokeOpacity="0.13" />
              <line x1="1377" y1="102" x2="1377" y2="810" strokeOpacity="0.13" />
              <line x1="1388" y1="102" x2="1388" y2="810" />
              <rect x="1342" y="810" width="56" height="14" />
            </g>
          </svg>
        </motion.div>

        {/* Subtle Classical Margin Engravings (Desktop) */}
        <div className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 flex-col items-center gap-4 font-display text-[10px] tracking-[0.32em] text-[#9b7d45]/55 uppercase">
          <span className="[writing-mode:vertical-rl] rotate-180">
            I · FORMA &amp; SYMMETRIA
          </span>
          <span className="w-px h-10 bg-[#b89146]/30" />
          <span className="font-mono text-[9px]">φ 1.618</span>
        </div>

        <div className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 flex-col items-center gap-4 font-display text-[10px] tracking-[0.32em] text-[#9b7d45]/55 uppercase">
          <span className="font-mono text-[9px]">MMXXVI</span>
          <span className="w-px h-10 bg-[#b89146]/30" />
          <span className="[writing-mode:vertical-rl]">
            THE EXTERIOR · GALLERY
          </span>
        </div>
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

  // Theme 3: The Real Me — Dark Purple Theme + Punk Graffiti Wall + Falling Black Rain + Soft Flashlight ([F] Toggle)
  return (
    <>
      {/* Graffiti Wall Decorations (blend cleanly on dark walls & pop when flashlight sweeps across) */}
      <div
        ref={flashlightBgRef}
        aria-hidden="true"
        style={
          {
            "--mx": "50vw",
            "--my": "45vh",
          } as React.CSSProperties
        }
        className="fixed inset-0 pointer-events-none z-[1] overflow-hidden"
      >
        {/* Subtle always-visible ambient graffiti silhouettes */}
        <img
          src="/images/realme-graffiti-1.jpg"
          alt=""
          className="absolute -left-10 top-12 w-[360px] sm:w-[500px] opacity-25 mix-blend-screen -rotate-6 select-none"
          draggable={false}
        />
        <img
          src="/images/realme-graffiti-2.jpg"
          alt=""
          className="absolute -right-8 bottom-10 w-[340px] sm:w-[460px] opacity-20 invert mix-blend-screen rotate-6 select-none"
          draggable={false}
        />

        {/* Flashlight-intensified graffiti & grunge texture layer */}
        <div
          className={`absolute inset-0 realme-flicker transition-opacity duration-300 ${
            flashlightOn ? "opacity-100" : "opacity-0"
          }`}
          style={{
            WebkitMaskImage:
              "radial-gradient(circle 520px at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 38%, rgba(0,0,0,0.15) 68%, rgba(0,0,0,0) 100%)",
            maskImage:
              "radial-gradient(circle 520px at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0.6) 38%, rgba(0,0,0,0.15) 68%, rgba(0,0,0,0) 100%)",
          }}
        >
          <img
            src="/images/realme-graffiti-1.jpg"
            alt=""
            className="absolute -left-10 top-12 w-[360px] sm:w-[500px] opacity-70 mix-blend-screen -rotate-6 select-none"
            draggable={false}
          />
          <img
            src="/images/realme-graffiti-2.jpg"
            alt=""
            className="absolute -right-8 bottom-10 w-[340px] sm:w-[460px] opacity-65 invert mix-blend-screen rotate-6 select-none"
            draggable={false}
          />
          <img
            src="/images/realme-graffiti-1.jpg"
            alt=""
            className="hidden md:block absolute right-12 top-24 w-[320px] opacity-45 mix-blend-screen rotate-12 select-none"
            draggable={false}
          />
          <img
            src="/images/realme-graffiti-2.jpg"
            alt=""
            className="hidden md:block absolute left-14 bottom-24 w-[300px] opacity-40 invert mix-blend-screen -rotate-12 select-none"
            draggable={false}
          />
        </div>
      </div>

      {/* FALLING BLACK INK RAIN LAYER (z-25: falls visibly across cards & illuminated flashlight cone) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none z-[25] overflow-hidden"
      >
        {BLACK_RAIN_DROPS.map((drop, idx) => (
          <span
            key={idx}
            className="black-rain-drop"
            style={{
              left: drop.left,
              height: drop.height,
              width: drop.width,
              animationDuration: drop.duration,
              animationDelay: drop.delay,
            }}
          />
        ))}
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

      {/* Subtle [F] Flashlight Toggle Hint Pill (bottom-center on desktop, elevated on mobile) */}
      <button
        type="button"
        onClick={() => setFlashlightOn((prev) => !prev)}
        className="fixed bottom-24 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 theme-glass px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)] hover:border-[var(--border-strong)] font-mono text-[10px] tracking-widest uppercase text-[var(--text-secondary)] hover:text-[#fff3c4] flex items-center gap-2 transition-all whitespace-nowrap"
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
