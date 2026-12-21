import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";
import { roleHome } from "../../services/authService";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useToast } from "../../context/ToastContext";
import { DEMO_LOGIN_ENABLED } from "../../config/appConfig";

export function LoginPage() {
  useDocumentTitle("Log in");
  const { login, loginDemo } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState<"worker" | "vendor" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await login(email.trim());
      toast.show(`Welcome back, ${user.name.split(" ")[0]}.`);
      navigate(roleHome(user.role));
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't log you in. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const onDemo = async (role: "worker" | "vendor") => {
    setDemoLoading(role);
    const user = await loginDemo(role);
    navigate(roleHome(user.role));
  };

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Log in to CaterConnect</h1>
      <p className="mt-2 text-sm text-ink-soft">Pick up where you left off with your events and applications.</p>

      <form onSubmit={onSubmit} className="mt-7 space-y-4">
        {error && (
          <div className="flex items-start gap-2 rounded-md border border-rose-500/30 bg-rose-500/5 px-3.5 py-3 text-sm text-rose-500">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" autoComplete="email" />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="label mb-0">Password</label>
            <Link to="/forgot-password" className="text-sm font-medium text-forest-500 hover:text-forest-600">Forgot password?</Link>
          </div>
          <input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="••••••••" autoComplete="current-password" />
        </div>

        <Button type="submit" loading={loading} fullWidth>Log in</Button>
      </form>

      {DEMO_LOGIN_ENABLED && (
        <>
          <div className="my-6 flex items-center gap-3 text-xs text-ink-faint">
            <span className="h-px flex-1 bg-line" />
            or try the demo
            <span className="h-px flex-1 bg-line" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="secondary" loading={demoLoading === "worker"} onClick={() => onDemo("worker")}>As a worker</Button>
            <Button variant="secondary" loading={demoLoading === "vendor"} onClick={() => onDemo("vendor")}>As a vendor</Button>
          </div>

          <p className="mt-3 text-xs text-ink-faint">
            Development sample accounts. These do not exist in a live deployment.
          </p>
        </>
      )}

      <p className="mt-6 text-sm text-ink-soft">
        New here?{" "}
        <Link to="/signup" className="font-semibold text-forest-500 hover:text-forest-600">Create an account</Link>
      </p>
    </div>
  );
}
