import { Link } from "react-router-dom";
import { Star, CalendarCheck, ShieldCheck, Wallet, Search, ArrowRight, CalendarClock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { StatTile } from "../../components/ui/StatTile";
import { DashboardCard } from "../../components/cards/DashboardCard";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { LevelBadge } from "../../components/ui/LevelBadge";
import { ApplicationStatusBadge } from "../../components/ui/ApplicationStatus";
import { EmptyState } from "../../components/ui/EmptyState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { formatINR, formatDate, formatTimeRange, countdownLabel } from "../../utils/format";
import { levelProgress, nextLevel, levelTitle } from "../../utils/levels";
import * as applicationService from "../../services/applicationService";
import * as eventService from "../../services/eventService";
import type { WorkerProfile, Application, CateringEvent } from "../../types";

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export function WorkerDashboard() {
  useDocumentTitle("Dashboard");
  const { user } = useAuth();
  const worker = user as WorkerProfile;

  const { data, loading } = useAsync(async () => {
    const applications = await applicationService.listByWorker(worker.id);
    const events = await Promise.all(applications.map((a) => eventService.getEvent(a.eventId)));
    const pairs = applications
      .map((application, i) => ({ application, event: events[i] }))
      .filter((p): p is { application: Application; event: CateringEvent } => !!p.event);
    return pairs;
  }, [worker.id]);

  const pairs = data ?? [];
  const accepted = pairs.filter((p) => p.application.status === "accepted" && new Date(p.event.date) >= new Date(new Date().toDateString()));
  const pending = pairs.filter((p) => p.application.status === "pending");
  const completed = pairs.filter((p) => p.application.status === "completed");
  const earnings = completed.reduce((sum, p) => sum + p.event.paymentPerWorker, 0);
  const upcoming = [...accepted].sort((a, b) => new Date(a.event.date).getTime() - new Date(b.event.date).getTime())[0];

  const { progress, toGo } = levelProgress(worker.eventsCompleted, worker.level);
  const next = nextLevel(worker.level);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <header>
        <h1 className="font-display text-2xl font-bold tracking-tight">
          {greeting()}, {worker.name.split(" ")[0]}
        </h1>
        <p className="mt-1 text-ink-soft">
          {pending.length > 0
            ? `${pending.length} application${pending.length > 1 ? "s" : ""} waiting on a vendor decision.`
            : "No applications pending — browse what's open near you."}
        </p>
      </header>

      {/* Level card */}
      <section className="card overflow-hidden">
        <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <LevelBadge level={worker.level} />
            <div className="mt-4 flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <Star size={17} className="fill-marigold-500 text-marigold-500" />
                <span className="font-display text-xl font-bold">{worker.rating.toFixed(1)}</span>
              </span>
              <span className="text-sm text-ink-soft">{worker.eventsCompleted} events completed</span>
              <span className="hidden text-sm text-ink-soft sm:inline">{worker.attendanceRate}% attendance</span>
            </div>
          </div>

          <div className="w-full sm:max-w-xs">
            {next ? (
              <>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-soft">To Level {next.level} — {levelTitle(next.level)}</span>
                  <span className="font-semibold">{worker.eventsCompleted} / {next.eventsRequired}</span>
                </div>
                <ProgressBar progress={progress} className="mt-2" />
                <p className="mt-2 text-xs text-ink-faint">{toGo} more completed events to go</p>
              </>
            ) : (
              <p className="text-sm text-ink-soft">You're at the top level — Expert. Keep your attendance and rating up to stay there.</p>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Events completed" value={worker.eventsCompleted} icon={<CalendarCheck size={16} />} />
        <StatTile label="Average rating" value={worker.rating} icon={<Star size={16} />} hint="Across all vendor reviews" />
        <StatTile label="Attendance" value={worker.attendanceRate} suffix="%" icon={<ShieldCheck size={16} />} />
        <StatTile label="Earned on platform" value={earnings} prefix="₹" icon={<Wallet size={16} />} hint="From completed events" />
      </div>

      <div className="grid min-w-0 gap-5 lg:grid-cols-[1.3fr_1fr]">
        {/* Upcoming */}
        <DashboardCard title="Your next event" action={{ label: "All upcoming", to: "/worker/upcoming" }}>
          {loading ? (
            <RowSkeletonList count={1} />
          ) : upcoming ? (
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-forest-500">{upcoming.event.category}</p>
                  <h3 className="mt-1 font-display text-lg font-bold">{upcoming.event.title}</h3>
                  <p className="mt-1 text-sm text-ink-soft">{upcoming.event.vendorName} · {upcoming.event.location}</p>
                </div>
                <span className="shrink-0 rounded-full bg-forest-50 px-3 py-1 text-xs font-semibold text-forest-600">
                  {countdownLabel(upcoming.event.date)}
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-4 border-y border-line py-4 text-sm sm:grid-cols-4">
                <div><dt className="text-xs text-ink-faint">Date</dt><dd className="mt-0.5 font-medium">{formatDate(upcoming.event.date)}</dd></div>
                <div><dt className="text-xs text-ink-faint">Time</dt><dd className="mt-0.5 font-medium">{formatTimeRange(upcoming.event.startTime, upcoming.event.endTime)}</dd></div>
                <div><dt className="text-xs text-ink-faint">Pay</dt><dd className="mt-0.5 font-medium">{formatINR(upcoming.event.paymentPerWorker)}</dd></div>
                <div><dt className="text-xs text-ink-faint">Crew</dt><dd className="mt-0.5 font-medium">{upcoming.event.workersSelected} of {upcoming.event.workersRequired}</dd></div>
              </dl>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link to={`/events/${upcoming.event.id}`} className="btn-secondary">View event</Link>
                <Link to="/worker/chat" className="btn-ghost">Message vendor</Link>
              </div>
            </div>
          ) : (
            <EmptyState
              icon={<CalendarClock size={22} />}
              title="Nothing booked yet"
              description="Once a vendor accepts you, the event shows up here with its countdown and crew details."
              action={<Link to="/worker/events" className="btn-primary">Find events</Link>}
            />
          )}
        </DashboardCard>

        {/* Applications */}
        <DashboardCard title="Recent applications" action={{ label: "See all", to: "/worker/applications" }}>
          {loading ? (
            <RowSkeletonList count={3} />
          ) : pairs.length === 0 ? (
            <EmptyState
              icon={<Search size={22} />}
              title="No applications yet"
              description="Apply to an event and track the vendor's decision here."
              action={<Link to="/worker/events" className="btn-primary">Browse events</Link>}
            />
          ) : (
            <ul className="divide-y divide-line">
              {pairs.slice(0, 4).map(({ application, event }) => (
                <li key={application.id} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <Link to={`/events/${event.id}`} className="block truncate font-medium text-ink hover:text-forest-500">{event.title}</Link>
                    <p className="mt-0.5 truncate text-sm text-ink-soft">{event.vendorName} · {formatDate(event.date)}</p>
                  </div>
                  <ApplicationStatusBadge status={application.status} />
                </li>
              ))}
            </ul>
          )}
        </DashboardCard>
      </div>

      <Link to="/worker/events" className="card-hover flex items-center justify-between gap-4 p-5">
        <div>
          <h2 className="font-display font-bold">Find your next event</h2>
          <p className="mt-1 text-sm text-ink-soft">Filter open crews by district, date, pay and distance.</p>
        </div>
        <ArrowRight size={18} className="shrink-0 text-forest-500" />
      </Link>
    </div>
  );
}
