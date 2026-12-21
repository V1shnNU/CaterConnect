import { Link } from "react-router-dom";
import { Logo } from "./Logo";

const COLUMNS = [
  {
    title: "For workers",
    links: [
      { to: "/events", label: "Find events" },
      { to: "/for-workers", label: "How work is paid" },
      { to: "/signup", label: "Create a worker account" },
    ],
  },
  {
    title: "For vendors",
    links: [
      { to: "/for-vendors", label: "Staff your event" },
      { to: "/signup", label: "Register a business" },
      { to: "/how-it-works", label: "How hiring works" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About CaterConnect" },
      { to: "/how-it-works", label: "How it works" },
      { to: "/login", label: "Log in" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
              Temporary event and catering work across Kerala, with verified experience that follows workers from one event to the next.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-ink">{col.title}</h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-ink-soft transition-colors hover:text-forest-500">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} CaterConnect. Built for event teams in Kerala.</p>
          <p>Thrissur · Kochi · Ernakulam · Irinjalakuda · Kunnamkulam · Chalakudy</p>
        </div>
      </div>
    </footer>
  );
}
