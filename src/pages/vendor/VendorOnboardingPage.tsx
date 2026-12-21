import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, ShieldCheck, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";
import { Chip } from "../../components/ui/Chip";
import { Avatar } from "../../components/ui/Avatar";
import { Logo } from "../../components/layout/Logo";
import { LOCATIONS, EVENT_CATEGORIES } from "../../data/locations";
import * as userService from "../../services/userService";
import type { VendorProfile } from "../../types";

export function VendorOnboardingPage() {
  useDocumentTitle("Set up your business");
  const { user, refreshUser } = useAuth();
  const vendor = user as VendorProfile;
  const navigate = useNavigate();
  const toast = useToast();

  const [businessName, setBusinessName] = useState(vendor?.businessName ?? "");
  const [contactPerson, setContactPerson] = useState(vendor?.contactPerson ?? "");
  const [phone, setPhone] = useState(vendor?.phone ?? "");
  const [location, setLocation] = useState(vendor?.location ?? LOCATIONS[0]);
  const [description, setDescription] = useState(vendor?.description ?? "");
  const [years, setYears] = useState("");
  const [types, setTypes] = useState<string[]>(vendor?.eventTypesHandled ?? []);
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);

  if (!vendor) {
    navigate("/login");
    return null;
  }

  const toggleType = (t: string) => setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const submit = async () => {
    setSaving(true);
    await userService.updateVendor(vendor.id, {
      businessName: businessName.trim(),
      name: businessName.trim(),
      contactPerson: contactPerson.trim(),
      phone: phone.trim(),
      location,
      description: description.trim() || undefined,
      yearsExperience: Number(years) || 0,
      eventTypesHandled: types,
      verificationStatus: "pending",
    });
    await refreshUser();
    setSaving(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col bg-canvas">
        <div className="flex h-16 items-center border-b border-line bg-white px-5 sm:px-8"><Logo to="/vendor/dashboard" /></div>
        <div className="flex flex-1 items-center justify-center px-5 py-12">
          <div className="card max-w-md p-7 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-marigold-50 text-marigold-500">
              <ShieldCheck size={22} />
            </span>
            <h1 className="mt-5 font-display text-2xl font-bold tracking-tight">Vendor verification pending</h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Our team is reviewing {businessName}. Verification usually takes up to two working days.
              You can set up events in the meantime — they go live to workers as soon as you're verified.
            </p>
            <Button fullWidth className="mt-6" onClick={() => navigate("/vendor/dashboard")}>
              Go to dashboard
              <ArrowRight size={15} />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas">
      <div className="flex h-16 items-center justify-between border-b border-line bg-white px-5 sm:px-8">
        <Logo to="/vendor/dashboard" />
        <button onClick={() => navigate("/vendor/dashboard")} className="text-sm font-medium text-ink-soft hover:text-ink">Skip for now</button>
      </div>

      <div className="mx-auto w-full max-w-xl px-5 py-10">
        <h1 className="font-display text-2xl font-bold tracking-tight">Tell us about your business</h1>
        <p className="mt-2 text-ink-soft">Workers see this when they browse your events, and our team uses it to verify you.</p>

        <div className="card mt-7 space-y-5 p-5 sm:p-6">
          <div className="flex items-center gap-4">
            <Avatar name={businessName || "Business"} size={60} />
            <div>
              <button type="button" className="btn-secondary" onClick={() => toast.show("Logo upload connects when storage is wired up.", "info")}>
                <Upload size={15} />
                Add a logo
              </button>
              <p className="mt-1.5 text-xs text-ink-faint">Optional</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="vo-name" className="label">Business name</label>
              <input id="vo-name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="input" />
            </div>
            <div>
              <label htmlFor="vo-contact" className="label">Owner or contact person</label>
              <input id="vo-contact" value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className="input" />
            </div>
            <div>
              <label htmlFor="vo-phone" className="label">Phone</label>
              <input id="vo-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="input" />
            </div>
            <div>
              <label htmlFor="vo-location" className="label">Base district</label>
              <Select id="vo-location" value={location} onChange={(e) => setLocation(e.target.value)} options={LOCATIONS.map((l) => ({ value: l, label: l }))} />
            </div>
            <div>
              <label htmlFor="vo-years" className="label">Years of experience</label>
              <input id="vo-years" type="number" min={0} value={years} onChange={(e) => setYears(e.target.value)} className="input" placeholder="8" />
            </div>
          </div>

          <div>
            <label htmlFor="vo-desc" className="label">Business description</label>
            <textarea id="vo-desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="input resize-none" placeholder="What kinds of events you cater and the areas you cover." />
          </div>

          <div>
            <p className="label">Types of events you handle</p>
            <div className="flex flex-wrap gap-2">
              {EVENT_CATEGORIES.map((c) => <Chip key={c} label={c} selected={types.includes(c)} onClick={() => toggleType(c)} />)}
            </div>
          </div>
        </div>

        <Button fullWidth className="mt-5" loading={saving} onClick={submit}>Submit for verification</Button>
      </div>
    </div>
  );
}
