# Session history

Durable stand-in for Cursor Cloud chat history across agent runs.
Full handoff: **`docs/CHAT-CONTEXT.md`** (always read that first).

Update this file at the end of meaningful sessions.

---

## 2026-12-05 — [Delivery Intelligence] Gap A sprint goal (V1 IN)

### Goal
Akeem product decision: sprint-goal item (Sparky Gap A) is IN for V1.
Display + missing-goal readiness finding only. No health formula / scoring
changes. Stay on stabilization branch / PR #11. Deploy + upgrade qbzs.

### Branch
`cursor/di-stabilization-round-1-0bfb` @ `db03c52f1ef5`

### Done
- Overview + header show sprint goal when set; blank when absent
- `missing_sprint_goal` HIGH readiness finding (same band as missing description)
- Finding flows into `readinessFindings` / Rovo `compactSnapshotForRovo`
- `score.js` untouched; health scores unchanged with/without goal

### Tests
86/86 passing (`npm test` in `apps/delivery-intelligence`)

### Deploy
- Forge development **5.5.0** (`deploy/di/development/5.5.0`) @ `db03c52`
- `one-atlas-qbzs`: install upgrade → already at latest / Up-to-date
- `one-atlas-qzzp`: not targeted by install commands
- No merges; legacy app untouched; no production deploy

---

## 2026-11-27 — [Delivery Intelligence] Gate 1 stabilization round 1

### Goal
Sparky CONDITIONAL GO — Gate 1 product-acceptance defect/validation round.
Freeze features. Branch off Fluent tip, draft PR vs Fluent, deploy+upgrade
on `one-atlas-qzzp`, do not merge.

### Branch
`cursor/di-stabilization-round-1-0bfb` from `feature/di-fluent-overview`
@ `278da8a` (Forge 5.1.0 / UI 2.13.0).

### Defects fixed
- **D1 P0** Rovo silent failure → `resolveRovoHandoff` + clear notes on all
  entry points; resolver compact snapshot unit tests
- **D4** high WIP affected count shared source (`issueKeys` + `affectedIssueCount`)
- **D3** work_not_started evidence labels flow total vs commitment
- **D5** scope chart uses local calendar day (not UTC `toISOString`)
- **D2** briefs map pacing enums via `pacingStateLabel`
- **D9/D7** EvidenceDrawer Close + Escape; overflow menu Escape/close-after-action
- **D8** readiness severity filter chip + Clear filter
- **D6** learning series axis human labels
- Tone control disabled / “not available yet”
- Removals wording: additions growth, not net scope
- PLAT 8+5=62.5% regression test — **PASS**
- Docs synced to Fluent/UI 2.13.0 reality (D10)

### Sprint goal investigation (no behaviour change)
- Retrieved: yes — `agile-client` maps `sprint.goal`
- Displayed: no — UI never renders goal text; readiness voids `sprint.goal`
- Missing-goal detection would need an informational-only surface; must not
  affect health/readiness scoring (standing rule)

### Tests
81/81 passing (`npm test` in `apps/delivery-intelligence`)

### Deploy
- Forge development **5.2.0** (`deploy/di/development/5.2.0`) @ `5069b8f`
- Install on `one-atlas-qzzp`: already at latest after deploy
- Tests: 81/81; dashboard build clean; forge lint clean
- Working tree was clean at deploy; build artifacts not committed

### Follow-up 2026-11-28 — D1 live retest failure
- 5.2.0 **did** contain the first D1 patch (confirmed tag → `5069b8f`)
- Live miss: `rovo.open()` can resolve without a panel, and we set **no**
  note on resolve; `aiMessage` lived only in a bottom page-note the Briefs
  “AI recommendations” panel never showed
- Fix: always publish opening/opened/failed outcomes via `rovoHandoffOutcome`;
  render banner under header + inline status in Briefs/Overview AI panels
- Caleb smoke header left in place per Akeem
- Redeployed Forge development **5.3.0** @ `c2af744`; install confirmed on
  one-atlas-qzzp; tests 83/83

---

## 2026-09-21 — [Delivery Intelligence] Fluent Overview restyle (dev 3.4.0)

### Goal
Restyle the entire DI frontend using the approved Fluent-inspired
Overview. Presentation only. Do not merge to `main`. No `di-v*` tag.

### Done
- Branch: `feature/di-fluent-overview` @ `b504c97ca05e`
- Branched from live 3.3.0 line, not `main` — `main` still lacks coaching
  snapshot fields and the tabbed IA this Overview requires
