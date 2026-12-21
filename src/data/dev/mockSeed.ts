// ---------------------------------------------------------------------------
// DEVELOPMENT SEED DATA — NOT PRODUCTION DATA.
//
// Every person, business, event and review below is invented. This file exists
// so the UI can be built and tested against realistic-looking records without a
// backend. It is loaded ONLY when VITE_DATA_SOURCE=mock (see src/config/appConfig.ts),
// which never happens in a production build.
//
// Nothing in here should ever be presented to a visitor as a real registered
// user or a real live event. Marketing/illustrative content for the public site
// lives in src/data/exampleContent.ts and is explicitly labelled as an example.
// ---------------------------------------------------------------------------

import type {
  WorkerProfile,
  VendorProfile,
  CateringEvent,
  Application,
  Review,
  AppNotification,
  Conversation,
  ChatMessage,
} from "../../types";

// Fixed "today" the demo data is written around: 2026-09-18.

export const DEMO_WORKER_ID = "w1";
export const DEMO_VENDOR_ID = "v1";

// ---------------------------------------------------------------------------
// Workers
// ---------------------------------------------------------------------------
export const WORKERS: WorkerProfile[] = [
  {
    id: "w1", role: "worker", name: "Vishnu P", email: "vishnu.p@example.com", phone: "+91 98765 43210",
    location: "Thrissur", createdAt: "2024-02-11", verified: true, age: 24,
    skills: ["Serving", "Event Setup", "Kitchen Assistance", "Teamwork"],
    preferredWorkTypes: ["Wedding Catering", "Temple Festival", "Corporate Event"],
    availability: ["Weekends", "Evenings"],
    bio: "Reliable event crew member with four years of catering experience across weddings, temple festivals and corporate functions in and around Thrissur.",
    level: 4, rating: 4.8, eventsCompleted: 37, attendanceRate: 96, onboardingComplete: true,
  },
  {
    id: "w2", role: "worker", name: "Anjali Menon", email: "anjali.menon@example.com", phone: "+91 90000 11122",
    location: "Kochi", createdAt: "2024-05-03", verified: true, age: 22,
    skills: ["Serving", "Guest Coordination", "Decoration"],
    preferredWorkTypes: ["Wedding Catering", "Private Party"],
    availability: ["Weekends"],
    bio: "Detail-oriented and guest-focused, with a growing track record at wedding and private events across Kochi.",
    level: 3, rating: 4.6, eventsCompleted: 18, attendanceRate: 94, onboardingComplete: true,
  },
  {
    id: "w3", role: "worker", name: "Akhil Krishnan", email: "akhil.k@example.com", phone: "+91 90000 22233",
    location: "Ernakulam", createdAt: "2025-01-20", verified: true, age: 20,
    skills: ["Kitchen Assistance", "Cleanup Crew"],
    preferredWorkTypes: ["College Festival", "Corporate Event"],
    availability: ["Weekdays", "Evenings"],
    bio: "College student picking up catering shifts around Ernakulam, mostly kitchen and back-of-house work.",
    level: 2, rating: 4.3, eventsCompleted: 9, attendanceRate: 90, onboardingComplete: true,
  },
  {
    id: "w4", role: "worker", name: "Farha Rahman", email: "farha.rahman@example.com", phone: "+91 90000 33344",
    location: "Kochi", createdAt: "2023-11-08", verified: true, age: 27,
    skills: ["Bartending", "Serving", "Guest Coordination"],
    preferredWorkTypes: ["Corporate Event", "Private Party", "Conference"],
    availability: ["Weekends", "Weekdays"],
    bio: "Experienced front-of-house worker specialising in corporate events and private functions across Kochi and Ernakulam.",
    level: 4, rating: 4.9, eventsCompleted: 29, attendanceRate: 98, onboardingComplete: true,
  },
  {
    id: "w5", role: "worker", name: "Sreelakshmi Nair", email: "sreelakshmi.nair@example.com", phone: "+91 90000 44455",
    location: "Thrissur", createdAt: "2026-06-02", verified: true, age: 19,
    skills: ["Serving", "Event Setup"],
    preferredWorkTypes: ["Birthday Party", "Private Party"],
    availability: ["Weekends"],
    bio: "New to CaterConnect and looking to build experience with smaller events close to Thrissur.",
    level: 1, rating: 4.0, eventsCompleted: 2, attendanceRate: 85, onboardingComplete: true,
  },
  {
    id: "w6", role: "worker", name: "Rahul Das", email: "rahul.das@example.com", phone: "+91 90000 55566",
    location: "Chalakudy", createdAt: "2024-09-14", verified: true, age: 25,
    skills: ["Sound & Light Support", "Event Setup"],
    preferredWorkTypes: ["College Festival", "Temple Festival"],
    availability: ["Weekends", "Evenings"],
    bio: "Handles staging, sound and light setup for festivals and college events around Chalakudy and Thrissur.",
    level: 3, rating: 4.5, eventsCompleted: 15, attendanceRate: 92, onboardingComplete: true,
  },
  {
    id: "w7", role: "worker", name: "Devika Suresh", email: "devika.suresh@example.com", phone: "+91 90000 66677",
    location: "Irinjalakuda", createdAt: "2025-03-30", verified: true, age: 23,
    skills: ["Kitchen Assistance", "Teamwork", "Buffet Management"],
    preferredWorkTypes: ["Religious Function", "Wedding Catering"],
    availability: ["Weekends"],
    bio: "Buffet and kitchen support for religious functions and weddings across Irinjalakuda and Thrissur.",
    level: 2, rating: 4.4, eventsCompleted: 7, attendanceRate: 93, onboardingComplete: true,
  },
  {
    id: "w8", role: "worker", name: "Naveen Thomas", email: "naveen.thomas@example.com", phone: "+91 90000 77788",
    location: "Kunnamkulam", createdAt: "2022-12-01", verified: true, age: 31,
    skills: ["Event Setup", "Decoration", "Guest Coordination", "Buffet Management"],
    preferredWorkTypes: ["Temple Festival", "Wedding Catering", "Conference"],
    availability: ["Weekends", "Weekdays", "Evenings"],
    bio: "One of the most experienced workers on the platform, trusted with large temple festivals and weddings.",
    level: 5, rating: 4.9, eventsCompleted: 48, attendanceRate: 99, onboardingComplete: true,
  },
];

