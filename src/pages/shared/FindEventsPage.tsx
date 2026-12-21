import { useState } from "react";
import { Link } from "react-router-dom";
import { SlidersHorizontal, X, CalendarX2, Search } from "lucide-react";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useAuth } from "../../context/AuthContext";
import { EventCard } from "../../components/cards/EventCard";
import { CardSkeletonGrid } from "../../components/ui/LoadingState";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { Select } from "../../components/ui/Select";
import { Button } from "../../components/ui/Button";
import { LOCATIONS, EVENT_CATEGORIES } from "../../data/locations";
import * as eventService from "../../services/eventService";
import type { EventFilters, EventSort } from "../../services/eventService";
import type { LevelNumber } from "../../types";
import { cn } from "../../utils/cn";

const SORTS: { value: EventSort; label: string }[] = [
  { value: "nearest", label: "Nearest first" },
  { value: "payment", label: "Highest payment" },
  { value: "latest", label: "Most recent" },
  { value: "best-match", label: "Best match" },
];

const PAYMENT_STEPS = [
  { value: "", label: "Any payment" },
  { value: "700", label: "₹700 and above" },
  { value: "800", label: "₹800 and above" },
  { value: "900", label: "₹900 and above" },
];

const DURATIONS = [
  { value: "", label: "Any duration" },
  { value: "5", label: "Up to 5 hours" },
  { value: "7", label: "Up to 7 hours" },
  { value: "9", label: "Up to 9 hours" },
];

const LEVELS = [
  { value: "", label: "Any level" },
  { value: "1", label: "Level 1 and up" },
  { value: "2", label: "Level 2 and up" },
  { value: "3", label: "Level 3 and up" },
];

/** Shared between the public /events page and the logged-in worker marketplace. */
export function FindEventsPage({ embedded = false }: { embedded?: boolean }) {
  useDocumentTitle("Find events");
  const { user } = useAuth();

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [minPayment, setMinPayment] = useState("");
  const [duration, setDuration] = useState("");
  const [level, setLevel] = useState("");
  const [sort, setSort] = useState<EventSort>("nearest");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filters: EventFilters = {
    query: query || undefined,
    location: location || undefined,
    category: category || undefined,
    minPayment: minPayment ? Number(minPayment) : undefined,
    maxDurationHours: duration ? Number(duration) : undefined,
    minLevel: level ? (Number(level) as LevelNumber) : undefined,
  };

  const { data, loading, error, reload } = useAsync(
    () => eventService.listEvents(filters, sort),
    [query, location, category, minPayment, duration, level, sort]
  );

  const events = data ?? [];
  const activeFilterCount = [location, category, minPayment, duration, level].filter(Boolean).length;

  const clearAll = () => {
    setLocation("");
    setCategory("");
    setMinPayment("");
    setDuration("");
    setLevel("");
    setQuery("");
  };

  const filterControls = (
    <div className="space-y-4">
      <div>
        <label htmlFor="f-location" className="label">District</label>
        <Select id="f-location" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="All districts" options={LOCATIONS.map((l) => ({ value: l, label: l }))} />
      </div>
      <div>
        <label htmlFor="f-category" className="label">Event type</label>
        <Select id="f-category" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="All event types" options={EVENT_CATEGORIES.map((c) => ({ value: c, label: c }))} />
      </div>
      <div>
        <label htmlFor="f-payment" className="label">Payment</label>
        <Select id="f-payment" value={minPayment} onChange={(e) => setMinPayment(e.target.value)} options={PAYMENT_STEPS} />
      </div>
      <div>
        <label htmlFor="f-duration" className="label">Shift length</label>
        <Select id="f-duration" value={duration} onChange={(e) => setDuration(e.target.value)} options={DURATIONS} />
      </div>
      <div>
        <label htmlFor="f-level" className="label">Experience level</label>
        <Select id="f-level" value={level} onChange={(e) => setLevel(e.target.value)} options={LEVELS} />
      </div>
      {activeFilterCount > 0 && (
        <button onClick={clearAll} className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-500 hover:text-forest-600">
          <X size={14} />
          Clear filters
        </button>
      )}
    </div>
  );

  return (
    <div className={cn(embedded ? "mx-auto max-w-6xl" : "container-page py-10")}>
      <header className={cn(embedded ? "" : "mb-8")}>
        <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">Find events</h1>
        <p className="mt-2 text-ink-soft">
          {loading ? "Loading open crews…" : `${events.length} event${events.length === 1 ? "" : "s"} hiring across Kerala right now.`}
        </p>
      </header>

      <div className={cn("grid gap-6 lg:grid-cols-[15rem_1fr]", embedded && "mt-6")}>
        {/* Desktop filter rail */}
        <aside className="hidden lg:block">
          <div className="sticky top-20 card p-5">
            <h2 className="mb-4 font-display font-bold">Filters</h2>
            {filterControls}
          </div>
        </aside>

        <div>
          {/* Search + sort */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="input pl-10"
                placeholder="Search by title, district or event type"
                aria-label="Search events"
              />
            </div>
            <div className="flex gap-2">
              <button onClick={() => setFiltersOpen(true)} className="btn-secondary lg:hidden">
                <SlidersHorizontal size={15} />
                Filters
                {activeFilterCount > 0 && <span className="rounded-full bg-forest-500 px-1.5 text-xs text-white">{activeFilterCount}</span>}
              </button>
              <Select
                value={sort}
                onChange={(e) => setSort(e.target.value as EventSort)}
                options={SORTS}
                aria-label="Sort events"
                className="min-w-[10rem]"
              />
            </div>
          </div>

          {/* Results */}
          {loading ? (
            <CardSkeletonGrid count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={reload} />
          ) : events.length === 0 ? (
            <EmptyState
              icon={<CalendarX2 size={22} />}
              title="No events match these filters"
              description="Try widening the district, lowering the payment floor, or clearing filters to see everything that's open."
              action={<Button variant="secondary" onClick={clearAll}>Clear filters</Button>}
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}

          {!user && !loading && events.length > 0 && (
            <div className="card mt-6 flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display font-bold">Want to apply?</h2>
                <p className="mt-1 text-sm text-ink-soft">Create a worker account to apply and start building your record.</p>
              </div>
              <Link to="/signup" className="btn-primary shrink-0">Create account</Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile filter sheet */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <div className="absolute inset-0 bg-ink/40 animate-fade-in" onClick={() => setFiltersOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] animate-fade-up overflow-y-auto rounded-t-lg border-t border-line bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Filters</h2>
              <button onClick={() => setFiltersOpen(false)} className="rounded-md p-1 text-ink-faint hover:bg-line2" aria-label="Close filters">
                <X size={18} />
              </button>
            </div>
            {filterControls}
            <Button fullWidth className="mt-5" onClick={() => setFiltersOpen(false)}>
              Show {events.length} event{events.length === 1 ? "" : "s"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
