import { MapPin, BadgeCheck, Briefcase } from "lucide-react";
import type { VendorProfile } from "../../types";
import { Avatar } from "../ui/Avatar";
import { Rating } from "../ui/Rating";
import { Badge } from "../ui/Badge";
import { cn } from "../../utils/cn";

export function VendorCard({ vendor, className }: { vendor: VendorProfile; className?: string }) {
  return (
    <article className={cn("card p-5", className)}>
      <div className="flex items-start gap-3">
        <Avatar name={vendor.businessName} size={48} />
        <div className="min-w-0 flex-1">
          <h3 className="flex items-center gap-1.5 font-display font-bold text-ink">
            {vendor.businessName}
            {vendor.verificationStatus === "verified" && <BadgeCheck size={15} className="shrink-0 text-forest-500" />}
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-soft">
            <MapPin size={13} className="text-ink-faint" />
            {vendor.location}
          </p>
        </div>
        <Rating value={vendor.rating} />
      </div>

      {vendor.description && <p className="mt-3 text-sm leading-relaxed text-ink-soft">{vendor.description}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-ink-soft">
        <span className="flex items-center gap-1.5">
          <Briefcase size={14} className="text-ink-faint" />
          {vendor.yearsExperience} years in business
        </span>
        <span>{vendor.eventsCompleted} events completed</span>
      </div>

      {vendor.verificationStatus === "pending" && (
        <div className="mt-3">
          <Badge tone="warning">Verification pending</Badge>
        </div>
      )}
    </article>
  );
}
