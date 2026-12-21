import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { MapPin, Phone, Star, CalendarCheck, ShieldCheck, Award, CheckCircle2, ArrowLeft, Clock } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Avatar } from "../../components/ui/Avatar";
import { Rating } from "../../components/ui/Rating";
import { LevelBadge } from "../../components/ui/LevelBadge";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { Tabs } from "../../components/ui/Tabs";
import { Chip } from "../../components/ui/Chip";
import { ReviewCard } from "../../components/cards/ReviewCard";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { formatDate, formatINR } from "../../utils/format";
import { LEVELS, nextLevel, levelTitle, standingFor, signalsFor } from "../../utils/levels";
import * as userService from "../../services/userService";
import * as reviewService from "../../services/reviewService";
import * as applicationService from "../../services/applicationService";
import * as eventService from "../../services/eventService";
import type { CateringEvent } from "../../types";

type Tab = "experience" | "reviews" | "level";

export function WorkerProfilePage({ self = false }: { self?: boolean }) {
  const { id } = useParams();
  const { user } = useAuth();
  const workerId = self ? user!.id : id!;
  const [tab, setTab] = useState<Tab>("experience");

  const { data, loading, error, reload } = useAsync(async () => {
    const worker = await userService.getWorker(workerId);
    if (!worker) return null;
    const reviews = await reviewService.listForWorker(workerId);
    const applications = (await applicationService.listByWorker(workerId)).filter((a) => a.status === "completed");
    const events = await Promise.all(applications.map((a) => eventService.getEvent(a.eventId)));
    const history = events
      .filter((e): e is CateringEvent => !!e)
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    return { worker, reviews, history };
  }, [workerId]);

  useDocumentTitle(data?.worker?.name ?? "Worker profile");

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl">
        <div className="card p-6">
          <div className="flex gap-4">
            <div className="skeleton h-20 w-20 rounded-full" />
            <div className="flex-1">
              <div className="skeleton mb-2 h-6 w-40" />
              <div className="skeleton h-4 w-28" />
            </div>
          </div>
          <div className="skeleton mt-6 h-20 w-full" />
        </div>
      </div>
    );
  }

  if (error) return <div className="mx-auto max-w-4xl"><ErrorState message={error} onRetry={reload} /></div>;
  if (!data?.worker) {
    return (
      <div className="mx-auto max-w-4xl">
        <EmptyState title="Worker not found" description="This profile may have been removed." action={<Link to="/" className="btn-primary">Back to home</Link>} />
      </div>
    );
  }

  const { worker, reviews, history } = data;
  // Level and progress come from the reputation engine, which weighs completed
  // events, rating, attendance and cancellations together.
  const standing = standingFor(signalsFor(worker));
  const progress = standing.progress;
  const next = nextLevel(worker.level);
  const totalEarned = history.reduce((s, e) => s + e.paymentPerWorker, 0);

  const achievements = [
    { earned: worker.eventsCompleted >= 1, label: "First event completed" },
    { earned: worker.eventsCompleted >= 10, label: "10 events completed" },
    { earned: worker.eventsCompleted >= 25, label: "25 events completed" },
    { earned: worker.attendanceRate >= 95, label: "95%+ attendance record" },
    { earned: worker.rating >= 4.5, label: "4.5+ average rating" },
    { earned: reviews.some((r) => r.scores.overall === 5), label: "Received a 5-star review" },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      {!self && (
        <Link to="/vendor/workers" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-forest-500">
          <ArrowLeft size={15} />
          Back to workers
        </Link>
      )}

      {/* Identity */}
      <section className="card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <Avatar name={worker.name} size={72} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="font-display text-2xl font-bold tracking-tight">{worker.name}</h1>
              <Rating value={worker.rating} size={16} />
            </div>
            <div className="mt-2"><LevelBadge level={worker.level} /></div>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
              <span className="flex items-center gap-1.5"><MapPin size={14} className="text-ink-faint" />{worker.location}</span>
              {worker.phone && <span className="flex items-center gap-1.5"><Phone size={14} className="text-ink-faint" />{worker.phone}</span>}
              <span className="flex items-center gap-1.5"><Clock size={14} className="text-ink-faint" />Member since {formatDate(worker.createdAt, { day: undefined })}</span>
            </p>
          </div>
          {self && <Link to="/worker/onboarding" className="btn-secondary shrink-0">Edit profile</Link>}
        </div>

        {worker.bio && <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-soft">{worker.bio}</p>}

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 sm:grid-cols-4">
          {[
            { icon: CalendarCheck, v: String(worker.eventsCompleted), l: "Events completed" },
            { icon: ShieldCheck, v: `${worker.attendanceRate}%`, l: "Attendance" },
            { icon: Star, v: worker.rating ? worker.rating.toFixed(1) : "—", l: "Average rating" },
            { icon: Award, v: String(reviews.length), l: "Verified reviews" },
          ].map(({ icon: Icon, v, l }) => (
            <div key={l}>
              <dt className="flex items-center gap-1.5 text-xs text-ink-faint"><Icon size={13} />{l}</dt>
              <dd className="mt-1 font-display text-xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>

        {(worker.skills.length > 0 || worker.preferredWorkTypes.length > 0 || worker.availability.length > 0) && (
          <div className="mt-5 space-y-4 border-t border-line pt-5">
            {worker.skills.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-medium text-ink-soft">Skills</p>
                <div className="flex flex-wrap gap-1.5">{worker.skills.map((s) => <Chip key={s} label={s} />)}</div>
              </div>
            )}
            {worker.preferredWorkTypes.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-medium text-ink-soft">Prefers</p>
                <div className="flex flex-wrap gap-1.5">{worker.preferredWorkTypes.map((s) => <Chip key={s} label={s} />)}</div>
              </div>
            )}
            {worker.availability.length > 0 && (
              <div>
                <p className="mb-2 text-sm font-medium text-ink-soft">Available</p>
                <div className="flex flex-wrap gap-1.5">{worker.availability.map((s) => <Chip key={s} label={s} />)}</div>
              </div>
            )}
          </div>
        )}
      </section>

      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { value: "experience", label: "Experience", count: history.length },
          { value: "reviews", label: "Reviews", count: reviews.length },
          { value: "level", label: "Level" },
        ]}
      />

      {/* Experience timeline */}
      {tab === "experience" && (
        history.length === 0 ? (
          <EmptyState title="No completed events yet" description="Completed events appear here as a timeline, newest first." />
        ) : (
          <section className="card p-5 sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display font-bold">Event timeline</h2>
              <p className="text-sm text-ink-soft">{formatINR(totalEarned)} earned</p>
            </div>
            <ol className="relative space-y-6 border-l border-line pl-6">
              {history.map((event) => (
                <li key={event.id} className="relative">
                  <span className="absolute -left-[1.9rem] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-forest-500" />
                  <p className="text-xs text-ink-faint">{formatDate(event.date)}</p>
                  <h3 className="mt-0.5 font-display font-semibold">{event.title}</h3>
                  <p className="mt-0.5 text-sm text-ink-soft">{event.vendorName} · {event.location} · {event.category}</p>
                  <p className="mt-1 text-sm font-medium text-ink">{formatINR(event.paymentPerWorker)}</p>
                </li>
              ))}
            </ol>
          </section>
        )
      )}

      {/* Reviews */}
      {tab === "reviews" && (
        reviews.length === 0 ? (
          <EmptyState
            title="No reviews yet"
            description="Vendors leave a review after they close an event. Reviews can't be edited by the worker, which is what makes them worth trusting."
          />
        ) : (
          <div className="space-y-3">
            <p className="text-sm text-ink-soft">
              Every review below is tied to an event completed on CaterConnect. Workers can't edit or remove them.
            </p>
            {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
          </div>
        )
      )}

      {/* Level detail */}
      {tab === "level" && (
        <div className="space-y-4">
          <section className="card p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold">Level {worker.level} — {levelTitle(worker.level)}</h2>
                <p className="mt-1 text-sm text-ink-soft">
                  {next
                    ? `Meet every requirement below to reach Level ${next.level} — ${levelTitle(next.level)}.`
                    : "Top level reached."}
                </p>
              </div>
              <p className="font-display text-2xl font-bold">{worker.eventsCompleted}<span className="text-base font-medium text-ink-faint">{next ? ` / ${next.eventsRequired}` : ""}</span></p>
            </div>
            <ProgressBar progress={progress} className="mt-4 h-2.5" />

            <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5 text-sm">
              <div><dt className="text-xs text-ink-faint">Events completed</dt><dd className="mt-1 font-display text-lg font-bold">{worker.eventsCompleted}</dd></div>
              <div><dt className="text-xs text-ink-faint">Average rating</dt><dd className="mt-1 font-display text-lg font-bold">{worker.rating ? worker.rating.toFixed(1) : "Not rated yet"}</dd></div>
              <div><dt className="text-xs text-ink-faint">Attendance</dt><dd className="mt-1 font-display text-lg font-bold">{worker.attendanceRate}%</dd></div>
            </dl>

            {standing.next && (
              <div className="mt-6 border-t border-line pt-5">
                <p className="text-sm font-medium text-ink-soft">
                  Requirements for Level {standing.next.level} — {standing.next.title}
                </p>
                <ul className="mt-3 space-y-2.5">
                  {standing.requirements.map((r) => (
                    <li key={r.label} className="flex items-center gap-2.5 text-sm">
                      <CheckCircle2 size={16} className={r.met ? "shrink-0 text-forest-500" : "shrink-0 text-line"} />
                      <span className={r.met ? "flex-1 text-ink" : "flex-1 text-ink-soft"}>{r.label}</span>
                      <span className="shrink-0 text-xs text-ink-faint">
                        {r.current} / {r.target}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section className="card overflow-hidden">
            <h2 className="border-b border-line px-5 py-4 font-display font-bold">All levels</h2>
            {LEVELS.map((lv) => {
              const reached = worker.level >= lv.level;
              const current = worker.level === lv.level;
              return (
                <div key={lv.level} className={`flex items-center justify-between gap-3 border-b border-line px-5 py-4 last:border-b-0 ${current ? "bg-forest-50" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-full font-display text-sm font-bold ${reached ? "bg-forest-500 text-white" : "border border-line text-ink-faint"}`}>
                      {lv.level}
                    </span>
                    <div>
                      <p className="font-display font-semibold text-ink">{lv.title}</p>
                      <p className="text-sm text-ink-soft">{lv.eventsRequired} events completed</p>
                    </div>
                  </div>
                  {current ? (
                    <span className="text-sm font-semibold text-forest-500">Current</span>
                  ) : reached ? (
                    <CheckCircle2 size={17} className="text-forest-500" />
                  ) : null}
                </div>
              );
            })}
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="font-display font-bold">Achievements</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {achievements.map((a) => (
                <li key={a.label} className={`flex items-center gap-2.5 text-sm ${a.earned ? "text-ink" : "text-ink-faint"}`}>
                  <CheckCircle2 size={16} className={a.earned ? "text-forest-500" : "text-line"} />
                  {a.label}
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
