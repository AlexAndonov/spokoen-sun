# Baby Sleep Consultant Website Template — Project Brief

## Purpose
A pitch demo for US-based baby sleep consultants who currently have no website (Instagram-only, ~8k followers range). Built with example content so a prospect can picture the finished site. It is a one-off: it is used for pitching until it sells, and once a prospect signs, her real name, offer, prices, credentials, photos and reviews replace the examples. After a sale the next pitch gets a newly built, different site, so this one does not need to be re-themeable. Her domain is always registered in her own name.

Language: **Bulgarian** (switched from US English in Oct 2026 for a client in Bulgaria). Prices in euro, times in 24-hour format, URLs in Latin transliteration (`/uslugi/bebeta`, `/vaprosnik`, `/poveritelnost`, `/otkaz-ot-otgovornost`; anchors `#uslugi`, `#kak-raboti`, `#za-men`, `#vaprosi`, `#narachnik`, `#razgovor`). The US legal notes below need redoing for Bulgaria/EU (GDPR). All copy is placeholder/example and must be clearly marked as such until real content exists. Never invent testimonials, credentials, statistics or results.

## Audience and Psychology
- Visitor: exhausted, worried parents of babies/toddlers, often searching at night, almost always on a phone (traffic arrives from Instagram).
- Unlike a beauty salon, there is **real pain** here. Tone must reassure, not sell "transformation."
- Trust beats beauty: credentials, safe sleep approach and clear process matter most.
- Tone/feel: quiet, warm, almost editorial, like a good parenting lifestyle magazine. NO "nursery" aesthetic (no pastel clouds, plush animals, baby-blue clichés).

## Core Principle: Low Friction
Parent is tired and does not want to decide alone. Three entry paths to booking that never compete:
1. Always-available primary CTA: **"Book a free call"**. This is the one label everywhere (nav, hero, quiz result, final section, service pages). Microcopy under it: "No commitment."
2. For the undecided: "Not sure which service fits? Answer 4 questions."
3. For comparers: browse services directly.

CTA hierarchy: primary = book consultation, secondary = quiz, tertiary = free guide. Never let them compete in the same viewport.

## Site Structure (small static multi-page site)
- `/` Home: distribution page (hero, recognition, how it works, services overview, about, testimonials, free guide, FAQ, final CTA)
- `/services/[service]` one page per service (the persuasion happens here)
- `/quiz` standalone page, shareable from Instagram bio and ads
- `/about` can start as a home section and split later
- Footer: privacy policy, medical disclaimer, contact

### Home sections
1. **Hero**: states clearly WHAT (baby sleep consulting), FOR WHOM (parents of babies of X ages), WHY (calmer nights for the whole family), HOW (personalized sleep plan + support). Primary CTA "Book a free call" with "No commitment." under it, secondary link to quiz.
2. **"Sound familiar?"**: short list of real situations (waking every hour, only sleeps in arms, etc.). Starts from the pain.
3. **How it works**: 3 steps from consultation to plan. Removes fear of the unknown.
4. **Services overview**: max 3 packages (see below).
5. **About the consultant**: education, certification, approach including safe sleep (placeholder until real).
6. **Testimonials / results**: dedicated section. REMOVE it entirely if the client has no real ones.
7. **Free guide (lead magnet)**: guide in exchange for email. Email capture form.
8. **FAQ**: objections (will it work for my baby, how long does it take, does it replace a pediatrician).
9. **Final CTA** with embedded scheduler. Footer with policies.

Nav: minimal links plus one persistent CTA button.

## Services (max 3 packages)
- Titles say WHO it is for (e.g. "For babies under 6 months"), not "Basic package".
- Each card: short "Best if..." situation line, benefit-driven bullets (not feature lists), visible price or "from" price (placeholder values, clearly marked), and a fallback line "Not sure? Start with a free consultation."

### Service page (CRO)
- Testimonial placed right next to the buy/book button (placeholder, clearly marked).
- Sticky booking button on mobile.
- Risk reduction: "free call, no commitment", plus a clear step-by-step of what happens after booking.
- Service-specific FAQ addressing that package's objections.
- No outcome promises (never "your baby will sleep through the night").

