import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, MapPin, Calendar, Clock, Users, MessageSquare, CheckCircle2, UserX, Inbox } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useAsync } from "../../hooks/useAsync";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useToast } from "../../context/ToastContext";
import { Button } from "../../components/ui/Button";
import { Modal } from "../../components/ui/Modal";
import { Badge } from "../../components/ui/Badge";
import { Tabs } from "../../components/ui/Tabs";
import { Avatar } from "../../components/ui/Avatar";
import { Rating } from "../../components/ui/Rating";
import { LevelBadge } from "../../components/ui/LevelBadge";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { Chip } from "../../components/ui/Chip";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { RowSkeletonList } from "../../components/ui/LoadingState";
import { ReviewWorkersModal } from "./ReviewWorkersModal";
import { formatINR, formatDate, formatTimeRange, countdownLabel } from "../../utils/format";
import * as eventService from "../../services/eventService";
import * as applicationService from "../../services/applicationService";
import type { VendorProfile, WorkerProfile } from "../../types";

type Tab = "applicants" | "crew";

export function ManageEventPage() {
  const { id = "" } = useParams();
  const { user } = useAuth();
  const vendor = user as VendorProfile;
  const toast = useToast();
  const navigate = useNavigate();

  const [tab, setTab] = useState<Tab>("applicants");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [closeOpen, setCloseOpen] = useState(false);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [closing, setClosing] = useState(false);

  const { data, loading, error, reload } = useAsync(async () => {
    const event = await eventService.getEvent(id);
    const applicants = await applicationService.listApplicantsForEvent(id);
    return { event, applicants };
  }, [id]);

  useDocumentTitle(data?.event?.title ?? "Manage event");

  if (loading) return <div className="mx-auto max-w-4xl"><RowSkeletonList count={4} /></div>;
  if (error) return <div className="mx-auto max-w-4xl"><ErrorState message={error} onRetry={reload} /></div>;
  if (!data?.event) {
    return (
      <div className="mx-auto max-w-4xl">
        <EmptyState title="Event not found" description="It may have been removed." action={<Link to="/vendor/events" className="btn-primary">Back to events</Link>} />
      </div>
    );
  }

  const { event, applicants } = data;
  const pending = applicants.filter((a) => a.application.status === "pending");
  const crew = applicants.filter((a) => ["accepted", "completed"].includes(a.application.status));
  const remaining = Math.max(0, event.workersRequired - event.workersSelected);
  const isCompleted = event.status === "completed";

  const respond = async (applicationId: string, status: "accepted" | "rejected", name: string) => {
    setBusyId(applicationId);
    await applicationService.respondToApplication(applicationId, status);
    setBusyId(null);
    toast.show(status === "accepted" ? `${name} added to your crew.` : `${name} was not selected.`, status === "accepted" ? "success" : "info");
    reload();
  };

  const closeEvent = async () => {
    setClosing(true);
    await eventService.closeEvent(event.id);
    setClosing(false);
    setCloseOpen(false);
    if (crew.length > 0) setReviewOpen(true);
    else {
      toast.show("Event closed.");
      reload();
    }
  };

  const visible = tab === "applicants" ? pending : crew;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <Link to="/vendor/events" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-forest-500">
        <ArrowLeft size={15} />
        Back to events
      </Link>

      {/* Event summary */}
      <section className="card p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-forest-500">{event.category}</p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight">{event.title}</h1>
            <p className="mt-1 text-sm text-ink-soft">{event.address}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            {isCompleted ? <Badge tone="info">Completed</Badge> : remaining > 0 ? <Badge tone="warning">{remaining} workers needed</Badge> : <Badge tone="success">Fully staffed</Badge>}
            {!isCompleted && <span className="text-sm text-ink-faint">{countdownLabel(event.date)}</span>}
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-y border-line py-5 text-sm sm:grid-cols-4">
          <div>
            <dt className="flex items-center gap-1.5 text-xs text-ink-faint"><MapPin size={12} />Location</dt>
            <dd className="mt-0.5 font-medium">{event.location}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs text-ink-faint"><Calendar size={12} />Date</dt>
            <dd className="mt-0.5 font-medium">{formatDate(event.date)}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs text-ink-faint"><Clock size={12} />Time</dt>
            <dd className="mt-0.5 font-medium">{formatTimeRange(event.startTime, event.endTime)}</dd>
          </div>
          <div>
            <dt className="text-xs text-ink-faint">Payment</dt>
            <dd className="mt-0.5 font-medium">{formatINR(event.paymentPerWorker)} each</dd>
          </div>
        </dl>

        <div className="mt-5 flex items-center gap-3">
          <ProgressBar progress={event.workersSelected / event.workersRequired} className="flex-1" />
          <span className="shrink-0 text-sm text-ink-soft">
            <Users size={13} className="mr-1 inline" />
            {event.workersSelected} of {event.workersRequired} confirmed
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Link to="/vendor/chat" className="btn-secondary"><MessageSquare size={15} />Message crew</Link>
          <Link to={`/events/${event.id}`} className="btn-ghost">See worker view</Link>
          {!isCompleted && (
            <Button variant="secondary" className="sm:ml-auto" onClick={() => setCloseOpen(true)}>
              <CheckCircle2 size={15} />
              Complete and close event
            </Button>
          )}
          {isCompleted && crew.length > 0 && (
            <Button variant="secondary" className="sm:ml-auto" onClick={() => setReviewOpen(true)}>Review workers</Button>
          )}
        </div>
      </section>

      <Tabs
        value={tab}
        onChange={setTab}
        tabs={[
          { value: "applicants", label: "Applicants", count: pending.length },
          { value: "crew", label: "Selected crew", count: crew.length },
        ]}
      />

      {visible.length === 0 ? (
        <EmptyState
          icon={<Inbox size={22} />}
          title={tab === "applicants" ? "No applications waiting" : "No workers selected yet"}
          description={
            tab === "applicants"
              ? "Workers who apply appear here with their level, rating and attendance so you can decide."
              : "Accept applicants and they'll show up here as your confirmed crew."
          }
        />
      ) : (
        <ul className="space-y-3">
          {visible.map(({ application, worker }) => (
            <li key={application.id}>
              <ApplicantRow
                worker={worker}
                busy={busyId === application.id}
                showActions={tab === "applicants" && !isCompleted}
                onAccept={() => respond(application.id, "accepted", worker.name)}
                onReject={() => respond(application.id, "rejected", worker.name)}
              />
            </li>
          ))}
        </ul>
      )}

      <Modal
        open={closeOpen}
        onClose={() => setCloseOpen(false)}
        title="Complete and close this event?"
        description={event.title}
        footer={
          <>
            <Button variant="secondary" onClick={() => setCloseOpen(false)}>Cancel</Button>
            <Button loading={closing} onClick={closeEvent}>Close event</Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-ink-soft">
          Closing the event stops new applications and moves it into your completed list. You'll then be asked to rate each of the{" "}
          {crew.length} worker{crew.length === 1 ? "" : "s"} you selected — those ratings become part of their permanent record.
        </p>
      </Modal>

      <ReviewWorkersModal
        open={reviewOpen}
        onClose={() => { setReviewOpen(false); reload(); }}
        onFinished={() => { setReviewOpen(false); navigate("/vendor/events"); }}
        event={event}
        workers={crew.map((c) => c.worker)}
        vendorId={vendor.id}
        vendorName={vendor.businessName}
      />
    </div>
  );
}

