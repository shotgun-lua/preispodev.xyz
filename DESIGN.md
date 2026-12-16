---
name: preispodev.xyz
description: Portfolio and price list of Arsen Vasiuta, laid over live green fluted glass lit by the cursor, with real refracting glass panels.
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
  satin-crease: "#010904"
  satin-base: "#08380f"
  satin-lime: "#4fa52a"
  satin-gloss: "#c8ff9e"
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

# preispodev.xyz: Fluted glass

## World

A fixed full-viewport WebGL canvas (raw WebGL1, no libraries) is the backdrop. It draws in three passes.

**Pass 1: green fluted glass**, at 0.8 resolution (0.75 on small screens) into a texture. It follows the fluted glass reference:
- Vertical ribs 15px wide, cut into cells 58px tall. Each rib is a small cylinder lens that shows a mirrored, squeezed slice of the light behind it. Dark grooves separate the ribs and thin seams separate the cells.
- Behind the glass is a dark green room with two slow ambient glows and a light that follows the cursor (a finger on touch screens). The light is a broad saturated green glow with a hot lime core, so the glass is lighter and more saturated where the cursor is.
- The side of each rib that faces the light catches a highlight near it. The light trails the pointer a little and glows brighter while the pointer moves.
- With no pointer for 4s the light wanders on its own. The ambient glows drift slightly with scroll.
- Without WebGL the body shows a CSS fluted pattern (stripe gradients over green radial glows).

**Pass 2: real glass**, at full resolution:
- Every glass element (cards, work panel, FAQ, contact card, stats, footer, outline and ghost buttons, the language switch) is sent each frame as a rounded rect.
- Inside a rect the liquid stays sharp (no blur). The rim, a bevel of 30px on panels and 15px on small controls, pulls the liquid in along the edge normal and disperses it per channel (R .84, G 1, B 1.2).
- The body magnifies a little and is tinted down (×.4 on panels, ×.6 on small controls) so text on it reads.
- The top-left rim catches a highlight.

**Pass 3: the mark.** The brand mark (a "P" of three shards, traced from the logo into `img/mark.svg`) is extruded to 3D and drawn into the hero's `#markStage` box, about half the screen.
- Material: thick amber glass, 0.36 deep, with both broad faces fluted into vertical ribs like the background. It refracts the backdrop texture behind it (with a little colour split) and stains what comes through orange, so it is dark amber over the dark glass and blazes where the cursor's light sits behind it. Seen thick at a glance it turns deeper orange, and it reflects the studio by fresnel, with a sharp lamp highlight. The cut sides are a touch brighter.
- The cursor is placed in the mark's space on a plane just in front of it. Near the cursor the glass glows from inside and the ribs that face it glint.
- After the loading screen the three shards fly in from different sides and depths, turning, and lock together over 1.5s with a small overshoot, staggered by 0.16s.
- A pulsing orange halo behind it fades out before the box edges. Star glints flash on the shard corners and follow the rotation, and a warm light band sweeps across every few seconds.
- It is drawn in a box twice the size of the stage (the projection is scaled down to match), so a turned mark is never cut at the stage edge.
- Drag spins it with inertia (mouse both axes, touch sideways only so the page still scrolls). After 1.4s idle it spins slowly on its own, except under reduced motion.
- Eight green gel bubbles float around the mark, drawn in the glass pass as ball lenses: each flips and magnifies the satin behind it, with a lime fresnel rim, light gathered on the far side and a sharp top-left highlight. They bob and wobble, drift up at their own depth as the page scrolls, and move out of the mouse's way.
- The same mark, as a flat gradient SVG, is the nav and footer brand and the favicon. Without WebGL the hero shows the SVG.

The same requestAnimationFrame drives Lenis first, so glass and DOM move in the same frame. With WebGL on, `html.gl` strips the CSS fill and blur from glass elements and leaves only a hairline rim and inset highlights.

## Loading screen

The page shows the mark as a field of small dots on a deep green ground, laid on a hex grid inside the logo polygons. The dots pulse in a wave from the centre. As the page loads they light up orange from the bottom like rising water, and a percentage counts up. It waits for window load, fonts, every image including the other work screenshots, and the WebGL backdrop having drawn 8 frames, for at least 1.8s and at most 12s. Then the dots spread and fade and the hero reveals. Scrolling is held until then.

## Surfaces

- **Text straight on the liquid.** It is light (#dcebdf–#e2f0e5) with a tight dark shadow and a wide deep-green halo. Eyebrows are #ff9a66.
- **Accent.** Orange #ff6a2b (as in the reference glass demo) is used for actions, prices, the selected language and the headline emphasis. The primary button is an orange gradient with dark ink. "Live" dots are #a6ff86.

- **Skills marquee.** Under the hero, the "what I build" row loops as a slow strip (38s) with glowing lime ✳ separators and faded ends. It pauses on hover. Under reduced motion it is a still, wrapped row.

## Motion

- Lenis smooth scroll on wheel only: lerp .11, wheelMultiplier .9, so a quick change of direction answers at once. Touch scrolling stays native. Its loop yields to the liquid loop while that runs.
- `[data-reveal]` fades in over 1s and rises 18px over 1.2s on a soft ease-out, with the `--rd` stagger scaled by .7. It starts as soon as the element's top is 6% inside the screen. Glass follows each element's reveal opacity.
- Cards keep their quick hover transition out of the way until the reveal is done (`.done`), otherwise it cuts the fade short.
- On phones the page scrolls ahead of the canvas, so during a fast fling (over ~900px/s) the WebGL glass fades out and `html.fling` gives the panels a plain green tint. The glass returns once the page slows.
- The satin drifts with scroll by .2 of a screen per screen, eased, so it never jumps.
- `prefers-reduced-motion`: reveals are shown at once and the liquid is frozen. Glass still tracks scroll.
- Without WebGL, `html.no-gl` hides the canvas, shows a still green radial ground and falls back to CSS blur glass.

## Content rules

The text comes from the I18N object (ru/uk/en) and the UI object.

There are no testimonials, no client logos and no invented metrics. The skills row lists what is built, and the stats are facts from the price list and process.