- Tokens + Fluent primitives; command bar; segmented nav
- Overview: Delivery Outlook, Recommended Now, Sprint Flow, Focus Queue,
  Sprint Quality, Learning Signal, Brief Studio
- Detail tabs inherit the same canvas/surface system
- UI Build `2.13.0`
- Tests: 69 passing; UI eslint clean; Forge lint clean
- Forge development **3.4.0** (`deploy/di/development/3.4.0`)
- Rollback: `./scripts/rollback-deployment.sh di development 3.3.0`

### Out of scope (kept out)
- Engine, health formula, Rovo auto-invoke, app IDs, scopes
- Merge to `main` / official `di-v*` tag

---

## 2026-09-21 — [Delivery Intelligence] product-page visual fidelity (dev 3.3.0)

### Goal
Make the five approved detail screens closer to the Jira product-page
mockups: full-bleed white chrome, flat panels, table-first workspaces.
Preserve calculations, Overview, Rovo policy, app IDs, and scopes.
Do not merge to `main`. Do not create `di-v*` tags.

### Done
- Branch: `feature/di-premium-detail-views` @ `7e9d715d692b`
- Shared product header (title, Dev lozenge, sprint context, Refresh,
  Create brief, tabs)
- Readiness: ring + horizontal dimensions, category nav, paged table, rail
- Pace: elapsed bar, segmented flow, signals table, coach interpretation
- Scope: equation, SVG line, numbered compound risks, added table
- Learning: insight + series spark, pattern/comparison tables
- Briefs: settings / preview / trust studio
- UI Build `2.12.1`
- Tests: 68 passing; UI eslint clean; Forge lint clean
- Forge development **3.3.0** (`deploy/di/development/3.3.0`)
- Rollback: `./scripts/rollback-deployment.sh di development 3.2.0`

### Out of scope (kept out)
- Merge to `main` / official `di-v*` tag
- Engine, health formula, or Rovo auto-invoke changes

---

## 2026-09-21 — [Delivery Intelligence] premium detail views (dev 3.2.0)

### Goal
Implement the approved Readiness, Delivery Pace, Scope & Risk, Learning,
and Brief Studio designs as reusable Forge Custom UI. Preserve the
Overview already on `feature/dashboard-ia-tabs`. Do not merge to `main`.
Do not create `di-v*` tags.

### Done
- Branch: `feature/di-premium-detail-views` @ `e380bedd6a0c`
- Branched from live coaching + IA line, not `main` — `main` lacks the
  coaching snapshot and Overview the designs require
- UI-only view models + reusable `DashboardKit` + five detail views
- Findings remain a filtered drill-down, not a seventh tab of cards
- Engine, health, Rovo policy, app IDs, and scopes unchanged
- UI Build `2.12.0`
- Tests: 66 passing; Forge lint clean
- Forge development **3.2.0** (`deploy/di/development/3.2.0`)
- Rollback: `./scripts/rollback-deployment.sh di development 3.2.0`

### Out of scope (kept out)
- Merge to `main` / official `di-v*` tag
- Analysis-engine rewrites, invented removals, fabricated history

---

## 2026-09-21 — [Delivery Intelligence] tabbed dashboard IA (dev 3.1.0)

### Goal
Redesign the Delivery Intelligence report from a long stacked-card page
into the mockup’s tabbed two-column Jira-native IA. Preserve every
existing calculation. Do not merge to `main`. Do not create `di-v*` tags.

### Done
- Branch: `feature/dashboard-ia-tabs` @ `b1a1cebac03a`
- UI-only: tabs Overview / Readiness / Delivery Pace / Scope & Risk /
  Learning / Briefs; grouped findings with drill-downs; no internal
  ids such as `aging-PLAT-48`
- Overview: compact health/KPIs, top 3 Coach’s Attention, category
  readiness counts, pace summary, compact Scope Movement, Brief Builder,
  one Learning insight
- Sprint end date passed replaces active pacing forecast copy
- UI Build `2.11.0`; engine/health/Rovo/app IDs unchanged
- Tests: 58 passing (51 prior + 7 IA); Forge lint clean
- Forge development **3.1.0** (`deploy/di/development/3.1.0`)
- Rollback: `./scripts/rollback-deployment.sh di development 3.1.0`

### Out of scope (kept out)
- Merge to `main` / official `di-v*` tag
- Deterministic engine, health formula, scopes, app IDs

---

## 2026-09-10 — [Delivery Intelligence] sprint coaching / readiness (dev 3.0.0)

### Goal
Evolve DI into an evidence-based Agile coaching assistant on the
`di-v1.1.0` baseline: readiness, pace, compound risks, coaching,
historical patterns, briefs. Do not merge to `main`. Do not create
`di-v*` tags.

