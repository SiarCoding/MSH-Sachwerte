# Ashford & Co — Behaviours (measured with Playwright at 1440×900)

Raw probe logs: `docs/research/dumps/behaviors-1440.txt`, `behaviors2-1440.txt`, `behaviors3.txt`.
Framer animates with JS springs (no CSS transitions to read). Timings below come from sampling
the computed transform/opacity at 80 ms / 160 ms after hover: ≈55–60 % done at 80 ms, ≈95 % at 160 ms,
settled ≈250 ms → use `{ type: "spring", stiffness: 400, damping: 40 }` or `duration ≈0.35–0.4s, ease [0.22,1,0.36,1]`.

## Global
- No smooth-scroll library (native scroll). No scroll-snap.
- Breakpoints: phone `<810px`, tablet `810–1199px`, desktop `≥1200px` (Tailwind `tablet:` / `desktop:`).
- "Made in Framer" badge bottom-right is Framer chrome → NOT cloned.

## Header
- Two navs. **Top nav** (transparent, white text) sits over the hero and scrolls away with the page.
- **Sticky nav** (bg #080808, identical content) is `position:fixed; top:0; z-index:8`, appears **instantly**
  as soon as `scrollY > ~2px` (present at scrollY=5, absent at 0/1). No slide animation measured.
- Phone: same pattern, but the sticky phone nav is **white** (bg #fff, dark logo + dark hamburger).
- Nav link hover: **text roll** — label slides up and an identical copy rolls in from below (spring ~200 ms).
- "Talk to us" hover: same roll + pill opacity 1 → 0.9.
- Phone: hamburger (2 lines 30×2, gap 10) → opens white panel (h≈538) with Spectral 28px links and a dark
  "Talk to us" pill; the two lines rotate ±45° into an X.

## Hero
- Background video `/videos/hero.mp4` (autoplay, muted, loop, playsInline, object-fit cover, poster `/images/video-poster.webp`).
- **Parallax**: video wrapper `translateY = scrollY × 0.1` (29.7px at scrollY 297, 59.4 at 594).
- Filter bar dropdowns (Property Type / Price Range / City): click → list opens **upwards** above the bar
  (bg #080808, 200px wide, items TASA 16px white, 42px tall rows). See `desktop-hero-dropdown-open.png`.
- "See all properties" hover: opacity 1 → 0.85.

## About
- Portrait image **parallax** inside a clipped frame (img 590px tall in a 536px frame):
  `translateY` grows ≈0.0555 px per scrolled px; ≈ -53px when the frame enters the viewport → ≈ +30px when it leaves.
  Implement with `useScroll({ target, offset: ["start end","end start"] })` → `useTransform(p, [0,1], [-53, 30])`.
- Metrics row: **fade-up on enter** (opacity 0 → 1, y 20 → 0), once.
- Metric cards have staggered heights 300 / 330 / 360 / 390 (static, bottom-aligned).

## Pill button (shared `PillButton`)
- Hover: label crossfade (white→ink or ink→white), small circle bg swaps, arrow rotates -45° → 0° and shrinks 31 → 22px,
  a 35px "fill" circle behind scales up to 520px and floods the pill.

## Listings / Off-plan cards
- Hover: image scales 1 → 1.04 (427×340 → 444×354), spring ~200 ms, clipped by the image frame.

## Services rows
- Hover on a row: background image strip fades in (opacity 0 → 1) and grows from inset 1410×220 (15px inset, centred) to
  full-bleed 1440×250; dark overlay rgba(0,0,0,.7) on top of the image; the 150px long arrow slides right ≈71px
  (from left of its 221px cell to the right edge).

## Vision ("Every move matters") — SCROLL-DRIVEN
- Left column `position: sticky; top: 100px` holding 3 stacked images (597×660).
- Right column: 3 text blocks (each 540px tall, 55px gap). Active image switches when the next text block's top
  crosses ~50% of the viewport (scroll position rel. to section: image2 at ≈ +350px, image3 at ≈ +950px).
- Switch = opacity crossfade of the top image (Image1 → 0 reveals Image2, etc.).

## Perspective gallery ticker — TIME-DRIVEN
- Horizontal ticker of 4 images (540 wide; heights alternate 380 / 340), gap 28px, moves LEFT continuously at
  ≈61 px/s, infinite loop (duplicate the set). Not scroll-linked.

## Testimonial — CLICK-DRIVEN
- Pager "1 2 3" (37px circles, 1px border rgba(255,255,255,.5)). Inactive opacity .3, active 1.
  Hover: opacity → 1, scale 1.05. Click swaps image + quote + name + role **instantly** (pager opacity animates ~250ms).
- No autoplay (content unchanged over 9 s).

## Video showcase
- `/videos/showcase.mp4` autoplay muted loop. Glass pill button bottom-left "Pause" (pause icon) ↔ "Play" (play icon);
  click toggles playback. Pill: bg rgba(255,255,255,.07), backdrop-blur 25px, radius 1000px.

## Blog cards
- Hover: image scales 1 → 1.05 (spring).

## Contact
- Submit button hover: opacity → 0.9, arrow icon rotates 45° and grows 20 → 28px.
