import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, ArrowLeft, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";
import { Chip } from "../../components/ui/Chip";
import { Avatar } from "../../components/ui/Avatar";
import { ProgressBar } from "../../components/ui/ProgressBar";
import { Logo } from "../../components/layout/Logo";
import { LOCATIONS, SKILLS, EVENT_CATEGORIES } from "../../data/locations";
import * as userService from "../../services/userService";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import type { WorkerProfile } from "../../types";

const AVAILABILITY = ["Weekdays", "Weekends", "Mornings", "Evenings", "Overnight"];
const STEPS = ["About you", "Skills", "Availability"];

export function WorkerOnboardingPage() {
  useDocumentTitle("Set up your profile");
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const worker = user?.role === "worker" ? (user as WorkerProfile) : null;

  const [step, setStep] = useState(0);
  const [name, setName] = useState(worker?.name ?? "");
  const [location, setLocation] = useState(worker?.location ?? LOCATIONS[0]);
  const [phone, setPhone] = useState(worker?.phone ?? "");
  const [age, setAge] = useState<string>(worker?.age ? String(worker.age) : "");
  const [bio, setBio] = useState(worker?.bio ?? "");
  const [skills, setSkills] = useState<string[]>(worker?.skills ?? []);
  const [workTypes, setWorkTypes] = useState<string[]>(worker?.preferredWorkTypes ?? []);
  const [availability, setAvailability] = useState<string[]>(worker?.availability ?? []);
  const [saving, setSaving] = useState(false);

  if (!worker) {
    navigate("/login");
    return null;
  }

  const toggle = (list: string[], setList: (v: string[]) => void, value: string) =>
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const save = async (complete: boolean) => {
    setSaving(true);
    await userService.updateWorker(worker.id, {
      name: name.trim() || worker.name,
      location,
      phone: phone.trim(),
      age: age ? Number(age) : undefined,
      bio: bio.trim() || undefined,
      skills,
      preferredWorkTypes: workTypes,
      availability,
      onboardingComplete: complete,
    });
    await refreshUser();
    setSaving(false);
    toast.show(complete ? "Profile set up. Start applying for events." : "Saved. You can finish your profile any time.");
    navigate("/worker/dashboard");
  };

  return (
    <div className="min-h-screen bg-canvas">
      <div className="flex h-16 items-center justify-between border-b border-line bg-white px-5 sm:px-8">
        <Logo to="/worker/dashboard" />
        <button onClick={() => save(false)} className="text-sm font-medium text-ink-soft hover:text-ink">Skip for now</button>
      </div>

      <div className="mx-auto w-full max-w-xl px-5 py-10">
        <p className="text-sm font-semibold text-forest-500">Step {step + 1} of {STEPS.length}</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-tight">{STEPS[step]}</h1>
        <ProgressBar progress={(step + 1) / STEPS.length} className="mt-4" />

        <div key={step} className="mt-8 animate-fade-up space-y-5">
          {step === 0 && (
            <>
              <div className="flex items-center gap-4">
                <Avatar name={name || worker.name} size={64} />
                <div>
                  <button type="button" className="btn-secondary" onClick={() => toast.show("Photo upload connects when storage is wired up.", "info")}>
                    <Camera size={15} />
                    Add a photo
                  </button>
                  <p className="mt-1.5 text-xs text-ink-faint">Optional, but vendors respond more to profiles with one.</p>
                </div>
              </div>

              <div>
                <label htmlFor="ob-name" className="label">Full name</label>
                <input id="ob-name" value={name} onChange={(e) => setName(e.target.value)} className="input" placeholder="Vishnu P" />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="ob-location" className="label">Location</label>
                  <Select id="ob-location" value={location} onChange={(e) => setLocation(e.target.value)} options={LOCATIONS.map((l) => ({ value: l, label: l }))} />
                </div>
                <div>
                  <label htmlFor="ob-age" className="label">Age <span className="font-normal text-ink-faint">· optional</span></label>
                  <input id="ob-age" type="number" min={16} max={80} value={age} onChange={(e) => setAge(e.target.value)} className="input" placeholder="24" />
                </div>
              </div>

              <div>
                <label htmlFor="ob-phone" className="label">Phone</label>
                <input id="ob-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="input" placeholder="+91 98765 43210" />
              </div>

              <div>
                <label htmlFor="ob-bio" className="label">Previous experience <span className="font-normal text-ink-faint">· optional</span></label>
                <textarea
                  id="ob-bio"
                  rows={3}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="input resize-none"
                  placeholder="Any catering or event work you've done before joining CaterConnect."
                />
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <div>
                <p className="label">What can you do?</p>
                <div className="flex flex-wrap gap-2">
                  {SKILLS.map((s) => (
                    <Chip key={s} label={s} selected={skills.includes(s)} onClick={() => toggle(skills, setSkills, s)} />
                  ))}
                </div>
              </div>

              <div>
                <p className="label">Which events do you prefer?</p>
                <div className="flex flex-wrap gap-2">
                  {EVENT_CATEGORIES.map((c) => (
                    <Chip key={c} label={c} selected={workTypes.includes(c)} onClick={() => toggle(workTypes, setWorkTypes, c)} />
                  ))}
                </div>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div>
                <p className="label">When can you work?</p>
                <div className="flex flex-wrap gap-2">
                  {AVAILABILITY.map((a) => (
                    <Chip key={a} label={a} selected={availability.includes(a)} onClick={() => toggle(availability, setAvailability, a)} />
                  ))}
                </div>
              </div>

              <div className="card p-5">
                <h2 className="font-display font-bold">You start at Level 1 — Beginner</h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Complete 5 events to reach Level 2. Most events accept Level 1 workers, so you can start applying straight away.
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0} icon={<ArrowLeft size={15} />}>
            Back
          </Button>
          {step < STEPS.length - 1 ? (
            <Button onClick={() => setStep((s) => s + 1)}>
              Continue
              <ArrowRight size={15} />
            </Button>
          ) : (
            <Button loading={saving} onClick={() => save(true)}>Finish setup</Button>
          )}
        </div>
      </div>
    </div>
  );
}
