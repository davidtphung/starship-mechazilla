"use client";

import dynamic from "next/dynamic";
import { AppHeader } from "@/components/AppHeader";
import { SystemTree } from "@/components/SystemTree";
import { InspectorPanel } from "@/components/InspectorPanel";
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
    <div className="app-shell">
      <a className="skip-link" href="#systems">
        Skip to systems
      </a>

      <AppHeader selectedLabel={sys.short} selectedName={sys.label} />

      <div className="app-body">
        <SystemTree />

        <main className="viewport" aria-label="3D launch complex">
          <div className="viewport-canvas">
            <LaunchScene />
          </div>
        </main>

        <InspectorPanel />
      </div>
    </div>
  );
}
