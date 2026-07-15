import { story } from "./story";
import type { Flags, Story } from "./types";

export interface DebugStartOptions {
  sceneId: string;
  flags: Flags;
}

export interface DebugCheckpoint {
  id: string;
  sceneId: string;
  label: string;
  /** Flags typically needed for this branch to make sense. */
  flags?: string[];
}

/** Curated jump points — extend as new chapters are written. */
export const DEBUG_CHECKPOINTS: DebugCheckpoint[] = [
  { id: "alley", sceneId: "alley", label: "Глава 1 — переулок (старт)" },
  {
    id: "domofon",
    sceneId: "domofon_call",
    label: "Глава 1 — домофон",
    flags: ["outstared"],
  },
  { id: "car", sceneId: "car_scene", label: "Глава 1 — машина", flags: ["outstared"] },
  {
    id: "memory_storm",
    sceneId: "memory_storm",
    label: "Воспоминание — ей 3 года",
    flags: ["outstared", "route_acq"],
  },
  {
    id: "ch2",
    sceneId: "ch2_smoke",
    label: "Глава 2 — заправка",
    flags: ["outstared", "route_acq"],
  },
  {
    id: "memory_domino",
    sceneId: "memory_domino",
    label: "Воспоминание — ей 5 лет (после гл. 2)",
    flags: ["outstared", "route_acq", "let_smoke"],
  },
  {
    id: "dwarf_ch3",
    sceneId: "dwarf_ch3_start",
    label: "Глава 3 — карлик",
    flags: ["outstared", "route_acq", "let_smoke"],
  },
  {
    id: "buddy_ch3",
    sceneId: "buddy_ch3_start",
    label: "Глава 3 — сослуживец",
    flags: ["outstared", "route_buddy", "let_smoke"],
  },
  {
    id: "dwarf_inside",
    sceneId: "dwarf_inside",
    label: "Карлик — в доме",
    flags: ["outstared", "route_acq", "let_smoke"],
  },
  {
    id: "dwarf_intervene",
    sceneId: "dwarf_intervene",
    label: "Карлик — вмешательство",
    flags: ["outstared", "route_acq", "let_smoke"],
  },
  {
    id: "dwarf_car",
    sceneId: "dwarf_car",
    label: "В машине — финал (ещё не был у знакомого)",
    flags: ["outstared", "route_acq", "let_smoke"],
  },
  {
    id: "dwarf_car_buddy",
    sceneId: "dwarf_car",
    label: "В машине — финал (уже был у сослуживца)",
    flags: ["outstared", "route_acq", "let_smoke", "buddy_visited"],
  },
  {
    id: "memory_haircut",
    sceneId: "memory_haircut",
    label: "Воспоминание — ей 8 лет (после гл. 3)",
    flags: ["outstared", "route_acq", "let_smoke", "dwarf_visited"],
  },
  {
    id: "buddy_ch4",
    sceneId: "buddy_ch4_start",
    label: "Сослуживец — глава 4 (после карлика)",
    flags: ["outstared", "route_acq", "let_smoke", "dwarf_visited"],
  },
  {
    id: "buddy_arrive",
    sceneId: "buddy_arrive",
    label: "Сослуживец — в квартире",
    flags: ["outstared", "route_buddy", "let_smoke"],
  },
  {
    id: "buddy_car_dwarf",
    sceneId: "buddy_car",
    label: "В машине — после сослуживца (ещё не был у карлика)",
    flags: ["outstared", "route_buddy", "let_smoke", "buddy_visited"],
  },
  {
    id: "buddy_car_airport",
    sceneId: "buddy_car",
    label: "В машине — после сослуживца (уже был у карлика)",
    flags: ["outstared", "route_acq", "let_smoke", "buddy_visited", "dwarf_visited"],
  },
];

/** Human-readable labels for story flags (fallback: raw id). */
export const FLAG_LABELS: Record<string, string> = {
  outstared: "Победил вперила",
  lied: "Соврал про насильника",
  gave_up: "Сдался вперилу",
  got_hit: "Получил удар",
  pp1: "Пупупу — раунд 1",
  pp2: "Пупупу — раунд 2",
  pp3: "Пупупу — раунд 3",
  excuse_used: "Отмазка уже использована",
  ex1: "Отмазка 1",
  ex2: "Отмазка 2",
  ex3: "Отмазка 3",
  route_buddy: "Маршрут: знакомый ГГ",
  route_acq: "Маршрут: знакомый карлика",
  let_smoke: "Курил на заправке",
  buddy_visited: "Уже был у сослуживца ГГ",
  dwarf_visited: "Уже был у карлика",
  dwarf_force_failed: "Сила — провал у карлика",
  dwarf_smart_failed: "Интеллект — провал у карлика",
  beer_fresh: "Пиво — первый заход",
  beer_after_force: "Пиво после провала силы",
  beer_after_smart: "Пиво после провала интеллекта",
  beer_after_both: "Пиво после обоих провалов",
};

export function collectStoryFlags(s: Story = story): string[] {
  const flags = new Set<string>();
  for (const scene of Object.values(s.scenes)) {
    scene.setFlags?.forEach((f) => flags.add(f));
    for (const line of scene.lines) {
      if (line.requiresFlag) flags.add(line.requiresFlag);
      if (line.hiddenIfFlag) flags.add(line.hiddenIfFlag);
    }
    for (const choice of scene.choices) {
      choice.setFlags?.forEach((f) => flags.add(f));
      choice.requires?.forEach((f) => flags.add(f));
      choice.hiddenIf?.forEach((f) => flags.add(f));
      choice.check?.bonuses?.forEach((b) => flags.add(b.flag));
    }
  }
  return [...flags].sort();
}

export function flagsFromList(list: string[]): Flags {
  return Object.fromEntries(list.map((k) => [k, true]));
}

export function checkpointById(id: string): DebugCheckpoint | undefined {
  return DEBUG_CHECKPOINTS.find((c) => c.id === id);
}
