import type { AppNotification } from "../types";
import { getCollection, setCollection, delay } from "./db";

export async function listForUser(userId: string): Promise<AppNotification[]> {
  await delay(250);
  return getCollection("notifications")
    .filter((n) => n.userId === userId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function unreadCount(userId: string): Promise<number> {
  await delay(80);
  return getCollection("notifications").filter((n) => n.userId === userId && !n.read).length;
}

export async function markRead(id: string): Promise<void> {
  const list = getCollection("notifications");
  const idx = list.findIndex((n) => n.id === id);
  if (idx === -1) return;
  const next = [...list];
  next[idx] = { ...next[idx], read: true };
  setCollection("notifications", next);
}

export async function markAllRead(userId: string): Promise<void> {
  const list = getCollection("notifications");
  const next = list.map((n) => (n.userId === userId ? { ...n, read: true } : n));
  setCollection("notifications", next);
}
