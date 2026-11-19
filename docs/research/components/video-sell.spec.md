# VideoSection + SellSection Specification

## VideoSection (video showcase + partners)
- **Target file:** `src/components/sections/VideoSection.tsx` → `export function VideoSection()`
- **Screenshots/Dumps:** `*-10-video.png|txt`
- **Interaction model:** click (play/pause toggle), otherwise static
- Layout (desktop): bg #080808, padding 40px 40px 80px. Inner box 1340 (padding 20px 20px 10px, gap 120px), hairline top/left/right
  1px rgba(255,255,255,.08) (no bottom).
  - Video 1300×620, overflow hidden: `<video src="/videos/showcase.mp4" poster="/images/video-poster.webp" autoPlay muted loop playsInline>` cover.
    Glass button bottom-left (x+24, bottom 20): h 32, bg rgba(255,255,255,.07), backdrop-blur 25px, radius 1000px, padding 7px 15px 7px 8px,
    gap 3px: icon 19×17 white (PauseIcon ↔ PlayIcon) + "Pause"/"Play" TASA 16px/17.6px white. Click toggles `video.pause()/play()`.
  - Content row (padding 0 24px 0 32px, gap 80px):
    left 519 wide (padding-left 36, left line 1px `linear-gradient(rgba(255,255,255,.4),rgba(255,255,255,0))` opacity .8):
    Eyebrow "/ OUR partners" then h4 Spectral **38px/41.8px w300 ls -1.9px** white:
    "We collaborate with respected developers, brokerages, and private clients—building long-term relationships grounded in results."
    right: 2×2 logo grid (cells 310×120, gap 24px): logo images 120×70 centred (`/images/partner-1..4.png`), each cell has
    hairline top+right 1px rgba(255,255,255,.05) (right-column cells top only).
- Responsive per dumps.

## SellSection ("Sell with us")
- **Target file:** `src/components/sections/SellSection.tsx` → `export function SellSection()`
- **Screenshots/Dumps:** `*-11-sell-with-us.png|txt`
- **Interaction model:** static + PillButton hover
- Layout (desktop): bg #080808. A background-image panel (`/images/sell-bg.jpg`, ≈1393×896 image area, inset like the Perspective card —
  read the dump for the exact frame/radius/overlay) containing: left label "Sell with us" (TASA 15px uppercase opacity .8),
  h3 Spectral "Position your home to achieve the best result"; right: paragraph "We combine market insight, strategic positioning, and precise negotiation to ensure your property stands out."
  + `<PillButton href="/sell" label="Sell your property" variant="dark" className="w-[275px]" />`.
  Then 3 white feature cards (each ≈449 wide, padding per dump) overlapping the panel bottom: icon 24px #080808 (PresentationIcon / ChartBarIcon / ShootingStarIcon) +
  title Spectral (dark) + text (opacity .8, 309 wide):
  1. Strategic property positioning — Every home is prepared and presented with intent—ensuring it attracts the right buyers and commands attention in the market.
  2. Pricing built on market insight — We analyze local demand, timing, and comparable sales to position your home for maximum sales value and strong offer potential.
  3. Negotiation focused on results — From first interest to final agreement, every step is handled with clarity and precision to secure the best possible outcome.
  Then a stats row (3 columns separated by vertical hairlines): $1.2B+ / Closed sales volume · 120+ / Homes sold across California · 95% / Listings sold above asking
  (numbers Spectral, labels TASA — read sizes in the dump).
- Responsive per dumps.
