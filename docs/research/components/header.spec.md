# Header Specification

## Overview
- **Target file:** `src/components/sections/Header.tsx` → `export function Header()` (client component)
- **Screenshots:** `desktop-00-desktop.png` (top nav over hero), `desktop-01-desktop-on-scroll.png` (sticky), `mobile-00-tablet-phone.png`,
  `mobile-01-tablet-phone-on-scroll.png`, `mobile-menu-open.png`, `tablet-00/01-*.png`
- **Dumps:** `desktop-00-desktop.txt`, `desktop-01-desktop-on-scroll.txt`, `mobile-00-tablet-phone.txt`, `mobile-01-tablet-phone-on-scroll.txt`,
  `tablet-00/01-*.txt`, mobile menu open state in `behaviors3.txt` ("MOBILE MENU OPEN")
- **Interaction model:** scroll-state (sticky nav appears) + hover (text roll) + click (phone menu)

## Structure
Render TWO navs:
1. **Top nav** — `absolute top-0 inset-x-0 z-[8]` over the hero (hero starts at y=0; the nav does NOT push content).
   Desktop: h 68, padding 0 40px, inner max 1340, row space-between, padding 18px 0.
   - Logo: "Ashford&" Spectral 25px/23px w400 ls -1px white + `LogoMark` 16×16 (white) right after it, gap 4px, link `/`.
   - Center links (gap 10px): Buy & Rent `/listings`, Sell `/sell`, Off-plan `/off-plan`, About `/about`, Agents `/agents`, Blog `/blog`.
     Each link: padding 4px 12px, radius 8px, TASA 16px/17.6px white, `RollText` hover.
     (Framer centers the link group absolutely: group spans x 464–960 at 1440.)
   - Right: "Talk to us" pill `/contact`: bg white, text #080808 TASA 16px/17.6px, padding 7px 24px, radius 40px, h 32;
     hover = RollText + opacity .9.
2. **Sticky nav** — `fixed top-0 inset-x-0 z-[8]`, bg #080808, identical content/layout. Rendered only when `window.scrollY > 2`
   (instant, no animation — matches the measured behaviour). Use a scroll listener with `passive: true`.

## Phone (<810)
- Nav h 50, padding 0 15px, inner padding 12px 0. Logo same size. Hamburger: 30×26 box, two 30×2 white lines, gap 10px (lines at y 18 and 30).
- Sticky phone nav: **white** bg, logo text #080808 and LogoMark dark, hamburger lines #080808.
- Click hamburger → nav becomes a white panel (full width, height ≈538): logo dark, close "X" = the two lines rotated ±45° (23px).
  Links column (top 88, gap 14px): each Spectral 28px/33.6px ls -1.4px #080808, padding 4px 0 — Buy & Rent, Sell, Off-plan, About, Agents, Blog.
  Then "Talk to us" pill: 300×44, bg #080808, radius 40px, padding 9px 24px, text white TASA 20px/26px ls -0.5px centred; 24px bottom padding.
  Animate open with a quick height/opacity transition (≈0.3s). Body scroll is not locked on the original.
- Tablet (810–1199): check `tablet-00-tablet-phone.txt` — tablet also uses the hamburger layout (verify in dump).

## Assets / icons
`LogoMark` from icons.tsx (fill currentColor). `RollText` from `@/components/RollText`.

## Text (verbatim)
Ashford& · Buy & Rent · Sell · Off-plan · About · Agents · Blog · Talk to us
