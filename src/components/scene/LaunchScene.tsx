"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Html,
  OrbitControls,
  PerspectiveCamera,
} from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { SuperHeavy, SUPER_HEAVY_HEIGHT } from "./SuperHeavy";
import { Starship, STARSHIP_HEIGHT } from "./Starship";
import { Mechazilla } from "./Mechazilla";
import { LaunchMount } from "./LaunchMount";
import { useSceneStore } from "@/lib/store";
import { getSystem } from "@/data/systems";

function SceneContent() {
  const selected = useSceneStore((s) => s.selected);
  const viewMode = useSceneStore((s) => s.viewMode);
  const autoRotate = useSceneStore((s) => s.autoRotate);
  const showLabels = useSceneStore((s) => s.showLabels);
  const showGrid = useSceneStore((s) => s.showGrid);
  const chopsticksOpen = useSceneStore((s) => s.chopsticksOpen);
  const carriageHeight = useSceneStore((s) => s.carriageHeight);
  const quality = useSceneStore((s) => s.quality);
  const controls = useRef<OrbitControlsImpl>(null);

  const exploded = viewMode === "exploded" ? 1 : 0;
  const section = viewMode === "section";
  const engineFocus = viewMode === "engines";

  const shipY = SUPER_HEAVY_HEIGHT + 2.0; // hot stage gap
  const stackBaseY = 4.1; // OLM deck top

  useFrame((_, dt) => {
    if (autoRotate && controls.current) {
      controls.current.autoRotate = true;
      controls.current.autoRotateSpeed = 0.45;
    } else if (controls.current) {
      controls.current.autoRotate = false;
    }
    // mild idle — keep type happy
    void dt;
  });

  const cameraTarget = useMemo(() => {
    if (engineFocus) return new THREE.Vector3(0, 6, 0);
    if (selected === "mechazilla" || selected === "chopsticks" || selected === "qd-arm")
      return new THREE.Vector3(-12, 70, 0);
    if (selected === "starship" || selected === "flaps" || selected === "tiles")
      return new THREE.Vector3(0, stackBaseY + shipY + 25, 0);
    if (selected === "super-heavy" || selected === "grid-fins" || selected === "hot-stage")
      return new THREE.Vector3(0, stackBaseY + 40, 0);
    if (selected === "olm" || selected === "gse") return new THREE.Vector3(5, 4, 5);
    if (selected === "engines-sh" || selected === "engines-ss") return new THREE.Vector3(0, 8, 0);
    return new THREE.Vector3(0, 55, 0);
  }, [selected, engineFocus, shipY, stackBaseY]);

  const camPos = useMemo((): [number, number, number] => {
    if (engineFocus) return [18, 10, 18];
    if (viewMode === "catch") return [55, 90, 45];
    return [72, 55, 72];
  }, [engineFocus, viewMode]);

  return (
    <>
      <PerspectiveCamera makeDefault position={camPos} fov={35} near={0.1} far={800} />
      <OrbitControls
        ref={controls}
        target={cameraTarget}
        enableDamping
        dampingFactor={0.06}
        minDistance={8}
        maxDistance={280}
        maxPolarAngle={Math.PI * 0.49}
        makeDefault
      />

      {/* White studio environment */}
      <color attach="background" args={["#f4f2ee"]} />
      <fog attach="fog" args={["#f4f2ee", 180, 420]} />

      <ambientLight intensity={0.55} />
      <directionalLight
        position={[60, 100, 40]}
        intensity={1.35}
        castShadow={quality === "high"}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={300}
        shadow-camera-left={-80}
        shadow-camera-right={80}
        shadow-camera-top={120}
        shadow-camera-bottom={-40}
      />
      <directionalLight position={[-40, 50, -30]} intensity={0.35} />
      <directionalLight position={[20, 30, 80]} intensity={0.25} color="#dce6f5" />
      <hemisphereLight args={["#ffffff", "#c8c4bc", 0.45]} />

      <Environment preset="studio" environmentIntensity={0.45} />

      {/* Infinite soft ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <circleGeometry args={[200, 64]} />
        <meshStandardMaterial color="#efece6" roughness={0.95} metalness={0} />
      </mesh>

      {showGrid && (
        <gridHelper args={[120, 60, "#c8c4bc", "#ddd9d2"]} position={[0, 0.05, 0]} />
      )}

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.35}
        scale={120}
        blur={2.5}
        far={40}
        color="#1a1a1a"
      />

      {/* Pad + vehicles */}
      <group>
        <LaunchMount selected={selected} exploded={exploded} />

        <group position={[0, stackBaseY, 0]}>
          <SuperHeavy selected={selected} yOffset={0} exploded={exploded} section={section} />
          <Starship
            selected={selected}
            yOffset={shipY}
            exploded={exploded}
            section={section}
          />
        </group>

        <Mechazilla
          selected={selected}
          chopsticksOpen={chopsticksOpen}
          carriageHeight={carriageHeight}
          exploded={exploded}
        />
      </group>

      {showLabels && (
        <>
          <Html position={[0, stackBaseY + SUPER_HEAVY_HEIGHT * 0.5, 6]} center distanceFactor={80} style={{ pointerEvents: "none" }}>
            <div className="scene-label">SUPER HEAVY</div>
          </Html>
          <Html position={[0, stackBaseY + shipY + STARSHIP_HEIGHT * 0.45, 6]} center distanceFactor={80} style={{ pointerEvents: "none" }}>
            <div className="scene-label">STARSHIP</div>
          </Html>
          <Html position={[-18, 90, 6]} center distanceFactor={90} style={{ pointerEvents: "none" }}>
            <div className="scene-label">MECHAZILLA</div>
          </Html>
          <Html position={[0, 6, 10]} center distanceFactor={80} style={{ pointerEvents: "none" }}>
            <div className="scene-label">OLM</div>
          </Html>
        </>
      )}
    </>
  );
}

function Loader() {
  return (
    <Html center>
      <div className="scene-loader">
        <div className="scene-loader-spin" />
        <span>Building launch complex…</span>
      </div>
    </Html>
  );
}

export function LaunchScene() {
  const quality = useSceneStore((s) => s.quality);
  const sys = useSceneStore((s) => s.selected);
  const label = getSystem(sys).short;

  return (
    <div className="scene-root" data-system={label}>
      <Canvas
        style={{ width: "100%", height: "100%", display: "block" }}
        shadows={quality === "high"}
        dpr={quality === "high" ? [1, 1.75] : [1, 1.25]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.05,
        }}
        onCreated={({ gl }) => {
          gl.shadowMap.type = THREE.PCFSoftShadowMap;
        }}
      >
        <Suspense fallback={<Loader />}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  );
}
