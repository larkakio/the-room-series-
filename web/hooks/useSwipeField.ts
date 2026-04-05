"use client";

import { useCallback, useRef } from "react";
import type { SwipeDirection } from "@/lib/levels";

const MIN_DISTANCE = 48;

function directionFromDelta(dx: number, dy: number): SwipeDirection | null {
  if (Math.abs(dx) < MIN_DISTANCE && Math.abs(dy) < MIN_DISTANCE) {
    return null;
  }
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? "right" : "left";
  }
  return dy > 0 ? "down" : "up";
}

export function useSwipeField(onSwipe: (d: SwipeDirection) => void) {
  const startRef = useRef<{ x: number; y: number } | null>(null);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    startRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      const start = startRef.current;
      startRef.current = null;
      if (!start) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      const dir = directionFromDelta(dx, dy);
      if (dir) onSwipe(dir);
    },
    [onSwipe],
  );

  const onPointerCancel = useCallback(() => {
    startRef.current = null;
  }, []);

  return {
    swipeHandlers: {
      onPointerDown,
      onPointerUp,
      onPointerCancel,
    },
  };
}
