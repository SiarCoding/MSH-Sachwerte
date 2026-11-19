# Builder brief — Ashford & Co clone (read fully before coding)

## Setup (you are in your own git worktree)
1. `git reset --hard 66f97e7` (foundation commit on branch `clone/ashford`; worktrees may start on another branch).
2. Link deps instead of installing: `cmd //c "mklink /J node_modules C:\\Users\\Siar\\Projekte\\ashford-clone\\node_modules"`
   (fallback: `npm install`).
3. Stack: Next.js 16 App Router, React 19, Tailwind v4, TypeScript strict (no `any`), `motion` (import from `"motion/react"`).
   Named exports, PascalCase components, 2-space indent, Tailwind utilities (arbitrary values like `text-[42px]` are fine,
   avoid inline `style` except for motion values / CSS vars).

## How to read the reference data
- **Dumps** `docs/research/dumps/{desktop|tablet|mobile}-NN-<section>.txt` — a computed-style tree of the live section.
  Each line: `tag«FramerName» [x y WxH]` (relative to section) + styles:
  `SERIF` = Spectral (`font-serif`), `SANS`/`SANSVAR` = TASA Orbiter (`font-sans`), `size/line-height wWeight lsLetterSpacing color`,
  `pad`, `flex:dir gap j: a:`, `grid:`, `rad`, `bd`, `bg`, `bgi`, `op`, `tf`, `ov`. Lines `div [x0 y-100 0x0]` are Framer
  wrappers — ignore. Text is verbatim (use it exactly; Framer uppercases via CSS `uppercase` — keep source casing + `uppercase`).
  desktop = 1440px, tablet = 1024px, mobile = 390px viewport.
- **Screenshots** `docs/design-references/{desktop|tablet|mobile}-NN-<section>.png` (same numbering). Look at them.
- **Hairline borders** Framer draws as `::after` overlays (not in dumps). Known ones:
  pill buttons 1px rgba(255,255,255,.08) (dark) / rgba(22,35,27,.16) (light); metric cards left 1px rgba(255,255,255,.08);
  hero "See all properties" 1px rgba(255,255,255,.45); round numbered badges 1px rgba(255,255,255,.5) radius 50px;
  section label rows top 1px rgba(22,35,27,.16) (light) / rgba(255,255,255,.1) (dark); video section inner box
  1px rgba(255,255,255,.08) on top/left/right; partner logo cells top+right 1px rgba(255,255,255,.05);
  footer separators top 1px rgba(255,255,255,.08); footer newsletter form 1px rgba(255,255,255,.08) radius 8px.
  Use the `hairline` utility (globals.css) with `[--hairline:<color>] [--hairline-w:<widths>]`, or plain borders.
- Behaviours (hover/scroll/click timing): `docs/research/BEHAVIORS.md`.

## Breakpoints (Framer) — mobile-first
base = phone (<810), `tablet:` ≥810px, `desktop:` ≥1200px (custom Tailwind breakpoints already defined).
Match desktop 1440 exactly; tablet (1024 dump) and phone (390 dump) as measured. Content width: desktop sections use
40px side padding → 1360 inner, most containers 1340 (the +10px offset in dumps comes from a scrollbar-less 1440 viewport;
treat `x50` as 40px padding + centred max-w-[1340px]).

## Shared components (already exist — import, don't modify)
- `@/components/PillButton` → `<PillButton href label variant="dark|light" className="w-[275px]" />` (the "More about us" style CTA)
- `@/components/RollText` → text-roll hover (parent needs motion `initial="rest" whileHover="hover"`)
- `@/components/Eyebrow` → `<Eyebrow>/ About us</Eyebrow>` (sand 13px kicker) and `<SectionRule tone>` (15px label row w/ top hairline)
- `@/components/icons` → LogoMark, MagnifyingGlassIcon, CaretDownIcon, ArrowRightIcon, ArrowUpRightIcon, MapPinIcon, BedIcon,
  ShowerIcon, LongArrowIcon, QuoteIcon, PresentationIcon, ChartBarIcon, ShootingStarIcon, DiagonalArrowIcon, PauseIcon, PlayIcon
