# padmijas.org

Website for [PAD](https://padmijas.org) — Protectora de Animales Domésticos, a non-profit animal shelter in Mijas Costa, Spain.

Built with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com), and [Directus](https://directus.io) as the headless CMS. Supports Spanish (default) and English.

<img width="1600" height="900" alt="image" src="https://github.com/user-attachments/assets/8451dee7-1342-478d-8a92-41b8cb519b99" />


---

## Local development

Requires Node 24 (see `.nvmrc`) and [pnpm](https://pnpm.io).

```bash
# Install dependencies
pnpm install

# Copy the example env file and fill in the values
cp .env.example .env

# Start the dev server at http://localhost:4321
pnpm dev
```

---

## Environment variables

Create a `.env` file at the root of the project with the following variables:

```env
# Directus CMS
DIRECTUS_URL=https://admin.padmijas.org
DIRECTUS_TOKEN=your-static-token

# Contact form (Brevo)
BREVO_API_URL=https://api.brevo.com/v3/smtp/email
BREVO_API_KEY=your-brevo-api-key
RECIPIENT_EMAIL=shelter@example.com
BCC_EMAIL=yourpersonal@example.com

# Google reCAPTCHA v3
RECAPTCHA_SITE_KEY=your-site-key
RECAPTCHA_SECRET_KEY=your-secret-key
```

| Variable | Description |
|---|---|
| `DIRECTUS_URL` | URL of the Directus instance |
| `DIRECTUS_TOKEN` | Static access token for the Directus API |
| `BREVO_API_URL` | Brevo transactional email API endpoint |
| `BREVO_API_KEY` | Brevo API key |
| `RECIPIENT_EMAIL` | Email address that receives contact form submissions |
| `BCC_EMAIL` | Email address added as BCC on every contact form submission |
| `RECAPTCHA_SITE_KEY` | Google reCAPTCHA v3 public site key (used in the browser) |
| `RECAPTCHA_SECRET_KEY` | Google reCAPTCHA v3 secret key (used server-side) |

---

## Build and deployment

Pages are rendered on request, so changes in Directus appear without a new release. Dogs are always up to date. The rest of the content is kept in memory for one minute (`helpers/cache.ts`), and the last good copy is used if Directus fails. Only the 500 page and `/og.png` are made at build time.

```bash
# Type-check and build
pnpm build

# Run the unit tests
pnpm test

# Preview the production build locally
pnpm preview
```

The build produces a `dist/` directory. The Node.js adapter serves the server-rendered pages. To run in production:

```bash
node --env-file=.env ./dist/server/entry.mjs
```

Set `HOST` and `PORT` to control where the server listens:

```env
HOST=0.0.0.0
PORT=3000
```

### Docker

Production is deployed with Coolify using this `Dockerfile`. Coolify builds the image on its own server.

`DIRECTUS_URL` and `DIRECTUS_TOKEN` are needed at build time for the menu of the 500 page. All the variables are read at runtime through `astro:env/server`, so none of the secrets are stored in the image.

The image has a health check on `/health`, which fails if a required variable is missing. Coolify keeps the previous release running when a new one does not become healthy.

To build it locally:

```bash
set -a; source .env; set +a
docker build -t padmijas $(sed -nE 's/^ARG ([A-Z_]+)$/--build-arg \1/p' Dockerfile) .
docker run --env-file .env -p 4321:4321 padmijas
```

The container listens on port 4321 unless `PORT` is set. Coolify sets `PORT` to the first exposed port.

### Continuous integration

GitHub Actions runs a type-check, the unit tests and a build on every pull request and on pushes to `main`. It only validates the code and does not deploy. The build needs two repository secrets: `DIRECTUS_URL` and `DIRECTUS_TOKEN`.

---

## Directus CMS

All content is managed through the Directus admin panel at `DIRECTUS_URL/admin`.

The following collections are used by the website:

| Collection | Purpose |
|---|---|
| `animals` | Dog profiles (name, breed, gender, birth date, status, photos) |
| `animals_translations` | Translated descriptions for each dog (ES / EN) |
| `pages` | Flexible content pages for the volunteer section |
| `events` | Adoption fairs and activities |
| `testimonials` | Volunteer testimonials shown on the home page |
| `faq` | Frequently asked questions |
| `global` | Site-wide settings, including the announcement banner |

### Dog status values

| Status | Meaning |
|---|---|
| `published` | Available for adoption — shown on the listing page |
| `reserved` | A family is being evaluated — shown with a badge |
| `adopted` | Already adopted — can be shown in the full listing |
| `draft` | Hidden from the website |

### Image transformation keys

Directus image transformation presets used by the frontend:

| Key | Usage |
|---|---|
| `profile` | Dog profile picture (square thumbnail) |
| `hero` | Dog cover image (wide banner) |

These presets must be configured in Directus under **Settings → Presets & Defaults → Image transformations**.

---

## Internationalization

The site has two locales. Spanish (`es`) is the default.

- Spanish URLs: `/es/nuestros-perros`, `/es/contacto`, etc.
- English URLs: `/en/our-dogs`, `/en/contact`, etc.

Static UI strings are defined in `src/consts.ts` and `src/i18n.ts` as `Multilingual` objects (`{ es: "...", en: "..." }`). Dynamic content (dog descriptions, page content, events) is translated inside Directus using the `translations` relation on each collection.

---

## Search engines and AI assistants

| What | Where |
|---|---|
| Titles and descriptions | Each page passes them to `layouts/Layout.astro`. Those of the dogs come from `helpers/dog-seo.ts` |
| Translations of each page (`hreflang`, language selector, breadcrumbs) | `helpers/routes.ts`. **Add new pages there.** Pages from Directus use the slugs of their translations |
| Structured data (schema.org): shelter, breadcrumbs, FAQ, dog list | `helpers/structured-data.ts` |
| `/sitemap.xml` and `/llms.txt` | Made on request, so new dogs are in them without a new release |
| `/robots.txt` | `public/robots.txt` |
| Share images | `/og/{lang}/{slug}.jpg` for each dog and `/og.png` for the rest. Both use `helpers/share-card.ts` |

Breed and health are left out of share images, titles and descriptions on purpose: a dog should not be chosen or ruled out because of them.

Write a description of 70 to 155 characters for each page in Directus. It is the text that search engines show.

---

## Opening hours

They are in the `opening_hours` field of the `global` collection of Directus. It is a JSON field with the **Repeater** interface and one row for each period:

| Field | Interface | Values |
|---|---|---|
| `season` | Dropdown | Empty for all the year, `winter` or `summer` |
| `from`, `to` | Dropdown | `Monday` to `Sunday`, in English |
| `opens`, `closes` | Datetime, type `time` | 24-hour format |

The summer hours are from 15 June to 15 September, see `SUMMER` in `helpers/opening-hours.ts`. The home page changes on its own, and the pages with `{{horario}}` show the hours of both seasons.

While the field is missing, empty or wrong, the site uses `DEFAULT_OPENING_HOURS` from `helpers/opening-hours.ts`.

To show the hours in a page of Directus, write `{{horario}}` in a paragraph or a list, in any language. Update the Google Business profile when they change.

---

## Photos of the home page

The originals are in `assets/images`. Run `pnpm images` after changing one to make its light versions, which are the ones that the site uses.

---

## Contact form

The contact form uses [Brevo](https://brevo.com) to send emails and [Google reCAPTCHA v3](https://www.google.com/recaptcha) to filter spam. Messages with a reCAPTCHA score below 0.5 are rejected. The logic is in `src/helpers/contact.ts`, and failures are written to the server log with the prefix `Contact form:`.

Form submissions are only accepted from the domains in `security.allowedDomains` (`astro.config.mjs`). Update that list if the domain changes, or every submission will return a 403.

**Troubleshooting: emails not being sent**

If the contact form stops working, check these common causes:

1. **Brevo IP whitelist** — Brevo requires the server's outbound IP to be on the authorized list. If the server IP changes (e.g. after a redeploy), add the new IP at [app.brevo.com/security/authorised\_ips](https://app.brevo.com/security/authorised_ips).
2. **API key inactive** — Check that the Brevo API key is active in the Brevo dashboard.
3. **Missing env vars** — Confirm `BREVO_API_KEY`, `RECIPIENT_EMAIL`, and `RECAPTCHA_SECRET_KEY` are set in the production environment.

---

## Project structure

```
src/
├── api/            # Directus SDK queries, typed with Schema interface
├── assets/         # Static assets (images, fonts, global CSS)
├── components/
│   ├── forms/      # Button, contact form
│   ├── i18n/       # Language selector
│   ├── layout/     # Header, footer, warning banner
│   ├── navigation/ # Navbar, breadcrumbs
│   └── ui/         # Cards, testimonials, pet meta, social share
├── layouts/        # Base layout (SEO, header, footer)
├── pages/
│   ├── es/         # Spanish pages
│   └── en/         # English pages
├── config.ts       # Site metadata, menus, footer links, social links
├── consts.ts       # Translatable UI strings
├── i18n.ts         # Translation helpers and locale routing
└── locales.ts      # Locale definitions (es, en)
```
