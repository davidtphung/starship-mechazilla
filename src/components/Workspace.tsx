"use client";

import dynamic from "next/dynamic";
import { AppHeader } from "@/components/AppHeader";
import { SystemTree } from "@/components/SystemTree";
import { InspectorPanel } from "@/components/InspectorPanel";
import { ViewTray } from "@/components/ViewTray";
import { useSceneStore } from "@/lib/store";
import { getSystem } from "@/data/systems";

const LaunchScene = dynamic(
  () => import("@/components/scene/LaunchScene").then((m) => m.LaunchScene),
  {
    ssr: false,
    loading: () => (
      <div className="scene-root scene-loading">
        <div className="scene-loader">
          <div className="scene-loader-spin" />
          <span>Initializing WebGL scene…</span>
        </div>
      </div>
    ),
  }
);

export function Workspace() {
  const selected = useSceneStore((s) => s.selected);
  const sys = getSystem(selected);

  return (
    <div className="globe-app">
      <a className="skip-link" href="#systems">
        Skip to systems
      </a>

      <AppHeader partCount={2400} selectedLabel={sys.short} />

      <section className="globe-stage" aria-label="3D launch complex workspace">
        <div className="globe-canvas" aria-hidden="true">
          <LaunchScene />
        </div>

        <div className="stage-overlay">
          <div className="stage-summary">
            <p className="eyebrow">Orbital launch complex</p>
            <h2>Mechazilla + Starship</h2>
            <p>
              Ultra-detailed technical assembly: Super Heavy, Ship, OLIT catch tower, OLM, and GSE — built as
              dense procedural hardware for a studio concept render.
            </p>
          </div>

          <div className="stage-stats" aria-label="Key metrics">
            <div>
              <span>Stack</span>
              <strong className="font-mono">~121 m</strong>
            </div>
            <div>
              <span>Booster</span>
              <strong className="font-mono">33 R</strong>
            </div>
            <div>
              <span>Ship</span>
              <strong className="font-mono">6 R</strong>
            </div>
            <div>
              <span>Tower</span>
              <strong className="font-mono">OLIT</strong>
            </div>
          </div>
        </div>

        <div className="stage-panels">
          <div id="systems">
            <SystemTree />
          </div>
          <InspectorPanel />
        </div>

        <ViewTray />
      </section>
    </div>
  );
}
