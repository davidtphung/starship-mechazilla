"use client";

import { create } from "zustand";
import type { SystemId, ViewMode } from "@/data/systems";

type SceneState = {
  selected: SystemId;
  viewMode: ViewMode;
  autoRotate: boolean;
  showLabels: boolean;
  showGrid: boolean;
  quality: "high" | "medium";
  chopsticksOpen: number;
  carriageHeight: number;
  setSelected: (id: SystemId) => void;
  setViewMode: (mode: ViewMode) => void;
  setAutoRotate: (v: boolean) => void;
  setShowLabels: (v: boolean) => void;
  setShowGrid: (v: boolean) => void;
  setQuality: (q: "high" | "medium") => void;
  setChopsticksOpen: (v: number) => void;
  setCarriageHeight: (v: number) => void;
};

export const useSceneStore = create<SceneState>((set) => ({
  selected: "stack",
  viewMode: "assembled",
  autoRotate: true,
  showLabels: true,
  showGrid: false,
  quality: "high",
  chopsticksOpen: 0.35,
  carriageHeight: 0.72,
  setSelected: (id) => set({ selected: id }),
  setViewMode: (mode) =>
    set((s) => {
      const next: Partial<SceneState> = { viewMode: mode };
      if (mode === "catch") {
        next.chopsticksOpen = 0.08;
        next.carriageHeight = 0.78;
        next.autoRotate = false;
      } else if (mode === "assembled") {
        next.chopsticksOpen = 0.35;
        next.carriageHeight = 0.72;
      } else if (mode === "exploded") {
        next.autoRotate = false;
      }
      return { ...s, ...next };
    }),
  setAutoRotate: (v) => set({ autoRotate: v }),
  setShowLabels: (v) => set({ showLabels: v }),
  setShowGrid: (v) => set({ showGrid: v }),
  setQuality: (q) => set({ quality: q }),
  setChopsticksOpen: (v) => set({ chopsticksOpen: v }),
  setCarriageHeight: (v) => set({ carriageHeight: v }),
}));
