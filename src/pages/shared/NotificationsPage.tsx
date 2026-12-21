import { Link } from "react-router-dom";
import { Bell, CheckCircle2, XCircle, MapPin, Clock, Star, TrendingUp, MessageSquare, CalendarX, UserPlus, CheckCheck } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { timeAgo } from "../../utils/format";
import * as notificationService from "../../services/notificationService";
import type { NotificationType } from "../../types";
import { cn } from "../../utils/cn";

const ICONS: Record<NotificationType, { icon: typeof Bell; tone: string }> = {
  "application-accepted": { icon: CheckCircle2, tone: "bg-forest-50 text-forest-500" },
  "application-rejected": { icon: XCircle, tone: "bg-rose-500/10 text-rose-500" },
  "new-event-nearby": { icon: MapPin, tone: "bg-forest-50 text-forest-500" },
  "event-reminder": { icon: Clock, tone: "bg-marigold-50 text-marigold-500" },
  "review-received": { icon: Star, tone: "bg-marigold-50 text-marigold-500" },
  "level-up": { icon: TrendingUp, tone: "bg-forest-50 text-forest-500" },
  "new-message": { icon: MessageSquare, tone: "bg-line2 text-ink-soft" },
  "event-cancelled": { icon: CalendarX, tone: "bg-rose-500/10 text-rose-500" },
  "new-applicant": { icon: UserPlus, tone: "bg-forest-50 text-forest-500" },
};

export function NotificationsPage() {
  useDocumentTitle("Notifications");
  const { user } = useAuth();

  const { data, loading, error, reload } = useAsync(() => notificationService.listForUser(user!.id), [user!.id]);
  const notifications = data ?? [];
  const unread = notifications.filter((n) => !n.read).length;

  const markAll = async () => {
    await notificationService.markAllRead(user!.id);
    reload();
  };

  const onOpen = async (id: string) => {
    await notificationService.markRead(id);
    reload();
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Notifications</h1>
          <p className="mt-1 text-ink-soft">
            {unread > 0 ? `${unread} unread` : "You're all caught up."}
          </p>
        </div>
        {unread > 0 && (
          <button onClick={markAll} className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-500 hover:text-forest-600">
            <CheckCheck size={15} />
            Mark all as read
          </button>
        )}
      </header>

      {loading ? (
        <RowSkeletonList count={5} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : notifications.length === 0 ? (
        <EmptyState
          icon={<Bell size={22} />}
          title="Nothing yet"
          description="Application decisions, event reminders, new reviews and messages land here."
        />
      ) : (
        <ul className="card divide-y divide-line overflow-hidden">
          {notifications.map((n) => {
            const { icon: Icon, tone } = ICONS[n.type];
            const body = (
              <div className={cn("flex gap-3.5 p-4 transition-colors", !n.read && "bg-forest-50/40", n.link && "hover:bg-canvas")}>
                <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", tone)}>
                  <Icon size={17} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className={cn("font-medium", n.read ? "text-ink-soft" : "text-ink")}>{n.title}</p>
                    <span className="shrink-0 text-xs text-ink-faint">{timeAgo(n.createdAt)}</span>
                  </div>
                  <p className="mt-0.5 text-sm text-ink-soft">{n.body}</p>
                </div>
                {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-forest-500" />}
              </div>
            );

            return (
              <li key={n.id}>
                {n.link ? (
                  <Link to={n.link} onClick={() => onOpen(n.id)} className="block">{body}</Link>
                ) : (
                  <button onClick={() => onOpen(n.id)} className="block w-full text-left">{body}</button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
