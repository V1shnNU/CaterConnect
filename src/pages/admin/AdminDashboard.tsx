import { useState } from "react";
import { Users, Building2, CalendarRange, CheckCircle2, Star, ShieldAlert, FileStack, Flag } from "lucide-react";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { StatTile } from "../../components/ui/StatTile";
import { Tabs } from "../../components/ui/Tabs";
import { Badge } from "../../components/ui/Badge";
import { Avatar } from "../../components/ui/Avatar";
import { Rating } from "../../components/ui/Rating";
import { LevelBadge } from "../../components/ui/LevelBadge";
import { EmptyState } from "../../components/ui/EmptyState";
import { Logo } from "../../components/layout/Logo";
import { formatDate, formatINR } from "../../utils/format";
import { getCollection } from "../../services/db";
import { Link } from "react-router-dom";

type Tab = "overview" | "workers" | "vendors" | "events" | "applications" | "reviews" | "verification";

export function AdminDashboard() {
  useDocumentTitle("Admin");
  const [tab, setTab] = useState<Tab>("overview");

  const workers = getCollection("workers");
  const vendors = getCollection("vendors");
  const events = getCollection("events");
  const applications = getCollection("applications");
  const reviews = getCollection("reviews");

  const activeEvents = events.filter((e) => ["open", "filling", "full"].includes(e.status));
  const completedEvents = events.filter((e) => e.status === "completed");
  const pendingVendors = vendors.filter((v) => v.verificationStatus === "pending");
  const reportedReviews = reviews.filter((r) => r.reported);
  const avgWorkerRating = workers.length ? workers.reduce((s, w) => s + w.rating, 0) / workers.length : 0;

  return (
    <div className="min-h-screen bg-canvas">
      <header className="border-b border-line bg-white">
        <div className="container-page flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo to="/admin" />
            <Badge tone="neutral">Admin</Badge>
          </div>
          <Link to="/" className="text-sm font-medium text-ink-soft hover:text-forest-500">Back to site</Link>
        </div>
      </header>

      <div className="container-page space-y-5 py-8">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight">Platform overview</h1>
          <p className="mt-1 text-ink-soft">Everything happening across CaterConnect right now.</p>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-6">
          <StatTile label="Workers" value={workers.length} icon={<Users size={16} />} />
          <StatTile label="Vendors" value={vendors.length} icon={<Building2 size={16} />} />
          <StatTile label="Active events" value={activeEvents.length} icon={<CalendarRange size={16} />} />
          <StatTile label="Completed" value={completedEvents.length} icon={<CheckCircle2 size={16} />} />
          <StatTile label="Applications" value={applications.length} icon={<FileStack size={16} />} />
          <StatTile label="Avg worker rating" value={Math.round(avgWorkerRating * 10) / 10} icon={<Star size={16} />} />
        </div>

        <Tabs
          value={tab}
          onChange={setTab}
          tabs={[
            { value: "overview", label: "Activity" },
            { value: "workers", label: "Workers", count: workers.length },
            { value: "vendors", label: "Vendors", count: vendors.length },
            { value: "events", label: "Events", count: events.length },
            { value: "applications", label: "Applications", count: applications.length },
            { value: "reviews", label: "Reviews", count: reviews.length },
            { value: "verification", label: "Verification", count: pendingVendors.length },
          ]}
        />

        {tab === "overview" && (
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="card p-5">
              <h2 className="font-display font-bold">Worker levels</h2>
              <ul className="mt-4 space-y-3">
                {[1, 2, 3, 4, 5].map((lvl) => {
                  const count = workers.filter((w) => w.level === lvl).length;
                  const pct = workers.length ? (count / workers.length) * 100 : 0;
                  return (
                    <li key={lvl} className="flex items-center gap-3">
                      <span className="w-16 shrink-0 text-sm text-ink-soft">Level {lvl}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-line2">
                        <span className="block h-full rounded-full bg-forest-500 transition-[width] duration-700" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="w-8 shrink-0 text-right text-sm font-semibold">{count}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="card p-5">
              <h2 className="font-display font-bold">Application outcomes</h2>
              <ul className="mt-4 space-y-3">
                {(["pending", "accepted", "rejected", "completed"] as const).map((status) => {
                  const count = applications.filter((a) => a.status === status).length;
                  const pct = applications.length ? (count / applications.length) * 100 : 0;
                  return (
                    <li key={status} className="flex items-center gap-3">
                      <span className="w-20 shrink-0 text-sm capitalize text-ink-soft">{status}</span>
                      <span className="h-2 flex-1 overflow-hidden rounded-full bg-line2">
                        <span className="block h-full rounded-full bg-forest-500 transition-[width] duration-700" style={{ width: `${pct}%` }} />
                      </span>
                      <span className="w-8 shrink-0 text-right text-sm font-semibold">{count}</span>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className="card p-5 lg:col-span-2">
              <h2 className="font-display font-bold">Reported reviews</h2>
              {reportedReviews.length === 0 ? (
                <p className="mt-3 text-sm text-ink-soft">No reviews have been reported. Reports appear here for moderation.</p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {reportedReviews.map((r) => (
                    <li key={r.id} className="flex items-start gap-3 rounded-md border border-rose-500/20 bg-rose-500/5 p-3.5">
                      <Flag size={16} className="mt-0.5 shrink-0 text-rose-500" />
                      <div>
                        <p className="text-sm font-medium">{r.fromName} on {r.eventTitle}</p>
                        <p className="mt-0.5 text-sm text-ink-soft">{r.comment ?? "No written comment."}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        )}

        {tab === "workers" && (
          <AdminTable headers={["Worker", "Level", "Rating", "Events", "Attendance", "District"]}>
            {workers.map((w) => (
              <tr key={w.id} className="border-t border-line">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={w.name} size={32} />
                    <div className="min-w-0">
                      <p className="truncate font-medium">{w.name}</p>
                      <p className="truncate text-xs text-ink-faint">{w.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3"><LevelBadge level={w.level} size="sm" /></td>
                <td className="px-4 py-3"><Rating value={w.rating} /></td>
                <td className="px-4 py-3 text-sm">{w.eventsCompleted}</td>
                <td className="px-4 py-3 text-sm">{w.attendanceRate}%</td>
                <td className="px-4 py-3 text-sm">{w.location}</td>
              </tr>
            ))}
          </AdminTable>
        )}

        {tab === "vendors" && (
          <AdminTable headers={["Business", "Contact", "District", "Events", "Rating", "Status"]}>
            {vendors.map((v) => (
              <tr key={v.id} className="border-t border-line">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Avatar name={v.businessName} size={32} />
                    <p className="font-medium">{v.businessName}</p>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{v.contactPerson}</td>
                <td className="px-4 py-3 text-sm">{v.location}</td>
                <td className="px-4 py-3 text-sm">{v.eventsCompleted} / {v.eventsPosted}</td>
                <td className="px-4 py-3"><Rating value={v.rating} /></td>
                <td className="px-4 py-3">
                  {v.verificationStatus === "verified" ? <Badge tone="success">Verified</Badge> : <Badge tone="warning">Pending</Badge>}
                </td>
              </tr>
            ))}
          </AdminTable>
        )}

        {tab === "events" && (
          <AdminTable headers={["Event", "Vendor", "Date", "Crew", "Payment", "Status"]}>
            {events.map((e) => (
              <tr key={e.id} className="border-t border-line">
                <td className="px-4 py-3">
                  <p className="font-medium">{e.title}</p>
                  <p className="text-xs text-ink-faint">{e.category} · {e.location}</p>
                </td>
                <td className="px-4 py-3 text-sm">{e.vendorName}</td>
                <td className="px-4 py-3 text-sm">{formatDate(e.date)}</td>
                <td className="px-4 py-3 text-sm">{e.workersSelected}/{e.workersRequired}</td>
                <td className="px-4 py-3 text-sm">{formatINR(e.paymentPerWorker)}</td>
                <td className="px-4 py-3">
                  <Badge tone={e.status === "completed" ? "info" : e.status === "full" ? "success" : "warning"}>{e.status}</Badge>
                </td>
              </tr>
            ))}
          </AdminTable>
        )}

        {tab === "applications" && (
          <AdminTable headers={["Worker", "Event", "Applied", "Responded", "Status"]}>
            {applications.map((a) => {
              const w = workers.find((x) => x.id === a.workerId);
              const e = events.find((x) => x.id === a.eventId);
              return (
                <tr key={a.id} className="border-t border-line">
                  <td className="px-4 py-3 text-sm font-medium">{w?.name ?? a.workerId}</td>
                  <td className="px-4 py-3 text-sm">{e?.title ?? a.eventId}</td>
                  <td className="px-4 py-3 text-sm">{formatDate(a.appliedAt)}</td>
                  <td className="px-4 py-3 text-sm">{a.respondedAt ? formatDate(a.respondedAt) : "—"}</td>
                  <td className="px-4 py-3">
                    <Badge tone={a.status === "accepted" ? "success" : a.status === "rejected" ? "danger" : a.status === "completed" ? "info" : "warning"}>
                      {a.status}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </AdminTable>
        )}

        {tab === "reviews" && (
          <AdminTable headers={["From", "Worker", "Event", "Overall", "Date", "Flagged"]}>
            {reviews.map((r) => {
              const w = workers.find((x) => x.id === r.toId);
              return (
                <tr key={r.id} className="border-t border-line">
                  <td className="px-4 py-3 text-sm font-medium">{r.fromName}</td>
                  <td className="px-4 py-3 text-sm">{w?.name ?? r.toId}</td>
                  <td className="px-4 py-3 text-sm">{r.eventTitle}</td>
                  <td className="px-4 py-3"><Rating value={r.scores.overall} /></td>
                  <td className="px-4 py-3 text-sm">{formatDate(r.createdAt)}</td>
                  <td className="px-4 py-3">{r.reported ? <Badge tone="danger">Reported</Badge> : <span className="text-sm text-ink-faint">—</span>}</td>
                </tr>
              );
            })}
          </AdminTable>
        )}

        {tab === "verification" && (
          pendingVendors.length === 0 ? (
            <EmptyState icon={<ShieldAlert size={22} />} title="Nothing waiting on verification" description="New vendor registrations appear here for review." />
          ) : (
            <ul className="space-y-3">
              {pendingVendors.map((v) => (
                <li key={v.id} className="card flex flex-wrap items-center gap-4 p-5">
                  <Avatar name={v.businessName} size={44} />
                  <div className="min-w-0 flex-1">
                    <p className="font-display font-bold">{v.businessName}</p>
                    <p className="mt-0.5 text-sm text-ink-soft">{v.contactPerson} · {v.location} · registered {formatDate(v.createdAt)}</p>
                  </div>
                  <Badge tone="warning">Awaiting review</Badge>
                </li>
              ))}
            </ul>
          )
        )}
      </div>
    </div>
  );
}

function AdminTable({ headers, children }: { headers: string[]; children: React.ReactNode }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[46rem] text-left">
        <thead>
          <tr className="bg-canvas">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 text-xs font-semibold text-ink-soft">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
