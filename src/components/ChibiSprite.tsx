"use client";

import React, { useEffect, useState } from "react";

interface ChibiSpriteProps {
  frames: string[];
  alt: string;
  fps?: number;
  className?: string;
}

/**
 * Smooth, zero-flicker multi-frame transparent PNG idle sprite player.
 * Preloads all frames once and cycles cleanly at the chosen FPS.
 */
export default function ChibiSprite({
  frames,
  alt,
  fps = 9,
  className = "",
}: ChibiSpriteProps) {
  const [frameIdx, setFrameIdx] = useState(0);

  // Preload all frames to prevent any network flicker on loop
  useEffect(() => {
    frames.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, [frames]);

  useEffect(() => {
    if (frames.length <= 1) return;
    const intervalMs = Math.max(40, Math.round(1000 / fps));
    const timer = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % frames.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [frames.length, fps]);

  return (
    <img
      src={frames[frameIdx] || frames[0]}
      alt={alt}
      draggable={false}
      className={className}
    />
  );
}
