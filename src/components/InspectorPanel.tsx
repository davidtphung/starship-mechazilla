"use client";

import { getSystem } from "@/data/systems";
import { useSceneStore } from "@/lib/store";
import { SwitchHud } from "@/components/ui/SwitchHud";

export function InspectorPanel() {
  const selected = useSceneStore((s) => s.selected);
  const autoRotate = useSceneStore((s) => s.autoRotate);
  const showLabels = useSceneStore((s) => s.showLabels);
  const showGrid = useSceneStore((s) => s.showGrid);
  const quality = useSceneStore((s) => s.quality);
  const chopsticksOpen = useSceneStore((s) => s.chopsticksOpen);
  const carriageHeight = useSceneStore((s) => s.carriageHeight);
  const setAutoRotate = useSceneStore((s) => s.setAutoRotate);
  const setShowLabels = useSceneStore((s) => s.setShowLabels);
  const setShowGrid = useSceneStore((s) => s.setShowGrid);
  const setQuality = useSceneStore((s) => s.setQuality);
  const setChopsticksOpen = useSceneStore((s) => s.setChopsticksOpen);
  const setCarriageHeight = useSceneStore((s) => s.setCarriageHeight);

  const sys = getSystem(selected);

  return (
    <aside className="panel inspector glass" aria-label="Inspector">
      <div className="panel-heading">
        <p className="eyebrow">Inspector</p>
        <h2>{sys.label}</h2>
      </div>
      <p className="inspector-desc">{sys.description}</p>

      <dl className="spec-grid">
        {sys.specs.map((s) => (
          <div key={s.label} className="spec-row">
            <dt>{s.label}</dt>
            <dd className="font-mono">{s.value}</dd>
          </div>
        ))}
      </dl>

      <div className="inspector-section">
        <p className="section-title">
          Display <span>viewport</span>
        </p>
        <div className="switch-stack">
          <SwitchHud label="Auto-rotate" checked={autoRotate} onChange={setAutoRotate} />
          <SwitchHud label="Part labels" checked={showLabels} onChange={setShowLabels} />
          <SwitchHud label="Ground grid" checked={showGrid} onChange={setShowGrid} />
          <SwitchHud
            label="High quality"
            checked={quality === "high"}
            onChange={(v) => setQuality(v ? "high" : "medium")}
          />
        </div>
      </div>

      <div className="inspector-section">
        <p className="section-title">
          Mechazilla <span>live pose</span>
        </p>
        <label className="slider-field">
          <span>
            Chopsticks <span className="font-mono">{Math.round(chopsticksOpen * 100)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={chopsticksOpen}
            onChange={(e) => setChopsticksOpen(Number(e.target.value))}
          />
        </label>
        <label className="slider-field">
          <span>
            Carriage height <span className="font-mono">{Math.round(carriageHeight * 100)}%</span>
          </span>
          <input
            type="range"
            min={0.2}
            max={0.95}
            step={0.01}
            value={carriageHeight}
            onChange={(e) => setCarriageHeight(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="inspector-foot">
        <p>
          Technical concept · white studio · public-domain configuration cues only. Not affiliated with SpaceX.
        </p>
      </div>
    </aside>
  );
}
