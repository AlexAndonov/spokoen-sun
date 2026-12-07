---
name: Baby Sleep Consultant Template
description: A quiet, warm, editorial system for tired parents. Linen ground, one moss-olive accent, a soft serif over a clean sans, light and dark themes of equal polish.
colors:
  linen: "#F6F1EA"
  oat: "#ECE4D8"
  warm-ink: "#2A2522"
  stone: "#6B625B"
  moss: "#4A5A3C"
  moss-deep: "#3C4A30"
  sage-mist: "#DCE0D2"
  sand: "#DFCFB9"
  sand-edge: "#B9A68C"
  paper-white: "#FFFFFF"
typography:
  display:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(2rem, 11cqi, 4.5rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(1.875rem, 1.4rem + 2vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "clamp(1.375rem, 1.2rem + 0.8vw, 1.625rem)"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Onest Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Onest Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Onest Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.4
  action:
    fontFamily: "Onest Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.4
  quote:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.375
  subtitle:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.3
  log-time:
    fontFamily: "Literata Variable, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1
  tag:
    fontFamily: "Onest Variable, Segoe UI, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.06em"
rounded:
  sm: "6px"
  md: "10px"
  full: "9999px"
spacing:
  gutter: "clamp(1rem, 4vw, 2.5rem)"
  section-sm: "4rem"
  section-md: "6rem"
  header-sm: "4rem"
  header-md: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.full}"
    padding: "0 1.75rem"
    height: "3.25rem"
  button-primary-hover:
    backgroundColor: "{colors.moss-deep}"
  button-primary-compact:
    backgroundColor: "{colors.moss}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.full}"
    padding: "0 1rem"
    height: "2.75rem"
  card-service:
    backgroundColor: "{colors.oat}"
    textColor: "{colors.warm-ink}"
    rounded: "{rounded.md}"
    padding: "1.5rem"
  tag-example:
    textColor: "{colors.stone}"
    rounded: "{rounded.sm}"
    typography: "{typography.tag}"
  photo-placeholder:
    backgroundColor: "{colors.sand}"
    rounded: "{rounded.md}"
  quiz-option:
    textColor: "{colors.warm-ink}"
    rounded: "{rounded.md}"
    height: "3.5rem"
    padding: "0.75rem 1.25rem"
---

# Design System: Baby Sleep Consultant Template

## Overview

**Creative North Star: "The Quiet Hour"**

The site is the quiet hour between night wakings: nothing shouts, nothing blinks, and the page leaves room to breathe. It is aimed at exhausted parents who arrive on a phone, often at night, so every choice lowers effort and noise. The feel is a good parenting magazine, not a nursery: linen and oat grounds, a single moss-olive accent, a soft serif for voice and a clean sans for reading.

Surfaces are flat and separated by hairlines rather than shadows. Space does the work that borders and boxes would do elsewhere. Light and dark are equal citizens: the dark theme is a warm dim (never black, never white-on-black) so it stays easy on tired eyes.

Rejected, confirmed by the brief: pastel clouds, plush animals and baby-blue nursery clichés; centred symmetric hero stacks; purple-to-blue gradients; stock photos of smiling models; the generic three-icon feature grid; Inter everywhere.

**Key Characteristics:**
- One accent colour (moss-olive) on warm neutral grounds, in light and warm-dim dark
- Soft Literata headings with Onest body at 16px on phones and 18px from tablet up
- Flat, hairline-divided surfaces; a single soft shadow reserved for the mobile menu overlay
- A pill-shaped primary button is the only pill-shaped control; everything else is gently rounded (6px to 10px)
- A sleep log, not a feature grid, carries the recognition moment: timestamps in front of real situations
- Honest placeholders: every invented price, review, credential and photo wears a visible example marker
- Motion is a short fade-and-rise or a smooth accordion; nothing loops, and the booking button never moves

## Colors

A warm neutral pair carries the page and one muted green carries every action.

### Brand palette (Nov 2026, from the client's posts; hex values approximate until the client confirms them)
- **Buttons, links and text (Nov 12 2026, client's call):** the rose/raspberry experiment was reverted. Buttons are eucalyptus green `#435E4C` (hover `#364D3E`), links/checks/numbers the same green (dark theme: `#9DB8A5`), all headings warm ink, selected fills `#D8E2DA` (dark `#2E3831`). This is deliberately a touch cooler than the template's moss `#4A5A3C`, which another client already uses. Rose stays only inside the logo.
- **Logo colours** (traced from the client's PNG, Nov 2026): raspberry `#A03A42`, mustard "sun" `#B97D0B`, drawing brown `#5E290E`, name burgundy `#3C0409`. Logo files live in `public/brand/`. The header uses `logo-circle.svg` (the original round logo without the name underneath).
- **Cream** (`#F7EFE7`) page. Alternate section bands and the footer use **Soft Sand** (`#F1E7DB`); the earlier peach `#F3DFC6` was dropped (client found it heavy).
- **Card** (`#FFFCF8`, dark `#2A2623`) with a hairline border: service cards, the free-guide panel, quiz options and result, booking choices. Cards never use the section-band colour.
- **Star mustard** (`--star`, `#E8A91F`, dark `#E0B04F`; the stars in the client's posts): the five decorative stars on each testimonial card (Dec 2026). Decoration only, never text or controls.
- **Testimonials** (Dec 2026): a moving strip of cards alternating white card and warm surface (no green), each opening with one verbatim sentence from the review in serif, then the rest of the review clamped to three lines with "Прочети целия отзив". On touch screens the strip is a real horizontal scroll that advances by itself and can be swiped; it resumes 2 s after the finger leaves.

### Neutral
- **Linen** (`#F6F1EA`, dark: `#1E1B19`): the page background.
- **Oat** (`#ECE4D8`, dark: `#2A2623`): cards, the guide panel, the footer and other raised sections.
- **Warm Ink** (`#2A2522`, dark: `#E9E2D8`): all body text and headings (13.5:1 on linen, 13.3:1 on the dark page).
- **Stone** (`#6B625B`, dark: `#A39A90`): secondary text and captions. Lowest pair in the system is stone on oat in light at 4.73:1.
- **Sage Mist** (`#DCE0D2`, dark: `#33382C`): tints and text selection only, never text.
- **Sand** (`#DFCFB9`, dark warm clay `#4A3D33`) and **Sand Edge** (`#B9A68C`, dark `#7A6756`): the example-photo block and its dashed edge and icon. Never used for text.
- **Hairline** (warm ink at 14% in light, linen at 14% in dark): dividers and card edges.

### Named Rules
**The One Button Colour Rule.** Logo raspberry belongs to the CTA button alone (the logo is the one allowed exception): no text, icon, border, badge or decoration may use it, so visitors learn that this colour means "click here". Everything else in the brand family is the muted dusty rose.

**The Both Themes Rule.** The theme follows the visitor's system setting with no toggle. Light is the daytime phone default and must be as finished as dark; every change is checked in both.

**The Marked Example Rule.** Any placeholder colour block must read as a deliberate example, never as a hole in the page: sand fill, dashed sand-edge outline, photo icon, grain and a label.

## Typography

**Display Font:** Literata Variable (with Georgia, serif)
**Body Font:** Onest Variable (with Segoe UI, system-ui, sans-serif)

**Character:** Literata (chosen in Oct 2026 for Cyrillic; Literata had none) gives headings a human, slightly bookish warmth; Onest keeps reading plain and quick. Display type is set at weight 400 only; emphasis comes from italic, not from bolding.

### Hierarchy
- **Display** (400, `clamp(2rem, 11cqi, 4.5rem)`, 1.06): the home hero headline, with one italic emphasised phrase. Sized from the width of the hero column (container query units) so that the italic phrase always fits on one line.
- **Headline** (400, `clamp(1.875rem, 1.4rem + 2vw, 2.5rem)`, 1.15): section headings.
- **Title** (400, `clamp(1.375rem, 1.2rem + 0.8vw, 1.625rem)`, 1.25): card and quiz-question headings.
- **Body** (400, 1rem at 1.55 on phones, 1.125rem at 1.6 from 48rem): running text. Phones are one step smaller across the board (Dec 2026: at 18px a phone showed too little per screen); small text is 0.875rem there. Measure stays near 34em in hero and guide copy.
- **Small** (400, 0.9375rem, 1.5): secondary lines, microcopy under buttons, benefits lists.
- **Subtitle** (400, 1.25rem, 1.3): the serif used for mobile menu links, FAQ questions and short testimonial lines.
- **Quote** (400 italic, 1.1875rem, 1.375): the marked example testimonial and recognition-list lines, at the soft-italic setting.
- **Action** (600, 1.0625rem, 1.4): button and call-to-action link labels.
- **Log time** (400, 1.5rem on phones and the headline size from medium, tabular figures, link colour): the timestamps of the sleep log, with a small muted am or pm beside them.
- **Tag** (600, 0.75rem, 0.06em tracking, uppercase): the example marker only.

### Named Rules
**The Soft Serif Rule.** Headings are Literata at the soft variation, weight 400, balanced wrapping and slight negative tracking. Do not bold them or switch them to the sans.

## Layout

One centred container (max width 72rem) with a fluid gutter (`clamp(1rem, 4vw, 2.5rem)`, plus safe-area insets). Phones are a single column; from 48rem the home hero uses a 12-column grid (copy in 7, photo in 5) and the guide panel uses 4 and 8. Home sections are separated by a hairline top border and generous vertical padding (3rem on phones, 6rem from medium). "Как протича работата" cards stack on scroll at every width: a card that fits sticks under the header, a taller one sticks once its bottom reaches the screen bottom, and the next card slides over it with a faint upward shadow (it genuinely floats). Three-item groups (services, how it works) sit in three columns from medium and stack on phones.

The sticky header is `--header-h` tall (4rem on phones, 6.5rem from medium) and the page carries a matching `scroll-padding-top` so anchor targets never hide under it. On the home page and on service pages, phones get a fixed bottom booking bar instead of the header button (the hero button is the only one in the first screen); the bar appears when the hero button scrolls away and hides at the final call to action. Every tappable link and control is at least 44px tall.

## Elevation & Depth

Flat. Depth comes from the oat-on-linen tonal step, hairline dividers and generous space. The header and bottom bar are 95% opaque linen with a light blur so content passes quietly beneath. The only shadow is the soft downward one under the open mobile menu (`box-shadow: 0 12px 24px -16px rgb(0 0 0 / 0.25)`), which marks an overlay rather than decorating a card.

### Named Rules
**The Hairline-Not-Shadow Rule.** Separate with a 1px hairline or a tonal step. A shadow appears only when something genuinely floats over the page.

## Shapes

Gently rounded and calm: 6px on small marks and tags, 10px on cards, inputs, quiz options and photo blocks. The pill (fully rounded) belongs to the primary booking button and to nothing else, so the main action is recognisable by shape alone. Placeholder photo blocks add a dashed edge so they read as intentional examples.

## Components

### Buttons
- **Shape:** fully rounded pill (9999px)
- **Primary:** moss fill, white semibold text at 1.0625rem, 3.25rem tall with 1.75rem side padding; the compact variant is 2.75rem tall (header, sticky bar). Never wraps its label.
- **Hover / Focus:** fill deepens to moss deep on hover; keyboard focus draws a 2px warm-ink ring offset by 3px. The primary button is never animated or delayed.
- **Secondary:** a plain semibold moss text link ("Answer 4 questions →"). **Tertiary:** small stone text link ("Get the free bedtime guide"). The three never compete in one viewport.

### Cards / Containers
- **Corner Style:** 10px
- **Background:** oat on the linen page (service cards, guide panel, quiz result)
- **Shadow Strategy:** none, per Elevation
- **Border:** none on filled cards; hairline dividers inside separate benefit lists and footers
- **Internal Padding:** 1.5rem on phones, 1.75rem to 3rem from medium

### Example Tags and Placeholder Photos
- **Example tag:** tiny uppercase stone label in a 6px dashed stone outline, placed beside every invented price, credential and review.
- **Photo placeholder:** sand block at the real aspect ratio, dashed sand-edge outline, centred photo icon, faint multiply grain (screen in dark) and a bordered caption chip reading "Example photo".

### Inputs / Fields
- **Text field (email):** 6px radius, 3rem tall, linen fill, 1px stone border, stone placeholder text; labels are always visible above the field and error text is linked with aria-describedby.
- **Focus:** the global 2px outline in the link colour (moss in light, moss light in dark) with a 3px offset.
- **Quiz choice:** full-width tappable row, 3.5rem tall, 10px radius, oat fill and hairline border. Hover moves the border to the link colour; selected adds a sage-mist fill and a check mark. Progress is a row of thin rounded bars, link-coloured when reached.

### Navigation
- **Style:** Literata wordmark left, three text links in small medium-weight Onest, compact primary button right; hairline under the header.
- **Mobile:** a menu button opens an overlay that does not push the page down, so closing it never shifts an anchor target. Escape closes it.

### Sleep Log (signature)
The site's one ownable device: "Sound familiar?" is a parent's own sleep log. A single column of rows, each a large serif time on the left (moss, tabular figures, small muted am or pm) and the situation in serif on the right, with a hairline above every row and one under the last. Rows run in order through the day and night, from an afternoon nap to a 3:10 am scroll through articles. The sentences carry the meaning; the times only frame them and are not claims. On desktop the section heading stays pinned beside the log. Its rows arrive one after another as they scroll into view.

### FAQ Accordion
Native details elements. They open with a 220ms ease-out height change and a rotating icon, and snap instantly where unsupported or when reduced motion is requested.

## Do's and Don'ts

### Do:
- **Do** keep moss as the only accent and white text on it (7.45:1).
- **Do** verify every change in both themes at 390px and 1440px.
- **Do** mark every placeholder price, review, credential and photo with the example tag or the example-photo block.
- **Do** keep the pill shape for the primary booking button only.
- **Do** use a hairline or a tonal step to separate things; save shadows for overlays.
- **Do** respect `prefers-reduced-motion`: motion is a short fade-and-rise (500ms, 14px, staggered 0.08s to 0.14s), played once as a block scrolls into view; nothing loops, the first screen of a page never animates, and anything holding a booking link is never hidden or animated. It is done with the browser (an observer and CSS), not an animation library, to keep the page light.
- **Do** keep the sleep log as the single signature device; do not add a second one.
- **Do** write benefits as short lines the eye can take in at a glance (three to six words), with the first words in semibold as the scan anchor and a check mark in the link colour. The explaining sentence belongs on the service page, under the short line, in muted text. A benefit is a relief for the parent (a worry less, a next step known), never a promise about the baby.

### Don't:
- **Don't** add pastel clouds, plush animals, baby-blue or any nursery cliché.
- **Don't** use a centred symmetric hero stack, a purple-to-blue gradient, stock smiling models, a generic three-icon feature grid or Inter-everywhere.
- **Don't** use sand, sand edge or sage mist for text, or the dim moss for links on the dark ground (use moss light there).
- **Don't** animate, delay or move the primary booking button.
- **Don't** let the quiz, the guide and the booking button compete in one viewport.
- **Don't** put a small uppercase tracked label above a heading, and don't mark a callout, quote or message with a coloured left border. Say the thing in the heading or the first sentence; separate with a hairline top rule or a soft tonal block (sage mist) instead. The only uppercase text is the example marker.
