import { useState } from "react";
import { Search, UserSearch, X } from "lucide-react";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { WorkerCard } from "../../components/cards/WorkerCard";
import { CardSkeletonGrid } from "../../components/ui/LoadingState";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { Select } from "../../components/ui/Select";
import { Chip } from "../../components/ui/Chip";
import { Button } from "../../components/ui/Button";
import { LOCATIONS, SKILLS } from "../../data/locations";
import * as userService from "../../services/userService";

export function WorkerSearchPage() {
  useDocumentTitle("Find workers");

  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [minLevel, setMinLevel] = useState("");
  const [minRating, setMinRating] = useState("");
  const [skills, setSkills] = useState<string[]>([]);

  const { data, loading, error, reload } = useAsync(
    () =>
      userService.listWorkers({
        query: query || undefined,
        location: location || undefined,
        minLevel: minLevel ? Number(minLevel) : undefined,
        minRating: minRating ? Number(minRating) : undefined,
        skills: skills.length ? skills : undefined,
      }),
    [query, location, minLevel, minRating, skills.join(",")]
  );

  const workers = data ?? [];
  const activeFilters = [location, minLevel, minRating].filter(Boolean).length + skills.length;

  const clearAll = () => {
    setQuery("");
    setLocation("");
    setMinLevel("");
    setMinRating("");
    setSkills([]);
  };

  const toggleSkill = (s: string) => setSkills((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <header>
        <h1 className="font-display text-2xl font-bold tracking-tight">Find workers</h1>
        <p className="mt-1 text-ink-soft">
          {loading ? "Searching…" : `${workers.length} worker${workers.length === 1 ? "" : "s"} match your filters.`}
        </p>
      </header>

      <div className="card space-y-4 p-5">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="input pl-10"
            placeholder="Search workers near Thrissur by name or skill"
            aria-label="Search workers"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <Select value={location} onChange={(e) => setLocation(e.target.value)} placeholder="All districts" options={LOCATIONS.map((l) => ({ value: l, label: l }))} aria-label="Filter by district" />
          <Select
            value={minLevel}
            onChange={(e) => setMinLevel(e.target.value)}
            options={[
              { value: "", label: "Any level" },
              { value: "2", label: "Level 2 and up" },
              { value: "3", label: "Level 3 and up" },
              { value: "4", label: "Level 4 and up" },
              { value: "5", label: "Level 5 only" },
            ]}
            aria-label="Filter by level"
          />
          <Select
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            options={[
              { value: "", label: "Any rating" },
              { value: "4", label: "4.0 and above" },
              { value: "4.5", label: "4.5 and above" },
            ]}
            aria-label="Filter by rating"
          />
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-ink-soft">Skills</p>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map((s) => <Chip key={s} label={s} selected={skills.includes(s)} onClick={() => toggleSkill(s)} />)}
          </div>
        </div>

        {activeFilters > 0 && (
          <button onClick={clearAll} className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-500 hover:text-forest-600">
            <X size={14} />
            Clear all filters
          </button>
        )}
      </div>

      {loading ? (
        <CardSkeletonGrid count={6} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : workers.length === 0 ? (
        <EmptyState
          icon={<UserSearch size={22} />}
          title="No workers match these filters"
          description="Try a wider district, a lower level requirement, or fewer required skills."
          action={<Button variant="secondary" onClick={clearAll}>Clear filters</Button>}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {workers.map((w) => <WorkerCard key={w.id} worker={w} />)}
        </div>
      )}
    </div>
  );
}
