import type { Review, ReviewScores } from "../types";
import { getCollection, setCollection, delay, newId } from "./db";
import { evaluateLevel, signalsFor } from "../utils/reputation";

export async function listForWorker(workerId: string): Promise<Review[]> {
  await delay(300);
  return getCollection("reviews")
    .filter((r) => r.toId === workerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export interface NewReviewInput {
  eventId: string;
  eventTitle: string;
  fromId: string;
  fromName: string;
  toId: string;
  scores: ReviewScores;
  comment?: string;
}

export async function submitReview(input: NewReviewInput): Promise<Review> {
  await delay(400);
  const review: Review = {
    ...input,
    id: newId("r"),
    verified: true,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  setCollection("reviews", [review, ...getCollection("reviews")]);

  // Roll the new rating into the worker's average, bump their completed count,
  // then re-derive their level from the updated signals. Level is never set by
  // hand anywhere — it is always whatever the reputation engine says it is.
  const workers = getCollection("workers");
  const idx = workers.findIndex((w) => w.id === input.toId);
  if (idx !== -1) {
    const w = workers[idx];
    const priorTotal = w.rating * w.eventsCompleted;
    const eventsCompleted = w.eventsCompleted + 1;
    const rating = Math.round(((priorTotal + input.scores.overall) / eventsCompleted) * 10) / 10;
    const updated = { ...w, rating, eventsCompleted };
    const next = [...workers];
    next[idx] = { ...updated, level: evaluateLevel(signalsFor(updated)) };
    setCollection("workers", next);
  }
  return review;
}

export async function reportReview(reviewId: string): Promise<void> {
  await delay(250);
  const reviews = getCollection("reviews");
  const idx = reviews.findIndex((r) => r.id === reviewId);
  if (idx === -1) return;
  const next = [...reviews];
  next[idx] = { ...next[idx], reported: true };
  setCollection("reviews", next);
}