// ---------------------------------------------------------------------------
// Vendors
// ---------------------------------------------------------------------------
export const VENDORS: VendorProfile[] = [
  {
    id: "v1", role: "vendor", name: "Kerala Feast Caterers", email: "hello@keralafeast.example.com",
    phone: "+91 87654 12345", location: "Thrissur", createdAt: "2021-04-01", verified: true,
    businessName: "Kerala Feast Caterers", contactPerson: "Biju Varghese",
    description: "Full-service catering for weddings, temple festivals and private functions across Thrissur district for over a decade.",
    eventTypesHandled: ["Wedding Catering", "Temple Festival", "Birthday Party"],
    yearsExperience: 12, rating: 4.7, eventsPosted: 40, eventsCompleted: 36, verificationStatus: "verified",
  },
  {
    id: "v2", role: "vendor", name: "Malabar Event Solutions", email: "team@malabarevents.example.com",
    phone: "+91 87654 22345", location: "Kochi", createdAt: "2022-01-15", verified: true,
    businessName: "Malabar Event Solutions", contactPerson: "Fathima Rasheed",
    description: "Full-scale event staffing for college festivals, weddings and large gatherings across Ernakulam district.",
    eventTypesHandled: ["College Festival", "Wedding Catering", "Private Party"],
    yearsExperience: 8, rating: 4.5, eventsPosted: 25, eventsCompleted: 22, verificationStatus: "verified",
  },
  {
    id: "v3", role: "vendor", name: "Golden Leaf Catering", email: "contact@goldenleaf.example.com",
    phone: "+91 87654 32345", location: "Ernakulam", createdAt: "2018-06-20", verified: true,
    businessName: "Golden Leaf Catering Services", contactPerson: "Thomas Jacob",
    description: "Corporate and conference catering specialists, serving businesses across Kochi and Ernakulam.",
    eventTypesHandled: ["Corporate Event", "Conference", "College Festival"],
    yearsExperience: 15, rating: 4.8, eventsPosted: 60, eventsCompleted: 55, verificationStatus: "verified",
  },
  {
    id: "v4", role: "vendor", name: "Spice Route Events", email: "info@spiceroute.example.com",
    phone: "+91 87654 42345", location: "Chalakudy", createdAt: "2023-02-10", verified: true,
    businessName: "Spice Route Events", contactPerson: "Meera Pillai",
    description: "Boutique catering and event staffing for private parties and religious functions in Chalakudy and Irinjalakuda.",
    eventTypesHandled: ["Private Party", "Religious Function", "Birthday Party"],
    yearsExperience: 5, rating: 4.3, eventsPosted: 14, eventsCompleted: 11, verificationStatus: "verified",
  },
  {
    id: "v5", role: "vendor", name: "Pooram Catering Co", email: "office@poorammcatering.example.com",
    phone: "+91 87654 52345", location: "Kunnamkulam", createdAt: "2015-03-05", verified: true,
    businessName: "Pooram Catering Co", contactPerson: "Suresh Kumar",
    description: "The region's most established festival caterer, staffing large temple festivals across Thrissur district.",
    eventTypesHandled: ["Temple Festival", "Religious Function", "Wedding Catering"],
    yearsExperience: 20, rating: 4.9, eventsPosted: 80, eventsCompleted: 77, verificationStatus: "verified",
  },
];

