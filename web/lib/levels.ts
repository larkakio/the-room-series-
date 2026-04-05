export type SwipeDirection = "up" | "down" | "left" | "right";

export type LevelAccent = "cyan" | "green";

export type LevelDefinition = {
  id: number;
  name: string;
  swipeSequence: SwipeDirection[];
  /** Optional second phase: tap node indices in order (0 = left, 1 = center, 2 = right). */
  nodeSequence?: number[];
  hint: string;
  accent: LevelAccent;
};

export const LEVELS: LevelDefinition[] = [
  {
    id: 1,
    name: "Neon Lockbox",
    swipeSequence: ["up", "right", "down", "left"],
    hint: "Trace the holographic glyph on the field: up, right, down, left.",
    accent: "cyan",
  },
  {
    id: 2,
    name: "Laser Matrix",
    swipeSequence: ["left", "up", "right", "down"],
    nodeSequence: [1, 0, 2],
    hint: "Complete the swipe path, then tap the nodes: center, left, right.",
    accent: "green",
  },
];

export function getLevel(id: number): LevelDefinition | undefined {
  return LEVELS.find((l) => l.id === id);
}
