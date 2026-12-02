# Shumaker Roofing — Technical/Codebase Audit (2026-11-23)

**Status:** Full fresh redo. The 2026-11-21 re-audit cycle (t_b28edb0a → fixed t_5d58d01c →
reviewer-PASSED t_d951637e) was permanently lost — its only copy sat in a profile
`cache/scratch/` path the 24h-idle pruner deleted before a rescue task could copy it out.
Confirmed unrecoverable (t_43aaf568). **All findings below are freshly derived; no numbers
were copied from the lost report.**

**Scope:** same 9 areas as the lost cycle — dependencies/CVEs (npm audit), build, lint,
performance (Lighthouse), accessibility (pa11y: axe + htmlcs), sitemap.xml, robots.txt,
security headers, server-shutdown hygiene — plus secrets-in-history, tsconfig strictness,
API-route review, and tests/CI presence.

## Executive summary — severity counts

| Severity | Findings | Notes |
|---|---|---|
| **Critical** | **6** | All CVEs, all in `next`/`sharp`; single fix (`next@16.4.6`) clears all 6 |
| **Moderate** | **10** | 7 non-CVE (incl. §9 "no CI/no tests", previously omitted from this tally — see §9) + 3 CVE-remediation groups (31 packages across Groups A/B/C; 32 incl. separately-flagged `undici` — see §1 reconciliation) |
| **Minor** | **6** | 4 non-CVE + 2 low-severity CVE packages |

All severities are tagged with a file:line citation or a raw tool-output citation under
`raw-2026-11-23/`. Where I deviated from npm's own per-package severity label (elevating
3 "high" advisories to Critical), the reasoning is stated explicitly — don't take it on
faith, it's re-checkable against the cited GHSA ranges and this repo's dependency tree.

## 0. Fresh clone vs. local checkout — drift check

- Fresh clone (scratch, disposable): `HEAD=9eb9920` (`origin/main`, `git log -1`:
  "Fix/mobile menu tap targets (#228)", 2026-11-17).
- Local checkout (`/home/kldl/Documents/shumaker-roofing`): `HEAD=c701f0d` on branch
  `fix/critical-audit-items`, **5 commits ahead of `origin/main` and not pushed**:
  `d69207a` (bump next 16.2.10→16.4.6 to clear the exact RCE this audit re-found),
  `16f9d6b` (fix logo 404 in Organization JSON-LD), `778b419`/`54c8e0c` (chat-widget perf
  change, reverted), `de049ed` (CI + fix for the exact `react-hooks/set-state-in-effect`
  lint error this audit re-found), `c701f0d` (SSR/hydration fix for the same file).
- **Implication:** the fixes for 2 of this audit's findings (the critical next.js CVEs,
  and the lint error in `lazy-mount.tsx`) already exist as uncommitted/unpushed local
  work — they just haven't reached `origin/main`, which is what this audit evaluated
  (per the skill's rule: always audit the fresh clone, not a possibly-drifted local
  checkout). This is a deployment-hygiene gap, not a new defect: get `fix/critical-audit-items`
  reviewed and merged rather than re-deriving the same fixes from scratch.
- Local checkout also carries uncommitted changes to `.claude/plugins/seo-agents/**` and
  `memory/seo/**` (unrelated SEO-agent work) — left untouched, not in this audit's scope.

## 1. Dependencies / CVEs — `npm audit`

Raw: `raw-2026-11-23/npm-audit.json` (pristine baseline, `npm ci` from committed
`package-lock.json`), `raw-2026-11-23/npm-audit-after-next-upgrade-verification.json`
(post-fix verification, reverted after).

npm's own per-package rollup: **36 vulnerable packages** (2 low / 21 moderate / 12 high /
1 critical). Decomposing `via` arrays into unique GHSA IDs (the prior cycle's reviewer
flagged that per-package rollups bury multiple distinct criticals inside one "high" or
even inside one package entry) gives **63 unique advisories**: 3 critical / 22 high / 29
moderate / 9 low.

