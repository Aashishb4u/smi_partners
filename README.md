# SMI Partners website

Marketing website for SMI Partners, built with Next.js from the client's wireframe designs (11 pages, delivered as one PDF).

Design reference: [SMI Partners wireframes (PDF)](docs/design/smi-partners-wireframes.pdf)

Tagline: **Shape. Mobilise. Implement.**

## Stack

- Next.js 16 (App Router), React 19, TypeScript
- Plain CSS (`src/app/globals.css`), no UI or animation library
- Fonts: EB Garamond (text) and Playfair Display (logo)

## Run it

The app lives in `smi-partners/`.

```bash
cd smi-partners
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production
npm run lint
```

## Deploy with PM2

PM2 must be installed on the server (`npm i -g pm2`).

```bash
cd smi-partners
npm ci
npm run build
npm run pm2     # starts the app, or reloads it if already running
pm2 save
```

The app listens on `127.0.0.1:1010` (see `smi-partners/ecosystem.config.cjs`); put Nginx in front of it. Linux needs extra permission for ports below 1024, for example `sysctl net.ipv4.ip_unprivileged_port_start=1010`.

## Configuration

Copy `smi-partners/.env.example` to `.env.local` and set the production domain:

```
NEXT_PUBLIC_SITE_URL=https://www.example.com
```

It drives the canonical URL, `sitemap.xml`, `robots.txt` and the social preview image links.

## What the site contains

One page; the header links jump to each section.

1. Hero
2. Why this matters
3. Values
4. Our approach
5. Knowledge areas
6. Knowledge areas in detail
7. Who we work with (client groups)
8. Experience: world map, project search and filters
9. Network
10. Blog
11. Contact form

### Scrolling

Sections 1 to 4 use a slide-based parallax: each one pins while the next slides up over it. The rest scroll normally and fade in. Native scrolling is kept, and reduced-motion settings are respected.

### Design fidelity

Colours (`#21242c` ink, `#a7855e` gold, `#f8f6f0` background), positions, images and vector lines come from the PDF. Sizes are written in PDF points (page 1317 x 741) and scale with the viewport. Below 1100px the layout stacks into one column.

### SEO

Title, description, canonical, Open Graph and Twitter tags, a 1200 x 630 preview image, JSON-LD, `robots.txt`, `sitemap.xml` and favicons.

## Project layout

```
smi-partners/
  src/app/          layout, page, styles, SEO routes, icons, /api/contact
  src/components/   header, sections, parallax, forms
  src/lib/site.ts   site name, title, description, URL
  public/img/       images extracted from the design
```

Experience projects are listed at the top of `src/components/Experience.tsx`.

## Before launch

- The contact form validates and logs messages on the server only. Connect it to an email or CRM provider (`src/app/api/contact/route.ts`).
- Replace the Lorem ipsum blog posts and their "read more" links.
- Set `NEXT_PUBLIC_SITE_URL`.
- Add contact details and a privacy policy.
- Test in Safari, Firefox and on real devices.