// ---------------------------------------------------------------------------
// Events — open / upcoming
// ---------------------------------------------------------------------------
export const EVENTS: CateringEvent[] = [
  {
    id: "e1", vendorId: "v1", vendorName: "Kerala Feast Caterers", vendorRating: 4.7,
    title: "Reception Wedding Catering", category: "Wedding Catering",
    description: "A 400-guest wedding reception at a Thrissur banquet hall. We need a full serving and buffet crew for the evening reception, working alongside our regular kitchen team.",
    responsibilities: ["Set up buffet and serving stations", "Serve guests through the reception", "Refill dishes and clear used plates", "Break down and pack up after service"],
    requirements: ["Comfortable on your feet for 5-6 hours", "Basic English or Malayalam communication", "Prior serving experience preferred"],
    location: "Thrissur", address: "Sree Narayana Auditorium, Round South, Thrissur",
    date: "2026-09-28", startTime: "17:00", endTime: "23:00", paymentPerWorker: 800,
    workersRequired: 8, workersSelected: 5, applicantsCount: 12, minLevel: 1,
    requiredSkills: ["Serving", "Teamwork"], facilities: { food: true, transportation: false, uniform: true },
    status: "filling", distanceKm: 2.4, createdAt: "2026-09-05",
  },
  {
    id: "e2", vendorId: "v2", vendorName: "Malabar Event Solutions", vendorRating: 4.5,
    title: "Engineering College Annual Fest", category: "College Festival",
    description: "Two-day college festival needing a large crew for food stalls, crowd management support and general event setup around the main ground.",
    responsibilities: ["Staff food and beverage stalls", "Support stage and stall setup", "Assist with crowd flow near food counters", "General cleanup between sessions"],
    requirements: ["Available for both days", "Able to work in an outdoor setting", "Comfortable working in a large team"],
    location: "Ernakulam", address: "SIT College Grounds, Kakkanad, Ernakulam",
    date: "2026-09-25", startTime: "10:00", endTime: "18:00", paymentPerWorker: 700,
    workersRequired: 15, workersSelected: 9, applicantsCount: 20, minLevel: 1,
    requiredSkills: ["Teamwork", "Event Setup"], facilities: { food: true, transportation: false, uniform: false },
    status: "filling", distanceKm: 18.1, createdAt: "2026-09-01",
  },
  {
    id: "e3", vendorId: "v3", vendorName: "Golden Leaf Catering Services", vendorRating: 4.8,
    title: "Quarterly Business Summit Lunch", category: "Corporate Event",
    description: "A corporate summit for 250 attendees needs a polished plated-lunch service team with prior corporate or formal-dining experience.",
    responsibilities: ["Plated lunch service to seated guests", "Coordinate with kitchen on course timing", "Maintain a formal, professional presence", "Assist with breakdown after lunch"],
    requirements: ["Prior corporate or formal event experience", "Neat, professional appearance", "Punctuality is essential"],
    location: "Kochi", address: "Grand Hyatt Conference Wing, Bolgatty, Kochi",
    date: "2026-10-02", startTime: "09:00", endTime: "17:00", paymentPerWorker: 950,
    workersRequired: 6, workersSelected: 2, applicantsCount: 5, minLevel: 2,
    requiredSkills: ["Serving", "Guest Coordination"], facilities: { food: true, transportation: true, uniform: true },
    status: "open", distanceKm: 22.7, createdAt: "2026-09-08",
  },
  {
    id: "e4", vendorId: "v5", vendorName: "Pooram Catering Co", vendorRating: 4.9,
    title: "Kunnamkulam Temple Festival Sadya", category: "Temple Festival",
    description: "Large-scale temple festival requiring a big crew to prepare and serve a traditional sadya to thousands of devotees across the day.",
    responsibilities: ["Prepare banana-leaf serving lines", "Serve sadya items in sequence", "Continuously replenish serving stations", "Support the kitchen team as needed"],
    requirements: ["Able to work a long, high-intensity shift", "Experience with large-scale sadya service is a plus", "Respectful conduct at a religious venue"],
    location: "Kunnamkulam", address: "Sree Krishna Temple Grounds, Kunnamkulam",
    date: "2026-10-10", startTime: "06:00", endTime: "14:00", paymentPerWorker: 900,
    workersRequired: 20, workersSelected: 14, applicantsCount: 30, minLevel: 1,
    requiredSkills: ["Buffet Management", "Teamwork"], facilities: { food: true, transportation: false, uniform: true },
    status: "filling", distanceKm: 25.6, createdAt: "2026-08-28",
  },
  {
    id: "e5", vendorId: "v1", vendorName: "Kerala Feast Caterers", vendorRating: 4.7,
    title: "9th Birthday Garden Party", category: "Birthday Party",
    description: "Small home-garden birthday party for 60 guests. Looking for a friendly, presentable crew for setup and serving.",
    responsibilities: ["Set up snack and dessert tables", "Serve guests throughout the evening", "Keep the garden area tidy", "Pack up at the end of the event"],
    requirements: ["Friendly and presentable", "Comfortable around children and families"],
    location: "Thrissur", address: "Ayyanthole, Thrissur",
    date: "2026-09-21", startTime: "18:00", endTime: "22:00", paymentPerWorker: 650,
    workersRequired: 4, workersSelected: 1, applicantsCount: 3, minLevel: 1,
    requiredSkills: ["Serving", "Event Setup"], facilities: { food: true, transportation: false, uniform: false },
    status: "open", distanceKm: 3.8, createdAt: "2026-09-10",
  },
  {
    id: "e6", vendorId: "v3", vendorName: "Golden Leaf Catering Services", vendorRating: 4.8,
    title: "HR Tech Conference — Full Day", category: "Conference",
    description: "Day-long HR technology conference with breakfast, lunch and an evening networking reception. Need a crew that can handle three separate service windows.",
    responsibilities: ["Set up and run breakfast counter", "Plated lunch service", "Evening cocktail-style reception service", "Coordinate station changeovers between sessions"],
    requirements: ["Available for the full day", "Comfortable with a fast-paced, multi-session schedule"],
    location: "Kochi", address: "Le Meridien Convention Centre, Kochi",
    date: "2026-10-05", startTime: "08:00", endTime: "16:00", paymentPerWorker: 1000,
    workersRequired: 10, workersSelected: 4, applicantsCount: 9, minLevel: 2,
    requiredSkills: ["Serving", "Guest Coordination"], facilities: { food: true, transportation: true, uniform: true },
    status: "open", distanceKm: 21.3, createdAt: "2026-09-12",
  },
  {
    id: "e7", vendorId: "v4", vendorName: "Spice Route Events", vendorRating: 4.3,
    title: "Temple Anniversary Function Catering", category: "Religious Function",
    description: "Annual temple anniversary function with a community feast. Need a reliable crew for early-morning setup through to afternoon service.",
    responsibilities: ["Early morning setup of serving areas", "Serve the community feast", "Assist elderly attendees where needed", "Cleanup after service concludes"],
    requirements: ["Available for an early start", "Respectful, patient manner with elderly guests"],
    location: "Irinjalakuda", address: "Koodalmanikyam Temple Road, Irinjalakuda",
    date: "2026-09-24", startTime: "07:00", endTime: "13:00", paymentPerWorker: 700,
    workersRequired: 12, workersSelected: 8, applicantsCount: 15, minLevel: 1,
    requiredSkills: ["Teamwork", "Buffet Management"], facilities: { food: true, transportation: false, uniform: true },
    status: "filling", distanceKm: 15.2, createdAt: "2026-09-06",
  },
  {
    id: "e8", vendorId: "v4", vendorName: "Spice Route Events", vendorRating: 4.3,
    title: "Private Anniversary Dinner", category: "Private Party",
    description: "An intimate 40-guest anniversary dinner at a private residence. Looking for a small, polished crew including one bartender.",
    responsibilities: ["Plated dinner service", "Bar service for signature cocktails", "Maintain a calm, attentive presence", "Discreet cleanup during and after service"],
    requirements: ["Formal event experience preferred", "Bartending skill required for one role"],
    location: "Chalakudy", address: "Private residence, Chalakudy town",
    date: "2026-09-30", startTime: "19:00", endTime: "23:30", paymentPerWorker: 850,
    workersRequired: 5, workersSelected: 3, applicantsCount: 7, minLevel: 2,
    requiredSkills: ["Serving", "Bartending"], facilities: { food: true, transportation: false, uniform: true },
    status: "filling", distanceKm: 9.4, createdAt: "2026-09-09",
  },
  {
    id: "e9", vendorId: "v2", vendorName: "Malabar Event Solutions", vendorRating: 4.5,
    title: "Backwater Resort Wedding", category: "Wedding Catering",
    description: "A destination wedding at a backwater resort, with a welcome dinner and wedding-day banquet across two evenings.",
    responsibilities: ["Welcome dinner service on day one", "Full banquet service on the wedding day", "Coordinate with resort's in-house staff", "Support decor and table setup"],
    requirements: ["Available for both evenings", "Comfortable travelling to the resort venue"],
    location: "Ernakulam", address: "Backwater Resort, Kumbalangi, Ernakulam",
    date: "2026-10-12", startTime: "16:00", endTime: "22:00", paymentPerWorker: 900,
    workersRequired: 10, workersSelected: 6, applicantsCount: 18, minLevel: 1,
    requiredSkills: ["Serving", "Event Setup"], facilities: { food: true, transportation: true, uniform: true },
    status: "filling", distanceKm: 19.9, createdAt: "2026-09-02",
  },
  {
    id: "e10", vendorId: "v3", vendorName: "Golden Leaf Catering Services", vendorRating: 4.8,
    title: "Inter-College Cultural Fest", category: "College Festival",
    description: "A large inter-college cultural festival with multiple food counters running throughout the day.",
    responsibilities: ["Run individual food counters", "Restock supplies between rushes", "Handle cash and token collection at counters", "Break down counters at close"],
    requirements: ["Comfortable handling a high-volume counter", "Basic cash-handling honesty and accuracy"],
    location: "Kochi", address: "Rajagiri Grounds, Kalamassery, Kochi",
    date: "2026-09-22", startTime: "11:00", endTime: "20:00", paymentPerWorker: 750,
    workersRequired: 18, workersSelected: 11, applicantsCount: 25, minLevel: 1,
    requiredSkills: ["Teamwork", "Event Setup"], facilities: { food: true, transportation: false, uniform: false },
    status: "filling", distanceKm: 20.5, createdAt: "2026-08-30",
  },
];

