# Footer Specification

## Overview
- **Target file:** `src/components/sections/Footer.tsx` → `export function Footer()` (renders the architecture image band AND the footer)
- **Screenshots:** `desktop-14-desktop.png` (footer), `desktop-full.png` (image band between Contact and footer at y≈13368–13748),
  `tablet-14-tablet.png`, `mobile-14-phone.png`, `mobile-full.png`
- **Dumps:** `desktop-14-desktop.txt`, `tablet-14-tablet.txt`, `mobile-14-phone.txt` (ignore the many 0×0 hidden `input` lines — Framer form internals)
- **Interaction model:** static + hover on links (check: footer links have no measurable hover change; you may add opacity .7 on hover)

## Image band
Full-width `/images/footer-architecture.webp` (natural 7680×2029), rendered 1440×≈380 (desktop: 1425×414 measured at a 1425 layout width) —
object-cover; it sits directly above the footer (white Contact section above it). Check `desktop-full.png` for crop. On phone it is shorter (see mobile-full.png).

## Footer (desktop 1440 × 929)
- bg #080808, padding 0 40px. Container max 1340: padding-top 140px, column gap 130px.
- **Top** row (gap 80/60): 
  - Left (476 wide, gap 22): h6 Spectral **25px/30px w300 ls -1.25px** white "Insights on market trends, opportunities, and key movements";
    newsletter form 340×42 (bg #080808, radius 8px, padding 4px, 1px hairline rgba(255,255,255,.08)): email input (padding 8px 2px 8px 14px,
    TASA 16px white, placeholder "Your email") + 34×34 submit (bg rgba(255,255,255,.08), radius 6px, 1px hairline rgba(255,255,255,.2), DiagonalArrowIcon 18px white).
    Note under it: "Your data is handled with discretion" TASA 16px/17.6px white opacity .65 (gap 11px).
  - Right: "COMMON SEARCHES" label + two link columns (see dump for exact font sizes/colors):
    col 1: Apartment / Condo / Villa / Duplex / Penthouse — rendered as "<Type> for sale & rent in California"
    col 2: "Properties for sale in <City>": San Diego / Los Angeles / Beverly Hills / Newport Beach / Santa Monica
- **Middle** (hairline top 1px rgba(255,255,255,.08)): left LogoMark 64×64 in sand #E6BD97 (check color in screenshot) + text
  "Ashford & Co represents exceptional properties across California—connecting clients with opportunities worth pursuing.";
  right 3 menus:
  MENU: Home / Buy & Rent / Off-plan / Sell property / About us / Contact
  MENU: Agents / Blog / Agent CMS / Blog CMS / 404
  SOCIALS: Twitter / Facebook / LinkedIn / Instagram / Tiktok
- **Bottom footer** (hairline top): "© Copyright Ashford & Co. 2026" centred.
- Read every size/colour/gap from the dump; the menu links may use the duplicate-text roll effect (dump shows each link text twice) → use `RollText`.

## Responsive
Phone/tablet per dumps (columns stack).
