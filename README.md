# Jim Drury Personal Website

Source for [jimdrury.co.uk](https://www.jimdrury.co.uk), built with Next.js and Storyblok.

This repository is intentionally public so people can learn from the implementation and get inspired by patterns, structure, and content modeling decisions.

## Purpose

- Personal site and writing platform for Jim Drury.
- Not an open source project and not seeking external contributions.
- Pull requests are not expected.

## Tech Stack

- Next.js 16 + React 19
- TypeScript
- Tailwind CSS 4
- Storyblok CMS
- Vitest + Testing Library
- Biome

## Local Development

### Prerequisites

- Node.js (current LTS recommended)
- Corepack enabled (`corepack enable`)
- pnpm (managed via `packageManager` in `package.json`)

### Setup

```bash
cp .env.example .env.local
pnpm install
pnpm dev
```

App runs at `https://localhost:3000` (HTTPS is enabled in dev).

This site is the default application in the `jimdrury.co.uk` Vercel Microfrontends group. `/docs/storyblok-component-schema` is served by the `storyblok-component-schema-docs` project.

To exercise that split locally, start this app, start the docs app on port `3001`, then run `pnpm proxy` and open `http://localhost:3024`.

## Environment Variables

Copy `.env.example` to `.env.local` and set:

- `STORYBLOK_ACCESS_TOKEN`
- `STORYBLOK_API_TOKEN`
- `STORYBLOK_SPACE_ID`
- `STORYBLOK_WEBHOOK_SECRET` — raw shared secret for the Storyblok webhook URL query param (`/api/storyblok/webhook?secret=…`), not a hash

## Available Scripts

- `pnpm dev` - start local dev server
- `pnpm proxy` - start the local microfrontends proxy
- `pnpm build` - create production build
- `pnpm start` - run production server
- `pnpm lint` - run Biome checks
- `pnpm format` - apply Biome formatting
- `pnpm test` - run test suite once
- `pnpm test:watch` - run tests in watch mode
- `pnpm test:coverage` - run tests with coverage
- `pnpm schema:plan` - preview Storyblok schema changes
- `pnpm schema:apply` - apply Storyblok schema changes
- `pnpm schema:sync` - apply Storyblok schema changes on a production CI run

## Continuous Integration

Lint, tests, and Storyblok schema checks run on Vercel CI. Schema plans run on every push. Schema apply runs only on `main`.

## License and Reuse

This repository uses a custom source-available license in `LICENSE`.

You are welcome to read the code and take inspiration, but you may not copy, republish, or reuse substantial portions of this project (including source, design, or content) without explicit written permission.
