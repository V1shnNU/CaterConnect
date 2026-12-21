import { Outlet, useLocation, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { Sidebar, MobileTabBar, type NavItem } from "../components/layout/Sidebar";
import { AppHeader } from "../components/layout/AppHeader";
import { useAuth } from "../context/AuthContext";
import type { Role } from "../types";

interface DashboardLayoutProps {
  items: NavItem[];
  mobileItems: NavItem[];
  role: Role;
  titleMap: Record<string, string>;
  sidebarFooter?: React.ReactNode;
}

export function DashboardLayout({ items, mobileItems, role, titleMap, sidebarFooter }: DashboardLayoutProps) {
  const { user, loading } = useAuth();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-canvas">
        <div className="skeleton h-10 w-40" />
      </div>
    );
  }
  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />;
  if (user.role !== role) return <Navigate to="/" replace />;

  const title = titleMap[pathname] ?? Object.entries(titleMap).find(([k]) => pathname.startsWith(k))?.[1] ?? "Dashboard";

  return (
    <div className="flex min-h-screen bg-canvas">
      <Sidebar items={items} footer={sidebarFooter} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader title={title} />
        <main key={pathname} className="flex-1 animate-fade-in px-4 pb-24 pt-5 sm:px-6 lg:pb-10 lg:pt-6">
          <Outlet />
        </main>
      </div>
      <MobileTabBar items={mobileItems} />
    </div>
  );
}
