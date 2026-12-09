# DND Construction Technicals — Website

Next.js rebuild of [dndcs.co.uk](https://dndcs.co.uk): home page and contact page.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · lucide-react · Nodemailer

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the mail settings (see below)
npm run dev                  # http://localhost:3000
```

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint
npm run format   # prettier, also sorts tailwind classes
```

## Contact form

The form on `/contact` is a Server Action (`src/app/contact/actions.ts`). It validates the
input on the server, drops bot submissions (hidden honeypot field), limits repeat
submissions per visitor, then emails the enquiry through SMTP. The visitor's address is set
as `Reply-To`, so answering the email replies straight to them.

Settings live in `.env.local` (never committed). On Vercel, add the same keys under
Project Settings → Environment Variables.

| Key                               | Purpose                                            |
| --------------------------------- | -------------------------------------------------- |
| `SMTP_HOST`, `SMTP_PORT`          | Mail server (Gmail: `smtp.gmail.com`, `587`)       |
| `SMTP_USER`, `SMTP_PASS`          | Mail account login (Gmail: use an App Password)    |
| `CONTACT_TO_EMAIL`                | Inbox that receives the enquiries                  |
| `CONTACT_FROM_EMAIL` (optional)   | Sender shown on the email, defaults to `SMTP_USER` |
| `NEXT_PUBLIC_SITE_URL` (optional) | Public site address, used for canonical URLs       |

## SEO

- Page titles and descriptions come from `siteConfig` and `createMetadata()` (`src/lib/seo.ts`),
  which also sets the canonical URL and the Open Graph / Twitter tags.
- Structured data (Organization, WebSite, ContactPage, BreadcrumbList) is built in
  `src/lib/structured-data.ts` and rendered by `src/components/JsonLd.tsx`.
- `sitemap.ts`, `robots.ts` and `manifest.ts` in `src/app` generate the matching files.
  Add new pages to the `routes` list in `sitemap.ts`.
- Only the real production deployment is indexable. Local builds and Vercel preview URLs
  send `noindex` and a blocking `robots.txt`.
- The social share image is `src/app/opengraph-image.jpg` (1200 × 630).

## Caching

- Pages are prerendered at build time and refreshed in the background once a day
  (`export const revalidate = 86400` on each page).
- Images in `public/images` are cached for 30 days; optimised copies from `next/image`
  are cached for 30 days too (`next.config.ts`).
- Fingerprinted JS, CSS and font files under `/_next/static` are cached for a year by Next.js.
- Security headers are added to every response in `next.config.ts`.

## Structure

```
public/images/           images used on the pages

src/
├── app/
│   ├── layout.tsx       html shell, fonts, header/footer, site-wide metadata
│   ├── page.tsx         home page, lists the sections in order
│   ├── contact/         contact page + server action that sends the email
│   ├── sitemap.ts       robots.ts   manifest.ts   not-found.tsx
│   ├── opengraph-image.jpg   icon.png   apple-icon.png   favicon.ico
│   └── globals.css      tailwind import, brand colours, fonts, keyframes
├── components/
│   ├── layout/          Header, NavLinks, MobileMenu, Footer, Logo
│   ├── sections/        one component per home page section
│   │   └── journey/     interactive rain-to-drain section
│   ├── contact/         contact page pieces (hero, details, form)
│   ├── ui/              small reusable pieces (Button, Container, ...)
│   ├── JsonLd.tsx       renders structured data
│   └── OrganizationSchema.tsx
├── data/                all page content (text, links, image paths)
├── types/               TypeScript types for the data
└── lib/                 helpers: enquiry validation, mailer, rate limit, seo, schema
```
