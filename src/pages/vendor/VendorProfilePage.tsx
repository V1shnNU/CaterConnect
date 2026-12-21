import { useState } from "react";
import { BadgeCheck, MapPin, Phone, Mail, Save } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { useToast } from "../../context/ToastContext";
import { Avatar } from "../../components/ui/Avatar";
import { Rating } from "../../components/ui/Rating";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Select } from "../../components/ui/Select";
import { Chip } from "../../components/ui/Chip";
import { StatTile } from "../../components/ui/StatTile";
import { LOCATIONS, EVENT_CATEGORIES } from "../../data/locations";
import * as userService from "../../services/userService";
import type { VendorProfile } from "../../types";

export function VendorProfilePage() {
  useDocumentTitle("Business profile");
  const { user, refreshUser } = useAuth();
  const vendor = user as VendorProfile;
  const toast = useToast();

  const [businessName, setBusinessName] = useState(vendor.businessName);
  const [contactPerson, setContactPerson] = useState(vendor.contactPerson);
  const [phone, setPhone] = useState(vendor.phone ?? "");
  const [location, setLocation] = useState(vendor.location);
  const [description, setDescription] = useState(vendor.description ?? "");
  const [years, setYears] = useState(String(vendor.yearsExperience));
  const [types, setTypes] = useState<string[]>(vendor.eventTypesHandled);
  const [saving, setSaving] = useState(false);

  const save = async () => {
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
    });
    await refreshUser();
    setSaving(false);
    toast.show("Business profile updated.");
  };

  const toggleType = (t: string) => setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header>
        <h1 className="font-display text-2xl font-bold tracking-tight">Business profile</h1>
        <p className="mt-1 text-ink-soft">What workers see when they look at your events.</p>
      </header>

      <section className="card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <Avatar name={businessName} size={64} />
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-xl font-bold">{businessName}</h2>
              {vendor.verificationStatus === "verified" ? (
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-forest-500"><BadgeCheck size={15} />Verified</span>
              ) : (
                <Badge tone="warning">Verification pending</Badge>
              )}
            </div>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
              <span className="flex items-center gap-1.5"><MapPin size={14} className="text-ink-faint" />{location}</span>
              <span className="flex items-center gap-1.5"><Mail size={14} className="text-ink-faint" />{vendor.email}</span>
              {phone && <span className="flex items-center gap-1.5"><Phone size={14} className="text-ink-faint" />{phone}</span>}
            </p>
          </div>
          <Rating value={vendor.rating} size={16} />
        </div>
      </section>

      <div className="grid grid-cols-3 gap-3">
        <StatTile label="Events posted" value={vendor.eventsPosted} />
        <StatTile label="Events completed" value={vendor.eventsCompleted} />
        <StatTile label="Years in business" value={vendor.yearsExperience} />
      </div>

      <section className="card space-y-5 p-5 sm:p-6">
        <h2 className="font-display font-bold">Business details</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="vp-name" className="label">Business name</label>
            <input id="vp-name" value={businessName} onChange={(e) => setBusinessName(e.target.value)} className="input" />
          </div>
          <div>
            <label htmlFor="vp-contact" className="label">Contact person</label>
            <input id="vp-contact" value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className="input" />
          </div>
          <div>
            <label htmlFor="vp-phone" className="label">Phone</label>
            <input id="vp-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="input" />
          </div>
          <div>
            <label htmlFor="vp-location" className="label">Base district</label>
            <Select id="vp-location" value={location} onChange={(e) => setLocation(e.target.value)} options={LOCATIONS.map((l) => ({ value: l, label: l }))} />
          </div>
          <div>
            <label htmlFor="vp-years" className="label">Years in business</label>
            <input id="vp-years" type="number" min={0} value={years} onChange={(e) => setYears(e.target.value)} className="input" />
          </div>
        </div>

        <div>
          <label htmlFor="vp-desc" className="label">About your business</label>
          <textarea id="vp-desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="input resize-none" placeholder="What kinds of events you handle and how long you've been doing it." />
        </div>

        <div>
          <p className="label">Events you handle</p>
          <div className="flex flex-wrap gap-2">
            {EVENT_CATEGORIES.map((c) => <Chip key={c} label={c} selected={types.includes(c)} onClick={() => toggleType(c)} />)}
          </div>
        </div>

        <Button loading={saving} onClick={save}><Save size={15} />Save changes</Button>
      </section>
    </div>
  );
}
