// ---------------------------------------------------------------------------
// Presentation helpers for the level system.
//
// The rules themselves live in ./reputation.ts — this module only adapts them
// into the shapes components already consume, so changing progression means
// editing LEVEL_RULES and nothing else.
// ---------------------------------------------------------------------------

import type { LevelInfo, LevelNumber } from "../types";
import { LEVEL_RULES, ruleFor, nextRule, standingFor, type ReputationSignals } from "./reputation";

export { evaluateLevel, standingFor, signalsFor, requirementsFor, LEVEL_RULES } from "./reputation";
export type { ReputationSignals, LevelStanding, Requirement, LevelRule } from "./reputation";

/** Level list in the legacy shape used by the profile's level table. */
export const LEVELS: LevelInfo[] = LEVEL_RULES.map((r) => ({
  level: r.level,
  title: r.title,
  eventsRequired: r.minEvents,
}));

export function levelTitle(level: LevelNumber): string {
  return ruleFor(level).title;
}

export function levelSummary(level: LevelNumber): string {
  return ruleFor(level).summary;
}

export function nextLevel(level: LevelNumber): LevelInfo | null {
  const rule = nextRule(level);
  return rule ? { level: rule.level, title: rule.title, eventsRequired: rule.minEvents } : null;
}

/**
 * Progress toward the next level.
 *
 * Kept on its original signature so existing callers are unaffected. It now
 * reports the *weakest* requirement rather than event count alone, so the bar
 * cannot suggest a worker is nearly there when their rating or attendance is
 * what is actually holding them back.
 */
export function levelProgress(
  events: number,
  level: LevelNumber,
  signals?: Partial<ReputationSignals>
): { progress: number; needed: number; toGo: number } {
  const standing = standingFor({
    eventsCompleted: events,
    averageRating: signals?.averageRating ?? 5,
    attendanceRate: signals?.attendanceRate ?? 100,
    cancellationRate: signals?.cancellationRate ?? 0,
    verifiedReviews: signals?.verifiedReviews ?? 0,
  });
  const next = nextRule(level);
  if (!next) return { progress: 1, needed: ruleFor(level).minEvents, toGo: 0 };
  return {
    progress: standing.progress,
    needed: next.minEvents,
    toGo: Math.max(0, next.minEvents - events),
  };
}