// Completed events (past dates) — feed work history and reviews.
export const COMPLETED_EVENTS: CateringEvent[] = [
  { id: "ce1", vendorId: "v1", vendorName: "Kerala Feast Caterers", vendorRating: 4.7, title: "Lakeside Wedding Reception", category: "Wedding Catering",
    description: "A 300-guest wedding reception with full buffet service.", responsibilities: ["Buffet service", "Guest assistance"], requirements: ["Serving experience"],
    location: "Thrissur", address: "Lake View Hall, Thrissur", date: "2026-08-20", startTime: "17:00", endTime: "23:00", paymentPerWorker: 900,
    workersRequired: 8, workersSelected: 8, applicantsCount: 14, minLevel: 1, requiredSkills: ["Serving"], facilities: { food: true, transportation: false, uniform: true },
    status: "completed", createdAt: "2026-08-01" },
  { id: "ce2", vendorId: "v2", vendorName: "Malabar Event Solutions", vendorRating: 4.5, title: "Arts College Annual Day", category: "College Festival",
    description: "Full-day college annual day event with food stalls.", responsibilities: ["Stall service", "Setup support"], requirements: ["Outdoor stamina"],
    location: "Ernakulam", address: "Arts College Ground, Ernakulam", date: "2026-08-05", startTime: "10:00", endTime: "18:00", paymentPerWorker: 700,
    workersRequired: 12, workersSelected: 12, applicantsCount: 22, minLevel: 1, requiredSkills: ["Teamwork"], facilities: { food: true, transportation: false, uniform: false },
    status: "completed", createdAt: "2026-07-18" },
  { id: "ce3", vendorId: "v3", vendorName: "Golden Leaf Catering Services", vendorRating: 4.8, title: "Fintech Leadership Offsite", category: "Corporate Event",
    description: "Plated lunch and dinner for a two-day executive offsite.", responsibilities: ["Plated service", "Formal presentation"], requirements: ["Corporate experience"],
    location: "Kochi", address: "Taj Business Centre, Kochi", date: "2026-07-22", startTime: "09:00", endTime: "17:00", paymentPerWorker: 950,
    workersRequired: 6, workersSelected: 6, applicantsCount: 10, minLevel: 2, requiredSkills: ["Serving"], facilities: { food: true, transportation: true, uniform: true },
    status: "completed", createdAt: "2026-07-05" },
  { id: "ce4", vendorId: "v5", vendorName: "Pooram Catering Co", vendorRating: 4.9, title: "Vishu Festival Sadya", category: "Temple Festival",
    description: "Traditional Vishu sadya served to festival attendees.", responsibilities: ["Sadya service", "Serving line management"], requirements: ["Sadya experience preferred"],
    location: "Kunnamkulam", address: "Temple Grounds, Kunnamkulam", date: "2026-07-01", startTime: "06:00", endTime: "14:00", paymentPerWorker: 800,
    workersRequired: 18, workersSelected: 18, applicantsCount: 28, minLevel: 1, requiredSkills: ["Buffet Management"], facilities: { food: true, transportation: false, uniform: true },
    status: "completed", createdAt: "2026-06-15" },
  { id: "ce5", vendorId: "v4", vendorName: "Spice Route Events", vendorRating: 4.3, title: "10th Birthday Celebration", category: "Birthday Party",
    description: "Home birthday party with snack and dessert service.", responsibilities: ["Snack service", "Setup and cleanup"], requirements: ["Friendly manner"],
    location: "Chalakudy", address: "Chalakudy town", date: "2026-06-15", startTime: "18:00", endTime: "22:00", paymentPerWorker: 650,
    workersRequired: 4, workersSelected: 4, applicantsCount: 6, minLevel: 1, requiredSkills: ["Serving"], facilities: { food: true, transportation: false, uniform: false },
    status: "completed", createdAt: "2026-06-01" },
  { id: "ce6", vendorId: "v1", vendorName: "Kerala Feast Caterers", vendorRating: 4.7, title: "Garden Wedding Catering", category: "Wedding Catering",
    description: "Outdoor garden wedding with buffet and dessert counters.", responsibilities: ["Buffet service", "Dessert counter"], requirements: ["Outdoor event experience"],
    location: "Thrissur", address: "Vellangallur, Thrissur", date: "2026-05-30", startTime: "17:30", endTime: "23:00", paymentPerWorker: 900,
    workersRequired: 10, workersSelected: 10, applicantsCount: 16, minLevel: 1, requiredSkills: ["Serving"], facilities: { food: true, transportation: false, uniform: true },
    status: "completed", createdAt: "2026-05-10" },
  { id: "ce7", vendorId: "v4", vendorName: "Spice Route Events", vendorRating: 4.3, title: "Ashtami Rohini Function", category: "Religious Function",
    description: "Community feast for a temple religious function.", responsibilities: ["Feast service", "Elderly guest assistance"], requirements: ["Patient, respectful manner"],
    location: "Irinjalakuda", address: "Irinjalakuda temple road", date: "2026-05-10", startTime: "07:00", endTime: "13:00", paymentPerWorker: 700,
    workersRequired: 10, workersSelected: 10, applicantsCount: 14, minLevel: 1, requiredSkills: ["Teamwork"], facilities: { food: true, transportation: false, uniform: true },
    status: "completed", createdAt: "2026-04-25" },
  { id: "ce8", vendorId: "v3", vendorName: "Golden Leaf Catering Services", vendorRating: 4.8, title: "Design College Fest", category: "College Festival",
    description: "College cultural fest with multiple food counters.", responsibilities: ["Counter service", "Restocking"], requirements: ["High-volume service comfort"],
    location: "Kochi", address: "Design College Campus, Kochi", date: "2026-04-18", startTime: "11:00", endTime: "20:00", paymentPerWorker: 750,
    workersRequired: 16, workersSelected: 16, applicantsCount: 24, minLevel: 1, requiredSkills: ["Teamwork"], facilities: { food: true, transportation: false, uniform: false },
    status: "completed", createdAt: "2026-04-01" },
  { id: "ce9", vendorId: "v3", vendorName: "Golden Leaf Catering Services", vendorRating: 4.8, title: "Product Launch Gala", category: "Corporate Event",
    description: "Evening product-launch reception with cocktail service.", responsibilities: ["Cocktail-style service", "Guest coordination"], requirements: ["Formal event experience"],
    location: "Kochi", address: "Marine Drive event space, Kochi", date: "2026-08-25", startTime: "18:00", endTime: "22:30", paymentPerWorker: 1000,
    workersRequired: 8, workersSelected: 8, applicantsCount: 13, minLevel: 2, requiredSkills: ["Guest Coordination"], facilities: { food: true, transportation: true, uniform: true },
    status: "completed", createdAt: "2026-08-08" },
  { id: "ce10", vendorId: "v1", vendorName: "Kerala Feast Caterers", vendorRating: 4.7, title: "Riverside Wedding Catering", category: "Wedding Catering",
    description: "Riverside wedding venue with a full evening banquet.", responsibilities: ["Banquet service", "Setup support"], requirements: ["Serving experience"],
    location: "Thrissur", address: "Riverside grounds, Thrissur", date: "2026-07-15", startTime: "17:00", endTime: "23:00", paymentPerWorker: 850,
    workersRequired: 9, workersSelected: 9, applicantsCount: 15, minLevel: 1, requiredSkills: ["Serving"], facilities: { food: true, transportation: false, uniform: true },
    status: "completed", createdAt: "2026-06-28" },
];

