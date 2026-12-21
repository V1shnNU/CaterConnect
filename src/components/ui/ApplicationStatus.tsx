import { Clock, CheckCircle2, XCircle, Trophy } from "lucide-react";
import type { ApplicationStatus as Status } from "../../types";
import { Badge } from "./Badge";

const CONFIG: Record<Status, { label: string; tone: "warning" | "success" | "danger" | "info"; icon: typeof Clock }> = {
  pending: { label: "Pending", tone: "warning", icon: Clock },
  accepted: { label: "Accepted", tone: "success", icon: CheckCircle2 },
  rejected: { label: "Not selected", tone: "danger", icon: XCircle },
  completed: { label: "Completed", tone: "info", icon: Trophy },
};

export function ApplicationStatusBadge({ status }: { status: Status }) {
  const { label, tone, icon: Icon } = CONFIG[status];
  return (
    <Badge tone={tone}>
      <Icon size={12} />
      {label}
    </Badge>
  );
}
