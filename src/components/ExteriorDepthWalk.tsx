"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  MotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useTheme } from "@/context/LanguageContext";

export interface DepthChamber {
  id: string;
  numeral: string;
  labelEn: string;
  labelTh: string;
  node: React.ReactNode;
}

interface ExteriorDepthWalkProps {
  chambers: DepthChamber[];
}

function ChamberLayer({
  chamber,
  index,
  smoothPos,
  activeIndex,
}: {
  chamber: DepthChamber;
  index: number;
  smoothPos: MotionValue<number>;
  activeIndex: number;
}) {
  // Keyframes around this chamber's depth index:
  // Far ahead -> Approaching in distance -> Dwell in focus -> Zooming past camera
  const inputRange = [
    index - 1.35,
    index - 0.85,
    index - 0.16,
    index,
    index + 0.16,
    index + 0.65,
    index + 0.95,
  ];

  const scale = useTransform(
    smoothPos,
    inputRange,
    [0.34, 0.56, 0.985, 1, 1.018, 1.52, 1.88]
  );

  const opacity = useTransform(
    smoothPos,
    inputRange,
    [0, 0.24, 1, 1, 1, 0.14, 0]
  );

  const y = useTransform(
    smoothPos,
    inputRange,
    [28, 16, 0, 0, 0, -14, -24]
  );

  const filter = useTransform(smoothPos, inputRange, [
    "blur(9px)",
    "blur(4.5px)",
    "blur(0px)",
    "blur(0px)",
    "blur(0px)",
    "blur(5.5px)",
    "blur(9px)",
  ]);

  const isActive = activeIndex === index;
  const isPassing = activeIndex > index;
  const isNear = Math.abs(activeIndex - index) <= 2;

  return (
    <motion.div
      style={{
        scale,
        opacity,
        y,
        filter,
        zIndex: isActive ? 25 : isPassing ? 35 : 10 + (10 - index),
        visibility: isNear ? "visible" : "hidden",
      }}
      aria-hidden={!isActive}
      className={`exterior-chamber absolute inset-0 flex items-center justify-center origin-center will-change-transform ${
        isActive ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <div className="w-full max-h-[calc(100vh-5.25rem)] overflow-y-auto no-scrollbar pt-16 pb-10 flex flex-col justify-center">
        {chamber.node}
      </div>
    </motion.div>
  );
}

function CorridorArchFrame({
  offset,
  smoothPos,
}: {
  offset: number;
  smoothPos: MotionValue<number>;
}) {
  // Continuously cycles from deep distance (0) to zooming past viewer (1)
  const scale = useTransform(smoothPos, (pos) => {
    const cycle = (((pos + offset) % 1) + 1) % 1;
    return 0.42 + cycle * 1.48;
  });

  const opacity = useTransform(smoothPos, (pos) => {
    const cycle = (((pos + offset) % 1) + 1) % 1;
    // Fade in gently from distance, peak mid-corridor, dissolve as it passes
    if (cycle < 0.25) return (cycle / 0.25) * 0.34;
    if (cycle < 0.72) return 0.34;
    return ((1 - cycle) / 0.28) * 0.34;
  });

  return (
    <motion.div
      style={{ scale, opacity }}
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
    >
      <div
        className="w-[78vw] max-w-[1080px] h-[82vh] rounded-t-[48%] border border-[var(--accent-1)]/45"
        style={{
          boxShadow:
            "inset 0 0 0 8px rgba(176, 141, 87, 0.06), 0 0 40px rgba(176, 141, 87, 0.08)",
        }}
      />
    </motion.div>
  );
}

export default function ExteriorDepthWalk({
  chambers,
}: ExteriorDepthWalkProps) {
  const { theme, lang } = useTheme();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const enabled = theme === "exterior" && isDesktop;

  if (!enabled) {
    return (
      <>
        {chambers.map((c) => (
          <React.Fragment key={c.id}>{c.node}</React.Fragment>
        ))}
      </>
    );
  }

  return <ExteriorDepthCorridor chambers={chambers} lang={lang} />;
}

function ExteriorDepthCorridor({
  chambers,
  lang,
}: {
  chambers: DepthChamber[];
  lang: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = chambers.length;

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const rawPos = useTransform(scrollYProgress, [0, 1], [0, count - 1]);
  // Gentle Theta-wave spring for serene, luxurious inward walking
  const smoothPos = useSpring(rawPos, {
    stiffness: 95,
    damping: 24,
    mass: 0.6,
  });

  useEffect(() => {
    const updateActive = (pos: number) => {
      const idx = Math.max(0, Math.min(count - 1, Math.round(pos)));
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    };
    updateActive(smoothPos.get());
    const unsub = smoothPos.on("change", updateActive);
    return () => unsub();
  }, [smoothPos, count]);

  // Notify Navbar whenever the active chamber changes
  useEffect(() => {
    const current = chambers[activeIndex];
    if (!current) return;
    window.dispatchEvent(
      new CustomEvent("exterior-chamber-change", { detail: current.id })
    );
  }, [activeIndex, chambers]);

  // Helper to smoothly walk to any chamber by index or section id
  const jumpToIndex = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(count - 1, idx));
    const trackTop = el.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = trackTop + (clamped / (count - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  useEffect(() => {
    const handleJump = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const id = custom.detail;
      const idx = chambers.findIndex((c) => c.id === id);
      if (idx !== -1) {
        jumpToIndex(idx);
      }
    };
    window.addEventListener("exterior-jump-to", handleJump);
    return () => window.removeEventListener("exterior-jump-to", handleJump);
  }, [chambers]);

  return (
    <div
      ref={trackRef}
      className="relative w-full"
      style={{ height: `${count * 112}vh` }}
    >
      {/* Sticky Full-Viewport Gallery Corridor */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle Classical Perspective Archways Gliding Past as You Walk Deeper */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
        >
          {/* Perspective vanishing guide lines toward center */}
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full opacity-[0.14]"
          >
            <line
              x1="0"
              y1="0"
              x2="720"
              y2="450"
              stroke="#B08D57"
              strokeWidth="0.9"
            />
            <line
              x1="1440"
              y1="0"
              x2="720"
              y2="450"
              stroke="#B08D57"
              strokeWidth="0.9"
            />
            <line
              x1="0"
              y1="900"
              x2="720"
              y2="450"
              stroke="#B08D57"
              strokeWidth="0.9"
            />
            <line
              x1="1440"
              y1="900"
              x2="720"
              y2="450"
              stroke="#B08D57"
              strokeWidth="0.9"
            />
          </svg>

          <CorridorArchFrame offset={0} smoothPos={smoothPos} />
          <CorridorArchFrame offset={0.33} smoothPos={smoothPos} />
          <CorridorArchFrame offset={0.66} smoothPos={smoothPos} />
        </div>

        {/* Stacked Z-Depth Chambers */}
        {chambers.map((chamber, index) => (
          <ChamberLayer
            key={chamber.id}
            chamber={chamber}
            index={index}
            smoothPos={smoothPos}
            activeIndex={activeIndex}
          />
        ))}

        {/* Left Neoclassical Roman Numeral Depth Rail */}
        <aside
          aria-label="Gallery Depth Navigation"
          className="hidden xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col items-start gap-2.5"
        >
          {chambers.map((c, idx) => {
            const isActive = idx === activeIndex;
            const isVisited = idx < activeIndex;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => jumpToIndex(idx)}
                className="group flex items-center gap-2.5 text-left transition-all"
              >
                <span
                  className={`w-2 h-2 rounded-full border transition-all duration-300 ${
                    isActive
                      ? "bg-[var(--accent-1)] border-[var(--accent-1)] scale-125 shadow-[0_0_10px_rgba(176,141,87,0.65)]"
                      : isVisited
                        ? "bg-[var(--accent-1)]/40 border-[var(--accent-1)]/60"
                        : "bg-transparent border-[var(--border-strong)] group-hover:border-[var(--accent-1)]"
                  }`}
                />
                <span
                  className={`font-display text-[11px] tracking-[0.18em] transition-colors ${
                    isActive
                      ? "text-[var(--accent-1)] font-bold"
                      : "text-[var(--text-muted)] group-hover:text-[var(--text-primary)]"
                  }`}
                >
                  {c.numeral}
                </span>
                <span
                  className={`text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
                    isActive
                      ? "opacity-100 translate-x-0 text-[var(--text-secondary)]"
                      : "opacity-0 -translate-x-1 group-hover:opacity-75 group-hover:translate-x-0 text-[var(--text-muted)]"
                  }`}
                >
                  {lang === "th" ? c.labelTh : c.labelEn}
                </span>
              </button>
            );
          })}
        </aside>

        {/* Gentle First-Chamber Walk-In Hint */}
        <div
          className={`pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-30 transition-opacity duration-500 ${
            activeIndex === 0 ? "opacity-75" : "opacity-0"
          }`}
        >
          <div className="px-4 py-1.5 rounded-full theme-glass border border-[var(--border-strong)] font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-secondary)] flex items-center gap-2">
            <span>
              {lang === "th"
                ? "เลื่อนเมาส์เพื่อเดินลึกเข้าไป"
                : "Scroll to walk deeper"}
            </span>
            <span className="animate-bounce text-[var(--accent-1)]">↓</span>
          </div>
        </div>
      </div>
    </div>
  );
}
