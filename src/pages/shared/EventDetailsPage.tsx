import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { MapPin, Calendar, Clock, Users, Utensils, Shirt, Bus, ArrowLeft, CheckCircle2, BadgeCheck, Hourglass } from "lucide-react";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { Rating } from "../../components/ui/Rating";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { ApplicationStatusBadge } from "../../components/ui/ApplicationStatus";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { formatINR, formatDate, formatTimeRange } from "../../utils/format";
import * as eventService from "../../services/eventService";
import * as applicationService from "../../services/applicationService";
import type { WorkerProfile, Application } from "../../types";

export function EventDetailsPage() {
  const { id = "" } = useParams();
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [applying, setApplying] = useState(false);
  const [application, setApplication] = useState<Application | null>(null);

  const { data, loading, error, reload } = useAsync(async () => {
    const event = await eventService.getEvent(id);
    const existing = user?.role === "worker" ? await applicationService.hasApplied(id, user.id) : undefined;
    return { event, existing: existing ?? null };
  }, [id, user?.id]);

  const event = data?.event;
  const existing = application ?? data?.existing ?? null;

  useDocumentTitle(event?.title ?? "Event");

  if (loading) {
    return (
      <div className="container-page py-10">
        <div className="skeleton mb-4 h-4 w-28" />
        <div className="skeleton mb-3 h-9 w-2/3" />
        <div className="skeleton mb-8 h-5 w-1/3" />
        <div className="grid gap-6 lg:grid-cols-[1fr_20rem]">
          <div className="card h-96 p-5" />
          <div className="card h-72 p-5" />
        </div>
      </div>
    );
  }

  if (error) return <div className="container-page py-10"><ErrorState message={error} onRetry={reload} /></div>;

  if (!event) {
    return (
      <div className="container-page py-10">
        <EmptyState
          title="This event is no longer listed"
          description="The vendor may have closed it or filled every spot. Browse what else is open nearby."
          action={<Link to="/events" className="btn-primary">Browse events</Link>}
        />
      </div>
    );
  }

  const remaining = Math.max(0, event.workersRequired - event.workersSelected);
  const worker = user?.role === "worker" ? (user as WorkerProfile) : null;
  const levelTooLow = worker ? worker.level < event.minLevel : false;

  const onApply = async () => {
    if (!worker) {
      navigate("/login", { state: { from: `/events/${event.id}` } });
      return;
    }
    setApplying(true);
    const created = await applicationService.apply(event.id, worker.id);
    setApplying(false);
    setConfirmOpen(false);
    setApplication(created);
    toast.show("Application submitted. You'll be notified when the vendor decides.");
  };

  const facilities = [
    { on: event.facilities.food, icon: Utensils, label: "Food provided" },
    { on: event.facilities.uniform, icon: Shirt, label: "Uniform provided" },
    { on: event.facilities.transportation, icon: Bus, label: "Transport provided" },
  ];

  return (
    <div className="container-page py-8 lg:py-10">
      <Link to={worker ? "/worker/events" : "/events"} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-forest-500">
        <ArrowLeft size={15} />
        Back to events
      </Link>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_20rem] lg:items-start">
        {/* ------------------------------------------------------------ Main */}
        <div className="space-y-5">
          <header>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-forest-500">{event.category}</span>
              {remaining === 0 ? <Badge tone="neutral">Crew full</Badge> : remaining <= 3 && <Badge tone="warning">{remaining} spots left</Badge>}
            </div>
            <h1 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{event.title}</h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-soft">
              <span className="font-medium text-ink">{event.vendorName}</span>
              <span className="text-ink-faint">·</span>
              <Rating value={event.vendorRating} />
            </p>
          </header>

          <section className="card p-5">
            <dl className="grid grid-cols-2 gap-5 sm:grid-cols-4">
              {[
                { icon: MapPin, label: "Location", value: event.location },
                { icon: Calendar, label: "Date", value: formatDate(event.date, { weekday: "short" }) },
                { icon: Clock, label: "Time", value: formatTimeRange(event.startTime, event.endTime) },
                { icon: Users, label: "Crew size", value: `${event.workersRequired} workers` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label}>
                  <dt className="flex items-center gap-1.5 text-xs text-ink-faint"><Icon size={13} />{label}</dt>
                  <dd className="mt-1 text-sm font-medium text-ink">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-line pt-4 text-sm text-ink-soft">{event.address}</p>
          </section>

          <section className="card p-5">
            <h2 className="font-display font-bold">About this event</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{event.description}</p>

            <h3 className="mt-6 font-display font-semibold">What you'll be doing</h3>
            <ul className="mt-2.5 space-y-2">
              {event.responsibilities.map((r) => (
                <li key={r} className="flex gap-2.5 text-sm text-ink-soft">
                  <CheckCircle2 size={16} className="mt-px shrink-0 text-forest-500" />
                  {r}
                </li>
              ))}
            </ul>

            <h3 className="mt-6 font-display font-semibold">What the vendor expects</h3>
            <ul className="mt-2.5 space-y-2">
              {event.requirements.map((r) => (
                <li key={r} className="flex gap-2.5 text-sm text-ink-soft">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-faint" />
                  {r}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
              <span className="text-sm text-ink-soft">Skills wanted:</span>
              {event.requiredSkills.map((s) => (
                <span key={s} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-soft">{s}</span>
              ))}
            </div>
          </section>

          <section className="card p-5">
            <h2 className="font-display font-bold">What's provided</h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {facilities.map(({ on, icon: Icon, label }) => (
                <li key={label} className={`flex items-center gap-2.5 text-sm ${on ? "text-ink" : "text-ink-faint line-through"}`}>
                  <Icon size={16} className={on ? "text-forest-500" : "text-line"} />
                  {label}
                </li>
              ))}
            </ul>
          </section>

          <section className="card p-5">
            <h2 className="font-display font-bold">About the vendor</h2>
            <div className="mt-3 flex items-start gap-3">
              <Avatar name={event.vendorName} size={44} />
              <div className="flex-1">
                <p className="flex items-center gap-1.5 font-display font-semibold">
                  {event.vendorName}
                  <BadgeCheck size={15} className="text-forest-500" />
                </p>
                <p className="mt-0.5 text-sm text-ink-soft">Verified vendor · {event.location}</p>
              </div>
              <Rating value={event.vendorRating} />
            </div>
          </section>
        </div>

        {/* ------------------------------------------------------------ Apply */}
        <aside className="lg:sticky lg:top-20">
          <div className="card p-5">
            <p className="font-display text-3xl font-extrabold tracking-tight">{formatINR(event.paymentPerWorker)}</p>
            <p className="mt-1 text-sm text-ink-faint">per worker, paid by the vendor after the event</p>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink-soft">Crew filled</span>
                <span className="font-semibold">{event.workersSelected} / {event.workersRequired}</span>
              </div>
              <ProgressBar progress={event.workersSelected / event.workersRequired} className="mt-2" />
              <p className="mt-2 text-xs text-ink-faint">
                {remaining > 0 ? `${remaining} spots still open · ${event.applicantsCount} applied so far` : `Crew is full · ${event.applicantsCount} applied`}
              </p>
            </div>

            <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-ink-soft">Minimum level</dt><dd className="font-medium">Level {event.minLevel}+</dd></div>
              {event.distanceKm !== undefined && (
                <div className="flex justify-between"><dt className="text-ink-soft">Distance</dt><dd className="font-medium">{event.distanceKm} km</dd></div>
              )}
            </dl>

            <div className="mt-5">
              {existing ? (
                <div className="rounded-md border border-line bg-canvas p-4 text-center">
                  <div className="flex justify-center"><ApplicationStatusBadge status={existing.status} /></div>
                  <p className="mt-2.5 text-sm text-ink-soft">
                    {existing.status === "pending" && "Application submitted. The vendor will respond soon."}
                    {existing.status === "accepted" && "You're on this crew. Check your upcoming events for details."}
                    {existing.status === "rejected" && "The vendor went with other workers this time."}
                    {existing.status === "completed" && "You worked this event. It's in your work history."}
                  </p>
                  {existing.status === "accepted" && (
                    <Link to="/worker/upcoming" className="btn-secondary mt-3 w-full">View upcoming events</Link>
                  )}
                </div>
              ) : remaining === 0 ? (
                <div className="rounded-md border border-line bg-canvas p-4 text-center">
                  <Hourglass size={18} className="mx-auto text-ink-faint" />
                  <p className="mt-2 text-sm text-ink-soft">This crew is full. Browse other events in {event.location}.</p>
                  <Link to="/events" className="btn-secondary mt-3 w-full">See other events</Link>
                </div>
              ) : levelTooLow ? (
                <div className="rounded-md border border-marigold-100 bg-marigold-50 p-4 text-center">
                  <p className="text-sm text-marigold-600">
                    This event needs Level {event.minLevel}. Complete a few more events to become eligible.
                  </p>
                  <Link to="/worker/events" className="btn-secondary mt-3 w-full">Find events at your level</Link>
                </div>
              ) : (
                <Button fullWidth onClick={() => (worker ? setConfirmOpen(true) : navigate("/login"))}>
                  {worker ? "Apply for this event" : "Log in to apply"}
                </Button>
              )}
            </div>
          </div>
        </aside>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Apply for this event?"
        description={`${event.title} · ${formatDate(event.date)}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button loading={applying} onClick={onApply}>Submit application</Button>
          </>
        }
      >
        <dl className="space-y-2.5 text-sm">
          <div className="flex justify-between"><dt className="text-ink-soft">Time</dt><dd className="font-medium">{formatTimeRange(event.startTime, event.endTime)}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-soft">Location</dt><dd className="font-medium">{event.location}</dd></div>
          <div className="flex justify-between"><dt className="text-ink-soft">Payment</dt><dd className="font-medium">{formatINR(event.paymentPerWorker)}</dd></div>
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft">
          The vendor sees your level, rating, attendance rate and completed events. If they accept you, this event counts toward your record — so only apply if you can commit to the full shift.
        </p>
      </Modal>
    </div>
  );
}
