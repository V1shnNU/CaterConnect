import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LayoutDashboard, Search, FileStack, CalendarClock, History, User, MessageSquare, Bell, CalendarRange, Users, Building2 } from "lucide-react";

import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";

import { PublicLayout } from "./layouts/PublicLayout";
import { AuthLayout } from "./layouts/AuthLayout";
import { DashboardLayout } from "./layouts/DashboardLayout";
import type { NavItem } from "./components/layout/Sidebar";

import { LandingPage } from "./pages/public/LandingPage";





// Route components are code-split so the first paint only ships the landing page.
const HowItWorksPage = lazy(() => import("./pages/public/MarketingPages").then((m) => ({ default: m.HowItWorksPage })));
const ForWorkersPage = lazy(() => import("./pages/public/MarketingPages").then((m) => ({ default: m.ForWorkersPage })));
const ForVendorsPage = lazy(() => import("./pages/public/MarketingPages").then((m) => ({ default: m.ForVendorsPage })));
const AboutPage = lazy(() => import("./pages/public/MarketingPages").then((m) => ({ default: m.AboutPage })));
const NotFoundPage = lazy(() => import("./pages/public/MarketingPages").then((m) => ({ default: m.NotFoundPage })));
const LoginPage = lazy(() => import("./pages/public/LoginPage").then((m) => ({ default: m.LoginPage })));
const SignupPage = lazy(() => import("./pages/public/SignupPage").then((m) => ({ default: m.SignupPage })));
const ForgotPasswordPage = lazy(() => import("./pages/public/PasswordPages").then((m) => ({ default: m.ForgotPasswordPage })));
const ResetPasswordPage = lazy(() => import("./pages/public/PasswordPages").then((m) => ({ default: m.ResetPasswordPage })));
const VerifyEmailPage = lazy(() => import("./pages/public/PasswordPages").then((m) => ({ default: m.VerifyEmailPage })));
const FindEventsPage = lazy(() => import("./pages/shared/FindEventsPage").then((m) => ({ default: m.FindEventsPage })));
const EventDetailsPage = lazy(() => import("./pages/shared/EventDetailsPage").then((m) => ({ default: m.EventDetailsPage })));
const WorkerProfilePage = lazy(() => import("./pages/shared/WorkerProfilePage").then((m) => ({ default: m.WorkerProfilePage })));
const ChatPage = lazy(() => import("./pages/shared/ChatPage").then((m) => ({ default: m.ChatPage })));
const NotificationsPage = lazy(() => import("./pages/shared/NotificationsPage").then((m) => ({ default: m.NotificationsPage })));
const WorkerOnboardingPage = lazy(() => import("./pages/worker/OnboardingPage").then((m) => ({ default: m.WorkerOnboardingPage })));
const WorkerDashboard = lazy(() => import("./pages/worker/WorkerDashboard").then((m) => ({ default: m.WorkerDashboard })));
const ApplicationsPage = lazy(() => import("./pages/worker/ApplicationsPage").then((m) => ({ default: m.ApplicationsPage })));
const UpcomingEventsPage = lazy(() => import("./pages/worker/UpcomingEventsPage").then((m) => ({ default: m.UpcomingEventsPage })));
const WorkHistoryPage = lazy(() => import("./pages/worker/WorkHistoryPage").then((m) => ({ default: m.WorkHistoryPage })));
const VendorOnboardingPage = lazy(() => import("./pages/vendor/VendorOnboardingPage").then((m) => ({ default: m.VendorOnboardingPage })));
const VendorDashboard = lazy(() => import("./pages/vendor/VendorDashboard").then((m) => ({ default: m.VendorDashboard })));
const VendorEventsPage = lazy(() => import("./pages/vendor/VendorEventsPage").then((m) => ({ default: m.VendorEventsPage })));
const CreateEventPage = lazy(() => import("./pages/vendor/CreateEventPage").then((m) => ({ default: m.CreateEventPage })));
const ManageEventPage = lazy(() => import("./pages/vendor/ManageEventPage").then((m) => ({ default: m.ManageEventPage })));
const WorkerSearchPage = lazy(() => import("./pages/vendor/WorkerSearchPage").then((m) => ({ default: m.WorkerSearchPage })));
const VendorProfilePage = lazy(() => import("./pages/vendor/VendorProfilePage").then((m) => ({ default: m.VendorProfilePage })));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard").then((m) => ({ default: m.AdminDashboard })));

const WORKER_NAV: NavItem[] = [
  { to: "/worker/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/worker/events", label: "Find events", icon: Search },
  { to: "/worker/applications", label: "Applications", icon: FileStack },
  { to: "/worker/upcoming", label: "Upcoming", icon: CalendarClock },
  { to: "/worker/history", label: "Work history", icon: History },
  { to: "/worker/chat", label: "Messages", icon: MessageSquare },
  { to: "/worker/notifications", label: "Notifications", icon: Bell },
  { to: "/worker/profile", label: "My profile", icon: User },
];

