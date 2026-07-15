"use client";

import type { Skills } from "../game/types";
import { SKILL_LIST } from "../game/skills";

export function StatsBar({ skills }: { skills: Skills }) {
  return (
    <div className="grid grid-cols-3 gap-px border border-de-line bg-de-line">
      {SKILL_LIST.map((meta) => (
        <div
          key={meta.id}
          title={meta.descriptions[skills[meta.id]]}
          className="flex items-center justify-between gap-2 bg-de-bg/90 px-3 py-2"
        >
          <span
            className="font-mono text-[0.62rem] uppercase tracking-[0.12em]"
            style={{ color: meta.color }}
          >
            {meta.name}
          </span>
          <span className="font-mono text-sm text-de-ink">{skills[meta.id]}</span>
        </div>
      ))}
    </div>
  );
}
