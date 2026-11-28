# Site upgrade report — Digital Studio LF (Nov 2026)

8-step upgrade: fixes, SEO, design system, navigation, homepage, inner-page
template, animations, speed. Every step was verified on a local production build
(`next build && next start`): typecheck + lint clean, and an SEO crawl of all 129
sitemap URLs passing (title ≤ 60, one meta description, OG/Twitter, og:locale,
canonical, one H1, heading order, alt text, BreadcrumbList, valid JSON-LD).

## Owner decisions applied

| Topic | Decision |
|---|---|
| Prices | Regular prices are the truth: Landing $250 · Website $700 · E-commerce $700 · Dashboard $1,200 · CRM $2,500 · Enterprise custom. CRM sale prices/badges are ignored. |
| Arabic | RTL-ready infrastructure, no Arabic pages yet (AR hidden in switcher, no `ar` hreflang). |
| Timeline | "7–21 days" everywhere (landing ≈7, website/dashboard ≈14, store/CRM ≈21). |
| Stats / reviews | Real data only. Unknown numbers are TODOs and stay hidden. |
| Booking card | "Custom quote" (no confirmed booking price). |
| robots.txt | Keep `Content-Signal: search=yes,ai-train=no` (Lighthouse SEO stays 92 because of it). |

## Single sources of truth

| What | File |
|---|---|
| Prices, MAD rate, timelines, budget bands, CTA URLs | `src/config/pricing.ts` |
| Booking URL, contact email, WhatsApp link, home SEO copy | `src/config/site.ts` |
| Announcement bar messages + end date | `src/config/announcement.ts` |
| Locales (EN/FR live, AR ready) + hreflang helper | `src/config/i18n.ts`, `src/config/hreflang-pairs.ts` |
| Navbar / mega-menu / 6 core services | `src/config/navigation.ts` |
| Homepage content | `src/config/home.ts` |
| Former hand-built service pages | `src/data/service-pages.ts` |
| Measured portfolio metrics (Lighthouse etc.) | `src/data/portfolio-metrics.ts` |
| Design tokens | `src/app/globals.css` (`@theme` + `:root`) · style guide at `/design-system` (noindex) |

## Errors fixed

**Content & honesty**
1. CRM priced $500 (CRM sale) vs "25,000 MAD (≈ $2,500)" → one price from config, USD + MAD.
2. Meta description "CRMs from $250" → "Websites from $250 … CRMs from $2,500" (built from config).
3. Fake "was $500 / $1,400 / $2,400 / $5,000" strike-through prices on 4 service pages removed.
4. "LIMITED TIME" badges on every plan removed (no dated offer exists).
5. Timeline contradictions removed: CRM FAQ "5–10 days / 2–3 weeks", travel CRM "21–30 days", French packages "21–35 / 35–60 jours" → all from config.
6. Concept projects showed invented results ("Customer Trust 95%") → now "Project goals", no numbers.
7. Travel-agency CRM "case study" (code comment: *placeholder*) claimed "zero missed leads, 40% faster" → replaced by a capability description.
8. Riad page used a tour-operator project as its hero image → shown only in the related section with its "adjacent sector" note.
9. "We usually reply the same day" (unverifiable) → "within 24 hours".

**Links & forms**
10. `#contact?plan=xxx` (dead anchor) → `/?plan=xxx#contact`; the form pre-selects the plan (legacy links still work).
11. Bare `#contact` / `#pricing` links on pages without those sections → `/#contact`, `/#pricing`.
12. Enterprise "Book a Strategy Call" mailto → booking page (`BOOKING_URL`).
13. Plan buttons on `/pricing` had no form to scroll to → go to the homepage form.
14. Contact form: 7 fields → 5 (name, email-or-WhatsApp, service, budget, message), inline validation, success message, honeypot; budget is USD bands with MAD.

**Language & copy**
15. "Solutions (FR)" → "Solutions"; links to French-only pages carry an **FR** badge (EN badge on French pages).
16. French paragraphs inside English pages (e.g. /web-design-morocco) → English text + badged link.
17. English menu and footer on French pages → localized navbar, footer and newsletter.
18. "Marrakesh" → "Marrakech" everywhere; British → American spelling in English files (slugs untouched).
19. "Multi-vendor Markets" → "Multi-vendor Marketplaces"; "Timeline: 20" → "20 days".
20. Duplicated "Free 30-min consultation" lines removed.

