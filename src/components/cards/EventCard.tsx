import { Link } from "react-router-dom";
import { MapPin, Calendar, Clock, Users, Navigation } from "lucide-react";
import type { CateringEvent } from "../../types";
import { formatINR, formatDate, formatTimeRange } from "../../utils/format";
import { Badge } from "../ui/Badge";
import { cn } from "../../utils/cn";

interface EventCardProps {
  event: CateringEvent;
  to?: string;
  actionLabel?: string;
  className?: string;
}

export function EventCard({ event, to, actionLabel = "View details", className }: EventCardProps) {
  const remaining = Math.max(0, event.workersRequired - event.workersSelected);
  const href = to ?? `/events/${event.id}`;

  return (
    <article className={cn("card-hover flex flex-col p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="text-sm font-semibold text-forest-500">{event.category}</span>
        {remaining <= 3 && remaining > 0 && <Badge tone="warning">{remaining} spots left</Badge>}
        {remaining === 0 && <Badge tone="neutral">Full</Badge>}
      </div>

      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink">
        <Link to={href} className="hover:text-forest-500 transition-colors">{event.title}</Link>
      </h3>

      <dl className="mt-3 grid gap-2 text-sm text-ink-soft">
        <div className="flex items-center gap-2">
          <MapPin size={15} className="shrink-0 text-ink-faint" />
          <dd>
            {event.location}
            {event.distanceKm !== undefined && <span className="text-ink-faint"> · {event.distanceKm} km away</span>}
          </dd>
        </div>
        <div className="flex items-center gap-2">
          <Calendar size={15} className="shrink-0 text-ink-faint" />
          <dd>{formatDate(event.date, { weekday: "short" })}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Clock size={15} className="shrink-0 text-ink-faint" />
          <dd>{formatTimeRange(event.startTime, event.endTime)}</dd>
        </div>
        <div className="flex items-center gap-2">
          <Users size={15} className="shrink-0 text-ink-faint" />
          <dd>
            {event.workersSelected} of {event.workersRequired} workers selected
          </dd>
        </div>
      </dl>

      <div className="mt-4 flex items-end justify-between gap-3 border-t border-line pt-4">
        <div>
          <p className="font-display text-xl font-bold text-ink">{formatINR(event.paymentPerWorker)}</p>
          <p className="text-xs text-ink-faint">per worker · Level {event.minLevel}+</p>
        </div>
        <Link to={href} className="btn-secondary">{actionLabel}</Link>
      </div>
    </article>
  );
}

/** Compact variant used on dashboards and the landing hero. */
export function EventCardCompact({ event, to }: { event: CateringEvent; to?: string }) {
  return (
    <Link to={to ?? `/events/${event.id}`} className="card-hover block p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-forest-500">{event.category}</p>
          <p className="mt-1 truncate font-display font-semibold text-ink">{event.title}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink-soft">
            <Navigation size={13} className="text-ink-faint" />
            {event.location} · {formatDate(event.date, { year: undefined })}
          </p>
        </div>
        <p className="shrink-0 font-display font-bold text-ink">{formatINR(event.paymentPerWorker)}</p>
      </div>
    </Link>
  );
}
