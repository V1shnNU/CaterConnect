import type { AppUser, Role } from "../types";
import { getCollection, delay } from "./db";
import { DEMO_WORKER_ID, DEMO_VENDOR_ID } from "../data/dev/mockSeed";
import { DEMO_LOGIN_ENABLED } from "../config/appConfig";

const SESSION_KEY = "caterconnect:v1:session";

export async function getCurrentUser(): Promise<AppUser | null> {
  await delay(150);
  const id = localStorage.getItem(SESSION_KEY);
  if (!id) return null;
  return findUser(id);
}

function findUser(id: string): AppUser | null {
  const worker = getCollection("workers").find((w) => w.id === id);
  if (worker) return worker;
  const vendor = getCollection("vendors").find((v) => v.id === id);
  if (vendor) return vendor;
  return null;
}

export async function loginWithEmail(email: string): Promise<AppUser> {
  await delay(500);
  const worker = getCollection("workers").find((w) => w.email.toLowerCase() === email.toLowerCase());
  if (worker) {
    localStorage.setItem(SESSION_KEY, worker.id);
    return worker;
  }
  const vendor = getCollection("vendors").find((v) => v.email.toLowerCase() === email.toLowerCase());
  if (vendor) {
    localStorage.setItem(SESSION_KEY, vendor.id);
    return vendor;
  }
  throw new Error("We couldn't find an account with that email. Try the demo accounts below, or create a new one.");
}

/**
 * Signs in as one of the seeded development accounts.
 * Only available in mock mode — there are no demo accounts in a real deployment.
 */
export async function loginAsDemo(role: "worker" | "vendor"): Promise<AppUser> {
  if (!DEMO_LOGIN_ENABLED) {
    throw new Error("Demo accounts are not available in this environment.");
  }
  await delay(400);
  const id = role === "worker" ? DEMO_WORKER_ID : DEMO_VENDOR_ID;
  localStorage.setItem(SESSION_KEY, id);
  const user = findUser(id);
  if (!user) throw new Error("Demo account unavailable.");
  return user;
}

export function setSession(userId: string): void {
  localStorage.setItem(SESSION_KEY, userId);
}

export async function logout(): Promise<void> {
  await delay(150);
  localStorage.removeItem(SESSION_KEY);
}

export function roleHome(role: Role): string {
  if (role === "worker") return "/worker/dashboard";
  if (role === "vendor") return "/vendor/dashboard";
  return "/admin";
}
