# 2026 Personal Year Review - Specification Document

This document outlines the design system, layout structure, animation strategy, storytelling tone, and architectural breakdown for the 2026 Personal Year Review web experience. Inspired by award-winning Awwwards websites, the site combines a stark monochrome foundation with vibrant accent colors, large-scale typography, generous whitespace, uneven asynchronous layouts, custom SVG art, and data-driven interactive visualizations.

---

## 1. Core Visual & Design Identity

### 1.1 Color Palette
* **Base / Monochrome Foundation:**
  * Background: `#0a0a0a` (Deep Obsidian / Near Black)
  * Surface / Cards: `#141414` (Off-black)
  * Text Primary: `#f4f4f5` (Zinc 100)
  * Text Muted: `#71717a` (Zinc 500)
  * Borders / Lines: `#27272a` (Zinc 800)
* **Accents (Awwwards Vibe):**
  * `#a7c957` (Sage Green — growth, milestones)
  * `#bc4749` (Terracotta / Red — challenges overcome, passion)
  * `#fff3b0` (Soft Butter Yellow — highlights, key numbers)
  * `#283618` (Dark Olive — grounding, deep contrast elements)
  * `#219ebc` (Cyan / Electric Blue — tech metrics, GitHub stats)
  * `#8338ec` (Vibrant Purple — creative pursuits, deep work)
  * `#ff006e` (Hot Pink / Magenta — peak moments, energy)

### 1.2 Typography & Scale
* **Display / Headings:** Massive font scaling (clamp utilities ranging from `3rem` to `8rem`), heavy weight, tight letter spacing, uppercase options for impact headers.
* **Body & Data Text:** Clean grotesque sans-serif with generous line height (`1.6` to `1.8`), large readable data figures (`font-variant-numeric: tabular-nums`).

### 1.3 Layout & Spatial Philosophy
* Non-traditional grid system with intentional asymmetry, overlapping elements, floating badges, marquee ticker elements, and generous whitespace.
* Non-traditional header (floating capsule navigation, live timestamp / status widget, sound toggle or interactive cursor) and non-traditional footer (immersive closing reflection, massive sign-off typography, secret easter egg interaction).

### 1.4 Opening Site Loader
* Start with a full-viewport near-black overlay, a restrained sage glow, and compact monospaced archive labels that echo the `R/26` identity.
* Use one oversized editorial line — “A year, in motion.” — and a thin sage progress rule for a deliberate, quiet opening rather than a generic spinner.
* Keep the loader visible for five seconds, prevent the document from scrolling during that time, then fade it away and restore scrolling.
* Respect reduced-motion preferences by holding the progress indicator still and removing the exit transition; keep the five-second display duration consistent.

---

## 2. Storytelling Tone & Copywriting
* **Tone:** Positive, encouraging, hopeful, with witty, self-aware developer/creator humor.
* **Narrative Arc:**
  1. **The Hook (Hero):** Bold headline framing 2026 not as a calendar year, but as an epoch.
  2. **The Velocity (GitHub & Code):** Stats, contributions, and commits wrapped in witty commentary.
  3. **The Ups & Downs (Line Chart):** Emotional and productivity trajectories through the months.
  4. **The Palette of Work (Donut Chart):** Time distribution across code, design, writing, and chaos.
  5. **The Daily Rhythm (Strip Chart):** Heatmap / strip representation of deep work vs. rest.
  6. **Closing Horizon (Footer):** Hopeful message looking toward 2027.

---

## 3. Architecture & File Structure

To ensure maintainability and ease of editing, the codebase is modularized:

```
recap-2026/
├── index.html                  # Main markup structure
├── spec.md                     # This specification document
├── src/
│   ├── css/
│   │   ├── variables.css       # Design tokens, colors, typography scales
│   │   ├── base.css            # Reset, global typography, scrollbar, selection
│   │   ├── layout.css          # Non-traditional grid, header, footer styles
│   │   ├── components.css      # Cards, buttons, badges, charts wrappers
│   │   └── animations.css      # Keyframes, scroll-reveal initial states
│   └── js/
│       ├── main.js             # Entry point, initialization
│       ├── animations.js       # Anime.js timelines, scroll triggers (IntersectionObserver / Lenis)
│       ├── charts.js           # Vanilla JS / SVG chart rendering (Line, Donut, Strip)
│       └── interactions.js     # Easter eggs, tooltips, sound effects / toggle
```

---

## 4. Component & Chart Specifications

1. **GitHub Stars & Contributions Widget:**
   * Live animated counters incrementing on scroll entry.
   * Highlight badge with glowing accent color (`#219ebc`).
2. **Line Chart (Trajectory & Momentum):**
   * Custom SVG line graph with smooth bezier curves and glowing gradient stroke.
   * Interactive hover tooltips showing month-by-month highlights.
3. **Donut Chart (Energy & Time Allocation):**
   * SVG arc segments colored with distinct accent colors (`#8338ec`, `#a7c957`, `#ff006e`, etc.).
   * Center summary text on hover.
4. **Strip Chart (Daily Consistency / Timeline):**
   * Multi-segmented horizontal progress / activity strip representing 365 days aggregated into key sprints.