export const ALL_EVENTS: CateringEvent[] = [...EVENTS, ...COMPLETED_EVENTS];

// ---------------------------------------------------------------------------
// Applications
// ---------------------------------------------------------------------------
export const APPLICATIONS: Application[] = [
  { id: "a1", eventId: "e1", workerId: "w1", status: "pending", appliedAt: "2026-09-15" },
  { id: "a2", eventId: "e5", workerId: "w1", status: "accepted", appliedAt: "2026-09-11", respondedAt: "2026-09-12" },
  { id: "a3", eventId: "e7", workerId: "w1", status: "accepted", appliedAt: "2026-09-07", respondedAt: "2026-09-08" },
  { id: "a4", eventId: "e3", workerId: "w1", status: "rejected", appliedAt: "2026-09-09", respondedAt: "2026-09-10" },
  { id: "a5", eventId: "e9", workerId: "w1", status: "pending", appliedAt: "2026-09-16" },
  { id: "a6", eventId: "ce1", workerId: "w1", status: "completed", appliedAt: "2026-08-02", respondedAt: "2026-08-03" },
  { id: "a7", eventId: "ce2", workerId: "w1", status: "completed", appliedAt: "2026-07-19", respondedAt: "2026-07-20" },
  { id: "a8", eventId: "ce3", workerId: "w1", status: "completed", appliedAt: "2026-07-06", respondedAt: "2026-07-07" },
  { id: "a9", eventId: "ce4", workerId: "w1", status: "completed", appliedAt: "2026-06-16", respondedAt: "2026-06-17" },
  { id: "a10", eventId: "ce5", workerId: "w1", status: "completed", appliedAt: "2026-06-02", respondedAt: "2026-06-03" },
  { id: "a11", eventId: "ce6", workerId: "w1", status: "completed", appliedAt: "2026-05-11", respondedAt: "2026-05-12" },
  { id: "a12", eventId: "ce7", workerId: "w1", status: "completed", appliedAt: "2026-04-26", respondedAt: "2026-04-27" },
  { id: "a13", eventId: "ce8", workerId: "w1", status: "completed", appliedAt: "2026-04-02", respondedAt: "2026-04-03" },
  { id: "a14", eventId: "e2", workerId: "w2", status: "pending", appliedAt: "2026-09-14" },
  { id: "a15", eventId: "ce10", workerId: "w2", status: "completed", appliedAt: "2026-06-29", respondedAt: "2026-06-30" },
  { id: "a16", eventId: "e4", workerId: "w3", status: "accepted", appliedAt: "2026-09-01", respondedAt: "2026-09-02" },
  { id: "a17", eventId: "e6", workerId: "w4", status: "pending", appliedAt: "2026-09-13" },
  { id: "a18", eventId: "ce9", workerId: "w4", status: "completed", appliedAt: "2026-08-09", respondedAt: "2026-08-10" },
  { id: "a19", eventId: "e8", workerId: "w5", status: "rejected", appliedAt: "2026-09-10", respondedAt: "2026-09-11" },
  { id: "a20", eventId: "e10", workerId: "w6", status: "accepted", appliedAt: "2026-08-31", respondedAt: "2026-09-01" },
  { id: "a21", eventId: "e1", workerId: "w7", status: "pending", appliedAt: "2026-09-16" },
  { id: "a22", eventId: "e2", workerId: "w8", status: "accepted", appliedAt: "2026-09-02", respondedAt: "2026-09-03" },
];

