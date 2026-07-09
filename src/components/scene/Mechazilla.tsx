"use client";

import { mats } from "@/lib/materials";
import { CableTray, PipeRun, TrussBay } from "./detailParts";
import type { SystemId } from "@/data/systems";

const TOWER_H = 146;
const TOWER_X = -18; // offset from stack centerline
const SECTION_H = 8;
const SECTIONS = Math.floor(TOWER_H / SECTION_H);

type Props = {
  selected: SystemId;
  chopsticksOpen: number; // 0 closed, 1 fully open
  carriageHeight: number; // 0–1 along tower
  exploded?: number;
};

function LatticeColumn({ height }: { height: number }) {
  const bayW = 8.5;
  const bayD = 8.5;
  return (
    <group>
      {Array.from({ length: Math.ceil(height / SECTION_H) }).map((_, i) => (
        <group key={i} position={[0, i * SECTION_H + SECTION_H / 2, 0]}>
          <TrussBay width={bayW} height={SECTION_H} depth={bayD} material={mats.structure} />
        </group>
      ))}
      {/* corner heavy columns */}
      {[
        [-bayW / 2, bayD / 2],
        [bayW / 2, bayD / 2],
        [-bayW / 2, -bayD / 2],
        [bayW / 2, -bayD / 2],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, height / 2, z]} material={mats.structureDark} castShadow>
          <boxGeometry args={[0.45, height, 0.45]} />
        </mesh>
      ))}
    </group>
  );
}

