---
name: preispodev.xyz
description: Portfolio and price list of Arsen Vasiuta, told as a conversation.
colors:
  midnight: "#0B1634"
  harbor: "#1E3C6E"
  steel: "#8294A8"
  peach: "#EBAE7F"
  tangerine: "#E76C28"
  tangerine-hover: "#F0843F"
  paper: "#FBF3EA"
  paper-tint: "#F1DFCD"
  muted: "#4A5B78"
  placeholder: "#5D6B85"
  field: "#FFFFFF"
  online: "#3d9a1e"
typography:
  display:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "6rem"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "2.6rem"
    fontWeight: 800
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Geologica, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  tail: "8px"
  preview: "16px"
  bubble: "22px"
  pill: "999px"
  row: "14px"
  field: "23px"
spacing:
  bubble-gap: "6px"
  turn-gap: "40px"
  bubble-pad: "12px 16px"
  bubble-pad-wide: "14px 20px"
components:
  bubble-arsen:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.bubble}"
    padding: "{spacing.bubble-pad}"
  bubble-visitor:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.peach}"
    rounded: "{rounded.bubble}"
    padding: "{spacing.bubble-pad}"
  button-primary:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.peach}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 18px"
  button-primary-hover:
    backgroundColor: "{colors.harbor}"
  button-ghost:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.pill}"
    height: "44px"
  chip:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  chip-active:
    backgroundColor: "{colors.midnight}"
    textColor: "{colors.peach}"
  send-button:
    backgroundColor: "{colors.tangerine}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.pill}"
    size: "46px"
  send-button-hover:
    backgroundColor: "{colors.tangerine-hover}"
  composer-input:
    backgroundColor: "{colors.field}"
    textColor: "{colors.midnight}"
    rounded: "{rounded.field}"
    padding: "12px 16px"
---

# Design System: preispodev.xyz

## Overview

**Creative North Star: "The Conversation"**

The home page is a chat with Arsen in a messenger of its own. A visitor reads his first messages (who he is, what he builds, from what price), follows visitor questions that open the work, the price list, the steps, about and FAQ, and writes the task in a composer that is always at the bottom of the screen. The page is built on the messenger, not painted to look like one: headings are the visitor's questions, sections are turns in the conversation, the primary action is the message field.

The messenger is nobody else's. Its ground is the **Midnight Tangerine** gradient (`linear-gradient(in oklab 160deg, #0B1634, #1E3C6E, #8294A8, #EBAE7F, #E76C28)`), fixed to the viewport like a chat wallpaper, carrying the **Digits** material: an SVG pattern (`img/digits.svg`, 384px tile) of the digits 0 to 9 in a monospace grid, one per 16px cell, each 15% lighter (white at 15%) or darker (black at 15%) than the gradient under it. Both palette and material were pinned by the user. The previous looks (navy chrome-and-ASCII, then lime wallpaper with doodles) are retired.

**Key Characteristics:**
- The Midnight Tangerine field with Digits owns the page; light bubbles carry Arsen's words, midnight bubbles with a tangerine edge carry the visitor's.
- One family, Geologica, from 800 display to 400 body.
- The composer is pinned and always reachable.
- Motion only where a message arrives.

## Colors

Midnight Tangerine: a night-to-sunset field, with light paper for Arsen's voice and tangerine for the one action.

