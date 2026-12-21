import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HardHat, Building2, Check } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";
import { LOCATIONS } from "../../data/locations";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { cn } from "../../utils/cn";

type Role = "worker" | "vendor";

export function SignupPage() {
  useDocumentTitle("Create account");
  const { signupWorker, signupVendor } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState<Role>("worker");
  const [name, setName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState<string>(LOCATIONS[0]);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (role === "worker") {
        await signupWorker({ name: name.trim(), email: email.trim(), phone: phone.trim(), location });
        navigate("/verify-email?next=/worker/onboarding");
      } else {
        await signupVendor({ businessName: name.trim(), contactPerson: contactPerson.trim(), email: email.trim(), phone: phone.trim(), location });
        navigate("/verify-email?next=/vendor/onboarding");
      }
    } finally {
      setLoading(false);
    }
  };

  const ROLES: { value: Role; label: string; hint: string; icon: typeof HardHat }[] = [
    { value: "worker", label: "I am a worker", hint: "Find and apply for event work", icon: HardHat },
    { value: "vendor", label: "I am a vendor", hint: "Staff my catering or events", icon: Building2 },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold tracking-tight">Create your account</h1>
      <p className="mt-2 text-sm text-ink-soft">Two minutes now. You can finish your profile afterwards.</p>

      <fieldset className="mt-7">
        <legend className="label">I'm joining as</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {ROLES.map(({ value, label, hint, icon: Icon }) => {
            const active = role === value;
            return (
              <button
                key={value}
                type="button"
                onClick={() => setRole(value)}
                aria-pressed={active}
                className={cn(
                  "relative rounded-md border p-3.5 text-left transition-colors",
                  active ? "border-forest-500 bg-forest-50" : "border-line bg-white hover:border-forest-200"
                )}
              >
                <Icon size={18} className={active ? "text-forest-500" : "text-ink-faint"} />
                <p className="mt-2 text-sm font-semibold text-ink">{label}</p>
                <p className="mt-0.5 text-xs text-ink-soft">{hint}</p>
                {active && (
                  <span className="absolute right-3 top-3 flex h-4 w-4 items-center justify-center rounded-full bg-forest-500">
                    <Check size={11} className="text-white" strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </fieldset>

      <form onSubmit={onSubmit} className="mt-5 space-y-4">
        <div>
          <label htmlFor="name" className="label">{role === "worker" ? "Full name" : "Business name"}</label>
          <input id="name" required value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder={role === "worker" ? "Vishnu P" : "Kerala Feast Caterers"} />
        </div>

        {role === "vendor" && (
          <div>
            <label htmlFor="contact" className="label">Contact person</label>
            <input id="contact" required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className="input" placeholder="Who should workers speak to?" />
          </div>
        )}

        <div>
          <label htmlFor="signup-email" className="label">Email</label>
          <input id="signup-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" placeholder="you@example.com" autoComplete="email" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="phone" className="label">Phone</label>
            <input id="phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="input" placeholder="+91 98765 43210" />
          </div>
          <div>
            <label htmlFor="location" className="label">Location</label>
            <Select id="location" value={location} onChange={(e) => setLocation(e.target.value)} options={LOCATIONS.map((l) => ({ value: l, label: l }))} />
          </div>
        </div>

        <div>
          <label htmlFor="signup-password" className="label">Password</label>
          <input id="signup-password" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="input" placeholder="At least 8 characters" autoComplete="new-password" />
        </div>

        <Button type="submit" loading={loading} fullWidth>Create account</Button>
      </form>

      <p className="mt-6 text-sm text-ink-soft">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-forest-500 hover:text-forest-600">Log in</Link>
      </p>
    </div>
  );
}
