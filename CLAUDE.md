# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

ArFolio is the portfolio site of Ali Reza Rezayee (imali.dev): Next.js 16 (App Router), React 19, TypeScript 7, Tailwind CSS v4. No database. Content is typed JSON, the contact form sends email through Resend, and the portrait is served by Cloudinary.

## Commands

```bash
npm run dev        # Dev server at http://localhost:3000
npm run build      # Production build
npm start          # Serve the production build
npm run lint       # ESLint (flat config)
npm run typecheck  # TypeScript 7
```

There is no test suite.

Environment variables are listed in `.env.example`: `NEXT_PUBLIC_BASE_URL`, `NEXT_PUBLIC_GOOGLE_ANALYTICS`, `NEXT_PUBLIC_CLOUDINARY_NAME`, `RESEND_API_KEY`, `NEXT_PUBLIC_HOTJAR_ID`. Anything prefixed `NEXT_PUBLIC_` can reach the browser, so never use that prefix for a secret.

## Architecture

**Pages.** `src/app/page.tsx` composes the homepage sections (Hero, Work, Experience, About, Contact). `src/app/work/[slug]/page.tsx` renders a case study for each project that has a `slug`. Section `id`s in `page.tsx` must match `value` in `src/content/data/nav.json`; the navbar highlights whichever `main > section[id]` is mid-screen.

**Content.** All copy lives in `src/content/data/*.json`, typed and exported by `src/content/index.ts`. A project becomes a case study when it has `slug`, `image`, `image_alt` and `role`; `featured: true` shows it large at the top of Work. Without those fields it appears in the "Smaller and earlier projects" list. If it also has a `github_link`, only its name is shown there, as a link. `image_caption` appears under the case study's main image. The page, sitemap entry and share image follow automatically. Screenshots are 1440x900 WebP files in `public/work/`.

**Case study sections.** A section can carry an `image` or `demo: "bill-splitter"`. The splitter (`src/components/libs/billSplitter.tsx`) uses `src/utils/allocate.ts`, largest-remainder allocation in integer minor units; its shares must always sum to the bill exactly.

**Replacing an image.** Give the new file a new name. `next/image` caches by URL, so reusing a name can keep serving the old picture.

**Metadata.** `src/app/layout.tsx` sets defaults, `socialMediaMetaTags.tsx` adds JSON-LD, and the `opengraph-image.tsx` files draw share images through `src/components/libs/socialImage.tsx`. All read from `src/content`.

**Contact form.** `src/app/api/contact/route.ts` validates, drops honeypot submissions (`website` field) and sends through Resend. A valid POST sends a real email, so mock it when testing.

**Analytics.** `src/components/libs/performance.tsx` loads Google Analytics and Hotjar in production builds only.

## Styling

- Tokens are in `src/app/globals.css`. `page`, `surface`, `ink`, `muted`, `line`, `action` switch with the system theme through `light-dark()`. `field`, `on-field` and `pyrite` are for the solid blue areas and don't change; put `on-field` on their container so focus rings stay visible.
- Readex Pro (`font-display`) covers Latin and Arabic script. Mark Dari and Pashto text with `lang` so letter-spacing is reset; it breaks joined letters.
- Keep breakpoints in rem. Mixing units makes Tailwind sort them wrongly.

## Gotchas

- typescript-eslint doesn't support TypeScript 7 yet, so `eslint.config.mjs` redirects `typescript` to the `typescript-6` package inside ESLint only. Don't alias `typescript` itself: `next build` fails. Both packages provide a `tsc` binary, so use `npm run typecheck`, not `npx tsc`.
- React Compiler is on; skip manual `useMemo`/`useCallback`.
- `@/*` maps to `src/*`.