### Done
- Branch: `feature/sprint-coaching-readiness` @ `57aa1aa`
- Domain: thresholds, description-quality, readiness, pace,
  compound-risks, coaching, history-patterns, briefs
- Extended normalize + agile-client (description/parent/estimation,
  status changelog kept separate from membership)
- Snapshot wiring + Rovo compact facts; UI Build `2.10.0`
- Tests: 44 passing (32 prior + 12 new)
- Forge development **3.0.0** (major bump for
  `read:board-scope.admin:jira-software`); install upgraded on demo site
- Revision: `deploy/di/development/3.0.0`
- Rollback: `./scripts/rollback-deployment.sh di development 3.0.0`
- Health-score formula unchanged; sprint goal never affects readiness

### Out of scope (kept out)
- Merge to `main` / official `di-v*` tag
- Admin Health / Forge app ID changes
- Auto Rovo invoke

---

## 2026-09-10 — [Delivery Intelligence] `di-v1.1.0` on `main`

### Goal
Merge the accepted sprint intelligence increment and tag the next
official `di-v*` milestone.

### Done
- Merged `feature/sprint-intelligence-core` into `main` (`a25cd5b`)
- Tagged `di-v1.1.0`. Did not rewrite `di-v1.0.0` or `di-v0.1.1`.
- Live Forge development remains **2.18.0** (`4bb252d`). No new deploy.

---

## 2026-08-29 — [Delivery Intelligence] Sprint intelligence increment (features 1–5)

### Goal
Deepen V1 sprint intelligence: Scope Movement, actionable attention,
drill-downs, current vs previous sprint, distinct Rovo intents.

### Done
- Branch: `feature/sprint-intelligence-core` from `main` / V1
- Deterministic snapshot now includes issue lists, attention actions,
  and previous-sprint comparison with capability states
- Dashboard UI Build `2.9.0`: Overview, Scope Movement, attention,
  trends, AI actions
- Tests: 31 passing. No official release tag. Not merged to `main`.
- Forge development **2.16.0** from `1523b75`.
  Revision: `deploy/di/development/2.16.0`.
  Rollback: `./scripts/rollback-deployment.sh di development 2.16.0`
- Waiting for live Jira acceptance. Do not merge to `main`.
- Follow-up: drill-downs now open the Jira issue or the matching
  JQL issue list. Forge development **2.17.0** from `c154954`.
- Follow-up: metric clicks stay on the report; Jira opens only from an
  issue key or Show in Jira. Forge development **2.18.0** from `4bb252d`.

### Out of scope (kept out)
- Dependency intelligence
- Automation / write scopes
- Admin Health
- Health-score formula redesign
- Invented removal/de-scope history

---

## 2026-08-29 — [Delivery Intelligence] V1 milestone `di-v1.0.0`

### Goal
Merge deployment-history automation and tag V1: Sprint Health + Rovo
Intelligence.

### Done
- Merged `feature/deployment-history-automation` into `main` (`c780ff5`)
- Tagged `di-v1.0.0` at that merge. Did not rewrite `di-v0.1.1`.
- V1 includes deterministic sprint health, commitment/scope/carryover,
  blocked/stale, health score, Rovo actions, recovered baseline, and
  CMS deploy/rollback.

---

## 2026-08-29 — [Process] CMS-style deployment history

### Why
Forge 2.8.0 was deployed dirty and uncommitted, so Git could not roll
back. Recovery closed at `di-v0.1.1` / `4f44eb3` / Forge 2.13.0.

### Done
- Kept `docs/deployments.jsonl`; added deploy tags
  `deploy/<app>/<env>/<version>`
- Origin SHA required before deploy
- Isolated worktree rollback: `./scripts/rollback-deployment.sh`
- Receipt after success; no record/tag on failure
- Branch: `feature/deployment-history-automation` (not merged)

---

## 2026-08-29 — [Delivery Intelligence] tagged known-good `di-v0.1.1`

### Goal
Close recovery with an immutable tag on the exact accepted, deployed SHA.

### Done
- Annotated tag `di-v0.1.1` → `4f44eb315d5cbd9320c42ce150a360bb522c0a44`
- Not the merge commit `8b570a9` (that only brought the source onto `main`)
- Forge development **2.13.0**, PLAT accepted
- Updated `docs/RELEASES.md` and `docs/DEPLOYMENT-HISTORY.md`
- Recovery officially closed

---

## 2026-08-29 — [Delivery Intelligence] recovered 2.8.0 merged to main

### Goal
Put the accepted 2.8.0 source on `main` after PLAT verification and lock
the Git + Forge working rules. Official tag still waits for the user.

