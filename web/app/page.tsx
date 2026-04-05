"use client";

import { useCallback, useState } from "react";
import { ConnectWallet } from "@/components/ConnectWallet";
import { WrongNetworkBanner } from "@/components/WrongNetworkBanner";
import { CheckInButton } from "@/components/CheckInButton";
import { NeonChamberGame } from "@/components/game/NeonChamberGame";
import { useLevelProgress } from "@/hooks/useLevelProgress";
import { LEVELS, getLevel } from "@/lib/levels";

export default function Home() {
  const { hydrated, completeLevel, isUnlocked, isCompleted } = useLevelProgress();
  const [selectedLevelId, setSelectedLevelId] = useState(1);
  const level = getLevel(selectedLevelId);

  const handleWin = useCallback(() => {
    if (!isCompleted(selectedLevelId)) {
      completeLevel(selectedLevelId);
    }
  }, [completeLevel, isCompleted, selectedLevelId]);

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-[#07070d] text-slate-400">
        Loading…
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#07070d] text-slate-100">
      <WrongNetworkBanner />
      <header className="border-b border-fuchsia-500/20 bg-black/40 px-4 py-4">
        <div className="mx-auto flex max-w-lg flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="pulse-neon text-xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-fuchsia-400 to-emerald-300">
              The Room Series
            </h1>
            <p className="text-xs text-slate-500">Neon Chamber · Base</p>
          </div>
          <ConnectWallet />
        </div>
      </header>

      <main className="mx-auto flex max-w-lg flex-col gap-6 px-4 py-6">
        <section className="neon-border rounded-xl bg-black/30 p-4">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-widest text-fuchsia-300/90">
            Daily on-chain
          </h2>
          <CheckInButton />
        </section>

        <section>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-300/90">
            Levels
          </h2>
          <div className="flex gap-2">
            {LEVELS.map((lv) => {
              const unlocked = isUnlocked(lv.id);
              const done = isCompleted(lv.id);
              return (
                <button
                  key={lv.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => setSelectedLevelId(lv.id)}
                  className={`flex-1 rounded-lg border px-3 py-2 text-sm font-medium transition ${
                    selectedLevelId === lv.id
                      ? "border-cyan-400/70 bg-cyan-950/40 text-cyan-100"
                      : unlocked
                        ? "border-slate-600 bg-black/40 text-slate-200 hover:border-slate-400"
                        : "cursor-not-allowed border-slate-800 text-slate-600"
                  }`}
                >
                  {lv.name}
                  {!unlocked && " 🔒"}
                  {done && " ✓"}
                </button>
              );
            })}
          </div>
        </section>

        {level && (
          <section className="flex flex-col items-center">
            <h2 className="mb-4 text-center text-lg font-semibold text-slate-200">{level.name}</h2>
            <NeonChamberGame key={level.id} level={level} onWin={handleWin} />
          </section>
        )}
      </main>
    </div>
  );
}
