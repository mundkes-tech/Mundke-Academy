# Mundke Academy website

Public website for Mundke Academy, a coaching institute in Surat, Gujarat, for classes 8 to 12 (GSEB and CBSE), JEE, NEET and GUJCET. It is a demo that will be shown to clients. Later phases add an ERP behind it (see Roadmap), so keep the foundations clean: the data layer, models and Enquiry collection are meant to be reused.

## Tech stack

- Next.js 16 (App Router, TypeScript) with `cacheComponents` and `partialPrefetching` on. Read `node_modules/next/dist/docs` before using an unfamiliar API: this version differs from older Next.js.
- Tailwind CSS v4, configured in `app/globals.css` (no tailwind.config).
- MongoDB Atlas with Mongoose (`MONGODB_URI`), zod, lucide-react. No animation library: motion is CSS plus one small IntersectionObserver component.
- No authentication or payments yet.

## Project structure

- `app/`: routes only (pages, `actions/enquiry.ts`, metadata files: `robots.ts`, `sitemap.ts`, `manifest.ts`, icons and share images). Route URLs are part of the public site: do not rename them.
- `components/layout` (header, footer, page header, breadcrumbs), `components/ui` (primitives: Section, Container, Photo, Button, Reveal, Accordion ...), `components/home` (home page sections), `components/courses` (list and filters), `components/forms` (EnquiryForm and fields).
- `lib/`: config (`institute.ts`, `content.ts`, `images.ts`, `navigation.ts`), data (`db.ts`, `data.ts`, `enquiries.ts`), and helpers (`seo.ts`, `og.tsx`, `validation.ts`, `rate-limit.ts`, `notify.ts`, `utils.ts`, `course-mark.ts`, `types.ts`).
- `models/`: Mongoose models. `scripts/`: seed. `proxy.ts`: real 404s for empty optional sections and unknown course slugs.
- `public/` is empty: icons and share images are generated in `app/`, photos come from `lib/images.ts`.
- The home "Find your course" selector asks one question (class or goal: Class 8 to 10, Class 11 and 12 Science, JEE, NEET, GUJCET, Foundation). It does not ask for the board, because every school course covers both GSEB and CBSE.

## Non-negotiable content rules

1. **No fabricated data.** Never invent student counts, results, ranks, percentages, toppers, testimonials, faculty, founding years, awards, seat counts, deadlines, refund policies or fees. A fee that is not set reads "Fee on request".
2. **Location is "Surat, Gujarat" only.** No street address, pin code, landmark or map. Show "Visit by appointment: call or message us for directions."
3. **Boards and exams:** GSEB and CBSE (classes 8 to 12), JEE, NEET, GUJCET. Course categories: School, JEE, NEET, GUJCET, Foundation.
4. **Data-driven sections.** Faculty, Results (toppers), Testimonials, Gallery and Stats render only when real records exist (database or config). While empty, the section, its nav link, footer link and sitemap entry are hidden, and `/faculty`, `/results`, `/gallery` return a real 404 (see `proxy.ts` and `getContentAvailability()` in `lib/data.ts`). Never show "coming soon" or empty states to visitors for these.
5. **Contact details come only from `lib/institute.ts`.** Empty values hide their UI (no WhatsApp button without a number, no empty `tel:` or `mailto:` links).

## Copy rules

Write like a local institute, not marketing software.
- Short, concrete, plain sentences. Headlines say what it is ("Coaching for classes 8 to 12, JEE, NEET and GUJCET in Surat.").
- No superlatives or buzzwords: "unlock your potential", "transform your future", "world-class", "holistic", "cutting-edge", "empower", "journey".
- No unverifiable claims, no exclamation marks, no em dashes.

## Branding config rule

`lib/institute.ts` holds the name, tagline, location, phone, email, WhatsApp, social links, hours, announcement text, optional stats, the demo notice, the programmes list and "how classes run". Components read from it and never hard-code these values. Re-branding means editing this file. Other non-database copy lives in `lib/content.ts` (admission steps, documents, sample week, gallery, form options).

## Data layer rule

- Components never import Mongoose or `/models`. They call async functions in `lib/data.ts` (`getCourses`, `getCourseBySlug`, `getFaculty`, `getToppers`, `getTestimonials`, `getFaqs`, `getContentAvailability`, ...) which return plain serialisable objects typed in `lib/types.ts`.
- Every public getter awaits `connection()` first, so the database is never read during `next build`; the query itself is a `"use cache"` function with `cacheLife("minutes")`. Database-backed UI sits inside `<Suspense>` and streams at request time.
- Wrap calls in `settle()` so a database failure renders a small fallback, not an error page. `settle()` rethrows Next.js internal signals.
- Models in `/models` are guarded against re-compilation (`models.X ?? model(...)`).
- Seeding: `npm run seed` upserts courses and FAQs only; `npm run seed:reset` wipes courses, faculty, toppers, testimonials and faqs first. Enquiries are never touched.

## Brand tokens (app/globals.css)

| Token | Value | Use |
| --- | --- | --- |
| paper | #FBFAF7 | page background (with 3% paper grain) |
| tint | #F3EFE6 | alternate section background |
| ink | #14213D | headings, dark bands, footer |
| ink-soft | #3D475C | body text |
| muted | #5F6573 | secondary text |
| line / line-strong | #E7E3DA / #D6D0C3 | hairline rules |
| accent | #C2542D | buttons and small marks only |
| accent-ink | #A6421E | accent for text links on light backgrounds (contrast) |
| accent-light | #F0A07F | accent on ink backgrounds |

Type: Fraunces (serif, headlines, `font-serif`) and Inter (body). Numbers use `tabular-nums`. Selection is terracotta at 25% with ink text.