### Primary
- **Midnight Tangerine field**: the five-stop gradient above, 160deg, interpolated in oklab, fixed behind the page with the Digits pattern on top. A plain sRGB gradient with the same stops is the fallback.
- **Tangerine** (#E76C28): the send button, the visitor bubble's edge, link and email underlines, step numbers, the active section in the profile panel, focus rings. Hover #F0843F.

### Neutral
- **Midnight** (#0B1634): text on paper, the visitor's bubbles, the profile panel, primary buttons, date pills (at 85%).
- **Harbor** (#1E3C6E): soft text on paper; second gradient stop.
- **Steel** (#8294A8): gradient stop only.
- **Peach** (#EBAE7F): text on Midnight (visitor bubbles, date pill, avatar on paper, contact icons, role line); ghost button hover.
- **Paper** (#FBF3EA): Arsen's bubbles, chat header, composer bar.
- **Paper, tinted** (#F1DFCD): chips, ghost buttons, image placeholders, language switch.
- **Muted Steel** (#4A5B78): metadata and captions on paper (6.3:1).
- **Online Green** (#3d9a1e): the static status dot only.

### Named Rules
**The Two Voices Rule.** Paper with Midnight is always Arsen; Midnight with Peach is always the visitor. Tangerine marks the action. Never swap them.

**The Digits Rule.** The texture is digits only, one per 16px cell, at plus or minus 15% of the field; never ASCII ramps, never letters, never above 15%.

## Typography

**All roles:** Geologica (Google Fonts, variable 400 to 800, Cyrillic and Ukrainian), fallback `system-ui`. Tabular numerals on the whole page so prices align.

### Hierarchy
- **Display** (800, clamp(2.6rem, 11vw, 5.4rem), 6rem on desktop, line-height 0.92, tracking -0.035em): the name in the first message only.
- **Headline** (800, clamp(1.7rem, 5.4vw, 2.6rem), line-height 1.02, tracking -0.03em): the contact headline.
- **Title** (800, clamp(1.5rem, 4.2vw, 2rem), tracking -0.025em): work titles in link previews.
- **Body** (400 to 500, 16 to 17px, line-height 1.5 to 1.55, measure up to 62ch): message text.
- **Label** (500 to 600, 13 to 15px): status, date pill, domains, chips.

## Layout

- Mobile first. Chat thread max-width 780px (860px from 1600px), centred, side padding 14px, 24px from 640px, 40px from 1100px.
- From 1100px: two columns, a sticky Midnight profile panel (minmax(320px, 380px)) and the chat.
- Below 1100px: a sticky row of jump chips under the header replaces the panel's navigation.
- Rhythm: 6px between bubbles in a turn, 40px between turns.
- Header 64px (72px desktop), composer pinned with `position: sticky; bottom: 0` and safe-area padding.
- Below 560px the price table reflows into a two-line grid per service.

## Elevation & Depth

Bubbles lift slightly off the wallpaper; nothing else casts a shadow.

**Shadow Vocabulary:**
- `0 1px 1px rgba(0,0,0,.14), 0 8px 22px -10px rgba(0,0,0,.45)`: every message bubble.

Header, composer and panel are flat with a 1px `rgba(11,22,52,.14)` border.

## Shapes

- Bubbles: 22px radius with an 8px "tail" corner (top-left for Arsen, top-right for the visitor).
- Link-preview images: 16px radius, 16:10.
- Chips, buttons, language switch, date pills: full pill.
- Avatars and step numbers: circles.

## Components

- **Arsen's bubble:** Paper, Midnight text, bubble radius with top-left tail, soft lift shadow. Variants: `.hi` (the business card with the display name), `.wide` (prices, link previews).
- **Visitor's bubble:** Midnight, Peach text, 1px tangerine edge at 70%, aligned right, carries the section `h2`.
- **Link preview:** wide Arsen bubble, screenshot on top, then domain, title, type, description and an "Open site" link with an SVG arrow. Image zooms 2.5% on hover.
- **Price list:** table inside a wide bubble; prices 800 weight, right aligned.
- **Chips:** pill, Paper tint, hover inverts to Midnight/Peach; asked FAQ chips go to 50% with a strike-through.
- **Typing indicator:** the words "Arsen is typing…" as a wave of letters (40ms stagger), only while a reply is composed; replies land within 0.9s.
- **Motion vocabulary** (all on `cubic-bezier(.16,1,.3,1)`): messages arrive with a short stagger; prices roll in as digit reels; FAQ questions fly from the chip into the chat; the send button goes arrow, spinner, check and bursts digits in the palette; the empty composer shakes with a decaying shake and says why; copy swaps its icon and label to "copied"; the language pill slides with a slight overshoot; work previews show a shimmer skeleton until loaded and tilt up to 7deg under a fine pointer.
- **Composer:** white input with 23px radius and Tangerine focus border, a ghost round Telegram button and a Tangerine round send button with Midnight arrow (46px).
- **Buttons:** primary Midnight/Peach pill 44px; ghost Paper-tint pill. Active state scales to 0.97.
- **Focus:** 3px Tangerine outline, 3px offset, on every control.

## Do's and Don'ts

### Do:
- **Do** write new sections as a visitor question (Midnight bubble, `h2`) followed by Arsen's answer bubbles.
- **Do** keep the composer pinned and the send button working on every screen.
- **Do** use SVG icons at 1.8 to 2px stroke, round caps.
- **Do** keep all text in the `I18N` and `UI` objects for RU, UK and EN.

### Don't:
- **Don't** borrow another messenger's brand colour or logo.
- **Don't** put Midnight bubbles without their tangerine edge: they vanish on the top of the field.
- **Don't** add timestamps, read ticks or messages from clients: there are no real client messages to show.
- **Don't** add motion that is not tied to a state change (arrival, send, copy, switch, load); every effect stops under `prefers-reduced-motion`.
- **Don't** hide content waiting for an animation: text is visible by default, arrival plays just before a message scrolls in.
- **Don't** bring back chrome lettering, ASCII ramps or the lime wallpaper.
- **Don't** replace the Digits SVG pattern with a short CSS trick; it stays an SVG pattern (or a shader).
