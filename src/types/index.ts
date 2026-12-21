// ---------------------------------------------------------------------------
// CaterConnect — core domain types.
// These model the shape data will have once Firebase is connected, so the
// mock services and the real services can share the same interfaces.
// ---------------------------------------------------------------------------

export type Role = "worker" | "vendor" | "admin";

export type LevelNumber = 1 | 2 | 3 | 4 | 5;

export interface LevelInfo {
  level: LevelNumber;
  title: string;
  eventsRequired: number; // events completed to REACH this level
}

export interface BaseUser {
  id: string;
  role: Role;
  name: string;
  email: string;
  phone?: string;
  avatarUrl?: string;
  location: string;
  createdAt: string; // ISO date
  verified: boolean;
}

export interface WorkerProfile extends BaseUser {
  role: "worker";
  age?: number;
  skills: string[];
  preferredWorkTypes: string[];
  availability: string[]; // e.g. ["Weekends", "Evenings"]
  bio?: string;
  level: LevelNumber;
  rating: number; // 0-5, 0 means not yet rated
  eventsCompleted: number;
  attendanceRate: number; // 0-100
  /** Share of accepted events cancelled late. Feeds the reputation engine. */
  cancellationRate?: number; // 0-100
  onboardingComplete: boolean;
}

export interface VendorProfile extends BaseUser {
  role: "vendor";
  businessName: string;
  contactPerson: string;
  description?: string;
  logoUrl?: string;
  eventTypesHandled: string[];
  yearsExperience: number;
  rating: number;
  eventsPosted: number;
  eventsCompleted: number;
  verificationStatus: "pending" | "verified" | "rejected";
}

export type AppUser = WorkerProfile | VendorProfile | (BaseUser & { role: "admin" });

export type EventCategory =
  | "Wedding Catering"
  | "College Festival"
  | "Corporate Event"
  | "Birthday Party"
  | "Temple Festival"
  | "Conference"
  | "Religious Function"
  | "Private Party";

export type EventStatus = "open" | "filling" | "full" | "in-progress" | "completed" | "cancelled";

export interface EventFacilities {
  food: boolean;
  transportation: boolean;
  uniform: boolean;
}

export interface CateringEvent {
  id: string;
  vendorId: string;
  vendorName: string;
  vendorRating: number;
  title: string;
  category: EventCategory;
  description: string;
  responsibilities: string[];
  requirements: string[];
  location: string;
  address: string;
  date: string; // ISO date
  startTime: string; // "17:00"
  endTime: string; // "23:00"
  paymentPerWorker: number; // INR
  workersRequired: number;
  workersSelected: number;
  applicantsCount: number;
  minLevel: LevelNumber;
  requiredSkills: string[];
  facilities: EventFacilities;
  status: EventStatus;
  distanceKm?: number;
  createdAt: string;
}

export type ApplicationStatus = "pending" | "accepted" | "rejected" | "completed";

export interface Application {
  id: string;
  eventId: string;
  workerId: string;
  status: ApplicationStatus;
  appliedAt: string;
  respondedAt?: string;
}

export interface ReviewScores {
  overall: number;
  workQuality: number;
  punctuality: number;
  teamwork: number;
  professionalism: number;
}

export interface Review {
  id: string;
  eventId: string;
  eventTitle: string;
  fromId: string; // vendor id (vendor reviews workers)
  fromName: string;
  toId: string; // worker id
  scores: ReviewScores;
  comment?: string;
  verified: true;
  createdAt: string;
  reported?: boolean;
}

export type NotificationType =
  | "application-accepted"
  | "application-rejected"
  | "new-event-nearby"
  | "event-reminder"
  | "review-received"
  | "level-up"
  | "new-message"
  | "event-cancelled"
  | "new-applicant";

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  sentAt: string;
  attachment?: string;
}

export interface Conversation {
  id: string;
  participantIds: [string, string];
  eventId?: string;
  eventTitle?: string;
  lastMessage: string;
  lastMessageAt: string;
  unreadFor: string[]; // user ids who have unread messages
}

export interface ToastMessage {
  id: string;
  variant: "success" | "error" | "info";
  text: string;
}