## Layout system

- `wrap` utility / `<Container>`: max width 1480px, side padding `clamp(20px, 5vw, 80px)`. Every page uses it.
- `<Section tone="paper" | "tint" | "ink">`: full-bleed background, content in the container, vertical rhythm `section-y` (64px mobile to 128px desktop). Alternate tones down a page; use ink for at most two bands per page plus the footer. Never leave a page as one flat colour.
- `grid-12` utility: 12-column grid with a fluid gutter; children use `col-span-*`. `<SplitSection>` puts a (optionally sticky) heading in 5 columns and content in 7.
- Full-bleed elements (hero photo, teaching strip, image break, page header photos) run edge to edge but their text aligns to the container.
- `<PageHero>`: full-bleed tint header for inner pages with the single h1, optional photo filling the right 40%.

## Design principles

- Editorial and restrained: left-aligned headlines, asymmetric layouts, generous whitespace, hairline rules instead of boxed cards. Radius at most 8px. Shadows none or barely visible.
- Depth through scale and contrast: very large serif type, big outlined numerals (`outline-type`), light and dark bands, edge-to-edge imagery, thin terracotta underlines on key words (`mark-underline`), small-caps labels (`eyebrow`).
- Avoid template patterns: rows of identical icon cards, "why choose us" icon grids, gradient blobs, glows, glassmorphism, floating stat cards, count-ups, carousels, parallax, emoji, badges everywhere.
- Prefer lists, tables, definition lists and numbered steps.

## Imagery

- A small fixed set in `lib/images.ts` (rooms, desks, books, a board, hands writing). No identifiable faces and no stock people.
- Every photo goes through `components/ui/Photo` and gets the same `.duotone` treatment (ink shadows, warm paper highlights). Fixed aspect ratios or absolute fill, blur placeholder, correct `sizes`. Pass `priority` to `<Photo>` only for the first image of a page (it sets `loading="eager"` and `fetchPriority="high"`; Next 16 deprecates the `priority` prop on `next/image`); every other photo lazy-loads. Alt text comes from `lib/images.ts`; purely decorative photos use `decorative` (alt=""). Source width 2400px.

## Motion

Only gentle fade-and-rise on scroll (`<Reveal>`, 550ms), hover underlines and a slow scale on course tile numerals. The teaching strip drifts very slowly.

- `<Reveal>` (`components/ui/Reveal.tsx`) renders visible HTML on the server. After hydration it hides only blocks still below the fold (`data-reveal="hidden"`) and reveals them with an IntersectionObserver; the transition lives in `app/globals.css`. Without JavaScript everything is visible.
- With `prefers-reduced-motion: reduce`, `<Reveal>` does nothing and the CSS turns off the drift and all transitions.
- No hydration warnings: never branch render output on client-only values.

## Forms

- One `EnquiryForm` (variants demo, admission, contact) posting to the server action `app/actions/enquiry.ts`, which calls `createEnquiry()` in `lib/enquiries.ts`.
- zod schema in `lib/validation.ts` is shared: the client validates for instant inline errors, the server validates again. Phone: 10-digit Indian mobile (normalised). Hidden honeypot field `website`. Per-IP rate limit in memory (`lib/rate-limit.ts`, a speed bump only on serverless).
- Saves to the Enquiry collection (status `new`). `sendOwnerNotification()` in `lib/notify.ts` is the hook for email later; it logs without personal data.
- Inputs are 16px, with correct `type`, `inputMode` and `autoComplete`.

## SEO

- `metadataBase` from `NEXT_PUBLIC_SITE_URL`; title template `%s | Mundke Academy`; each page uses `pageMetadata()` from `lib/seo.ts` (unique title, description, canonical, Open Graph, Twitter).
- Meta descriptions are 120 to 160 characters. The home page uses an absolute title (`Coaching Institute in Surat, Gujarat | Mundke Academy`) because a layout's title template does not apply to its own page.
- Share images: `app/opengraph-image.tsx` (and `twitter-image.tsx`) via the shared card in `lib/og.tsx`, 1200x630. `pageMetadata()` always sets the image because a page's `openGraph` replaces the inherited one; course pages pass `image` pointing at `app/courses/[slug]/opengraph-image.tsx`.
- Course metadata depends on the database, so Next streams it at request time; browsers and Googlebot read it from the DOM, and HTML-only crawlers (`facebookexternalhit`, `Twitterbot` and so on) get it in `<head>`.
- JSON-LD: EducationalOrganization (Surat, Gujarat, IN, no street address) and WebSite on home, Course on course pages, FAQPage on /faq, BreadcrumbList via `<Breadcrumbs>`.
- `app/manifest.ts`, `app/icon.svg` and `app/apple-icon.tsx` provide the manifest and icons.
- `ALLOW_INDEXING` (default off) controls robots.txt and the robots meta tag; it is read at build time. Off: robots disallows `/` and every page is `noindex`. `true`: robots allows the site except `/login` and `/api/`, and pages are indexable (except `/login`). robots.txt always points to the sitemap.
- Sitemap lists only pages that exist and have content.
- Accessibility: one h1 per page, skip link, keyboard-accessible menus, aria-labels on icon buttons (an accessible name starts with the visible text), 4.5:1 text contrast, 44px tap targets (standalone links get `inline-flex min-h-11 items-center`), `lang="en-IN"`.

## Roadmap

1. Public website (this).
2. Auth with roles (admin, teacher, student, parent), students and batches.
3. Attendance and fee management with receipts.
4. Tests, results upload, report cards, parent view.
5. Notes, assignments, announcements, notifications.
6. Online MCQ tests with analytics.
