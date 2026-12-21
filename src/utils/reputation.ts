// ---------------------------------------------------------------------------
// Reputation engine.
//
// A worker's level is derived from several signals, not from event count alone.
// Each level is described declaratively by a set of named requirements, so the
// rules can be retuned here without touching a single component. When the real
// scoring moves server-side (a Cloud Function writing a computed level onto the
// worker document), this file is what gets replaced — the shape it returns
// stays the same.
// ---------------------------------------------------------------------------

import type { LevelNumber, WorkerProfile } from "../types";

/** Everything the engine is allowed to consider. */
export interface ReputationSignals {
  eventsCompleted: number;
  averageRating: number;      // 0–5, 0 means not yet rated
  attendanceRate: number;     // 0–100
  cancellationRate: number;   // 0–100, share of accepted events cancelled late
  verifiedReviews: number;
}

export interface Requirement {
  label: string;
  /** Current value, formatted for display. */
  current: string;
  /** What it needs to reach, formatted for display. */
  target: string;
  met: boolean;
  /** 0–1, how far along this single requirement is. */
  progress: number;
}

export interface LevelRule {
  level: LevelNumber;
  title: string;
  /** Short line explaining what this level means in practice. */
  summary: string;
  minEvents: number;
  minRating: number;          // 0 disables the check
  minAttendance: number;      // 0 disables the check
  maxCancellationRate: number; // 100 disables the check
}

/**
 * The tuning table. Editing these numbers is the intended way to change
 * progression — no component reads them directly.
 *
 * Rating and attendance gates only start applying once a worker has enough
 * completed events for those averages to mean anything.
 */
export const LEVEL_RULES: LevelRule[] = [
  {
    level: 1,
    title: "Beginner",
    summary: "New to the platform. Eligible for most open events.",
    minEvents: 0,
    minRating: 0,
    minAttendance: 0,
    maxCancellationRate: 100,
  },
  {
    level: 2,
    title: "Regular",
    summary: "A few events completed with a dependable record.",
    minEvents: 5,
    minRating: 3.5,
    minAttendance: 80,
    maxCancellationRate: 25,
  },
  {
    level: 3,
    title: "Experienced",
    summary: "Trusted for most crews, including larger events.",
    minEvents: 12,
    minRating: 4.0,
    minAttendance: 88,
    maxCancellationRate: 15,
  },
  {
    level: 4,
    title: "Professional",
    summary: "Eligible for higher-paying formal and corporate events.",
    minEvents: 24,
    minRating: 4.4,
    minAttendance: 93,
    maxCancellationRate: 10,
  },
  {
    level: 5,
    title: "Expert",
    summary: "First pick for large, premium and high-pressure events.",
    minEvents: 41,
    minRating: 4.6,
    minAttendance: 96,
    maxCancellationRate: 5,
  },
];

/** Pulls the signals the engine needs off a worker record. */
export function signalsFor(worker: Pick<WorkerProfile,
  "eventsCompleted" | "rating" | "attendanceRate" | "cancellationRate">
): ReputationSignals {
  return {
    eventsCompleted: worker.eventsCompleted,
    averageRating: worker.rating,
    attendanceRate: worker.attendanceRate,
    cancellationRate: worker.cancellationRate ?? 0,
    verifiedReviews: 0,
  };
}

function ratio(current: number, target: number): number {
  if (target <= 0) return 1;
  return Math.min(1, Math.max(0, current / target));
}

/** Breaks a level's rule into the individual requirements, with progress on each. */
export function requirementsFor(rule: LevelRule, s: ReputationSignals): Requirement[] {
  const out: Requirement[] = [
    {
      label: "Events completed",
      current: String(s.eventsCompleted),
      target: String(rule.minEvents),
      met: s.eventsCompleted >= rule.minEvents,
      progress: ratio(s.eventsCompleted, rule.minEvents),
    },
  ];

  if (rule.minRating > 0) {
    out.push({
      label: "Average rating",
      current: s.averageRating ? s.averageRating.toFixed(1) : "Not rated yet",
      target: rule.minRating.toFixed(1),
      met: s.averageRating >= rule.minRating,
      progress: ratio(s.averageRating, rule.minRating),
    });
  }

  if (rule.minAttendance > 0) {
    out.push({
      label: "Attendance",
      current: `${s.attendanceRate}%`,
      target: `${rule.minAttendance}%`,
      met: s.attendanceRate >= rule.minAttendance,
      progress: ratio(s.attendanceRate, rule.minAttendance),
    });
  }

  if (rule.maxCancellationRate < 100) {
    out.push({
      label: "Late cancellations",
      current: `${s.cancellationRate}%`,
      target: `under ${rule.maxCancellationRate}%`,
      met: s.cancellationRate <= rule.maxCancellationRate,
      progress: s.cancellationRate <= rule.maxCancellationRate ? 1 : 0,
    });
  }

  return out;
}

function qualifies(rule: LevelRule, s: ReputationSignals): boolean {
  return requirementsFor(rule, s).every((r) => r.met);
}

/**
 * The highest level whose requirements are all satisfied.
 * Levels are contiguous: a worker cannot skip one they do not qualify for.
 */
export function evaluateLevel(s: ReputationSignals): LevelNumber {
  let earned: LevelNumber = 1;
  for (const rule of LEVEL_RULES) {
    if (qualifies(rule, s)) earned = rule.level;
    else break;
  }
  return earned;
}

export function ruleFor(level: LevelNumber): LevelRule {
  return LEVEL_RULES.find((r) => r.level === level) ?? LEVEL_RULES[0];
}

export function nextRule(level: LevelNumber): LevelRule | null {
  return LEVEL_RULES.find((r) => r.level === level + 1) ?? null;
}

export interface LevelStanding {
  level: LevelNumber;
  title: string;
  next: LevelRule | null;
  /** Overall progress toward the next level: the weakest requirement. */
  progress: number;
  requirements: Requirement[];
  /** Completed events still needed for the next level, if any. */
  eventsToGo: number;
}

/** Everything the UI needs to describe where a worker stands. */
export function standingFor(s: ReputationSignals): LevelStanding {
  const level = evaluateLevel(s);
  const next = nextRule(level);

  if (!next) {
    return {
      level,
      title: ruleFor(level).title,
      next: null,
      progress: 1,
      requirements: [],
      eventsToGo: 0,
    };
  }

  const requirements = requirementsFor(next, s);
  return {
    level,
    title: ruleFor(level).title,
    next,
    // The slowest requirement governs, so the bar never overstates readiness.
    progress: Math.min(...requirements.map((r) => r.progress)),
    requirements,
    eventsToGo: Math.max(0, next.minEvents - s.eventsCompleted),
  };
}
