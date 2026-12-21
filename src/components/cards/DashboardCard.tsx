import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../utils/cn";

interface DashboardCardProps {
  title: string;
  action?: { label: string; to: string };
  children: ReactNode;
  className?: string;
}

export function DashboardCard({ title, action, children, className }: DashboardCardProps) {
  return (
    <section className={cn("card min-w-0 p-5", className)}>
      <header className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display font-bold text-ink">{title}</h2>
        {action && (
          <Link to={action.to} className="text-sm font-medium text-forest-500 hover:text-forest-600 transition-colors">
            {action.label}
          </Link>
        )}
      </header>
      {children}
    </section>
  );
}
