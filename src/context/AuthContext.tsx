import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { AppUser, WorkerProfile, VendorProfile } from "../types";
import * as authService from "../services/authService";
import * as userService from "../services/userService";
import { newId } from "../services/db";

interface WorkerSignupInput {
  name: string;
  email: string;
  phone: string;
  location: string;
}

interface VendorSignupInput {
  businessName: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
}

interface AuthContextValue {
  user: AppUser | null;
  loading: boolean;
  login: (email: string) => Promise<AppUser>;
  loginDemo: (role: "worker" | "vendor") => Promise<AppUser>;
  logout: () => Promise<void>;
  signupWorker: (input: WorkerSignupInput) => Promise<WorkerProfile>;
  signupVendor: (input: VendorSignupInput) => Promise<VendorProfile>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authService.getCurrentUser().then((u) => {
      setUser(u);
      setLoading(false);
    });
  }, []);

  const refreshUser = useCallback(async () => {
    const u = await authService.getCurrentUser();
    setUser(u);
  }, []);

  const login = useCallback(async (email: string) => {
    const u = await authService.loginWithEmail(email);
    setUser(u);
    return u;
  }, []);

  const loginDemo = useCallback(async (role: "worker" | "vendor") => {
    const u = await authService.loginAsDemo(role);
    setUser(u);
    return u;
  }, []);

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const signupWorker = useCallback(async (input: WorkerSignupInput) => {
    const worker: WorkerProfile = {
      id: newId("w"),
      role: "worker",
      name: input.name,
      email: input.email,
      phone: input.phone,
      location: input.location,
      createdAt: new Date().toISOString().slice(0, 10),
      verified: false,
      skills: [],
      preferredWorkTypes: [],
      availability: [],
      level: 1,
      rating: 0,
      eventsCompleted: 0,
      attendanceRate: 100,
      onboardingComplete: false,
    };
    const created = await userService.createWorker(worker);
    authService.setSession(created.id);
    setUser(created);
    return created;
  }, []);

  const signupVendor = useCallback(async (input: VendorSignupInput) => {
    const vendor: VendorProfile = {
      id: newId("v"),
      role: "vendor",
      name: input.businessName,
      email: input.email,
      phone: input.phone,
      location: input.location,
      createdAt: new Date().toISOString().slice(0, 10),
      verified: false,
      businessName: input.businessName,
      contactPerson: input.contactPerson,
      eventTypesHandled: [],
      yearsExperience: 0,
      rating: 0,
      eventsPosted: 0,
      eventsCompleted: 0,
      verificationStatus: "pending",
    };
    const created = await userService.createVendor(vendor);
    authService.setSession(created.id);
    setUser(created);
    return created;
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, loginDemo, logout, signupWorker, signupVendor, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
