import { useState } from "react";
import { Link } from "react-router-dom";
import { FileSearch } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Tabs } from "../../components/ui/Tabs";
import { ApplicationStatusBadge } from "../../components/ui/ApplicationStatus";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { formatINR, formatDate } from "../../utils/format";
import * as applicationService from "../../services/applicationService";
import * as eventService from "../../services/eventService";
import type { ApplicationStatus, Application, CateringEvent } from "../../types";

const EMPTY_COPY: Record<ApplicationStatus, { title: string; body: string }> = {
  pending: { title: "No applications waiting", body: "When you apply to an event, it sits here until the vendor accepts or passes." },
  accepted: { title: "No accepted applications yet", body: "Accepted events appear here and in your upcoming events with a countdown." },
  rejected: { title: "Nothing here", body: "Applications a vendor passed on show up here. It usually just means the crew filled up." },
  completed: { title: "No completed events yet", body: "Once you work an event and the vendor closes it, it moves here and into your work history." },
};

export function ApplicationsPage() {
  useDocumentTitle("Applications");
  const { user } = useAuth();
  const [tab, setTab] = useState<ApplicationStatus>("pending");

  const { data, loading, error, reload } = useAsync(async () => {
    const applications = await applicationService.listByWorker(user!.id);
    const events = await Promise.all(applications.map((a) => eventService.getEvent(a.eventId)));
    return applications
      .map((application, i) => ({ application, event: events[i] }))
      .filter((p): p is { application: Application; event: CateringEvent } => !!p.event);
  }, [user!.id]);

  const pairs = data ?? [];
  const counts = (status: ApplicationStatus) => pairs.filter((p) => p.application.status === status).length;
  const visible = pairs.filter((p) => p.application.status === tab);

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header>
        <h1 className="font-display text-2xl font-bold tracking-tight">Applications</h1>
        <p className="mt-1 text-ink-soft">Every event you've applied to and where it stands.</p>
      </header>

      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { value: "pending", label: "Pending", count: counts("pending") },
          { value: "accepted", label: "Accepted", count: counts("accepted") },
          { value: "rejected", label: "Not selected", count: counts("rejected") },
          { value: "completed", label: "Completed", count: counts("completed") },
        ]}
      />

      {loading ? (
        <RowSkeletonList count={4} />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={<FileSearch size={22} />}
          title={EMPTY_COPY[tab].title}
          description={EMPTY_COPY[tab].body}
          action={<Link to="/worker/events" className="btn-primary">Find events</Link>}
        />
      ) : (
        <ul className="space-y-3">
          {visible.map(({ application, event }) => (
            <li key={application.id}>
              <article className="card-hover p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-forest-500">{event.category}</p>
                    <h2 className="mt-1 font-display font-bold">
                      <Link to={`/events/${event.id}`} className="hover:text-forest-500">{event.title}</Link>
                    </h2>
                    <p className="mt-1 text-sm text-ink-soft">{event.vendorName} · {event.location}</p>
                  </div>
                  <ApplicationStatusBadge status={application.status} />
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm sm:grid-cols-4">
                  <div><dt className="text-xs text-ink-faint">Event date</dt><dd className="mt-0.5 font-medium">{formatDate(event.date)}</dd></div>
                  <div><dt className="text-xs text-ink-faint">Payment</dt><dd className="mt-0.5 font-medium">{formatINR(event.paymentPerWorker)}</dd></div>
                  <div><dt className="text-xs text-ink-faint">Applied</dt><dd className="mt-0.5 font-medium">{formatDate(application.appliedAt)}</dd></div>
                  <div>
                    <dt className="text-xs text-ink-faint">Vendor replied</dt>
                    <dd className="mt-0.5 font-medium">{application.respondedAt ? formatDate(application.respondedAt) : "Not yet"}</dd>
                  </div>
                </dl>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
