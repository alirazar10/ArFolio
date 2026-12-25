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

Environment variables are listed in `.env.example`: `NEXT_PUBLIC_GOOGLE_ANALYTICS`, `NEXT_PUBLIC_CLOUDINARY_NAME`, `RESEND_API_KEY`, `NEXT_PUBLIC_HOTJAR_ID`. Anything prefixed `NEXT_PUBLIC_` can reach the browser, so never use that prefix for a secret.

## Architecture

**Pages.** `src/app/page.tsx` composes the homepage sections (Hero, Work, Experience, About, Contact). `src/app/work/[slug]/page.tsx` renders a case study for each project that has a `slug`. Section `id`s in `page.tsx` must match `value` in `src/content/data/nav.json`; the navbar highlights whichever `main > section[id]` is mid-screen.

**Content.** All copy lives in `src/content/data/*.json`, typed and exported by `src/content/index.ts`. A project becomes a case study when it has `slug`, `image`, `image_alt` and `role`; `featured: true` shows it large at the top of Work. Without those fields it appears in the "Smaller and earlier projects" list. If it also has a `github_link`, only its name is shown there, as a link. `image_caption` appears under the case study's main image. The page, sitemap entry and share image follow automatically. Main screenshots are WebP files in `public/work/`, exactly 16:10 so the homepage panels show all of them, at least 1440x900, and plain app screens without a drawn browser window.

**Case study sections.** A section can carry an `image` or `demo: "bill-splitter"`. The splitter (`src/components/libs/billSplitter.tsx`) uses `src/utils/allocate.ts`, largest-remainder allocation in integer minor units; its shares must always sum to the bill exactly.

**Replacing an image.** Give the new file a new name. `next/image` caches by URL, so reusing a name can keep serving the old picture.

**Metadata.** `src/app/layout.tsx` sets defaults, `socialMediaMetaTags.tsx` adds JSON-LD, and the `opengraph-image.tsx` files draw share images through `src/components/libs/socialImage.tsx`. All read from `src/content`. The site’s address is `url` in `meta.json`, and the sitemap, `robots.txt` and canonical links use it on every deployment. `next.config.js` keeps dev.imali.dev out of search results.

**Contact form.** `src/app/api/contact/route.ts` validates, drops honeypot submissions (`website` field) and sends through Resend. A valid POST sends a real email, so mock it when testing.

**Analytics.** `src/components/libs/performance.tsx` loads Google Analytics and Hotjar in production builds only.

## Styling

The site is one long Afghan rug: one woven border frames the page, each section lies on its own dyed colour, and the page ends in a fringe.

- **Patterns** are plain data in `src/utils/weave.ts`. The server turns them into SVG tiles (borders, section edges, share images) and `src/utils/loom.ts` knots them on a canvas, where they weave in and brush under the pointer. Homepage panels then part to show the product, keeping the rug’s border as a frame.
- **Adding a case study:** give its slug a `ground` and a `motif` in `PATTERNS` (`weave.ts`). Without one it gets a plain medallion on madder. The weaving tools in About and the picture on the missing page are drawn there too. Motifs are drawn around a centre and should stay within about 72 by 58 knots.
- **Grounds.** `ground-*` classes in `globals.css` set `page`, `surface`, `ink`, `muted`, `line` and `action` for everything inside them. There is no separate dark theme. Keep these colours in step with `YARN` in `weave.ts`.
- **Hero.** The `h1` is real text; `wovenHeadline.tsx` reads where the browser placed each `data-word` and knots it over the top. Words marked `data-total` get the double rule bookkeepers put under a total. Text marked `data-quiet` lies straight on the carpet: motifs avoid it and the wool thins out around it. Don't put it in a box.
- **Borders** must look knotted, never flat: draw them with `toKnots` (`weave.ts`). For a rule inside a section, use `thread` or `threaded` (`globals.css`), never a plain `border-t`; only form fields keep plain outlines. `knotted` lays knots over any colour, as on the bill splitter’s bar. They must also turn their corners in one piece, as on a real carpet. `borderFrame` (`weave.ts`) draws a border as a single image for CSS `border-image`, and `round` keeps every motif whole.
- **Fringe.** The risha at the foot of the page (`src/utils/fringe.ts`) is loose thread, not pile, so it is drawn with smooth lines instead of knots.
- **Fonts.** Lalezar (`font-display`) covers Latin and Arabic script and has one weight, so don't add `font-semibold` to it. Mark Dari and Pashto text with `lang`.
- With reduced motion, everything appears already woven and nothing animates.
- Keep breakpoints in rem. Mixing units makes Tailwind sort them wrongly.

## Gotchas

- To test on a real phone, open `http://<this computer's 192.168.x.x address>:<port>`. `allowedDevOrigins` in `next.config.js` allows it; without that, the dev server refuses to send scripts and nothing animates.
- typescript-eslint doesn't support TypeScript 7 yet, so `eslint.config.mjs` redirects `typescript` to the `typescript-6` package inside ESLint only. Don't alias `typescript` itself: `next build` fails. Both packages provide a `tsc` binary, so use `npm run typecheck`, not `npx tsc`. For the same reason, `overrides` in `package.json` lets `eslint-config-next` install beside TypeScript 7.
- `tsconfig.typecheck.json` leaves `.next` out, because the route types from `next dev` and `next build` clash when read together. `next build` still checks them.
- React Compiler is on; skip manual `useMemo`/`useCallback`.
- `@/*` maps to `src/*`.
