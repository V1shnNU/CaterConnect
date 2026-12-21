import { Link } from "react-router-dom";
import { CalendarClock, MapPin, Clock, Users, MessageSquare } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { Badge } from "../../components/ui/Badge";
import { formatINR, formatDate, formatTimeRange, countdownLabel, daysUntil } from "../../utils/format";
import * as applicationService from "../../services/applicationService";
import * as eventService from "../../services/eventService";
import type { Application, CateringEvent } from "../../types";

export function UpcomingEventsPage() {
  useDocumentTitle("Upcoming events");
  const { user } = useAuth();

  const { data, loading, error, reload } = useAsync(async () => {
    const applications = (await applicationService.listByWorker(user!.id)).filter((a) => a.status === "accepted");
    const events = await Promise.all(applications.map((a) => eventService.getEvent(a.eventId)));
    return applications
      .map((application, i) => ({ application, event: events[i] }))
      .filter((p): p is { application: Application; event: CateringEvent } => !!p.event)
      .sort((a, b) => new Date(a.event.date).getTime() - new Date(b.event.date).getTime());
  }, [user!.id]);

  const pairs = data ?? [];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header>
        <h1 className="font-display text-2xl font-bold tracking-tight">Upcoming events</h1>
        <p className="mt-1 text-ink-soft">Crews you've been accepted onto, soonest first.</p>
      </header>

      {loading ? (
        <RowSkeletonList count={3} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : pairs.length === 0 ? (
        <EmptyState
          icon={<CalendarClock size={22} />}
          title="No events booked"
          description="When a vendor accepts your application, the event lands here with its countdown, crew size and vendor chat."
          action={<Link to="/worker/events" className="btn-primary">Find events</Link>}
        />
      ) : (
        <ul className="space-y-4">
          {pairs.map(({ application, event }) => {
            const days = daysUntil(event.date);
            const isPast = days < 0;
            return (
              <li key={application.id}>
                <article className="card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-forest-500">{event.category}</p>
                      <h2 className="mt-1 font-display text-lg font-bold">
                        <Link to={`/events/${event.id}`} className="hover:text-forest-500">{event.title}</Link>
                      </h2>
                      <p className="mt-1 text-sm text-ink-soft">{event.vendorName}</p>
                    </div>
                    {isPast ? (
                      <Badge tone="info">Awaiting vendor close-out</Badge>
                    ) : (
                      <span className="rounded-full bg-forest-50 px-3 py-1.5 font-display text-sm font-bold text-forest-600">
                        {countdownLabel(event.date)}
                      </span>
                    )}
                  </div>

                  <dl className="mt-4 grid grid-cols-2 gap-4 border-y border-line py-4 text-sm sm:grid-cols-4">
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs text-ink-faint"><MapPin size={12} />Location</dt>
                      <dd className="mt-0.5 font-medium">{event.location}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs text-ink-faint"><Clock size={12} />Time</dt>
                      <dd className="mt-0.5 font-medium">{formatTimeRange(event.startTime, event.endTime)}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1.5 text-xs text-ink-faint"><Users size={12} />Crew</dt>
                      <dd className="mt-0.5 font-medium">{event.workersSelected} of {event.workersRequired}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-faint">Payment</dt>
                      <dd className="mt-0.5 font-medium">{formatINR(event.paymentPerWorker)}</dd>
                    </div>
                  </dl>

                  <p className="mt-3 text-sm text-ink-soft">{formatDate(event.date, { weekday: "long" })} · {event.address}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link to="/worker/chat" className="btn-secondary"><MessageSquare size={15} />Open chat</Link>
                    <Link to={`/events/${event.id}`} className="btn-ghost">View event</Link>
                  </div>

                  {isPast && (
                    <p className="mt-4 rounded-md bg-canvas px-3.5 py-3 text-sm text-ink-soft">
                      This event has passed. Once the vendor closes it out and leaves a review, it moves to your work history and counts toward your level.
                    </p>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
