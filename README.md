# ArFolio

The portfolio of Ali Reza Rezayee, live at [imali.dev](https://www.imali.dev).

Built with Next.js 16, React 19, TypeScript and Tailwind CSS v4. The contact form sends email through [Resend](https://resend.com).

## Run it locally

You need Node.js 22.15 or later.

```bash
git clone https://github.com/alirazar10/ArFolio.git
cd ArFolio
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript |

## Change the content

All text is in `src/content/data/`:

| File | Content |
| --- | --- |
| `hero.json` | Headline and introduction |
| `projects.json` | Projects and case studies |
| `experience.json` | Jobs |
| `about.json` | Story, education, languages, resume link |
| `skills.json` | Skills by group |
| `social-links.json`, `nav.json`, `meta.json` | Links, menu, search and sharing text |

To add a case study, give a project a `slug`, `role`, `image`, `image_alt` and `sections`, and put a 1440x900 screenshot in `public/work/`. Its page, sitemap entry and share image are created at build time.

Colours and type are in `src/app/globals.css`.
