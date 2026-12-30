---
name: preispodev.xyz
description: Portfolio and price list of Arsen Vasiuta, laid over live blue fluted glass lit by the cursor, with real refracting glass panels.
colors:
  bg: "#070b16"
  bg-2: "#0c1326"
  ink: "#eef2fb"
  muted: "#b3bfd9"
  muted-2: "#8896b6"
  accent: "#2f62e0"
  accent-2: "#1e49c4"
  accent-ink: "#ffffff"
  line: "rgba(190,210,255,.13)"
  line-strong: "rgba(190,210,255,.24)"
  glass: "rgba(7,11,22,.6)"
  glass-2: "rgba(7,11,22,.72)"
  satin-crease: "#020408"
  satin-base: "#0f1931"
  satin-lime: "#34539b"
  satin-gloss: "#b6c5e7"
  live: "#8fb4ff"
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

**Pass 1: blue fluted glass**, at 0.8 resolution (0.75 on small screens) into a texture. It follows the fluted glass reference:
- Vertical ribs 15px wide, cut into cells 58px tall. Each rib is a small cylinder lens that shows a mirrored, squeezed slice of the light behind it. Dark grooves separate the ribs and thin seams separate the cells.
- Behind the glass is a dark blue room with two slow ambient glows and a light that follows the cursor (a finger on touch screens). The light is a broad saturated blue glow with a pale blue core, so the glass is lighter and more saturated where the cursor is.
- The side of each rib that faces the light catches a highlight near it. The light trails the pointer a little and glows brighter while the pointer moves.
- With no pointer for 4s the light wanders on its own. The ambient glows drift slightly with scroll.
- Without WebGL the body shows a CSS fluted pattern (stripe gradients over blue radial glows).

**Pass 2: real glass**, at full resolution:
- Every glass element (cards, work panel, FAQ, contact card, stats, footer, outline and ghost buttons, the language switch) is sent each frame as a rounded rect.
- Inside a rect the liquid stays sharp (no blur). The rim, a bevel of 30px on panels and 15px on small controls, pulls the liquid in along the edge normal and disperses it per channel (R .84, G 1, B 1.2).
- The body magnifies a little and is tinted down (×.4 on panels, ×.6 on small controls) so text on it reads.
- The top-left rim catches a highlight.

**Pass 3: the mark.** The Synthropic mark is an S of four parallel threads (`img/mark.svg`; three thicker threads in `img/mark-small.svg` for the nav and footer; `img/favicon.svg`). In the hero it is four real 3D tubes drawn with a depth buffer into the `#markStage` box.
- The threads are pulled out from the top after the loading screen, swing gently around the front so the S always reads, and fan apart on click and while the mark crosses the page on scroll.
- Drag spins it with inertia, then it springs back to the front. A soft blue halo sits behind it.
- Behind the page content it fades to about half strength, and to .13 behind glass panels.

- Eight blue gel bubbles float around the mark, drawn in the glass pass as ball lenses: each flips and magnifies the satin behind it, with a pale blue fresnel rim, light gathered on the far side and a sharp top-left highlight. They bob and wobble, drift up at their own depth as the page scrolls, and move out of the mouse's way.
- The same mark, as a flat gradient SVG, is the nav and footer brand and the favicon. Without WebGL the hero shows the SVG.

The same requestAnimationFrame drives Lenis first, so glass and DOM move in the same frame. With WebGL on, `html.gl` strips the CSS fill and blur from glass elements and leaves only a hairline rim and inset highlights.

## Loading screen

The page shows the mark as a field of small dots on a near-black blue ground, laid on a tight hex grid (12 units in the SVG's viewBox) inside the logo polygons. The dots pulse in a wave from the centre. As the page loads they light up blue from the bottom like rising water, and a percentage counts up. It waits for window load, fonts, every image including the other work screenshots, and the WebGL backdrop having drawn 8 frames, for at least 1.8s and at most 12s. Then the dots spread and fade and the hero reveals. Scrolling is held until then.

## Surfaces

- **Text straight on the liquid.** It is light (#d6dff2–#dde5f6) with a tight dark shadow and a wide deep-blue halo. Eyebrows are #8fb4ff.
- **Accent.** Blue #2f62e0 fills actions and the selected language, with white ink. Prices, links and headline emphasis on dark use the lighter #8fb4ff (`--accent-text`). "Live" dots are #8fb4ff.

- **Skills marquee.** Under the hero, the "what I build" row loops as a slow strip (38s) with glowing pale blue ✳ separators and faded ends. It pauses on hover. Under reduced motion it is a still, wrapped row.

## Motion

- Lenis smooth scroll on wheel only: lerp .11, wheelMultiplier .9, so a quick change of direction answers at once. Touch scrolling stays native. Its loop yields to the liquid loop while that runs.
- `[data-reveal]` fades in over 1s and rises 18px over 1.2s on a soft ease-out, with the `--rd` stagger scaled by .7. It starts as soon as the element's top is 6% inside the screen. Glass follows each element's reveal opacity.
- Cards keep their quick hover transition out of the way until the reveal is done (`.done`), otherwise it cuts the fade short.
- On phones the page scrolls ahead of the canvas, so during a fast fling (over ~900px/s) the WebGL glass fades out and `html.fling` gives the panels a plain dark blue tint. The glass returns once the page slows.
- The satin drifts with scroll by .2 of a screen per screen, eased, so it never jumps.
- `prefers-reduced-motion`: reveals are shown at once and the liquid is frozen. Glass still tracks scroll.
- Without WebGL, `html.no-gl` hides the canvas, shows a still blue radial ground and falls back to CSS blur glass.

## Content rules

The text comes from the I18N object (ru/uk/en) and the UI object.

There are no testimonials, no client logos and no invented metrics. The skills row lists what is built, and the stats are facts from the price list and process.