function ApplicantRow({
  worker,
  busy,
  showActions,
  onAccept,
  onReject,
}: {
  worker: WorkerProfile;
  busy: boolean;
  showActions: boolean;
  onAccept: () => void;
  onReject: () => void;
}) {
  return (
    <article className="card p-5">
      <div className="flex flex-wrap items-start gap-3">
        <Avatar name={worker.name} size={48} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display font-bold">
              <Link to={`/workers/${worker.id}`} className="hover:text-forest-500">{worker.name}</Link>
            </h3>
            <Rating value={worker.rating} />
          </div>
          <p className="mt-1 text-sm text-ink-soft">{worker.location}</p>
          <div className="mt-2"><LevelBadge level={worker.level} size="sm" /></div>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-3 gap-4 border-y border-line py-4 text-sm">
        <div><dt className="text-xs text-ink-faint">Events completed</dt><dd className="mt-0.5 font-semibold">{worker.eventsCompleted}</dd></div>
        <div><dt className="text-xs text-ink-faint">Attendance</dt><dd className="mt-0.5 font-semibold">{worker.attendanceRate}%</dd></div>
        <div><dt className="text-xs text-ink-faint">Rating</dt><dd className="mt-0.5 font-semibold">{worker.rating ? worker.rating.toFixed(1) : "New"}</dd></div>
      </dl>

      {worker.skills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {worker.skills.map((s) => <Chip key={s} label={s} className="px-2.5 py-1 text-xs" />)}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        <Link to={`/workers/${worker.id}`} className="btn-secondary">View profile</Link>
        {showActions && (
          <>
            <Button loading={busy} onClick={onAccept} className="sm:ml-auto"><CheckCircle2 size={15} />Accept</Button>
            <Button variant="danger" disabled={busy} onClick={onReject}><UserX size={15} />Reject</Button>
          </>
        )}
      </div>
    </article>
  );
}
