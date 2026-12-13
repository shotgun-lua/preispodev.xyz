---
name: preispodev.xyz
description: Portfolio and price list of Arsen Vasiuta, laid over a live WebGL planet in deep space.
colors:
  bg: "#04060f"
  bg-2: "#060a18"
  ink: "#f3f6ff"
  muted: "#9aa6c4"
  muted-2: "#6b7796"
  accent: "#5df0a8"
  accent-2: "#2fd38a"
  accent-ink: "#032018"
  line: "rgba(150,175,230,.12)"
  line-strong: "rgba(150,175,230,.22)"
  glass: "rgba(12,18,38,.55)"
  glass-2: "rgba(16,24,48,.65)"
  scene-bg: "#040a1e"
  halo: "#3a6cff"
  rim: "#c1faff"
  marker: "#ffd27a"
typography:
  display:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(34px, 5.2vw, 62px)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(30px, 4.4vw, 50px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.3
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  eyebrow:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    letterSpacing: "0.18em"
radius:
  card: "18px"
  panel: "26px"
  pill: "999px"
layout:
  maxWidth: "1180px"
  sectionPadding: "clamp(80px, 12vw, 160px) 24px"
---

# preispodev.xyz: Orbit

## World

One fixed full-viewport WebGL Earth (three r0.143) sits behind the whole page. It is a textured sphere with these parts:
- a day/night shader with city lights, terrain relief and a sun glint on the water;
- a rim light, three cloud shells and a back-faced halo;
- drifting motes, a starfield and golden radar pings on land.

The frame goes through bloom and a final pass. The final pass adds the blue corner flames, a vignette and the sRGB conversion. Render targets are half-float, because 8-bit targets band the dark linear values.

The planet is choreographed by scroll:
- On the hero it is a huge globe rising from below the fold.
- Then it swings right, right, left, right, settling behind the contact card, and turns as it goes.
- Keyframes sit at each section's top minus 25% of the viewport height.
- Rule: the planet always sits behind glass (cards, the work panel, the FAQ card, the contact card) and never under a text column.
- On phones (aspect < 0.9) the side stops are pushed half off the screen edge.

## Surfaces

- **Glass.** Cards and panels use `--glass` / `--glass-2` with a 14–18px backdrop blur and a 1px `--line` border. Panels add `--shadow` and a mint hairline gradient.
- **Text over space.** It carries a soft black text-shadow. It must not sit over the bright globe.
- **Accent.** Mint is used only for actions, eyebrows, prices and the selected state. The primary button is a mint vertical gradient with dark-green ink.

## Motion

- Lenis smooth scroll: duration 1.15, touchMultiplier 1.5.
- `[data-reveal]` fades in and rises 26px over .7s, with stagger via `--rd`. The observer uses threshold .18 and rootMargin -8% bottom.
- Work tabs cross-fade the screenshot. The FAQ animates height. The copy button swaps its label.
- `prefers-reduced-motion`: reveals are shown at once, transitions are off, and the planet holds still (no spin or flicker). Scroll still moves it.
- Without WebGL, or if unpkg fails, `html.no-gl` hides the canvas and shows a navy radial ground.

## Content rules

The text comes from the I18N object (ru/uk/en) and the UI object.

There are no testimonials, no client logos and no invented metrics. The "logos" row lists what is built, and the stats are facts from the price list and process: от $40, 3–4 дня, 4 шага, reply within a day.
