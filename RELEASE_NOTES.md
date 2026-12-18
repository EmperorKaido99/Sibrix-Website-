# Release Notes

Newest entries first. Each entry says **what changed, why, and what (if anything) you need to do**.
Written for both people and AI coding assistants working on this repo — read the latest entry before making changes.

---

## 2026-12-19 — iNkqubo case study (`/work/inkqubo`)

- New case study in `src/data/cases.ts`, route in `App.tsx`, SEO entry in `src/seo/pages.ts`, sitemap entry. The strip tile now opens it.
- Written only from the client's brief and the build in progress. No live link and no results yet, by request: the page says
  it is in development. Add `link` when it launches. Easy Scribe and CrimeSpots now list it under related work.

---

## 2026-12-19 — iNkqubo Consultancy added to "Built by Sibrix"

- New logo tile in the home page strip (`ClientStrip.tsx`) for iNkqubo Consultancy, the women-in-business platform Sibrix is
  building (eggcell.vercel.app). Logo: `src/assets/client-inkqubo.webp`, taken from that app's `/brand/inkqubo/wordmark.png`.
- Logos in the strip can now leave out `to`: they show as a plain tile with no link. iNkqubo has no case page yet, by request;
  add `to: "/work/<slug>"` (and a case in `src/data/cases.ts`) when it does.
- Logos can take an optional `caption`, shown in small spaced letters under the logo. iNkqubo uses it for "consulting".

---

## 2026-11-17 — Founder card redesigned (branch `automation-led`)

- `TeamSection` now renders a wide founder card when there is one team member (two panels: navy identity panel with a large green
  initials tile, name, role and LinkedIn; light panel with a personal line and credentials). With more members it switches to a grid.
- Sibusiso Skhosana: line in his own words, "I solve problems and make life easier for myself.", **Education** (BSc Honours and BSc,
  University of the Western Cape) and current **Certifications** (Microsoft AI Business Professional, Azure Fundamentals, Automation
  Anywhere RPA Essentials). No bio paragraph, by request. `src/data/team.ts` fields: `quote`, `education`, `certifications`.

---

## 2026-11-17 — "Meet the team" on About (branch `automation-led`)

- New `TeamSection` (About page, after the company story), data in `src/data/team.ts`. No photos: each person gets a navy initials tile
  that turns green on hover; add a `photo` later without changing the layout.
- First member: **Sibusiso Skhosana, Founder & Director**, with LinkedIn link. **To add:** his experience line, short bio and
  qualifications, plus any other team members (name, role, experience, bio, qualifications, LinkedIn). Optional fields render only when set.

---

## 2026-11-17 — Full POPIA privacy policy; Information Officer named; footer link fix (branch `automation-led`)

- `src/pages/PrivacyPage.tsx` rewritten as a full POPIA privacy policy (15 sections with a contents list): who we are, Information Officer,
  scope, what we collect, why, marketing, sharing, data processed for clients (Sibrix as operator), cross-border, security and breach
  notification, retention, cookies/browser storage (only the theme choice, kept in the visitor's browser), rights (incl. PAIA), complaints
  to the Information Regulator, changes. Summary box at the top with company details and the Information Officer.
- **Information Officer: Sibusiso Skhosana**, contact via the company email/phone.
- Company legal details in `src/lib/company.ts` (from CIPC): registered as **K2026262121 (South Africa) (Pty) Ltd**, reg. no.
  **2026/262121/07**, trading as Sibrix Group (Pty) Ltd. **If a name change to Sibrix Group has not been filed with CIPC, do that
  and update `legalName`.** Footer now shows the registration number.
- **Bug fix (also on the live site):** the giant "Sibrix" footer wordmark overlapped the copyright line and swallowed clicks on the footer
  "Privacy policy" link. The wordmark is now `pointer-events-none`.
- Not legal advice: have an attorney review the policy before relying on it.

---

## 2026-11-17 — Partnership vocabulary in case studies and The Journey (branch `automation-led`)

- Borrowed common consulting vocabulary (not slogans): **co-create, tangible value, shoulder to shoulder, bottlenecks, aligned with your
  business goals, enduring impact**, each used once or twice so it does not become buzzwords. BSG's signature lines ("Unlocking potential,
  accelerating performance", "marathon mindset") are deliberately not used.
- Updated: Easy Scribe subline/"How we helped"/benefits, CrimeSpots benefits, The Journey intro and the Propose/Build/Support steps.

---

## 2026-11-17 — Case studies in a consulting-style format; new Easy Scribe case study (branch `automation-led`)

- One reusable page, `src/pages/CaseStudyPage.tsx`, modelled on consulting case studies: header (client, headline, logo) →
  What was needed / How we helped → The positive change (outcome list) → Engagement overview → The solution (+ tech, video) →
  Benefits of the change → Making a difference (client quote or result) → Related work → booking section.
- Content lives in `src/data/cases.ts`. **Facts only**: every line traces to the client's words, the live product or Sibrix.
- **New: `/work/easy-scribe`** (Easy Chats Projects), built from the client's testimonial. Linked from the "Built by Sibrix" strip,
  the Work page ("Read the case study") and CrimeSpots' related work. Added to `src/seo/pages.ts` and the sitemap.
- `/work/crimespots` now uses the same format (old `CrimeSpotsCaseStudy.tsx` removed).
- **Easy Scribe, to confirm with Sibrix** (top of `cases.ts`): main features, technology, go-live date, measurable results, and a
  screenshot Easy Chats is happy to publish. Add them as `tech` / `video` / extra paragraphs once confirmed.
- Checked: tsc clean, lint 0 errors, build OK, both case studies and Work/Home without console errors (motion on and reduced),
  one h1 each, links verified, no mobile overflow.

---

## 2026-11-17 — Data protection moved to the footer (branch `automation-led`)

- Removed the full "Data protection and compliance" section from Home (`DataTrust.tsx` deleted); it interrupted the page flow.
- The reviewer's compliance point is kept in lighter form: a **footer trust line on every page** (Data protection: POPIA-aligned,
  least-privilege access, human oversight of automated decisions) and a note in the booking panel: "Your information is handled in
  line with POPIA. Privacy policy". Keep these in step with `src/pages/PrivacyPage.tsx`.
