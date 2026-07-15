"use client";

import type { Choice, Skills } from "../game/types";
import { SKILLS } from "../game/skills";

import { TornBubble } from "./TornBubble";

export function Choices({
  choices,
  skills,
  onChoose,
}: {
  choices: Choice[];
  skills: Skills;
  onChoose: (choice: Choice) => void;
}) {
  if (choices.length === 0) return null;

  return (
    <ul className="space-y-3">
      {choices.map((choice, i) => {
        const check = choice.check;
        const meta = check ? SKILLS[check.skill] : null;
        const odds = check
          ? successOdds(skills[check.skill] ?? 0, check.difficulty)
          : null;

        return (
          <li key={choice.id}>
            <TornBubble>
              <button
                type="button"
                onClick={() => onChoose(choice)}
                className="group flex w-full items-baseline gap-2 px-5 py-4 text-left transition-colors focus:outline-none"
              >
              <span className="text-[#e9a16b] group-hover:text-[#f2b483]">
                {i + 1}.
              </span>
              <span className="flex-1 break-words leading-snug text-[#e9a16b] transition-colors group-hover:text-[#f2b483]">
                {choice.text}
                {check && meta && (
                  <span
                    className="ml-2 font-mono text-[0.7em] uppercase tracking-wider"
                    style={{ color: meta.color }}
                  >
                    [{meta.name} · {odds}%]
                  </span>
                )}
              </span>
            </button>
            </TornBubble>
          </li>
        );
      })}
    </ul>
  );
}

/** Success chance for 1d6 + modifier vs difficulty. */
function successOdds(modifier: number, difficulty: number): number {
  let favorable = 0;
  for (let die = 1; die <= 6; die++) {
    if (die + modifier >= difficulty) favorable += 1;
  }
  return Math.round((favorable / 6) * 100);
}
