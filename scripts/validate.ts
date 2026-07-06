/**
 * Story integrity checker. Run with: npm run validate
 *
 * Catches broken scene links, unreachable scenes, dead ends and flag issues,
 * and prints a per-skill distribution of checks to help balance the game.
 */
import { story } from "../app/game/story.ts";
import { SKILLS, SKILL_LIST } from "../app/game/skills.ts";
import type { SkillId } from "../app/game/types.ts";

const errors: string[] = [];
const warnings: string[] = [];

const scenes = story.scenes;
const ids = new Set(Object.keys(scenes));

function targetsOf(sceneId: string): string[] {
  const out: string[] = [];
  for (const choice of scenes[sceneId].choices) {
    if (choice.next) out.push(choice.next);
    if (choice.check) out.push(choice.check.onSuccess, choice.check.onFailure);
  }
  return out;
}

// 1) Start scene exists.
if (!ids.has(story.start)) {
  errors.push(`Стартовая сцена "${story.start}" не найдена.`);
}

// 2) Broken links.
for (const id of ids) {
  for (const choice of scenes[id].choices) {
    const refs: Array<[string, string]> = [];
    if (choice.next) refs.push(["next", choice.next]);
    if (choice.check) {
      refs.push(["onSuccess", choice.check.onSuccess]);
      refs.push(["onFailure", choice.check.onFailure]);
    }
    if (!choice.next && !choice.check) {
      errors.push(`Сцена "${id}", выбор "${choice.id}": нет ни next, ни check — выбор никуда не ведёт.`);
    }
    for (const [field, target] of refs) {
      if (!ids.has(target)) {
        errors.push(`Сцена "${id}", выбор "${choice.id}" (${field}): ссылка на несуществующую сцену "${target}".`);
      }
    }
  }
}

// 3) Reachability (BFS from start).
const reachable = new Set<string>();
const queue = [story.start];
while (queue.length) {
  const cur = queue.shift()!;
  if (reachable.has(cur) || !ids.has(cur)) continue;
  reachable.add(cur);
  for (const t of targetsOf(cur)) if (!reachable.has(t)) queue.push(t);
}
for (const id of ids) {
  if (!reachable.has(id)) {
    warnings.push(`Сцена "${id}" недостижима (на неё нет ссылок из стартовой ветки).`);
  }
}

// 4) Dead ends (no choices, not marked as ending).
for (const id of ids) {
  const s = scenes[id];
  if (s.choices.length === 0 && !s.ending) {
    warnings.push(`Сцена "${id}" — тупик: нет вариантов и не помечена ending: true.`);
  }
  if (s.ending && s.choices.length > 0) {
    warnings.push(`Сцена "${id}" помечена ending: true, но содержит варианты выбора (они не показываются).`);
  }
}

// 5) Flags: collect set vs read.
const setFlags = new Set<string>();
const readFlags = new Set<string>();
for (const id of ids) {
  const s = scenes[id];
  s.setFlags?.forEach((f) => setFlags.add(f));
  s.lines.forEach((l) => {
    if (l.requiresFlag) readFlags.add(l.requiresFlag);
  });
  for (const choice of s.choices) {
    choice.setFlags?.forEach((f) => setFlags.add(f));
    choice.requires?.forEach((f) => readFlags.add(f));
    choice.hiddenIf?.forEach((f) => readFlags.add(f));
    choice.check?.bonuses?.forEach((b) => readFlags.add(b.flag));
  }
}
for (const f of readFlags) {
  if (!setFlags.has(f)) {
    warnings.push(`Флаг "${f}" проверяется (requires/hiddenIf), но нигде не выставляется — ветка может быть недоступна.`);
  }
}
for (const f of setFlags) {
  if (!readFlags.has(f)) {
    warnings.push(`Флаг "${f}" выставляется, но нигде не проверяется — возможно, лишний.`);
  }
}

// 6) Skill-check distribution.
const checkCount = Object.fromEntries(
  SKILL_LIST.map((m) => [m.id, 0]),
) as Record<SkillId, number>;
const diffSum = Object.fromEntries(
  SKILL_LIST.map((m) => [m.id, 0]),
) as Record<SkillId, number>;
let totalChecks = 0;
for (const id of ids) {
  for (const choice of scenes[id].choices) {
    if (choice.check) {
      checkCount[choice.check.skill] += 1;
      diffSum[choice.check.skill] += choice.check.difficulty;
      totalChecks += 1;
    }
  }
}

// ---- Report ----
const C = {
  red: (s: string) => `\x1b[31m${s}\x1b[0m`,
  yellow: (s: string) => `\x1b[33m${s}\x1b[0m`,
  green: (s: string) => `\x1b[32m${s}\x1b[0m`,
  cyan: (s: string) => `\x1b[36m${s}\x1b[0m`,
  dim: (s: string) => `\x1b[2m${s}\x1b[0m`,
};

console.log(C.cyan(`\nПроверка сюжета «${story.title}»`));
console.log(C.dim(`Сцен: ${ids.size} · достижимо: ${reachable.size} · проверок: ${totalChecks}\n`));

if (errors.length) {
  console.log(C.red(`Ошибки (${errors.length}):`));
  errors.forEach((e) => console.log(C.red(`  ✗ ${e}`)));
  console.log("");
}
if (warnings.length) {
  console.log(C.yellow(`Предупреждения (${warnings.length}):`));
  warnings.forEach((w) => console.log(C.yellow(`  ⚠ ${w}`)));
  console.log("");
}
if (!errors.length && !warnings.length) {
  console.log(C.green("Проблем не найдено.\n"));
}

console.log(C.cyan("Проверки по характеристикам:"));
const maxCount = Math.max(1, ...SKILL_LIST.map((m) => checkCount[m.id]));
for (const meta of SKILL_LIST) {
  const n = checkCount[meta.id];
  const avg = n ? (diffSum[meta.id] / n).toFixed(1) : "—";
  const bar = "█".repeat(Math.round((n / maxCount) * 18));
  const name = meta.name.padEnd(12, " ");
  const line = `  ${name} ${String(n).padStart(2)}  ${bar}  ${C.dim(`ср. сложность ${avg}`)}`;
  console.log(n === 0 ? C.yellow(line) : line);
}
console.log("");

if (errors.length) {
  console.log(C.red(`Итог: есть ошибки — их нужно исправить.\n`));
  process.exitCode = 1;
} else {
  console.log(C.green(`Итог: критичных ошибок нет.\n`));
}
