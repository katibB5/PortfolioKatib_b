"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  MotionValue,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ChevronDown, ChevronUp, Lock, Mouse } from "lucide-react";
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

const CHAMBER_LOCK_MS = 1300; // 1.3-second firm hold at each layout before mouse wheel can advance

function ChamberLayer({
  chamber,
  index,
  depthPos,
  activeIndex,
  scrollRef,
}: {
  chamber: DepthChamber;
  index: number;
  depthPos: MotionValue<number>;
  activeIndex: number;
  scrollRef: (el: HTMLDivElement | null) => void;
}) {
  // Smooth Z-depth keyframes:
  // Far ahead -> Waiting deeper inside -> Active focus -> Zooming past camera
  const inputRange = [
    index - 1.4,
    index - 0.85,
    index,
    index + 0.65,
    index + 1.0,
  ];

  const scale = useTransform(
    depthPos,
    inputRange,
    [0.36, 0.58, 1, 1.56, 1.92]
  );

  const opacity = useTransform(
    depthPos,
    inputRange,
    [0, 0.24, 1, 0.14, 0]
  );

  const y = useTransform(depthPos, inputRange, [28, 14, 0, -14, -24]);

  const filter = useTransform(depthPos, inputRange, [
    "blur(9px)",
    "blur(4.5px)",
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
      {/* Dedicated scrollable chamber viewport:
          Uses min-h-full + my-auto so short sections stay vertically centered
          while tall sections (like Projects + Category Cards) scroll cleanly from top to bottom! */}
      <div
        ref={scrollRef}
        className="exterior-chamber-scroll w-full h-[calc(100vh-5rem)] mt-16 mb-4 overflow-y-auto px-2 sm:px-6"
      >
        <div className="min-h-full flex flex-col justify-center py-4">
          {chamber.node}
        </div>
      </div>
    </motion.div>
  );
}

function CorridorArchFrame({
  offset,
  depthPos,
}: {
  offset: number;
  depthPos: MotionValue<number>;
}) {
  const scale = useTransform(depthPos, (pos) => {
    const cycle = (((pos + offset) % 1) + 1) % 1;
    return 0.42 + cycle * 1.48;
  });

  const opacity = useTransform(depthPos, (pos) => {
    const cycle = (((pos + offset) % 1) + 1) % 1;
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
  const { theme, lang, hasEntered } = useTheme();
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

  return (
    <ExteriorDepthCorridor
      chambers={chambers}
      lang={lang}
      hasEntered={hasEntered}
    />
  );
}

function ExteriorDepthCorridor({
  chambers,
  lang,
  hasEntered,
}: {
  chambers: DepthChamber[];
  lang: string;
  hasEntered: boolean;
}) {
  const count = chambers.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const depthPos = useMotionValue(0);

  // Per-chamber scroll container refs (so tall chambers like Projects scroll internally first)
  const scrollRefs = useRef<(HTMLDivElement | null)[]>([]);

  // 3-second firm lock state after arriving at each chamber
  const lockedUntilRef = useRef<number>(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockKey, setLockKey] = useState(0);
  const lockTimerRef = useRef<number | null>(null);
  const edgeAccumRef = useRef<number>(0);
  const lastWheelTimeRef = useRef<number>(0);
  const [canScrollDownInside, setCanScrollDownInside] = useState(false);

  const startLockHold = useCallback(() => {
    lockedUntilRef.current = Date.now() + CHAMBER_LOCK_MS;
    setIsLocked(true);
    setLockKey((k) => k + 1);
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      setIsLocked(false);
    }, CHAMBER_LOCK_MS);
  }, []);

  // Lock briefly when entering Theme 1 for the first time
  useEffect(() => {
    if (hasEntered) {
      startLockHold();
    }
    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, [hasEntered, startLockHold]);

  const goToChamber = useCallback(
    (targetIdx: number, applyLock = true) => {
      const clamped = Math.max(0, Math.min(count - 1, targetIdx));
      if (clamped === activeIndexRef.current) return;

      activeIndexRef.current = clamped;
      setActiveIndex(clamped);
      edgeAccumRef.current = 0;

      // Reset the destination chamber's internal scroll back to top
      const destScroll = scrollRefs.current[clamped];
      if (destScroll) {
        destScroll.scrollTop = 0;
      }

      if (applyLock) {
        startLockHold();
      }

      animate(depthPos, clamped, {
        type: "spring",
        stiffness: 78,
        damping: 22,
        mass: 0.75,
      });
    },
    [count, depthPos, startLockHold]
  );

  // Sync Navbar active link + top progress bar
  useEffect(() => {
    const current = chambers[activeIndex];
    if (!current) return;
    window.dispatchEvent(
      new CustomEvent("exterior-chamber-change", {
        detail: {
          id: current.id,
          progress: count > 1 ? activeIndex / (count - 1) : 0,
        },
      })
    );
  }, [activeIndex, chambers, count]);

  // Check if current chamber has more scrollable content below
  useEffect(() => {
    const el = scrollRefs.current[activeIndex];
    if (!el) {
      setCanScrollDownInside(false);
      return;
    }
    const updateScrollability = () => {
      const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
      setCanScrollDownInside(remaining > 18);
    };
    updateScrollability();
    el.addEventListener("scroll", updateScrollability, { passive: true });
    const ro = new ResizeObserver(updateScrollability);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateScrollability);
      ro.disconnect();
    };
  }, [activeIndex]);

  // Listen to Navbar / external jump events (instant jump, no wait)
  useEffect(() => {
    const handleJump = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const idx = chambers.findIndex((c) => c.id === custom.detail);
      if (idx !== -1) {
        goToChamber(idx, true);
      }
    };
    window.addEventListener("exterior-jump-to", handleJump);
    return () => window.removeEventListener("exterior-jump-to", handleJump);
  }, [chambers, goToChamber]);

  // Wheel & Keyboard handler:
  // 1. Lets inner chamber content (e.g. Projects category list) scroll naturally first.
  // 2. When at top/bottom edge, respects the 3-second firm lock before zooming to next/prev layout.
  useEffect(() => {
    if (!hasEntered) return;

    const isDialogOpen = () =>
      Boolean(document.querySelector('[role="dialog"]'));

    const handleWheel = (e: WheelEvent) => {
      if (isDialogOpen()) return;
      if (Math.abs(e.deltaY) < 4) return;

      const currentIdx = activeIndexRef.current;
      const scrollEl = scrollRefs.current[currentIdx];
      const scrollingDown = e.deltaY > 0;

      // Check if the active chamber can still scroll internally in this direction
      if (scrollEl) {
        const hasOverflow = scrollEl.scrollHeight > scrollEl.clientHeight + 8;
        if (hasOverflow) {
          const atTop = scrollEl.scrollTop <= 4;
          const atBottom =
            scrollEl.scrollTop + scrollEl.clientHeight >=
            scrollEl.scrollHeight - 4;

          if (scrollingDown && !atBottom) {
            edgeAccumRef.current = 0;
            return; // Let native inner scroll work smoothly!
          }
          if (!scrollingDown && !atTop) {
            edgeAccumRef.current = 0;
            return; // Let native inner scroll work smoothly!
          }
        }
      }

      // We are at the edge of this chamber — prevent page bounce and handle chamber transition
      e.preventDefault();

      // Respect the 3-second chamber lock hold
      if (Date.now() < lockedUntilRef.current) {
        return;
      }

      const now = Date.now();
      if (now - lastWheelTimeRef.current > 350) {
        edgeAccumRef.current = 0;
      }
      lastWheelTimeRef.current = now;
      edgeAccumRef.current += e.deltaY;

      // Require deliberate scroll push at the edge before stepping to next/prev chamber
      if (edgeAccumRef.current > 75 && currentIdx < count - 1) {
        goToChamber(currentIdx + 1, true);
      } else if (edgeAccumRef.current < -75 && currentIdx > 0) {
        goToChamber(currentIdx - 1, true);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isDialogOpen()) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "PageDown") {
        e.preventDefault();
        goToChamber(activeIndexRef.current + 1, true);
      } else if (e.key === "PageUp") {
        e.preventDefault();
        goToChamber(activeIndexRef.current - 1, true);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasEntered, count, goToChamber]);

  const currentChamber = chambers[activeIndex];

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Classical Perspective Archways Gliding Past as You Walk Deeper */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
      >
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

        <CorridorArchFrame offset={0} depthPos={depthPos} />
        <CorridorArchFrame offset={0.33} depthPos={depthPos} />
        <CorridorArchFrame offset={0.66} depthPos={depthPos} />
      </div>

      {/* Stacked Z-Depth Chambers */}
      {chambers.map((chamber, index) => (
        <ChamberLayer
          key={chamber.id}
          chamber={chamber}
          index={index}
          depthPos={depthPos}
          activeIndex={activeIndex}
          scrollRef={(el) => {
            scrollRefs.current[index] = el;
          }}
        />
      ))}

      {/* Unified Left Neoclassical Depth Rail + Chamber Status & Controls */}
      <aside
        aria-label="Gallery Depth Navigation"
        className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-start gap-2.5"
      >
        {/* Roman Numeral Chambers I - VII */}
        {chambers.map((c, idx) => {
          const isActive = idx === activeIndex;
          const isVisited = idx < activeIndex;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => goToChamber(idx, true)}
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
                className={`hidden xl:inline text-[10px] font-mono uppercase tracking-wider transition-all duration-300 ${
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

        {/* Subtle Divider */}
        <div className="w-16 h-px bg-[var(--border-strong)]/60 my-1" />

        {/* Status Pill + Prev/Next Buttons grouped cleanly on the left */}
        <div className="flex flex-col items-start gap-2">
          <div className="relative overflow-hidden px-3 py-1.5 rounded-full theme-glass border border-[var(--border-strong)] font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--text-secondary)] flex items-center gap-1.5">
            {/* Smooth 1.3s gold lock progress fill */}
            {isLocked && (
              <motion.span
                key={lockKey}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: CHAMBER_LOCK_MS / 1000, ease: "linear" }}
                className="absolute inset-0 origin-left bg-[var(--accent-1)]/15 pointer-events-none"
              />
            )}

            <span className="relative z-10 font-display font-bold text-[var(--accent-1)]">
              {currentChamber?.numeral}/VII
            </span>
            <span className="relative z-10 opacity-40">·</span>
            <span className="relative z-10 flex items-center gap-1">
              {canScrollDownInside ? (
                <>
                  <Mouse className="w-3 h-3 text-[var(--accent-1)]" />
                  <span>{lang === "th" ? "เลื่อนเมาส์" : "Scroll"}</span>
                </>
              ) : isLocked ? (
                <>
                  <Lock className="w-2.5 h-2.5 text-[var(--accent-1)]" />
                  <span>
                    {lang === "th"
                      ? currentChamber?.labelTh
                      : currentChamber?.labelEn}
                  </span>
                </>
              ) : activeIndex < count - 1 ? (
                <>
                  <Mouse className="w-3 h-3 text-[var(--accent-1)]" />
                  <span>{lang === "th" ? "เลื่อนเมาส์" : "Scroll"}</span>
                </>
              ) : (
                <span>{lang === "th" ? "สิ้นสุด" : "End"}</span>
              )}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goToChamber(activeIndex - 1, true)}
              disabled={activeIndex === 0}
              aria-label="Previous chamber"
              className="w-7 h-7 rounded-full theme-glass border border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-1)] disabled:opacity-30 transition-all"
            >
              <ChevronUp className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => goToChamber(activeIndex + 1, true)}
              disabled={activeIndex === count - 1}
              aria-label="Next chamber"
              className="w-7 h-7 rounded-full theme-glass border border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-1)] disabled:opacity-30 transition-all"
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
