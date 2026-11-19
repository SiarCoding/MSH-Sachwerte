# ListingsSection + OffPlanSection Specification

## Overview
- **Target files:** `src/components/sections/ListingsSection.tsx` (`export function ListingsSection()`),
  `src/components/sections/OffPlanSection.tsx` (`export function OffPlanSection()`). You may add a shared local helper file
  `src/components/sections/PropertyCardParts.tsx` if useful.
- **Screenshots:** Listings `desktop-04-propreties.png` (+ tablet/mobile-04); Off-plan `desktop-09-propreties.png` (+ tablet/mobile-09)
- **Dumps:** `desktop-04-propreties.txt`, `desktop-09-propreties.txt`, tablet/mobile variants
- **Interaction model:** static + hover (image zoom on cards, PillButton)

## Shared header pattern (both sections)
Centered: Eyebrow ("/ To buy" | "/ Off-plan") → h2 Spectral (see dump, ~50px w300) → paragraph (500 wide, opacity .8, centred).
Right-aligned `<PillButton variant="dark" className="w-[275px]">` row below ("See all listings" → /listings | "See new projects" → /off-plan).
Then a 3-column grid of cards (427 wide each at desktop, gap per dump).

## Listing card (section 04)
- `<a href="/listings/...">`. Image frame 427×340, overflow hidden; image object-cover; bottom gradient overlay visible in screenshot (check dump `bgi`).
- Below: location row (MapPin 12px opacity .75 + text opacity .7, wrapper .85), title Spectral (~25px), row with 2 chips
  (Bed icon + "3 Beds", Shower icon + "3 Baths": chips 25px tall, padding, opacity .9, text .8) and price on the right.
- Data:
  1. Bel Air, Los Angeles — Forest hills apartment — 3 Beds — 3 Baths — $462,000 — /images/listing-1.webp
  2. The Flats, Beverly Hills — Centro lane penthouse — 3 Beds — 2 Baths — $749,000 — /images/listing-2.webp
  3. Downtown, Santa Monica — Sobhaland apartment — 1 Beds — 1 Baths — $99,000 — /images/listing-3.webp
- Header text: "/ To buy" · "Featured listings" · "Handpicked residences that define luxury living only for discenrning buyers." (keep the typo) · "See all listings"

## Off-plan card (section 09)
- Image frame 427×360. Below: location row, title, "From $1.2M" price line (opacity .9), then chips "Handover: Q2 2027" and
  "Payment plan: 50/50" (chip order in DOM differs from visual — follow screenshot: Handover chip first/left, then Payment plan).
- Data:
  1. Bel Air, Los Angeles — Pacific Crest residences — Payment plan: 50/50 — Handover: Q2 2027 — From $1.2M — /images/offplan-1.webp
  2. Marina District, San Diego — Marina Vista apartments — Payment plan: 70/30 — Handover: Q4 2026 — From $2.5M — /images/offplan-2.webp
  3. The Flats, Beverly Hills — Oceanfront Terraces — Payment plan: 60/40 — Handover: Q4 2027 — From $1.8M — /images/offplan-3.webp
- Header text: "/ Off-plan" · "New launches" · "Access newly released developments across California’s most sought-after markets—positioned for long-term value." · "See new projects"
- Section 08 (Testimonial) sits right above; Off-plan section top has a hairline separator in the screenshot — check dump.

## Behaviours
- Card hover: image scale 1 → 1.04 (`whileHover` on the card, transition spring stiffness 400 damping 40 or 0.35s ease-out). Frame clips.

## Responsive
Follow tablet (1024) and mobile (390) dumps: grid likely becomes horizontal scroll or 1 column on phone — replicate what the dump/screenshot shows.
