import * as THREE from "three";

/** Shared PBR materials for realistic stainless / TPS / structure look */
export const mats = {
  stainless: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#c5c8cc"),
    metalness: 0.92,
    roughness: 0.28,
    envMapIntensity: 1.2,
  }),
  stainlessDark: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#8a9098"),
    metalness: 0.9,
    roughness: 0.38,
  }),
  stainlessBrushed: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#b8bcc2"),
    metalness: 0.88,
    roughness: 0.42,
  }),
  weldBand: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#9aa0a8"),
    metalness: 0.85,
    roughness: 0.55,
  }),
  tile: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#1a1a1c"),
    metalness: 0.05,
    roughness: 0.88,
  }),
  tileEdge: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#2a2a2e"),
    metalness: 0.1,
    roughness: 0.75,
  }),
  structure: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#6b7280"),
    metalness: 0.75,
    roughness: 0.45,
  }),
  structureDark: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#3f4654"),
    metalness: 0.7,
    roughness: 0.5,
  }),
  yellowSafety: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#d4a017"),
    metalness: 0.35,
    roughness: 0.55,
  }),
  pipe: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#7a8494"),
    metalness: 0.8,
    roughness: 0.35,
  }),
  pipeCryo: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#a8b4c4"),
    metalness: 0.55,
    roughness: 0.4,
  }),
  cable: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#2c2c30"),
    metalness: 0.2,
    roughness: 0.7,
  }),
  engineBell: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#4a5560"),
    metalness: 0.85,
    roughness: 0.35,
  }),
  engineInner: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#1e242c"),
    metalness: 0.6,
    roughness: 0.45,
  }),
  engineCopper: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#8b5a3c"),
    metalness: 0.85,
    roughness: 0.4,
  }),
  gridFin: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#9ca3af"),
    metalness: 0.9,
    roughness: 0.3,
  }),
  padConcrete: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#e8e6e1"),
    metalness: 0.05,
    roughness: 0.92,
  }),
  padMarking: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#d0ccc4"),
    metalness: 0.05,
    roughness: 0.85,
  }),
  rubber: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#1f1f22"),
    metalness: 0.05,
    roughness: 0.9,
  }),
  accentBlue: new THREE.MeshStandardMaterial({
    color: new THREE.Color("#005288"),
    metalness: 0.4,
    roughness: 0.45,
  }),
  glass: new THREE.MeshPhysicalMaterial({
    color: new THREE.Color("#c8d4e0"),
    metalness: 0.1,
    roughness: 0.05,
    transmission: 0.6,
    thickness: 0.2,
    transparent: true,
    opacity: 0.85,
  }),
};

export function disposeMaterials() {
  Object.values(mats).forEach((m) => m.dispose());
}
