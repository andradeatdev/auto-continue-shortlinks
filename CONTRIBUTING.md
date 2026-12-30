# Contributing

**English** · [Português (BR)](CONTRIBUTING.pt-BR.md)

Thanks for helping maintain this userscript. This guide covers the local build, documentation updates, and pull request workflow.

## Project layout

- `src/script.user.js` — source of truth for the userscript (without `@match` lines).
- `dist/script.user.js` — built userscript with generated `@match` lines (gitignored).
- `scripts/build.mjs` — generates `dist/script.user.js` from `src/script.user.js`.
- `scripts/update-hosts-docs.mjs` — updates the `## Hosts` tables in `docs/HOSTS.md` and `docs/HOSTS.pt-BR.md`.
- `docs/` — user-facing documentation in English and Portuguese (`*.pt-BR.md`).

> [!IMPORTANT]
> Edit `src/script.user.js`, never `dist/script.user.js` directly. Run the build (or let the pre-commit hook run it) to regenerate `dist/script.user.js`.

## Setup

Install dependencies (this also runs `lefthook install` via `prepare` to set up git hooks):

```bash
bun install
```

You can also use `npm install`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Watches `src/script.user.js`, rebuilds `dist/script.user.js`, and serves `dist/` on port `8080`. |
| `npm run build` | Generates `dist/script.user.js`. |
| `npm run build:watch` | Rebuilds `dist/script.user.js` whenever `src/script.user.js` changes. |
| `npm run build:check` | Fails if `dist/script.user.js` is missing or out of date. |
| `npm run docs:hosts` | Rewrites the `## Hosts` tables in `docs/HOSTS.md` and `docs/HOSTS.pt-BR.md`. |
| `npm run docs:hosts:check` | Fails if `docs/HOSTS*.md` are out of date. |
| `npx eslint src/script.user.js` | Runs ESLint on the source script. |

## Adding or updating hosts

`scripts/build.mjs` reads every `domains.add(...)` call in `src/script.user.js` to build the `@match` header in `dist/script.user.js`:

- By default, entries go under the `Shortlinks` section with path `/*`.
- Add `group: "hosts"` to place an entry under the `Hosts` section.
- Add `match: "/path*"` to customize the URL path pattern.

`match` is stripped from the generated `dist/script.user.js`, while `group` is kept for runtime use.

After adding or removing hosts, update the host documentation in a separate commit:

```bash
npm run docs:hosts
```

If the total host count changes, update the badge in both `README.md` and `README.pt-BR.md` in that same docs commit.

## Git hooks

[Lefthook](https://github.com/evilmartians/lefthook) runs automatically via `lefthook.yml`:

- **pre-commit:** runs ESLint on staged JS/MJS/CJS files and rebuilds `dist/script.user.js` when `src/script.user.js` or `scripts/build.mjs` is staged.
- **pre-push:** runs `node scripts/update-hosts-docs.mjs --check` to ensure `docs/HOSTS.md` and `docs/HOSTS.pt-BR.md` match `src/script.user.js`.

To run the docs check manually:

```bash
npm run docs:hosts:check
```

## Documentation style

- Keep docs short, clear, and user-facing.
- Mirror every documentation change in its `*.pt-BR.md` counterpart.
- Use relative links (`docs/HOSTS.md`, `../README.md`) so links work in forks and local previews.

## Commit messages

Use [Conventional Commits](https://www.conventionalcommits.org/) with a scope, describing user-visible behavior:

```text
feat(domains): support example.com
fix(example.com): handle continue button
docs(hosts): add example.com
```

Keep host documentation updates (`docs(hosts)`) in a separate commit from `src/script.user.js` changes.

## Reporting issues and requesting sites

- **Broken site:** open the [Site stopped working](https://github.com/andradeatdev/auto-continue-shortlinks/issues/new?template=site-broken.yml) form (or use **Report URL issue** in the script menu).
- **New site:** comment on the [Site requests thread](https://github.com/andradeatdev/auto-continue-shortlinks/discussions/10) with at least 3 links and the steps.
