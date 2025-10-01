# Repository Guidelines — **readoft.blog**

> Combined from your default rules and adapted to our **TypeScript monorepo** (Next.js + GraphQL Yoga + Prisma + PostgreSQL). Same spirit, TS tooling.

---

## Project Structure & Module Organization

Keep implementation code in `src/`, grouped by feature (e.g., `core`, `adapters`). Mirror that layout under `tests/` so every module has a matching test folder. Place shared schemas/prompts in `resources/`, and living design notes in `docs/`. Scripts that automate setup/maintenance belong in `scripts/`; keep each script executable and documented inline.

**Monorepo layout (pnpm workspaces)**

```
/apps/
  web/              # Next.js + Relay
    src/
      core/
      adapters/
    tests/
      core/
      adapters/
  api/              # GraphQL Yoga + Prisma
    src/
      core/
      adapters/
    tests/
      core/
      adapters/
/packages/
  ui/               # Shared UI
    src/
    tests/
  config/           # eslint, tsconfig, relay config, scripts
/resources/         # shared data schemas, prompts, seeds
/docs/              # living design notes (link SPEC & Agent docs)
/scripts/           # devops, db, codegen; make files executable
```

---

## Build, Test, and Development Commands

> (Adapted from your Python flow to Node/TS.)

### One-time

* `pnpm i -w` — install workspace dependencies.
* `docker compose up -d` — start local **PostgreSQL**, **Memcached**, **MinIO**, **MailHog** (see `compose.yaml`).
* `pnpm -w prisma migrate dev` — create/upgrade the local DB schema.

### Develop

* `pnpm --filter @app/web dev` — run the Next.js app locally.
* `pnpm --filter @app/api dev` — run the GraphQL API locally.

### Test & Quality

* `pnpm -w test` — run unit/integration tests (Vitest/Jest, per package).
* `pnpm -w test:coverage` — enforce **≥85% branch coverage**.
* `pnpm -w lint` — ESLint for style/errors.
* `pnpm -w format` — Prettier format check/fix.

> Add any new scripts to `scripts/README.md` with usage examples.

---

## Coding Style & Naming Conventions

* **Language**: TypeScript **strict** everywhere; no `any` in app code.
* **Indentation**: **2 spaces** (TS standard). *(If you must enforce 4 spaces, set `prettier.tabWidth=4` across the repo.)*
* **Filenames**: `kebab-case.ts` (TS adaptation of your lowercase rule).
* **Classes**: `PascalCase`; **functions/vars**: `camelCase`.
* **Modules**: keep functions **< 50 lines**; refactor when logic grows.
* **Imports**: sorted and grouped by ESLint `import/order`.
* **Formatting**: run `pnpm -w format` before committing.

---

## Testing Guidelines

* Tests live in `tests/` mirroring `src/` (same feature folders).
* Filenames: `*.test.ts(x)`; use descriptive names like `user-upgrade.service.test.ts` and test cases like `should_reject_underage_signup`.
* **Coverage**: target **≥85% branch coverage** across packages; add regression tests for bugs.
* **Mocking**: mock external services (S3/MinIO, Mail/SMS, Memcached, OAuth) and DB calls where appropriate.
* **Local runs**: you may iterate with `pnpm test -w -k <pattern>`, but commit only when **full suite passes**.

---

## Commit & Pull Request Guidelines

* **Conventional Commits** (examples):

  * `feat(api): add author upgrade approval mutation`
  * `fix(web): correct image upload size validation`
  * `chore(config): tighten eslint rules`
* Each PR must describe: **problem**, **approach**, **validation** (tests run, screenshots for UI), and **risk/rollout**. Link issues with `Fixes #id`.
* Request review **after CI is green**. Keep PRs focused; break large work into reviewable chunks.

---

## Tooling & Config (defaults)

**Root `package.json` scripts** (excerpt):

```json
{
  "scripts": {
    "dev:web": "pnpm --filter @app/web dev",
    "dev:api": "pnpm --filter @app/api dev",
    "lint": "eslint . --max-warnings=0",
    "format": "prettier --check .",
    "format:fix": "prettier --write .",
    "test": "vitest --run",
    "test:coverage": "vitest --run --coverage"
  }
}
```

**.eslintrc.cjs** (root excerpt):

