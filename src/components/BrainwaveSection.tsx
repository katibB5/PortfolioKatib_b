"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useTheme } from "@/context/LanguageContext";

interface BrainwaveSectionProps {
  /** Layout order index (0..6) to alternate diagonal-down & diagonal-up brainwave glide */
  index: number;
  children: React.ReactNode;
  className?: string;
}

/**
 * Applies a scroll-linked alternating diagonal-down / diagonal-up brainwave motion
 * STRICTLY in Theme 2 (The Creator), strictly to each section's inner content
 * (NEVER on the root wrapper or fixed modals/lightboxes).
 * - Even indices (0, 2, 4, 6): glide diagonally down-right as you scroll
 * - Odd indices (1, 3, 5):     glide diagonally up-left as you scroll
 * - Bottom sections (index >= 4): sharper Gamma-wave amplitude & spring response
 */
export default function BrainwaveSection({
  index,
  children,
  className = "",
}: BrainwaveSectionProps) {
  const { theme } = useTheme();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const isCreator = theme === "creator";
  const isGamma = index >= 4;
  const dir = index % 2 === 0 ? 1 : -1;

  const xAmp = isGamma ? 74 : 56;
  const yAmp = isGamma ? 32 : 22;
  const rotAmp = isGamma ? 1.5 : 1.05;

  const rawX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-xAmp * dir, 0, xAmp * dir]
  );
  const rawY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-yAmp * dir, 0, yAmp * dir]
  );
  const rawRotate = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [-rotAmp * dir, 0, rotAmp * dir]
  );

  const springCfg = isGamma
    ? { stiffness: 165, damping: 22, mass: 0.4 }
    : { stiffness: 120, damping: 24, mass: 0.5 };

  const x = useSpring(rawX, springCfg);
  const y = useSpring(rawY, springCfg);
  const rotate = useSpring(rawRotate, springCfg);

  if (!isCreator) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{ x, y, rotate }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
