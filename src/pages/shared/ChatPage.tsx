import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageSquare, Send, Paperclip, ArrowLeft, Search } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useToast } from "../../context/ToastContext";
import { Avatar } from "../../components/ui/Avatar";
import { EmptyState } from "../../components/ui/EmptyState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { timeAgo } from "../../utils/format";
import * as messageService from "../../services/messageService";
import { getCollection } from "../../services/db";
import type { ChatMessage, Conversation } from "../../types";
import { cn } from "../../utils/cn";

/** Resolves a participant id to a display name from the live store. */
function nameFor(id: string): string {
  const worker = getCollection("workers").find((w) => w.id === id);
  if (worker) return worker.name;
  const vendor = getCollection("vendors").find((v) => v.id === id);
  if (vendor) return vendor.businessName;
  return "Unknown";
}

// Mock presence: stable per-id so it doesn't flicker between renders.
function isOnline(id: string): boolean {
  return id.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % 3 !== 0;
}

function clockTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
}

export function ChatPage() {
  useDocumentTitle("Messages");
  const { user } = useAuth();
  const toast = useToast();

  const [activeId, setActiveId] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [loadingThread, setLoadingThread] = useState(false);
  const [query, setQuery] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const { data, loading } = useAsync(() => messageService.listConversations(user!.id), [user!.id]);
  const conversations = data ?? [];

  useEffect(() => {
    if (!activeId && conversations.length > 0 && window.innerWidth >= 1024) {
      setActiveId(conversations[0].id);
    }
  }, [conversations, activeId]);

  useEffect(() => {
    if (!activeId) return;
    setLoadingThread(true);
    messageService.getMessages(activeId).then((m) => {
      setMessages(m);
      setLoadingThread(false);
      messageService.markConversationRead(activeId, user!.id);
    });
  }, [activeId, user]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const active = conversations.find((c) => c.id === activeId) ?? null;
  const otherId = active?.participantIds.find((p) => p !== user!.id) ?? "";

  const visible = conversations.filter((c) => {
    if (!query) return true;
    const other = nameFor(c.participantIds.find((p) => p !== user!.id) ?? "");
    return other.toLowerCase().includes(query.toLowerCase()) || (c.eventTitle ?? "").toLowerCase().includes(query.toLowerCase());
  });

  const send = async (e: FormEvent) => {
    e.preventDefault();
    if (!draft.trim() || !activeId) return;
    const text = draft.trim();
    setDraft("");
    const message = await messageService.sendMessage(activeId, user!.id, text);
    setMessages((prev) => [...prev, message]);
  };

  return (
    <div className="mx-auto max-w-6xl">
      <header className="mb-5">
        <h1 className="font-display text-2xl font-bold tracking-tight">Messages</h1>
        <p className="mt-1 text-ink-soft">One thread per event, so call times and instructions stay in one place.</p>
      </header>

      <div className="card overflow-hidden lg:grid lg:h-[calc(100vh-14rem)] lg:grid-cols-[19rem_1fr]">
        {/* Conversation list */}
        <div className={cn("flex flex-col border-line lg:border-r", active && "hidden lg:flex")}>
          <div className="border-b border-line p-3">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} className="input py-2 pl-9 text-sm" placeholder="Search conversations" aria-label="Search conversations" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {loading ? (
              <div className="p-3"><RowSkeletonList count={4} /></div>
            ) : visible.length === 0 ? (
              <div className="p-6 text-center text-sm text-ink-soft">
                {query ? "No conversations match that search." : "No conversations yet. Messaging opens once you're on a crew together."}
              </div>
            ) : (
              <ul>
                {visible.map((c) => {
                  const other = c.participantIds.find((p) => p !== user!.id)!;
                  const unread = c.unreadFor.includes(user!.id);
                  return (
                    <li key={c.id}>
                      <button
                        onClick={() => setActiveId(c.id)}
                        className={cn(
                          "flex w-full items-start gap-3 border-b border-line p-3.5 text-left transition-colors",
                          activeId === c.id ? "bg-forest-50" : "hover:bg-canvas"
                        )}
                      >
                        <span className="relative">
                          <Avatar name={nameFor(other)} size={40} />
                          {isOnline(other) && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-forest-500" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="flex items-baseline justify-between gap-2">
                            <span className="truncate font-medium text-ink">{nameFor(other)}</span>
                            <span className="shrink-0 text-xs text-ink-faint">{timeAgo(c.lastMessageAt)}</span>
                          </span>
                          {c.eventTitle && <span className="mt-0.5 block truncate text-xs text-forest-500">{c.eventTitle}</span>}
                          <span className={cn("mt-0.5 block truncate text-sm", unread ? "font-medium text-ink" : "text-ink-soft")}>
                            {c.lastMessage}
                          </span>
                        </span>
                        {unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-forest-500" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        {/* Thread */}
        {!active ? (
          <div className="hidden items-center justify-center p-10 lg:flex">
            <EmptyState
              icon={<MessageSquare size={22} />}
              title="Pick a conversation"
              description="Choose a thread on the left to read and reply."
              className="border-0 shadow-none"
            />
          </div>
        ) : (
          <ThreadView
            conversation={active}
            otherId={otherId}
            messages={messages}
            loading={loadingThread}
            currentUserId={user!.id}
            draft={draft}
            setDraft={setDraft}
            onSend={send}
            onBack={() => setActiveId(null)}
            onAttach={() => toast.show("File attachments arrive with storage integration.", "info")}
            endRef={endRef}
          />
        )}
      </div>
    </div>
  );
}

function ThreadView({
  conversation, otherId, messages, loading, currentUserId, draft, setDraft, onSend, onBack, onAttach, endRef,
}: {
  conversation: Conversation;
  otherId: string;
  messages: ChatMessage[];
  loading: boolean;
  currentUserId: string;
  draft: string;
  setDraft: (v: string) => void;
  onSend: (e: FormEvent) => void;
  onBack: () => void;
  onAttach: () => void;
  endRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="flex h-[calc(100vh-16rem)] flex-col lg:h-auto">
      <div className="flex items-center gap-3 border-b border-line p-3.5">
        <button onClick={onBack} className="rounded-md p-1 text-ink-soft hover:bg-line2 lg:hidden" aria-label="Back to conversations">
          <ArrowLeft size={18} />
        </button>
        <span className="relative">
          <Avatar name={nameFor(otherId)} size={38} />
          {isOnline(otherId) && <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-forest-500" />}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display font-semibold text-ink">{nameFor(otherId)}</p>
          <p className="truncate text-xs text-ink-soft">
            {isOnline(otherId) ? "Online" : "Offline"}
            {conversation.eventTitle && ` · ${conversation.eventTitle}`}
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto bg-canvas p-4">
        {loading ? (
          <div className="space-y-3">
            <div className="skeleton h-12 w-2/3" />
            <div className="skeleton ml-auto h-12 w-1/2" />
            <div className="skeleton h-12 w-3/5" />
          </div>
        ) : messages.length === 0 ? (
          <p className="py-10 text-center text-sm text-ink-soft">No messages yet. Say hello.</p>
        ) : (
          messages.map((m) => {
            const mine = m.senderId === currentUserId;
            return (
              <div key={m.id} className={cn("flex", mine ? "justify-end" : "justify-start")}>
                <div className={cn("max-w-[78%] rounded-lg px-3.5 py-2.5", mine ? "bg-forest-500 text-white" : "border border-line bg-white text-ink")}>
                  <p className="text-sm leading-relaxed">{m.text}</p>
                  <p className={cn("mt-1 text-[11px]", mine ? "text-forest-100" : "text-ink-faint")}>{clockTime(m.sentAt)}</p>
                </div>
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={onSend} className="flex items-center gap-2 border-t border-line p-3">
        <button type="button" onClick={onAttach} className="rounded-md p-2 text-ink-faint hover:bg-line2 hover:text-ink" aria-label="Attach a file">
          <Paperclip size={18} />
        </button>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} className="input flex-1 py-2.5" placeholder="Write a message" aria-label="Message" />
        <button type="submit" disabled={!draft.trim()} className="btn-primary px-3 py-2.5 disabled:opacity-40" aria-label="Send message">
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
