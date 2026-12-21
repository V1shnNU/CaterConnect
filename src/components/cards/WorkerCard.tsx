import { Link } from "react-router-dom";
import { MapPin, CalendarCheck, ShieldCheck } from "lucide-react";
import type { WorkerProfile } from "../../types";
import { Avatar } from "../ui/Avatar";
import { Rating } from "../ui/Rating";
import { LevelBadge } from "../ui/LevelBadge";
import { Chip } from "../ui/Chip";
import { cn } from "../../utils/cn";

interface WorkerCardProps {
  worker: WorkerProfile;
  distanceKm?: number;
  footer?: React.ReactNode;
  className?: string;
}

export function WorkerCard({ worker, distanceKm, footer, className }: WorkerCardProps) {
  return (
    <article className={cn("card-hover flex flex-col p-5", className)}>
      <div className="flex items-start gap-3">
        <Avatar name={worker.name} size={48} />
        <div className="min-w-0 flex-1">
          <h3 className="font-display font-bold text-ink">
            <Link to={`/workers/${worker.id}`} className="hover:text-forest-500 transition-colors">{worker.name}</Link>
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-soft">
            <MapPin size={13} className="text-ink-faint" />
            {worker.location}
            {distanceKm !== undefined && <span className="text-ink-faint">· {distanceKm} km</span>}
          </p>
        </div>
        <Rating value={worker.rating} />
      </div>

      <div className="mt-3">
        <LevelBadge level={worker.level} size="sm" />
      </div>

      <div className="mt-3 flex items-center gap-4 text-sm text-ink-soft">
        <span className="flex items-center gap-1.5">
          <CalendarCheck size={14} className="text-ink-faint" />
          {worker.eventsCompleted} events
        </span>
        <span className="flex items-center gap-1.5">
          <ShieldCheck size={14} className="text-ink-faint" />
          {worker.attendanceRate}% attendance
        </span>
      </div>

      {worker.skills.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {worker.skills.slice(0, 3).map((s) => (
            <Chip key={s} label={s} className="px-2.5 py-1 text-xs" />
          ))}
          {worker.skills.length > 3 && <span className="self-center text-xs text-ink-faint">+{worker.skills.length - 3} more</span>}
        </div>
      )}

      <div className="mt-4 border-t border-line pt-4">
        {footer ?? <Link to={`/workers/${worker.id}`} className="btn-secondary w-full">View profile</Link>}
      </div>
    </article>
  );
}