### Done
- Merged `recovery/delivery-intelligence-2.8.0` (`4f44eb3`) into `main`
- Locked working rules in `AGENTS.md`, `docs/RELEASE-PROCESS.md`, and
  `docs/DEPLOYMENT-HISTORY.md`
- Tag `di-v0.1.0` remains a historical non-2.8.0 marker

### Expected PLAT fingerprint
8 original / 1 added (PLAT-33255) / 12.5% / 0 carryover / health 82 /
On Track / no debug dump. Live Forge development **2.13.0**.

---

## 2026-08-29 — [Delivery Intelligence] 2.8.0 recovered; first rollback predates process

### Goal
Preserve the accepted Forge 2.8.0 source and tell the other agent why the
first `origin/main` rollback could not restore it.

### What happened
- Accepted PLAT 2.8.0 was deployed from a dirty working tree and never
  committed. Git therefore had no SHA to roll back to.
- The first rollback (`7743ec7`) happened **before** `3ade8fd` added
  `docs/RELEASE-PROCESS.md`. That revert is not verified 2.8.0.
  `di-v0.1.0` is not that source either.
- Exact tree committed as `4f44eb3` on `recovery/delivery-intelligence-2.8.0`.
- Verification: 20/20 tests, `forge lint` clean, Forge **2.13.0**.
  Later merged to `main`. Tag still waits for the user.

---

## 2026-08-27 — [Delivery Intelligence] PLAT live baseline accepted

### Goal
Fix 0 committed / 9 added / 9 carryover on PLAT.

### Done
- Live evidence: Jira sprint report listed all 9 as added; changelog showed 8 joins 1–19s after start and PLAT-33255 at +12 min
- Scope uses changelog + start-sprint window, not sprint-report
- Carryover only if the board's previous closed sprint appears in history
- Live accept: 8 original, 1 added, 12.5% scope, 0 carryover, health 82
- Removed classification-evidence debug UI in 2.8.0

---

## 2026-08-27 — [Delivery Intelligence] sprint baseline + Rovo prompt

### Goal
Stop over-classifying PLAT scope/carryover; hide JSON FACTS from Rovo chat.

### Done
- Reconstruct sprint membership from changelog; added = first join strictly after start
- Scope % = added / original commitment
- Carryover requires a different prior sprint and still-open issue
- Rovo `rovo.open()` now sends a short natural-language prompt; agent fetches snapshot via action
- Unit tests for commitment, 12.5% PLAT case, carryover, missing history

---

## 2026-08-27 — [Delivery Intelligence] sprint analyze error

### Goal
Fix “We couldn’t analyze this sprint right now” on the project page.

### Done
- Removed `"type": "module"` from the DI Forge `package.json` (same Resolver/`api.asUser` trap as the legacy app)
- Jira Agile client now uses `import api, { route } from "@forge/api"` directly
- Board HTTP 400 treated as “no Software board” instead of a hard failure
- Sprint issue fetch limited to needed fields; changelogs fetched in parallel
- Error UI shows a safe error code

---

## 2026-08-27 — [Delivery Intelligence] local laptop deploy 2.1.0

### Goal
Run Delivery Intelligence Forge setup on the laptop (separate app ID, not
the legacy Admin Health app).

### Done
- Confirmed Forge login as Akeem (`afyineagilecoach@gmail.com`)
- Did **not** mint a third app ID: DI was already registered as
  `ari:cloud:ecosystem::app/f7a87d39-d904-408d-9415-72b1052a7026`
- Installed `static/dashboard` deps (setup script missed this) and built UI
- `forge lint` clean; deployed development **2.1.0**
- Install on `one-atlas-qzzp.atlassian.net` already at latest (upgrade no-op)

### Open
- Open a Jira Software project → **Delivery Intelligence** to verify live UI
- Setup script should `npm install --prefix static/dashboard` before build

---

## 2026-08-27 — [Delivery Intelligence] v0.1 monorepo foundation

### Goal
Approve multi-app monorepo direction; scaffold separate Delivery Intelligence Forge app.

### Done
- `apps/delivery-intelligence/` with domain engine, Agile client, Custom UI, Rovo agent/actions
- `packages/shared-jira/` shared read helpers
- `docs/products/` + `docs/PRODUCT-INDEX.md`
- Unit tests for deterministic engine; legacy root app untouched
- Manual `forge register` documented (non-TTY blocked registration here)

---

## 2026-08-27 — [Admin Health] v0.4 boxed Custom UI

### Goal
Match Cleanup Control Center mockup more closely (sidebar + box format).

