# GA4 Conversion Tracking — Implementation Report

Date: 2026-11-29 · Property: `G-HK99HXQ4••` (unchanged; plus Google Ads `AW-8616742••`, unchanged)

## 1. Audit summary

| Item | Finding |
|---|---|
| Framework | Next.js 16 App Router (React 19), client-side navigation between pages |
| GA4 install | `src/components/Analytics.tsx`, mounted once in `src/app/layout.tsx`. gtag.js is injected on first interaction or after 4 s, with one `gtag("config")` for GA4 and one for Google Ads |
| GTM container | None. `googletagmanager.com/gtag/js` is plain gtag.js, not GTM |
| Event transport | `src/lib/ga.ts` → `gaEvent()`, which queues events until gtag is ready |
| Existing events | `page_view` (auto), `scroll_depth`, `section_view`, `cta_click`, `whatsapp_click`, `email_click`, `call_click`, `form_start`, `generate_lead`, `select_content` (portfolio), `view_item` (shop), `unsubscribe` |
| Lead forms | `ContactForm` (homepage `#contact`, `/contact`, `/fr/contact`) and `StartForm` (`/start`, `/fr/start`). Both post through `src/lib/lead.ts` → `/api/contact` |
| Non-lead forms | `NewsletterForm` (footer), `NewsletterCTA`, `UnsubscribeFlow` |
| Contact links | WhatsApp: navbar, floating mobile button, contact pages, `/start`, shop, thank-you, chat handoff. Email/phone: contact page, footer, legal pages. WhatsApp **share** link in `ShareButtons` |
| Consent | **No Google Consent Mode and no GA consent banner.** GA4 loads for every visitor. Only Microsoft Clarity has opt-in consent (`ClarityConsent.tsx`) |
| Privacy guards already there | Unsubscribe token/email and the CRM `dslf_c` token are removed from the URL before GA loads |

Duplicate risks found and handled:
- The server answers `ok` to honeypot (bot) posts, so `generate_lead` used to count bots. **Fixed.**
- The legacy `whatsapp_click` also counts WhatsApp *share* links. Left as it was; the new `click_whatsapp` excludes them.
- GA4 Enhanced Measurement "Form interactions" can emit its own `form_submit` on every submit attempt. That's why no custom `form_submit` was added (see §5).

## 2. Files

**Created:** `src/lib/analytics.ts`, the central module. It provides `trackEvent`, `trackGenerateLead`, `trackWhatsAppClick`, `trackEmailClick`, `trackPhoneClick`, `trackFormSubmit`, `trackGetQuoteClick`, `trackViewService` and `trackSelectService`. It also validates names and params, scrubs anything that looks like an email or phone number, and drops duplicate events.

**Modified (smallest changes, no design or API changes):**
- `src/lib/tracker.ts`: the existing single delegated click listener now also calls the SOP click events, synchronously.
- `src/lib/lead.ts`: added `generate_lead` and `form_submit_success` through the module, a honeypot skip, and an in-flight lock per form.
- `src/lib/service-route.tsx`: `view_service` on every service detail page.
- `src/components/ContactForm.tsx` and `src/components/start/StartForm.tsx`: `select_service` on service change.
- `src/components/NewsletterForm.tsx` and `src/components/NewsletterCTA.tsx`: `form_submit_success` (`form_type=newsletter`). This is **not** a lead.

## 3. Events

| Event | Fires when | Parameters |
|---|---|---|
| `generate_lead` | `/api/contact` returned 2xx for a contact or start form, and the honeypot is empty. Never on click, validation error, 4xx/5xx or network failure | `form_id`, `lead_source`, `service`, `utm_campaign`, `page` (no value/currency, because there is no genuine lead value) |
| `click_whatsapp` | Click on a `wa.me/<number>` or `api.whatsapp.com/?phone=` link. Share links are excluded | `link_url` (= `https://wa.me/`), `link_domain`, `link_text`, `cta_location`, `page` |
| `click_email` | Click on a `mailto:` link | `link_url` (= `mailto:`, address removed), `link_text`, `cta_location`, `page` |
| `click_phone` | Click on a `tel:` link | `link_url` (= `tel:`), `link_text`, `cta_location`, `page` |
| `click_get_quote` | Click on a link to `/#contact`, `/contact`, `/fr/contact`, `/start`, `/fr/start` or `/?plan=` | `link_text`, `cta_location`, `destination`, `page` |
| `view_service` | A service detail page mounts | `service_slug`, `service_name` |
| `select_service` | The visitor changes the service select in a quote form | `service` (fixed option list), `form_id`, `page` |
| `form_submit_success` | Diagnostic: any form the server accepted (lead or newsletter) | `form_id`, `form_type`, `page` |