const WORKER_MOBILE_NAV: NavItem[] = [
  { to: "/worker/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/worker/events", label: "Events", icon: Search },
  { to: "/worker/applications", label: "Applied", icon: FileStack },
  { to: "/worker/chat", label: "Chat", icon: MessageSquare },
  { to: "/worker/profile", label: "Profile", icon: User },
];

const WORKER_TITLES: Record<string, string> = {
  "/worker/dashboard": "Dashboard",
  "/worker/events": "Find events",
  "/worker/applications": "Applications",
  "/worker/upcoming": "Upcoming events",
  "/worker/history": "Work history",
  "/worker/chat": "Messages",
  "/worker/notifications": "Notifications",
  "/worker/profile": "My profile",
};

const VENDOR_NAV: NavItem[] = [
  { to: "/vendor/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/vendor/events", label: "My events", icon: CalendarRange },
  { to: "/vendor/workers", label: "Find workers", icon: Users },
  { to: "/vendor/chat", label: "Messages", icon: MessageSquare },
  { to: "/vendor/notifications", label: "Notifications", icon: Bell },
  { to: "/vendor/profile", label: "Business profile", icon: Building2 },
];

const VENDOR_MOBILE_NAV: NavItem[] = [
  { to: "/vendor/dashboard", label: "Home", icon: LayoutDashboard },
  { to: "/vendor/events", label: "Events", icon: CalendarRange },
  { to: "/vendor/workers", label: "Workers", icon: Users },
  { to: "/vendor/chat", label: "Chat", icon: MessageSquare },
  { to: "/vendor/profile", label: "Business", icon: Building2 },
];

const VENDOR_TITLES: Record<string, string> = {
  "/vendor/dashboard": "Dashboard",
  "/vendor/events": "My events",
  "/vendor/workers": "Find workers",
  "/vendor/chat": "Messages",
  "/vendor/notifications": "Notifications",
  "/vendor/profile": "Business profile",
};

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-start justify-center bg-canvas px-5 pt-24">
      <div className="w-full max-w-3xl space-y-4">
        <div className="skeleton h-8 w-52" />
        <div className="skeleton h-4 w-72" />
        <div className="skeleton h-44 w-full" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* Public */}
            <Route element={<PublicLayout />}>
              <Route index element={<LandingPage />} />
              <Route path="/events" element={<FindEventsPage />} />
              <Route path="/events/:id" element={<EventDetailsPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/for-workers" element={<ForWorkersPage />} />
              <Route path="/for-vendors" element={<ForVendorsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>

            {/* Auth */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
            </Route>

            {/* Onboarding (own full-page chrome) */}
            <Route path="/worker/onboarding" element={<WorkerOnboardingPage />} />
            <Route path="/vendor/onboarding" element={<VendorOnboardingPage />} />

            {/* Worker */}
            <Route
              path="/worker"
              element={<DashboardLayout role="worker" items={WORKER_NAV} mobileItems={WORKER_MOBILE_NAV} titleMap={WORKER_TITLES} />}
            >
              <Route index element={<Navigate to="/worker/dashboard" replace />} />
              <Route path="dashboard" element={<WorkerDashboard />} />
              <Route path="events" element={<FindEventsPage embedded />} />
              <Route path="applications" element={<ApplicationsPage />} />
              <Route path="upcoming" element={<UpcomingEventsPage />} />
              <Route path="history" element={<WorkHistoryPage />} />
              <Route path="chat" element={<ChatPage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="profile" element={<WorkerProfilePage self />} />
            </Route>

            {/* Vendor */}
            <Route
              path="/vendor"
              element={<DashboardLayout role="vendor" items={VENDOR_NAV} mobileItems={VENDOR_MOBILE_NAV} titleMap={VENDOR_TITLES} />}
            >
              <Route index element={<Navigate to="/vendor/dashboard" replace />} />
              <Route path="dashboard" element={<VendorDashboard />} />
              <Route path="events" element={<VendorEventsPage />} />
              <Route path="events/new" element={<CreateEventPage />} />
              <Route path="events/:id" element={<ManageEventPage />} />
              <Route path="workers" element={<WorkerSearchPage />} />
              <Route path="chat" element={<ChatPage />} />
              <Route path="notifications" element={<NotificationsPage />} />
              <Route path="profile" element={<VendorProfilePage />} />
            </Route>

            {/* Public worker profile (vendors viewing applicants) */}
            <Route element={<PublicLayout />}>
              <Route path="/workers/:id" element={<div className="container-page py-10"><WorkerProfilePage /></div>} />
            </Route>

            {/* Admin */}
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
          </Suspense>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
