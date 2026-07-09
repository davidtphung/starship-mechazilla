"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { mats } from "@/lib/materials";

/** Circumferential weld bands on stainless barrels */
export function WeldBands({
  radius,
  height,
  count = 12,
  y0 = 0,
}: {
  radius: number;
  height: number;
  count?: number;
  y0?: number;
}) {
  const bands = useMemo(() => {
    const arr: number[] = [];
    for (let i = 1; i < count; i++) arr.push(y0 + (height * i) / count);
    return arr;
  }, [height, count, y0]);

  return (
    <group>
      {bands.map((y, i) => (
        <mesh key={i} position={[0, y, 0]} material={mats.weldBand} castShadow receiveShadow>
          <torusGeometry args={[radius + 0.012, 0.018, 8, 64]} />
        </mesh>
      ))}
    </group>
  );
}

/** Vertical panel seams */
export function PanelSeams({
  radius,
  height,
  count = 8,
  y0 = 0,
}: {
  radius: number;
  height: number;
  count?: number;
  y0?: number;
}) {
  return (
    <group>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * (radius + 0.008), y0 + height / 2, Math.sin(a) * (radius + 0.008)]}
            rotation={[0, -a, 0]}
            material={mats.stainlessDark}
          >
            <boxGeometry args={[0.012, height * 0.98, 0.02]} />
          </mesh>
        );
      })}
    </group>
  );
}

