# AboutSection Specification

## Overview
- **Target file:** `src/components/sections/AboutSection.tsx` → `export function AboutSection()`
- **Screenshots:** `desktop-03-about.png`, `tablet-03-about.png`, `mobile-03-about.png`
- **Dumps:** `desktop-03-about.txt`, `tablet-03-about.txt`, `mobile-03-about.txt`
- **Interaction model:** scroll-linked parallax (portrait) + fade-up on enter (metrics) + hover (PillButton)

## Layout (desktop)
- section bg #080808, padding 40px 40px 0. Container max 1340: padding 120px 0 100px, flex column gap 150px.
- Top hairline: 1px full width rgba(255,255,255,.15) at the container top (absolute at y=40 → i.e. top of container, before the 120px padding).
- **Intro** row (padding-top 40, row, gap 0, align start):
  - Image wrapper 616 wide; image frame 481×536 clipped; `<Image src="/images/about-portrait.webp">` sized 481×590 object-cover,
    vertically parallaxed inside the frame (see behaviour).
  - Content column (724 wide, padding 28px 0 0 32px, gap 70px), left vertical line 2px full height
    `linear-gradient(rgba(255,255,255,.2) 0%, rgba(255,255,255,0) 90%)`.
    - Top group gap 28px: [Eyebrow "/ About us" + h3 gap 14px] then paragraph.
    - h3 Spectral **50px/53px w300 ls -2.5px** white (692 wide).
    - Paragraph TASA 18px/24.3px ls -0.36px white, opacity .8, width 640.
    - `<PillButton href="/about" label="More about us" variant="dark" className="w-[275px]" />`
- **Metrics** row: 4 cards 317 wide, gap 24px, `items-end`; heights 300 / 330 / 360 / 390.
  Card (`<a>`): padding 20px, bg `linear-gradient(271deg, rgba(15,15,15,0) 0%, #0F0F0F 100%)`, left hairline 1px rgba(255,255,255,.08),
  column space-between. Amount Spectral **72px/73.8px w300 ls -3.96px** white; title TASA 15px/20.25px ls .3px uppercase white.
  Values: 18+ / expert personnel · 85% / sold above asking · 350 / Homes sold · $1.9B / Closed sales volume.

## Behaviours
- **Portrait parallax:** `useScroll({ target: frameRef, offset: ["start end", "end start"] })`, `y = useTransform(progress, [0,1], [-53, 30])`
  applied to the image (image is 590 tall in a 536 frame, starting at top -? — center it so there is slack both ways; measured transform -61 → +39 over the page).
- **Metrics fade-up:** whole Metrics row `initial {opacity:0, y:20}` → `whileInView {opacity:1, y:0}`, `viewport {once:true, amount: 0.3}`, ≈0.6s ease-out.

## Responsive
Tablet/phone: intro stacks (image above content), metrics become 2×2 / stacked — follow the dumps exactly (card heights on phone may be equal).

## Text (verbatim)
/ About us
Ashford & Co. is an agency delivering trusted luxury real estate expertise in California
We represent buyers and sellers across prime markets, combining deep local knowledge with a highly personalized approach—ensuring every decision is informed and every transaction is handled with care. Clients work with us for clarity, discretion, and results.
More about us
