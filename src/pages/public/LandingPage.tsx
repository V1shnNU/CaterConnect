import { Link } from "react-router-dom";
import { MapPin, Calendar, Clock, Users, Star, ArrowRight, Search, CheckCircle2, TrendingUp, BadgeCheck, CalendarX2 } from "lucide-react";
import { EXAMPLE_EVENT, EXAMPLE_WORKER, PRODUCT_FACTS } from "../../data/exampleContent";
import { EventCard } from "../../components/cards/EventCard";
import { EmptyState } from "../../components/ui/EmptyState";
import { CardSkeleton } from "../../components/ui/LoadingState";
import { useAsync } from "../../hooks/useAsync";
import * as eventService from "../../services/eventService";
import { Reveal } from "../../components/ui/Reveal";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const STEPS = [
  { title: "Discover an event", body: "Browse catering and event work near you, filtered by date, pay and how far you're willing to travel." },
  { title: "Apply for work", body: "Send an application in one tap. Vendors see your level, rating and past events straight away." },
  { title: "Complete the event", body: "Get accepted, message the vendor about timing and uniform, then show up and do the work." },
  { title: "Build your reputation", body: "The vendor rates your work. Completed events and reviews raise your level and unlock better pay." },
];

const WORKER_BENEFITS = [
  "Find temporary work within a short travel radius",
  "Build experience that's verified by the vendor who hired you",
  "Keep a running record of every event you've completed",
  "Collect ratings on quality, punctuality and teamwork",
  "Carry one professional profile between every vendor",
];

const VENDOR_BENEFITS = [
  "Fill a crew in days instead of calling around",
  "See a worker's real platform history before accepting",
  "Track how many workers are still needed per event",
  "Message your selected crew about timing and uniform",
  "Build a reliable pool of workers you re-hire",
];

