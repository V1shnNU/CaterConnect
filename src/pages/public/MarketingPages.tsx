import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Reveal } from "../../components/ui/Reveal";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { LOCATIONS } from "../../data/locations";

function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="border-b border-line">
      <div className="container-page py-14 lg:py-16">
        <p className="text-sm font-semibold text-forest-500">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">{intro}</p>
      </div>
    </section>
  );
}

// --------------------------------------------------------------------------
export function HowItWorksPage() {
  useDocumentTitle("How it works");

  const workerSteps = [
    { t: "Create a worker profile", b: "Add your location, skills and when you're available. It takes a couple of minutes and you can fill in the rest later." },
    { t: "Browse events near you", b: "Filter by district, date, pay and distance. Every listing shows how many workers are still needed and the minimum level." },
    { t: "Apply and wait for a decision", b: "Vendors review applicants by level, rating and past events. You'll be notified when they accept or pass." },
    { t: "Work the event", b: "Message the vendor beforehand about timing, uniform and travel. Turn up, do the work, get paid by the vendor." },
    { t: "Collect your review", b: "The vendor rates your work quality, punctuality, teamwork and professionalism. That review is permanently tied to the event." },
  ];

  const vendorSteps = [
    { t: "Register your business", b: "Add your business details and the kinds of events you handle. Our team verifies new vendors before events go live." },
    { t: "Post an event", b: "Set the date, location, pay per worker, how many workers you need, required skills and minimum level." },
    { t: "Review applicants", b: "See each applicant's level, rating, attendance rate and completed events before you decide. Nothing is auto-accepted." },
    { t: "Staff and brief your crew", b: "Accept the workers you want and message them directly about call time, uniform and anything else." },
    { t: "Close the event and review", b: "After the event, close it and rate each worker. Your ratings feed the reputation other vendors rely on." },
  ];

  return (
    <>
      <PageHeader
        eyebrow="How it works"
        title="From open crew to verified work history, in five steps"
        intro="CaterConnect is built around one loop: find an event, work it, get reviewed, and carry that record to the next booking. Here's what that looks like from both sides."
      />

      <section className="bg-white">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-2 lg:gap-16">
          {[
            { heading: "If you're looking for work", steps: workerSteps, cta: { to: "/events", label: "Browse open events" } },
            { heading: "If you're staffing an event", steps: vendorSteps, cta: { to: "/signup", label: "Register your business" } },
          ].map((col, ci) => (
            <Reveal key={col.heading} delay={ci * 80}>
              <h2 className="font-display text-xl font-bold">{col.heading}</h2>
              <ol className="mt-6 space-y-6">
                {col.steps.map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line font-display text-sm font-bold text-forest-500">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-display font-semibold text-ink">{s.t}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.b}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link to={col.cta.to} className="btn-secondary mt-8">{col.cta.label}</Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

// --------------------------------------------------------------------------
export function ForWorkersPage() {
  useDocumentTitle("For workers");

  const levels = [
    { l: "Level 1 — Beginner", r: "New to the platform", n: "0 events" },
    { l: "Level 2 — Regular", r: "A few events under your belt", n: "5 events" },
    { l: "Level 3 — Experienced", r: "Trusted for most crews", n: "12 events" },
    { l: "Level 4 — Professional", r: "Eligible for higher-paying formal events", n: "24 events" },
    { l: "Level 5 — Expert", r: "First pick for large and premium events", n: "41 events" },
  ];

  return (
    <>
      <PageHeader
        eyebrow="For workers"
        title="Temporary event work that adds up to something"
        intro="Most temporary catering work leaves no trace. On CaterConnect, every event you complete is recorded, reviewed by the vendor who hired you, and counted toward your level."
      />

      <section className="border-b border-line bg-white">
        <div className="container-page py-16">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight">What you get</h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "Work near you", b: "Events are listed with distance from your location, so you're not travelling two hours for a four-hour shift." },
              { t: "Clear pay upfront", b: "Every listing shows pay per worker, hours, and whether food, uniform and transport are covered." },
              { t: "A verified record", b: "Completed events and vendor reviews can't be edited by you or faked — which is what makes them worth something." },
              { t: "Levels that unlock work", b: "Some events require Level 2 or higher. Completing events is how you reach them." },
              { t: "Direct vendor contact", b: "Once you're accepted, message the vendor about call time, uniform and anything you need to know." },
              { t: "One profile, every vendor", b: "Your history follows you instead of restarting with each new catering company." },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 50}>
                <div className="card h-full p-5">
                  <CheckCircle2 size={18} className="text-forest-500" />
                  <h3 className="mt-3 font-display font-bold">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.b}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-page py-16">
          <Reveal>
            <h2 className="font-display text-2xl font-bold tracking-tight">The five levels</h2>
            <p className="mt-3 max-w-xl text-ink-soft">
              Levels are based on completed events. Your rating and attendance rate sit alongside them on your profile.
            </p>
          </Reveal>
          <div className="mt-8 overflow-hidden rounded-lg border border-line">
            {levels.map((lv, i) => (
              <div key={lv.l} className={`flex flex-col gap-1 bg-white p-5 sm:flex-row sm:items-center sm:justify-between ${i > 0 ? "border-t border-line" : ""}`}>
                <div>
                  <p className="font-display font-bold text-ink">{lv.l}</p>
                  <p className="mt-0.5 text-sm text-ink-soft">{lv.r}</p>
                </div>
                <p className="text-sm font-semibold text-forest-500">{lv.n} completed</p>
              </div>
            ))}
          </div>
          <Link to="/signup" className="btn-primary mt-8">Create a worker account<ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}

// --------------------------------------------------------------------------
export function ForVendorsPage() {
  useDocumentTitle("For vendors");

  return (
    <>
      <PageHeader
        eyebrow="For vendors"
        title="Staff your events with workers you can actually assess"
        intro="Post an event, see who applies, and judge them on their platform history rather than a phone call and a hope. Verification, applications and crew messaging all live in one place."
      />

      <section className="border-b border-line bg-white">
        <div className="container-page py-16">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "Post in minutes", b: "A six-step form covers event details, location, timing, crew size, pay and facilities. Publish and applications start arriving." },
              { t: "Judge on real history", b: "Each applicant card shows level, rating, attendance rate, completed events and skills before you decide." },
              { t: "You choose every worker", b: "Nothing is auto-accepted. Accept or reject each applicant yourself." },
              { t: "Track crew progress", b: "See at a glance how many of your required workers are confirmed and how many spots are still open." },
              { t: "Message your crew", b: "One thread per event, so call time and uniform instructions don't get lost in phone messages." },
              { t: "Review and re-hire", b: "Close the event, rate each worker, and build a pool of people you'd book again." },
            ].map((c, i) => (
              <Reveal key={c.t} delay={i * 50}>
                <div className="card h-full p-5">
                  <CheckCircle2 size={18} className="text-forest-500" />
                  <h3 className="mt-3 font-display font-bold">{c.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{c.b}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="card mt-10 flex flex-col gap-4 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-lg font-bold">Currently serving {LOCATIONS.length} districts</h2>
              <p className="mt-1 text-sm text-ink-soft">{LOCATIONS.join(" · ")}</p>
            </div>
            <Link to="/signup" className="btn-primary shrink-0">Register your business</Link>
          </div>
        </div>
      </section>
    </>
  );
}

// --------------------------------------------------------------------------
export function AboutPage() {
  useDocumentTitle("About");

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Built for the people who actually run events"
        intro="CaterConnect started from a simple observation: in Kerala, thousands of students and part-time workers staff weddings, temple festivals and college events every season — and none of that work follows them anywhere."
      />

      <section className="bg-white">
        <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <div className="max-w-xl space-y-5 leading-relaxed text-ink-soft">
              <p>
                A worker who has served forty weddings has no way to prove it. A vendor staffing a 400-guest reception has no way to check.
                So both sides fall back on phone calls, word of mouth, and hoping the crew turns up.
              </p>
              <p>
                CaterConnect turns completed work into a record. When a vendor closes an event, they rate each worker they booked —
                quality, punctuality, teamwork, professional behaviour. That review is attached to a real event, and neither side can edit it afterwards.
              </p>
              <p>
                Over time those events stack into a level, from Beginner through to Expert. It isn't a game score. It's the closest thing
                temporary event work has to a CV, and it's the reason a vendor in Kochi can confidently book someone they've never met from Kunnamkulam.
              </p>
              <p>
                We're focused on Thrissur and Ernakulam districts first, because that's where the density of weddings, temple festivals and
                college events makes the network genuinely useful from day one.
              </p>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="card p-6">
              <h2 className="font-display font-bold">What we're not</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                Not a general job board. Not a gig app that takes a cut of every shift. Not a place to upload a self-written resume.
              </p>
              <h2 className="mt-6 font-display font-bold">What we are</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                A staffing platform where the work itself creates the reputation — and the reputation makes the next booking easier for both sides.
              </p>
              <Link to="/signup" className="btn-primary mt-6 w-full">Create an account</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

// --------------------------------------------------------------------------
export function NotFoundPage() {
  useDocumentTitle("Page not found");
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-sm font-semibold text-forest-500">404</p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">This page doesn't exist</h1>
      <p className="mt-3 max-w-md text-ink-soft">The link may be out of date, or the event may have been closed by the vendor.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-primary">Back to home</Link>
        <Link to="/events" className="btn-secondary">Browse events</Link>
      </div>
    </div>
  );
}
