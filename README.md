# Portfolio (Next.js)

Polished, data-driven personal site (CS student vibe) built with:

- Next.js (App Router) + TypeScript
- Tailwind CSS + shadcn/ui components
- SEO: Metadata + OG image route + sitemap + robots + JSON-LD Person schema
- Analytics: Vercel Web Analytics (production only)

## Local development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000`.

## Where to edit your content

All content lives in one file:

- `src/data/profile.ts`

Replace the TODO placeholders like `<<<YOUR NAME>>>`, `<<<YOUR EMAIL>>>`, and `https://your-domain.com`.

### Projects

Projects live in `projects` inside `src/data/profile.ts` and support:

- `title`, `oneLiner`, `description`
- `techStack` (used for filtering on `/projects`)
- `links` (`github`, `live`, `demo`, `writeup`)
- optional `screenshots` (`{ src, alt }`)

If you add screenshots, put the files in `public/` and reference them with a leading `/` (example: `/images/my-project.png`).

### Resume

- Replace `public/resume.pdf` with your actual resume.
- Visit `/resume` for the embedded viewer + “Download PDF” button.

## Deployment (Vercel)

1. Push this repo to GitHub.
2. In Vercel: **New Project** → import the repo.
3. Deploy.
4. Update `profile.website` in `src/data/profile.ts` to your real domain (important for sitemap + canonical URLs).

### Custom domain

In Vercel: Project → **Settings** → **Domains** → add your domain → follow the DNS prompts.

### Enable analytics

This project includes `@vercel/analytics` and only renders it in production.

In Vercel: Project → **Analytics** → enable **Web Analytics** (if it’s not already enabled for the project/account).

## How to fill this in

Start here:

1. Edit `src/data/profile.ts`:
   - `profile.name`, `profile.email`, `profile.location`, `profile.website`
   - replace the example `projects`, `experience`, and `education` entries
2. Replace `public/resume.pdf`
3. Optional: add screenshots under `public/` and link them in `projects[].screenshots`