// ---------------------------------------------------------------------------
// Reviews (vendor -> worker, always tied to a completed event)
// ---------------------------------------------------------------------------
export const REVIEWS: Review[] = [
  { id: "r1", eventId: "ce1", eventTitle: "Lakeside Wedding Reception", fromId: "v1", fromName: "Kerala Feast Caterers", toId: "w1",
    scores: { overall: 5, workQuality: 5, punctuality: 5, teamwork: 5, professionalism: 5 },
    comment: "Vishnu was on time, worked fast during the rush and helped train two newer workers on the buffet line. Would book again without hesitation.",
    verified: true, createdAt: "2026-08-21" },
  { id: "r2", eventId: "ce2", eventTitle: "Arts College Annual Day", fromId: "v2", fromName: "Malabar Event Solutions", toId: "w1",
    scores: { overall: 4, workQuality: 4, punctuality: 5, teamwork: 4, professionalism: 4 },
    comment: "Solid work throughout a long outdoor shift. Stall handovers could have been a little smoother, but overall dependable.",
    verified: true, createdAt: "2026-08-06" },
  { id: "r3", eventId: "ce3", eventTitle: "Fintech Leadership Offsite", fromId: "v3", fromName: "Golden Leaf Catering Services", toId: "w1",
    scores: { overall: 5, workQuality: 5, punctuality: 5, teamwork: 5, professionalism: 5 },
    comment: "Great presentation and pacing on a formal plated service. Exactly the kind of professionalism our corporate clients expect.",
    verified: true, createdAt: "2026-07-23" },
  { id: "r4", eventId: "ce4", eventTitle: "Vishu Festival Sadya", fromId: "v5", fromName: "Pooram Catering Co", toId: "w1",
    scores: { overall: 4, workQuality: 4, punctuality: 4, teamwork: 5, professionalism: 4 },
    comment: "Kept the serving line moving during a very high-volume shift. Good energy the whole way through.",
    verified: true, createdAt: "2026-07-02" },
  { id: "r5", eventId: "ce5", eventTitle: "10th Birthday Celebration", fromId: "v4", fromName: "Spice Route Events", toId: "w1",
    scores: { overall: 5, workQuality: 5, punctuality: 5, teamwork: 5, professionalism: 5 },
    comment: "Warm with the family and guests, and left the space spotless afterwards. A pleasure to work with.",
    verified: true, createdAt: "2026-06-16" },
  { id: "r6", eventId: "ce6", eventTitle: "Garden Wedding Catering", fromId: "v1", fromName: "Kerala Feast Caterers", toId: "w1",
    scores: { overall: 5, workQuality: 5, punctuality: 4, teamwork: 5, professionalism: 5 },
    comment: "One of our most reliable regulars. Arrived early to help with setup before the shift officially started.",
    verified: true, createdAt: "2026-05-31" },
  { id: "r7", eventId: "ce7", eventTitle: "Ashtami Rohini Function", fromId: "v4", fromName: "Spice Route Events", toId: "w1",
    scores: { overall: 4, workQuality: 4, punctuality: 4, teamwork: 4, professionalism: 5 },
    comment: "Very respectful with elderly guests, which mattered a lot for this event. Good, steady work.",
    verified: true, createdAt: "2026-05-11" },
  { id: "r8", eventId: "ce8", eventTitle: "Design College Fest", fromId: "v3", fromName: "Golden Leaf Catering Services", toId: "w1",
    scores: { overall: 5, workQuality: 5, punctuality: 5, teamwork: 5, professionalism: 4 },
    comment: "Handled a very high-traffic counter without missing a beat. Would put him on any high-volume shift again.",
    verified: true, createdAt: "2026-04-19" },
  { id: "r9", eventId: "ce9", eventTitle: "Product Launch Gala", fromId: "v3", fromName: "Golden Leaf Catering Services", toId: "w4",
    scores: { overall: 5, workQuality: 5, punctuality: 5, teamwork: 4, professionalism: 5 },
    comment: "Farha's guest coordination made the evening run smoothly even as the venue got crowded. Excellent hire.",
    verified: true, createdAt: "2026-08-26" },
  { id: "r10", eventId: "ce10", eventTitle: "Riverside Wedding Catering", fromId: "v1", fromName: "Kerala Feast Caterers", toId: "w2",
    scores: { overall: 4, workQuality: 4, punctuality: 4, teamwork: 4, professionalism: 4 },
    comment: "Good first booking with us — attentive to guests and quick to pick up the floor plan.",
    verified: true, createdAt: "2026-07-16" },
];

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------
export const NOTIFICATIONS: AppNotification[] = [
  { id: "n1", userId: "w1", type: "application-accepted", title: "Application accepted",
    body: "Kerala Feast Caterers accepted your application for 9th Birthday Garden Party.", read: false, createdAt: "2026-09-12T10:20:00", link: "/worker/applications" },
  { id: "n2", userId: "w1", type: "new-event-nearby", title: "New event near you",
    body: "A new Wedding Catering event was posted in Thrissur, 2.4 km away.", read: false, createdAt: "2026-09-14T09:05:00", link: "/worker/events" },
  { id: "n3", userId: "w1", type: "event-reminder", title: "Event coming up",
    body: "Temple Anniversary Function Catering in Irinjalakuda starts in a few days.", read: true, createdAt: "2026-09-16T08:00:00", link: "/worker/upcoming" },
  { id: "n4", userId: "w1", type: "review-received", title: "New review received",
    body: "Kerala Feast Caterers rated your work 5 stars for Lakeside Wedding Reception.", read: true, createdAt: "2026-08-21T19:40:00", link: "/worker/profile" },
  { id: "n5", userId: "w1", type: "level-up", title: "Level up!",
    body: "You've reached Level 4 — Professional. Better-paying events are now unlocked.", read: true, createdAt: "2026-07-23T20:15:00", link: "/worker/profile" },
  { id: "n6", userId: "w1", type: "new-message", title: "New message",
    body: "Malabar Event Solutions sent you a message about Backwater Resort Wedding.", read: false, createdAt: "2026-09-16T14:12:00", link: "/worker/chat" },
  { id: "n7", userId: "v1", type: "new-applicant", title: "New applicant",
    body: "Vishnu P applied to Reception Wedding Catering.", read: false, createdAt: "2026-09-15T11:00:00", link: "/vendor/events/e1/manage" },
  { id: "n8", userId: "v1", type: "new-applicant", title: "New applicant",
    body: "Devika Suresh applied to Reception Wedding Catering.", read: true, createdAt: "2026-09-16T09:30:00", link: "/vendor/events/e1/manage" },
  { id: "n9", userId: "v1", type: "event-reminder", title: "Event coming up",
    body: "9th Birthday Garden Party is in a few days and still needs 3 more workers.", read: false, createdAt: "2026-09-17T08:00:00", link: "/vendor/events/e5/manage" },
  { id: "n10", userId: "v1", type: "new-message", title: "New message",
    body: "Vishnu P replied about Reception Wedding Catering.", read: true, createdAt: "2026-09-13T17:22:00", link: "/vendor/chat" },
];

