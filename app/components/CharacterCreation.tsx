"use client";

import { useMemo, useState } from "react";
import type { SkillId, Skills } from "../game/types";
import {
  MAIN_SKILL_VALUE,
  SKILL_LIST,
  SKILL_MAX,
  SKILL_POINT_POOL,
} from "../game/skills";
import { story } from "../game/story";
import {
  collectStoryFlags,
  DEBUG_CHECKPOINTS,
  FLAG_LABELS,
  flagsFromList,
  type DebugStartOptions,
} from "../game/debug";

function emptySkills(): Skills {
  return {
    strength: 0,
    dexterity: 0,
    intellect: 0,
    charisma: 0,
    health: 0,
    luck: 0,
  };
}

function StarIcon({
  filled,
  color,
  pulsing,
  size = 34,
}: {
  filled: boolean;
  color: string;
  pulsing: boolean;
  size?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={pulsing ? "de-pulse" : ""}
    >
      <path
        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        fill={filled ? color : "none"}
        stroke={color}
        strokeWidth={1.6}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CharacterCreation({
  title,
  onDone,
}: {
  title: string;
  onDone: (skills: Skills, debug?: DebugStartOptions) => void;
}) {
  const [phase, setPhase] = useState<"intro" | "pick" | "praise" | "build">(
    "intro",
  );
  const [main, setMain] = useState<SkillId | null>(null);
  const [spent, setSpent] = useState<Skills>(emptySkills());
  const [debugOpen, setDebugOpen] = useState(false);
  const [debugEnabled, setDebugEnabled] = useState(false);
  const [checkpointId, setCheckpointId] = useState(DEBUG_CHECKPOINTS[0].id);
  const [customScene, setCustomScene] = useState("");
  const [activeFlags, setActiveFlags] = useState<Set<string>>(new Set());

  const allFlags = useMemo(() => collectStoryFlags(), []);
  const allScenes = useMemo(
    () => Object.keys(story.scenes).sort(),
    [],
  );
  const selectedCheckpoint = DEBUG_CHECKPOINTS.find((c) => c.id === checkpointId);

  const used = useMemo(
    () => Object.values(spent).reduce((a, b) => a + b, 0),
    [spent],
  );
  const remaining = SKILL_POINT_POOL - used;

  function pickMain(id: SkillId) {
    setMain(id);
    setSpent(emptySkills());
    setPhase((p) => (p === "pick" ? "praise" : p));
  }

  function inc(id: SkillId) {
    if (phase !== "build") return;
    if (id === main || remaining <= 0 || spent[id] >= SKILL_MAX) return;
    setSpent((s) => ({ ...s, [id]: s[id] + 1 }));
  }

  function dec(id: SkillId) {
    if (phase !== "build") return;
    if (id === main || spent[id] <= 0) return;
    setSpent((s) => ({ ...s, [id]: s[id] - 1 }));
  }

  function start() {
    if (!main || remaining !== 0) return;
    const skills = { ...spent, [main]: MAIN_SKILL_VALUE };
    if (!debugEnabled) {
      onDone(skills);
      return;
    }
    const sceneId =
      customScene.trim() || selectedCheckpoint?.sceneId || story.start;
    onDone(skills, { sceneId, flags: flagsFromList([...activeFlags]) });
  }

  function applyCheckpoint(id: string) {
    setCheckpointId(id);
    setCustomScene("");
    const cp = DEBUG_CHECKPOINTS.find((c) => c.id === id);
    if (cp?.flags) setActiveFlags(new Set(cp.flags));
  }

  function toggleFlag(flag: string) {
    setActiveFlags((prev) => {
      const next = new Set(prev);
      if (next.has(flag)) next.delete(flag);
      else next.add(flag);
      return next;
    });
  }

  const canStart = main !== null && remaining === 0;

  return (
    <main
      className="min-h-dvh w-full bg-de-bg bg-cover bg-fixed bg-center px-6 py-6"
      style={{ backgroundImage: "url('/scenes/mainBackgound.png')" }}
    >
      <div className="mx-auto w-full max-w-7xl">
        <p className="text-center text-xs uppercase tracking-[0.35em] text-de-gold/70">
          {title}
        </p>
        <h1 className="mt-1 text-center text-2xl text-de-ink">Создание персонажа</h1>

        <ol className="mx-auto mt-2 max-w-2xl space-y-0.5 text-center text-[22px] text-de-ink/65">
          <li>
            1. Отметь звездой основную характеристику — ей даётся{" "}
            <span className="text-de-gold">{MAIN_SKILL_VALUE}</span>.
          </li>
          <li>
            2. Распредели <span className="text-de-gold">{SKILL_POINT_POOL}</span>{" "}
            очков между остальными (каждая до {SKILL_MAX}).
          </li>
        </ol>

        <div
          className={`mt-5 space-y-2 ${
            phase === "pick" ? "relative z-50" : ""
          }`}
        >
          {SKILL_LIST.map((meta) => {
            const isMain = main === meta.id;
            const value = isMain ? MAIN_SKILL_VALUE : spent[meta.id];
            return (
              <div key={meta.id} className="flex items-stretch gap-4">
                {/* Star selector on the left */}
                <button
                  type="button"
                  onClick={() => pickMain(meta.id)}
                  title="Сделать основной"
                  aria-label={`Сделать «${meta.name}» основной характеристикой`}
                  className="flex w-10 shrink-0 items-center justify-center transition-transform hover:scale-110"
                >
                  <StarIcon
                    filled={isMain}
                    color={meta.color}
                    pulsing={!isMain}
                  />
                </button>

                {/* Skill block */}
                <div
                  className="flex w-40 shrink-0 flex-col items-center justify-center border bg-de-bg/70 px-3 py-2.5 text-center backdrop-blur-sm"
                  style={{
                    borderColor: isMain ? meta.color : "rgba(201,162,75,0.18)",
                  }}
                >
                  <span
                    className="text-lg uppercase tracking-[0.12em]"
                    style={{ color: meta.color }}
                  >
                    {meta.name}
                  </span>
                  {isMain && (
                    <span className="text-[11px] uppercase tracking-[0.2em] text-de-gold">
                      основная
                    </span>
                  )}
                  <div className="mt-1 flex items-center gap-2.5">
                    {!isMain && (
                      <button
                        type="button"
                        onClick={() => dec(meta.id)}
                        disabled={value <= 0 || phase !== "build"}
                        className="h-7 w-7 border border-de-line text-base leading-none text-de-ink/80 transition-colors disabled:opacity-30 hover:enabled:border-de-gold/60"
                      >
                        −
                      </button>
                    )}
                    <span
                      className="whitespace-nowrap text-center text-xl"
                      style={{ color: isMain ? meta.color : undefined }}
                    >
                      {value}
                      {!isMain && (
                        <span className="text-de-ink/45"> из {SKILL_MAX}</span>
                      )}
                    </span>
                    {!isMain && (
                      <button
                        type="button"
                        onClick={() => inc(meta.id)}
                        disabled={
                          remaining <= 0 || value >= SKILL_MAX || phase !== "build"
                        }
                        className="h-7 w-7 border border-de-line text-base leading-none text-de-ink/80 transition-colors disabled:opacity-30 hover:enabled:border-de-gold/60"
                      >
                        +
                      </button>
                    )}
                  </div>
                </div>

                {/* Description on the right */}
                <div className="flex flex-1 items-center">
                  <p
                    className={`text-[24px] leading-snug text-de-ink/75 transition-[filter,opacity] duration-500 ${
                      phase === "pick" ? "blur-sm opacity-60" : ""
                    }`}
                  >
                    {meta.descriptions[value]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 space-y-3">
          <button
            type="button"
            onClick={() => setDebugOpen((o) => !o)}
            className="flex w-full items-center justify-between border border-de-line/60 bg-de-bg/50 px-4 py-2 text-left text-sm uppercase tracking-[0.15em] text-de-ink/60 transition-colors hover:border-de-gold/40 hover:text-de-gold/80"
          >
            <span>Отладка — старт с главы / флаги</span>
            <span className="text-de-gold">{debugOpen ? "▾" : "▸"}</span>
          </button>

          {debugOpen && (
            <div className="space-y-4 border border-de-line/40 bg-de-bg/60 p-4 backdrop-blur-sm">
              <label className="flex cursor-pointer items-center gap-3 text-base text-de-ink/80">
                <input
                  type="checkbox"
                  checked={debugEnabled}
                  onChange={(e) => setDebugEnabled(e.target.checked)}
                  className="h-4 w-4 accent-de-gold"
                />
                Включить отладочный старт
              </label>

              {debugEnabled && (
                <>
                  <div>
                    <p className="mb-1.5 text-xs uppercase tracking-[0.2em] text-de-ink/50">
                      Глава / сцена
                    </p>
                    <select
                      value={checkpointId}
                      onChange={(e) => applyCheckpoint(e.target.value)}
                      className="w-full border border-de-line bg-de-bg/80 px-3 py-2 text-sm text-de-ink"
                    >
                      {DEBUG_CHECKPOINTS.map((cp) => (
                        <option key={cp.id} value={cp.id}>
                          {cp.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <p className="mb-1.5 text-xs uppercase tracking-[0.2em] text-de-ink/50">
                      Или любая сцена (перебивает выбор выше)
                    </p>
                    <select
                      value={customScene}
                      onChange={(e) => setCustomScene(e.target.value)}
                      className="w-full border border-de-line bg-de-bg/80 px-3 py-2 text-sm text-de-ink"
                    >
                      <option value="">— из списка чекпоинтов —</option>
                      {allScenes.map((id) => (
                        <option key={id} value={id}>
                          {id}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <p className="text-xs uppercase tracking-[0.2em] text-de-ink/50">
                        Флаги
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveFlags(new Set())}
                        className="text-xs text-de-ink/45 underline hover:text-de-gold"
                      >
                        сбросить все
                      </button>
                    </div>
                    <div className="de-scroll grid max-h-48 grid-cols-1 gap-1.5 overflow-y-auto sm:grid-cols-2">
                      {allFlags.map((flag) => (
                        <label
                          key={flag}
                          className="flex cursor-pointer items-start gap-2 rounded border border-transparent px-2 py-1 text-sm text-de-ink/75 hover:border-de-line/50"
                        >
                          <input
                            type="checkbox"
                            checked={activeFlags.has(flag)}
                            onChange={() => toggleFlag(flag)}
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-de-gold"
                          />
                          <span>
                            <span className="font-mono text-xs text-de-gold/80">
                              {flag}
                            </span>
                            {FLAG_LABELS[flag] && (
                              <span className="block text-xs text-de-ink/45">
                                {FLAG_LABELS[flag]}
                              </span>
                            )}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <p className="text-xs text-de-ink/40">
                    Старт:{" "}
                    <span className="font-mono text-de-gold/70">
                      {customScene.trim() || selectedCheckpoint?.sceneId || story.start}
                    </span>
                    {activeFlags.size > 0 && (
                      <>
                        {" "}
                        · флаги:{" "}
                        <span className="font-mono text-de-gold/70">
                          {[...activeFlags].join(", ")}
                        </span>
                      </>
                    )}
                  </p>
                </>
              )}
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-base text-de-ink/75">
            Осталось очков:{" "}
            <span className={remaining === 0 ? "text-de-gold" : "text-de-ink"}>
              {remaining}
            </span>
          </p>
          <button
            type="button"
            onClick={start}
            disabled={!canStart}
            className="border border-de-gold/50 bg-de-gold/10 px-6 py-1.5 text-base uppercase tracking-[0.2em] text-de-gold transition-colors enabled:hover:bg-de-gold/20 disabled:cursor-not-allowed disabled:opacity-30"
          >
            Начать игру
          </button>
        </div>

        {!main && (
          <p className="mt-2 text-center text-sm text-de-ink/45">
            Отметь звездой слева основную характеристику.
          </p>
        )}
      </div>

      {/* Spotlight: dim everything except the skill rows during the pick step */}
      {phase === "pick" && (
        <div className="fixed inset-0 z-40 bg-black/75 backdrop-blur-[2px]" />
      )}

      {/* Popup 1 — instruction */}
      {phase === "intro" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-6 backdrop-blur-sm">
          <div className="de-fade-in w-[min(92vw,560px)] border border-de-gold/40 bg-de-bg/95 p-8 text-center shadow-2xl">
            <p className="text-2xl leading-relaxed text-de-ink">
              Перед вами характеристики главного героя. Нажмите на{" "}
              <span className="inline-flex translate-y-1 align-middle">
                <StarIcon filled={false} color="#c9a24b" pulsing size={26} />
              </span>{" "}
              слева от характеристики, которую считаете для себя самой важной.
            </p>
            <button
              type="button"
              onClick={() => setPhase("pick")}
              className="mt-7 border border-de-gold/50 bg-de-gold/10 px-8 py-2 text-lg uppercase tracking-[0.2em] text-de-gold transition-colors hover:bg-de-gold/20"
            >
              Далее
            </button>
          </div>
        </div>
      )}

      {/* Popup 2 — after choosing the main stat */}
      {phase === "praise" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-6 backdrop-blur-sm">
          <div className="de-fade-in w-[min(92vw,560px)] border border-de-gold/40 bg-de-bg/95 p-8 text-center shadow-2xl">
            <p className="text-2xl leading-relaxed text-de-ink">
              Отлично. Теперь распределите стартовые характеристики. Сюжет будет
              подстроен под персонажа, которого создадите именно вы.
            </p>
            <button
              type="button"
              onClick={() => setPhase("build")}
              className="mt-7 border border-de-gold/50 bg-de-gold/10 px-8 py-2 text-lg uppercase tracking-[0.2em] text-de-gold transition-colors hover:bg-de-gold/20"
            >
              Далее
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
