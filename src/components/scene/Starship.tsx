"use client";

import { mats } from "@/lib/materials";
import {
  AccessHatch,
  PanelSeams,
  RaptorEngine,
  TileRegion,
  VentPort,
  WeldBands,
} from "./detailParts";
import type { SystemId } from "@/data/systems";
import { VEHICLE_RADIUS } from "./SuperHeavy";

const R = VEHICLE_RADIUS;
const H = 50;
const NOSE_H = 8.5;

type Props = {
  selected: SystemId;
  yOffset?: number;
  exploded?: number;
  section?: boolean;
};

function ShipFlap({
  side,
  aft,
  selected,
}: {
  side: 1 | -1;
  aft: boolean;
  selected: boolean;
}) {
  const w = aft ? 3.2 : 1.6;
  const h = aft ? 5.5 : 3.2;
  const t = 0.12;
  return (
    <group>
      {/* hinge fairing */}
      <mesh position={[0, 0, 0]} material={mats.stainlessDark} castShadow>
        <boxGeometry args={[0.45, aft ? 1.2 : 0.8, 0.55]} />
      </mesh>
      {/* actuator */}
      <mesh position={[side * 0.2, -0.4, 0.1]} rotation={[0, 0, side * 0.4]} material={mats.yellowSafety}>
        <cylinderGeometry args={[0.06, 0.06, 0.9, 8]} />
      </mesh>
      {/* flap body — slight dihedral */}
      <group position={[side * (w * 0.45), aft ? -0.3 : 0.2, 0]} rotation={[0.08, 0, side * (aft ? 0.35 : 0.55)]}>
        <mesh material={selected ? mats.accentBlue : mats.stainlessBrushed} castShadow>
          <boxGeometry args={[w, h, t]} />
        </mesh>
        {/* windward tile strip on flap */}
        <mesh position={[0, 0, t * 0.6]} material={mats.tile}>
          <boxGeometry args={[w * 0.92, h * 0.92, 0.03]} />
        </mesh>
        {/* edge spar */}
        <mesh position={[side * (w * 0.48), 0, 0]} material={mats.structureDark}>
          <boxGeometry args={[0.08, h * 0.95, t * 1.4]} />
        </mesh>
      </group>
    </group>
  );
}

