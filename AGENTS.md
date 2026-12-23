<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:storyblok-component-schema-rules -->
# Storyblok components are stores in schema

Read the relevant guides at `node_modules/@jimdrury/storyblok-component-schema/skills/storyblok-schema/` before writing any code.
<!-- END:storyblok-component-schema-rules -->

## Cursor Cloud specific instructions

### Overview

Next.js 16 personal website with Storyblok CMS. Single-package repo using pnpm (Corepack).

### Prerequisites

- **Corepack** must be enabled (`corepack enable`) before any `pnpm` command.
- **`STORYBLOK_ACCESS_TOKEN`**, **`STORYBLOK_SPACE_ID`**, and **`STORYBLOK_WEBHOOK_SECRET`** must be in `.env.local` for the dev server to start. Create `.env.local` from the env vars before running `pnpm dev`.

### Common commands

See `package.json` scripts. Key ones:

| Task       | Command                                    |
| ---------- | ------------------------------------------ |
| Dev server | `pnpm dev` (HTTPS on `localhost:3000`)     |
| Lint       | `pnpm lint` (Biome)                        |
| Tests      | `pnpm test` (Vitest)                       |
| Format     | `pnpm format`                              |
| CI         | Vercel CI (`turbo.json` tasks tagged `ci`) |

### Gotchas

- `pnpm dev` uses `--experimental-https` and generates a self-signed cert on first run into `certificates/`. Browsers will show a security warning; accept it.
- The `.env.local` file is git-ignored. If the dev server fails at startup with a Zod validation error about `STORYBLOK_ACCESS_TOKEN` or `STORYBLOK_WEBHOOK_SECRET`, the file is missing or incomplete.
- `lefthook` is installed via `pnpm prepare` (postinstall hook). Git hooks run Biome on staged files and commitlint on commit messages.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
