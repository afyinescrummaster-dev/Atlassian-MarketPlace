# Deployment history (every recorded Forge deploy)

We just completed a recovery incident that exposed a gap in our Git/Forge
workflow: Forge 2.8.0 was deployed from an uncommitted dirty tree, so Git
could not roll back to it later. Recovery is closed. Known-good baseline is
`di-v0.1.1` → `4f44eb3` → Forge development **2.13.0**.

This file is the **readable development revision log**. Every successful
Forge deploy must be recorded here. Official milestones stay in
`docs/RELEASES.md`.

Why this exists: **`docs/DEPLOYMENT-MODEL.md`**  
Machine log (source of truth): **`docs/deployments.jsonl`**

```bash
# Deploy from a clean SHA that is already on origin; auto-record + tag
./scripts/forge-deploy.sh di development

# Restore a previous Forge version without touching the active workspace
./scripts/rollback-deployment.sh di development 2.13.0
```

Deployment revisions are Git tags such as `deploy/di/development/2.13.0`.
They are CMS snapshots, not official release tags.

Do not guess a rollback into unrecorded 2.1.0–2.12.0 deploys.

<!-- BEGIN DEPLOYMENT-LOG -->

## Currently deployed (demo site)

| App | Deployment revision | Git SHA | Forge env | Forge version | When (UTC) | Notes |
|---|---|---|---|---|---|---|
| Delivery Intelligence | `deploy/di/development/5.5.0` | `db03c52f1ef5` | `development` | **5.5.0** | 2026-12-05T19:30:41Z | Gap A sprint goal; install confirmed latest on one-atlas-qbzs |
| Legacy root app | `deploy/legacy/development/4.8.0` | `a0c7df4` | `development` | **4.8.0** | 2026-08-27T00:00:00Z | Admin Health v0.4 boxed Custom UI |

Active demo site: `https://one-atlas-qbzs.atlassian.net` (qzzp install left untouched)

## Delivery Intelligence

App ID: `ari:cloud:ecosystem::app/f7a87d39-d904-408d-9415-72b1052a7026`  
Code: `apps/delivery-intelligence/`

| When (UTC) | Kind | Branch | Git SHA | Env | Forge version | Revision | Result |
|---|---|---|---|---|---|---|---|
| 2026-12-05T19:30:41Z | deploy | cursor/di-stabilization-round-1-0bfb | `db03c52f1ef5` | development | 5.5.0 | `deploy/di/development/5.5.0` | Gap A sprint goal display + missing-goal finding; qbzs install at latest |
| 2026-11-28T18:06:05Z | deploy | cursor/di-stabilization-round-1-0bfb | `c2af7446a3e8` | development | 5.3.0 | `deploy/di/development/5.3.0` | Deployed from clean c2af7446a3e8 via scripts/forge-deploy.sh |
| 2026-11-27T21:58:06Z | deploy | cursor/di-stabilization-round-1-0bfb | `5069b8faa0e7` | development | 5.2.0 | `deploy/di/development/5.2.0` | Deployed from clean 5069b8faa0e7 via scripts/forge-deploy.sh |
| 2026-11-27T19:52:17Z | deploy | feature/di-fluent-overview | `215e6ac0358f` | development | 5.1.0 | `deploy/di/development/5.1.0` | Deployed Fluent line with Caleb smoke header from clean 215e6ac0358f; install upgraded on one-atlas-qzzp |
| 2026-11-27T19:49:31Z | deploy | feature/di-fluent-overview | `c8524e4e015f` | development | 5.0.0 | `deploy/di/development/5.0.0` | Redeployed Fluent UI line (tip beyond 3.4.0 code b504c97) from clean c8524e4e015f via forge deploy --approve MAJOR_VERSION_RULE; install upgraded on one-atlas-qzzp |
| 2026-09-22T01:08:03Z | deploy | feature/di-fluent-overview | `b504c97ca05e` | development | 3.4.0 | `deploy/di/development/3.4.0` | Deployed from clean b504c97ca05e via scripts/forge-deploy.sh |
| 2026-09-22T00:47:50Z | deploy | feature/di-premium-detail-views | `7e9d715d692b` | development | 3.3.0 | `deploy/di/development/3.3.0` | Deployed from clean 7e9d715d692b via scripts/forge-deploy.sh |
| 2026-09-22T00:30:26Z | deploy | feature/di-premium-detail-views | `e380bedd6a0c` | development | 3.2.0 | `deploy/di/development/3.2.0` | Deployed from clean e380bedd6a0c via scripts/forge-deploy.sh |
| 2026-09-21T23:47:51Z | deploy | feature/dashboard-ia-tabs | `b1a1cebac03a` | development | 3.1.0 | `deploy/di/development/3.1.0` | Deployed from clean b1a1cebac03a via scripts/forge-deploy.sh |
| 2026-09-10T06:32:24Z | deploy | feature/sprint-coaching-readiness | `57aa1aa8fd35` | development | 3.0.0 | `deploy/di/development/3.0.0` | Deployed from clean 57aa1aa8fd35 via forge deploy --approve MAJOR_VERSION_RULE (scope addition for board estimation) |
| 2026-08-29T22:04:47Z | deploy | feature/sprint-intelligence-core | `4bb252d9c4f2` | development | 2.18.0 | `deploy/di/development/2.18.0` | Deployed from clean 4bb252d9c4f2 via scripts/forge-deploy.sh |
| 2026-08-29T21:56:48Z | deploy | feature/sprint-intelligence-core | `c154954de1ae` | development | 2.17.0 | `deploy/di/development/2.17.0` | Deployed from clean c154954de1ae via scripts/forge-deploy.sh |
| 2026-08-29T21:36:52Z | deploy | feature/sprint-intelligence-core | `1523b754c90b` | development | 2.16.0 | `deploy/di/development/2.16.0` | Deployed from clean 1523b754c90b via scripts/forge-deploy.sh |
| 2026-08-29T21:14:32Z | deploy | feature/deployment-history-automation | `ad140e5eaa53` | development | 2.15.0 | `deploy/di/development/2.15.0` | Deployed from clean ad140e5eaa53 via scripts/forge-deploy.sh |
| 2026-08-29T18:42:25Z | deploy | feature/deployment-history-automation | `f30e2e9c132d` | development | 2.14.0 | `deploy/di/development/2.14.0` | Deployed from clean f30e2e9c132d via scripts/forge-deploy.sh |
| 2026-08-29T17:37:39Z | historical | recovery/delivery-intelligence-2.8.0 | `4f44eb3` | development | 2.13.0 | `deploy/di/development/2.13.0` | Tests 20/20, lint clean. PLAT accepted: 8 original / 1 added PLAT-33255 / 12.5% / 0 carryover / health 82. Contained in main via 8b570a9. Official known-good: di-v0.1.1. |
| 2026-08-28T02:21:06Z | historical | dirty-working-tree | `uncommitted` | development | 2.8.0 | `` | Accepted PLAT from uncommitted tree. Recovered later as 4f44eb3. Do not repeat. |

## Legacy root app

App ID: `ari:cloud:ecosystem::app/c3817645-72ab-47cf-8c1c-a1dff1b69cff`  
Code: repo root

| When (UTC) | Kind | Branch | Git SHA | Env | Forge version | Revision | Result |
|---|---|---|---|---|---|---|---|
| 2026-08-27T00:00:00Z | historical | main | `a0c7df4` | development | 4.8.0 | `deploy/legacy/development/4.8.0` | Admin Health v0.4 boxed Custom UI |

<!-- END DEPLOYMENT-LOG -->
