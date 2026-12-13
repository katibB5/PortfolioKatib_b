"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Lock, Mouse } from "lucide-react";
import { useTheme } from "@/context/LanguageContext";
import type { DepthChamber } from "@/components/ExteriorDepthWalk";

interface CreatorBrainwaveWalkProps {
  chambers: DepthChamber[];
}

const NODE_LOCK_MS = 1300; // 1.3s firm stop at each brainwave peak/trough

// Normalized (vw, vh) coordinates forming a Beta -> Gamma zigzag brainwave
// Even -> Odd = Diagonal Down-Right (↘)
// Odd -> Even = Diagonal Up-Right (↗)
// Nodes 4..6 have steeper Gamma wave amplitude!
const WAVE_COORDS: { xMult: number; yMult: number; wave: "BETA" | "GAMMA" }[] = [
  { xMult: 0.0, yMult: 0.16, wave: "BETA" },   // 0: Hero (Peak)
  { xMult: 1.12, yMult: 0.84, wave: "BETA" },  // 1: Projects (↘ Trough)
  { xMult: 2.24, yMult: 0.16, wave: "BETA" },  // 2: Achievements (↗ Peak)
  { xMult: 3.36, yMult: 0.84, wave: "BETA" },  // 3: Tools (↘ Trough)
  { xMult: 4.42, yMult: 0.04, wave: "GAMMA" }, // 4: Beyond (↗ Steeper Gamma Peak)
  { xMult: 5.48, yMult: 0.98, wave: "GAMMA" }, // 5: Resume (↘ Deep Gamma Trough)
  { xMult: 6.54, yMult: 0.04, wave: "GAMMA" }, // 6: Contact (↗ Final Gamma Peak)
];

