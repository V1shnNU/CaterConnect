// ---------------------------------------------------------------------------
// A tiny localStorage-backed "database" standing in for Firestore.
//
// What it starts with depends on VITE_DATA_SOURCE (see src/config/appConfig.ts):
// in mock mode it seeds from src/data/dev/mockSeed.ts; otherwise every
// collection starts empty, which is what a real deployment looks like on day one.
//
// This is the ONLY file that touches localStorage directly. Every service
// (eventService, applicationService, ...) reads/writes through here, which
// is exactly the seam that gets swapped for real Firebase calls later —
// each service function keeps its signature, only the implementation
// underneath changes.
// ---------------------------------------------------------------------------
import type {
  WorkerProfile,
  VendorProfile,
  CateringEvent,
  Application,
  Review,
  AppNotification,
  Conversation,
  ChatMessage,
} from "../types";
import { USE_MOCK_DATA } from "../config/appConfig";
import {
  WORKERS,
  VENDORS,
  ALL_EVENTS,
  APPLICATIONS,
  REVIEWS,
  NOTIFICATIONS,
  CONVERSATIONS,
  MESSAGES,
} from "../data/dev/mockSeed";

const PREFIX = "caterconnect:v1:";
const SEED_FLAG = `${PREFIX}seeded`;

type Collections = {
  workers: WorkerProfile[];
  vendors: VendorProfile[];
  events: CateringEvent[];
  applications: Application[];
  reviews: Review[];
  notifications: AppNotification[];
  conversations: Conversation[];
  messages: ChatMessage[];
};

function key(name: keyof Collections): string {
  return `${PREFIX}${name}`;
}

function readRaw<T>(name: keyof Collections, fallback: T): T {
  try {
    const raw = localStorage.getItem(key(name));
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeRaw<T>(name: keyof Collections, value: T): void {
  try {
    localStorage.setItem(key(name), JSON.stringify(value));
  } catch {
    // storage unavailable (private browsing etc.) — fail silently, demo
    // still works in-memory for the current session via re-seed.
  }
}

const EMPTY: Collections = {
  workers: [],
  vendors: [],
  events: [],
  applications: [],
  reviews: [],
  notifications: [],
  conversations: [],
  messages: [],
};

/** The development seed. Only ever read when USE_MOCK_DATA is true. */
function devSeed(): Collections {
  return {
    workers: WORKERS,
    vendors: VENDORS,
    events: ALL_EVENTS,
    applications: APPLICATIONS,
    reviews: REVIEWS,
    notifications: NOTIFICATIONS,
    conversations: CONVERSATIONS,
    messages: MESSAGES,
  };
}

/**
 * Baseline contents of the store on a first run.
 *
 * In mock mode this is the development seed. In every other mode it is empty —
 * a real deployment starts with no workers, no vendors and no events, and fills
 * up only as people actually register and publish.
 */
function baseline(): Collections {
  return USE_MOCK_DATA ? devSeed() : EMPTY;
}

function ensureSeeded(): void {
  if (localStorage.getItem(SEED_FLAG)) return;
  const base = baseline();
  (Object.keys(base) as (keyof Collections)[]).forEach((name) => {
    writeRaw(name, base[name]);
  });
  localStorage.setItem(SEED_FLAG, "1");
}

ensureSeeded();

export function getCollection<K extends keyof Collections>(name: K): Collections[K] {
  return readRaw(name, baseline()[name]);
}

export function setCollection<K extends keyof Collections>(name: K, value: Collections[K]): void {
  writeRaw(name, value);
}

/**
 * Wipe the local store and re-apply the current mode's baseline.
 * In mock mode that restores the development seed; otherwise it empties the app.
 */
export function resetDemoData(): void {
  localStorage.removeItem(SEED_FLAG);
  (Object.keys(EMPTY) as (keyof Collections)[]).forEach((k) => localStorage.removeItem(key(k)));
  ensureSeeded();
}

export function delay(ms = 350): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function newId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}
