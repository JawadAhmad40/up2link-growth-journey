# Up2link Growth Journey

Marketing site for Up2Linked, built with TanStack Start (React 19, TypeScript, Tailwind CSS 4).
Up2Linked is a GTM partner that brings agencies and B2B companies qualified client conversations.

## The site

The site is one page. Its wording comes from the owner's brief and mockup of 30 December 2026, so
change it only with the owner's approval.

**Before publishing**, set `bookingUrl` in `src/config/site.ts`. Until then every "Book a Planning
Call" button only scrolls to the closing section.

| File                   | What it holds                                 |
| ---------------------- | --------------------------------------------- |
| `src/config/site.ts`   | Booking link, menu links and FAQs             |
| `src/routes/index.tsx` | Section order, page title and search metadata |
| `src/components/site/` | The sections                                  |
| `src/styles.css`       | Colors, type sizes and motion                 |
| `vite.config.ts`       | Redirects from the previous site's pages      |

## Development

You need [Bun](https://bun.sh).

```sh
bun install
bun run dev
```

The dev server runs at http://localhost:8080.

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `bun run dev`   | Start the dev server             |
| `bun run test`  | Run the tests (Vitest)           |
| `bun run lint`  | Lint with ESLint                 |
| `bun run build` | Production build into `.output/` |

## Deployment

`bun run build` produces a Cloudflare Workers bundle in `.output/` using Nitro's
`cloudflare-module` preset, and Nitro prints the deploy command when the build finishes.
The Worker name is pinned in `wrangler.jsonc`. To target another host, set `NITRO_PRESET`
(for example `NITRO_PRESET=node-server`) or change the preset in `vite.config.ts`.