**UI & accessibility**
21. Stray "?" characters before questions → lucide icons.
22. No text colour class ever applied to links (unlayered `a { color: inherit }`) → moved to `@layer base`.
23. Contrast failures fixed: brand-blue text, faint white text (30–45%), grey `#6B7280` on dark, white on WhatsApp green and on Etsy orange.
24. Invalid `<dl>` structure in the info cards; `aria-controls` pointing to a missing element; skip-to-content link + `id="main"` on all pages.
25. Mobile horizontal overflow on /contact (600px decorative glow) → `overflow-x: clip` on html/body.
26. Honeypot fields at `left:-9999px` created a 10,000px scroll in RTL → clip-based hiding.
27. Numbers like "7–21" flipped in RTL → pinned LTR. Mobile menu would collapse inside the header after scrolling (fixed child of a transformed parent) → moved out.

**SEO**
28. `og:locale` missing on 122 pages; 5 pages (privacy, terms, cookies, GDPR, /sitemap) shared the homepage's og:title/og:url.
29. French pages served `lang="en"` in HTML (set only by JS) → `lang="fr"` in server HTML.
30. Homepage title → "Digital Studio LF | Web Design Agency in Marrakech" (50 chars).
31. hreflang centralized and added to sitemap.xml; `Organization` type + priced Offers in the business schema; FAQ JSON-LD matches visible questions.

**Build & performance**
32. Builds failed intermittently fetching Google Fonts → fonts vendored (`next/font/local`).
33. Navbar shipped all 12 French sector pages' content to the browser (~105 KB raw) → server wrapper + client part.
34. CSP report noise (GA4, Ads, Clarity, doubleclick not allowlisted) → allowlisted.
35. 20 unused components still added CSS → moved to `archive/`, excluded from Tailwind and TypeScript.

## Lighthouse report (mobile, simulated throttling, local production build)

Median of 3 runs (single runs vary ±10 points on this machine):

