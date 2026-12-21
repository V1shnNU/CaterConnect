import type { CateringEvent, LevelNumber } from "../types";
import { getCollection, setCollection, delay, newId } from "./db";

export interface EventFilters {
  location?: string;
  category?: string;
  minPayment?: number;
  maxDurationHours?: number;
  minLevel?: LevelNumber;
  query?: string;
  status?: CateringEvent["status"][];
}

export type EventSort = "nearest" | "payment" | "latest" | "best-match";

function durationHours(e: CateringEvent): number {
  const [sh, sm] = e.startTime.split(":").map(Number);
  const [eh, em] = e.endTime.split(":").map(Number);
  return (eh * 60 + em - (sh * 60 + sm)) / 60;
}

export async function listEvents(filters: EventFilters = {}, sort: EventSort = "latest"): Promise<CateringEvent[]> {
  await delay(400);
  let list = getCollection("events");
  const openStatuses: CateringEvent["status"][] = filters.status ?? ["open", "filling"];
  list = list.filter((e) => openStatuses.includes(e.status));
  if (filters.location) list = list.filter((e) => e.location === filters.location);
  if (filters.category) list = list.filter((e) => e.category === filters.category);
  if (filters.minPayment) list = list.filter((e) => e.paymentPerWorker >= filters.minPayment!);
  if (filters.minLevel) list = list.filter((e) => e.minLevel <= filters.minLevel!);
  if (filters.maxDurationHours) list = list.filter((e) => durationHours(e) <= filters.maxDurationHours!);
  if (filters.query) {
    const q = filters.query.toLowerCase();
    list = list.filter((e) => e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q) || e.category.toLowerCase().includes(q));
  }

  const sorted = [...list];
  switch (sort) {
    case "nearest":
      sorted.sort((a, b) => (a.distanceKm ?? 999) - (b.distanceKm ?? 999));
      break;
    case "payment":
      sorted.sort((a, b) => b.paymentPerWorker - a.paymentPerWorker);
      break;
    case "best-match":
      sorted.sort((a, b) => (b.workersRequired - b.workersSelected) - (a.workersRequired - a.workersSelected));
      break;
    case "latest":
    default:
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
  return sorted;
}

export async function getEvent(id: string): Promise<CateringEvent | undefined> {
  await delay(200);
  return getCollection("events").find((e) => e.id === id);
}

export async function listVendorEvents(vendorId: string): Promise<CateringEvent[]> {
  await delay(300);
  return getCollection("events")
    .filter((e) => e.vendorId === vendorId)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export type NewEventInput = Omit<
  CateringEvent,
  "id" | "workersSelected" | "applicantsCount" | "status" | "createdAt" | "vendorRating"
>;

export async function createEvent(input: NewEventInput, vendorRating: number): Promise<CateringEvent> {
  await delay(500);
  const event: CateringEvent = {
    ...input,
    id: newId("e"),
    workersSelected: 0,
    applicantsCount: 0,
    status: "open",
    createdAt: new Date().toISOString().slice(0, 10),
    vendorRating,
  };
  setCollection("events", [event, ...getCollection("events")]);
  return event;
}

export async function closeEvent(id: string): Promise<CateringEvent> {
  await delay(300);
  const events = getCollection("events");
  const idx = events.findIndex((e) => e.id === id);
  if (idx === -1) throw new Error("Event not found");
  const updated: CateringEvent = { ...events[idx], status: "completed" };
  const next = [...events];
  next[idx] = updated;
  setCollection("events", next);
  return updated;
}
