import type { WorkerProfile, VendorProfile } from "../types";
import { getCollection, setCollection, delay } from "./db";

export interface WorkerSearchFilters {
  location?: string;
  minLevel?: number;
  minRating?: number;
  skills?: string[];
  query?: string;
}

export async function getWorker(id: string): Promise<WorkerProfile | undefined> {
  await delay(150);
  return getCollection("workers").find((w) => w.id === id);
}

export async function getVendor(id: string): Promise<VendorProfile | undefined> {
  await delay(150);
  return getCollection("vendors").find((v) => v.id === id);
}

export async function listWorkers(filters: WorkerSearchFilters = {}): Promise<WorkerProfile[]> {
  await delay(300);
  let list = getCollection("workers");
  if (filters.location) list = list.filter((w) => w.location === filters.location);
  if (filters.minLevel) list = list.filter((w) => w.level >= filters.minLevel!);
  if (filters.minRating) list = list.filter((w) => w.rating >= filters.minRating!);
  if (filters.skills?.length) list = list.filter((w) => filters.skills!.every((s) => w.skills.includes(s)));
  if (filters.query) {
    const q = filters.query.toLowerCase();
    list = list.filter((w) => w.name.toLowerCase().includes(q) || w.skills.some((s) => s.toLowerCase().includes(q)));
  }
  return [...list].sort((a, b) => b.rating - a.rating);
}

export async function updateWorker(id: string, patch: Partial<WorkerProfile>): Promise<WorkerProfile> {
  await delay(250);
  const workers = getCollection("workers");
  const idx = workers.findIndex((w) => w.id === id);
  if (idx === -1) throw new Error("Worker not found");
  const updated = { ...workers[idx], ...patch } as WorkerProfile;
  const next = [...workers];
  next[idx] = updated;
  setCollection("workers", next);
  return updated;
}

export async function updateVendor(id: string, patch: Partial<VendorProfile>): Promise<VendorProfile> {
  await delay(250);
  const vendors = getCollection("vendors");
  const idx = vendors.findIndex((v) => v.id === id);
  if (idx === -1) throw new Error("Vendor not found");
  const updated = { ...vendors[idx], ...patch } as VendorProfile;
  const next = [...vendors];
  next[idx] = updated;
  setCollection("vendors", next);
  return updated;
}

export async function createWorker(worker: WorkerProfile): Promise<WorkerProfile> {
  await delay(300);
  setCollection("workers", [...getCollection("workers"), worker]);
  return worker;
}

export async function createVendor(vendor: VendorProfile): Promise<VendorProfile> {
  await delay(300);
  setCollection("vendors", [...getCollection("vendors"), vendor]);
  return vendor;
}
