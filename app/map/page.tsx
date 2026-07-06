"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import mermaid from "mermaid";
import { story } from "../game/story";
import { buildMermaid } from "../game/mapGraph";

export default function MapPage() {
  const [svg, setSvg] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: "dark",
      securityLevel: "loose",
      flowchart: { htmlLabels: true, curve: "basis", nodeSpacing: 45, rankSpacing: 60 },
      themeVariables: {
        fontFamily: "var(--font-mono), monospace",
        lineColor: "#6b6152",
      },
    });

    const def = buildMermaid(story);
    mermaid
      .render("story-map-svg", def)
      .then(({ svg }) => setSvg(svg))
      .catch((e) => setError(e instanceof Error ? e.message : String(e)));
  }, []);

  return (
    <main className="flex h-dvh flex-col bg-de-bg text-de-ink">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-de-line px-6 py-4">
        <div className="flex items-center gap-6">
          <h1 className="font-mono text-sm uppercase tracking-[0.3em] text-de-gold">
            Карта сюжета
          </h1>
          <Legend />
        </div>
        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            onClick={() => setZoom((z) => Math.max(0.3, z - 0.15))}
            className="border border-de-line px-3 py-1 hover:border-de-gold/60"
          >
            −
          </button>
          <span className="w-12 text-center text-de-ink/60">
            {Math.round(zoom * 100)}%
          </span>
          <button
            onClick={() => setZoom((z) => Math.min(3, z + 0.15))}
            className="border border-de-line px-3 py-1 hover:border-de-gold/60"
          >
            +
          </button>
          <button
            onClick={() => setZoom(1)}
            className="ml-2 border border-de-line px-3 py-1 hover:border-de-gold/60"
          >
            сброс
          </button>
          <Link
            href="/"
            className="ml-3 border border-de-gold/40 bg-de-gold/10 px-3 py-1 uppercase tracking-wider text-de-gold hover:bg-de-gold/20"
          >
            ← в игру
          </Link>
        </div>
      </header>

      <div className="de-scroll relative flex-1 overflow-auto p-8">
        {error && (
          <pre className="whitespace-pre-wrap font-mono text-sm text-[#cf6b6b]">
            Ошибка построения схемы:{"\n"}
            {error}
          </pre>
        )}
        {!error && !svg && (
          <p className="font-mono text-sm text-de-ink/50">Строю схему…</p>
        )}
        {svg && (
          <div
            className="origin-top-left transition-transform"
            style={{ transform: `scale(${zoom})` }}
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        )}
      </div>
    </main>
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-4 font-mono text-[0.7rem] text-de-ink/70">
      <Chip color="#c9a24b" label="старт" />
      <Chip color="#cf6b6b" label="концовка" />
      <Chip color="#8fc99a" label="успех проверки" />
      <Chip color="#cf6b6b" label="провал проверки" />
    </div>
  );
}

function Chip({ color, label }: { color: string; label: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span
        className="inline-block h-2.5 w-2.5 rounded-full"
        style={{ background: color }}
      />
      {label}
    </span>
  );
}
