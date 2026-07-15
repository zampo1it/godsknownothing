"use client";

import { useState } from "react";
import type { DebugStartOptions } from "../game/debug";
import type { Skills, Story } from "../game/types";
import { CharacterCreation } from "./CharacterCreation";
import { Game } from "./Game";

function ChapterTitle({ onDone }: { onDone: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <h1
        className="de-chapter text-center text-4xl uppercase leading-[1.4] tracking-[0.3em] text-de-gold sm:text-5xl"
        onAnimationEnd={onDone}
      >
        Глава 1.
        <br />
        Сегодня
      </h1>
    </div>
  );
}

export function GameRoot({ story }: { story: Story }) {
  const [skills, setSkills] = useState<Skills | null>(null);
  const [debugStart, setDebugStart] = useState<DebugStartOptions | undefined>();
  const [showTitle, setShowTitle] = useState(false);

  if (!skills) {
    return (
      <CharacterCreation
        title={story.title}
        onDone={(s, debug) => {
          setSkills(s);
          setDebugStart(debug);
          const skipTitle =
            debug != null && debug.sceneId !== story.start;
          setShowTitle(!skipTitle);
        }}
      />
    );
  }

  if (showTitle) {
    return <ChapterTitle onDone={() => setShowTitle(false)} />;
  }

  return (
    <Game
      story={story}
      initialSkills={skills}
      initialStart={debugStart}
      onRestart={() => {
        setSkills(null);
        setDebugStart(undefined);
        setShowTitle(false);
      }}
    />
  );
}