```js
module.exports = {
  root: true,
  parser: "@typescript-eslint/parser",
  plugins: ["@typescript-eslint", "import"],
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:import/recommended",
    "plugin:import/typescript",
    "next/core-web-vitals"
  ],
  rules: {
    "@typescript-eslint/no-explicit-any": "error",
    "import/order": ["error", { "alphabetize": { "order": "asc" }, "newlines-between": "always" }]
  },
  ignorePatterns: ["dist", "node_modules"]
}
```

**.prettierrc** (root):

```json
{ "singleQuote": true, "semi": true, "tabWidth": 2, "printWidth": 100 }
```

**Vitest config** per package (`vitest.config.ts`):

```ts
import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    coverage: { provider: 'v8', reporter: ['text', 'lcov'], branches: 0.85 }
  }
});
```

**Husky hooks** (recommended):

* `pre-commit`: `pnpm -w lint && pnpm -w format && pnpm -w typecheck`
* `pre-push`: `pnpm -w test`

---

## CI (GitHub Actions) — minimal

`.github/workflows/ci.yml`:

```yaml
name: ci
on: [push, pull_request]
jobs:
  build-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: 'pnpm' }
      - uses: pnpm/action-setup@v3
        with: { version: 9 }
      - run: pnpm i -w
      - run: docker compose up -d
      - run: pnpm -w prisma migrate deploy
      - run: pnpm -w lint
      - run: pnpm -w format
      - run: pnpm -w test:coverage
```

---

## Scripts

* Put executable helpers in `scripts/` (e.g., `db/seed.ts`, `ops/smoke.sh`).
* Each script must include **usage docs** at the top and fail fast with non‑zero exit codes.

---

## Docs

* Keep evolving design notes in `docs/`.
* Link to **SPEC-1-Blog Platform** and **Agent.md**.
* Add runbooks: local dev, troubleshooting, release checklist.

---

## Quality Gates (must pass before merge)

* ✅ ESLint (no warnings)
* ✅ Prettier
* ✅ Tests pass with **≥85% branch coverage**
* ✅ TypeScript typecheck (no `any` in app code)
* ✅ CI green

---

## Notes on Differences from the Original Python Defaults

* We replaced `venv`, `pip`, `pytest`, and `ruff` with **pnpm**, **Vitest**, **ESLint**, and **Prettier**.
* Naming rule adapted: **kebab-case** filenames for TS instead of underscores; otherwise mirrors your intent.
* Everything else (mirrored `tests/`, resources/docs/scripts separation, small PRs, Conventional Commits) remains the same.

## UI/UX Design

### Principles

* **Mobile‑first**, responsive (breakpoints: `sm 640` · `md 768` · `lg 1024` · `xl 1280`).
* **Familiar social patterns** (profile timelines, follow, like/comment) with clean reading experience for long‑form posts.
* **Accessible** (WCAG AA): semantic HTML, focus rings, color contrast ≥ 4.5, keyboard nav, ARIA labels.
* **Fast**: image CDNs, skeletons, optimistic UI for like/follow, lazy‑load images.

### Design System (Tailwind tokens)

* **Typography**: `Inter` (UI), `Source Serif Pro` (article body).
* **Radius**: `rounded-2xl` cards/buttons; inputs `rounded-lg`.
* **Spacing**: 4‑pt scale (4/8/12/16…).
* **Shadows**: soft depth: `shadow`, hover `shadow-md`.
* **Light/Dark**: CSS variables (examples)

```css
:root {
  --color-bg: 255 255 255;
  --color-fg: 17 24 39;        /* slate-900 */
  --color-muted: 100 116 139;   /* slate-500 */
  --color-primary: 37 99 235;   /* blue-600 */
  --color-accent: 20 184 166;   /* teal-500 */
  --radius: 1rem;
}
.dark {
  --color-bg: 2 6 23;           /* slate-950 */
  --color-fg: 241 245 249;      /* slate-100 */
  --color-muted: 148 163 184;   /* slate-400 */
  --color-primary: 59 130 246;  /* blue-500 */
  --color-accent: 45 212 191;   /* teal-400 */
}
```

### Global App Shell

* **Top bar** (desktop): logo → search → actions (Write, Notifications, Avatar menu).
* **Bottom tabs** (mobile): Home, Explore, Write, Notifications, Profile.
* **Three‑column (desktop)**: Left nav · **Center feed/content** · Right "Who to follow" + Trending.

### Navigation Structure

