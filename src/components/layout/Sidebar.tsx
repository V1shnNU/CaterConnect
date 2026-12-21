import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { Logo } from "./Logo";
import { cn } from "../../utils/cn";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

export function Sidebar({ items, footer }: { items: NavItem[]; footer?: React.ReactNode }) {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-line bg-white lg:flex">
      <div className="flex h-16 items-center border-b border-line px-5">
        <Logo />
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {items.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to.split("/").length <= 3}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                isActive ? "bg-forest-50 text-forest-600" : "text-ink-soft hover:bg-line2 hover:text-ink"
              )
            }
          >
            <Icon size={17} className="shrink-0" />
            <span className="flex-1">{label}</span>
            {badge ? (
              <span className="rounded-full bg-forest-500 px-1.5 py-0.5 text-[11px] font-bold text-white">{badge}</span>
            ) : null}
          </NavLink>
        ))}
      </nav>
      {footer && <div className="border-t border-line p-3">{footer}</div>}
    </aside>
  );
}

export function MobileTabBar({ items }: { items: NavItem[] }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 backdrop-blur lg:hidden">
      <div className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}>
        {items.map(({ to, label, icon: Icon, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={to.split("/").length <= 3}
            className={({ isActive }) =>
              cn("relative flex flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition-colors", isActive ? "text-forest-500" : "text-ink-faint")
            }
          >
            <span className="relative">
              <Icon size={19} />
              {badge ? <span className="absolute -right-1.5 -top-1 h-2 w-2 rounded-full bg-forest-500" /> : null}
            </span>
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
