# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary visitor: exhausted, worried parents of babies and toddlers in the US, often searching at night and almost always on a phone, with much of the traffic arriving from Instagram. They want reassurance and trust before anything else, and they do not want to decide alone. Their job on the site is to understand quickly whether this consultant can help their family and to book a free call.

Secondary audience (the buyer, not the visitor): US baby sleep consultants with a small Instagram audience (around 8k followers) and no website, who would purchase the finished site.

## Product Purpose

A pitch demo for US baby sleep consultants. It is built with clearly marked example content so a prospect can picture the finished site, and it is used for pitching only until it sells. When a prospect signs, her real name, offer, prices, credentials, photos and reviews replace the examples, and her domain is registered in her own name. After the sale the builder makes a brand-new, different site for the next pitch; this one is not re-themed or reused.

Success for a visitor: they book a free call, with the quiz and the free guide as lower-priority alternative paths. Success for the builder: the demo makes a consultant want to buy a site.

## Positioning

A demo has no differentiating claim of its own yet; do not invent one. The category-level stance is that, unlike a beauty salon, parents arrive with real pain, so the site reassures instead of selling transformation, and trust (credentials, a safe-sleep approach, a clear process) outweighs beauty.

## Operating Context

Visitors are often on a phone at night. Booking happens in an embedded external scheduler (Cal.com, Calendly or Acuity, the client's choice), with no custom booking backend. Payment, if the client sells packages online, goes through a Stripe payment link. An optional standalone quiz helps undecided visitors, and a free guide is offered in exchange for an email address.

This site is a one-off for a single owner. It does not need to be easy to re-theme for other clients: after it is sold, the next pitch gets a newly built, different site, so two consultants never end up with similar-looking sites. The booking approach and conversion principles in `PROJECT-baby-sleep.md` are a starting point for each new build, not a fixed shared template. Keeping the example copy in `src/content/site.ts` stays useful, because the buyer's real content replaces it.

## Capabilities and Constraints

- Language: Bulgarian (Bulgarian market, from Oct 2026). Prices in euro.
- Primary action: one booking label everywhere, "Book a free call", with "No commitment." beneath it. The quiz and the free guide must never compete with it in the same viewport.
- Structure: a small multi-page site: home, up to three service pages, a quiz page, privacy policy and medical disclaimer pages.
- Services: a maximum of three packages, titled by who they are for. Prices and offer details are placeholders until settled with each client.
- Privacy: collect the minimum data about children. Only the selected service may travel in a URL; quiz answers never go in a URL.
- Stack (existing codebase): React, Vite, TypeScript, Tailwind CSS v4 and react-router; serverless functions are planned for quiz submission and email capture. The quiz-answer and guide-signup functions are not built yet.
- Motion: light, fast on mobile, and the primary booking button is never animated or delayed.
- Decided visual constraints (source of truth is `PROJECT-baby-sleep.md`, not duplicated here): both light and dark themes are first-class and follow the system setting.
- Compliance (the client confirms with a lawyer): a privacy policy is required, a medical disclaimer states the service does not replace a pediatrician, FTC rules mean no invented reviews, ADA-grade accessibility, and CAN-SPAM for the email list.
- Undecided: the offer, packages and prices; the final privacy and disclaimer text; hosting and domain; which scheduler a client picks; whether a client ever needs accounts or a gated course (a separately priced custom backend).

## Brand Commitments

The demo brand name is the placeholder "Your Name Sleep Co." and is not a real business. No real consultant is attached to this demo yet.

## Evidence on Hand

None. There are no real testimonials, credentials, statistics, results, prices, photos or client details. Future work must not fabricate any of them; reviews, credentials, prices and statistics stay clearly marked as examples until the client supplies real ones, and the whole testimonials section is removed if she has none.

## Product Principles

1. Trust over decoration: reassure first, with credentials, a safe-sleep approach and a clear process.
2. One low-friction path: a tired parent sees one booking action, never several competing ones.
3. Mobile and night-time first: the page works one-handed on a phone in the dark, in both light and dark themes.
4. Honest examples: every placeholder is marked, and nothing invented is presented as fact, in particular reviews, outcomes and credentials.
5. Never promise outcomes or give medical advice: no "your baby will sleep through the night", and the site defers to the pediatrician.
6. One site, one owner: build the best version for a single consultant instead of a flexible, re-themeable system. The next prospect gets a new site.

## Accessibility & Inclusion

Target ADA-grade accessibility: strong contrast in both themes, keyboard navigation, alt text, and real labels on every form field. Audience are sleep-deprived parents, so reading load must stay low and forms short.
