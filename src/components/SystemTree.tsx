"use client";

import { clsx } from "clsx";
import { SYSTEMS, type SystemId } from "@/data/systems";
import { useSceneStore } from "@/lib/store";

const ORDER: SystemId[] = [
  "stack",
  "super-heavy",
  "engines-sh",
  "grid-fins",
  "hot-stage",
  "starship",
  "engines-ss",
  "flaps",
  "tiles",
  "mechazilla",
  "chopsticks",
  "qd-arm",
  "olm",
  "gse",
];

export function SystemTree() {
  const selected = useSceneStore((s) => s.selected);
  const setSelected = useSceneStore((s) => s.setSelected);

  return (
    <aside className="panel system-tree glass" aria-label="System tree">
      <div className="panel-heading">
        <p className="eyebrow">Vehicle &amp; Pad</p>
        <h1>Systems</h1>
      </div>
      <p className="panel-lede">
        Select a subsystem to focus the technical model. Geometry follows public Starbase / flight-vehicle
        documentation — no logos, studio concept render.
      </p>
      <ul className="system-list">
        {ORDER.map((id) => {
          const node = SYSTEMS.find((s) => s.id === id)!;
          const child = Boolean(node.parent);
          return (
            <li key={id}>
              <button
                type="button"
                className={clsx("system-row", selected === id && "active", child && "child")}
                onClick={() => setSelected(id)}
              >
                <span className="system-short font-mono">{node.short}</span>
                <span className="system-label">{node.label}</span>
                <span className={clsx("system-cat", node.category)}>{node.category}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
