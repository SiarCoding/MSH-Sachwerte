# BlogSection + ContactSection Specification

## BlogSection
- **Target file:** `src/components/sections/BlogSection.tsx` → `export function BlogSection()`
- **Screenshots/Dumps:** `*-12-blog.png|txt`
- **Interaction model:** hover (image zoom 1.05, PillButton light)
- Layout (desktop): bg white, height 835. Header row: left Eyebrow-like "Latest blog" (dark, see dump) + h3 Spectral #080808
  "Insights on real estate and market trends"; right `<PillButton href="/blog" label="See all insights" variant="light" className="w-[275px]" />`.
  Grid 3 columns (430.66 each, gap 32px 24px, row 390). Card: image frame 407×290 (overflow hidden; image scales 1 → 1.05 on hover),
  date (TASA small, grey) + title Spectral #080808. Cards have a left vertical hairline between them (see screenshot).
- Data:
  1. Sep 5, 2024 — What buyers should know before purchasing in California — /images/blog-1.png — /blog/what-buyers-should-know
  2. Jun 19, 2025 — How to position your home to achieve good sale outcome — /images/blog-2.webp — /blog/how-to-position-your-home
  3. Jul 10, 2024 — Understanding off-plan investments in California — /images/blog-3.webp — /blog/understanding-off-plan
- Bottom of section: hairline separator above Contact (check dump).

## ContactSection
- **Target file:** `src/components/sections/ContactSection.tsx` → `export function ContactSection()` (client; no backend — prevent default + show nothing / reset)
- **Screenshots/Dumps:** `*-13-contact.png|txt`
- **Interaction model:** form inputs + submit hover
- Layout (desktop): bg white. Left: h2 Spectral #080808 "Let’s discuss your next move" + paragraph
  "Share your details and we’ll connect with you to understand your goals, timeline, and the opportunities best suited to your next step." (grey/opacity per dump).
  Right: form grid 2 columns — Your name | Your email; Contact number | Prefered contact (select); I'm looking to (select) | Select location (select);
  Your enquiry (textarea, full width); Submit button. Fields are underline-style (labels/placeholders TASA uppercase small, bottom border) — copy exact
  values from the dump (INPUT/SELECT lines include placeholder, font, color, options). Selects show a chevron (Framer uses a CSS mask chevron 16px, bg #999).
  - PREFERED CONTACT options: Phone / Email / WhatsApp
  - I'M LOOKING TO options: Buy a property / Rent a property / Sell a property / Something else
  - SELECT LOCATION options: Los Angeles / Beverly Hills / Santa Monica / Newport Beach / San Diego / Somewhere else...
  - Submit: dark pill (bg #080808, white "Submit", round white circle with ArrowUpRightIcon 20px) — see screenshot; hover opacity .9,
    icon rotates 45° and grows 20 → 28px.
- Responsive per dumps (stacks on phone).
