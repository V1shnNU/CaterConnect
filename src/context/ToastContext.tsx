import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import type { ToastMessage } from "../types";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

interface ToastContextValue {
  show: (text: string, variant?: ToastMessage["variant"]) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback((text: string, variant: ToastMessage["variant"] = "success") => {
    const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text, variant }]);
    setTimeout(() => dismiss(id), 4000);
  }, [dismiss]);

  const icon = (variant: ToastMessage["variant"]) => {
    if (variant === "success") return <CheckCircle2 size={18} className="text-forest-500 shrink-0" />;
    if (variant === "error") return <AlertCircle size={18} className="text-rose-500 shrink-0" />;
    return <Info size={18} className="text-ink-soft shrink-0" />;
  };

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 w-[calc(100%-2.5rem)] max-w-sm">
        {toasts.map((t) => (
          <div key={t.id} className="animate-fade-up card flex items-start gap-2.5 px-4 py-3">
            {icon(t.variant)}
            <p className="text-sm text-ink flex-1">{t.text}</p>
            <button onClick={() => dismiss(t.id)} className="text-ink-faint hover:text-ink shrink-0" aria-label="Dismiss">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
