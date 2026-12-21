import type { ChatMessage, Conversation } from "../types";
import { getCollection, setCollection, delay, newId } from "./db";

export async function listConversations(userId: string): Promise<Conversation[]> {
  await delay(300);
  return getCollection("conversations")
    .filter((c) => c.participantIds.includes(userId))
    .sort((a, b) => new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime());
}

export async function getMessages(conversationId: string): Promise<ChatMessage[]> {
  await delay(250);
  return getCollection("messages")
    .filter((m) => m.conversationId === conversationId)
    .sort((a, b) => new Date(a.sentAt).getTime() - new Date(b.sentAt).getTime());
}

export async function sendMessage(conversationId: string, senderId: string, text: string): Promise<ChatMessage> {
  await delay(200);
  const message: ChatMessage = {
    id: newId("m"),
    conversationId,
    senderId,
    text,
    sentAt: new Date().toISOString(),
  };
  setCollection("messages", [...getCollection("messages"), message]);

  const convos = getCollection("conversations");
  const idx = convos.findIndex((c) => c.id === conversationId);
  if (idx !== -1) {
    const c = convos[idx];
    const other = c.participantIds.find((id) => id !== senderId)!;
    const next = [...convos];
    next[idx] = { ...c, lastMessage: text, lastMessageAt: message.sentAt, unreadFor: [other] };
    setCollection("conversations", next);
  }
  return message;
}

export async function markConversationRead(conversationId: string, userId: string): Promise<void> {
  const convos = getCollection("conversations");
  const idx = convos.findIndex((c) => c.id === conversationId);
  if (idx === -1) return;
  const next = [...convos];
  next[idx] = { ...next[idx], unreadFor: next[idx].unreadFor.filter((id) => id !== userId) };
  setCollection("conversations", next);
}
