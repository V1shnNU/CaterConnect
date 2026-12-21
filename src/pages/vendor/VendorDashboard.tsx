import { Link } from "react-router-dom";
import { CalendarRange, Users, FileStack, CheckCircle2, Star, Plus, Search, CalendarPlus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { StatTile } from "../../components/ui/StatTile";
import { DashboardCard } from "../../components/cards/DashboardCard";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { Badge } from "../../components/ui/Badge";
import { EmptyState } from "../../components/ui/EmptyState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { formatDate, formatINR, countdownLabel } from "../../utils/format";
import * as eventService from "../../services/eventService";
import type { VendorProfile } from "../../types";

export function VendorDashboard() {
  useDocumentTitle("Dashboard");
  const { user } = useAuth();
  const vendor = user as VendorProfile;

  const { data, loading } = useAsync(() => eventService.listVendorEvents(vendor.id), [vendor.id]);
  const events = data ?? [];

  const active = events.filter((e) => ["open", "filling", "full"].includes(e.status));
  const completed = events.filter((e) => e.status === "completed");
  const workersNeeded = active.reduce((s, e) => s + Math.max(0, e.workersRequired - e.workersSelected), 0);
  const applications = active.reduce((s, e) => s + e.applicantsCount, 0);
  const upcoming = [...active].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">{vendor.businessName}</h1>
          <p className="mt-1 text-ink-soft">
            {workersNeeded > 0
              ? `${workersNeeded} more worker${workersNeeded > 1 ? "s" : ""} needed across your active events.`
              : "Every active event is fully staffed."}
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/vendor/events/new" className="btn-primary"><Plus size={16} />Create event</Link>
          <Link to="/vendor/workers" className="btn-secondary"><Search size={15} />Find workers</Link>
        </div>
      </header>

      {vendor.verificationStatus === "pending" && (
        <div className="rounded-lg border border-marigold-100 bg-marigold-50 p-4">
          <p className="font-display font-semibold text-marigold-600">Vendor verification pending</p>
          <p className="mt-1 text-sm text-marigold-600">
            Our team is reviewing your business details. You can set up events now — they'll go live to workers once verification completes, usually within two working days.
          </p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatTile label="Active events" value={active.length} icon={<CalendarRange size={16} />} />
        <StatTile label="Workers needed" value={workersNeeded} icon={<Users size={16} />} />
        <StatTile label="Applications" value={applications} icon={<FileStack size={16} />} hint="Across active events" />
        <StatTile label="Events completed" value={completed.length} icon={<CheckCircle2 size={16} />} />
        <StatTile label="Worker rating" value={vendor.rating} icon={<Star size={16} />} hint="You rate workers you book" />
      </div>

      <DashboardCard title="Upcoming events" action={{ label: "All events", to: "/vendor/events" }}>
        {loading ? (
          <RowSkeletonList count={3} />
        ) : upcoming.length === 0 ? (
          <EmptyState
            icon={<CalendarPlus size={22} />}
            title="No events posted yet"
            description="Post your first event and workers nearby can start applying straight away."
            action={<Link to="/vendor/events/new" className="btn-primary">Create your first event</Link>}
          />
        ) : (
          <ul className="divide-y divide-line">
            {upcoming.slice(0, 5).map((event) => {
              const remaining = Math.max(0, event.workersRequired - event.workersSelected);
              return (
                <li key={event.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-forest-500">{event.category}</p>
                      <Link to={`/vendor/events/${event.id}`} className="mt-0.5 block font-display font-semibold text-ink hover:text-forest-500">
                        {event.title}
                      </Link>
                      <p className="mt-0.5 text-sm text-ink-soft">
                        {event.location} · {formatDate(event.date)} · {formatINR(event.paymentPerWorker)} per worker
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {remaining > 0 ? <Badge tone="warning">{remaining} needed</Badge> : <Badge tone="success">Fully staffed</Badge>}
                      <span className="text-sm text-ink-faint">{countdownLabel(event.date)}</span>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <ProgressBar progress={event.workersSelected / event.workersRequired} className="flex-1" />
                    <span className="shrink-0 text-xs text-ink-faint">{event.workersSelected}/{event.workersRequired} confirmed</span>
                    <Link to={`/vendor/events/${event.id}`} className="shrink-0 text-sm font-medium text-forest-500 hover:text-forest-600">
                      Manage
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </DashboardCard>
    </div>
  );
}
