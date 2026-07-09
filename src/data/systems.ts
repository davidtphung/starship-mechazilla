export type SystemId =
  | "stack"
  | "super-heavy"
  | "starship"
  | "mechazilla"
  | "olm"
  | "chopsticks"
  | "qd-arm"
  | "engines-sh"
  | "engines-ss"
  | "grid-fins"
  | "flaps"
  | "tiles"
  | "hot-stage"
  | "gse";

export type ViewMode = "assembled" | "exploded" | "catch" | "section" | "engines";

export type SystemNode = {
  id: SystemId;
  label: string;
  short: string;
  category: "vehicle" | "tower" | "ground" | "subsystem";
  description: string;
  specs: { label: string; value: string }[];
  parent?: SystemId;
};

export const SYSTEMS: SystemNode[] = [
  {
    id: "stack",
    label: "Full Stack + Pad",
    short: "STACK",
    category: "vehicle",
    description:
      "Integrated Starship / Super Heavy stack on the Orbital Launch Mount at a Starbase-style orbital launch complex, with Mechazilla tower and full ground support equipment.",
    specs: [
      { label: "Stack height", value: "~121 m" },
      { label: "Lift-off mass", value: "~5,000 t class" },
      { label: "Configuration", value: "Ship-on-booster" },
      { label: "Pad style", value: "OLM + OLIT" },
    ],
  },
  {
    id: "super-heavy",
    label: "Super Heavy Booster",
    short: "B-STAGE",
    category: "vehicle",
    description:
      "First-stage booster: stainless-steel barrel sections with circumferential weld bands, 33 Raptor sea-level engines, four actuated grid fins, hot-staging ring interface, and side catch hardpoints for chopstick recovery.",
    specs: [
      { label: "Height", value: "~71 m" },
      { label: "Diameter", value: "9 m" },
      { label: "Engines", value: "33 × Raptor SL" },
      { label: "Structure", value: "301 stainless barrel" },
      { label: "Recovery", value: "Grid fins + chopsticks" },
    ],
  },
  {
    id: "starship",
    label: "Starship Upper Stage",
    short: "SHIP",
    category: "vehicle",
    description:
      "Second stage / spacecraft: stainless windward/leeward structure, black hexagonal thermal protection tiles on the windward face, forward canards, aft flaps, six Raptors (3 SL + 3 Vac), nose payload volume, and aft skirt interfaces.",
    specs: [
      { label: "Height", value: "~50 m" },
      { label: "Diameter", value: "9 m" },
      { label: "Engines", value: "3 SL + 3 Vac Raptor" },
      { label: "TPS", value: "Hex tile windward" },
      { label: "Control", value: "Fwd + aft flaps" },
    ],
  },
  {
    id: "mechazilla",
    label: "Mechazilla Launch Tower",
    short: "OLIT",
    category: "tower",
    description:
      "Orbital Launch Integration Tower: steel lattice mast with elevator/service platforms, carriage rails for the chopstick pair, QD arm boom, cable trays, pipe racks, and boom-mounted actuators for catch and stack operations.",
    specs: [
      { label: "Role", value: "Stack + catch + service" },
      { label: "Structure", value: "Open lattice truss" },
      { label: "Rails", value: "Dual carriage tracks" },
      { label: "Arms", value: "Chopsticks + QD" },
    ],
  },
  {
    id: "olm",
    label: "Orbital Launch Mount",
    short: "OLM",
    category: "ground",
    description:
      "Launch mount deck with hold-down / release hardware, engine bay opening, water deluge manifold interfaces, hardpoints to the tower base, and structural truss transferring loads into the foundation pad.",
    specs: [
      { label: "Function", value: "Hold-down + exhaust path" },
      { label: "Deck", value: "Steel plate + truss" },
      { label: "Interfaces", value: "Clamps, QD, deluge" },
    ],
  },
  {
    id: "chopsticks",
    label: "Chopstick Catch Arms",
    short: "ARMS",
    category: "tower",
    parent: "mechazilla",
    description:
      "Paired boom arms on a vertical carriage: rail trucks, hydraulic/electric actuators, soft-catch pads, alignment sensors mounts, and structural spars sized to cradle Super Heavy (and eventually Ship) hardpoints during catch.",
    specs: [
      { label: "Motion", value: "Yaw open/close + lift" },
      { label: "Carriage", value: "Rail-guided truck" },
      { label: "Contact", value: "Padded catch tips" },
    ],
  },
  {
    id: "qd-arm",
    label: "Quick-Disconnect Arm",
    short: "QD",
    category: "tower",
    parent: "mechazilla",
    description:
      "Service boom delivering propellant, pneumatics, power, and data umbilicals to the vehicle. Articulated QD plate, retract actuators, hose/pipe bundles, and protective fairings characteristic of Starbase pad hardware.",
    specs: [
      { label: "Services", value: "LOX / CH₄ / GHe / power" },
      { label: "Motion", value: "Swing + retract" },
      { label: "Interface", value: "Ship / booster QD plate" },
    ],
  },
  {
    id: "engines-sh",
    label: "Booster Engine Section",
    short: "33× R",
    category: "subsystem",
    parent: "super-heavy",
    description:
      "Aft skirt and thrust structure for 33 sea-level Raptors: outer ring, mid ring, and center cluster layout, with feedline stubs, gimbals, heat shielding, and skirt vents/panels.",
    specs: [
      { label: "Count", value: "33 Raptor SL" },
      { label: "Layout", value: "Outer / mid / center" },
      { label: "Nozzle", value: "Regeneratively cooled" },
    ],
  },
  {
    id: "engines-ss",
    label: "Ship Engine Section",
    short: "6× R",
    category: "subsystem",
    parent: "starship",
    description:
      "Aft ship bay with three sea-level Raptors on the centerline triangle and three vacuum Raptors with extended nozzles on the periphery, plus plumbing and heat-shield interfaces.",
    specs: [
      { label: "Sea-level", value: "3 × Raptor SL" },
      { label: "Vacuum", value: "3 × Raptor Vac" },
      { label: "Nozzles", value: "Mixed expansion ratio" },
    ],
  },
  {
    id: "grid-fins",
    label: "Grid Fins",
    short: "FINS",
    category: "subsystem",
    parent: "super-heavy",
    description:
      "Four titanium lattice fins near the booster forward barrel, each on a stout hinge block with actuator fairings for hypersonic reentry and landing control.",
    specs: [
      { label: "Count", value: "4" },
      { label: "Material", value: "Titanium lattice" },
      { label: "Actuation", value: "Hinge + actuator" },
    ],
  },
  {
    id: "flaps",
    label: "Ship Flaps",
    short: "FLAPS",
    category: "subsystem",
    parent: "starship",
    description:
      "Forward canard flaps and large aft body flaps for energy management during atmospheric reentry and landing flip. Hinge lines, actuator housings, and tile/steel edge details.",
    specs: [
      { label: "Forward", value: "2 canards" },
      { label: "Aft", value: "2 large flaps" },
      { label: "Role", value: "Aero control + energy" },
    ],
  },
  {
    id: "tiles",
    label: "Thermal Protection",
    short: "TPS",
    category: "subsystem",
    parent: "starship",
    description:
      "Black hexagonal ceramic tiles covering the windward side of Starship, with gaps, secondary structure, and stainless leeward skin left exposed — matching publicly documented flight vehicles.",
    specs: [
      { label: "Pattern", value: "Hexagonal" },
      { label: "Coverage", value: "Windward face" },
      { label: "Leeward", value: "Bare stainless" },
    ],
  },
  {
    id: "hot-stage",
    label: "Hot-Staging Ring",
    short: "HSR",
    category: "subsystem",
    parent: "super-heavy",
    description:
      "Vented interstage ring between Super Heavy and Ship enabling hot-staging: Ship engines light while still stacked; ring vents plume and carries structural load path.",
    specs: [
      { label: "Location", value: "Booster forward" },
      { label: "Function", value: "Hot-stage vent + load" },
      { label: "Detail", value: "Open lattice vents" },
    ],
  },
  {
    id: "gse",
    label: "Ground Support Equipment",
    short: "GSE",
    category: "ground",
    description:
      "Pad-level piping racks, cable trays, valve skids, tank farm stubs, fence lines, access stairs, lighting masts, and deluge headers that complete a believable Starbase-style pad.",
    specs: [
      { label: "Systems", value: "Prop, power, water, data" },
      { label: "Layout", value: "Pipe racks + trays" },
      { label: "Access", value: "Stairs / platforms" },
    ],
  },
];

export const VIEW_MODES: { id: ViewMode; label: string; hint: string }[] = [
  { id: "assembled", label: "Assembled", hint: "Flight stack on pad" },
  { id: "exploded", label: "Exploded", hint: "Part separation view" },
  { id: "catch", label: "Catch", hint: "Chopsticks engaged" },
  { id: "section", label: "Section", hint: "Longitudinal cut" },
  { id: "engines", label: "Engines", hint: "Aft close-up focus" },
];

export function getSystem(id: SystemId): SystemNode {
  return SYSTEMS.find((s) => s.id === id) ?? SYSTEMS[0];
}
