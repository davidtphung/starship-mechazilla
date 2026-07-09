"use client";

import { Rocket, Layers, Radio } from "lucide-react";

type Props = {
  partCount: number;
  selectedLabel: string;
};

export function AppHeader({ partCount, selectedLabel }: Props) {
  return (
    <header className="globe-header glass" aria-label="Site header">
      <div className="globe-header-inner">
        <div className="globe-brand">
          <Rocket size={16} aria-hidden="true" />
          <span>Starbase Pad</span>
        </div>

        <nav className="globe-pill-nav" aria-label="Primary">
          <span className="pill-nav-item active" aria-current="page">
            Assembly
          </span>
          <span className="pill-nav-item">Systems</span>
          <span className="pill-nav-item">Catch</span>
        </nav>

        <div className="globe-header-actions">
          <div className="globe-header-meta" aria-label="Selected system">
            <Layers size={13} aria-hidden="true" />
            <span className="font-mono">{selectedLabel}</span>
            <span className="meta-label">focus</span>
          </div>
          <div className="globe-header-meta globe-header-meta-muted" aria-label="Detail density">
            <Radio size={13} aria-hidden="true" />
            <span className="font-mono">{partCount.toLocaleString("en-US")}+</span>
            <span className="meta-label">parts</span>
          </div>
        </div>
      </div>
    </header>
  );
}