* Public: Home/Explore, Post detail, User profile.
* Auth: Login/Signup, Forgot password/OTP.
* Private: Write (Editor), Notifications, Settings.
* Admin: Author requests, Moderation queue, Users search.

### Key Screens (Wireframes)

**Home / Explore (mobile)**

```plantuml
@startuml
salt
{
{T} readoft.blog
{^  [≡]  Search posts, authors…                            [☼] }
{+  Feed }
{#  [○ avatar]  Full Name   @username   ·  2m }
{#  [────────── 16:9 cover image thumbnail ──────────] }
{#  Title of the post }
{#  Short summary text that wraps to two lines… }
{#  [♡ 128]  [💬 12]  [↻ Share] }
{+  Who to follow }
{#  [○] alice  @alice    [Follow] }
{#  [○] bob    @bob      [Follow] }
}
@enduml
```

**Post Detail (desktop)**

```plantuml
@startuml
salt
{
{T} /@alice/my-first-post
{+  Header }
{#  [○ avatar]  Alice  @alice  ·  6 min read   [Follow] }
{#  [────────────── 1200×630 cover image ──────────────] }
{+  Article }
{#  H1: My First Post Title }
{#  Rich text body: paragraphs, headings, lists, code, inline images }
{+  Interactions }
{#  [♡ Like]  [💬 Comment]  [↻ Share]   256 likes · 34 comments }
{+  Comments }
{#  [○] @user1  Nice article!  [Like] }
{#  [○] [Your comment…____________________]  [Send] }
}
@enduml
```

**Profile (author)**

```plantuml
@startuml
salt
{
{T} /@alice
{#  [cover wide] }
{#  [○ avatar]  Alice  @alice     [Follow]   [⋯] }
{#  Bio • links • follower count }
{+  Tabs }
{#  [ Posts ]  [ About ] }
{+  Timeline }
{#  PostCard • Title • summary • cover • counts }
}
@enduml
```

**Editor (Write)**

```plantuml
@startuml
salt
{
{T} Write a post
{#  [Title _________________________________] }
{#  [Add cover image]  (1200×630 recommended, ≤10 MB) }
{+  Toolbar }
{#  [B] [I] [H1] [H2] [List] [Quote] [Code] [Link] [Image] }
{+  Body }
{#  Rich text canvas with inline images }
{+  Actions }
{#  [Save Draft]   [Publish ▾]   [Preview] }
}
@enduml
```

**Admin — Author Requests**

```plantuml
@startuml
salt
{
{T} Admin / Author Requests
{+  Filters: [pending|approved|rejected]  [Search…] }
{#  | User      | Reason           | Submitted      | Action            |
   | @alice    | Wants to publish | 2025‑10‑01     | [Approve] [Deny] |
   | @bob      | Portfolio blog   | 2025‑10‑01     | [Approve] [Deny] |
}
@enduml
```

### Components (shadcn/ui + lucide-react)

* **Buttons**: primary, outline, ghost; loading states.
* **Inputs**: text, username, OTP, file upload with drag‑drop.
* **PostCard**: avatar, name/handle, time, title, summary, tags, cover thumb, like/comment actions.
* **UserBadge**: avatar + handle + follow button.
* **Navbar**: search input (`lucide:search`), write (`lucide:pencil`), notifications (`lucide:bell`), profile menu.
* **Toast/Alert**: success/error notices.
* **Pagination**: cursor‑based loaders with skeletons.

### State & Interactions

* **Optimistic**: like, follow/unfollow update immediately; rollback on error.
* **Skeletons**: PostCard and PostDetail placeholders on first load.
* **Empty states**: no posts (suggest "Who to follow"), no notifications, search no‑results.

### Accessibility

* Form labels and descriptions for inputs (username, DOB, OTP).
* Skip‑to‑content link; focus traps in modals.
* Visible focus rings (`focus:outline-none focus:ring-2 focus:ring-[--color-primary]`).

### Copy & i18n

* English first; prepare keys for Bangla localization later (date/time, CTAs, errors).

### Example Tailwind snippets

```tsx
// PostCard wrapper
<div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow p-4 hover:shadow-md transition">
  {/* content */}
</div>
```

---

**Next steps**

* Confirm brand vibe (minimal/clean vs. playful), and we’ll lock the token palette.
* I can scaffold React components for **Navbar, PostCard, Editor shell** next.
