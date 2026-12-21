// ---------------------------------------------------------------------------
// ILLUSTRATIVE CONTENT FOR THE PUBLIC MARKETING PAGES.
//
// This is not data. It never touches the store, the services, or Firebase, and
// it is never rendered as a real registered user or a real live event. Every
// place it appears in the UI carries a visible "Example" label.
//
// It exists so the landing page can show what a worker profile and an event
// card actually look like, without inventing people who appear to have signed up.
// ---------------------------------------------------------------------------

/** A sample event card, shown on the landing page under an "Example" label. */
export const EXAMPLE_EVENT = {
  category: "Wedding Catering",
  title: "Evening reception, 400 guests",
  location: "Thrissur",
  dateLabel: "Saturday evening",
  timeLabel: "5:00 PM – 11:00 PM",
  paymentLabel: "₹800",
  workersRequired: 8,
  minLevel: 1,
  spotsLeft: 3,
} as const;

/**
 * A sample worker profile. Deliberately given a role-based placeholder name
 * rather than a personal one, so it cannot be mistaken for a real account.
 */
export const EXAMPLE_WORKER = {
  displayName: "Sample worker profile",
  initials: "—",
  levelLabel: "Level 4 — Professional",
  rating: "4.8",
  eventsCompleted: "37",
  attendanceRate: "96%",
  verifiedReviews: "8",
  skills: ["Serving", "Event Setup", "Kitchen Assistance", "Teamwork"],
  progressToNext: { current: 37, target: 41, label: "Progress to Level 5 — Expert" },
} as const;

/**
 * Headline figures for the hero. These describe the product's design
 * (how many districts it covers, how many levels exist), not live platform
 * activity, so they stay true regardless of how many users have signed up.
 */
export const PRODUCT_FACTS = [
  { value: "6", label: "Districts covered" },
  { value: "₹650–1,000", label: "Typical event pay range" },
  { value: "5", label: "Worker levels" },
] as const;
