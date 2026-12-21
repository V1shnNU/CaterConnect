import type { Application, ApplicationStatus, WorkerProfile } from "../types";
import { getCollection, setCollection, delay, newId } from "./db";

export async function listByWorker(workerId: string): Promise<Application[]> {
  await delay(300);
  return getCollection("applications")
    .filter((a) => a.workerId === workerId)
    .sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());
}

export async function listByEvent(eventId: string): Promise<Application[]> {
  await delay(300);
  return getCollection("applications").filter((a) => a.eventId === eventId);
}

export interface ApplicantView {
  application: Application;
  worker: WorkerProfile;
}

export async function listApplicantsForEvent(eventId: string): Promise<ApplicantView[]> {
  await delay(350);
  const apps = getCollection("applications").filter((a) => a.eventId === eventId);
  const workers = getCollection("workers");
  return apps
    .map((application) => {
      const worker = workers.find((w) => w.id === application.workerId);
      return worker ? { application, worker } : null;
    })
    .filter((v): v is ApplicantView => v !== null);
}

export async function hasApplied(eventId: string, workerId: string): Promise<Application | undefined> {
  await delay(120);
  return getCollection("applications").find((a) => a.eventId === eventId && a.workerId === workerId);
}

export async function apply(eventId: string, workerId: string): Promise<Application> {
  await delay(400);
  const application: Application = {
    id: newId("a"),
    eventId,
    workerId,
    status: "pending",
    appliedAt: new Date().toISOString().slice(0, 10),
  };
  setCollection("applications", [application, ...getCollection("applications")]);

  const events = getCollection("events");
  const idx = events.findIndex((e) => e.id === eventId);
  if (idx !== -1) {
    const next = [...events];
    next[idx] = { ...next[idx], applicantsCount: next[idx].applicantsCount + 1 };
    setCollection("events", next);
  }
  return application;
}

export async function respondToApplication(applicationId: string, status: Extract<ApplicationStatus, "accepted" | "rejected">): Promise<Application> {
  await delay(350);
  const apps = getCollection("applications");
  const idx = apps.findIndex((a) => a.id === applicationId);
  if (idx === -1) throw new Error("Application not found");
  const updated: Application = { ...apps[idx], status, respondedAt: new Date().toISOString().slice(0, 10) };
  const next = [...apps];
  next[idx] = updated;
  setCollection("applications", next);

  if (status === "accepted") {
    const events = getCollection("events");
    const eIdx = events.findIndex((e) => e.id === updated.eventId);
    if (eIdx !== -1) {
      const ev = events[eIdx];
      const workersSelected = ev.workersSelected + 1;
      const nextEvents = [...events];
      nextEvents[eIdx] = { ...ev, workersSelected, status: workersSelected >= ev.workersRequired ? "full" : "filling" };
      setCollection("events", nextEvents);
    }
  }
  return updated;
}