export function Starship({ selected, yOffset = 0, exploded = 0, section = false }: Props) {
  const highlight =
    selected === "starship" ||
    selected === "engines-ss" ||
    selected === "flaps" ||
    selected === "tiles" ||
    selected === "stack";
  const bodyMat = highlight && selected !== "stack" ? mats.stainless : mats.stainlessBrushed;
  const clip = section ? Math.PI : Math.PI * 2;
  const tileHighlight = selected === "tiles";

  return (
    <group position={[0, yOffset + exploded * 12, 0]}>
      {/* Main barrel */}
      <mesh position={[0, H / 2, 0]} material={bodyMat} castShadow receiveShadow>
        <cylinderGeometry args={[R, R, H, 64, 1, false, 0, clip]} />
      </mesh>

      {section && (
        <mesh position={[0, H / 2, 0]} material={mats.structureDark}>
          <cylinderGeometry args={[R - 0.08, R - 0.08, H - 0.2, 48, 1, true]} />
        </mesh>
      )}

      <WeldBands radius={R} height={H} count={14} y0={0} />
      <PanelSeams radius={R} height={H} count={10} y0={0} />

      {/* Nose cone / payload bay ogive approximation */}
      <mesh position={[0, H + NOSE_H * 0.35, 0]} material={bodyMat} castShadow>
        <cylinderGeometry args={[0.35, R, NOSE_H * 0.9, 48, 1, false, 0, clip]} />
      </mesh>
      <mesh position={[0, H + NOSE_H * 0.85, 0]} material={bodyMat} castShadow>
        <sphereGeometry args={[0.55, 24, 16, 0, clip, 0, Math.PI / 2]} />
      </mesh>

      {/* Windward thermal tiles — black hex-like patches */}
      <group>
        <TileRegion
          radius={R}
          y0={2}
          height={H - 4}
          angleSpan={Math.PI * 0.92}
          angle0={-Math.PI * 0.46}
          density={tileHighlight ? 1.15 : 1}
        />
        {/* nose tiles */}
        <TileRegion radius={R * 0.7} y0={H + 1} height={NOSE_H * 0.55} angleSpan={Math.PI * 0.85} density={1.1} />
      </group>

      {/* Leeward stainless left bare — subtle darker strip opposite tiles for contrast */}
      <mesh position={[0, H / 2, 0]} rotation={[0, Math.PI, 0]} material={mats.stainless} castShadow>
        <cylinderGeometry args={[R + 0.005, R + 0.005, H * 0.98, 32, 1, true, -0.4, 0.8]} />
      </mesh>

      {/* Forward flaps (canards) */}
      <group position={[R * 0.15, H * 0.78, 0]}>
        <group position={[0, 0, R * 0.92]} rotation={[0, 0, 0]}>
          <ShipFlap side={1} aft={false} selected={selected === "flaps"} />
        </group>
        <group position={[0, 0, -R * 0.92]} rotation={[0, Math.PI, 0]}>
          <ShipFlap side={-1} aft={false} selected={selected === "flaps"} />
        </group>
      </group>
      {/* better placement: flaps on sides of forward barrel */}
      <group position={[0, H * 0.8, 0]}>
        {[Math.PI * 0.5, -Math.PI * 0.5].map((a, i) => (
          <group key={i} position={[Math.cos(a) * (R + 0.1), 0, Math.sin(a) * (R + 0.1)]} rotation={[0, -a, 0]}>
            <ShipFlap side={i === 0 ? 1 : -1} aft={false} selected={selected === "flaps"} />
          </group>
        ))}
      </group>

      {/* Aft flaps */}
      <group position={[0, H * 0.18, 0]}>
        {[Math.PI * 0.5, -Math.PI * 0.5].map((a, i) => (
          <group key={i} position={[Math.cos(a) * (R + 0.15), 0, Math.sin(a) * (R + 0.15)]} rotation={[0, -a, 0]}>
            <ShipFlap side={i === 0 ? 1 : -1} aft={true} selected={selected === "flaps"} />
          </group>
        ))}
      </group>

      {/* Aft skirt / engine bay fairing */}
      <mesh position={[0, 1.0, 0]} material={mats.tileEdge} castShadow>
        <cylinderGeometry args={[R + 0.06, R + 0.1, 2.0, 48, 1, false, 0, clip]} />
      </mesh>

      {/* Pez / door hint — rectangular outline mid leeward */}
      <mesh
        position={[Math.cos(Math.PI) * (R + 0.03), H * 0.55, Math.sin(Math.PI) * (R + 0.03)]}
        rotation={[0, 0, 0]}
        material={mats.stainlessDark}
      >
        <boxGeometry args={[0.05, 2.8, 1.6]} />
      </mesh>

      <AccessHatch radius={R} y={H * 0.4} angle={0.9} />
      <AccessHatch radius={R} y={H * 0.25} angle={2.8} w={0.4} h={0.5} />
      <VentPort radius={R} y={H * 0.12} angle={1.5} />
      <VentPort radius={R} y={H * 0.7} angle={3.8} size={0.13} />
      <VentPort radius={R} y={H * 0.9} angle={0.3} size={0.1} />

      {/* Header tank / downcomer ring cues */}
      <mesh position={[0, H * 0.72, 0]} material={mats.weldBand}>
        <torusGeometry args={[R + 0.02, 0.035, 6, 48]} />
      </mesh>

      {/* Thrust structure */}
      <mesh position={[0, 0.4, 0]} material={mats.structureDark} castShadow>
        <cylinderGeometry args={[R - 0.2, R - 0.25, 0.3, 32]} />
      </mesh>

      {/* 3 sea-level Raptors — triangle center */}
      <group position={[0, selected === "engines-ss" ? -exploded * 1.5 : 0, 0]}>
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2 - Math.PI / 2;
          return (
            <group key={`sl${i}`} position={[Math.cos(a) * 1.15, -0.05, Math.sin(a) * 1.15]}>
              <RaptorEngine scale={0.95} vacuum={false} selected={selected === "engines-ss"} />
            </group>
          );
        })}
        {/* 3 vacuum Raptors — outer */}
        {[0, 1, 2].map((i) => {
          const a = (i / 3) * Math.PI * 2 - Math.PI / 2 + Math.PI / 3;
          return (
            <group key={`vac${i}`} position={[Math.cos(a) * 2.85, 0.35, Math.sin(a) * 2.85]}>
              <RaptorEngine scale={1} vacuum selected={selected === "engines-ss"} />
            </group>
          );
        })}
      </group>

      {/* Forward RCS thruster pods */}
      {[0.2, 1.2, 2.2, 3.4].map((a, i) => (
        <mesh
          key={i}
          position={[Math.cos(a) * (R + 0.12), H + 1.5, Math.sin(a) * (R + 0.12)]}
          material={mats.structureDark}
          castShadow
        >
          <boxGeometry args={[0.25, 0.35, 0.2]} />
        </mesh>
      ))}
    </group>
  );
}

export const STARSHIP_HEIGHT = H + NOSE_H;
export const STARSHIP_BODY_H = H;
