---
target: new home sections after За мен
total_score: 17
max_score: 28
na_heuristics: 7,9,10
p0_count: 0
p1_count: 3
target_identity: "file:C:\\Users\\Alex\\Desktop\\clients\\Радостина-spokoen.sun\\src\\pages\\Home.tsx"
target_fingerprint: "sha256:03051d7d1d07dc3647e04d0258b652e8059fbb975c2b860dc22df9ccd74d0f26"
target_path: "C:\\Users\\Alex\\Desktop\\clients\\Радостина-spokoen.sun\\src\\pages\\Home.tsx"
timestamp: 2026-12-05T12-59-07Z
slug: src-pages-home-tsx
---
⚠️ Method: dual-agent (A: design review · B: detector)

## Heuristics (new sections after "За мен")
1 Status 3 · 2 Real world 2 (jargon: проследяване, тип лекция) · 3 Control 3 · 4 Consistency 2 (h3 regular vs bold in About; two CTA labels) · 5 Error prevention 3 · 6 Recognition 2 (compare duplicated lists) · 7 n/a · 8 Minimalism 2 (same process told 3 times, 15 checkmarks) · 9 n/a · 10 n/a — Total 17/28 (61%, Acceptable)

## Specificity verdict
Not specific. Hero/About/Testimonials carry Radostina (photo, certificate, names). Hook→FinalCta carry no person, no logo world, one frame stamped five times (same container, H2 left, alternating bands), each a stock SaaS pattern: definition table, sticky-title features, 1-2-3-4 row, pricing table without prices, "not sure?" band. Detector: 0 source findings; live page 25 warnings mostly old Testimonials (nested-cards, marquee), cream-palette global, cramped-padding on BookButton (false positive), possible nested card at Services tinted header.

## Priority issues
- [P1] No human/brand trace in five consecutive sections.
- [P1] Services reads as a pricing table with prices stripped (tinted featured band, check lists, format titles, duplicates).
- [P1] Same process repeated in Approach, HowIWork, Services includes.
- [P2] HowIWork is the stock numbered row; numerals loudest, least informative.
- [P2] FinalCta cold at peak-end; no "Без ангажимент."
- [P3] Type drift: regular h3 vs bold in About; extra soft-serif label tier; decorative italic.

## Personas
Jordan: jargon, cannot tell which card fits which child age; free call listed as "included". Casey: ~1300px of checklists on mobile. Tired mother 2am: Hook explains abstract causes instead of mirroring her night; ending asks her to choose a product.