/** Access hatch on barrel */
export function AccessHatch({
  radius,
  y,
  angle = 0,
  w = 0.55,
  h = 0.7,
}: {
  radius: number;
  y: number;
  angle?: number;
  w?: number;
  h?: number;
}) {
  return (
    <group position={[0, y, 0]} rotation={[0, angle, 0]}>
      <mesh position={[radius + 0.02, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={mats.stainlessDark} castShadow>
        <boxGeometry args={[0.04, h, w]} />
      </mesh>
      {/* hinges */}
      {[-h * 0.28, h * 0.28].map((dy, i) => (
        <mesh key={i} position={[radius + 0.04, dy, w * 0.38]} material={mats.structure}>
          <boxGeometry args={[0.06, 0.06, 0.08]} />
        </mesh>
      ))}
      {/* latch */}
      <mesh position={[radius + 0.05, 0, -w * 0.32]} material={mats.yellowSafety}>
        <boxGeometry args={[0.05, 0.1, 0.08]} />
      </mesh>
    </group>
  );
}

/** Small COPV / bottle cluster */
export function BottleCluster({ y, radius, count = 4, angle = 0 }: { y: number; radius: number; count?: number; angle?: number }) {
  return (
    <group position={[0, y, 0]} rotation={[0, angle, 0]}>
      {Array.from({ length: count }).map((_, i) => {
        const a = (i / count) * Math.PI * 0.5 - Math.PI * 0.25;
        const r = radius + 0.35;
        return (
          <group key={i} position={[Math.cos(a) * r, 0, Math.sin(a) * r]}>
            <mesh material={mats.stainless} castShadow>
              <cylinderGeometry args={[0.12, 0.12, 0.9, 12]} />
            </mesh>
            <mesh position={[0, 0.5, 0]} material={mats.structure}>
              <sphereGeometry args={[0.12, 10, 8]} />
            </mesh>
            <mesh position={[0, -0.5, 0]} material={mats.structureDark}>
              <cylinderGeometry args={[0.08, 0.1, 0.1, 8]} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

/** Vent / fairing protrusion */
export function VentPort({ radius, y, angle = 0, size = 0.18 }: { radius: number; y: number; angle?: number; size?: number }) {
  return (
    <group position={[0, y, 0]} rotation={[0, angle, 0]}>
      <mesh position={[radius + size * 0.4, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.structureDark} castShadow>
        <cylinderGeometry args={[size, size * 0.85, size * 0.9, 12]} />
      </mesh>
      <mesh position={[radius + size * 0.85, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.stainlessDark}>
        <torusGeometry args={[size * 0.55, 0.025, 6, 16]} />
      </mesh>
    </group>
  );
}

/** Raptor-style engine bell */
export function RaptorEngine({
  scale = 1,
  vacuum = false,
  selected = false,
}: {
  scale?: number;
  vacuum?: boolean;
  selected?: boolean;
}) {
  const bellH = vacuum ? 2.4 : 1.55;
  const bellR = vacuum ? 1.15 : 0.72;
  const throatR = vacuum ? 0.28 : 0.32;

  return (
    <group scale={scale}>
      {/* nozzle bell */}
      <mesh position={[0, -bellH * 0.45, 0]} material={selected ? mats.accentBlue : mats.engineBell} castShadow>
        <cylinderGeometry args={[bellR, throatR * 1.1, bellH, 24, 1, true]} />
      </mesh>
      {/* inner dark */}
      <mesh position={[0, -bellH * 0.45, 0]} material={mats.engineInner}>
        <cylinderGeometry args={[bellR * 0.92, throatR, bellH * 0.98, 20, 1, true]} />
      </mesh>
      {/* throat / combustion chamber stub */}
      <mesh position={[0, 0.15, 0]} material={mats.engineCopper} castShadow>
        <cylinderGeometry args={[throatR * 1.15, throatR * 1.05, 0.45, 16]} />
      </mesh>
      {/* turbopump housing */}
      <mesh position={[0, 0.55, 0]} material={mats.stainlessDark} castShadow>
        <cylinderGeometry args={[0.38, 0.42, 0.55, 14]} />
      </mesh>
      {/* gimbal ring */}
      <mesh position={[0, 0.35, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.structure}>
        <torusGeometry args={[0.48, 0.04, 6, 24]} />
      </mesh>
      {/* feedline stubs */}
      {[-1, 1].map((s, i) => (
        <mesh key={i} position={[s * 0.28, 0.72, 0.1]} rotation={[0.3, 0, s * 0.4]} material={mats.pipe}>
          <cylinderGeometry args={[0.05, 0.05, 0.55, 8]} />
        </mesh>
      ))}
      {/* actuator */}
      <mesh position={[0.42, 0.2, 0]} rotation={[0, 0, 0.5]} material={mats.yellowSafety}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 8]} />
      </mesh>
    </group>
  );
}

/** Titanium lattice grid fin */
export function GridFin({ open = 0, selected = false }: { open?: number; selected?: boolean }) {
  const cells = 6;
  const size = 2.2;
  const depth = 0.55;
  const bar = 0.045;
  const mat = selected ? mats.accentBlue : mats.gridFin;

  return (
    <group rotation={[0, 0, open * 0.15]}>
      {/* hinge block */}
      <mesh position={[0, 0, 0]} material={mats.structureDark} castShadow>
        <boxGeometry args={[0.55, 0.7, 0.55]} />
      </mesh>
      {/* actuator fairing */}
      <mesh position={[-0.15, -0.55, 0]} material={mats.stainlessDark} castShadow>
        <boxGeometry args={[0.35, 0.5, 0.35]} />
      </mesh>
      {/* fin plate frame */}
      <group position={[0, size * 0.48, 0]}>
        {/* outer rim */}
        <mesh material={mat} castShadow>
          <boxGeometry args={[size, size * 0.95, bar * 1.2]} />
        </mesh>
        {/* lattice bars X */}
        {Array.from({ length: cells + 1 }).map((_, i) => {
          const x = -size / 2 + (i / cells) * size;
          return (
            <mesh key={`x${i}`} position={[x, 0, 0]} material={mat}>
              <boxGeometry args={[bar, size * 0.92, depth]} />
            </mesh>
          );
        })}
        {/* lattice bars Y */}
        {Array.from({ length: cells + 1 }).map((_, i) => {
          const y = -size * 0.45 + (i / cells) * size * 0.9;
          return (
            <mesh key={`y${i}`} position={[0, y, 0]} material={mat}>
              <boxGeometry args={[size * 0.96, bar, depth]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}

/** Hex thermal tile patch on a cylindrical sector */
export function TileRegion({
  radius,
  y0,
  height,
  angleSpan = Math.PI * 0.95,
  angle0 = -angleSpan / 2,
  density = 1,
}: {
  radius: number;
  y0: number;
  height: number;
  angleSpan?: number;
  angle0?: number;
  density?: number;
}) {
  const tiles = useMemo(() => {
    const list: { x: number; y: number; z: number; ry: number }[] = [];
    const tileH = 0.28 / density;
    const tileW = 0.32 / density;
    const rows = Math.floor(height / tileH);
    for (let row = 0; row < rows; row++) {
      const y = y0 + tileH * 0.5 + row * tileH;
      const circ = radius * angleSpan;
      const cols = Math.floor(circ / tileW);
      const offset = row % 2 === 0 ? 0 : tileW * 0.5;
      for (let col = 0; col < cols; col++) {
        const t = (col * tileW + offset) / (radius);
        if (t > angleSpan) continue;
        const a = angle0 + t;
        list.push({
          x: Math.cos(a) * (radius + 0.015),
          y,
          z: Math.sin(a) * (radius + 0.015),
          ry: -a + Math.PI / 2,
        });
      }
    }
    return list;
  }, [radius, y0, height, angleSpan, angle0, density]);

  return (
    <group>
      {tiles.map((t, i) => (
        <mesh key={i} position={[t.x, t.y, t.z]} rotation={[0, t.ry, 0]} material={mats.tile} castShadow>
          <boxGeometry args={[0.3 / density, 0.26 / density, 0.035]} />
        </mesh>
      ))}
    </group>
  );
}

/** Catch hardpoint / pin on booster */
export function CatchHardpoint({ radius, y, angle }: { radius: number; y: number; angle: number }) {
  return (
    <group position={[0, y, 0]} rotation={[0, angle, 0]}>
      <mesh position={[radius + 0.15, 0, 0]} material={mats.structureDark} castShadow>
        <boxGeometry args={[0.35, 0.9, 0.7]} />
      </mesh>
      <mesh position={[radius + 0.38, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.stainless} castShadow>
        <cylinderGeometry args={[0.12, 0.12, 0.45, 12]} />
      </mesh>
      <mesh position={[radius + 0.55, 0, 0]} material={mats.yellowSafety}>
        <boxGeometry args={[0.12, 0.35, 0.35]} />
      </mesh>
    </group>
  );
}

/** Stringer / ring frame piece for truss */
export function TrussBay({
  width,
  height,
  depth,
  material = mats.structure,
}: {
  width: number;
  height: number;
  depth: number;
  material?: THREE.Material;
}) {
  const t = 0.08;
  return (
    <group>
      {/* verticals */}
      {[
        [-width / 2, 0, -depth / 2],
        [width / 2, 0, -depth / 2],
        [-width / 2, 0, depth / 2],
        [width / 2, 0, depth / 2],
      ].map((p, i) => (
        <mesh key={`v${i}`} position={p as [number, number, number]} material={material} castShadow>
          <boxGeometry args={[t, height, t]} />
        </mesh>
      ))}
      {/* horizontals top/bottom */}
      {[height / 2, -height / 2].map((y, yi) => (
        <group key={`h${yi}`} position={[0, y, 0]}>
          {[
            [0, 0, -depth / 2, width, t, t],
            [0, 0, depth / 2, width, t, t],
            [-width / 2, 0, 0, t, t, depth],
            [width / 2, 0, 0, t, t, depth],
          ].map((d, i) => (
            <mesh key={i} position={[d[0], d[1], d[2]]} material={material}>
              <boxGeometry args={[d[3], d[4], d[5]]} />
            </mesh>
          ))}
        </group>
      ))}
      {/* X braces on long faces */}
      {[-depth / 2, depth / 2].map((z, zi) => (
        <group key={`b${zi}`} position={[0, 0, z]}>
          <mesh rotation={[0, 0, Math.atan2(height, width)]} material={material}>
            <boxGeometry args={[Math.hypot(width, height), t * 0.7, t * 0.7]} />
          </mesh>
          <mesh rotation={[0, 0, -Math.atan2(height, width)]} material={material}>
            <boxGeometry args={[Math.hypot(width, height), t * 0.7, t * 0.7]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

/** Pipe run along an axis */
export function PipeRun({
  points,
  radius = 0.06,
  cryo = false,
}: {
  points: [number, number, number][];
  radius?: number;
  cryo?: boolean;
}) {
  const mat = cryo ? mats.pipeCryo : mats.pipe;
  if (points.length < 2) return null;
  return (
    <group>
      {points.slice(0, -1).map((p, i) => {
        const n = points[i + 1];
        const mid: [number, number, number] = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2, (p[2] + n[2]) / 2];
        const dir = new THREE.Vector3(n[0] - p[0], n[1] - p[1], n[2] - p[2]);
        const len = dir.length();
        const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        return (
          <mesh key={i} position={mid} quaternion={quat} material={mat} castShadow>
            <cylinderGeometry args={[radius, radius, len, 8]} />
          </mesh>
        );
      })}
    </group>
  );
}

/** Cable tray */
export function CableTray({ length, y, z, x = 0 }: { length: number; y: number; z: number; x?: number }) {
  return (
    <group position={[x, y, z]}>
      <mesh material={mats.structureDark} castShadow>
        <boxGeometry args={[0.35, 0.08, length]} />
      </mesh>
      <mesh position={[0, 0.06, 0]} material={mats.cable}>
        <boxGeometry args={[0.28, 0.06, length * 0.98]} />
      </mesh>
      {Array.from({ length: Math.floor(length / 1.5) }).map((_, i) => (
        <mesh key={i} position={[0, -0.12, -length / 2 + 0.5 + i * 1.5]} material={mats.structure}>
          <boxGeometry args={[0.08, 0.2, 0.08]} />
        </mesh>
      ))}
    </group>
  );
}
