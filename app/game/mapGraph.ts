import type { Story } from "./types";
import { SKILLS } from "./skills";

const SUCCESS_COLOR = "#8fc99a";
const FAILURE_COLOR = "#cf6b6b";
const PLAIN_COLOR = "#c9a24b";

/** Make a string safe to embed inside a Mermaid quoted label. */
function clean(text: string, max = 46): string {
  let t = text
    .replace(/"/g, "'")
    .replace(/[\r\n]+/g, " ")
    .replace(/[{}|[\]]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (t.length > max) t = t.slice(0, max - 1).trimEnd() + "…";
  return t;
}

/** Build a Mermaid `flowchart` definition straight from the story data. */
export function buildMermaid(story: Story): string {
  const nodes: string[] = [];
  const edges: string[] = [];
  const linkStyles: string[] = [];
  let link = 0;

  for (const scene of Object.values(story.scenes)) {
    // Node label: the decisions the player makes in this scene, numbered so
    // the edges can reference them compactly.
    let label = `<b>${scene.id}</b>`;
    if (scene.choices.length === 0) {
      label += `<br/>${scene.ending ? "— концовка —" : clean(scene.location ?? "продолжение", 44)}`;
    } else {
      scene.choices.forEach((choice, i) => {
        const n = i + 1;
        if (choice.check) {
          const sk = SKILLS[choice.check.skill].name;
          label += `<br/>${n}. (${sk} ${choice.check.difficulty}+) ${clean(choice.text)}`;
        } else {
          label += `<br/>${n}. ${clean(choice.text)}`;
        }
      });
    }
    nodes.push(`  ${scene.id}["${label}"]`);

    scene.choices.forEach((choice, i) => {
      const n = i + 1;
      if (choice.check) {
        const c = choice.check;
        edges.push(`  ${scene.id} -.->|"${n} ✓ успех"| ${c.onSuccess}`);
        linkStyles.push(`  linkStyle ${link++} stroke:${SUCCESS_COLOR},stroke-width:2px`);
        edges.push(`  ${scene.id} -.->|"${n} ✗ провал"| ${c.onFailure}`);
        linkStyles.push(`  linkStyle ${link++} stroke:${FAILURE_COLOR},stroke-width:2px`);
      } else if (choice.next) {
        edges.push(`  ${scene.id} -->|"${n}"| ${choice.next}`);
        linkStyles.push(`  linkStyle ${link++} stroke:${PLAIN_COLOR},stroke-width:1.5px`);
      }
    });
  }

  const all = Object.values(story.scenes);
  const endings = all.filter((s) => s.ending).map((s) => s.id);
  const plain = all
    .map((s) => s.id)
    .filter((id) => id !== story.start && !endings.includes(id));

  const classes = [
    "  classDef start fill:#3a2f12,stroke:#c9a24b,stroke-width:2px,color:#f3e9cf;",
    "  classDef ending fill:#3a1414,stroke:#cf6b6b,stroke-width:2px,color:#f3d6d6;",
    "  classDef scene fill:#16121d,stroke:#5a4f3a,color:#e9e2d0;",
  ];
  if (plain.length) classes.push(`  class ${plain.join(",")} scene;`);
  classes.push(`  class ${story.start} start;`);
  if (endings.length) classes.push(`  class ${endings.join(",")} ending;`);

  return [
    "flowchart TD",
    ...nodes,
    ...edges,
    ...classes,
    ...linkStyles,
  ].join("\n");
}
