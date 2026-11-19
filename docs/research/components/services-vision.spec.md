# ServicesSection + VisionSection Specification

## ServicesSection
- **Target file:** `src/components/sections/ServicesSection.tsx` → `export function ServicesSection()`
- **Screenshots/Dumps:** `*-05-services.png|txt` (desktop/tablet/mobile)
- **Interaction model:** hover-driven rows
- Layout (desktop): bg #080808. Header: Eyebrow "/ Our services" + h3 Spectral (see dump) "Tailored realty services designed to deliver results".
  Then 3 rows, each a full-bleed 250px tall link (rows separated by hairlines — check dump/screenshot; last row has bottom line).
  Row content (inner max 1340): left "Content" (number badge 32×32, 1px border rgba(255,255,255,.5) radius 50px, digit TASA 20px/26px white;
  + paragraph TASA 18px white 320 wide, gap to badge 48px) · right: big word Spectral **130px** white ("Buy"/"Rent"/"Sell", 490 wide cell)
  + LongArrowIcon 150×150 white inside a 221px-wide cell (arrow starts at the cell's left).
- **Hover (per row):** background image strip (absolute) — at rest: opacity 0, inset 15px horizontally and 15px vertically
  (1410×220 inside 1440×250); on hover: opacity 1, inset 0 (1440×250). Image object-cover with overlay rgba(0,0,0,.7) on top.
  Arrow slides right 71px (to the right edge of its cell). Spring ~250ms.
  Images: Buy `/images/service-buy.jpg`, Rent `/images/service-rent.jpg`, Sell `/images/service-sell.jpg`.
- Text (verbatim):
  1 — Access carefully selected homes across California’s most desirable neighborhoods. From private listings to final negotiations, we guide every step with clarity & insight. — Buy
  2 — Discover refined rental opportunities that match your lifestyle and timing. We handle the search, viewings, and agreements with a smooth, well-managed process from start to finish. — Rent
  3 — Position your home to stand out and achieve the strongest result. From pricing and presentation to negotiation and closing, every detail is handled with precision and intent. — Sell
  Links: /listings, /listings, /sell.

## VisionSection ("Every move matters")
- **Target file:** `src/components/sections/VisionSection.tsx` → `export function VisionSection()`
- **Screenshots/Dumps:** `*-06-vision.png|txt`
- **Interaction model:** SCROLL-DRIVEN (sticky image column + text blocks). Do NOT build tabs.
- Layout (desktop): section bg white, padding 100px 40px 40px, height ≈2118. Container gap 80px:
  `<SectionRule tone="light">Every move matters</SectionRule>` (row padding-top 30, height 48, text #080808).
  Then row gap 40px:
  - Left 663 wide, `position: sticky; top: 100px`, padding-bottom 50; image stack 597×660 (3 images absolutely stacked):
    order top→bottom visually: Image1 = `/images/vision-3.webp` (object-position 50% 0%), Image2 = `/images/vision-2.png`, Image3 = `/images/vision-1.png`.
  - Right 637 wide: padding 0 0 120px 40px, column gap 55px, left vertical line 1px full height
    `linear-gradient(rgba(0,0,0,.2) 0%, rgba(0,0,0,0) 79.179%)`. Three blocks 540px tall, padding-right 30, content vertically centred:
    h3 Spectral **42px/44.52px w300 ls -2.1px** #080808 (567 wide).
- **Behaviour:** active image index = the last text block whose top has crossed 50% of the viewport height.
  Block 1 → vision-3.webp, block 2 → vision-2.png, block 3 → vision-1.png. Crossfade (opacity, ≈0.5s) of the stacked images.
  Use `useScroll` per block or IntersectionObserver with `rootMargin: "0px 0px -50% 0px"`.
- Text (verbatim):
  1. Access exceptional properties across California’s most sought-after neighborhoods with confidence.
  2. Move forward with confidence, supported by insight, discretion, and proven experience.
  3. Position every opportunity with strategy, precision, and deep understanding of market dynamics.
- Responsive: phone/tablet per dumps (probably image above each text, no sticky) — follow mobile-06 dump/screenshot.
