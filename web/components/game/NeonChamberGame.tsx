"use client";

import { useCallback, useMemo, useState } from "react";
import type { LevelDefinition, SwipeDirection } from "@/lib/levels";
import { useSwipeField } from "@/hooks/useSwipeField";

type Phase = "swipes" | "nodes" | "won";

const accentClasses: Record<
  LevelDefinition["accent"],
  { border: string; glow: string; text: string; node: string }
> = {
  cyan: {
    border: "border-cyan-400/50",
    glow: "shadow-[0_0_40px_rgba(0,255,255,0.15)]",
    text: "text-cyan-200",
    node: "border-cyan-400/60 hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]",
  },
  green: {
    border: "border-emerald-400/50",
    glow: "shadow-[0_0_40px_rgba(52,211,153,0.15)]",
    text: "text-emerald-200",
    node: "border-emerald-400/60 hover:shadow-[0_0_20px_rgba(52,211,153,0.4)]",
  },
};

function Arrow({ dir }: { dir: SwipeDirection }) {
  const map: Record<SwipeDirection, string> = {
    up: "↑",
    down: "↓",
    left: "←",
    right: "→",
  };
  return <span className="font-mono text-lg">{map[dir]}</span>;
}

type Props = {
  level: LevelDefinition;
  onWin: () => void;
};

export function NeonChamberGame({ level, onWin }: Props) {
  const accent = accentClasses[level.accent];
  const [phase, setPhase] = useState<Phase>("swipes");
  const [swipeIdx, setSwipeIdx] = useState(0);
  const [nodeIdx, setNodeIdx] = useState(0);
  const [shake, setShake] = useState(false);
  const [status, setStatus] = useState<string>("");

  const needNodes = Boolean(level.nodeSequence?.length);

  const resetAttempt = useCallback(() => {
    setSwipeIdx(0);
    setNodeIdx(0);
    setPhase("swipes");
    setStatus("Sequence reset. Try again.");
  }, []);

  const triggerShake = useCallback(() => {
    setShake(true);
    setTimeout(() => setShake(false), 400);
  }, []);

  const handleSwipe = useCallback(
    (dir: SwipeDirection) => {
      if (phase !== "swipes") return;
      const expected = level.swipeSequence[swipeIdx];
      if (dir !== expected) {
        triggerShake();
        setStatus("Wrong move. Pattern reset.");
        setSwipeIdx(0);
        return;
      }
      const next = swipeIdx + 1;
      setSwipeIdx(next);
      setStatus("");
      if (next >= level.swipeSequence.length) {
        if (needNodes && level.nodeSequence) {
          setPhase("nodes");
          setStatus("Swipe path locked. Tap the nodes in order.");
        } else {
          setPhase("won");
          setStatus("Chamber unlocked.");
          onWin();
        }
      }
    },
    [level, needNodes, onWin, phase, swipeIdx, triggerShake],
  );

  const { swipeHandlers } = useSwipeField(handleSwipe);

  const handleNodeTap = useCallback(
    (index: number) => {
      if (phase !== "nodes" || !level.nodeSequence) return;
      const want = level.nodeSequence[nodeIdx];
      if (index !== want) {
        triggerShake();
        setStatus("Wrong node. Tap sequence reset.");
        setNodeIdx(0);
        return;
      }
      const next = nodeIdx + 1;
      setNodeIdx(next);
      if (next >= level.nodeSequence.length) {
        setPhase("won");
        setStatus("Matrix synchronized.");
        onWin();
      }
    },
    [level.nodeSequence, nodeIdx, onWin, phase, triggerShake],
  );

  const progressDots = useMemo(() => {
    return level.swipeSequence.map((d, i) => (
      <span
        key={`${d}-${i}`}
        className={`flex h-8 w-8 items-center justify-center rounded border ${
          i < swipeIdx
            ? `${accent.border} bg-cyan-500/10 text-cyan-100`
            : i === swipeIdx && phase === "swipes"
              ? `${accent.border} bg-fuchsia-500/10 text-fuchsia-100`
              : "border-slate-700/80 text-slate-600"
        }`}
      >
        <Arrow dir={d} />
      </span>
    ));
  }, [accent.border, level.swipeSequence, phase, swipeIdx]);

  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <div className={`rounded-lg border ${accent.border} bg-black/40 p-3 ${accent.glow}`}>
        <p className={`text-sm ${accent.text}`}>{level.hint}</p>
        {status && <p className="mt-2 text-xs text-slate-300">{status}</p>}
      </div>

      <div
        className={`relative min-h-[220px] touch-none select-none rounded-xl border-2 ${accent.border} bg-gradient-to-br from-[#0f0520]/90 to-[#050510]/95 p-4 ${accent.glow} ${shake ? "animate-shake" : ""}`}
        style={{ touchAction: "none" }}
        {...swipeHandlers}
      >
        <div className="pointer-events-none absolute inset-0 scanlines opacity-30" />
        <div className="relative flex h-full min-h-[180px] flex-col items-center justify-center gap-4">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-fuchsia-300/80">
            Swipe on the field
          </p>
          <div
            className={`flex h-24 w-24 items-center justify-center rounded-lg border ${accent.border} bg-black/50`}
            style={{
              boxShadow: `0 0 30px ${level.accent === "cyan" ? "rgba(0,255,255,0.2)" : "rgba(52,211,153,0.2)"}`,
            }}
          >
            <span className="animate-pulse text-3xl">◆</span>
          </div>
          {phase === "nodes" && level.nodeSequence && (
            <div
              className="pointer-events-auto flex gap-3"
              onPointerDown={(e) => e.stopPropagation()}
            >
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  type="button"
                  className={`h-14 w-14 rounded-full border-2 ${accent.node} bg-black/60 text-xs font-bold text-white transition`}
                  onClick={() => handleNodeTap(i)}
                >
                  {i === 0 ? "L" : i === 1 ? "C" : "R"}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">{progressDots}</div>

      {phase === "won" && (
        <p className="text-center text-sm font-semibold text-emerald-300">Level complete — great work.</p>
      )}

      <button
        type="button"
        onClick={resetAttempt}
        className="self-center text-xs text-slate-500 underline hover:text-slate-300"
      >
        Reset attempt
      </button>
    </div>
  );
}