// ---------------------------------------------------------------------------
// Conversations & messages
// ---------------------------------------------------------------------------
export const CONVERSATIONS: Conversation[] = [
  { id: "c1", participantIds: ["w1", "v1"], eventId: "e1", eventTitle: "Reception Wedding Catering",
    lastMessage: "Sounds good, see you at 4:30 for setup.", lastMessageAt: "2026-09-16T18:02:00", unreadFor: [] },
  { id: "c2", participantIds: ["w1", "v4"], eventId: "e7", eventTitle: "Temple Anniversary Function Catering",
    lastMessage: "Please wear the white uniform we discussed.", lastMessageAt: "2026-09-15T12:40:00", unreadFor: ["w1"] },
  { id: "c3", participantIds: ["w1", "v2"], eventId: "e9", eventTitle: "Backwater Resort Wedding",
    lastMessage: "Can you confirm if you're free for both evenings?", lastMessageAt: "2026-09-16T14:12:00", unreadFor: ["w1"] },
  { id: "c4", participantIds: ["w2", "v1"], eventId: "ce10", eventTitle: "Riverside Wedding Catering",
    lastMessage: "Thanks again for stepping in last minute!", lastMessageAt: "2026-07-16T09:10:00", unreadFor: [] },
  { id: "c5", participantIds: ["w4", "v3"], eventId: "e6", eventTitle: "HR Tech Conference — Full Day",
    lastMessage: "We'll confirm the final crew list by Friday.", lastMessageAt: "2026-09-13T16:55:00", unreadFor: [] },
];

