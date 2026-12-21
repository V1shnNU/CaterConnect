import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Utensils, Shirt, Bus } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";
import { Chip } from "../../components/ui/Chip";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { LOCATIONS, EVENT_CATEGORIES, SKILLS } from "../../data/locations";
import { formatINR, formatDate, formatTimeRange } from "../../utils/format";
import * as eventService from "../../services/eventService";
import type { VendorProfile, EventCategory, LevelNumber } from "../../types";
import { cn } from "../../utils/cn";

const STEPS = ["Event details", "Location", "Date & time", "Crew", "Payment & facilities", "Review"];

export function CreateEventPage() {
  useDocumentTitle("Create event");
  const { user } = useAuth();
  const vendor = user as VendorProfile;
  const navigate = useNavigate();
  const toast = useToast();

  const [step, setStep] = useState(0);
  const [publishing, setPublishing] = useState(false);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<EventCategory>("Wedding Catering");
  const [description, setDescription] = useState("");
  const [responsibilities, setResponsibilities] = useState("");
  const [requirements, setRequirements] = useState("");
  const [location, setLocation] = useState<string>(vendor.location);
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("17:00");
  const [endTime, setEndTime] = useState("23:00");
  const [workersRequired, setWorkersRequired] = useState("6");
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);
  const [minLevel, setMinLevel] = useState("1");
  const [payment, setPayment] = useState("800");
  const [food, setFood] = useState(true);
  const [uniform, setUniform] = useState(true);
  const [transportation, setTransportation] = useState(false);

  const canContinue = () => {
    if (step === 0) return title.trim().length > 2 && description.trim().length > 10;
    if (step === 1) return address.trim().length > 3;
    if (step === 2) return Boolean(date);
    if (step === 3) return Number(workersRequired) > 0;
    if (step === 4) return Number(payment) > 0;
    return true;
  };

  const publish = async () => {
    setPublishing(true);
    const event = await eventService.createEvent(
      {
        vendorId: vendor.id,
        vendorName: vendor.businessName,
        title: title.trim(),
        category,
        description: description.trim(),
        responsibilities: responsibilities.split("\n").map((r) => r.trim()).filter(Boolean),
        requirements: requirements.split("\n").map((r) => r.trim()).filter(Boolean),
        location,
        address: address.trim(),
        date,
        startTime,
        endTime,
        paymentPerWorker: Number(payment),
        workersRequired: Number(workersRequired),
        minLevel: Number(minLevel) as LevelNumber,
        requiredSkills,
        facilities: { food, uniform, transportation },
      },
      vendor.rating
    );
    setPublishing(false);
    toast.show("Event published. Workers nearby can apply now.");
    navigate(`/vendor/events/${event.id}`);
  };

  const toggleSkill = (s: string) =>
    setRequiredSkills((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  return (
    <div className="mx-auto max-w-2xl">
      <header className="mb-6">
        <button onClick={() => navigate("/vendor/events")} className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-forest-500">
          <ArrowLeft size={15} />
          Back to events
        </button>
        <h1 className="mt-4 font-display text-2xl font-bold tracking-tight">Create an event</h1>
        <p className="mt-1 text-ink-soft">Step {step + 1} of {STEPS.length} — {STEPS[step]}</p>
        <ProgressBar progress={(step + 1) / STEPS.length} className="mt-4" />
      </header>

      <div key={step} className="card animate-fade-up space-y-5 p-5 sm:p-6">
        {step === 0 && (
          <>
            <div>
              <label htmlFor="ce-title" className="label">Event name</label>
              <input id="ce-title" value={title} onChange={(e) => setTitle(e.target.value)} className="input" placeholder="Reception Wedding Catering" />
            </div>
            <div>
              <label htmlFor="ce-category" className="label">Event type</label>
              <Select id="ce-category" value={category} onChange={(e) => setCategory(e.target.value as EventCategory)} options={EVENT_CATEGORIES.map((c) => ({ value: c, label: c }))} />
            </div>
            <div>
              <label htmlFor="ce-desc" className="label">Description</label>
              <textarea id="ce-desc" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className="input resize-none" placeholder="Guest count, venue type, and what the crew will be walking into." />
            </div>
            <div>
              <label htmlFor="ce-resp" className="label">What the crew will do <span className="font-normal text-ink-faint">· one per line</span></label>
              <textarea id="ce-resp" rows={4} value={responsibilities} onChange={(e) => setResponsibilities(e.target.value)} className="input resize-none" placeholder={"Set up buffet stations\nServe guests through the reception\nClear and pack up after service"} />
            </div>
            <div>
              <label htmlFor="ce-req" className="label">What you expect from workers <span className="font-normal text-ink-faint">· one per line</span></label>
              <textarea id="ce-req" rows={3} value={requirements} onChange={(e) => setRequirements(e.target.value)} className="input resize-none" placeholder={"Comfortable on your feet for 6 hours\nPrior serving experience preferred"} />
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div>
              <label htmlFor="ce-loc" className="label">District</label>
              <Select id="ce-loc" value={location} onChange={(e) => setLocation(e.target.value)} options={LOCATIONS.map((l) => ({ value: l, label: l }))} />
            </div>
            <div>
              <label htmlFor="ce-address" className="label">Venue address</label>
              <textarea id="ce-address" rows={3} value={address} onChange={(e) => setAddress(e.target.value)} className="input resize-none" placeholder="Sree Narayana Auditorium, Round South, Thrissur" />
              <p className="mt-1.5 text-xs text-ink-faint">Workers see this before applying, so they can judge the travel.</p>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div>
              <label htmlFor="ce-date" className="label">Event date</label>
              <input id="ce-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="ce-start" className="label">Call time</label>
                <input id="ce-start" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} className="input" />
              </div>
              <div>
                <label htmlFor="ce-end" className="label">Expected finish</label>
                <input id="ce-end" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} className="input" />
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div>
              <label htmlFor="ce-workers" className="label">How many workers do you need?</label>
              <input id="ce-workers" type="number" min={1} max={100} value={workersRequired} onChange={(e) => setWorkersRequired(e.target.value)} className="input" />
            </div>
            <div>
              <p className="label">Skills wanted <span className="font-normal text-ink-faint">· optional</span></p>
              <div className="flex flex-wrap gap-2">
                {SKILLS.map((s) => <Chip key={s} label={s} selected={requiredSkills.includes(s)} onClick={() => toggleSkill(s)} />)}
              </div>
            </div>
            <div>
              <label htmlFor="ce-level" className="label">Minimum worker level</label>
              <Select
                id="ce-level"
                value={minLevel}
                onChange={(e) => setMinLevel(e.target.value)}
                options={[
                  { value: "1", label: "Level 1 — open to everyone" },
                  { value: "2", label: "Level 2 — some experience" },
                  { value: "3", label: "Level 3 — experienced only" },
                  { value: "4", label: "Level 4 — professionals only" },
                ]}
              />
              <p className="mt-1.5 text-xs text-ink-faint">A higher bar means fewer applicants. Level 1 is right for most events.</p>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div>
              <label htmlFor="ce-pay" className="label">Payment per worker (₹)</label>
              <input id="ce-pay" type="number" min={0} step={50} value={payment} onChange={(e) => setPayment(e.target.value)} className="input" />
              <p className="mt-1.5 text-xs text-ink-faint">Most events in this region pay between ₹650 and ₹1,000 per worker.</p>
            </div>
            <div>
              <p className="label">What you provide</p>
              <div className="space-y-2">
                {[
                  { on: food, set: setFood, icon: Utensils, label: "Food during the shift" },
                  { on: uniform, set: setUniform, icon: Shirt, label: "Uniform" },
                  { on: transportation, set: setTransportation, icon: Bus, label: "Transport to the venue" },
                ].map(({ on, set, icon: Icon, label }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => set(!on)}
                    aria-pressed={on}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-md border px-4 py-3 text-left transition-colors",
                      on ? "border-forest-500 bg-forest-50" : "border-line bg-white hover:border-forest-200"
                    )}
                  >
                    <Icon size={17} className={on ? "text-forest-500" : "text-ink-faint"} />
                    <span className="flex-1 text-sm font-medium text-ink">{label}</span>
                    <span className={cn("flex h-[18px] w-[18px] items-center justify-center rounded-full border", on ? "border-forest-500 bg-forest-500" : "border-line")}>
                      {on && <Check size={11} className="text-white" strokeWidth={3} />}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 5 && (
          <div className="space-y-5">
            <div>
              <p className="text-sm font-semibold text-forest-500">{category}</p>
              <h2 className="mt-1 font-display text-xl font-bold">{title || "Untitled event"}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{description || "No description added."}</p>
            </div>

            <dl className="grid grid-cols-2 gap-4 border-y border-line py-5 text-sm">
              <div><dt className="text-xs text-ink-faint">Location</dt><dd className="mt-0.5 font-medium">{location}</dd></div>
              <div><dt className="text-xs text-ink-faint">Date</dt><dd className="mt-0.5 font-medium">{date ? formatDate(date, { weekday: "short" }) : "Not set"}</dd></div>
              <div><dt className="text-xs text-ink-faint">Time</dt><dd className="mt-0.5 font-medium">{formatTimeRange(startTime, endTime)}</dd></div>
              <div><dt className="text-xs text-ink-faint">Crew size</dt><dd className="mt-0.5 font-medium">{workersRequired} workers</dd></div>
              <div><dt className="text-xs text-ink-faint">Payment</dt><dd className="mt-0.5 font-medium">{formatINR(Number(payment) || 0)} each</dd></div>
              <div><dt className="text-xs text-ink-faint">Minimum level</dt><dd className="mt-0.5 font-medium">Level {minLevel}+</dd></div>
            </dl>

            <div>
              <p className="text-xs text-ink-faint">Venue</p>
              <p className="mt-0.5 text-sm">{address || "No address added."}</p>
            </div>

            <div>
              <p className="text-xs text-ink-faint">Provided</p>
              <p className="mt-0.5 text-sm">
                {[food && "Food", uniform && "Uniform", transportation && "Transport"].filter(Boolean).join(" · ") || "Nothing provided"}
              </p>
            </div>

            {requiredSkills.length > 0 && (
              <div>
                <p className="mb-2 text-xs text-ink-faint">Skills wanted</p>
                <div className="flex flex-wrap gap-1.5">{requiredSkills.map((s) => <Chip key={s} label={s} />)}</div>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} icon={<ArrowLeft size={15} />}>
          Back
        </Button>
        {step < STEPS.length - 1 ? (
          <Button onClick={() => setStep((s) => s + 1)} disabled={!canContinue()}>
            Continue
            <ArrowRight size={15} />
          </Button>
        ) : (
          <Button loading={publishing} onClick={publish}>Publish event</Button>
        )}
      </div>
    </div>
  );
}
