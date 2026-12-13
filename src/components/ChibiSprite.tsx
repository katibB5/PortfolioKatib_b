"use client";

import React, { useEffect, useState } from "react";

interface ChibiSpriteProps {
  frames: string[];
  alt: string;
  fps?: number;
  /** 0-based frame index where the loop restarts after playing intro frames once (default 0) */
  loopStartIndex?: number;
  className?: string;
}

/**
 * Smooth, zero-flicker multi-frame transparent PNG idle sprite player.
 * Supports one-shot intro frames followed by an infinite loop (e.g. play 1-4 once, loop 5-12).
 */
export default function ChibiSprite({
  frames,
  alt,
  fps = 4,
  loopStartIndex = 0,
  className = "",
}: ChibiSpriteProps) {
  const [frameIdx, setFrameIdx] = useState(0);

  // Reset to frame 0 if the frameset changes
  useEffect(() => {
    setFrameIdx(0);
  }, [frames]);

  // Preload all frames to prevent any flicker
  useEffect(() => {
    frames.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [frames]);

  useEffect(() => {
    if (frames.length <= 1) return;
    const safeLoopStart = Math.max(0, Math.min(loopStartIndex, frames.length - 1));
    const intervalMs = Math.max(40, Math.round(1000 / fps));
    const timer = setInterval(() => {
      setFrameIdx((prev) =>
        prev + 1 >= frames.length ? safeLoopStart : prev + 1
      );
    }, intervalMs);
    return () => clearInterval(timer);
  }, [frames.length, fps, loopStartIndex]);

  return (
    <img
      src={frames[frameIdx] || frames[0]}
      alt={alt}
      draggable={false}
      className={className}
    />
  );
}
