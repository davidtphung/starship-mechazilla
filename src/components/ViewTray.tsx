"use client";

import { VIEW_MODES, type ViewMode } from "@/data/systems";
import { useSceneStore } from "@/lib/store";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Chip } from "@/components/ui/Chip";

export function ViewTray() {
  const viewMode = useSceneStore((s) => s.viewMode);
  const setViewMode = useSceneStore((s) => s.setViewMode);
  const setSelected = useSceneStore((s) => s.setSelected);

  return (
    <div className="view-tray glass" aria-label="View modes">
      <div className="view-tray-main">
        <p className="eyebrow">View mode</p>
        <SegmentedControl<ViewMode>
          ariaLabel="Assembly view mode"
          value={viewMode}
          onChange={setViewMode}
          options={VIEW_MODES.map((m) => ({ id: m.id, label: m.label }))}
        />
        <p className="view-hint">{VIEW_MODES.find((m) => m.id === viewMode)?.hint}</p>
      </div>
      <div className="view-tray-chips">
        <Chip onClick={() => setSelected("stack")}>Full stack</Chip>
        <Chip onClick={() => setSelected("chopsticks")}>Chopsticks</Chip>
        <Chip onClick={() => setSelected("engines-sh")}>33 Raptors</Chip>
        <Chip onClick={() => setSelected("tiles")}>TPS tiles</Chip>
        <Chip onClick={() => setSelected("qd-arm")}>QD arm</Chip>
        <Chip onClick={() => setViewMode("catch")}>Catch pose</Chip>
      </div>
    </div>
  );
}
