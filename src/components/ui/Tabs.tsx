import { cn } from "../../utils/cn";

export interface TabItem<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface TabsProps<T extends string> {
  tabs: TabItem<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

export function Tabs<T extends string>({ tabs, value, onChange, className }: TabsProps<T>) {
  return (
    <div className={cn("flex gap-1 overflow-x-auto border-b border-line", className)} role="tablist">
      {tabs.map((tab) => {
        const active = tab.value === value;
        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={cn(
              "relative shrink-0 px-3.5 py-2.5 text-sm font-medium transition-colors",
              active ? "text-forest-500" : "text-ink-soft hover:text-ink"
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className={cn("ml-1.5 rounded-full px-1.5 py-0.5 text-xs font-semibold", active ? "bg-forest-50 text-forest-600" : "bg-line2 text-ink-faint")}>
                {tab.count}
              </span>
            )}
            {active && <span className="absolute inset-x-0 -bottom-px h-0.5 bg-forest-500" />}
          </button>
        );
      })}
    </div>
  );
}
