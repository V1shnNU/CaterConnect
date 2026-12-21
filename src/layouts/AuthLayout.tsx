import { Outlet, Link, useLocation } from "react-router-dom";
import { Logo } from "../components/layout/Logo";
import { ShieldCheck, TrendingUp, Star } from "lucide-react";

const POINTS = [
  { icon: ShieldCheck, title: "Verified work history", body: "Every completed event and review is tied to a real booking on the platform." },
  { icon: TrendingUp, title: "Levels that mean something", body: "Complete events, keep your attendance up, and unlock better-paying work." },
  { icon: Star, title: "Reviews vendors trust", body: "Vendors rate workers on quality, punctuality, teamwork and professionalism." },
];

export function AuthLayout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen">
      <div className="flex w-full flex-col lg:w-1/2">
        <div className="flex h-16 items-center px-5 sm:px-8">
          <Logo />
        </div>
        <div key={pathname} className="flex flex-1 animate-fade-in items-center justify-center px-5 py-8 sm:px-8">
          <div className="w-full max-w-sm">
            <Outlet />
          </div>
        </div>
        <div className="px-5 py-6 text-center text-sm text-ink-faint sm:px-8">
          <Link to="/" className="transition-colors hover:text-forest-500">Back to CaterConnect</Link>
        </div>
      </div>

      <div className="hidden w-1/2 flex-col justify-center border-l border-line bg-white px-12 lg:flex">
        <div className="max-w-md">
          <h2 className="font-display text-2xl font-bold leading-snug text-ink">
            Work history that travels with you, event after event.
          </h2>
          <ul className="mt-8 space-y-6">
            {POINTS.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-forest-50 text-forest-500">
                  <Icon size={17} />
                </span>
                <div>
                  <p className="font-display font-semibold text-ink">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
