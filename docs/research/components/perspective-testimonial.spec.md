# PerspectiveSection + TestimonialSection Specification

## PerspectiveSection
- **Target file:** `src/components/sections/PerspectiveSection.tsx` → `export function PerspectiveSection()`
- **Screenshots/Dumps:** `*-07-perspective.png|txt`
- **Interaction model:** TIME-DRIVEN ticker (not scroll-linked)
- Layout (desktop, white section ≈946 tall): a background-image card (`/images/perspective-bg.webp`, ≈1393×946 area per dump —
  check exact frame/inset in the dump; it is inset ≈ 145px left/right in the screenshot, i.e. max ~1150 wide) containing:
  left: Eyebrow-like label "Our perspective" (dark text, opacity .8, 500 wide) + h3 Spectral (~38–42px, see dump)
  "Defined by detail, shaped by experience & guided by market understanding"; right (x≈930, 455 wide, opacity .9): paragraph
  "Every property is presented with intent—balancing design, positioning, and timing to achieve the strongest possible outcome."
  Below/overlapping the card bottom: a full-width ticker row of images.
- **Ticker:** 4 images 540 wide, heights alternate 380 / 340 (gallery-1.webp 380, gallery-2.jpg 340, gallery-3.webp 380, gallery-4.jpg 340),
  gap 28px, vertical alignment per screenshot (centred). Duplicate the list and animate `translateX(0 → -50%)` linearly, infinite,
  speed ≈61 px/s → duration = (4×540 + 4×28)/61 ≈ 37s. Use the `animate-ticker` utility with `[--ticker-duration:37s]` or motion.
  Ticker starts offset ≈ -430px (first image partially cut at left edge).
- Responsive per tablet/mobile dumps (smaller images on phone).

## TestimonialSection
- **Target file:** `src/components/sections/TestimonialSection.tsx` → `export function TestimonialSection()`
- **Screenshots/Dumps:** `*-08-testimonial.png|txt`, `desktop-testimonial-state1.png`
- **Interaction model:** CLICK-driven pager (no autoplay)
- Layout (desktop): bg #080808, padding 120px 40px 90px, inner gap 80px.
  `<SectionRule tone="dark">What our clients say</SectionRule>`; then row 1340×580: image 650×580 (object-cover) | text column 690 (padding 20):
  QuoteIcon 80×80 white, gap 8, quote h4 Spectral **38px/41.8px w300 ls -1.9px** white (650 wide), then 32px gap, name TASA 20px/26px ls -.5px white,
  role TASA 18px/24.3px ls -.36px white opacity .7 (gap 2px). Pager pinned to the bottom of the column (space-between):
  3 circles 37×37 (padding 7px, radius 50px, 1px border rgba(255,255,255,.5)), digit TASA 20px/26px white, gap 12px;
  inactive opacity .3, active 1; hover opacity 1 + scale 1.05.
- Click: swap image/quote/name/role instantly (you may add a very short 0.2s opacity fade); pager opacity animates ~0.25s.
- Data:
  1. /images/testimonial-1.webp — "Working with Daniel Ashford brought clarity to decisions we had been delaying for months. The strategy & communication made the entire process feel structured and controlled from start to finish." — Daniela Collins — Founder & Investor
  2. /images/testimonial-2.webp — "Daniel and his team handled every detail with precision and discretion. From positioning to negotiation, the process was clear & efficient and the outcome exceeded our expectations in both timing and value." — Lauren Mitchell — Private Client
  3. /images/testimonial-3.webp — "We were navigating a competitive market, but Daniel’s insight & negotiation approach made all the difference. Every step was handled with confidence, giving us a strong position and a smooth closing." — Jonathan Reed — Business Owner
- Below the row (bottom of section) there is a hairline separating it from the Off-plan section — check screenshot/dump.
- Responsive per dumps (stacks on phone: image on top).