### CRITICAL (6) — all in `next`/`sharp`, all production-reachable pre-auth, one fix

Installed: `next@16.3.4` (resolved from `^16.2.10` at lockfile time), `sharp@0.35.4`
(next's optional image-optimization dependency).

| GHSA | Title | Vulnerable range | npm severity |
|---|---|---|---|
| GHSA-vcvr-r3jv-pc5j | Next.js RCE in `next/og` ImageResponse | ≥16.2.0 <16.3.6 | critical |
| GHSA-2464-fhr4-w9xw | Next.js unauth RCE in Image Optimization API via SVG | ≥16.0.0 ≤16.4.0 | critical |
| GHSA-673q-mjm6-r5xr | Next.js unauth RCE in `use cache` functions returning typed arrays | ≥16.0.0 ≤16.4.0 | critical |
| GHSA-cjq9-62q9-8jv4 | Next.js SSRF in Image Optimization | ≥16.0.0 <16.3.8 | **high → elevated to Critical**: pre-auth, hits the same public image pipeline as the RCEs above |
| GHSA-p3m5-59mp-jv5r | Next.js DoS in App Router Server Actions | ≥16.0.0 ≤16.4.0 | **high → elevated to Critical**: pre-auth, App Router Server Actions are used sitewide (forms) |
| GHSA-wq5f-xc86-pv6w | `sharp`/librsvg memory corruption (CVE-2026-96889) via SVG | <0.35.5 | **high → elevated to Critical**: `sharp` is next/image's real image-processing backend — any page requesting `next/image` optimization of an attacker-reachable SVG hits this |

**Why elevated 3 "high" GHSAs to Critical:** npm/GHSA's severity label reflects the CVSS
score of the advisory in isolation; it doesn't know this app exposes the vulnerable code
path to anonymous internet traffic (public Image Optimization endpoint + public Server
Actions on `/contact`, `/book-appointment`). Pre-auth + production-reachable earns
Critical treatment here regardless of the upstream label. All other findings use npm's
own severity label without adjustment, with exposure explicitly stated case-by-case.

**Fix — verified, not estimated:** `npm install next@16.4.6` (latest stable per
`npm view next dist-tags.latest`, within the existing `^16.2.10` semver range — not a
major bump). Re-ran `npm audit --json` in the scratch clone after this single install:
**36→34 vulnerabilities, critical 1→0, high 12→11.** `next` disappears from the audit
entirely (all its ranges top out at ≤16.4.4, cleared by 16.4.6), and the install
**transitively bumped `sharp` to 0.35.5** as a side effect, clearing that CVE too — so
one dependency bump resolves all 6 Critical items. Verified in
`raw-2026-11-23/npm-audit-after-next-upgrade-verification.json`; reverted afterward to
leave the audited baseline untouched (`git checkout -- package.json package-lock.json && npm ci`).
This matches the local checkout's already-written, unpushed fix (`d69207a`) — get that
branch merged rather than re-doing the bump.

### MODERATE (3 remediation groups, 31 packages; 32 incl. `undici` below) — all build-time/CLI-only or low-practical-exploitability

- **Group A — safe non-major fix, dev/build tooling** (12 packages, corrected from an
  originally-stated 7 — a literal enumeration of all 36 `npm-audit.json` keys turned up
  2 packages this report had missed; see reconciliation below. Resolves via plain
  `npm audit fix`, no breaking changes): `typescript-eslint` toolchain (6 packages: the
  bare `typescript-eslint` meta-package — previously missed, distinct from its scoped
  deps — plus `@typescript-eslint/eslint-plugin`, `/parser`, `/type-utils`,
  `/typescript-estree`, `/utils`, all moderate, lint-only), `brace-expansion` (high, DoS
  via glob quadratic/stack-exhaustion, transitive via `minimatch`/`filelist`,
  build-tooling-only), `markdown-it` (high, quadratic-time parsing, used by Sanity
  Studio's portable-text tooling — Studio-only, behind `/studio` auth),
  `postcss-selector-parser` (moderate, CSS build tool), `source-map-js` (high,
  build-time sourcemap tool), `vite` (high, bundle of `launch-editor` CLI-arg issues,
  Sanity Studio's dev-server bundler only — not shipped to the Next.js production
  bundle), `smol-toml` (moderate, GHSA-r4xh-jqrq-34v2, quadratic-time `parse()` DoS,
  `fixAvailable: true` — transitive build-tooling dep, not shipped to the production
  bundle; previously missed entirely from this report).
- **`undici` (high, 3 distinct GHSAs: TLS-cert-validation bypass, cross-origin-redirect
  cache poisoning, DoS via content-encoding)** — flagged separately because it **is**
  production-reachable: `npm ls undici --all` traces it to
  `next-sanity → @sanity/visual-editing → @sanity/types → @sanity/client → get-it`,
  which is the real HTTP client this app uses server-side for every Sanity content
  fetch (`sanity/lib/client.ts`, `sanity/lib/live.ts`'s live-content SSE stream).
  Kept at Moderate rather than Critical because the exposure is outbound requests to
  Sanity's own trusted API, not attacker-controlled URLs — the TLS-bypass/cache-poisoning
  vectors need either a MITM position or a malicious redirect from Sanity's own API to
  be exploitable, which is a materially different risk profile than the pre-auth RCEs
  above. `fixAvailable: true` (safe upgrade, no major bump needed).
- **Group B — requires `next-sanity@11.6.13` (semver-major)** (17 packages: the
  `@sanity/cli`/`@oclif/*`/`@vercel/frameworks` CLI toolchain, `adm-zip`, `js-yaml`,
  `minimatch`, `next-sanity` and `sanity` themselves, `typeid-js`/`uuid`). These are the
  Sanity Studio/CLI build toolchain, not shipped into the deployed Next.js
  server/client bundle, but `next-sanity` major bumps can change the Studio/live-content
  API surface — needs a regression pass on `/studio` and the live-content hooks
  (`sanity/lib/live.ts`) before merging, don't treat as a drop-in.
- **Group C — requires `sanity-plugin-media@6.6.3` (semver-major)** (2 packages:
  `sanity-plugin-media` itself, `zod`). Studio-only media-picker plugin; same
  "test Studio before merging" caveat.
- **Reconciliation (literal enumeration of all 36 `npm-audit.json` top-level package
  keys):** Group A (12) + Group B (17) + Group C (2) = **31** packages. Add the
  separately-flagged `undici` (1, above) = **32** Moderate-severity CVE packages. Add
  the 2 Critical packages (`next`, `sharp`) and the 2 Minor/low-severity CVE packages
  (`dompurify`, `esbuild`, §MINOR below) = **36**, matching npm's own rollup exactly.
  Every key in `npm-audit.json` is now bucketed somewhere in this report — the
  first-pass version of this report stated Group A as "7 findings" (really closer to 10
  packages once the 5-package toolchain count is expanded) and silently dropped the bare
  `typescript-eslint` package and `smol-toml` entirely; both are now in Group A above.

### MINOR (2) — low severity, no realistic exploit path found

- `dompurify` (low, 5 GHSAs, all `IN_PLACE`/SAFE_FOR_TEMPLATES edge-case XSS bypass
  variants, transitive via Sanity's rich-text sanitizer, Studio-only).
- `esbuild` (low, GHSA-g7r4-m6w7-qqqr, arbitrary-file-read on the *dev server* on
  *Windows* only — doesn't apply to this Linux build/deploy pipeline).

## 2. Build

`npm run build` (Next.js 16.3.4, Turbopack) → **exit 0, clean**, but only after supplying
two required env vars the fresh clone does not ship:

- **MODERATE** — No `.env.example` anywhere in the repo (`find . -iname ".env*"` found
  nothing but a gitignored `.env.local`). A fresh clone fails hard:
  `Error: Missing environment variable: NEXT_PUBLIC_SANITY_DATASET` at `sanity/env.ts:4-16`.
  Both required vars are `NEXT_PUBLIC_*` (public, not secrets — confirmed by pulling the
  live site's own CDN URLs: `rg9pahe7`/`production`), so a committed `.env.example` with
  real values costs nothing and would have saved this audit a detour. Fix: commit
  `.env.example` with `NEXT_PUBLIC_SANITY_PROJECT_ID=rg9pahe7` and
  `NEXT_PUBLIC_SANITY_DATASET=production`.

With those two vars present: 62 routes generated (19 static, rest SSG via
`generateStaticParams` for blog/services/service-areas), 0 build errors, 0 build warnings.
Raw: `raw-2026-11-23/build.log`.

**Node version note:** system default Node is 18.19.1; Next.js 16 requires ≥20.9. Used
`nvm use v26.13.0` (already installed) for every build/lint/audit/server step in this
audit — don't conclude a build failure is a code bug without checking this first.

## 3. Lint

`npm run lint` (ESLint 9 + `eslint-config-next`) → **exit 1, 1 error + 5 warnings**.
Raw: `raw-2026-11-23/lint.log`.

- **MODERATE** — `components/shared/lazy-mount.tsx:33` —
  `react-hooks/set-state-in-effect`: `setVisible(true)` called synchronously inside a
  `useEffect` body (the `IntersectionObserver`-unavailable fallback branch), which can
  trigger cascading renders. Real correctness/perf lint error, not a style nit — this is
  the file whose SSR/hydration behavior the local checkout's unpushed `c701f0d` already
  rewrote; that fix is sitting unmerged (see §0).
- **MINOR** — 3× "Unused eslint-disable directive" warnings (dead suppression comments,
  harmless but should be deleted): `app/(site)/about/team-grid.tsx:21`,
  `lib/sanity.ts:301`, `lib/seo.ts:24` and `:164`.
- **MINOR** — `components/shared/footer.tsx:33` — `@next/next/no-img-element`: a plain
  `<img>` tag instead of `next/image`, flagged for slower LCP/higher bandwidth.

## 4. Accessibility — pa11y (axe + htmlcs, WCAG2AA) on 4 live-rendered routes

Raw: `raw-2026-11-23/pa11y-home-*.json` (home, `/contact`, `/services/chimney-maintenance`,
`/service-areas/frederick-md`). 69/44/38/35 issues respectively (errors + warnings); error
counts: 15/10/12/12.

- **MODERATE** — Color-contrast failures on **every one of the 4 tested routes**
  (10-15 `color-contrast` errors/page), meaning this is a sitewide pattern, not a
  one-page bug. Worst/most consistent offender, present on all 4 pages:
  `components/shared/footer.tsx:42` — the "Roofing" span (`text-primary` on the dark
  footer background) measures **2.82:1**, needs 4.5:1 for body text (WCAG2AA
  `1_4_3.G18.Fail`). Other failures are page-specific hero/CTA text at 1.22:1-3.45:1
  against their backgrounds.
- **MODERATE** — `components/home/project-slider.tsx:148-162` — `aria-prohibited-attr`
  (axe, impact: serious): the carousel's outer `<div>` sets
  `aria-roledescription="carousel"` and `aria-label="Shumaker Roofing project gallery"`
  but has no `role` attribute, so its implicit role (`generic`) doesn't permit
  `aria-roledescription`. Fix: add `role="region"` (or `role="group"`) to the div at
  line 148.
- Several `frame-tested` notices (axe can't introspect the GoHighLevel quick-quote
  iframe's internal contents) — flagged as out-of-scope/unverifiable from this repo, not
  counted as a finding (same caveat as prior audits for third-party embeds).
- Accessibility Lighthouse category scores: 95-97/100 across the 4 routes (the pa11y
  runs above are the more complete signal; Lighthouse's own accessibility audit under-
  samples color-contrast compared to axe's full DOM walk).

## 5. Performance — Lighthouse (4 routes, headless Chrome, production build served locally)

Raw: `raw-2026-11-23/lighthouse-{home,contact,services-chimney-maintenance,service-areas-frederick-md}.json`.

| Route | Perf | A11y | Best Practices | SEO | LCP | TBT |
|---|---|---|---|---|---|---|
| `/` | 52 | 97 | 54 | 92 | 10.3s | 1,070ms |
| `/contact` | 49 | 95 | 54 | 100 | 16.3s | 1,180ms |
| `/services/chimney-maintenance` | 50 | 96 | 54 | 100 | 10.5s | 1,240ms |
| `/service-areas/frederick-md` | 70 | 96 | 54 | 100 | 3.2s | 1,070ms |

- **MODERATE** — Performance scores 49-70 across all 4 tested routes, with LCP 3.2-16.3s
  and TBT consistently 1,070-1,240ms (anything over ~200ms TBT is "poor" per Lighthouse's
  own thresholds). `/contact` is worst (16.3s LCP) — the same page `LazyMount`
  (`components/shared/lazy-mount.tsx`) exists specifically to defer the GHL form/calendar
  iframe weight on, per its own doc comment (~600KB+). Supporting evidence: `bootup-time`
  2.4s, `mainthread-work-breakdown` 5.8s, `unused-javascript` 360KiB (home page audit
  detail). The deferral helps but isn't enough on its own — TBT is still high, meaning
  substantial main-thread JS execution happens even after deferral. Not independently
  re-investigated further in this pass (same conclusion band as the lost Nov-21 cycle
  would likely have reached, but this number is freshly measured, not copied).
- Best-Practices stuck at 54 on **every** route — same 4 causes everywhere:
  - `is-on-https` ("2 insecure requests") — **ruled out as a real finding**: traced to
    `app/layout.tsx:90`'s protocol-relative `src="//cdn.callrail.com/..."` CallRail
    swap script. On `http://localhost:3000` (how this audit necessarily served the
    build) that resolves to `http://`, which the CSP's `script-src` (https-only allowlist)
    then blocks — confirmed via the same report's `inspector-issues`/CSP-violation entries.
    On the real `https://shumakerroofing.com` the same protocol-relative URL resolves to
    `https://` and loads fine. This is a localhost-testing artifact, not a production bug.
  - `third-party-cookies` (9 cookies: GA, Microsoft Clarity, GTM) — informational
    Privacy-Sandbox forward-compat warning, not a vulnerability. **MINOR**, informational only.
  - `errors-in-console` / `inspector-issues` — CSP correctly **blocking**
    `nexus.ensighten.com/choozle` and `clickcease.com` scripts that are injected by the
    GTM container (not in app source — confirmed via `grep -rn "ensighten\|clickcease"`,
    0 matches outside the old `raw-2026-11-11/` evidence folder). **MODERATE** — this is
    the *same* dead/misconfigured GTM tag finding the 2026-11-11 audit already flagged
    ("needs owner follow-up... likely dead or misconfigured marketing tags") and it is
    still unresolved 12 days later. Re-flagging as a carryover, not a new finding.
- SEO 92 on home only — `link-text`: 3 generic "Read More" links with no distinguishing
  text for a screen-reader user tabbing through links out of context.
  **MINOR** — `components/home/blog-preview-section.tsx:75`, same pattern repeated at
  `app/(site)/services/page.tsx:103`, `app/(site)/page.tsx:196`, `:286`, `:305`.

## 6. Security headers — live `curl -I` against the served production build

Raw: `raw-2026-11-23/headers-home.txt`, `raw-2026-11-23/headers-contact.txt`. **Clean —
no finding.** Confirmed present on every tested route:
`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`,
`X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`,
`Referrer-Policy: strict-origin-when-cross-origin`,
`Permissions-Policy: camera=(), microphone=(), geolocation=()`, and a real
allowlisted `Content-Security-Policy` (not `unsafe-eval`, no wildcard sources). This
matches the already-merged `9e9234a` security-headers-hardening commit from a prior
cycle — still intact in `origin/main`, good.

## 7. robots.txt / sitemap.xml

- `robots.txt`: `User-Agent: *` / `Allow: /` / `Sitemap: https://shumakerroofing.com/sitemap.xml`.
  No finding.
- `sitemap.xml`: 54 `<loc>` entries, well-formed XML, matches the independently-verified
  live crawl's sitemap count from the separate on-page audit (t_489754ee: "55 pages: 54
  sitemap URLs + homepage"). Consistent across two independently-run audits. No finding.

## 8. Server-shutdown hygiene

No custom `server.js`/instrumentation hooks — this app runs the stock `next start` CLI,
which owns its own SIGTERM/SIGINT handling. Nothing in app code to review here. Verified
the test server used for this audit actually stops cleanly: `kill <next-server pid>` →
`curl` against the same port returns connection-refused (`000`) and
`ss -ltnp | grep 3000` returns nothing. No finding — not applicable, correctly delegated
to the framework.

## 9. Secrets history / tsconfig / API routes / tests & CI

- **Secrets-in-history:** `git log --all --full-history -- "*.env*"` → 0 matches. Clean.
- **tsconfig:** `strict: true`, `noEmit: true`, `isolatedModules: true`. Good baseline.
- **API routes:** none — no `app/api/**`. All dynamic content is Sanity-CMS pulled at
  build/request time via Server Components; `proxy.ts` middleware only handles 410-Gone
  responses for 2 retired URLs and redirects. Nothing to review for input
  validation/auth/rate-limiting because there's no API surface.
- **Tests/CI:** `package.json` has no `test` script; fresh clone (`origin/main`) has no
  `.github/workflows/` at all. **MODERATE** — this is the 7th non-CVE Moderate finding
  (counted in the executive-summary Moderate=10 total above; omitted from that tally in
  the first pass of this report). The local checkout's unpushed branch
  already added `.github/workflows/ci.yml` + smoke tests (commit `de049ed`, see §0) —
  this is the same "no CI" gap closed on a branch that hasn't been merged.
- **depcheck:** **MINOR** — 4 unused dependencies declared but unreferenced in source:
  `@sanity/icons` (dependency), `@types/node`, `@types/react-dom`, `postcss`
  (devDependencies). Raw: `raw-2026-11-23/depcheck.json`.

## Remediation priority

1. **Merge or re-apply `fix/critical-audit-items`** (or at minimum, cherry-pick
   `d69207a`) — `next@16.4.6` clears all 6 Critical CVEs in one bump, already proven safe
   locally (branch builds and the fix is sitting unpushed).
2. Fix `components/shared/lazy-mount.tsx:33`'s `react-hooks/set-state-in-effect` error
   (also already fixed unpushed as `c701f0d`) so `npm run lint` passes clean.
3. Sitewide color-contrast pass, starting with the footer logo span
   (`components/shared/footer.tsx:42`) since it repeats on every page.
4. Add `role="region"` to `components/home/project-slider.tsx:148`.
5. Commit a `.env.example`.
6. Loop back to whoever owns the GTM container about the dead `ensighten.com`/
   `clickcease.com` tags — unresolved since 2026-11-11.
7. Lower-priority dependency hygiene: Group A's safe `npm audit fix`, then schedule a
   Studio regression pass before taking the `next-sanity@11`/`sanity-plugin-media@6.6.3`
   major bumps (Groups B/C).

## Raw evidence index (`raw-2026-11-23/`)

`npm-audit.json`, `npm-audit-after-next-upgrade-verification.json`, `depcheck.json`,
`build.log`, `lint.log`, `secrets-history.log`, `headers-home.txt`, `headers-contact.txt`,
`robots.txt`, `sitemap.xml`, `lighthouse-home.json`, `lighthouse-contact.json`,
`lighthouse-services-chimney-maintenance.json`, `lighthouse-service-areas-frederick-md.json`,
`pa11y-home-.json`, `pa11y-home-contact.json`, `pa11y-home-services-chimney-maintenance.json`,
`pa11y-home-service-areas-frederick-md.json` (+ matching `.err` files).

Fresh clone: `9eb9920` (`origin/main`). Node: v26.13.0 (via nvm; system default 18.19.1 is
too old for Next.js 16). Server: `next start -p 3000`, confirmed stopped at audit end.
