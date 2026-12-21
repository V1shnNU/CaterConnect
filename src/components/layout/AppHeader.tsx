import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, LogOut, ChevronDown, User as UserIcon } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { Avatar } from "../ui/Avatar";
import { Logo } from "./Logo";
import * as notificationService from "../../services/notificationService";

export function AppHeader({ title }: { title: string }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user) notificationService.unreadCount(user.id).then(setUnread);
  }, [user]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  if (!user) return null;

  const profileLink = user.role === "worker" ? "/worker/profile" : user.role === "vendor" ? "/vendor/profile" : "/admin";
  const notificationsLink = user.role === "vendor" ? "/vendor/notifications" : "/worker/notifications";

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-white/95 px-4 backdrop-blur sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <span className="lg:hidden"><Logo to={profileLink} /></span>
        <h1 className="hidden truncate font-display text-lg font-bold text-ink lg:block">{title}</h1>
      </div>

      <div className="flex items-center gap-1">
        <Link to={notificationsLink} className="relative rounded-md p-2 text-ink-soft transition-colors hover:bg-line2 hover:text-ink" aria-label="Notifications">
          <Bell size={19} />
          {unread > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-forest-500" />}
        </Link>

        <div className="relative" ref={menuRef}>
          <button onClick={() => setMenuOpen((o) => !o)} className="flex items-center gap-2 rounded-md p-1 pr-2 transition-colors hover:bg-line2" aria-expanded={menuOpen}>
            <Avatar name={user.name} size={32} />
            <span className="hidden max-w-[10rem] truncate text-sm font-medium text-ink sm:block">{user.name}</span>
            <ChevronDown size={15} className="text-ink-faint" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full z-40 mt-1.5 w-52 animate-fade-up rounded-md border border-line bg-white py-1 shadow-pop">
              <Link to={profileLink} onClick={() => setMenuOpen(false)} className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm text-ink-soft hover:bg-line2 hover:text-ink">
                <UserIcon size={15} />
                {user.role === "vendor" ? "Business profile" : "My profile"}
              </Link>
              <button onClick={handleLogout} className="flex w-full items-center gap-2.5 px-3.5 py-2.5 text-sm text-ink-soft hover:bg-line2 hover:text-ink">
                <LogOut size={15} />
                Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
