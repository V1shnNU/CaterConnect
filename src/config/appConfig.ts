// ---------------------------------------------------------------------------
// One switch that decides where the app's data comes from.
//
//   "mock"     — seed the local store from src/data/dev/mockSeed.ts.
//                Development and UI testing only. Never for a public build.
//   "empty"    — start with no records at all. This is what a real, freshly
//                deployed instance looks like before anyone signs up.
//   "firebase" — read and write Firestore (not wired yet; behaves as "empty"
//                until the services are pointed at Firebase).
//
// Set VITE_DATA_SOURCE in .env.local. If it is unset, development defaults to
// "mock" so the UI is explorable, and any production build defaults to
// "empty" so fake people and fake events can never ship to real users.
// ---------------------------------------------------------------------------

export type DataSource = "mock" | "empty" | "firebase";

function resolveDataSource(): DataSource {
  const configured = import.meta.env.VITE_DATA_SOURCE as string | undefined;
  if (configured === "mock" || configured === "empty" || configured === "firebase") {
    return configured;
  }
  return import.meta.env.DEV ? "mock" : "empty";
}

export const DATA_SOURCE: DataSource = resolveDataSource();

/** True only when the development seed data should be loaded into the store. */
export const USE_MOCK_DATA = DATA_SOURCE === "mock";

/**
 * True when the one-click demo accounts should be offered on the login page.
 * They only work when seeded demo users exist, so they follow the same flag.
 */
export const DEMO_LOGIN_ENABLED = USE_MOCK_DATA;

/**
 * Shown in the UI so nobody mistakes a seeded environment for a live one.
 * Rendered by the demo-mode banner in the public layout.
 */
export const DEMO_MODE_NOTICE =
  "Demo mode — all workers, vendors and events shown are sample data for development, not real accounts.";