- Home now runs: Hero → Built by Sibrix → Our core services → Featured work → The Journey → Book a free consultation.

---

## 2026-11-17 — "Built by Sibrix" logo strip; Packages page rebuilt with tabs (branch `automation-led`)

**Home: "Built by Sibrix" strip** directly under the hero (`ClientStrip.tsx`): Easy Scribe and CrimeSpots logos scroll slowly
(the page's only marquee), each on a tile matching its logo (Easy Scribe white, CrimeSpots `#0d0e12`), linking to
`/work#client-work` and `/work/crimespots`. Pauses on hover/focus; static for reduced motion (`.logo-marquee` in `index.css`).
New asset `src/assets/product-crimespots-logo.webp` (captured from the live CrimeSpots app).

**Packages** was ~8,000px of five stacked sections with "Price on request" nine times. Now one `PackagesExplorer` section (~4,200px page):
- Tabs **Business automation | IT support | Websites** (ARIA tabs, arrow-key navigation, green underline). All panels are pre-rendered
  (inactive ones `hidden`), so every plan is in the HTML for search.
- One note replaces every "Price on request": "Pricing is tailored to your business and confirmed after your free consultation."
  A card shows a price only when `price` is set in `src/data/packages.ts`; monthly plans are labelled "Monthly plan".
- Websites tab holds the three website tiers, "Ongoing care" (care plan + development retainer) and a collapsed "Compare websites" table.
- Old anchors (`/packages#websites`, `#it-plans`, `#automation-plans`, `#care`, `#comparison`) open the right tab.
- Removed: `WebsiteTiers.tsx`, `LeadPlans.tsx`, `ExtraOffers.tsx`, `ComparisonTable.tsx`, `priceLabel`. FAQ background switched to white so sections alternate.
- Checked: tsc clean, lint 0 errors, build OK, no console errors (motion on and reduced), tabs by click and keyboard, anchors, package
  prefill, all 10 plans in the pre-rendered HTML, no mobile overflow.

---

## 2026-11-17 — Featured work back to the live layout; "The Journey" (branch `automation-led`)

- `FeaturedWork.tsx` restored **exactly** to the live version (CrimeSpots video + "Featured work" / CrimeSpots / "Read the case study").
- Easy Scribe moved to its own **"Client work"** section on the Work page only (`ClientWork.tsx`, same card, verbatim quote, hover effects).
- Work page intro back to the live heading "Products we build and run." (sub-line now also covers client work).
- `ClientJourney` restyled to the live "How we work" layout (four columns, lines draw in sequence, no button) and retitled **"The Journey"**:
  Consult → Propose → Build → Support, worded around the positioning (understand the business first, show what it saves,
  build alongside the team, don't build and walk away). Content in `JOURNEY` (`src/data/offers.ts`).

---

## 2026-11-17 — Services: removed "Technology we apply" (branch `automation-led`)

- The AI / IoT / Integration block repeated the capability list directly above it (Document workflows, Operational monitoring,
  Systems integration), so it was removed from `ServicesDetail.tsx`. AI and IoT are still named inside those capability areas.
- Possible future replacement: a "Platforms we work with" logo row, only once Sibrix confirms which platforms it has integrated with.

---

## 2026-11-17 — Easy Scribe card cleaned up (branch `automation-led`)

- Client card now shows only: the Easy Scribe logo (larger, centred, transparent background) and the client's quote **exactly as supplied**,
  including its dash, with "— Easy Chats Projects (Pty) Ltd". Same on Home and Work. Extra description and "Client project" label removed.
- Hover (CSS in `index.css`, `.client-card*`): card lifts with a green edge glow, a soft light follows the cursor, the logo scales up and the
  line under the quote sweeps wider. Disabled for reduced motion.
- "Selected work" cards are now equal width and equal height (2 columns), CrimeSpots text centred under its video.

---

## 2026-11-17 — Core service cards rewritten (branch `automation-led`)

- Business automation: "Efficient processes that scale with your business." + "We design and implement automated processes that reduce
  manual effort, improve accuracy and give you clear visibility of your operations, integrated with the systems you already use."
- IT support: "Secure, well-managed technology." + a matching one-sentence description.
- Capabilities are now **labelled areas** (`label` + `text` in `src/data/offers.ts`): Finance and administration, Customer enquiries,
  Document workflows, Operational monitoring, Systems integration; Networks, Devices and cloud, Security, Surveillance, Support.
  Rendered on Home (`LeadOffers`) and Services (`ServicesDetail`). Home card buttons: "Learn more".

---

## 2026-11-17 — No separate Contact page (branch `automation-led`)

- Every page already ends with the booking section (`CTASection`, `id="cta"`), so `/contact` was repetitive and is gone.
  "Contact" removed from the navbar and footer.
- **All "Book a free consultation" buttons scroll to the booking section on the current page** via `bookingLink(pkg?)` in `src/lib/booking.ts`
  (`?package=…#cta`, so the WhatsApp/email message still names the package). `SiteLayout` scrolls to the hash after navigation, also when the
  same button is clicked twice (uses `location.key`).
- Privacy and the 404 page now end with the booking section too, so the navbar button works everywhere.
- **Old links:** `vercel.json` 301-redirects `/contact` → `/#cta`; the React route does the same for in-app navigation. `/contact` removed
  from `src/seo/pages.ts` and the sitemap. The legacy `#cta` → `/contact` hash mapping on Home was removed.
- Checked: tsc clean, lint 0 errors, build OK, every page has one h1 and one booking section, nav and package buttons scroll and prefill
  correctly, `/contact` lands on Home's booking section, 404.html hydrates cleanly, no mobile overflow.

---

## 2026-11-17 — About "What we do": merged repetitive pillars (branch `automation-led`)

- "Software & Digital Solutions" and "Smart Technology & Innovation" said the same thing and overlapped the core service. Merged into one
  **"Business Automation"** pillar (applications, business tools and automated workflows, powered by AI, IoT and connected systems).
- Now four distinct pillars: Strategy & Technology Advisory, Business Automation, IT Infrastructure & Support, Training & Skills Development.

---

## 2026-11-17 — Easy Scribe moved into "Selected work"; assessment-marking case study parked (branch `automation-led`)

- Easy Scribe is now the lead **client project card** in `FeaturedWork` ("Selected work"): logo, one-line description, a one-sentence quote
  on Home and the full quote on Work (`<FeaturedWork full />`). The standalone full-width testimonial section was removed.
  Note: the reviewer asked for testimonials to lead on the landing page; "Selected work" currently sits below "Our core services".
- **The assessment-marking case study is parked**, not deleted: everything (page, data, card, route, sitemap entry) is preserved on branch
  **`parked/assessment-marking`** (commit c512ee0). Removed here: `src/pages/MarkingCaseStudy.tsx`, `src/data/caseStudies.ts`, the
  `/work/assessment-marking` route, its SEO entry and sitemap URL. To restore, check those files out from that branch.
- Checked: tsc clean, lint 0 errors, build OK, pages without console errors, old URL returns the 404 page.

---

## 2026-11-17 — Original hero headline restored (branch `automation-led`)

- Back to **"Technology. / Designed for Progress."** (stronger, more memorable brand line than "Streamlined operations. Dependable IT.").
- Sub-line keeps the original rhythm but names the two core services: "We design, develop and support business automation and IT systems
  that turn real-world challenges into opportunities." The button stays **"Book a free consultation"** (not "Discuss a project").

---

## 2026-11-17 — "Business automation" naming; first real client testimonial (branch `automation-led`)

- **Renamed "Workflow automation" → "Business automation"** everywhere (offer card, Services, Packages heading, contact labels,
  SEO titles/descriptions, JSON-LD). "Automation" alone is ambiguous (industrial, home, marketing) and hard to rank; "workflow" was too
  narrow for the IoT monitoring side. Inside copy, "workflow" is still used where it is literally a workflow.
- **Client testimonial: Easy Chats Projects (Pty) Ltd on Easy Scribe**, a platform Sibrix helped conceptualise and develop. Published with
  permission. `src/data/testimonials.ts` holds the verbatim quote (only change: the dash after "Easy Chats" shown as a comma) plus the
  logo `src/assets/client-easy-scribe.webp`. `ClientTestimonial` shows the results sentences on **Home, directly under the hero**
  (reviewer: lead with testimonials) and the **full quote on Work**.
- Deleted `src/components/TestimonialsSection.tsx` (the old, invented testimonials). **Only real, permitted quotes go on this site.**
- Checked: tsc clean, lint 0 errors, build OK, pages without console errors, no mobile overflow.

---

## 2026-11-17 — Professional tone pass; package picker removed (branch `automation-led`)

- Feedback: the copy read as casual ("busywork", "off your team's plate", quiz-style questions). Rewrote ~60 strings in a confident,
  consultative B2B tone: hero "Streamlined operations. / Dependable IT." with "We automate business processes and support the technology
  behind them, so your team can focus on growth."; "Our core services"; "Selected work"; "Our approach"; "Data protection and compliance";
  offer examples, plans, journey steps and the booking panel ("Schedule your consultation") reworded accordingly. Most copy is in
  `src/data/offers.ts` and `src/data/packages.ts`.
- **Tone rule going forward:** professional and specific, outcome-led, no slang or jokey questions. Keep "Systems built right." as the tagline.
- Removed the "Not sure which fits?" yes/no picker (`PackagePicker.tsx`); the free consultation does that job.
- Checked: tsc clean, lint 0 errors, build OK, all 9 pages without console errors.

---

## 2026-11-17 — Contact form removed: book a consultation by WhatsApp, phone or email (branch `automation-led`)

- Per reviewer feedback, the contact form is gone. `CTASection` (Contact page and the end of every page) is now a **"Choose how to book"** panel:
  WhatsApp, Call and Email, each pre-filled with "Hi Sibrix, I'd like to book a free 30-minute consultation." plus the package name when
  arriving from `/contact?package=…` (applied after hydration).
- Deleted `src/components/ContactForm.tsx`. **`api/contact.ts` and the Supabase client are now unused** (kept in case a booking form returns; safe to delete).
- Privacy policy updated: no form, no database copy of enquiries; WhatsApp, email and phone only.
- **Hero sub-line rewritten:** "We take the repetitive admin off your team's plate and keep your IT running smoothly." (the old line led with
  "built with AI and IoT where it helps", which read as technology-first and hesitant). The same "where it helps" phrasing was removed from
  the automation offer, the Growth plan and the FAQ; AI and IoT are explained on the Services page under "How we do it".
- Checked: tsc clean, build OK, all 9 pages no console errors and no forms (motion on and reduced), booking links verified with and without a package, no mobile overflow.

---

## 2026-11-17 — Repositioned: lead with workflow automation and IT support (branch `automation-led`)

**Why:** a reviewer said the site read like a jack-of-all-trades. Lead with one or two specialities, show proof, invite people to a free
consultation instead of "get a quote", show the client journey and how data is handled. Decision: **lead with Workflow automation
(built with AI and IoT where it helps) and IT support**; website creation, app development and training are "also available".

- **Content lives in data files:** `src/data/offers.ts` (lead offers, extras, client journey), `src/data/packages.ts` (automation + IT plans,
  websites, care), `src/data/caseStudies.ts` (marking case study). Each has a TO CONFIRM list at the top.
- **Home:** hero "Automate the busywork. / Keep your IT running." (the "Systems built right." typewriter stays) → `LeadOffers`
  (two big offers + "Also available") → `FeaturedWork` (marking case study + CrimeSpots) → `ClientJourney` (6 steps from free consultation
  to aftercare, replaces ProcessSection) → `DataTrust` (POPIA-minded, only what's needed, person in the loop) → contact.
- **One call to action everywhere: "Book a free consultation".** Contact page reframed: free, no-obligation 30-minute consultation;
  form asks "What's slowing your business down?"; need chips: Workflow automation, IT support, Website, App, Training, Not sure yet.
- **Services:** `ServicesDetail` (Automation with examples + AI / IoT / Integration; IT support; Also available) + journey. Old `AdditionalServices` removed.
- **Packages:** Automation (Starter / Growth / Automation care) → IT support (IT setup / IT support plan) → picker (new questions) → Website creation
  (Launch / Grow / Online Store) → Website care → compare websites → FAQ (consultation and automation questions added). Old add-ons, IT & Security and Custom sections removed.
- **New page:** `/work/assessment-marking`, an anonymised case study of the automated marking pipeline (fetch → memo → integrity checks → scoring →
  marked PDF → tracker → feedback), assessor stays in control. **Results block is hidden until real numbers are added to `MARKING_RESULTS`.**
- **Work page:** marking case study + CrimeSpots first, then products in development.
- SEO titles/descriptions, JSON-LD description and service list, sitemap updated.
- **Before going live, confirm:** plan contents and prices; proposal turnaround after the consultation; consultation length; IT on-site visits and
  response times; the data-handling commitments in `DataTrust.tsx`; whether the marking case study may name the provider; real results.
- Checked: tsc clean, lint 0 errors, test + build OK, 9 pages one h1 and no console errors (motion on and reduced), one CTA label site-wide,
  nav on one line at 1024px, picker (5 outcomes) and contact prefill verified, no mobile overflow.

---

## 2026-11-17 — SEO and speed fixes after the multi-page launch

**Found on the live site:** Vercel serves `https://www.sibrixgroup.co.za` and 308-redirects the bare domain to it, but every canonical,
`og:url`, the sitemap, `robots.txt` and the JSON-LD pointed at the bare domain (a redirecting URL). Slow-phone LCP was 3.3 s to 3.8 s (target under 2.5 s).

- **Canonical host is now `https://www.sibrixgroup.co.za`** in `src/seo/pages.ts` (`SITE_URL`), `index.html`, `public/robots.txt`, `public/sitemap.xml`.
  If the Vercel primary domain is ever switched to the bare domain, change these back together.
- **Titles under ~60 characters:** Work and the CrimeSpots case study were being truncated in Google.
- **Entrance animations moved from framer-motion to CSS** (`.anim-rise`, `.anim-settle`, `.word-rise` in `src/index.css`) in `HeroSection` and `PageIntro`,
  so headlines show at first paint instead of after JavaScript loads. Reduced motion: no animation.
- **Fonts:** `scripts/prerender.mjs` adds `<link rel="preload">` for Inter Tight 400 and 600 to every page (removes the font-swap layout shift).
- **Images:** hero photo JPEG 112 KB → WebP 62 KB; navbar logo PNG 80 KB (755px) → WebP 14 KB (400px).
- **Video:** `DemoVideo` no longer autoplays on load; the poster and MP4 load only as the video nears the viewport (saves about 320 KB on Home).
- **Measured** with `node scripts/measure-lcp.mjs <url> [paths]` (390px phone, 4x CPU, about 1.6 Mbps, 150 ms latency, median of 3; on Git Bash prefix `MSYS_NO_PATHCONV=1`):
  Home 3.27 → 2.84 s, Packages 3.83 → 3.22 s, Work 3.38 → 2.80 s; CLS 0.000 on all.
- Checked: tsc clean, lint 0 errors, test + build OK, all 8 pages one h1 and no console errors (motion on and reduced), video lazy-loads and plays, no mobile overflow.

---

## 2026-11-17 — New phone number: (+27) 60 960 9830

- Replaces 066 404 0070 everywhere: `src/lib/contact.ts` (display, `tel:` link and WhatsApp), the JSON-LD `telephone` in `index.html`,
  the Contact page description in `src/seo/pages.ts`, and `README.md`. The footer, contact section, privacy page, FAQ and WhatsApp button all read from `contact.ts`.
- **Check that 060 960 9830 is on WhatsApp**, since the floating button now opens `wa.me/27609609830`.
- Older entries below still mention 066 404 0070; they are history.

---

## 2026-11-17 — Visitor colour themes (branch `palettes`, based on `recommendations`)

- Visitors can switch the site's colours from a **palette icon in the navbar** (mobile: inside the menu): **Classic** (default), **Refined**, **Ocean**, **Teal night**.
  All are the same brand family; every pair passes WCAG AA (white on navy 16.3:1 or more, green on navy 8.0:1 or more).
- `src/lib/theme.ts` (themes + `useSiteTheme` hook), `src/components/ThemePicker.tsx` (desktop menu + mobile buttons),
  `html[data-theme="…"]` blocks in `src/index.css` that override the brand tokens.
- Choice saved in `localStorage` (`sibrix-theme`). A small inline script in `index.html` applies it **before first paint**, so there is no flash
  and the pre-rendered HTML still hydrates cleanly (React never renders the attribute).
- Checked: switching works on desktop and mobile, persists across pages, applied before React loads, no console errors, no mobile overflow.

---

## 2026-11-17 — Packages page restructured (branch `recommendations`)

**Author:** Sibusiso (GitHub: Cibucico), with Claude Code.

New order on `/packages`: **Websites** (Launch / Grow / Online Store) → "Not sure which fits?" picker → **Add-ons** (AI chatbot, automation,
integrations, dashboards) → **IT & Security** (CCTV, network setup, monthly IT support) → **Care plans** (care plan + development retainer)
→ **Custom systems** (discovery workshop, example systems) → Compare websites → FAQ → contact.

- **Single source:** all package content, prices and the comparison live in `src/data/packages.ts`. Cards show "Price on request" until a `price` is set.
- **Needs Sibrix sign-off before going live** (listed at the top of `src/data/packages.ts`): prices; WhatsApp button + Google Business Profile in Launch;
  bookings/quotes + blog in Grow; PayFast/Yoco/Ozow; what the care plan includes; chatbot monthly fee; IT & Security sold on its own;
  whether the discovery workshop is paid. The FAQ repeats some of these.
- Removed: `PackagesSection.tsx` (old Starter/Business/Enterprise cards and modal) and `RetainerSection.tsx` (now inside Care plans).
  The old Enterprise promise of "5 custom internal apps" is gone on purpose: custom work is quoted after a workshop.
- Picker now answers Launch / Grow / Online Store / Custom; `/contact?package=launch|grow|store|custom|it` pre-fills the message.
- WhatsApp button has a white ring so it stays visible on the green Custom band.
- Checked: tsc clean, lint 0 errors, build OK, no console errors on /, /packages, /contact (motion on and reduced), all 4 picker outcomes and 5 prefill links verified, no mobile overflow.

---

## 2026-11-17 — UI/UX recommendations (branch `recommendations`, based on `multi-page`)

**Author:** Sibusiso (GitHub: Cibucico), with Claude Code. Everything here uses only facts already on the site or visible in the live CrimeSpots app.

- **CrimeSpots video:** `public/media/crimespots-demo.mp4` (1280px, 896 KB) + `-720.mp4` (phones, 260 KB) + poster `.webp`.
  Recorded from crimespots.vercel.app with Playwright, encoded H.264 High, yuv420p, `+faststart`, 18.5 s loop, no audio.
  Player: `src/components/DemoVideo.tsx` (muted autoplay, pauses off-screen, starts paused for reduced motion, visible Pause/Play button for WCAG 2.2.2).
  Paths in `src/lib/media.ts`. Used on Home (new `FeaturedWork`), Work (replaces the screenshot) and the case study.
- **Case study page** `/work/crimespots` (`src/pages/CrimeSpotsCaseStudy.tsx`): problem, what we built, how it works, tech. No invented numbers;
  add real usage/outcome figures only when Sibrix has them.
- **Page intro bands** (`src/components/PageIntro.tsx`): About, Work, Services, Packages and the case study now open with an h1 that rises word by word
  over a drifting green glow. Every page has exactly one h1 (Contact's is the "Discuss a project" heading via `<CTASection asPage />`).
- **Service icons:** each of the 18 services in `AdditionalServices.tsx` has a lucide icon tile that turns green on hover.
- **Package picker** (`src/components/PackagePicker.tsx`, Packages page): 3 yes/no questions, suggests a package, links to `/contact?package=…`,
  which pre-fills the message (`ContactForm.tsx`, after hydration).
- **FAQ** (`src/components/PackagesFAQ.tsx`, Packages page) with `FAQPage` JSON-LD. Answers only restate existing site copy. Add price/timeline/ownership answers once confirmed.
- **Contact form:** optional "What do you need?" chips (sent as "Interested in: …" at the top of the message, so no API/DB change),
  "What happens next" steps beside the form and in the success message.
- **Footer:** "Cape Town, South Africa".
- `src/seo/pages.ts` and `sitemap.xml` include `/work/crimespots`; prerender creates sub-folders (`dist/work/crimespots.html`).
- Checked: tsc clean, lint 0 errors, test + build OK, all 8 pages 200 with exactly one h1 and no console errors (motion on and reduced),
  video plays/pauses, phones get the 720p file, picker → contact prefill works, no mobile overflow.

---

## 2026-11-17 — "Systems built right." typewriter animation (branch `multi-page`)

- New `src/components/Typewriter.tsx` (+ `.typewriter` / `.tw-char` CSS in `src/index.css`): types text letter by letter with a cursor
  that follows the newest letter, blinks 4 times at the end, then hides.
- Used on the Home hero line above the headline (types on load) and the About "Our brand promise" text (`startOnView`: types when scrolled into view).
- Timing is pure CSS (`--tw-at` per letter), so pre-rendered HTML and the browser render match (no hydration mismatch).
  Screen readers get the full phrase once (`sr-only`); reduced-motion visitors see the text immediately.
- Checked: typing order verified frame by frame, About waits until visible, no console errors, build OK.
- **Loop:** `repeatEvery={20000}` on both uses: the text clears and retypes every 20 s (remounts the letters via a `key`).
  Not run for reduced-motion visitors and paused while the browser tab is hidden.

---

## 2026-11-17 — Taste pass (design-taste-frontend skill, preserve mode) (branch `multi-page`)

**Author:** Sibusiso (GitHub: Cibucico), with Claude Code. Same brand, colours, content and pages; detail and motion upgraded.

- **No em dashes in visible text:** page titles in `src/seo/pages.ts` and `index.html` now use `|` and `:`.
- **One button label per intent:** every contact button says **"Discuss a project"** (was also "Get in touch", "Discuss your project",
  "Ask about a retainer", "Request a Quote"). Keep it that way.
- **Section headers stacked:** Our work, Packages and Compare packages no longer use "headline left / small paragraph right".
- **Compare packages:** the 20-row table is now 4 expandable groups (`<details>`, first open) with a feature count; no line under every row.
- **Packages:** featured Business card is wider (`lg:grid-cols-[1fr_1.2fr_1fr]`); cards lift slightly on hover.
- **Motion:** hero photo settles from 112% to 100%; nav links get a sliding green underline (`.nav-link` in `index.css`, also marks the current page);
  trailing arrows in `.btn` nudge on hover; Home tiles lift on hover. All transform/opacity only, and reduced motion is respected.
- **Type:** headings use `text-wrap: balance`, paragraphs `text-wrap: pretty`.
- Checked: tsc clean, lint 0 errors, build OK, all 7 pages hydrate without console errors (motion on and reduced), no mobile overflow.

---

## 2026-11-17 — WhatsApp button, POPIA privacy page, "How we work" (branch `multi-page`)

**Author:** Sibusiso (GitHub: Cibucico), with Claude Code.

- **Phone format:** shown as `(+27) 66 404 0070` everywhere. Contact details now live in `src/lib/contact.ts` (email, phone, WhatsApp number). Change them there only.
- **WhatsApp:** floating "WhatsApp us" button on every page (`src/components/WhatsAppButton.tsx`), opens `wa.me/27664040070` with a pre-typed message.
  **Check that 066 404 0070 is on WhatsApp (ideally WhatsApp Business).**
- **POPIA:** new `/privacy` page (`src/pages/PrivacyPage.tsx`), linked from the footer and from a notice under the contact form submit button.
  It is a plain-language draft. **Before going live:** confirm the details are accurate (email host, Supabase use, retention),
  name the Information Officer registered with the Information Regulator, and have it reviewed.
- **How we work:** Discover, Design, Build, Support (`src/components/ProcessSection.tsx`) on Home and Services; green lines draw in sequence on scroll.
  Uses one `whileInView` on the list with `staggerChildren` (separate per-item `whileInView` left the first line stuck at width 0 after hydration).
- `/privacy` added to `src/seo/pages.ts` (pre-rendered) and `sitemap.xml`.
- **Do not use `src/components/TestimonialsSection.tsx`:** its clients, quotes and figures are invented. Replace with real, permitted quotes or delete it.
- Checked: tsc clean, lint 0 errors, build OK, all 7 pages hydrate with no console errors, lines draw with motion on and reduced, no mobile overflow.

---

## 2026-11-17 — Split the one-page site into pages (branch `multi-page`)

**Author:** Sibusiso (GitHub: Cibucico), with Claude Code. **Design:** unchanged; the existing sections were moved onto separate pages.

- Routes: `/` (hero + four signpost tiles + contact), `/about`, `/work`, `/services`, `/packages` (packages, comparison, retainer), `/contact`.
  Every page except Contact ends with the existing contact section. Shared frame: `src/components/SiteLayout.tsx`.
- New files: `src/seo/pages.ts` (title + description per page, single source of truth), `src/pages/SitePages.tsx`, `src/components/HomeOverview.tsx`.
- All `#cta` / `#services` style anchors are now router links; the navbar highlights the current page.
- Old links like `/#services`, `/#packages`, `/#cta` redirect to the matching page (see `LEGACY_HASHES` in `src/pages/Index.tsx`).
- Pre-render now writes one HTML file per page (`dist/about.html` ...) with its own title, description, canonical and OG tags,
  plus `dist/404.html` (noindex). `vercel.json` adds `"cleanUrls": true` so `/about` serves `about.html`.
- `sitemap.xml` lists all six pages.
- Fix: `HeroSection` no longer branches on `useReducedMotion()`; that made the pre-rendered hero stay invisible for reduced-motion visitors.
  **Rule:** never render different markup on server vs browser (no `useReducedMotion`, `window` checks, dates) during render.
- Checked: tsc clean, lint 0 errors, build OK, all 6 pages hydrate with no console errors (motion on and reduced), nav, CTA and old-link redirects work, no mobile overflow.

---

## 2026-11-17 — SEO part 2: pre-rendering, share image, self-hosted font

**Author:** Sibusiso (GitHub: Cibucico), with Claude Code. **Visible change:** none (same design; text is now in the HTML).

- **Build-time pre-rendering.** `npm run build` now runs three steps: the normal Vite build, an SSR build of
  `src/entry-server.tsx`, then `scripts/prerender.mjs`, which renders `/` to HTML and injects it into `dist/index.html`.
  Crawlers, AI search and link previews now see the full page text without running JavaScript.
  - `src/App.tsx` now exports `AppShell` (providers) and `AppRoutes`; the browser uses `BrowserRouter`, the pre-render uses `StaticRouter`.
  - `src/main.tsx` hydrates the pre-rendered HTML (`hydrateRoot`) and falls back to `createRoot` in dev.
  - **Rule:** components must not touch `window`, `document` or `localStorage` while rendering (only inside `useEffect`/handlers),
    or the build will fail. `supabase/client.ts` was made SSR-safe for this reason.
  - `vite.config.ts`: `manualChunks` only applies to the client build (`isSsrBuild`).
  - **Vercel:** the project must use the default build command (`npm run build`). If it is overridden to `vite build`, pre-rendering is skipped.
- **Share image:** `public/og-image.jpg` (1200×630) plus `og:image*` and `twitter:image` tags.
- **Font:** Inter Tight is self-hosted via `@fontsource/inter-tight` (Latin, weights 400–700) instead of the render-blocking Google Fonts `@import`.
- Checked: `tsc` clean, lint 0 errors, build OK, page loads with JS on and off, hydration has no console warnings, nav links work.

---

## 2026-11-16 — SEO foundations (part 1)

**Author:** Sibusiso (GitHub: Cibucico), with Claude Code. **Visible change:** none.

- `index.html`: `lang="en-ZA"`, canonical URL, robots meta, `og:url`/`og:site_name`/`og:locale`, Twitter title/description;
  removed `twitter:site="@Sibrix"` (handle not verified as ours).
- Added JSON-LD structured data: `ProfessionalService` (name, Cape Town address, phone, email, services catalogue) + `WebSite`.
- `public/robots.txt` simplified and now points to the new `public/sitemap.xml`.
- **Assumes the live domain is `https://sibrixgroup.co.za/`.** On 2026-11-16 that domain returned HTTP 503, so check it is attached in Vercel → Domains.

**Still to do:** submit `https://sibrixgroup.co.za/sitemap.xml` in Google Search Console once the domain is live.

---

## 2026-11-16 — Security & health clean-up

**Author:** Sibusiso (GitHub: Cibucico), with Claude Code
**Visible change to the site:** none. Same pages, same design, same copy.

### Why
A review of the repo found secrets that would end up in the public browser bundle if they were ever configured,
a failing type check, and lint errors. This release fixes those without touching the design.

### What changed

1. **Removed browser-side database and AI code (security).**
   - Deleted `src/lib/turso.ts`, which ran `initDatabase()` (CREATE TABLE ...) from the browser on every page load
     using `VITE_TURSO_AUTH_TOKEN`. Any `VITE_*` variable is bundled into public JS, so that token would have been readable
     by every visitor, giving full read/write access to the database.
   - Deleted `src/lib/ai-agent.ts`, which created a Groq client in the browser with `dangerouslyAllowBrowser: true` and
     `VITE_GROQ_API_KEY`. Same problem: the key would be public. It was not imported anywhere.
   - Deleted `src/lib/email.ts`, a placeholder that only logged to the console and wrote to `localStorage`. Not imported anywhere.
   - Removed the call to `initDatabase()` from `src/App.tsx`.
   - Removed the now-unused dependencies `@libsql/client`, `groq-sdk` and `resend` from `package.json`.

2. **Fixed the TypeScript error in `ContactForm.tsx`.**
   `src/integrations/supabase/types.ts` had no tables, so `supabase.from("contacts").insert(...)` failed `tsc`.
   Added the `contacts` table type (`id, name, email, phone, message, created_at`). If the real table differs,
   regenerate it with `npx supabase gen types typescript --project-id erhmivjfrjfqqoacuciv > src/integrations/supabase/types.ts`.

3. **Lint: 4 errors → 0.**
   - `tailwind.config.ts`: `require("tailwindcss-animate")` → ES `import`.
   - `ui/command.tsx`, `ui/textarea.tsx`: empty `interface X extends Y {}` → `type X = Y`.
   - (The 8 remaining items are `react-refresh` warnings in shadcn files; harmless, left as-is.)

4. **Image size.** `src/assets/project-crimespots.png` (466 KB) → `project-crimespots.webp` (129 KB), same 1440×900.
   `ProjectsSection.tsx` now imports the `.webp`.

5. **React console warning.** `HeroSection.tsx`: `fetchPriority="high"` is not a known prop in React 18 and logged a warning;
   it is now passed as the lowercase HTML attribute `fetchpriority`.

### Checks run before pushing
| Check | Before | After |
|---|---|---|
| `npx tsc -p tsconfig.app.json --noEmit` | 2 errors | clean |
| `npm run lint` | 4 errors, 8 warnings | 0 errors, 8 warnings |
| `npm test` | pass | pass |
| `npm run build` | pass | pass (main JS 226 → 215 KB) |
| Page in browser | 1 console warning | 0 console errors, all images load |

### What you need to do
- **Nothing is required.** The contact form still uses `/api/contact` (xneelo SMTP) and optionally Supabase, exactly as before.
- If you had set `VITE_TURSO_*` or `VITE_GROQ_API_KEY` in Vercel, **remove them and rotate those keys**: they were exposed.
- **Rule going forward:** never put a secret in a `VITE_*` variable. Anything that needs a secret key
  (database writes, AI calls, email) belongs in a serverless function under `api/`, like `api/contact.ts`.

### Still open (not done in this release)
- No `og:image` although `twitter:card` is `summary_large_image`; no `sitemap.xml`.
- Unused components: `TestimonialsSection`, `ThemeSwitcher`, `NavLink`, and ~36 shadcn `ui/` components (tree-shaken, so no bundle cost).
- Only one placeholder test (`src/test/example.test.ts`).
