import { useState, type FormEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { MailCheck, KeyRound, CheckCircle2 } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useToast } from "../../context/ToastContext";
import { useAuth } from "../../context/AuthContext";

// --------------------------------------------------------------------------
export function ForgotPasswordPage() {
  useDocumentTitle("Forgot password");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    setSent(true);
  };

  if (sent) {
    return (
      <div className="text-center">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-500">
          <MailCheck size={22} />
        </span>
        <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">Check your email</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          If an account exists for <span className="font-medium text-ink">{email}</span>, a reset link is on its way. The link works for one hour.
        </p>
        <Link to="/reset-password" className="btn-primary mt-6 w-full">Open the reset form</Link>
        <p className="mt-4 text-sm text-ink-soft">
          Wrong address?{" "}
          <button onClick={() => setSent(false)} className="font-semibold text-forest-500 hover:text-forest-600">Try another</button>
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Reset your password</h1>
      <p className="mt-2 text-sm text-ink-soft">Enter the email on your account and we'll send a reset link.</p>

      <form onSubmit={onSubmit} className="mt-7 space-y-4">
        <div>
          <label htmlFor="forgot-email" className="label">Email</label>
          <input id="forgot-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" />
        </div>
        <Button type="submit" loading={loading} fullWidth>Send reset link</Button>
      </form>

      <p className="mt-6 text-sm text-ink-soft">
        Remembered it?{" "}
        <Link to="/login" className="font-semibold text-forest-500 hover:text-forest-600">Log in</Link>
      </p>
    </div>
  );
}

// --------------------------------------------------------------------------
export function ResetPasswordPage() {
  useDocumentTitle("Set a new password");
  const navigate = useNavigate();
  const toast = useToast();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      setError("The two passwords don't match.");
      return;
    }
    setError(null);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    toast.show("Password updated. Log in with your new password.");
    navigate("/login");
  };

  return (
    <div>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-500">
        <KeyRound size={22} />
      </span>
      <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">Set a new password</h1>
      <p className="mt-2 text-sm text-ink-soft">Choose something you haven't used on CaterConnect before.</p>

      <form onSubmit={onSubmit} className="mt-7 space-y-4">
        {error && <p className="rounded-md border border-rose-500/30 bg-rose-500/5 px-3.5 py-3 text-sm text-rose-500">{error}</p>}
        <div>
          <label htmlFor="new-password" className="label">New password</label>
          <input id="new-password" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="At least 8 characters" />
        </div>
        <div>
          <label htmlFor="confirm-password" className="label">Confirm new password</label>
          <input id="confirm-password" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} className="input" placeholder="Type it again" />
        </div>
        <Button type="submit" loading={loading} fullWidth>Update password</Button>
      </form>
    </div>
  );
}

// --------------------------------------------------------------------------
export function VerifyEmailPage() {
  useDocumentTitle("Verify your email");
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { user } = useAuth();
  const [verifying, setVerifying] = useState(false);
  const next = params.get("next") ?? "/";

  const onVerify = async () => {
    setVerifying(true);
    await new Promise((r) => setTimeout(r, 700));
    setVerifying(false);
    toast.show("Email verified.");
    navigate(next);
  };

  return (
    <div className="text-center">
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest-50 text-forest-500">
        <MailCheck size={22} />
      </span>
      <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">Verify your email</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-soft">
        We sent a verification link to{" "}
        <span className="font-medium text-ink">{user?.email ?? "your inbox"}</span>. Open it to confirm this address is yours.
      </p>

      <div className="card mt-6 flex items-start gap-2.5 p-4 text-left">
        <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest-500" />
        <p className="text-sm text-ink-soft">
          This is a demo, so there's no real email. Continue below to carry on setting up your account.
        </p>
      </div>

      <Button onClick={onVerify} loading={verifying} fullWidth className="mt-5">I've verified my email</Button>
      <p className="mt-4 text-sm text-ink-soft">
        Nothing arrived?{" "}
        <button onClick={() => toast.show("Verification email resent.", "info")} className="font-semibold text-forest-500 hover:text-forest-600">
          Resend the link
        </button>
      </p>
    </div>
  );
}
