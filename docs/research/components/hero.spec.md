# HeroSection Specification

## Overview
- **Target file:** `src/components/sections/HeroSection.tsx` → `export function HeroSection()`
- **Screenshots:** `desktop-02-hero.png`, `desktop-hero-dropdown-open.png`, `tablet-02-hero.png`, `mobile-02-hero.png`
- **Dumps:** `desktop-02-hero.txt`, `tablet-02-hero.txt`, `mobile-02-hero.txt`
- **Interaction model:** scroll-linked parallax (video) + click dropdowns + hover

## Layout (desktop 1440×900 — section height = 100vh, measured 900 at 900px viewport; use `h-screen` / `min-h-[100svh]` per dumps on mobile)
- section bg #080808, relative, overflow hidden.
- Container: padding 140px 40px 0, flex column justify-end, align center, clip.
- Layers (all absolute inset-0):
  1. Video wrapper (parallax) → `<video src="/videos/hero.mp4" poster="/images/video-poster.webp" autoPlay muted loop playsInline>` object-cover.
  2. Overlay: bg #080808 opacity .4, `mix-blend-mode: darken`.
  3. Gradient: `linear-gradient(90deg, #121212 0%, rgba(18,18,18,0) 50%)`, blend darken.
  4. Gradient: `linear-gradient(180deg, rgba(18,18,18,0) 62%, #080808 100%)`, blend darken.
- Text container (max 1340, top 280 → bottom): padding 0 0 44px 40px, flex column gap 100px, justify-end.
  - Left vertical line: 2px wide, full height of text container, `linear-gradient(rgba(255,255,255,.2) 0%, rgba(255,255,255,0) 89.591%)`, at the container's left edge.
  - h1 "Luxury real estate, built on results": Spectral **104px/95.68px w300 ls -5.2px** white, width 550 (wraps into 3 lines).
  - Bottom block (gap 32px): paragraph TASA 18px/24.3px ls -0.36px white, width 640.
  - **Filter bar**: 1300×85, bg rgba(0,0,0,.65), backdrop-blur 10px, padding 22px 32px, flex row gap 16px, align center:
    - Search box 280×41: bg white, radius 10px, padding 12px 20px 12px 15px; MagnifyingGlass 14px #080808 at opacity .65 + "Search" TASA 15px/16.5px #080808 opacity .65 (make it a real `<input placeholder="Search">`).
    - 3 dropdown triggers (each 215×37, padding 10px 16px, space-between): label TASA 15px/16.5px white + CaretDown 15px rgba(255,255,255,.45).
      Separated by 1×41 lines rgba(255,255,255,.15).
    - "See all properties" link 215×40 → `/listings`, TASA 15px/18px white, centred, 1px border rgba(255,255,255,.45) (Framer ::after), hover opacity .85.

## Behaviours
- **Parallax**: video wrapper `y = scrollY * 0.1` (use `useScroll()` + `useTransform(scrollY, v => v * 0.1)`).
- **Dropdowns**: click a trigger → list opens ABOVE the bar (bottom of list sits 10px above the bar top ≈ y 784 when bar top 794),
  left-aligned with trigger +7px, width 200, bg #080808, padding 2px 0; rows: 42px tall, outer padding 2px 4px,
  inner padding 10px 12px, TASA 16px/18px white; row hover bg rgba(15,15,15,.996)… (slightly lighter: use #151515 on hover).
  Click option → becomes the trigger label; click outside / trigger again → close. Only one open at a time.
  Fade/slide in ≈0.2s.
  - Property Type: Apartment / Duplex / Condo / Penthouse / Villa
  - Price Range: < $100K / $100K - 500K / $500K - 1M / $1M +
  - City: Los Angeles / San Diego / Beverly Hills / Newport Beach / Santa Monica

## Responsive
Read tablet/mobile dumps carefully: on phone the h1 shrinks, filter bar stacks (check `mobile-02-hero.txt`), padding 15px.

## Text (verbatim)
Luxury real estate, built on results
Explore a curated selection of premium properties across the most desirable markets—carefully chosen for lifestyle, value, and long-term investment potential.
Search · Property Type · Price Range · City · See all properties
