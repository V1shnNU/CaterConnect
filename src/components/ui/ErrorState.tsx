import { AlertTriangle } from "lucide-react";
import { Button } from "./Button";

export function ErrorState({ message = "Something went wrong. Please try again.", onRetry }: { message?: string; onRetry?: () => void }) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
        <AlertTriangle size={22} />
      </div>
      <p className="font-display font-semibold text-ink">We hit a snag</p>
      <p className="max-w-sm text-sm text-ink-soft">{message}</p>
      {onRetry && <Button variant="secondary" onClick={onRetry}>Try again</Button>}
    </div>
  );
}
