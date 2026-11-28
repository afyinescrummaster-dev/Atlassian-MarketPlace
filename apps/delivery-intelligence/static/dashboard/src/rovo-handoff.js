/**
 * Pure helpers for Delivery Intelligence → Rovo handoff UX.
 * Keep every entry point either opening Rovo or returning a clear user-facing note.
 * Forge's rovo.open() can resolve without showing a panel — never treat that as silence.
 */

export const ROVO_UNAVAILABLE_NOTE =
  "Atlassian Rovo is not enabled on this site. Deterministic sprint intelligence below still works.";

export const ROVO_OPEN_FAILED_NOTE =
  "Could not open the Delivery Intelligence agent. Check that Rovo is enabled and this app is installed.";

export const ROVO_NO_SPRINT_NOTE =
  "Sprint data is not ready yet. Refresh the page, then try Rovo again.";

export const ROVO_CHECKING_NOTE =
  "Checking whether Rovo is available on this site…";

export const ROVO_OPENING_NOTE = "Opening Rovo…";

/** Shown after rovo.open() resolves — Forge may resolve even when no panel appears. */
export const ROVO_HANDOFF_SENT_NOTE =
  "Rovo handoff sent. If no Rovo panel appeared, Rovo is not available on this site or the Delivery Intelligence agent could not open.";

export const ROVO_NO_BRIEF_NOTE = "No brief is ready to send to Rovo yet.";

/**
 * Decide whether a Rovo open attempt should proceed and what message to show.
 * @param {{ snapshot: object|null, rovoEnabled: boolean|null, hasPrompt?: boolean }} input
 * @returns {{ proceed: boolean, message: string|null }}
 */
export const resolveRovoHandoff = ({
  snapshot = null,
  rovoEnabled = null,
  hasPrompt = true,
} = {}) => {
  if (!snapshot?.sprint) {
    return { proceed: false, message: ROVO_NO_SPRINT_NOTE };
  }
  if (!hasPrompt) {
    return {
      proceed: false,
      message: "Nothing is ready to send to Rovo yet. Generate or select content first.",
    };
  }
  if (rovoEnabled === false) {
    return { proceed: false, message: ROVO_UNAVAILABLE_NOTE };
  }
  if (rovoEnabled === null) {
    // Availability still resolving — attempt open; bridge may succeed or throw.
    return { proceed: true, message: null };
  }
  return { proceed: true, message: null };
};

/**
 * Map a finished open attempt to a user-visible outcome.
 * Always returns a non-empty message — silent success is not allowed.
 *
 * @param {{ status: 'blocked'|'opening'|'opened'|'failed', blockedMessage?: string|null, rovoEnabled?: boolean|null, errorMessage?: string|null }} input
 * @returns {{ tone: 'info'|'warn'|'bad', message: string }}
 */
export const rovoHandoffOutcome = ({
  status,
  blockedMessage = null,
  rovoEnabled = null,
  errorMessage = null,
} = {}) => {
  if (status === "blocked") {
    return {
      tone: "warn",
      message: blockedMessage || ROVO_UNAVAILABLE_NOTE,
    };
  }
  if (status === "opening") {
    return { tone: "info", message: ROVO_OPENING_NOTE };
  }
  if (status === "failed") {
    return {
      tone: "bad",
      message:
        errorMessage ||
        (rovoEnabled === false ? ROVO_UNAVAILABLE_NOTE : ROVO_OPEN_FAILED_NOTE),
    };
  }
  // status === 'opened' (promise resolved). Always leave a visible note because
  // the Forge bridge can resolve without presenting a Rovo panel.
  return { tone: "warn", message: ROVO_HANDOFF_SENT_NOTE };
};
