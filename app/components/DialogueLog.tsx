"use client";

import { useEffect, useRef } from "react";
import type { LogLine } from "../game/types";
import { voiceColor, voiceName } from "../game/voices";

export interface LogEntry extends LogLine {
  key: string;
  /** Resolved passive-check result (computed against the player's stats). */
  passive?: { need: number; have: number; success: boolean };
}

const BUBBLE_BG = "/scenes/oneDialogeBackground.png";

export function DialogueLog({ entries }: { entries: LogEntry[] }) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [entries.length]);

  return (
    <div className="space-y-5">
      {entries.map((entry) => (
        <Bubble key={entry.key}>
          <LogLineContent entry={entry} />
        </Bubble>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}

/** Each line sits on the torn grunge "cloud" backdrop. */
function Bubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="de-fade-in relative px-8 py-7">
      {/* Background layer: mirrored horizontally and bleeding past the left edge. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 -right-8 -top-3 -bottom-3 bg-center"
        style={{
          backgroundImage: `url('${BUBBLE_BG}')`,
          backgroundSize: "100% 100%",
          transform: "scaleX(-1)",
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

function LogLineContent({ entry }: { entry: LogEntry }) {
  const { tone = "narration", speaker, text } = entry;

  if (tone === "system") {
    return (
      <p className="text-center font-mono text-xs uppercase tracking-[0.3em] text-de-gold">
        {text}
      </p>
    );
  }

  if (tone === "check") {
    return (
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-de-ink/70">
        {text}
      </p>
    );
  }

  if (tone === "skill") {
    const color = voiceColor(speaker) ?? "#c9a24b";
    const name = voiceName(speaker) ?? String(speaker ?? "").toUpperCase();
    const passive = entry.passive;
    return (
      <div className="leading-relaxed" style={{ color }}>
        <p className="font-mono text-[0.7em] uppercase tracking-[0.2em]">
          {name}
          {passive && (
            <>
              {" "}
              <span style={{ color: passive.success ? "#8fc99a" : "#cf6b6b" }}>
                [{passive.success ? "УСПЕХ" : "ПРОВАЛ"}]
              </span>{" "}
              <span className="text-[0.85em] normal-case tracking-normal text-de-ink/40">
                (Необходимо: {passive.need}. У вас: {passive.have})
              </span>
            </>
          )}
        </p>
        <p className="mt-1 opacity-95">{text}</p>
      </div>
    );
  }

  if (tone === "speech") {
    return (
      <p className="leading-relaxed text-de-ink">
        {speaker && (
          <span className="mr-2 font-mono text-[0.7em] uppercase tracking-[0.15em] text-de-gold">
            {String(speaker)}
          </span>
        )}
        <span className="italic">{text}</span>
      </p>
    );
  }

  // narration
  return <p className="leading-relaxed text-de-ink/85">{text}</p>;
}