function ServicePlatform({ y, width = 10 }: { y: number; width?: number }) {
  return (
    <group position={[0, y, 0]}>
      <mesh material={mats.structureDark} receiveShadow castShadow>
        <boxGeometry args={[width, 0.15, width * 0.7]} />
      </mesh>
      {/* grating lines */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[-width / 2 + 0.6 + i * 1.15, 0.1, 0]} material={mats.structure}>
          <boxGeometry args={[0.04, 0.02, width * 0.65]} />
        </mesh>
      ))}
      {/* railings */}
      {[-width * 0.32, width * 0.32].map((z, i) => (
        <group key={i} position={[0, 0.55, z]}>
          <mesh material={mats.yellowSafety}>
            <boxGeometry args={[width * 0.95, 0.06, 0.06]} />
          </mesh>
          {Array.from({ length: 6 }).map((_, j) => (
            <mesh key={j} position={[-width * 0.4 + j * 1.5, -0.25, 0]} material={mats.structure}>
              <boxGeometry args={[0.05, 0.55, 0.05]} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function ChopstickArm({
  side,
  open,
  selected,
}: {
  side: 1 | -1;
  open: number;
  selected: boolean;
}) {
  const yaw = side * (0.15 + open * 0.55);
  const armLen = 22;
  const mat = selected ? mats.accentBlue : mats.structureDark;

  return (
    <group rotation={[0, yaw, 0]}>
      {/* shoulder pivot */}
      <mesh position={[0, 0, 0]} material={mats.structure} castShadow>
        <cylinderGeometry args={[0.7, 0.75, 1.4, 16]} />
      </mesh>
      {/* primary boom */}
      <mesh position={[armLen * 0.45, 0, 0]} material={mat} castShadow>
        <boxGeometry args={[armLen, 1.1, 1.4]} />
      </mesh>
      {/* top/bottom spars */}
      <mesh position={[armLen * 0.45, 0.7, 0]} material={mats.structure} castShadow>
        <boxGeometry args={[armLen * 0.98, 0.2, 0.35]} />
      </mesh>
      <mesh position={[armLen * 0.45, -0.7, 0]} material={mats.structure} castShadow>
        <boxGeometry args={[armLen * 0.98, 0.2, 0.35]} />
      </mesh>
      {/* cross braces on boom */}
      {Array.from({ length: 8 }).map((_, i) => (
        <mesh key={i} position={[2 + i * 2.5, 0, 0.75]} material={mats.structure}>
          <boxGeometry args={[0.12, 1.0, 0.12]} />
        </mesh>
      ))}
      {/* hydraulic actuator */}
      <mesh
        position={[armLen * 0.25, -1.1, side * 0.5]}
        rotation={[0, 0, side * 0.2]}
        material={mats.yellowSafety}
        castShadow
      >
        <cylinderGeometry args={[0.18, 0.18, armLen * 0.35, 10]} />
      </mesh>
      {/* catch pad tip */}
      <mesh position={[armLen - 0.5, 0, 0]} material={mats.rubber} castShadow>
        <boxGeometry args={[1.2, 1.6, 2.2]} />
      </mesh>
      <mesh position={[armLen - 0.5, 0, 0]} material={mats.structure}>
        <boxGeometry args={[0.8, 1.3, 1.8]} />
      </mesh>
      {/* sensor pod */}
      <mesh position={[armLen - 1.5, 0.9, 0]} material={mats.stainlessDark}>
        <boxGeometry args={[0.4, 0.3, 0.4]} />
      </mesh>
      {/* soft bumper strips */}
      {[-0.6, 0, 0.6].map((z, i) => (
        <mesh key={i} position={[armLen - 0.2, 0, z]} material={mats.rubber}>
          <boxGeometry args={[0.25, 1.4, 0.25]} />
        </mesh>
      ))}
    </group>
  );
}

function ChopstickCarriage({
  y,
  open,
  selected,
}: {
  y: number;
  open: number;
  selected: boolean;
}) {
  return (
    <group position={[0, y, 0]}>
      {/* truck body */}
      <mesh material={selected ? mats.accentBlue : mats.structureDark} castShadow>
        <boxGeometry args={[10, 3.2, 10]} />
      </mesh>
      {/* rail rollers */}
      {[-4, 4].map((x, i) =>
        [-3.5, 3.5].map((z, j) => (
          <mesh key={`${i}${j}`} position={[x, -1.9, z]} rotation={[0, 0, Math.PI / 2]} material={mats.stainless}>
            <cylinderGeometry args={[0.35, 0.35, 0.5, 12]} />
          </mesh>
        ))
      )}
      {/* lift winch drums */}
      {[-2.5, 2.5].map((x, i) => (
        <mesh key={i} position={[x, 1.8, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.structure} castShadow>
          <cylinderGeometry args={[0.55, 0.55, 1.2, 14]} />
        </mesh>
      ))}
      {/* arms mount yoke */}
      <mesh position={[4.5, 0, 0]} material={mats.structure} castShadow>
        <boxGeometry args={[2, 2.5, 9]} />
      </mesh>
      {/* left / right chopsticks */}
      <group position={[5.5, 0, 3.2]}>
        <ChopstickArm side={1} open={open} selected={selected} />
      </group>
      <group position={[5.5, 0, -3.2]}>
        <ChopstickArm side={-1} open={open} selected={selected} />
      </group>
    </group>
  );
}

function QDArm({ y, selected, exploded }: { y: number; selected: boolean; exploded: number }) {
  const swing = 0.25 + exploded * 0.3;
  return (
    <group position={[4.5, y, 0]} rotation={[0, swing, 0]}>
      {/* boom root */}
      <mesh material={mats.structureDark} castShadow>
        <boxGeometry args={[1.5, 2, 2]} />
      </mesh>
      {/* primary boom toward vehicle */}
      <mesh position={[7, 0, 0]} material={selected ? mats.accentBlue : mats.structure} castShadow>
        <boxGeometry args={[14, 0.9, 1.1]} />
      </mesh>
      {/* pipe bundles along boom */}
      <PipeRun
        points={[
          [1, 0.4, 0.3],
          [13, 0.4, 0.3],
        ]}
        radius={0.08}
        cryo
      />
      <PipeRun
        points={[
          [1, 0.4, -0.3],
          [13, 0.4, -0.3],
        ]}
        radius={0.08}
        cryo
      />
      <PipeRun
        points={[
          [1, -0.35, 0],
          [13, -0.35, 0],
        ]}
        radius={0.06}
      />
      {/* QD plate */}
      <group position={[14.5, 0, 0]}>
        <mesh material={selected ? mats.accentBlue : mats.stainlessDark} castShadow>
          <boxGeometry args={[0.6, 3.2, 2.4]} />
        </mesh>
        {/* disconnect ports */}
        {Array.from({ length: 6 }).map((_, i) => (
          <mesh
            key={i}
            position={[0.4, -1.2 + i * 0.45, ((i % 2) - 0.5) * 0.6]}
            rotation={[0, 0, Math.PI / 2]}
            material={mats.pipeCryo}
          >
            <cylinderGeometry args={[0.1, 0.1, 0.35, 10]} />
          </mesh>
        ))}
        {/* clamp fingers */}
        {[-0.9, 0.9].map((z, i) => (
          <mesh key={i} position={[0.5, 1.2, z]} material={mats.yellowSafety}>
            <boxGeometry args={[0.4, 0.25, 0.25]} />
          </mesh>
        ))}
      </group>
      {/* retract actuator */}
      <mesh position={[6, -1.2, 0.6]} rotation={[0.2, 0, 0]} material={mats.yellowSafety}>
        <cylinderGeometry args={[0.12, 0.12, 5, 8]} />
      </mesh>
    </group>
  );
}

export function Mechazilla({ selected, chopsticksOpen, carriageHeight, exploded = 0 }: Props) {
  const towerSelected = selected === "mechazilla" || selected === "chopsticks" || selected === "qd-arm";
  const carriageY = 40 + carriageHeight * 70;
  const qdY = 95;

  return (
    <group position={[TOWER_X - exploded * 6, 0, 0]}>
      {/* foundation plinth */}
      <mesh position={[0, 1, 0]} material={mats.padConcrete} receiveShadow castShadow>
        <boxGeometry args={[16, 2, 16]} />
      </mesh>
      <mesh position={[0, 2.2, 0]} material={mats.structureDark} castShadow>
        <boxGeometry args={[12, 0.6, 12]} />
      </mesh>

      {/* main lattice */}
      <group position={[0, 2.5, 0]}>
        <LatticeColumn height={TOWER_H} />
      </group>

      {/* vertical carriage rails (vehicle-facing face) */}
      {[-3.8, 3.8].map((z, i) => (
        <mesh key={i} position={[4.4, TOWER_H / 2 + 2, z]} material={mats.stainless} castShadow>
          <boxGeometry args={[0.35, TOWER_H * 0.95, 0.25]} />
        </mesh>
      ))}
      {/* rail teeth / guides */}
      {Array.from({ length: 40 }).map((_, i) => (
        <mesh key={i} position={[4.55, 8 + i * 3.2, 0]} material={mats.structureDark}>
          <boxGeometry args={[0.15, 0.2, 7.2]} />
        </mesh>
      ))}

      {/* service platforms */}
      {[18, 35, 52, 70, 88, 108, 128].map((y) => (
        <ServicePlatform key={y} y={y} />
      ))}

      {/* elevator shaft */}
      <mesh position={[-3.5, TOWER_H / 2 + 2, -3.5]} material={mats.structureDark} castShadow>
        <boxGeometry args={[2.2, TOWER_H, 2.2]} />
      </mesh>
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[-3.5, 10 + i * 10, -2.3]} material={mats.yellowSafety}>
          <boxGeometry args={[1.8, 0.08, 0.08]} />
        </mesh>
      ))}

      {/* pipe racks climbing tower */}
      <PipeRun
        points={[
          [-3, 4, 4.5],
          [-3, TOWER_H * 0.9, 4.5],
        ]}
        radius={0.12}
        cryo
      />
      <PipeRun
        points={[
          [-2.5, 4, 4.5],
          [-2.5, TOWER_H * 0.85, 4.5],
        ]}
        radius={0.1}
        cryo
      />
      <PipeRun
        points={[
          [-2, 4, 4.5],
          [-2, TOWER_H * 0.7, 4.5],
        ]}
        radius={0.08}
      />

      <CableTray length={TOWER_H * 0.85} y={TOWER_H * 0.45} z={-4.6} x={3} />

      {/* lightning rod / top mast */}
      <mesh position={[0, TOWER_H + 6, 0]} material={mats.stainless} castShadow>
        <cylinderGeometry args={[0.12, 0.18, 8, 8]} />
      </mesh>
      <mesh position={[0, TOWER_H + 10.5, 0]} material={mats.structure}>
        <coneGeometry args={[0.25, 1.2, 8]} />
      </mesh>

      {/* crane jib at top */}
      <group position={[0, TOWER_H + 2, 0]}>
        <mesh position={[6, 0, 0]} material={mats.structureDark} castShadow>
          <boxGeometry args={[14, 0.5, 0.5]} />
        </mesh>
        <mesh position={[0, -2, 0]} material={mats.cable}>
          <cylinderGeometry args={[0.04, 0.04, 4, 6]} />
        </mesh>
      </group>

      {/* Chopstick carriage + arms */}
      <group position={[0, 0, 0]}>
        <ChopstickCarriage
          y={carriageY}
          open={chopsticksOpen}
          selected={selected === "chopsticks" || selected === "mechazilla"}
        />
      </group>

      {/* QD arm */}
      <QDArm y={qdY} selected={selected === "qd-arm"} exploded={exploded} />

      {/* secondary work platforms near QD */}
      <ServicePlatform y={qdY - 6} width={12} />
      <ServicePlatform y={qdY + 5} width={11} />

      {/* cable catenary trays to QD */}
      <CableTray length={12} y={qdY + 1.5} z={2.5} x={2} />

      {/* base shear walls / connections to OLM */}
      <mesh position={[6, 4, 0]} material={mats.structureDark} castShadow>
        <boxGeometry args={[4, 6, 10]} />
      </mesh>
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[8, 2 + i * 1.2, 0]} material={mats.structure}>
          <boxGeometry args={[0.3, 0.3, 9]} />
        </mesh>
      ))}

      {/* selection cue: accent rail glow boxes */}
      {towerSelected && (
        <>
          <mesh position={[4.7, TOWER_H / 2 + 2, 0]} material={mats.accentBlue}>
            <boxGeometry args={[0.12, TOWER_H * 0.9, 0.12]} />
          </mesh>
          <mesh position={[-4.2, TOWER_H / 2 + 2, 4.2]} material={mats.accentBlue}>
            <boxGeometry args={[0.12, TOWER_H * 0.9, 0.12]} />
          </mesh>
        </>
      )}
    </group>
  );
}

export const TOWER_OFFSET_X = TOWER_X;
export const TOWER_HEIGHT = TOWER_H;
