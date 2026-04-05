"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "neon-chamber-progress-v1";

export type ProgressState = {
  unlockedLevelIds: number[];
  completedLevelIds: number[];
};

const defaultProgress: ProgressState = {
  unlockedLevelIds: [1],
  completedLevelIds: [],
};

function readProgress(): ProgressState {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw) as ProgressState;
    if (!Array.isArray(parsed.unlockedLevelIds) || !Array.isArray(parsed.completedLevelIds)) {
      return defaultProgress;
    }
    return {
      unlockedLevelIds: [...new Set([1, ...parsed.unlockedLevelIds])].sort((a, b) => a - b),
      completedLevelIds: [...new Set(parsed.completedLevelIds)].sort((a, b) => a - b),
    };
  } catch {
    return defaultProgress;
  }
}

function writeProgress(p: ProgressState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
}

export function useLevelProgress() {
  const [progress, setProgress] = useState<ProgressState>(defaultProgress);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(readProgress());
    setHydrated(true);
  }, []);

  const completeLevel = useCallback((levelId: number) => {
    setProgress((prev) => {
      if (prev.completedLevelIds.includes(levelId)) {
        return prev;
      }
      const completedLevelIds = [...new Set([...prev.completedLevelIds, levelId])];
      const nextId = levelId + 1;
      const unlockedLevelIds = [...new Set([...prev.unlockedLevelIds, nextId])].sort(
        (a, b) => a - b,
      );
      const next: ProgressState = { completedLevelIds, unlockedLevelIds };
      writeProgress(next);
      return next;
    });
  }, []);

  const isUnlocked = useCallback(
    (levelId: number) => progress.unlockedLevelIds.includes(levelId),
    [progress.unlockedLevelIds],
  );

  const isCompleted = useCallback(
    (levelId: number) => progress.completedLevelIds.includes(levelId),
    [progress.completedLevelIds],
  );

  return { progress, hydrated, completeLevel, isUnlocked, isCompleted };
}
