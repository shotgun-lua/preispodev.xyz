---
name: preispodev.xyz
description: Portfolio and price list of Arsen Vasiuta, laid over a live green liquid with real refracting glass.
colors:
  bg: "#03140a"
  bg-2: "#052010"
  ink: "#f4fff6"
  muted: "#b9d0be"
  muted-2: "#8eab95"
  accent: "#ff6a2b"
  accent-2: "#ef4d12"
  accent-ink: "#1c0700"
  line: "rgba(205,255,215,.13)"
  line-strong: "rgba(205,255,215,.24)"
  glass: "rgba(3,26,11,.6)"
  glass-2: "rgba(3,26,11,.72)"
  liquid-deep: "#020e06"
  liquid-mid: "#175c1f"
  liquid-light: "#4da83e"
  liquid-rim: "#9eff6b"
  live: "#a6ff86"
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

# preispodev.xyz: Liquid

## World

A fixed full-viewport WebGL canvas (raw WebGL1, no libraries) is the backdrop. It draws in two passes.

**Pass 1: green liquid**, at half resolution into a texture:
- Domain-warped simplex fbm, stretched along a slow diagonal so the shapes read as strands.
- The result is cut into deep, dark, mid and light bands.
- Every cut gets a lit rim whose hue slides between lime and aqua; that is the shimmer.
- A slow sheen travels across the folds, and a vignette keeps the edges quieter.
- Scrolling shifts the field a little.

**Pass 2: real glass**, at full resolution:
- Every glass element (cards, work panel, FAQ, contact card, stats, footer, outline and ghost buttons, the language switch) is sent each frame as a rounded rect.
- Inside a rect the liquid stays sharp (no blur). The rim, a bevel of 30px on panels and 15px on small controls, pulls the liquid in along the edge normal and disperses it per channel (R .84, G 1, B 1.2).
- The body magnifies a little and is tinted down (×.4 on panels, ×.6 on small controls) so text on it reads.
- The top-left rim catches a highlight.

The same requestAnimationFrame drives Lenis first, so glass and DOM move in the same frame. With WebGL on, `html.gl` strips the CSS fill and blur from glass elements and leaves only a hairline rim and inset highlights.

## Surfaces

- **Text straight on the liquid.** It is light (#dcebdf–#e2f0e5) with a tight dark shadow and a wide deep-green halo. Eyebrows are #ff9a66.
- **Accent.** Orange #ff6a2b (as in the reference glass demo) is used for actions, prices, the selected language and the headline emphasis. The primary button is an orange gradient with dark ink. "Live" dots are #a6ff86.

## Motion

- Lenis smooth scroll: duration 1.15, touchMultiplier 1.5. Its loop yields to the liquid loop while that runs.
- `[data-reveal]` fades in and rises 26px over .7s, with stagger via `--rd`. Glass follows each element's reveal opacity.
- `prefers-reduced-motion`: reveals are shown at once and the liquid is frozen. Glass still tracks scroll.
- Without WebGL, `html.no-gl` hides the canvas, shows a still green radial ground and falls back to CSS blur glass.

## Content rules

The text comes from the I18N object (ru/uk/en) and the UI object.

There are no testimonials, no client logos and no invented metrics. The skills row lists what is built, and the stats are facts from the price list and process.
