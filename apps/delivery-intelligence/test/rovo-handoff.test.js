import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ROVO_HANDOFF_SENT_NOTE,
  ROVO_NO_SPRINT_NOTE,
  ROVO_OPEN_FAILED_NOTE,
  ROVO_OPENING_NOTE,
  ROVO_UNAVAILABLE_NOTE,
  resolveRovoHandoff,
  rovoHandoffOutcome,
} from "../static/dashboard/src/rovo-handoff.js";
import { compactSnapshotForRovo } from "../src/resolvers/rovo-actions.js";

test("resolveRovoHandoff blocks when sprint snapshot is missing", () => {
  const result = resolveRovoHandoff({ snapshot: null, rovoEnabled: true });
  assert.equal(result.proceed, false);
  assert.equal(result.message, ROVO_NO_SPRINT_NOTE);
});

test("resolveRovoHandoff blocks with clear note when Rovo is disabled", () => {
  const result = resolveRovoHandoff({
    snapshot: { sprint: { id: 1, name: "Sprint A" } },
    rovoEnabled: false,
  });
  assert.equal(result.proceed, false);
  assert.equal(result.message, ROVO_UNAVAILABLE_NOTE);
});

test("resolveRovoHandoff proceeds while Rovo availability is still unknown", () => {
  const result = resolveRovoHandoff({
    snapshot: { sprint: { id: 1, name: "Sprint A" } },
    rovoEnabled: null,
  });
  assert.equal(result.proceed, true);
  assert.equal(result.message, null);
});

test("resolveRovoHandoff proceeds when Rovo is enabled", () => {
  const result = resolveRovoHandoff({
    snapshot: { sprint: { id: 1, name: "Sprint A" } },
    rovoEnabled: true,
  });
  assert.equal(result.proceed, true);
  assert.equal(result.message, null);
});

test("rovoHandoffOutcome never returns an empty message after open resolves", () => {
  const opened = rovoHandoffOutcome({ status: "opened", rovoEnabled: true });
  assert.ok(opened.message);
  assert.equal(opened.message, ROVO_HANDOFF_SENT_NOTE);
  assert.match(opened.message, /If no Rovo panel appeared/i);

  const opening = rovoHandoffOutcome({ status: "opening" });
  assert.equal(opening.message, ROVO_OPENING_NOTE);

  const failed = rovoHandoffOutcome({ status: "failed", rovoEnabled: true });
  assert.equal(failed.message, ROVO_OPEN_FAILED_NOTE);

  const blocked = rovoHandoffOutcome({
    status: "blocked",
    blockedMessage: ROVO_UNAVAILABLE_NOTE,
  });
  assert.equal(blocked.message, ROVO_UNAVAILABLE_NOTE);
});

test("Briefs Create with Rovo surfaces handoff status in the AI recommendations panel", () => {
  const root = dirname(fileURLToPath(import.meta.url));
  const briefs = readFileSync(
    join(root, "../static/dashboard/src/views/BriefsView.jsx"),
    "utf8",
  );
  const app = readFileSync(join(root, "../static/dashboard/src/App.jsx"), "utf8");
  assert.match(briefs, /aiMessage/);
  assert.match(briefs, /rovo-inline-status/);
  assert.match(briefs, /AI recommendations/);
  assert.match(app, /rovoHandoffOutcome/);
  assert.match(app, /status: "opened"/);
  assert.match(app, /rovo-status-banner/);
});

test("compactSnapshotForRovo keeps agent payload fields without inventing metrics", () => {
  const compact = compactSnapshotForRovo({
    generatedAt: "2026-09-10T12:00:00.000Z",
    context: { projectKey: "PLAT" },
    sprint: { id: 42, name: "Sprint 12", startDate: "2026-08-01", endDate: "2026-08-14", goal: "Ship" },
    healthScore: 55,
    healthStatus: "Needs Attention",
    completionPercent: 40,
    scopeChangePercent: 62.5,
    originalCommittedCount: 8,
    currentIssueCount: 13,
    addedIssueCount: 5,
    originalCommittedIssueKeys: ["PLAT-1", "PLAT-2"],
    addedIssueKeys: ["PLAT-9"],
    carryoverCount: 1,
    carryoverIssueKeys: ["PLAT-20"],
    blockedCount: 0,
    blockedIssues: [],
    staleCount: 0,
    staleIssues: [],
    topAnomalies: [],
    readiness: { assessment: "Needs attention" },
    readinessFindings: [],
    sprintPace: {
      elapsedPercent: 50,
      completedPercent: 40,
      pacingState: "behind_current_pace",
      measurementBasis: "issue_count",
      openWorkRemaining: 8,
    },
    compoundRisks: { counts: { critical: 0 }, items: [] },
    coachingInterventions: [],
    historicalPatterns: { patterns: [] },
    retrospectiveQuestions: [],
    briefs: {
      teamUpdate: { plain: "Team update body" },
      leadershipBrief: { plain: "Leadership body" },
      retrospectiveSummary: { plain: "Retro body" },
    },
    previousSprint: null,
    previousSprintMetrics: null,
    metricDeltas: null,
    comparison: null,
    capabilities: {},
    limitations: [],
  });

  assert.equal(compact.sprint.name, "Sprint 12");
  assert.equal(compact.sprint.goal, "Ship");
  assert.equal(compact.scopeChangePercent, 62.5);
  assert.equal(compact.sprintPace.pacingState, "behind_current_pace");
  assert.equal(compact.briefs.teamUpdate, "Team update body");
  assert.equal(compactSnapshotForRovo(null), null);
});

test("compactSnapshotForRovo includes missing sprint goal readiness findings for Rovo facts", () => {
  const compact = compactSnapshotForRovo({
    sprint: { id: 1, name: "Sprint A", goal: null },
    readiness: { assessment: "Review recommended", sprintGoal: null },
    readinessFindings: [
      {
        severity: "high",
        issueKey: null,
        signalType: "missing_sprint_goal",
        explanation: "Sprint has no goal set. Agreeing on a sprint goal helps the team align.",
        suggestedAction: "Set a concise sprint goal in Jira.",
      },
    ],
  });

  assert.equal(compact.sprint.goal, null);
  assert.equal(compact.readinessFindingCount, 1);
  assert.equal(compact.readinessFindings[0].signalType, "missing_sprint_goal");
  assert.match(compact.readinessFindings[0].explanation, /Sprint has no goal set/i);
});