export default function CreatorBrainwaveWalk({
  chambers,
}: CreatorBrainwaveWalkProps) {
  const { theme, hasEntered } = useTheme();
  const [viewport, setViewport] = useState<{ w: number; h: number }>({
    w: 0,
    h: 0,
  });

  useEffect(() => {
    const update = () =>
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const enabled = theme === "creator" && viewport.w >= 768 && viewport.h > 0;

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
    <CreatorBrainwaveCanvas
      chambers={chambers}
      viewport={viewport}
      hasEntered={hasEntered}
    />
  );
}

function CreatorBrainwaveCanvas({
  chambers,
  viewport,
  hasEntered,
}: {
  chambers: DepthChamber[];
  viewport: { w: number; h: number };
  hasEntered: boolean;
}) {
  const count = chambers.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const scrollRefs = useRef<(HTMLDivElement | null)[]>([]);

  const lockedUntilRef = useRef<number>(0);
  const [isLocked, setIsLocked] = useState(false);
  const [lockKey, setLockKey] = useState(0);
  const lockTimerRef = useRef<number | null>(null);
  const edgeAccumRef = useRef<number>(0);
  const lastWheelTimeRef = useRef<number>(0);
  const [canScrollDownInside, setCanScrollDownInside] = useState(false);

  // Compute exact pixel positions for every brainwave node on the 2D canvas
  const nodes = useMemo(() => {
    return chambers.map((c, idx) => {
      const coord = WAVE_COORDS[idx] ?? {
        xMult: idx * 1.1,
        yMult: idx % 2 === 0 ? 0.16 : 0.84,
        wave: idx >= 4 ? ("GAMMA" as const) : ("BETA" as const),
      };
      const x = Math.round(coord.xMult * viewport.w);
      const y = Math.round(coord.yMult * viewport.h);
      return {
        ...c,
        x,
        y,
        cx: x + viewport.w / 2,
        cy: y + viewport.h / 2,
        wave: coord.wave,
        ms: Math.round((idx / Math.max(1, count - 1)) * 1000),
      };
    });
  }, [chambers, viewport, count]);

  const canvasWidth =
    (nodes[nodes.length - 1]?.x ?? 0) + viewport.w + 200;
  const canvasHeight = Math.round(viewport.h * 2.2);

  const startLockHold = useCallback(() => {
    lockedUntilRef.current = Date.now() + NODE_LOCK_MS;
    setIsLocked(true);
    setLockKey((k) => k + 1);
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      setIsLocked(false);
    }, NODE_LOCK_MS);
  }, []);

  useEffect(() => {
    if (hasEntered) {
      startLockHold();
    }
    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, [hasEntered, startLockHold]);

  const goToNode = useCallback(
    (targetIdx: number, applyLock = true) => {
      const clamped = Math.max(0, Math.min(count - 1, targetIdx));
      if (clamped === activeIndexRef.current) return;

      activeIndexRef.current = clamped;
      setActiveIndex(clamped);
      edgeAccumRef.current = 0;

      const destScroll = scrollRefs.current[clamped];
      if (destScroll) {
        destScroll.scrollTop = 0;
      }

      if (applyLock) {
        startLockHold();
      }
    },
    [count, startLockHold]
  );

  // Sync Navbar & ThemeAtmosphere 1000ms HUD
  useEffect(() => {
    const current = nodes[activeIndex];
    if (!current) return;
    window.dispatchEvent(
      new CustomEvent("creator-node-change", {
        detail: {
          id: current.id,
          progress: count > 1 ? activeIndex / (count - 1) : 0,
          ms: current.ms,
        },
      })
    );
  }, [activeIndex, nodes, count]);

  // Listen for Navbar jump clicks
  useEffect(() => {
    const handleJump = (e: Event) => {
      const custom = e as CustomEvent<string>;
      const idx = chambers.findIndex((c) => c.id === custom.detail);
      if (idx !== -1) {
        goToNode(idx, true);
      }
    };
    window.addEventListener("creator-jump-to", handleJump);
    return () => window.removeEventListener("creator-jump-to", handleJump);
  }, [chambers, goToNode]);

  // Detect if current layout has more vertical content to scroll inside first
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

  // Mouse wheel + keyboard navigation along the diagonal brainwave path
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

      // Let tall layouts (e.g. Projects with category cards) scroll internally first!
      if (scrollEl) {
        const hasOverflow = scrollEl.scrollHeight > scrollEl.clientHeight + 8;
        if (hasOverflow) {
          const atTop = scrollEl.scrollTop <= 4;
          const atBottom =
            scrollEl.scrollTop + scrollEl.clientHeight >=
            scrollEl.scrollHeight - 4;

          if (scrollingDown && !atBottom) {
            edgeAccumRef.current = 0;
            return;
          }
          if (!scrollingDown && !atTop) {
            edgeAccumRef.current = 0;
            return;
          }
        }
      }

      e.preventDefault();

      // Firm 1.3s stop lock at each node
      if (Date.now() < lockedUntilRef.current) {
        return;
      }

      const now = Date.now();
      if (now - lastWheelTimeRef.current > 350) {
        edgeAccumRef.current = 0;
      }
      lastWheelTimeRef.current = now;
      edgeAccumRef.current += e.deltaY;

      if (edgeAccumRef.current > 70 && currentIdx < count - 1) {
        goToNode(currentIdx + 1, true);
      } else if (edgeAccumRef.current < -70 && currentIdx > 0) {
        goToNode(currentIdx - 1, true);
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
      if (e.key === "PageDown" || e.key === "ArrowRight") {
        e.preventDefault();
        goToNode(activeIndexRef.current + 1, true);
      } else if (e.key === "PageUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        goToNode(activeIndexRef.current - 1, true);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [hasEntered, count, goToNode]);

  const activeNode = nodes[activeIndex] ?? nodes[0];
  const isGamma = activeNode.wave === "GAMMA";
  const polylinePoints = nodes.map((n) => `${n.cx},${n.cy}`).join(" ");

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* 2D Brainwave Camera Canvas: pans diagonally down-right (↘) and up-right (↗) */}
      <motion.div
        animate={{
          x: -activeNode.x,
          y: -activeNode.y,
        }}
        transition={{
          type: "spring",
          stiffness: isGamma ? 95 : 68,
          damping: isGamma ? 20 : 21,
          mass: isGamma ? 0.7 : 0.85,
        }}
        style={{
          width: canvasWidth,
          height: canvasHeight,
        }}
        className="relative will-change-transform"
      >
        {/* Glowing Green Brainwave / Neural Synapse Path Connecting All 7 Layouts */}
        <svg
          aria-hidden="true"
          width={canvasWidth}
          height={canvasHeight}
          className="absolute inset-0 pointer-events-none z-0"
        >
          {/* Soft Outer Glow */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="#39ff14"
            strokeWidth="12"
            strokeOpacity="0.08"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Main Brainwave Axis Line */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="#39ff14"
            strokeWidth="2.2"
            strokeOpacity="0.45"
            strokeDasharray="10 8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Traveling Electric Synapse Impulse */}
          <polyline
            points={polylinePoints}
            fill="none"
            stroke="#b7ff4a"
            strokeWidth="3"
            strokeOpacity="0.85"
            strokeDasharray="24 140"
            strokeLinecap="round"
            className="synapse-pulse"
          />

          {/* Direction Markers along each diagonal segment */}
          {nodes.slice(0, -1).map((n, idx) => {
            const next = nodes[idx + 1];
            const mx = (n.cx + next.cx) / 2;
            const my = (n.cy + next.cy) / 2;
            const goingDown = next.cy > n.cy;
            return (
              <g key={`mid-${n.id}`} opacity="0.55">
                <circle
                  cx={mx}
                  cy={my}
                  r="14"
                  fill="rgba(5, 22, 12, 0.75)"
                  stroke="#39ff14"
                  strokeWidth="1.2"
                />
                <text
                  x={mx}
                  y={my + 4}
                  textAnchor="middle"
                  fill="#b7ff4a"
                  fontSize="12"
                  fontFamily="monospace"
                >
                  {goingDown ? "↘" : "↗"}
                </text>
              </g>
            );
          })}
        </svg>

        {/* All 7 Full-Size Layouts Positioned Along the Brainwave Peaks & Troughs */}
        {nodes.map((node, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={node.id}
              style={{
                left: node.x,
                top: node.y,
                width: viewport.w,
                height: viewport.h,
              }}
              className={`creator-wave-node absolute flex items-center justify-center transition-opacity duration-500 ${
                isActive
                  ? "opacity-100 z-20 pointer-events-auto"
                  : "opacity-35 z-10 pointer-events-none"
              }`}
            >
              <div
                ref={(el) => {
                  scrollRefs.current[index] = el;
                }}
                className="creator-node-scroll w-full h-[calc(100vh-5rem)] mt-16 mb-4 overflow-y-auto px-2 sm:px-6"
              >
                <div className="min-h-full flex flex-col justify-center py-4">
                  {node.node}
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Bottom Brainwave Mini-Map & Scroll Status Pill */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => goToNode(activeIndex - 1, true)}
          disabled={activeIndex === 0}
          aria-label="Previous wave node"
          className="w-7 h-7 rounded-full theme-glass border border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-1)] disabled:opacity-30 transition-all"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        <div className="relative overflow-hidden px-3.5 py-1.5 rounded-full theme-glass border border-[var(--border-strong)] font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--text-secondary)] flex items-center gap-2.5">
          {/* 1.3s Lock Hold Fill */}
          {isLocked && (
            <motion.span
              key={lockKey}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: NODE_LOCK_MS / 1000, ease: "linear" }}
              className="absolute inset-0 origin-left bg-[var(--accent-1)]/15 pointer-events-none"
            />
          )}

          {/* Interactive Zigzag Brainwave Mini-Dots */}
          <div className="relative z-10 flex items-center gap-1.5">
            {nodes.map((n, idx) => {
              const isCurrent = idx === activeIndex;
              const isPeak = idx % 2 === 0;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => goToNode(idx, true)}
                  title={`${n.labelTh} (${n.ms}ms)`}
                  className={`w-2 h-2 rounded-full transition-all ${
                    isPeak ? "-translate-y-0.5" : "translate-y-0.5"
                  } ${
                    isCurrent
                      ? "bg-[#39ff14] scale-125 shadow-[0_0_8px_#39ff14]"
                      : idx < activeIndex
                        ? "bg-[#39ff14]/45"
                        : "bg-white/25 hover:bg-[#39ff14]/70"
                  }`}
                />
              );
            })}
          </div>

          <span className="relative z-10 opacity-35">|</span>

          <span className="relative z-10 flex items-center gap-1.5">
            {canScrollDownInside ? (
              <>
                <Mouse className="w-3 h-3 text-[var(--accent-1)]" />
                <span>เลื่อนเมาส์</span>
              </>
            ) : isLocked ? (
              <>
                <Lock className="w-2.5 h-2.5 text-[var(--accent-1)]" />
                <span>{activeNode.labelTh}</span>
              </>
            ) : activeIndex < count - 1 ? (
              <>
                <Mouse className="w-3 h-3 text-[var(--accent-1)]" />
                <span>เลื่อนเมาส์</span>
                <span className="text-[var(--accent-1)]">
                  {activeIndex % 2 === 0 ? "↘" : "↗"}
                </span>
              </>
            ) : (
              <span>1000ms</span>
            )}
          </span>
        </div>

        <button
          type="button"
          onClick={() => goToNode(activeIndex + 1, true)}
          disabled={activeIndex === count - 1}
          aria-label="Next wave node"
          className="w-7 h-7 rounded-full theme-glass border border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-1)] disabled:opacity-30 transition-all"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
