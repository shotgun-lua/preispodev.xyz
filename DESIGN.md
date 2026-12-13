---
name: preispodev.xyz
description: Portfolio and price list of Arsen Vasiuta, told as a conversation.
colors:
  wall: "#d4ee3f"
  wall-deep: "#c6e22c"
  ink: "#141c06"
  ink-soft: "#2a3510"
  paper: "#fbfdec"
  paper-tint: "#eef4cf"
  muted: "#4d5824"
  lime: "#dcf55a"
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
spacing:
  bubble-gap: "6px"
  turn-gap: "40px"
  bubble-pad: "12px 16px"
  bubble-pad-wide: "14px 20px"
components:
  bubble-arsen:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.bubble}"
    padding: "{spacing.bubble-pad}"
  bubble-visitor:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lime}"
    rounded: "{rounded.bubble}"
    padding: "{spacing.bubble-pad}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lime}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 18px"
  button-primary-hover:
    backgroundColor: "{colors.ink-soft}"
  button-ghost:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "44px"
  chip:
    backgroundColor: "{colors.paper-tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lime}"
  composer-input:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "23px"
    padding: "12px 16px"
---

# Design System: preispodev.xyz

## Overview

**Creative North Star: "The Conversation"**

The home page is a chat with Arsen in a messenger of its own. A visitor reads his first messages (who he is, what he builds, from what price), follows visitor questions that open the work, the price list, the steps, about and FAQ, and writes the task in a composer that is always at the bottom of the screen. The page is built on the messenger, not painted to look like one: headings are the visitor's questions, sections are turns in the conversation, the primary action is the message field.

The messenger is nobody else's. It does not use Telegram blue, WhatsApp green or Viber purple. Its ground is a saturated lime wallpaper with an ink doodle tile of the objects from the work (code brackets, cursor, coffee bean, tooth, workwear, cart, phone). The previous look (dark navy, chrome lettering, ASCII texture) is retired.

**Key Characteristics:**
- Lime wallpaper owns the page; white bubbles carry Arsen's words, ink bubbles carry the visitor's.
- One family, Geologica, from 800 display to 400 body.
- The composer is pinned and always reachable.
- Motion only where a message arrives.

## Colors

A committed palette: one saturated field, one ink, one paper.

### Primary
- **Wallpaper Lime** (#d4ee3f): the page ground everywhere outside the bubbles and panels; also the `theme-color`.
- **Wallpaper Lime, deep** (#c6e22c): link underlines at rest.

### Neutral
- **Ink** (#141c06): body text, the visitor's bubbles, primary buttons, the desktop profile panel, date pills (at 82% opacity).
- **Ink, soft** (#2a3510): secondary text in bubbles, hover on ink buttons.
- **Paper** (#fbfdec): Arsen's bubbles, chat header, composer bar.
- **Paper, tinted** (#eef4cf): chips, ghost buttons, image placeholders, step-number discs sit on Wallpaper Lime.
- **Muted Olive** (#4d5824): metadata, captions, table headers (7.4:1 on Paper).
- **Signal Lime** (#dcf55a): text on Ink (visitor bubbles, active chips, avatar initials).
- **Online Green** (#3d9a1e): the static status dot only.

### Named Rules
**The Two Voices Rule.** Paper with Ink is always Arsen; Ink with Signal Lime is always the visitor or an action. Never swap them.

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
- From 1100px: two columns, a sticky Ink profile panel (minmax(320px, 380px)) and the chat.
- Below 1100px: a sticky row of jump chips under the header replaces the panel's navigation.
- Rhythm: 6px between bubbles in a turn, 40px between turns.
- Header 64px (72px desktop), composer pinned with `position: sticky; bottom: 0` and safe-area padding.
- Below 560px the price table reflows into a two-line grid per service.

## Elevation & Depth

Bubbles lift slightly off the wallpaper; nothing else casts a shadow.

**Shadow Vocabulary:**
- `0 1px 1px rgba(20,28,6,.10), 0 6px 18px -10px rgba(20,28,6,.35)`: every message bubble.

Header, composer and panel are flat with a 1px `rgba(20,28,6,.14)` border.

## Shapes

- Bubbles: 22px radius with an 8px "tail" corner (top-left for Arsen, top-right for the visitor).
- Link-preview images: 16px radius, 16:10.
- Chips, buttons, language switch, date pills: full pill.
- Avatars and step numbers: circles.

## Components

- **Arsen's bubble:** Paper, Ink text, bubble radius with top-left tail, soft lift shadow. Variants: `.hi` (the business card with the display name), `.wide` (prices, link previews).
- **Visitor's bubble:** Ink, Signal Lime text, aligned right, carries the section `h2`.
- **Link preview:** wide Arsen bubble, screenshot on top, then domain, title, type, description and an "Open site" link with an SVG arrow. Image zooms 2.5% on hover.
- **Price list:** table inside a wide bubble; prices 800 weight, right aligned.
- **Chips:** pill, Paper tint, hover inverts to Ink/Lime; asked FAQ chips go to 50% with a strike-through.
- **Typing indicator:** three 8px dots, shown only while a reply is being composed.
- **Composer:** white input with 23px radius and Ink focus border, a ghost round Telegram button and an Ink round send button (46px).
- **Buttons:** primary Ink/Lime pill 44px; ghost Paper-tint pill. Active state scales to 0.97.
- **Focus:** 3px Ink outline, 3px offset, on every control.

## Do's and Don'ts

### Do:
- **Do** write new sections as a visitor question (Ink bubble, `h2`) followed by Arsen's answer bubbles.
- **Do** keep the composer pinned and the send button working on every screen.
- **Do** use SVG icons at 1.8 to 2px stroke, round caps.
- **Do** keep all text in the `I18N` and `UI` objects for RU, UK and EN.

### Don't:
- **Don't** borrow another messenger's brand colour or logo.
- **Don't** add timestamps, read ticks or messages from clients: there are no real client messages to show.
- **Don't** animate anything except a message arriving; respect `prefers-reduced-motion`.
- **Don't** bring back chrome lettering, ASCII texture or the navy palette.
