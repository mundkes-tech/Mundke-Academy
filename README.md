# Mundke Academy website

Public website for Mundke Academy, a coaching institute in Surat, Gujarat (classes 8 to 12 for GSEB and CBSE, JEE, NEET and GUJCET). Visitors can browse courses, read how admission works and send an enquiry or book a free demo class. Enquiries are saved to MongoDB. Project rules and the design system are in [CLAUDE.md](CLAUDE.md).

## Stack

- Next.js 16 (App Router, TypeScript) with Cache Components and partial prerendering
- Tailwind CSS v4 (configured in `app/globals.css`)
- MongoDB Atlas with Mongoose, zod for validation, lucide-react for icons

## Local setup

Requirements: Node.js 20 or newer and a MongoDB Atlas cluster (the free tier is enough).

```bash
npm install
cp .env.example .env.local   # then fill in MONGODB_URI (and optionally the other values)
npm run seed                 # demo courses and FAQs
npm run dev                  # http://localhost:3000
```

Before showing the site, fill in the contact details in `lib/institute.ts` (`phone`, `email`, `whatsapp`, and optionally `social`, `hours`, `announcement` and `stats`). Empty values are hidden. Set `demoNotice` to `""` to remove the demo line in the footer.

## Environment variables

| Name | Needed | What it does |
| --- | --- | --- |
| `MONGODB_URI` | At runtime and for the seed | MongoDB Atlas connection string |
| `NEXT_PUBLIC_SITE_URL` | In production | Public URL, used for canonical URLs, Open Graph, the sitemap and robots.txt. Defaults to `http://localhost:3000` |
| `ALLOW_INDEXING` | Optional | `true` lets search engines index the site. Anything else (or unset) keeps every page `noindex` and robots.txt disallowing everything. Read at build time, so rebuild after changing it |

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and server |
| `npm run lint` / `npm run typecheck` | ESLint and TypeScript checks |
| `npm run seed` | Upserts demo courses and FAQs, removes courses and FAQs that are no longer in the seed |
| `npm run seed:reset` | Deletes all courses, faculty, toppers, testimonials and FAQs, then seeds. Enquiries are never touched |

## Project structure

```
app/          routes, the enquiry server action, robots, sitemap, manifest, icons and share images
components/   layout/, ui/, home/, courses/, forms/
lib/          institute config, page copy, data access, SEO helpers, validation
models/       Mongoose models (Course, Faculty, Topper, Testimonial, Faq, Enquiry)
scripts/      seed data and the seed script
proxy.ts      real 404s for empty optional sections and unknown course slugs
```

## How it renders without a database at build time

Pages are prerendered as a static shell (header, headings, copy from `lib/institute.ts`). Everything read from MongoDB streams in at request time inside `<Suspense>`, because every data function in `lib/data.ts` awaits `connection()` first. `next build` therefore never connects to MongoDB. At runtime, results are cached for a few minutes. If the database cannot be reached, each section shows a short fallback and the rest of the page still works.

`proxy.ts` returns a real 404 for unknown course slugs, and for `/faculty`, `/results` and `/gallery` while they have no content.

## Enquiries

Forms save to the `enquiries` collection with status `new` (later the CRM leads list). `lib/notify.ts` has `sendOwnerNotification()`, which only logs (without personal details) for now and is the place to add email.

## Deploy (Vercel or any Node host)

1. Create the project and set `MONGODB_URI` and `NEXT_PUBLIC_SITE_URL` (for example `https://www.example.in`, no trailing slash). Set `ALLOW_INDEXING=true` only when the site is real and the details in `lib/institute.ts` are confirmed.
2. In Atlas, allow connections from the host under Network Access. Vercel has no fixed outgoing IPs on most plans, so this usually means allowing `0.0.0.0/0` with a strong database password.
3. Build with `npm run build` and start with `npm start` (Vercel does this automatically).
4. Run `npm run seed` once from your machine against the production database.

Note: the enquiry rate limit is in memory, so on serverless hosts it is per instance. Move it to a shared store for production.
