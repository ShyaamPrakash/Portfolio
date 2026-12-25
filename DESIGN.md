---
name: Shyaam P Portfolio
description: Light typography on black, an assembled particle name and a cobalt-to-gold processor journey into project credits.
colors:
  cobalt: "#244bff"
  ice-blue: "#a9c8ff"
  black: "#08090b"
  graphite: "#101114"
  panel: "#14171e"
  porcelain: "#f3f3f0"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo Narrow, Arial, sans-serif"
    fontSize: "clamp(56px, 16vw, 260px)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.04em"
  body:
    fontFamily: "Manrope, Arial, sans-serif"
    fontSize: "16px"
    lineHeight: 1.55
  label:
    fontFamily: "IBM Plex Mono, monospace"
    fontSize: "11px"
spacing:
  page-gutter: "clamp(22px, 5vw, 84px)"
---

# Design System

## Overview

The processor is the recurring visual motif of Shyaam's portfolio. The opening screen holds only a particle-assembled “S” that becomes “SHYAAM P” and the line “Software Systems student”. Native scroll then descends through a cobalt chip, a nine-gate ASCII tunnel and a gold memory chip whose die reads “PROJECTS”, handing off to a Marvel-style project credits sequence and a particle “Contact Me.” finale. The top of the composition remains free of navigation chrome.

## Colors

Porcelain lettering sits on black and graphite throughout the site. Ice blue highlights links and circuitry. Cobalt accents the processor and project illustrations; gold carries the memory chip and the PROJECTS reveal. Each project card owns a restrained accent (blue for BunkMart, steel for CanteenLedger, cyan for House Price Estimator, amber for MeowMic, teal for Meridian).

## Typography

Use Archivo Variable for large expressive headings, Manrope for descriptions and IBM Plex Mono for technical information. Keep the full name together. Project titles are large cinematic display type; camel-case names may break at their seam (Canteen / Ledger) rather than mid-word.

## Layout

Use fluid page gutters and native vertical scrolling. The flight pins in one viewport while the page supplies a long scroll track. Project credits pin a single full-frame card at a time, alternating copy and authored artwork; the final card stays until Contact. At 760px and below, cards stack vertically with the artwork beneath the copy. All project actions and Contact links remain normal links.

## Elevation & Depth

The Three.js processor, ASCII gates and gold memory module supply physical depth. Project cards layer a radial accent glow, dot field and drop-shadowed SVG illustration over flat black. Case-study surfaces remain flat editorial paper-like panels.

## Shapes

The square die and rectangular gates recur throughout the scene. Project actions are pill-shaped outlines; controls have restrained corners and visible focus outlines.

## Components

The particle name sequence samples the live heading, morphs from a central S and hands off to a crisp lockup and delayed role line. The tunnel opens into a gold die texture that scales with the viewport until PROJECTS fills the lens. The credits reel introduces each project in turn with count, title, description, link and artwork; the last stays pinned. The contact heading draws its particles from the letter shapes and responds to pointer movement.

## Do's and Don'ts

- Preserve the wordless opening apart from the name and “Software Systems student”.
- Keep the tunnel noticeably longer than the earlier six-gate version and preserve the extra travel to the gold chip.
- Use actual project data and clearly authored illustrations; keep MeowMic and Meridian as curated live-product entries.
- Keep animation optional. Respect reduced motion with a static name lockup, stacked project cards and solid contact text.
