export const XP_PER_LEVEL = 100;
export const XP = { building: 20, chip: 5, bug: 10, jump: 10, coffee: 10 } as const;

export type QuestCounts = {
  visited: number;
  chips: number;
  bugs: number;
  jump: number;
  coffee: number;
};

// XP and level shown in the quest log: every level takes XP_PER_LEVEL points.
export function questProgress(c: QuestCounts) {
  const xp =
    c.visited * XP.building +
    c.chips * XP.chip +
    c.bugs * XP.bug +
    (c.jump > 0 ? XP.jump : 0) +
    (c.coffee > 0 ? XP.coffee : 0);
  const level = Math.floor(xp / XP_PER_LEVEL) + 1;
  return { xp, level, intoLevel: xp % XP_PER_LEVEL, toNext: XP_PER_LEVEL - (xp % XP_PER_LEVEL) };
}
