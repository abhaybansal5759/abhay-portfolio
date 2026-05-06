# Abhay Bansal — 3D Portfolio

Interactive portfolio with **React Three Fiber + Drei** 3D scenes,
black + electric-blue palette, and smooth motion.

---

## Run

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default: `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

---

## What's interactive

- **Hero scene** (`src/scenes/HeroScene.jsx`) — modular-monolith
  visualisation: central wireframe core + 6 orbiting service nodes
  (game-server, brokerage, ad-market, supply-chain, auth, real-time)
  connected by glowing lines. Drag to rotate, auto-orbits, ambient float.
- **Background scene** (`src/scenes/BackgroundScene.jsx`) — depth-layered
  starfield from Drei's `<Stars>` plus an animated network graph and
  flying data-packets that drifts on scroll.
- **Project cards** — 3D tilt + radial spotlight that follows the cursor.
- **Custom cursor**, typewriter role, scroll-reveal — all kept from the
  original design.

## Project layout

```
abhay-portfolio/
├── package.json
├── vite.config.js
├── index.html
├── src/
│   ├── main.jsx
│   ├── Portfolio.jsx          # layout + styles + content
│   └── scenes/
│       ├── HeroScene.jsx      # interactive 3D centerpiece
│       └── BackgroundScene.jsx # atmospheric backdrop
└── README.md
```

## Tech stack

- React 18
- Vite 5
- **Three.js** + **React Three Fiber** + **Drei**
- Geist + JetBrains Mono (loaded from Google Fonts at runtime)