### Done
- Moved Admin Health from UI Kit to Custom UI (`static/admin-health/`)
- Sidebar, equal summary cards, why-score chips, recommendation cards
- Boxed Project / Custom Field hygiene modules with tables on overview
- Manifest `layout: blank` + resource points at Vite build
- Docs updated; lint/tests/build green
- Deployed development **4.8.0**

---

## 2026-08-26 — Jira Admin Health v0.3 Marketplace UI

### Goal
Polish existing Admin Health toward Marketplace-ready UX (not a rebuild).

### Done
- Product name **Jira Admin Health**; overview summary cards; deep links
- Inactivity threshold setting (90/180/365) in KVS
- Partial section errors; trust footer; stacked cards
- Docs + readiness report; 47 tests

---

## 2026-08-23 — Admin Health Lab v0.2 Findings & Recommendations

### Goal
Make existing Admin Health findings actionable without adding destructive
actions or broad new Jira admin APIs.

### Done
- Findings model (`findings.js`) + project classifications (`classify.js`)
- Duplicate groups with type-mismatch signal
- Summary landing + drill-down recommendation cards + stacked cards UI
- Docs + report updated; lint/tests/build green (44 tests)

### Open
- Deployed development **4.6.0** — open Configure deep link to verify

---

## 2026-08-23 — visible Issue Data Test banner (4.2.0 / 4.3.0 Sparky)

Added a blue discovery banner titled **Cloud Agent change check** to the
Issue Data Test issue panel so the user can open any issue and confirm a
live UI change. Deployed development **4.2.0**.

---

## 2026-08-23 — secrets verified + development deploy 4.1.0

### Agent
https://cursor.com/agents/bc-01a02d23-ed0b-7089-9fa7-d2dadab90bfb
("Secrets testing code")

### Goal
Pull the secrets-testing handoff from `main` and verify Cloud Agent secrets
so Forge deploy works.

### Secrets check (this run) — **passed**
- `FORGE_EMAIL` — set (`afyineagilecoach@gmail.com`)
- `FORGE_API_TOKEN` — set (length 192; value not printed)
- `CLOUD_AGENT_INJECTED_SECRET_NAMES` included `FORGE_API_TOKEN`
- Confirms: secrets inject on **new** agent start; prior chat
  (`bc-01a02b40…`) could not see them because it started earlier.

### Validation
- `npm run lint:code` — passed
- `npm test` — 28/28 passed
- `npm run build` — passed
- `forge deploy -e development --non-interactive` — **Deployed 4.1.0**

### Notes
- Installed `@forge/cli` to `$HOME/.local` (no global root install)
- Required once: `forge settings set usage-analytics false` for
  `--non-interactive`

---

## 2026-08-23 — secrets test + handoff for new agent

### Goal
Test whether Cloud Agent secrets work so the Forge app can be updated
(`forge deploy`).

### Secrets check (this run)
- `FORGE_EMAIL` — **unset**
- `FORGE_API_TOKEN` — **unset**
- User confirmed secrets were already added in the Cursor dashboard earlier.
- Conclusion: secrets were probably fine; **this existing chat started before
  they were available / cannot pick up secrets added later**.
- Fix: start a **new** Cloud Agent after secrets exist.
  - Names: `FORGE_EMAIL`, `FORGE_API_TOKEN`
  - Types: Environment Variable + Runtime Secret (not Build Secret)
  - Prefer **Personal** scope for this Personal environment

### Local validation (no secrets required) — passed
- `npm run lint:code` — passed
- `npm test` — 28/28 passed
- `npm run build` — passed (after `npm install --prefix static/executive-preview`)

### Blocked
- `forge deploy` / install upgrade — needs injected secrets

### Repo state at handoff
- Branch worked: `cursor/session-history-memory-f172` (includes merged `main`)
- App ID (do not change): `ari:cloud:ecosystem::app/c3817645-72ab-47cf-8c1c-a1dff1b69cff`
- Demo site: `https://one-atlas-qzzp.atlassian.net`
- Latest known deploy before this: development **4.0.0**
- Modules: Issue Data Test, Project Health Report, Executive Report Preview

### What the new agent should do
1. Read `docs/CHAT-CONTEXT.md`
2. Verify secrets with the safe check (email ok to print; token length only)
3. If set → deploy development non-interactively
4. If unset → ask user to fix secret name/type/scope and start another new agent
5. Do not ask the user to paste the API token into chat

---

## 2026-08-22 — Known code context

Started from Hello World scaffold; later `main` gained full reporting work and
`docs/CHAT-CONTEXT.md`. See that file for product rules and chat history.
