import type { Choice, Flags, LogLine, Scene, SkillCheck, Skills } from "./types";

export interface CheckResult {
  die: number;
  modifier: number;
  /** Sum of active flag bonuses. */
  bonus: number;
  /** Human-readable label for the active bonuses (if any). */
  bonusLabel?: string;
  total: number;
  difficulty: number;
  success: boolean;
}

function d6(): number {
  return 1 + Math.floor(Math.random() * 6);
}

/** Roll 1d6, add the skill value plus any active flag bonuses, vs. difficulty. */
export function resolveCheck(
  check: SkillCheck,
  skills: Skills,
  flags: Flags,
): CheckResult {
  const die = d6();
  const modifier = skills[check.skill] ?? 0;

  let bonus = 0;
  const labels: string[] = [];
  for (const b of check.bonuses ?? []) {
    if (flags[b.flag]) {
      bonus += b.amount;
      labels.push(b.label);
    }
  }

  const total = die + modifier + bonus;
  return {
    die,
    modifier,
    bonus,
    bonusLabel: labels.length ? labels.join(", ") : undefined,
    total,
    difficulty: check.difficulty,
    success: total >= check.difficulty,
  };
}

/** Whether a choice should be visible given the current flags and stats. */
export function isChoiceVisible(
  choice: Choice,
  flags: Flags,
  skills: Skills,
): boolean {
  if (choice.requires?.some((f) => !flags[f])) return false;
  if (choice.hiddenIf?.some((f) => flags[f])) return false;
  if (choice.requiresStat) {
    const v = skills[choice.requiresStat.skill] ?? 0;
    if (choice.requiresStat.min != null && v < choice.requiresStat.min) return false;
    if (choice.requiresStat.max != null && v > choice.requiresStat.max) return false;
  }
  return true;
}

/** Whether a line passes its stat condition and flag gate. */
export function lineMatches(line: LogLine, skills: Skills, flags: Flags): boolean {
  if (line.requiresFlag && !flags[line.requiresFlag]) return false;
  if (line.hiddenIfFlag && flags[line.hiddenIfFlag]) return false;
  const c = line.condition;
  if (!c) return true;
  const v = skills[c.skill] ?? 0;
  if (c.min != null && v < c.min) return false;
  if (c.max != null && v > c.max) return false;
  return true;
}

/** The lines of a scene that should actually be shown for these stats/flags. */
export function visibleLines(
  scene: Scene,
  skills: Skills,
  flags: Flags,
): LogLine[] {
  return scene.lines.filter((l) => lineMatches(l, skills, flags));
}