## Quiz
- 3 to 5 multiple-choice questions, no typing. Describes the situation (baby's age, where baby sleeps, main struggle), never sounds like a diagnosis.
- Result gives real value: recommended service plus 1-2 sentences on why it fits their situation.
- Result leads straight to booking, with the chosen service preselected.
- Quiz is optional, never required to book.
- **Privacy rule:** only the selected service may travel in a URL (for the scheduler prefill). Quiz answers go through a serverless function directly to the consultant, never in URLs.

## Booking
- Embedded external scheduler (Cal.com, Calendly or Acuity; client chooses). No custom booking backend. Time zones handled by the scheduler.
- Payment via Stripe payment link only if the client sells packages online.
- Custom ASP.NET Core backend only if the client later wants accounts, a client portal or a gated course (Tier 2, priced higher).

## Tech Stack
- React + Vite static site with a few routes. CDN hosting (Cloudflare Pages, Vercel or Netlify).
- Serverless functions for the quiz submission and lead magnet email capture.
- Motion: light GSAP only, must stay fast on mobile. Primary booking button is never animated or delayed.
- Basic analytics events: quiz started, quiz completed, booking clicked. These let us prove value with numbers.

## Legal / Compliance Notes (US market, not legal advice, client confirms with a lawyer)
- Privacy policy is required (forms, scheduler, analytics all collect personal data). Client writes or generates it, site links it in the footer.
- Collect minimum data about children. Some US states (e.g. Washington) regulate "health data"; a sleep questionnaire may fall under it.
- FTC: no fake or invented reviews. Placeholder reviews are demo only.
- Medical disclaimer: service does not replace a pediatrician; no diagnosing or treating. Safe sleep content must be handled carefully.
- Accessibility (ADA): good contrast, keyboard navigation, alt text, real labels on forms.
- CAN-SPAM for the email list (unsubscribe link, honest sender).

## Design Direction
- Quiet, warm, editorial. Generous white space, one restrained accent color, serif display type with a clean sans for body. The palette is decided for this one site; it is still kept as tokens so the code stays tidy.
- Follow the anti-generic-AI checklist: no centered symmetric hero with stacked blocks, no purple-blue gradients, no stock photos of smiling models, no generic 3-icon feature grid, no default Inter-everywhere, no filler copy that fits any business.
- Mobile-first. Fast load. Clarity within 3 seconds: what this is, who it is for, how to book.
- Real imagery matters; use tasteful placeholders clearly marked as examples until real photos exist.

### Decided design tokens (defined once as tokens so the code stays tidy; not meant to be re-themed per client)
**Mood:** "Linen at dusk": warm, quiet, editorial. Lots of air, few borders.

**Palette:** one accent only. All text pairs must pass WCAG AA (verify when building tokens).

| Token | Light | Dark (warm dim) | Use |
|---|---|---|---|
| `bg` | `#F6F1EA` linen | `#1E1B19` | Page background |
| `surface` | `#ECE4D8` oat | `#2A2623` | Sections, cards, placeholders |
| `text` | `#2A2522` warm ink | `#E9E2D8` | Body text, headings |
| `muted` | `#6B625B` stone | `#A39A90` | Secondary text, captions |
| `accent` | `#4A5A3C` olive / moss | `#4A5A3C` buttons, `#A3B38C` links | CTAs, links, highlights |
| `accent-hover` | `#3C4A30` | `#3C4A30` | Button hover |
| `accent-soft` | `#DCE0D2` | `#33382C` | Tints only, never text |
| `placeholder` | `#DFCFB9` warm sand | `#4A3D33` warm clay | Example photo blocks (must stand out from `bg`) |
| `placeholder-edge` | `#B9A68C` | `#7A6756` | Dashed edge and icon on placeholders, never text |

- White text on `accent` (≈ 7.4:1).
- **Themes (decided):** the theme follows the visitor's system setting (`prefers-color-scheme`). No UI toggle for now. **Both themes are first-class.** Most visitors see the light theme on a phone during the day, so light must be exactly as polished as dark. Every change is checked in both themes at 390px and 1440px.
- Dark is warm and low-glare, never pure black or white. In dark, anything that must stand out from the page (progress bars, selected borders) uses `link` (`#A3B38C`), not the button olive, which is too dim on `#1E1B19`.
- Contrast check (Oct 2026): all text pairs pass AA. Lowest is `muted` on `surface` in light, at 4.73:1.

**Typography:**
- Display/headings: **Literata** (replaced Fraunces, which has no Cyrillic).
- Body/UI: **Onest** (replaced Figtree, no Cyrillic), 18px on mobile, line-height ~1.6.

**Shape language:** gently rounded. 6–10px radii on cards and inputs, pill-shaped primary CTA, hairline dividers instead of heavy shadows.

**Imagery placeholders:** `placeholder`-toned blocks (a warm tone clearly distinct from the page in both themes) at the real aspect ratio, with a dashed edge, a small photo icon, faint grain texture, and a caption label "Example photo: …". They must never read as a hole in the page.

**Anchors:** the sticky header height is the `--header-h` token, and `html` has `scroll-padding-top` based on it. The mobile menu overlays the page, so closing it never shifts the scroll target.

**Motion:** barely there. Gentle fade-and-rise on section reveal, smooth FAQ accordion, quiz step transitions. Respects `prefers-reduced-motion`. Nothing loops. Primary CTA never animated.

**Demo brand name:** "Your Name Sleep Co."

## Placeholder Policy
Use a clearly generic placeholder name and example content. Mark every placeholder (reviews, credentials, prices, stats) as an example. Replace with real client content before launch.

## Status
- [x] Niche and market: US baby sleep consultants
- [x] Tone: quiet, warm, editorial (not nursery)
- [x] Booking approach: external scheduler, no custom backend
- [x] Quiz as a standalone optional page
- [x] Structure and CRO principles agreed
- [ ] Offer, packages and prices (to settle with the client, example values for now)
- [x] Color palette and fonts (see "Decided design tokens")
- [x] Style tile approved: https://claude.ai/artifact/2ACnzCjZqB69wgUJFWRd2f
- [ ] Privacy policy and disclaimer text (client provides)
- [ ] Build in Claude Code (in progress)
  - [x] Project setup: React + Vite + TypeScript + Tailwind v4, tokens in `src/index.css`, example content in `src/content/site.ts`
  - [x] Shared parts: header with mobile menu, footer, CTA components (`src/components/Cta.tsx`), ExampleTag, PhotoPlaceholder
  - [x] Routes stubbed: `/`, `/services/:slug`, `/quiz`, `/privacy`, `/medical-disclaimer`
  - [x] Home 1: Hero
  - [x] Fixes: single CTA label, visible placeholders in both themes, anchor scroll offset, contrast + focus check
  - [x] Quiz (`/quiz`): 4 tap-only questions, result recommends a service by age with a "why" built from the main struggle, then "Book a free call" with the service preselected (`/?service=…#book`). Answers stay in component state only. Fires `quiz_started` (first answer) and `quiz_completed` (with service). Quiz copy and logic live in `src/content/site.ts`.
  - [x] Service pages (`/services/newborn`, `/baby`, `/toddler`): intro, "Best if", example price, "Book a free call" with a marked example testimonial right under it, how it helps, what's included, what happens after booking, service FAQ (native `<details>`, reusable `src/components/Faq.tsx`), links to the other two services, final CTA. Mobile-only sticky booking bar appears once the hero button scrolls away and hides at the final CTA (never animated). Every booking button on the page, including the header's, preselects the service. Placements for analytics: `service-hero`, `service-sticky`, `service-final`. Content in `src/content/site.ts`.
  - [x] Home 2–9 (`src/sections/home/`), all copy in `src/content/site.ts`:
    - Services overview reads the same `services` list as the service pages (max 3 cards).
    - Testimonials: one switch, `features.testimonials`, removes the home section and the quote on service pages.
    - Free guide: email + consent + unsubscribe note; `src/lib/guide.ts` is a stub (nothing sent, success state says "Demo only").
    - Final section `#book`: scheduler placeholder; reads `?service=` and lets the visitor change it (kept in component state, URL untouched).
  - [x] Newborn package reworded around safe sleep, routines and realistic expectations (no sleep training), pediatrician pointer kept.
  - [x] Header "Book a free call" hidden on phones on service pages only (the bottom booking bar covers it).
  - [ ] Review home page with Alex ← next
  - [ ] Serverless functions: quiz answers to consultant (POST body, never URL), lead magnet email capture
- [ ] Hosting and domain (domain in client's own name)
