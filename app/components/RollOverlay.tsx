"use client";

import { useEffect, useState } from "react";
import type { CheckResult } from "../game/engine";
import type { SkillId } from "../game/types";
import { SKILLS } from "../game/skills";

type Phase = "roll" | "climb" | "done";

// Lit pip cells (1..9, left-to-right, top-to-bottom) for values up to 9.
const PIPS: Record<number, number[]> = {
  0: [],
  1: [5],
  2: [1, 9],
  3: [1, 5, 9],
  4: [1, 3, 7, 9],
  5: [1, 3, 5, 7, 9],
  6: [1, 3, 4, 6, 7, 9],
  7: [1, 3, 4, 5, 6, 7, 9],
  8: [1, 2, 3, 4, 6, 7, 8, 9],
  9: [1, 2, 3, 4, 5, 6, 7, 8, 9],
};

function Pips({ value }: { value: number }) {
  // Beyond 9 the canonical 3x3 layout can't hold the pips — cluster them.
  if (value >= 10) {
    return (
      <div className="die-cluster">
        {Array.from({ length: value }, (_, i) => (
          <span key={i} className="pip" />
        ))}
      </div>
    );
  }
  const lit = PIPS[value] ?? [];
  return (
    <div className="die-grid">
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className="die-cell">
          {lit.includes(i + 1) ? <span className="pip" /> : null}
        </span>
      ))}
    </div>
  );
}

function Die({ value, rolling }: { value: number; rolling: boolean }) {
  return (
    <div className={`die-flat ${rolling ? "de-tumble" : "de-land"}`}>
      <div key={value} className={rolling ? "" : "de-tick"}>
        <Pips value={value} />
      </div>
    </div>
  );
}

export function RollOverlay({
  result,
  skill,
  onDone,
}: {
  result: CheckResult;
  skill: SkillId;
  onDone: () => void;
}) {
  const meta = SKILLS[skill];
  const [value, setValue] = useState(1);
  const [phase, setPhase] = useState<Phase>("roll");

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Phase 1: tumble with flickering random faces.
    const spin = setInterval(() => {
      setValue(1 + Math.floor(Math.random() * 6));
    }, 70);

    // Phase 2: land on the raw d6 roll.
    const land = setTimeout(() => {
      clearInterval(spin);
      setValue(result.die);
      setPhase("climb");

      // Phase 3: wait 1.5s, then climb +1 every 0.3s up to skill + flag bonuses.
      const extra = result.total - result.die;
      for (let step = 1; step <= extra; step++) {
        const t = setTimeout(() => {
          setValue(result.die + step);
          if (step === extra) setPhase("done");
        }, 1500 + (step - 1) * 300);
        timers.push(t);
      }
      if (extra === 0) setPhase("done");
    }, 1200);

    return () => {
      clearInterval(spin);
      clearTimeout(land);
      timers.forEach(clearTimeout);
    };
  }, [result]);

  const success = result.success;
  const outcomeColor = success ? "#8fc99a" : "#cf6b6b";
  const rolling = phase === "roll";
  const done = phase === "done";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-6 backdrop-blur-sm">
      <div
        className={`de-fade-in w-[min(92vw,440px)] border border-de-line bg-de-bg/95 p-8 text-center shadow-2xl ${
          done && !success ? "de-shake" : ""
        }`}
      >
        <p
          className="text-sm uppercase tracking-[0.25em]"
          style={{ color: meta.color }}
        >
          Проверка · {meta.name}
        </p>

        {/* Threshold — big and red */}
        <div className="mt-4">
          <p className="text-xs uppercase tracking-[0.3em] text-de-ink/45">Порог</p>
          <p className="font-mono text-6xl font-bold leading-none text-[#e0483b] drop-shadow-[0_0_12px_rgba(224,72,59,0.55)]">
            {result.difficulty}
          </p>
        </div>

        {/* Dice */}
        <div className="relative my-7 flex h-32 items-center justify-center">
          {done && (
            <span
              className="de-ring pointer-events-none absolute h-28 w-28 rounded-full"
              style={{
                border: `2px solid ${outcomeColor}`,
                boxShadow: `0 0 40px 10px ${outcomeColor}`,
              }}
            />
          )}
          <Die value={value} rolling={rolling} />
        </div>

        {rolling ? (
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-de-ink/45">
            Бросок…
          </p>
        ) : (
          <>
            {result.modifier > 0 && (
              <p className="text-base" style={{ color: meta.color }}>
                +{result.modifier} (бонус от характеристики {meta.name})
              </p>
            )}
            {result.bonus > 0 && (
              <p className="text-base text-de-gold">
                +{result.bonus} ({result.bonusLabel})
              </p>
            )}
            {result.modifier === 0 && result.bonus === 0 && (
              <p className="text-base text-de-ink/55">Без бонуса</p>
            )}

            {done && (
              <>
                <p
                  className="de-pop mt-4 text-3xl uppercase tracking-[0.2em]"
                  style={{
                    color: outcomeColor,
                    textShadow: `0 0 18px ${outcomeColor}`,
                  }}
                >
                  {success ? "Успех" : "Провал"}
                </p>
                <button
                  type="button"
                  autoFocus
                  onClick={onDone}
                  className="mt-6 border border-de-gold/50 bg-de-gold/10 px-7 py-2 text-base uppercase tracking-[0.2em] text-de-gold transition-colors hover:bg-de-gold/20"
                >
                  Дальше
                </button>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