export const MESSAGES: ChatMessage[] = [
  { id: "m1", conversationId: "c1", senderId: "v1", text: "Hi Vishnu, thanks for applying to the wedding reception on the 28th.", sentAt: "2026-09-15T16:10:00" },
  { id: "m2", conversationId: "c1", senderId: "v1", text: "We'd like to confirm you for the buffet line — can you make it for a 4:30 PM setup start?", sentAt: "2026-09-15T16:11:00" },
  { id: "m3", conversationId: "c1", senderId: "w1", text: "Yes, that works well for me. I'll be there at 4:30.", sentAt: "2026-09-16T09:20:00" },
  { id: "m4", conversationId: "c1", senderId: "v1", text: "Sounds good, see you at 4:30 for setup.", sentAt: "2026-09-16T18:02:00" },

  { id: "m5", conversationId: "c2", senderId: "v4", text: "Hi Vishnu, you're confirmed for the temple function on the 24th.", sentAt: "2026-09-14T10:00:00" },
  { id: "m6", conversationId: "c2", senderId: "v4", text: "Please wear the white uniform we discussed.", sentAt: "2026-09-15T12:40:00" },

  { id: "m7", conversationId: "c3", senderId: "v2", text: "Hi Vishnu, we loved your profile for the resort wedding.", sentAt: "2026-09-16T14:10:00" },
  { id: "m8", conversationId: "c3", senderId: "v2", text: "Can you confirm if you're free for both evenings?", sentAt: "2026-09-16T14:12:00" },

  { id: "m9", conversationId: "c4", senderId: "v1", text: "Thanks again for stepping in last minute!", sentAt: "2026-07-16T09:10:00" },

  { id: "m10", conversationId: "c5", senderId: "v3", text: "We'll confirm the final crew list by Friday.", sentAt: "2026-09-13T16:55:00" },
];
