import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarPlus, Plus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Tabs } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { formatDate, formatINR, countdownLabel } from "../../utils/format";
import * as eventService from "../../services/eventService";

type Tab = "active" | "completed";

export function VendorEventsPage() {
  useDocumentTitle("My events");
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>("active");

  const { data, loading, error, reload } = useAsync(() => eventService.listVendorEvents(user!.id), [user!.id]);
  const events = data ?? [];
  const active = events.filter((e) => ["open", "filling", "full", "in-progress"].includes(e.status));
  const completed = events.filter((e) => ["completed", "cancelled"].includes(e.status));
  const visible = tab === "active" ? active : completed;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">My events</h1>
          <p className="mt-1 text-ink-soft">Track staffing progress and manage applicants.</p>
        </div>
        <Link to="/vendor/events/new" className="btn-primary"><Plus size={16} />Create event</Link>
      </header>

      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { value: "active", label: "Active", count: active.length },
          { value: "completed", label: "Completed", count: completed.length },
        ]}
      />

      {loading ? (
        <RowSkeletonList count={4} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<CalendarPlus size={22} />}
          title={tab === "active" ? "No active events" : "No completed events yet"}
          description={
            tab === "active"
              ? "Post an event and nearby workers can start applying straight away."
              : "Events you've closed out appear here with their final crew."
          }
          action={tab === "active" ? <Link to="/vendor/events/new" className="btn-primary">Create event</Link> : undefined}
        />
      ) : (
        <ul className="space-y-3">
          {visible.map((event) => {
            const remaining = Math.max(0, event.workersRequired - event.workersSelected);
            return (
              <li key={event.id}>
                <article className="card-hover p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-forest-500">{event.category}</p>
                      <h2 className="mt-1 font-display font-bold">
                        <Link to={`/vendor/events/${event.id}`} className="hover:text-forest-500">{event.title}</Link>
                      </h2>
                      <p className="mt-1 text-sm text-ink-soft">
                        {event.location} · {formatDate(event.date)} · {formatINR(event.paymentPerWorker)} per worker
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      {event.status === "completed" ? (
                        <Badge tone="info">Completed</Badge>
                      ) : remaining > 0 ? (
                        <Badge tone="warning">{remaining} needed</Badge>
                      ) : (
                        <Badge tone="success">Fully staffed</Badge>
                      )}
                      {event.status !== "completed" && <span className="text-xs text-ink-faint">{countdownLabel(event.date)}</span>}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                    <ProgressBar progress={event.workersSelected / event.workersRequired} className="flex-1" />
                    <span className="shrink-0 text-xs text-ink-faint">
                      {event.workersSelected}/{event.workersRequired} confirmed · {event.applicantsCount} applied
                    </span>
                    <Link to={`/vendor/events/${event.id}`} className="btn-secondary shrink-0">Manage</Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