- `@/lib/utils` → `cn()`
- Colors: `bg-ink`(#080808) `text-sand`(#E6BD97) `text-grey`(#767676), `bg-ink-2`(#0F0F0F). Fonts: `font-serif`, `font-sans`.
If you need something else shared, define it locally inside your own file.

## Assets (Framer hash in dumps → local path, all under /public)
| hash in dump | local |
|---|---|
| cSv8WfGGa2BZRu6MAJKE3N39GA.webp | /images/about-portrait.webp |
| N03GFQuGkoPsLDcLEbxRIUSnWWc.webp / TOpmbW3mMPeuCdiSbCmPDyzO8I.webp / Ck79vmbJj6KnENya4VHZpuZEGc.webp | /images/listing-1.webp / listing-2.webp / listing-3.webp |
| FxWkFqMS9m5vbsTESghOCyUko.jpg / tAPo5K4ADPdMswdiyheIdri0wR0.jpg / IorTjwnpCktIhsM4CntkJuXBc.jpg | /images/service-buy.jpg / service-rent.jpg / service-sell.jpg |
| m3wKIr1fJzH2nJDlg2HiphHXA2Q.png / AXy6BydQykBiecPigRMwFDTuJM.png / VS2e8pJXi7fo5fUW9CzIm00XuIs.webp | /images/vision-1.png / vision-2.png / vision-3.webp |
| PdivMo7OlzGYxaVYxVyRWuyMw.webp | /images/perspective-bg.webp |
| JEIynePa5vZ213CM888aa6UKFs.webp / l2LfszYuiVqMJi1st91eEdn5XwY.jpg / 92I5bWMB9Kc3QkgN1pO5Nxa1Q.webp / HnSKzpmtu0TiQDp4zoVBVeWLhQ.jpg | /images/gallery-1.webp / gallery-2.jpg / gallery-3.webp / gallery-4.jpg |
| qjVgnq3Gi1ZLtN8ZikC3I8FpCc.webp / IXLtdpW7toGkoXgWB9dgqXfuuDA.webp / TdlXIL2BL937Noq9U84ZWBY.webp | /images/testimonial-1.webp / -2 / -3 |
| pC7QwjtwDXYKjEgxCcG00KaGQeg.webp / QEluW8NCFJ46dr8jFx6IOlagsE.webp / LuIMfIdC16Z2ODQrt7irldw0lM.webp | /images/offplan-1.webp / -2 / -3 |
| EqeyOfz1Cq50aHWGWWby9fgk.png / 4HZO8IgoMTwajepEXsRY6q08Y.png / HCc6G7XQrjOL2wu9zq0qmsJum4.png / MDazCKektrT7Cigo4dcxxHM6w.png | /images/partner-1..4.png |
| 0dVSCTPn2uUHsnITQ8SqjjIOgU.jpg | /images/sell-bg.jpg |
| iyWPfoujjFci1pxrLym7QP5L7s.png / Rxy43BQXjxcnfk2YalrVdd0U.webp / 6dpfAOYd1iTEEZszMc68ev3RKs.webp | /images/blog-1.png / blog-2.webp / blog-3.webp |
| gTJ8NFCKYPpoXWoC6B3k8V4m3Y.webp | /images/footer-architecture.webp |
| KTtnylV8NCxon50xFwPUE7Mo.webp | /images/video-poster.webp |
| rttt.mp4 / rtt.mp4 | /videos/hero.mp4 / /videos/showcase.mp4 |
Use `next/image` (`fill` + `sizes` + `object-cover`, or width/height) for images; plain `<video>` for videos.

## Visual check (strongly recommended)
Create a throw-away route `src/app/preview-<yourname>/page.tsx` rendering only your section(s), run `npx next dev -p <free port 3101-3199>`,
and screenshot with Playwright (`require("C:/Users/Siar/Projekte/scenra/node_modules/playwright")`, chromium) at 1440 and 390 to compare
against the reference PNGs. **Delete the preview route before committing.**

## Done =
- Only your own component file(s) under `src/components/sections/` (and nothing in shared files, page.tsx, globals.css).
- `npx tsc --noEmit` passes; `npx eslint <your files>` clean.
- Commit on your worktree branch. Report: branch name, commit hash, files, the exported component names + props, and any deviations.
