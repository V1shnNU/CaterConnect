import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { useAuth } from "../../context/AuthContext";
import { roleHome } from "../../services/authService";
import { cn } from "../../utils/cn";

const LINKS = [
  { to: "/events", label: "Find events" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/for-workers", label: "For workers" },
  { to: "/for-vendors", label: "For vendors" },
  { to: "/about", label: "About" },
];

export function PublicNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    cn("text-sm font-medium transition-colors", isActive ? "text-forest-500" : "text-ink-soft hover:text-ink");

  return (
    <header className={cn("sticky top-0 z-50 border-b bg-canvas/90 backdrop-blur transition-colors", scrolled ? "border-line" : "border-transparent")}>
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {user ? (
            <Link to={roleHome(user.role)} className="btn-primary">Go to dashboard</Link>
          ) : (
            <>
              <Link to="/login" className="btn-ghost">Log in</Link>
              <Link to="/signup" className="btn-primary">Create account</Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="rounded-md p-2 text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-canvas lg:hidden">
          <nav className="container-page flex flex-col py-3">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => cn("py-2.5 text-sm font-medium", isActive ? "text-forest-500" : "text-ink-soft")}>
                {l.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
              {user ? (
                <Link to={roleHome(user.role)} className="btn-primary">Go to dashboard</Link>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary">Log in</Link>
                  <Link to="/signup" className="btn-primary">Create account</Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