Duplicate protection:
- The same click event (same link and location) within 1 s is dropped.
- `generate_lead` and `form_submit_success` are sent once per form per 5 s.
- One request per form at a time.
- The listener is registered once (guarded by `state.started`) and survives client-side navigation and re-renders.

Legacy `whatsapp_click`, `email_click` and `call_click` still fire, so the series since 13 Nov stays unbroken. **Mark only the new names as key events.**

## 4. Testing (local production build, headless Chrome, 28/28 passed)

The real gtag.js was loaded. GA4 `/g/collect` hits were captured and decoded but **never forwarded**. `/api/contact` was mocked, so no real leads, emails or GA4 data were created.

- A. WhatsApp click fires `click_whatsapp` once, on desktop `/contact` and on the mobile floating button.
- B. Email click fires `click_email` once, with `link_url=mailto:`. Phone click fires `click_phone` once.
- C. A valid homepage form fires the API once, `generate_lead` once and `form_submit_success` once, then redirects to `/thank-you`. `/start` on mobile passes the same checks.
- D. An empty form makes no API call and sends no event. A server 500 sends no `generate_lead`, and the error message is still shown. A honeypot-filled submit sends no `generate_lead`.
- E. A rapid double click sends one event. A double submit makes one API call and sends one lead.
- Also checked: `view_service`, `click_get_quote` and `select_service` each fire once. WhatsApp share links are not counted. Exactly one `page_view` per load. No PII (number, address, name, email) appears in any hit. No console errors.

## 5. Status

**IMPLEMENTED:** everything in §3.

**TESTED:** locally, see §4, on desktop and mobile viewports.

**VERIFIED IN GA4:** **No.** Test hits were deliberately blocked. Nothing has been confirmed with real GA4 data yet.

**PENDING USER ACTION:**
1. Deploy, then open the live site with Tag Assistant (tagassistant.google.com) connected. Check **Admin → Data display → DebugView** for each event in §3.
2. Once the events appear (Realtime/DebugView right away, Events report within 24–48 h), go to **Admin → Data display → Events** and mark key events:
   - `generate_lead`: **primary** key event.
   - `click_whatsapp`, then optionally `click_email` / `click_phone`: secondary.
   - Don't mark `page_view` or `form_submit_success`. If you previously marked `whatsapp_click`, `email_click` or `call_click`, unmark them to avoid double-counting.
3. Go to **Admin → Data streams → Web → Enhanced measurement**. Turn **off** "Form interactions" (prevents GA's automatic `form_start` / `form_submit` firing on failed attempts too) and "Scrolls" (`scroll_depth` covers it).
4. Register custom dimensions if you want them in reports: `form_id`, `service`, `cta_location`, `service_slug`, `link_domain`.
5. **Consent decision:** GA4 and Google Ads currently load without consent and without Consent Mode. If you serve EU/UK visitors, this needs a decision on a banner plus Consent Mode v2. That's a design and legal change, so it was not made here.

## 6. Remaining notes

- Every GA4 event is also forwarded to Google Ads through the existing `AW-` config (pre-existing behaviour). The CSP (report-only) doesn't list `googleads.g.doubleclick.net` / `google.co.ma`. Those are logged violations only; nothing is blocked today.
- If a visitor's very first interaction is a same-tab WhatsApp link, gtag.js may not have loaded before the page unloads. Most WhatsApp links open in a new tab, so this is rare.
