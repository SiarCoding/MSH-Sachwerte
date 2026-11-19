# Page topology — ashfordandco.framer.website (desktop 1440, total ≈14 677px)

| # | Section (Framer name) | top | height | bg | Component | Interaction |
|---|---|---|---|---|---|---|
| — | Nav "Desktop" (transparent, over hero) | 0 | 68 | transparent | `Header` | hover roll |
| — | Nav "Desktop/On Scroll" (fixed, z 8) | fixed | 68 | #080808 | `Header` | appears at scrollY>2 |
| 1 | Hero | 0 | 900 (=100vh) | #080808 + video | `HeroSection` | parallax video, dropdowns |
| 2 | About | 900 | 1376 | #080808 | `AboutSection` | parallax img, fade-up metrics |
| 3 | Propreties (Featured listings) | 2276 | 1009 | #080808 | `ListingsSection` | card hover |
| 4 | Services | 3285 | 1221 | #080808 | `ServicesSection` | row hover |
| 5 | Vision | 4506 | 2118 | #fff | `VisionSection` | scroll-driven sticky |
| 6 | Perspective | 6624 | 946 | #fff | `PerspectiveSection` | time ticker |
| 7 | Testimonial | 7571 | 918 | #080808 | `TestimonialSection` | click pager |
| 8 | Propreties (New launches / off-plan) | 8489 | 1098 | #080808 | `OffPlanSection` | card hover |
| 9 | Video (+ partners) | 9587 | 1154 | #080808 | `VideoSection` | play/pause |
| 10 | Sell with us | 10741 | 996 | #080808 | `SellSection` | button hover |
| 11 | Blog | 11737 | 835 | #fff | `BlogSection` | card hover |
| 12 | Contact | 12572 | 796 | #fff | `ContactSection` | form (no backend) |
| 13 | Image band (architecture) | 13368 | ≈380 | — | `Footer` (top band) | static |
| 14 | Footer | 13748 | 929 | #080808 | `Footer` | hover |

All flow content, single column, no scroll container. Only the sticky nav is fixed.
Page wrapper: sections are full-width; inner content max 1340px with 40px side padding (desktop).
