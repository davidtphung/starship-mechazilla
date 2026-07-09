"use client";

import { mats } from "@/lib/materials";
import { CableTray, PipeRun, TrussBay } from "./detailParts";
import type { SystemId } from "@/data/systems";
import { VEHICLE_RADIUS } from "./SuperHeavy";

type Props = {
  selected: SystemId;
  exploded?: number;
};

function HoldDownClamp({ angle, radius }: { angle: number; radius: number }) {
  return (
    <group rotation={[0, angle, 0]}>
      <mesh position={[radius + 0.8, 1.2, 0]} material={mats.structureDark} castShadow>
        <boxGeometry args={[1.4, 2.2, 1.0]} />
      </mesh>
      <mesh position={[radius + 0.3, 2.0, 0]} rotation={[0, 0, -0.4]} material={mats.yellowSafety} castShadow>
        <boxGeometry args={[1.2, 0.35, 0.5]} />
      </mesh>
      <mesh position={[radius + 1.2, 0.4, 0]} material={mats.structure} castShadow>
        <cylinderGeometry args={[0.2, 0.25, 0.8, 10]} />
      </mesh>
    </group>
  );
}

export function LaunchMount({ selected, exploded = 0 }: Props) {
  const highlight = selected === "olm" || selected === "gse" || selected === "stack";
  const R = VEHICLE_RADIUS;

  return (
    <group position={[0, -exploded * 2, 0]}>
      {/* Main OLM deck */}
      <mesh position={[0, 3.2, 0]} material={highlight && selected === "olm" ? mats.stainless : mats.structureDark} castShadow receiveShadow>
        <boxGeometry args={[28, 1.2, 28]} />
      </mesh>

      {/* Octagonal deck plates */}
      <mesh position={[0, 3.9, 0]} material={mats.structure} receiveShadow castShadow>
        <cylinderGeometry args={[12, 12, 0.25, 8]} />
      </mesh>

      {/* Engine bay opening */}
      <mesh position={[0, 3.5, 0]} material={mats.padConcrete}>
        <cylinderGeometry args={[R + 0.8, R + 1.0, 0.5, 32]} />
      </mesh>
      {/* void ring visual — dark well */}
      <mesh position={[0, 2.5, 0]} material={mats.structureDark}>
        <cylinderGeometry args={[R + 0.5, R + 0.7, 2.5, 32, 1, true]} />
      </mesh>

      {/* Support legs / truss columns */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const r = 10;
        return (
          <group key={i} position={[Math.cos(a) * r, 1.5, Math.sin(a) * r]}>
            <mesh material={mats.structureDark} castShadow>
              <boxGeometry args={[1.2, 3, 1.2]} />
            </mesh>
            <mesh position={[0, 0, 0]} material={mats.structure}>
              <boxGeometry args={[0.3, 2.8, 0.3]} />
            </mesh>
          </group>
        );
      })}

      {/* Cross bracing under deck */}
      <group position={[0, 1.5, 0]}>
        <TrussBay width={20} height={2.5} depth={20} material={mats.structure} />
      </group>

      {/* Hold-down clamps around vehicle */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <HoldDownClamp key={i} angle={(i / 6) * Math.PI * 2} radius={R + 0.3} />
      ))}

      {/* Deluge manifold ring */}
      <mesh position={[0, 3.6, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.pipeCryo} castShadow>
        <torusGeometry args={[R + 2.2, 0.18, 8, 48]} />
      </mesh>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <mesh
            key={i}
            position={[Math.cos(a) * (R + 2.2), 3.2, Math.sin(a) * (R + 2.2)]}
            material={mats.pipe}
          >
            <cylinderGeometry args={[0.06, 0.06, 0.8, 6]} />
          </mesh>
        );
      })}

      {/* QD ground interface stubs */}
      <group position={[-8, 4.2, 3]}>
        <mesh material={mats.structureDark} castShadow>
          <boxGeometry args={[2, 1.5, 3]} />
        </mesh>
        {Array.from({ length: 4 }).map((_, i) => (
          <mesh key={i} position={[1.2, 0.2, -1 + i * 0.6]} rotation={[0, 0, Math.PI / 2]} material={mats.pipeCryo}>
            <cylinderGeometry args={[0.12, 0.12, 0.8, 10]} />
          </mesh>
        ))}
      </group>

      {/* Pad apron / foundation */}
      <mesh position={[0, 0.15, 0]} material={mats.padConcrete} receiveShadow>
        <cylinderGeometry args={[55, 55, 0.3, 64]} />
      </mesh>
      {/* pad marking ring */}
      <mesh position={[0, 0.33, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.padMarking} receiveShadow>
        <ringGeometry args={[14, 22, 64]} />
      </mesh>

      {/* Flame trench channel (simplified linear trench) */}
      <mesh position={[18, 0.5, 0]} material={mats.structureDark} receiveShadow castShadow>
        <boxGeometry args={[20, 1.2, 10]} />
      </mesh>
      <mesh position={[18, 0.2, 0]} material={mats.tileEdge}>
        <boxGeometry args={[18, 0.4, 8]} />
      </mesh>

      {/* GSE pipe racks */}
      {selected !== "stack" || true ? (
        <group position={[22, 0, -16]}>
          <mesh position={[0, 2, 0]} material={mats.structure} castShadow>
            <boxGeometry args={[18, 0.2, 3]} />
          </mesh>
          {[0, 1, 2, 3, 4].map((i) => (
            <mesh key={i} position={[-7 + i * 3.5, 1, 0]} material={mats.structureDark} castShadow>
              <boxGeometry args={[0.3, 2, 0.3]} />
            </mesh>
          ))}
          <PipeRun
            points={[
              [-8, 2.4, 0.5],
              [8, 2.4, 0.5],
              [8, 2.4, 12],
              [4, 3.5, 14],
            ]}
            radius={0.14}
            cryo
          />
          <PipeRun
            points={[
              [-8, 2.4, -0.5],
              [8, 2.4, -0.5],
              [8, 2.4, 10],
            ]}
            radius={0.12}
            cryo
          />
          <PipeRun
            points={[
              [-8, 2.7, 0],
              [6, 2.7, 0],
            ]}
            radius={0.08}
          />
        </group>
      ) : null}

      {/* Cable trays */}
      <CableTray length={20} y={2.5} z={-12} x={10} />
      <CableTray length={14} y={2.5} z={12} x={-6} />

      {/* Access stairs to deck */}
      <group position={[12, 0, 12]}>
        {Array.from({ length: 10 }).map((_, i) => (
          <mesh key={i} position={[i * 0.35, 0.2 + i * 0.32, 0]} material={mats.structureDark} castShadow>
            <boxGeometry args={[0.4, 0.1, 1.4]} />
          </mesh>
        ))}
        <mesh position={[1.5, 2, 0.8]} material={mats.yellowSafety}>
          <boxGeometry args={[3.5, 0.06, 0.06]} />
        </mesh>
      </group>

      {/* Lighting masts */}
      {[
        [30, 25],
        [30, -25],
        [-25, 30],
        [-25, -30],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 12, 0]} material={mats.structure} castShadow>
            <cylinderGeometry args={[0.15, 0.22, 24, 8]} />
          </mesh>
          <mesh position={[0, 24, 0]} material={mats.stainless}>
            <boxGeometry args={[1.2, 0.4, 0.8]} />
          </mesh>
        </group>
      ))}

      {/* Fence posts */}
      {Array.from({ length: 36 }).map((_, i) => {
        const a = (i / 36) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 48, 1.2, Math.sin(a) * 48]} material={mats.structureDark}>
            <boxGeometry args={[0.1, 2.4, 0.1]} />
          </mesh>
        );
      })}

      {/* Tank farm stubs */}
      <group position={[35, 0, -10]}>
        {[0, 1, 2].map((i) => (
          <group key={i} position={[i * 6, 0, 0]}>
            <mesh position={[0, 4, 0]} material={mats.stainlessBrushed} castShadow>
              <cylinderGeometry args={[2.2, 2.2, 8, 24]} />
            </mesh>
            <mesh position={[0, 8.2, 0]} material={mats.stainlessDark}>
              <sphereGeometry args={[2.2, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
            </mesh>
            <mesh position={[0, 0.3, 0]} material={mats.structureDark}>
              <cylinderGeometry args={[2.4, 2.5, 0.6, 20]} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Water tower / deluge tank */}
      <group position={[-32, 0, 18]}>
        <mesh position={[0, 8, 0]} material={mats.structure} castShadow>
          <cylinderGeometry args={[0.4, 0.5, 16, 10]} />
        </mesh>
        <mesh position={[0, 16, 0]} material={mats.stainless} castShadow>
          <cylinderGeometry args={[3, 3, 4, 20]} />
        </mesh>
      </group>
    </group>
  );
}