export function LandingPage() {
  useDocumentTitle("Find work. Build experience.");
  // Real, published events only. On a fresh deployment this is simply empty,
  // and the section below says so rather than inventing listings.
  const { data: featured, loading: featuredLoading } = useAsync(
    () => eventService.listEvents({}, "latest").then((list) => list.slice(0, 3)),
    []
  );

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="border-b border-line">
        <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-16 lg:py-20">
          <div className="animate-fade-up">
            <p className="text-sm font-semibold text-forest-500">Event work across Kerala</p>
            <h1 className="mt-3 font-display text-[2.1rem] font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl">
              Find work. Build experience. Grow your reputation.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
              CaterConnect connects event teams with reliable temporary workers for catering, weddings, festivals, college events and more.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/events" className="btn-primary" ><Search size={16} />Find events</Link>
              <Link to="/for-vendors" className="btn-secondary">Hire workers</Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-7">
              {PRODUCT_FACTS.map((s) => (
                <div key={s.label}>
                  <dt className="font-display text-xl font-bold text-ink">{s.value}</dt>
                  <dd className="mt-1 text-xs leading-snug text-ink-faint">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Product preview. Illustrative content from
              src/data/exampleContent.ts — not a real listing and not a real
              account. It is labelled as an example on screen. */}
          <div className="relative animate-fade-up" style={{ animationDelay: "120ms" }}>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-faint">
              Example — what a listing looks like
            </p>

            <div className="card p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-forest-500">{EXAMPLE_EVENT.category}</span>
                <span className="rounded-full bg-marigold-50 px-2.5 py-1 text-xs font-semibold text-marigold-600">
                  {EXAMPLE_EVENT.spotsLeft} spots left
                </span>
              </div>
              <h2 className="mt-2 font-display text-lg font-bold">{EXAMPLE_EVENT.title}</h2>
              <dl className="mt-3 grid gap-2 text-sm text-ink-soft">
                <div className="flex items-center gap-2"><MapPin size={15} className="text-ink-faint" /><dd>{EXAMPLE_EVENT.location}</dd></div>
                <div className="flex items-center gap-2"><Calendar size={15} className="text-ink-faint" /><dd>{EXAMPLE_EVENT.dateLabel}</dd></div>
                <div className="flex items-center gap-2"><Clock size={15} className="text-ink-faint" /><dd>{EXAMPLE_EVENT.timeLabel}</dd></div>
                <div className="flex items-center gap-2"><Users size={15} className="text-ink-faint" /><dd>{EXAMPLE_EVENT.workersRequired} workers needed · Level {EXAMPLE_EVENT.minLevel}+</dd></div>
              </dl>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
                <p className="font-display text-xl font-bold">
                  {EXAMPLE_EVENT.paymentLabel}
                  <span className="ml-1 text-xs font-medium text-ink-faint">/ worker</span>
                </p>
                <span className="rounded-md border border-line px-3 py-2 text-sm font-semibold text-ink-faint">Apply</span>
              </div>
            </div>

            <div className="card mt-4 p-5 sm:ml-10">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-line2 font-display font-bold text-ink-faint">
                  {EXAMPLE_WORKER.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold text-ink">{EXAMPLE_WORKER.displayName}</p>
                  <p className="text-sm text-ink-soft">{EXAMPLE_WORKER.levelLabel}</p>
                </div>
                <span className="inline-flex items-center gap-1">
                  <Star size={14} className="fill-marigold-500 text-marigold-500" />
                  <span className="font-semibold">{EXAMPLE_WORKER.rating}</span>
                </span>
              </div>
              <div className="mt-4 flex gap-6 text-sm">
                <div><p className="font-display text-lg font-bold">{EXAMPLE_WORKER.eventsCompleted}</p><p className="text-xs text-ink-faint">Events completed</p></div>
                <div><p className="font-display text-lg font-bold">{EXAMPLE_WORKER.attendanceRate}</p><p className="text-xs text-ink-faint">Attendance</p></div>
                <div><p className="font-display text-lg font-bold">{EXAMPLE_WORKER.verifiedReviews}</p><p className="text-xs text-ink-faint">Verified reviews</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- How it works */}
      <section id="how" className="border-b border-line bg-white">
        <div className="container-page py-16 lg:py-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">How CaterConnect works</h2>
            <p className="mt-3 max-w-xl text-ink-soft">
              The same four steps every time, whether it's your first event or your fortieth.
            </p>
          </Reveal>

          <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="bg-white p-6">
                <Reveal delay={i * 70}>
                  <span className="font-display text-sm font-bold text-forest-500">Step {i + 1}</span>
                  <h3 className="mt-2 font-display font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------------------------------------------------- Featured events */}
      <section className="border-b border-line">
        <div className="container-page py-16 lg:py-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Events hiring now</h2>
              <p className="mt-3 max-w-xl text-ink-soft">
                {featuredLoading
                  ? "Checking for open crews…"
                  : featured && featured.length > 0
                    ? "Open crews published by verified vendors."
                    : "Vendors publish open crews here as they need staff."}
              </p>
            </div>
            {featured && featured.length > 0 && (
              <Link to="/events" className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-500 hover:text-forest-600">
                See all events
                <ArrowRight size={15} />
              </Link>
            )}
          </Reveal>

          {featuredLoading ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((i) => <CardSkeleton key={i} />)}
            </div>
          ) : featured && featured.length > 0 ? (
            <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((e, i) => (
                <Reveal key={e.id} delay={i * 70}>
                  <EventCard event={e} actionLabel="View details" />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8">
              <EmptyState
                icon={<CalendarX2 size={22} />}
                title="No events available right now"
                description="Nothing is open for applications at the moment. Create a worker account to be ready when the next event is posted, or register your business to publish one."
                action={
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Link to="/signup" className="btn-primary">Create an account</Link>
                    <Link to="/how-it-works" className="btn-secondary">See how it works</Link>
                  </div>
                }
              />
            </div>
          )}
        </div>
      </section>

      {/* ----------------------------------------------------------- Benefits */}
      <section className="border-b border-line bg-white">
        <div className="container-page py-16 lg:py-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Why CaterConnect</h2>
            <p className="mt-3 max-w-xl text-ink-soft">One record of real work, useful to both sides of the booking.</p>
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {[
              { heading: "For workers", items: WORKER_BENEFITS, cta: { to: "/signup", label: "Create a worker account" } },
              { heading: "For vendors", items: VENDOR_BENEFITS, cta: { to: "/signup", label: "Register your business" } },
            ].map((col, i) => (
              <Reveal key={col.heading} delay={i * 90}>
                <div className="card h-full p-7">
                  <h3 className="font-display text-lg font-bold">{col.heading}</h3>
                  <ul className="mt-5 space-y-3">
                    {col.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-ink-soft">
                        <CheckCircle2 size={17} className="mt-px shrink-0 text-forest-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link to={col.cta.to} className="btn-secondary mt-6">{col.cta.label}</Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------- Reputation preview */}
      <section className="border-b border-line">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">A profile built from real events</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-ink-soft">
              A worker's level isn't self-reported. It comes from events completed on the platform, the attendance record across them,
              and ratings left by the vendors who booked the work. Vendors see the same history you do.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                { icon: BadgeCheck, text: "Reviews are tied to a booking, so they can't be faked" },
                { icon: TrendingUp, text: "Five levels, from Beginner through to Expert" },
                { icon: Star, text: "Separate scores for quality, punctuality and teamwork" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2.5 text-sm text-ink-soft">
                  <Icon size={17} className="shrink-0 text-forest-500" />
                  {text}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={90}>
            <div className="card p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-faint">
                Example — what a profile looks like
              </p>
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-line2 font-display text-lg font-bold text-ink-faint">
                  {EXAMPLE_WORKER.initials}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-lg font-bold">{EXAMPLE_WORKER.displayName}</h3>
                  <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-forest-500/20 bg-forest-50 px-2.5 py-0.5 text-xs font-semibold text-forest-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-forest-500" />
                    {EXAMPLE_WORKER.levelLabel}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1">
                  <Star size={16} className="fill-marigold-500 text-marigold-500" />
                  <span className="font-display font-bold">{EXAMPLE_WORKER.rating}</span>
                </span>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-line py-5">
                {[
                  { v: EXAMPLE_WORKER.eventsCompleted, l: "Events completed" },
                  { v: EXAMPLE_WORKER.attendanceRate, l: "Attendance" },
                  { v: EXAMPLE_WORKER.verifiedReviews, l: "Verified reviews" },
                ].map((s) => (
                  <div key={s.l}>
                    <dt className="font-display text-xl font-bold">{s.v}</dt>
                    <dd className="mt-0.5 text-xs text-ink-faint">{s.l}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-5">
                <p className="text-sm font-medium text-ink-soft">Skills</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {EXAMPLE_WORKER.skills.map((s) => (
                    <span key={s} className="rounded-full border border-line px-3 py-1 text-xs text-ink-soft">{s}</span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-ink-soft">{EXAMPLE_WORKER.progressToNext.label}</span>
                  <span className="font-semibold text-ink">
                    {EXAMPLE_WORKER.progressToNext.current} / {EXAMPLE_WORKER.progressToNext.target}
                  </span>
                </div>
                <ProgressBar
                  progress={EXAMPLE_WORKER.progressToNext.current / EXAMPLE_WORKER.progressToNext.target}
                  className="mt-2"
                />
                <p className="mt-2 text-xs text-ink-faint">
                  {EXAMPLE_WORKER.progressToNext.target - EXAMPLE_WORKER.progressToNext.current} more completed events to reach the next level
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- Final CTA */}
      <section className="bg-forest-500">
        <div className="container-page flex flex-col items-start gap-6 py-14 sm:flex-row sm:items-center sm:justify-between lg:py-16">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Ready for your next event?</h2>
            <p className="mt-2 text-forest-100">Browse open crews near you and apply in a couple of taps.</p>
          </div>
          <Link to="/events" className="btn bg-white text-forest-600 hover:bg-forest-50">Find events</Link>
        </div>
      </section>
    </>
  );
}