| Page | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` | 78 | 100 | 100 | 92 | 3.0 s | 650 ms | 0 |
| `/services/crm-systems` | 84 | 100 | 100 | 92 | 2.8 s | 410 ms | 0 |
| `/portfolio/atlas-mountains-adventures` | 80 | 100 | 100 | 92 | 3.5 s | 430 ms | 0 |
| `/fr/solutions/site-web-riad-marrakech` | 82 | 100 | 100 | 92 | 2.8 s | 550 ms | 0 |

Single verification run on the final build: `/pricing` 81 · `/contact` 86 (both A11y 100, BP 100, CLS 0).

Desktop preset: Performance **99–100** on all four pages, LCP 0.8–0.9 s.

Before this work (`PHASE-5-REPORT.md`): mobile Performance 67–86, homepage LCP render delay 4.4 s, DOM 1,808 elements. Now: DOM 972 elements (measured; mobile menu mounted on demand), A11y 93 → 100, BP 96 → 100.

**Targets vs results**

| Target | Result |
|---|---|
| Accessibility 95+ | ✅ 100 everywhere |
| Best Practices 100 | ✅ 100 (after CSP allowlist) |
| SEO 100 | ⚠️ 92 — only the `Content-Signal` robots line (kept by owner decision). Every other SEO audit passes. |
| Performance 95+ mobile | ❌ 78–86 median. Desktop 99–100. |
| CLS | ✅ 0 everywhere |

**Why mobile Performance is below 95.** In the real (unthrottled) load, LCP happens at
the same instant as first paint (~0.4–0.6 s). Lighthouse's *simulated* slow phone then
charges all main-thread work before LCP: React/Next hydration (react-dom alone is
69 KB gz) and parsing the HTML with its inline React payload. Remaining levers, each a
bigger trade-off: fewer client components on the homepage (e.g. CSS-only reveals
instead of `motion`, which the brief asked for), a smaller homepage, or dropping
analytics scripts. Measure on the deployed site with PageSpeed Insights (field data
from real visitors matters more than one local simulation).

## Owner TODOs

- [ ] `src/config/site.ts` → real Calendly link (`BOOKING_URL`).
- [ ] CRM: turn off the old sale (ignored anyway) and change the "How long…" FAQ answer.
- [ ] Submit one test lead with only a WhatsApp number and confirm it appears in the CRM.
- [ ] `src/config/home.ts` → real stats (projects delivered, years, Lighthouse score).
- [ ] `src/config/testimonials.ts` → real client quotes (section hidden until then).
- [ ] `src/data/portfolio-metrics.ts` → PageSpeed scores per live demo (enables "Measured results" with rings).
- [ ] Travel-agency CRM: add a real case study if one exists.
- [ ] `public/images/og-home.jpg` is still red → export a new share image in the brand colours.
- [ ] Socials (LinkedIn/Instagram/…) → footer + `sameAs` in `src/lib/schema.ts` once they exist.
- [ ] Delete `archive/` when the old components are no longer needed.
- [ ] Arabic: add `src/app/ar/` with `<LocaleRoot locale="ar">`, set `published: true` in `src/config/i18n.ts`, add `ar` to the hreflang pairs.

## Changed files

<details><summary>Added (46)</summary>

- `src/app/design-system/page.tsx`
- `src/app/pricing/page.tsx`
- `src/app/robots.txt/route.ts`
- `src/app/template.tsx`
- `src/components/LocaleRoot.tsx`
- `src/components/NavbarClient.tsx`
- `src/components/NewsletterForm.tsx`
- `src/components/home/FeaturedWork.tsx`
- `src/components/home/FinalCTA.tsx`
- `src/components/home/Hero.tsx`
- `src/components/home/HomeFAQ.tsx`
- `src/components/home/PricingPreview.tsx`
- `src/components/home/Process.tsx`
- `src/components/home/SectionHeader.tsx`
- `src/components/home/ServicesGrid.tsx`
- `src/components/home/Testimonials.tsx`
- `src/components/home/TrustStrip.tsx`
- `src/components/inner/Gallery.tsx`
- `src/components/inner/InnerPage.tsx`
- `src/components/inner/labels.ts`
- `src/components/inner/types.ts`
- `src/components/motion/CountUp.tsx`
- `src/components/motion/Reveal.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/Card.tsx`
- `src/components/ui/LangBadge.tsx`
- `src/components/ui/Tag.tsx`
- `src/components/ui/icons.tsx`
- `src/config/announcement.ts`
- `src/config/home.ts`
- `src/config/i18n.ts`
- `src/config/navigation.ts`
- `src/config/pricing.ts`
- `src/config/service-icons-map.ts`
- `src/config/site.ts`
- `src/data/portfolio-metrics.ts`
- `src/data/service-pages.ts`
- `src/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2`
- `src/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2`
- `src/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2`
- `src/fonts/inter-latin-wght-normal.woff2`
- `src/fonts/plus-jakarta-sans-latin-wght-normal.woff2`
- `src/lib/inner-adapters.ts`
- `src/lib/motion.ts`
- `src/lib/seo.ts`
- `src/lib/service-route.tsx`

</details>

<details><summary>Modified (108)</summary>

- `next.config.ts`
- `package.json`
- `public/.well-known/mcp.json`
- `public/llms.txt`
- `src/app/about/global-clients/page.tsx`
- `src/app/about/how-we-work/page.tsx`
- `src/app/about/layout.tsx`
- `src/app/about/our-approach/page.tsx`
- `src/app/about/our-expertise/page.tsx`
- `src/app/about/our-technologies/page.tsx`
- `src/app/about/page.tsx`
- `src/app/about/why-choose-us/page.tsx`
- `src/app/api/contact/route.ts`
- `src/app/apple-icon.svg`
- `src/app/blog/[slug]/page.tsx`
- `src/app/blog/page.tsx`
- `src/app/booking-websites-for-hotels/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/cookies/page.tsx`
- `src/app/faq/page.tsx`
- `src/app/fr/agence-web-marrakech/page.tsx`
- `src/app/fr/contact/page.tsx`
- `src/app/fr/creation-site-ecommerce-maroc/page.tsx`
- `src/app/fr/creation-site-web-maroc/page.tsx`
- `src/app/fr/layout.tsx`
- `src/app/fr/prix-creation-site-web-maroc/page.tsx`
- `src/app/fr/solutions/[slug]/page.tsx`
- `src/app/fr/solutions/page.tsx`
- `src/app/gdpr/page.tsx`
- `src/app/globals.css`
- `src/app/icon.svg`
- `src/app/layout.tsx`
- `src/app/multilingual-website-design/page.tsx`
- `src/app/not-found.tsx`
- `src/app/page.tsx`
- `src/app/portfolio/[slug]/page.tsx`
- `src/app/portfolio/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/services/[slug]/page.tsx`
- `src/app/services/admin-dashboards/page.tsx`
- `src/app/services/business-websites/page.tsx`
- `src/app/services/crm-for-travel-agencies/page.tsx`
- `src/app/services/crm-systems/page.tsx`
- `src/app/services/enterprise-solutions/page.tsx`
- `src/app/services/landing-pages/page.tsx`
- `src/app/services/page.tsx`
- `src/app/shop/[slug]/page.tsx`
- `src/app/shop/page.tsx`
- `src/app/sitemap.ts`
- `src/app/sitemap/page.tsx`
- `src/app/start/page.tsx`
- `src/app/terms/page.tsx`
- `src/app/web-design-marrakech/page.tsx`
- `src/app/web-design-morocco/page.tsx`
- `src/app/web-developer-for-startups/page.tsx`
- `src/app/website-redesign/page.tsx`
- `src/components/AnnouncementBar.tsx`
- `src/components/ArticleTOC.tsx`
- `src/components/BlogList.tsx`
- `src/components/BrandMark.tsx`
- `src/components/ChatWidget.tsx`
- `src/components/ContactForm.tsx`
- `src/components/CrmTemplatesSection.tsx`
- `src/components/Footer.tsx`
- `src/components/MobileMotionGate.tsx`
- `src/components/Navbar.tsx`
- `src/components/NewsletterCTA.tsx`
- `src/components/PricingPlansSection.tsx`
- `src/components/ProofCards.tsx`
- `src/components/RelatedArticles.tsx`
- `src/components/ServiceCard.tsx`
- `src/components/ServicesBrowser.tsx`
- `src/components/ShareButtons.tsx`
- `src/components/SitemapGraph.tsx`
- `src/components/StatsStrip.tsx`
- `src/components/ThankYou.tsx`
- `src/components/UnsubscribeFlow.tsx`
- `src/components/UnsubscribePage.tsx`
- `src/components/WebsitePriceSummary.tsx`
- `src/components/WhatsAppButton.tsx`
- `src/components/about/AboutHero.tsx`
- `src/components/about/GlobalClientsSection.tsx`
- `src/components/about/HowWeWorkSection.tsx`
- `src/components/about/OurApproachSection.tsx`
- `src/components/about/OurExpertiseSection.tsx`
- `src/components/about/OurTechnologiesSection.tsx`
- `src/components/about/WhyChooseUsSection.tsx`
- `src/components/about/shared.tsx`
- `src/components/shop/ExpandableDescription.tsx`
- `src/components/shop/PriceTag.tsx`
- `src/components/shop/ProductGallery.tsx`
- `src/components/shop/ShopGrid.tsx`
- `src/components/start/StartForm.tsx`
- `src/components/start/StartLanding.tsx`
- `src/config/about-menu.ts`
- `src/config/blog-seo.ts`
- `src/config/content-links.ts`
- `src/config/hreflang-pairs.ts`
- `src/config/services-content.ts`
- `src/config/services-deepdive.ts`
- `src/config/services.ts`
- `src/config/solutions.ts`
- `src/data/faq-page.ts`
- `src/data/home-faqs.ts`
- `src/lib/lead.ts`
- `src/lib/pricing-tiers.ts`
- `src/lib/schema.ts`
- `src/lib/sitemap-tree.ts`

</details>

<details><summary>Removed or moved (21)</summary>

- `public/robots.txt`
- `src/components/AuthorCard.tsx`
- `src/components/BackgroundEffects.tsx`
- `src/components/BilingualSection.tsx`
- `src/components/CTASection.tsx`
- `src/components/ContactModal.tsx`
- `src/components/ContactModalProvider.tsx`
- `src/components/EverySizeSection.tsx`
- `src/components/FAQSection.tsx`
- `src/components/HeroSection.tsx`
- `src/components/HowItWorks.tsx`
- `src/components/NotSureSection.tsx`
- `src/components/OutcomesSection.tsx`
- `src/components/PortfolioSection.tsx`
- `src/components/ReadyToBuildSection.tsx`
- `src/components/ServicePageTemplate.tsx`
- `src/components/ServicesSection.tsx`
- `src/components/TargetAudienceSection.tsx`
- `src/components/TestimonialsSection.tsx`
- `src/components/WhyChooseUs.tsx`
- `src/components/solutions/SolutionPage.tsx`

</details>

<details><summary>Now in `archive/` (moved, not deleted) (21)</summary>

- `archive/README.md`
- `archive/components/AuthorCard.tsx`
- `archive/components/BackgroundEffects.tsx`
- `archive/components/BilingualSection.tsx`
- `archive/components/CTASection.tsx`
- `archive/components/ContactModal.tsx`
- `archive/components/ContactModalProvider.tsx`
- `archive/components/EverySizeSection.tsx`
- `archive/components/FAQSection.tsx`
- `archive/components/HeroSection.tsx`
- `archive/components/HowItWorks.tsx`
- `archive/components/NotSureSection.tsx`
- `archive/components/OutcomesSection.tsx`
- `archive/components/PortfolioSection.tsx`
- `archive/components/ReadyToBuildSection.tsx`
- `archive/components/ServicePageTemplate.tsx`
- `archive/components/ServicesSection.tsx`
- `archive/components/TargetAudienceSection.tsx`
- `archive/components/TestimonialsSection.tsx`
- `archive/components/WhyChooseUs.tsx`
- `archive/components/solutions/SolutionPage.tsx`

</details>
