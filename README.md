# Starbase Pad — Mechazilla + Starship

Ultra-detailed **technical concept model** of a Starbase-style orbital launch complex:

- **Super Heavy** — stainless barrel, weld bands, 33 Raptors, grid fins, hot-stage ring, catch hardpoints  
- **Starship** — stainless body, windward hex TPS tiles, forward/aft flaps, 3 SL + 3 Vac Raptors  
- **Mechazilla (OLIT)** — lattice tower, carriage rails, chopsticks, QD arm, platforms, pipe/cable runs  
- **OLM + GSE** — launch mount, clamps, deluge ring, flame trench, tanks, lighting, fencing  

White studio render · SpaceX **D-DIN** typography · globe-style dark glass HUD  
**Not affiliated with SpaceX.** Public configuration cues only; no logos.

## Stack

- Next.js 15 · React 19 · Three.js · React Three Fiber · Drei  
- Zustand scene state · D-DIN + Roboto Mono fonts  

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

## Deploy

Vercel (framework: Next.js). Point a domain if desired, e.g. `starship-mechazilla.davidtphung.com`.

## Controls

| Input | Action |
|--------|--------|
| Drag | Orbit |
| Scroll | Zoom |
| System tree | Focus subsystem |
| View tray | Assembled / Exploded / Catch / Section / Engines |
| Sliders | Chopstick open & carriage height |

## License

Personal / portfolio technical visualization. Vehicle and pad geometry are interpretive models based on publicly documented proportions and layouts.
