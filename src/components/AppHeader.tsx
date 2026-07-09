"use client";

import { Rocket } from "lucide-react";
import { VIEW_MODES, type ViewMode } from "@/data/systems";
import { useSceneStore } from "@/lib/store";
import { SegmentedControl } from "@/components/ui/SegmentedControl";

type Props = {
  selectedLabel: string;
  selectedName: string;
};

export function AppHeader({ selectedLabel, selectedName }: Props) {
  const viewMode = useSceneStore((s) => s.viewMode);
  const setViewMode = useSceneStore((s) => s.setViewMode);

  return (
    <header className="app-header" aria-label="Site header">
      <div className="app-header-brand">
        <Rocket size={16} aria-hidden="true" />
        <span>Starbase Pad</span>
      </div>

      <div className="app-header-center">
        <SegmentedControl<ViewMode>
          ariaLabel="View mode"
          value={viewMode}
          onChange={setViewMode}
          options={VIEW_MODES.map((m) => ({ id: m.id, label: m.label }))}
        />
      </div>

      <div className="app-header-focus" aria-label="Focused system">
        <span className="font-mono focus-code">{selectedLabel}</span>
        <span className="focus-name">{selectedName}</span>
      </div>
    </header>
  );
}
