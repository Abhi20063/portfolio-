import { describe, expect, it } from "vitest";

import { questProgress } from "@/town/quest";

describe("questProgress", () => {
  it("starts at level 1 with no XP", () => {
    expect(questProgress({ visited: 0, chips: 0, bugs: 0, jump: 0, coffee: 0 })).toMatchObject({
      xp: 0,
      level: 1,
      toNext: 100,
    });
  });

  it("adds 20 per building, 5 per chip, 10 per bug and 10 once for jump and coffee", () => {
    const p = questProgress({ visited: 3, chips: 4, bugs: 2, jump: 7, coffee: 3 });
    expect(p.xp).toBe(60 + 20 + 20 + 10 + 10);
    expect(p.level).toBe(2);
    expect(p.toNext).toBe(80);
  });
});
