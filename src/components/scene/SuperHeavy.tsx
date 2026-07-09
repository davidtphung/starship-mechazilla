"use client";

import { useMemo } from "react";
import { mats } from "@/lib/materials";
import {
  AccessHatch,
  BottleCluster,
  CatchHardpoint,
  GridFin,
  PanelSeams,
  RaptorEngine,
  VentPort,
  WeldBands,
} from "./detailParts";
import type { SystemId } from "@/data/systems";

const R = 4.5; // 9 m diameter → radius in scene units (1 unit ≈ 1 m)
const H = 71;

/** 33-engine layout: 20 outer + 10 mid + 3 center (public docs) */
function enginePositions(): { x: number; z: number; ring: number }[] {
  const pos: { x: number; z: number; ring: number }[] = [];
  // center 3
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
    pos.push({ x: Math.cos(a) * 0.95, z: Math.sin(a) * 0.95, ring: 0 });
  }
  // mid 10
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    pos.push({ x: Math.cos(a) * 2.35, z: Math.sin(a) * 2.35, ring: 1 });
  }
  // outer 20
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + Math.PI / 20;
    pos.push({ x: Math.cos(a) * 3.55, z: Math.sin(a) * 3.55, ring: 2 });
  }
  return pos;
}

type Props = {
  selected: SystemId;
  yOffset?: number;
  exploded?: number;
  section?: boolean;
};

export function SuperHeavy({ selected, yOffset = 0, exploded = 0, section = false }: Props) {
  const engines = useMemo(() => enginePositions(), []);
  const highlight =
    selected === "super-heavy" ||
    selected === "engines-sh" ||
    selected === "grid-fins" ||
    selected === "hot-stage" ||
    selected === "stack";

  const bodyMat = highlight && selected !== "stack" ? mats.stainless : mats.stainlessBrushed;
  const clip = section ? Math.PI : Math.PI * 2;

  return (
    <group position={[0, yOffset - exploded * 8, 0]}>
      {/* Main barrel */}
      <mesh position={[0, H / 2, 0]} material={bodyMat} castShadow receiveShadow>
        <cylinderGeometry args={[R, R, H, 64, 1, false, 0, clip]} />
      </mesh>
      {/* Inner dark for section view */}
      {section && (
        <mesh position={[0, H / 2, 0]} material={mats.structureDark}>
          <cylinderGeometry args={[R - 0.08, R - 0.08, H - 0.2, 48, 1, true]} />
        </mesh>
      )}

      <WeldBands radius={R} height={H} count={18} y0={0} />
      <PanelSeams radius={R} height={H} count={12} y0={0} />

      {/* Aft skirt flare / heat shield band */}
      <mesh position={[0, 1.2, 0]} material={mats.tileEdge} castShadow>
        <cylinderGeometry args={[R + 0.05, R + 0.12, 2.4, 48, 1, false, 0, clip]} />
      </mesh>

      {/* Raceway / stringer rails */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
        <mesh
          key={i}
          position={[Math.cos(a) * (R + 0.06), H * 0.45, Math.sin(a) * (R + 0.06)]}
          rotation={[0, -a, 0]}
          material={mats.stainlessDark}
          castShadow
        >
          <boxGeometry args={[0.18, H * 0.75, 0.12]} />
        </mesh>
      ))}

      {/* Hot-staging ring at top */}
      <group position={[0, H + 0.15 + (selected === "hot-stage" ? 0.5 : 0) * exploded, 0]}>
        <mesh material={selected === "hot-stage" ? mats.accentBlue : mats.structureDark} castShadow>
          <cylinderGeometry args={[R + 0.08, R + 0.05, 1.8, 48, 1, true]} />
        </mesh>
        {/* vent openings lattice */}
        {Array.from({ length: 24 }).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(a) * (R + 0.02), 0, Math.sin(a) * (R + 0.02)]}
              rotation={[0, -a, 0]}
              material={mats.structure}
            >
              <boxGeometry args={[0.35, 1.2, 0.08]} />
            </mesh>
          );
        })}
        <mesh position={[0, 0.95, 0]} material={mats.stainless} castShadow>
          <torusGeometry args={[R + 0.05, 0.1, 8, 48]} />
        </mesh>
        <mesh position={[0, -0.95, 0]} material={mats.stainless} castShadow>
          <torusGeometry args={[R + 0.05, 0.1, 8, 48]} />
        </mesh>
      </group>

      {/* Grid fins — near forward barrel */}
      {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
        <group
          key={i}
          position={[Math.cos(a) * (R + 0.35), H * 0.82, Math.sin(a) * (R + 0.35)]}
          rotation={[0, -a + Math.PI / 2, 0]}
        >
          <GridFin selected={selected === "grid-fins"} open={0} />
        </group>
      ))}

      {/* Catch hardpoints (side pins for chopsticks) */}
      {[Math.PI * 0.15, Math.PI * 0.85, Math.PI * 1.15, Math.PI * 1.85].map((a, i) => (
        <CatchHardpoint key={i} radius={R} y={H * 0.78} angle={a} />
      ))}

      {/* Hatches & vents */}
      <AccessHatch radius={R} y={H * 0.35} angle={0.4} />
      <AccessHatch radius={R} y={H * 0.55} angle={2.1} w={0.45} h={0.55} />
      <AccessHatch radius={R} y={H * 0.22} angle={4.0} />
      <VentPort radius={R} y={H * 0.12} angle={1.2} />
      <VentPort radius={R} y={H * 0.12} angle={1.2 + Math.PI} />
      <VentPort radius={R} y={H * 0.65} angle={0.8} size={0.14} />
      <VentPort radius={R} y={H * 0.48} angle={3.5} size={0.12} />

      <BottleCluster y={H * 0.28} radius={R} count={3} angle={Math.PI * 0.6} />
      <BottleCluster y={H * 0.6} radius={R} count={2} angle={Math.PI * 1.4} />

      {/* Thrust structure plate */}
      <mesh position={[0, 0.35, 0]} material={mats.structureDark} castShadow>
        <cylinderGeometry args={[R - 0.15, R - 0.2, 0.35, 48]} />
      </mesh>

      {/* 33 Raptors */}
      <group position={[0, selected === "engines-sh" ? -exploded * 2 : 0, 0]}>
        {engines.map((e, i) => (
          <group key={i} position={[e.x, -0.1, e.z]}>
            <RaptorEngine scale={e.ring === 0 ? 0.95 : e.ring === 1 ? 0.92 : 0.88} selected={selected === "engines-sh"} />
          </group>
        ))}
      </group>

      {/* Aft skirt external stringers */}
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * (R + 0.04), 0.9, Math.sin(a) * (R + 0.04)]}
            rotation={[0, -a, 0]}
            material={mats.structure}
          >
            <boxGeometry args={[0.06, 1.6, 0.05]} />
          </mesh>
        );
      })}

      {/* CH4 / LOX downcomer indication rings */}
      <mesh position={[0, H * 0.4, 0]} material={mats.weldBand}>
        <torusGeometry args={[R + 0.02, 0.04, 6, 48]} />
      </mesh>
      <mesh position={[0, H * 0.62, 0]} material={mats.weldBand}>
        <torusGeometry args={[R + 0.02, 0.04, 6, 48]} />
      </mesh>
    </group>
  );
}

export const SUPER_HEAVY_HEIGHT = H;
export const VEHICLE_RADIUS = R;
