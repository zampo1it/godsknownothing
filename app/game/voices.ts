import { SKILLS } from "./skills";

export interface VoiceMeta {
  name: string;
  color: string;
}

// Inner voices that DON'T roll dice. The 6 stats double as voices (same
// colors as in character creation); the rest are flavor narrators à la
// Disco Elysium. Add new voices here as the story needs them.
const EXTRA_VOICES: Record<string, VoiceMeta> = {
  perception: { name: "ВОСПРИЯТИЕ", color: "#6fbac4" },
  psyche: { name: "ПСИХИКА", color: "#9a8fd6" },
  esteem: { name: "САМООЦЕНКА", color: "#d69a8f" },
  warpast: { name: "ВОЕННОЕ ПРОШЛОЕ", color: "#9ca35f" },
  memory: { name: "ПАМЯТЬ", color: "#b8926a" },
  fatigue: { name: "УСТАЛОСТЬ", color: "#7e8ba0" },
  irritation: { name: "РАЗДРАЖЕНИЕ", color: "#c56a4a" },
  relief: { name: "ОБЛЕГЧЕНИЕ", color: "#90c0b0" },
  apathy: { name: "АПАТИЯ", color: "#8f8f8f" },
  powerless: { name: "БЕССИЛИЕ", color: "#9a8592" },
  dejection: { name: "ПОДАВЛЕННОСТЬ", color: "#6b6f96" },
  observation: { name: "НАБЛЮДЕНИЕ", color: "#a8b87a" },
  
  // Новые голоса:
  vigilance: { name: "БДИТЕЛЬНОСТЬ", color: "#bd5353" },
  intuition: { name: "ИНТУИЦИЯ", color: "#4fa88e" },
  cynicism: { name: "ЦИНИЗМ", color: "#a18276" },
  guilt: { name: "ВИНА", color: "#776085" },
  disgust: { name: "ОТВРАЩЕНИЕ", color: "#617356" },
  cruelty: { name: "ЖЕСТОКОСТЬ", color: "#8a2b2b" },
  stubbornness: { name: "УПРЯМСТВО", color: "#c99d3a" },
  pragmatism: { name: "ПРАГМАТИЗМ", color: "#bda075" },
};

const SKILL_VOICES: Record<string, VoiceMeta> = Object.fromEntries(
  Object.values(SKILLS).map((s) => [s.id, { name: s.name, color: s.color }]),
);

export const VOICES: Record<string, VoiceMeta> = {
  ...SKILL_VOICES,
  ...EXTRA_VOICES,
};

export function voiceColor(id?: string): string | undefined {
  if (id && id in VOICES) return VOICES[id].color;
  return undefined;
}

export function voiceName(id?: string): string | undefined {
  if (id && id in VOICES) return VOICES[id].name;
  return undefined;
}
