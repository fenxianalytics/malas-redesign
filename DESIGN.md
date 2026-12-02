---
version: 1
name: Malas × Lando, "Fruitful Journey"
description: >-
  A heritage fruit brand told like a racing driver's personal site. The page is one long scroll whose
  ground changes colour as you travel (cream → jam-dark → peach → cream), oversized condensed capitals
  set against a soft italic serif in the jar-lid lime, archive photographs scattered at different depths
  with tiny caption labels, a hand-drawn strawberry that draws itself over a marquee, and cut-corner
  "hall of fame" cards. Studied from landonorris.com (layout and motion language only, no code, copy
  or imagery taken) and filled with Malas's own photographs, banners and history from malasfruit.com.

colors:
  cream: "#fff8ef"        # light ground (Lando off-white #f4f4ed, warmed toward Malas)
  peach: "#f3e2cf"        # mid ground (Lando sage #dde1d2, warmed)
  jam-dark: "#2b0a12"     # dark ground (Lando olive #282c20, swapped for cooked-jam maroon)
  jam-deeper: "#1a050b"   # darkest ground: hall of fame (Lando near-black #111112)
  lime: "#c8ec4a"         # the accent (Lando #d2ff00) = the Malas jar lid green, brightened
  lime-ink: "#203000"     # text on lime
  jam: "#d61f3a"          # secondary accent: prices, add-to-cart
  navy: "#191497"         # Malas logo navy: ink on light grounds
  ink-on-dark: "#fff8ef"
  muted-on-dark: "#c9b3a9"
  muted-on-light: "#5b4a52"
  line-on-light: "rgba(43,10,18,.12)"
  line-on-dark: "rgba(255,248,239,.14)"

typography:
  display-caps:  { fontFamily: "Mona Sans", stretch: 75%, weight: 800, case: upper, size: "clamp(48px, 9vw, 150px)", lineHeight: .86, letterSpacing: "-0.01em" }
  display-serif: { fontFamily: "Fraunces", style: italic, weight: 500, SOFT: 100, WONK: 1, size: "1.02em of the caps line", color: lime on dark / jam on light }
  statement:     { fontFamily: "Mona Sans", stretch: 75%, weight: 750, case: upper, size: "clamp(34px, 5.4vw, 84px)", lineHeight: .95 }
  label:         { fontFamily: "Mona Sans", stretch: 100%, weight: 600, case: upper, size: 11px, letterSpacing: .12em }   # "PANCHGANI, 1958"
  quote:         { fontFamily: "Fraunces", weight: 400, size: "clamp(18px, 1.6vw, 24px)", lineHeight: 1.15 }
  body:          { fontFamily: "Mona Sans", stretch: 100%, weight: 400, size: 17px, lineHeight: 1.55 }
  button:        { fontFamily: "Mona Sans", stretch: 100%, weight: 650, case: upper, size: 13px, letterSpacing: .06em }

rounded: { none: 0, sm: 6px, pill: 999px, notch: "18px cut corner (clip-path), never a radius" }
spacing: { unit: 8px, section: "max(120px, 14vh)", gutter: "clamp(16px, 4vw, 56px)" }

components:
  pill-lime:   lime ground, lime-ink text, pill, 44px tall, small icon square on the right (Lando "STORE")
  square-lime: 44×44 lime square with an arrow, the "go" button under split headings
  notch-card:  jam-deeper ground, 1px line-on-dark border, top-left and bottom-right corners cut 18px; label row at the bottom-right: name in white, year in lime
  photo-chip:  a photograph at 1 of 4 sizes with a caption label 8px above it, no border, no radius; greyscale archive photos stay greyscale
  marquee-big: one line of display-caps, 2 rows moving opposite ways, with an SVG scribble drawn over the centre
  split-head:  two display-caps words side by side, a lime script word laid across the first

motion:
  ground-morph:   the page background eases (900ms) to each section's data-ground when the section reaches mid-screen; text colour follows
  line-rise:      display lines rise from a mask (1.1s, cubic-bezier(.2,.8,.2,1)), 90ms stagger
  word-light:     statement words light from 25% to 100% opacity as the line passes mid-screen
  depth-scroll:   collage photos move at 0.85–1.25× scroll speed (translateY only), labels move with their photo
  scribble-draw:  stroke-dashoffset from full to 0 across the marquee section's scroll
  clip-grow:      full-bleed photo opens from an inset 12% rounded frame to full-bleed as it scrolls in
  preloader:      lime counter 1945 → 1958 → today over jam-dark, then a lime panel wipes up (1.6s total, skipped on reduced motion)
  hover:          cards lift 4px and their product rises; pills step 2px; images zoom 1.03 inside frame
  reduced-motion: everything at rest, final states shown, preloader skipped

layout:
  - hero: full-bleed background video, caps headline bottom-left, lime pill top-right
  - every big heading is centred caps with 1–3 serif lime words
  - collage sections are free-placed on a 12-column grid with uneven rows; never a regular grid
  - dark hall-of-fame grid: 4 columns of notch-cards, staggered vertically by half a card on even columns
  - one full-bleed photograph per page (clip-grow)

do:
  - mix caps and serif in the same line; lime only on dark, jam only on light
  - caption every collage photo with PLACE, YEAR in label type
  - use real Malas archive and campaign images; keep archive photos greyscale
dont:
  - no Lando assets, copy, helmets, signatures or contour-line pattern; the line motif here is a juice-drip line
  - no gradients except the video scrim; no shadows except under cut-out products
  - no violet
