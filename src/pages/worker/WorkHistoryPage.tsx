import { useState } from "react";
import { Link } from "react-router-dom";
import { History, Star } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { Select } from "../../components/ui/Select";
import { Badge } from "../../components/ui/Badge";
import { StatTile } from "../../components/ui/StatTile";
import { formatINR, formatDate } from "../../utils/format";
import { EVENT_CATEGORIES } from "../../data/locations";
import * as applicationService from "../../services/applicationService";
import * as eventService from "../../services/eventService";
import * as reviewService from "../../services/reviewService";
import type { CateringEvent, Review } from "../../types";

function Stars({ value }: { value: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={13} className={i <= value ? "fill-marigold-500 text-marigold-500" : "text-line"} />
      ))}
    </span>
  );
}

export function WorkHistoryPage() {
  useDocumentTitle("Work history");
  const { user } = useAuth();
  const [category, setCategory] = useState("");
  const [minRating, setMinRating] = useState("");
  const [sort, setSort] = useState("recent");

  const { data, loading, error, reload } = useAsync(async () => {
    const applications = (await applicationService.listByWorker(user!.id)).filter((a) => a.status === "completed");
    const events = await Promise.all(applications.map((a) => eventService.getEvent(a.eventId)));
    const reviews = await reviewService.listForWorker(user!.id);
    return applications
      .map((application, i) => ({
        application,
        event: events[i],
        review: reviews.find((r) => r.eventId === application.eventId) ?? null,
      }))
      .filter((p): p is { application: typeof p.application; event: CateringEvent; review: Review | null } => !!p.event);
  }, [user!.id]);

  const all = data ?? [];
  const totalEarned = all.reduce((sum, p) => sum + p.event.paymentPerWorker, 0);
  const rated = all.filter((p) => p.review);
  const avgRating = rated.length ? rated.reduce((s, p) => s + p.review!.scores.overall, 0) / rated.length : 0;

  let visible = all.filter((p) => {
    if (category && p.event.category !== category) return false;
    if (minRating && (!p.review || p.review.scores.overall < Number(minRating))) return false;
    return true;
  });
  visible = [...visible].sort((a, b) =>
    sort === "rating"
      ? (b.review?.scores.overall ?? 0) - (a.review?.scores.overall ?? 0)
      : new Date(b.event.date).getTime() - new Date(a.event.date).getTime()
  );

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header>
        <h1 className="font-display text-2xl font-bold tracking-tight">Work history</h1>
        <p className="mt-1 text-ink-soft">Every event you've completed on CaterConnect.</p>
      </header>

      <div className="grid grid-cols-3 gap-3">
        <StatTile label="Events completed" value={all.length} />
        <StatTile label="Total earned" value={totalEarned} prefix="₹" />
        <StatTile label="Average rating" value={Math.round(avgRating * 10) / 10} />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Select value={category} onChange={(e) => setCategory(e.target.value)} placeholder="All event types" options={EVENT_CATEGORIES.map((c) => ({ value: c, label: c }))} aria-label="Filter by event type" />
        <Select
          value={minRating}
          onChange={(e) => setMinRating(e.target.value)}
          options={[
            { value: "", label: "Any rating" },
            { value: "4", label: "4 stars and up" },
            { value: "5", label: "5 stars only" },
          ]}
          aria-label="Filter by rating"
        />
        <Select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          options={[
            { value: "recent", label: "Most recent" },
            { value: "rating", label: "Highest rated" },
          ]}
          aria-label="Sort history"
        />
      </div>

      {loading ? (
        <RowSkeletonList count={4} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : all.length === 0 ? (
        <EmptyState
          icon={<History size={22} />}
          title="No completed events yet"
          description="Work your first event and it'll be recorded here permanently, along with the vendor's review."
          action={<Link to="/worker/events" className="btn-primary">Find your first event</Link>}
        />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<History size={22} />}
          title="Nothing matches those filters"
          description="Try a different event type or lower the rating filter."
        />
      ) : (
        <ul className="space-y-3">
          {visible.map(({ application, event, review }) => (
            <li key={application.id}>
              <article className="card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-forest-500">{event.category}</p>
                    <h2 className="mt-1 font-display font-bold">
                      <Link to={`/events/${event.id}`} className="hover:text-forest-500">{event.title}</Link>
                    </h2>
                    <p className="mt-1 text-sm text-ink-soft">{event.vendorName} · {event.location} · {formatDate(event.date)}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display font-bold">{formatINR(event.paymentPerWorker)}</p>
                    <div className="mt-1 flex justify-end">
                      {review ? <Stars value={review.scores.overall} /> : <Badge tone="warning">Review pending</Badge>}
                    </div>
                  </div>
                </div>

                {review?.comment && (
                  <blockquote className="mt-4 border-l-2 border-forest-500 bg-canvas py-3 pl-4 pr-3 text-sm leading-relaxed text-ink-soft">
                    {review.comment}
                  </blockquote>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
