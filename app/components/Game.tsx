"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { DebugStartOptions } from "../game/debug";
import type { Choice, Flags, LogLine, Skills, Story } from "../game/types";
import {
  isChoiceVisible,
  resolveCheck,
  visibleLines,
  type CheckResult,
} from "../game/engine";
import { SceneImage } from "./SceneImage";
import { DialogueLog, type LogEntry } from "./DialogueLog";
import { Choices } from "./Choices";
import { RollOverlay } from "./RollOverlay";
import { TornBubble } from "./TornBubble";

/** Build a log entry for a single line. Keys stay unique via the per-scene seq. */
function lineEntry(
  lines: LogLine[],
  seq: number,
  i: number,
  skills: Skills,
): LogEntry {
  const line = lines[i];
  let passive: LogEntry["passive"];
  if (line.passiveCheck) {
    const have = skills[line.passiveCheck.skill] ?? 0;
    passive = { need: line.passiveCheck.need, have, success: have >= line.passiveCheck.need };
  }
  return { ...line, key: `${seq}-${i}`, passive };
}

export function Game({
  story,
  initialSkills,
  initialStart,
  onRestart,
}: {
  story: Story;
  initialSkills: Skills;
  initialStart?: DebugStartOptions;
  onRestart: () => void;
}) {
  const startSceneId = initialStart?.sceneId ?? story.start;
  const startScene = story.scenes[startSceneId];

  const [skills] = useState<Skills>(initialSkills);
  const initialFlags = useMemo(() => {
    const f: Flags = { ...initialStart?.flags };
    startScene.setFlags?.forEach((k) => (f[k] = true));
    return f;
  }, [startScene, initialStart]);
  const startLines = useMemo(
    () => visibleLines(startScene, initialSkills, initialFlags),
    [startScene, initialSkills, initialFlags],
  );
  const [flags, setFlags] = useState<Flags>(initialFlags);
  const [sceneId, setSceneId] = useState(startSceneId);
  const seqRef = useRef(0);
  const [entries, setEntries] = useState<LogEntry[]>(() =>
    startLines.length ? [lineEntry(startLines, 0, 0, initialSkills)] : [],
  );
  // How many lines of the current scene have been revealed so far.
  const [revealed, setRevealed] = useState(startLines.length ? 1 : 0);
  const [pendingRoll, setPendingRoll] = useState<{
    choice: Choice;
    result: CheckResult;
  } | null>(null);
  const [titleCard, setTitleCard] = useState<string[] | null>(
    startScene.titleCard ?? null,
  );
  const titleGenRef = useRef(0);

  const logRef = useRef<HTMLDivElement>(null);

  const scene = story.scenes[sceneId];
  const sceneLines = useMemo(
    () => visibleLines(scene, skills, flags),
    [scene, skills, flags],
  );
  const allRevealed = revealed >= sceneLines.length;

  const visibleChoices = useMemo(
    () => scene.choices.filter((c) => isChoiceVisible(c, flags, skills)),
    [scene, flags, skills],
  );

  // Never make the player click a lone "continue" button when the only thing
  // it does is open another set of choices (no new narrative). Detect that a
  // single navigation choice leads straight to a scene with no lines but with
  // choices, and skip it — the next choices appear immediately.
  const passThrough = useMemo(() => {
    if (titleCard) return null;
    if (!allRevealed || scene.ending) return null;
    if (visibleChoices.length !== 1) return null;
    const only = visibleChoices[0];
    if (!only.next || only.check) return null;
    if (only.next === sceneId) return null;
    const dest = story.scenes[only.next];
    if (!dest) return null;
    if (dest.titleCard) return null;
    const merged = only.setFlags?.length
      ? { ...flags, ...Object.fromEntries(only.setFlags.map((k) => [k, true])) }
      : flags;
    const destFlags = dest.setFlags?.length
      ? { ...merged, ...Object.fromEntries(dest.setFlags.map((k) => [k, true])) }
      : merged;
    if (visibleLines(dest, skills, destFlags).length > 0) return null;
    const destChoices = dest.choices.filter((c) =>
      isChoiceVisible(c, destFlags, skills),
    );
    if (destChoices.length === 0) return null;
    return { next: only.next, merged };
  }, [titleCard, allRevealed, scene, visibleChoices, sceneId, story, flags, skills]);

  // Empty bridge scenes with a chapter title card → jump straight into content
  // after the title fades. Do NOT apply to ordinary menus (e.g. excuse list)
  // where a single remaining choice must still be clicked by the player.
  const sceneBridge = useMemo(() => {
    if (titleCard || pendingRoll) return null;
    if (!scene.titleCard) return null;
    if (sceneLines.length > 0 || scene.ending) return null;
    if (visibleChoices.length !== 1) return null;
    const only = visibleChoices[0];
    if (!only.next || only.check) return null;
    const dest = story.scenes[only.next];
    if (!dest) return null;
    const merged = only.setFlags?.length
      ? { ...flags, ...Object.fromEntries(only.setFlags.map((k) => [k, true])) }
      : flags;
    const destFlags = dest.setFlags?.length
      ? { ...merged, ...Object.fromEntries(dest.setFlags.map((k) => [k, true])) }
      : merged;
    if (visibleLines(dest, skills, destFlags).length === 0) return null;
    return { next: only.next, merged };
  }, [
    titleCard,
    pendingRoll,
    scene.titleCard,
    sceneLines.length,
    scene.ending,
    visibleChoices,
    story,
    flags,
    skills,
  ]);

  const enterScene = useCallback(
    (id: string, baseFlags: Flags = flags) => {
      const next = story.scenes[id];
      if (!next) return;
      // Merge any incoming flags (e.g. from the chosen option) and the scene's
      // own flags BEFORE computing lines, so conditional lines see them now.
      const mergedFlags = next.setFlags?.length
        ? { ...baseFlags, ...Object.fromEntries(next.setFlags.map((k) => [k, true])) }
        : baseFlags;
      setSceneId(id);
      if (next.titleCard) {
        titleGenRef.current += 1;
        setTitleCard(next.titleCard);
      } else {
        setTitleCard(null);
      }
      seqRef.current += 1;
      const seq = seqRef.current;
      const nextLines = visibleLines(next, skills, mergedFlags);
      if (nextLines.length) {
        const first = lineEntry(nextLines, seq, 0, skills);
        // A title card opens a new "chapter" — wipe the log behind it.
        setEntries((prev) => (next.titleCard ? [first] : [...prev, first]));
        setRevealed(1);
      } else {
        if (next.titleCard) setEntries([]);
        setRevealed(0);
      }
      if (mergedFlags !== flags) setFlags(mergedFlags);
    },
    [story, skills, flags],
  );

  useEffect(() => {
    if (pendingRoll || !passThrough) return;
    enterScene(passThrough.next, passThrough.merged);
  }, [pendingRoll, passThrough, enterScene]);

  useEffect(() => {
    if (pendingRoll || !sceneBridge) return;
    enterScene(sceneBridge.next, sceneBridge.merged);
  }, [pendingRoll, sceneBridge, enterScene]);

  // Keep the dialogue pinned to the newest line after every reveal.
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries, revealed]);

  const continueLine = useCallback(() => {
    if (titleCard || revealed >= sceneLines.length) return;
    const seq = seqRef.current;
    const i = revealed;
    setEntries((prev) => [...prev, lineEntry(sceneLines, seq, i, skills)]);
    setRevealed((r) => r + 1);
  }, [sceneLines, revealed, skills, titleCard]);

  const handleChoose = useCallback(
    (choice: Choice) => {
      if (pendingRoll || titleCard) return; // wait for the dice overlay / title card

      // Apply the option's flags synchronously so the very next scene's
      // conditional lines and any roll bonuses already see them.
      const nextFlags = choice.setFlags?.length
        ? { ...flags, ...Object.fromEntries(choice.setFlags.map((k) => [k, true])) }
        : flags;
      if (nextFlags !== flags) setFlags(nextFlags);

      if (choice.check) {
        const result = resolveCheck(choice.check, skills, nextFlags);
        setPendingRoll({ choice, result });
        return;
      }

      if (choice.next) enterScene(choice.next, nextFlags);
    },
    [pendingRoll, titleCard, skills, flags, enterScene],
  );

  const resolvePendingRoll = useCallback(() => {
    if (!pendingRoll) return;
    const { choice, result } = pendingRoll;
    const check = choice.check!;
    setPendingRoll(null);
    enterScene(result.success ? check.onSuccess : check.onFailure);
  }, [pendingRoll, enterScene]);

  return (
    <main className="flex h-dvh w-full flex-col lg:flex-row">
      {/* LEFT — scene illustration */}
      <section className="relative h-[38vh] w-full shrink-0 lg:h-full lg:w-3/5">
        <SceneImage src={scene.image} location={scene.location} />
      </section>

      {/* RIGHT — dialogue + choices */}
      <section className="relative z-10 flex h-[62vh] min-h-0 w-full flex-col lg:h-full lg:w-2/5">
        {/* Full-bleed layers — pinned to the panel, independent of flex children height */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-de-bg bg-cover bg-center"
          style={{ backgroundImage: "url('/scenes/dialogesBackground.png')" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1] bg-de-bg/55"
        />

        <div className="relative z-[2] flex min-h-0 flex-1 flex-col">
          {/* The clip box is pushed ~4rem to the left (over the scene image) and the
              content padded back, so per-line bubble backdrops can bleed past the
              panel's left edge instead of being cut off. */}
          <div
            ref={logRef}
            className="de-scroll relative -ml-16 min-h-0 w-[calc(100%+4rem)] flex-1 overflow-y-auto overflow-x-hidden py-8 pl-[5.5rem] pr-6"
          >
            <DialogueLog entries={entries} />
          </div>

          {/* Bottom: continue prompt, choices, or ending — pinned to the panel bottom. */}
          <div className="relative shrink-0 overflow-x-hidden px-6 pb-6 pt-2">
            {!allRevealed ? (
              <TornBubble>
                <button
                  type="button"
                  onClick={continueLine}
                  disabled={!!titleCard}
                  className="flex w-full items-center gap-2 px-5 py-4 text-left text-[#e9a16b] transition-colors hover:text-[#f2b483] disabled:opacity-30"
                >
                  <span className="text-xl leading-none">▸</span>
                  <span>Продолжить</span>
                </button>
              </TornBubble>
            ) : scene.ending ? (
              <TornBubble>
                <button
                  type="button"
                  onClick={onRestart}
                  className="w-full px-5 py-4 font-mono text-xs uppercase tracking-[0.2em] text-de-gold transition-colors hover:text-[#f2b483]"
                >
                  Начать заново
                </button>
              </TornBubble>
            ) : titleCard || passThrough || sceneBridge ? null : (
              <Choices
                choices={visibleChoices}
                skills={skills}
                onChoose={handleChoose}
              />
            )}
          </div>
        </div>
      </section>

      {pendingRoll && (
        <RollOverlay
          result={pendingRoll.result}
          skill={pendingRoll.choice.check!.skill}
          onDone={resolvePendingRoll}
        />
      )}

      {titleCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black px-6">
          <h2
            key={titleGenRef.current}
            className="de-chapter text-center text-3xl uppercase leading-[1.5] tracking-[0.3em] text-de-gold sm:text-4xl"
            onAnimationEnd={() => {
              const gen = titleGenRef.current;
              setTitleCard((cur) => (cur && gen === titleGenRef.current ? null : cur));
            }}
          >
            {titleCard.map((line, i) => (
              <span key={i}>
                {line}
                {i < titleCard.length - 1 && <br />}
              </span>
            ))}
          </h2>
        </div>
      )}
    </main>
  );
}
