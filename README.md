# CaterConnect

A staffing platform for temporary event and catering work in Kerala. Workers find
nearby events, apply, work them, and collect vendor reviews that build into a
verified level. Vendors post events, assess applicants on real platform history,
staff their crews, and rate the workers they booked.

The product loop the whole app is built around:

> Find event → Apply → Get accepted → Work → Event completed → Receive review →
> Gain experience → Increase level → Build reputation → Access better opportunities

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

Node 18 or newer.

## Data modes

What the app starts with is controlled by `VITE_DATA_SOURCE` in `.env.local`
(see `src/config/appConfig.ts`):

| Mode | Store starts as | Demo logins | Demo banner |
|---|---|---|---|
| `mock` | development seed from `src/data/dev/mockSeed.ts` | shown | shown |
| `empty` | no records at all | hidden | hidden |
| `firebase` | empty until services point at Firestore | hidden | hidden |

**Unset defaults: development → `mock`, production builds → `empty`.** Sample
workers, vendors and events therefore cannot reach a real deployment.

The public site never presents seeded records as real accounts. The landing
page's profile and listing previews come from `src/data/exampleContent.ts` and
carry a visible "Example" label; the "Events hiring now" section reads real
published events and says *"No events available right now"* when there are none.

### Trying the demo (mock mode only)

The login page offers two one-click development accounts — a worker with
history, and a vendor with active events and pending applicants. The admin view
is at `/admin`.

A newly registered account always starts empty regardless of mode: Level 1,
0 completed events, no rating, no reviews, and empty states throughout. Seeded
records never attach themselves to new users.

Local data persists in localStorage. To reset, clear site data or call
`resetDemoData()` from `src/services/db.ts`.

## Structure

```
src/
  components/
    ui/          Button, Modal, Tabs, Select, Chip, Rating, LevelBadge,
                 ProgressBar, Badge, Avatar, StatTile, Reveal,
                 LoadingState, EmptyState, ErrorState, ApplicationStatus
    cards/       EventCard, WorkerCard, VendorCard, DashboardCard, ReviewCard
    layout/      Logo, PublicNavbar, Footer, Sidebar, MobileTabBar, AppHeader
  layouts/       PublicLayout, AuthLayout, DashboardLayout
  pages/
    public/      Landing, marketing pages, login, signup, password, verify
    worker/      Onboarding, dashboard, applications, upcoming, work history
    vendor/      Onboarding, dashboard, events, create event, manage event,
                 worker search, business profile, review workers
    shared/      Find events, event details, worker profile, chat, notifications
    admin/       Admin dashboard
  config/        appConfig — the data-source switch
  hooks/         useAsync, useCountUp, useRevealOnScroll, useDocumentTitle
  services/      auth, users, events, applications, reviews, messages,
                 notifications, db (see services/README.md)
  types/         Domain types shared by mock and future Firebase services
  utils/         Currency/date formatting, level system, classnames
  data/          exampleContent (public, labelled examples), locations,
                 dev/mockSeed (development seed — never production data)
```

Routes are code-split, so the first paint only ships the landing page.

## Design

Three colours, no gradients, no decorative motion.

| Token | Value | Use |
|---|---|---|
| Canvas | `#FAFAF7` | page background |
| Ink | `#1A1F1C` | body text |
| Forest | `#0E5A4A` | primary accent, actions, levels |
| Marigold | `#C08A2E` | ratings and status only |

Manrope for display, Inter for body. Animation is limited to interaction
feedback — hover lifts, modal and toast entrances, one fade-up per section on
first scroll, progress and count-up on dashboards. `prefers-reduced-motion` is
respected globally.

Mobile gets its own layouts rather than a shrunk desktop: a bottom tab bar in
place of the sidebar, a filter sheet instead of the filter rail, and a
list/thread split in chat. Verified at 390px with no horizontal overflow on any
route.

## Level system

Levels are derived by `src/utils/reputation.ts`, which weighs several signals
rather than event count alone: completed events, average rating, attendance
rate and late-cancellation rate. Rating and attendance gates only start applying
once there are enough completed events for those averages to mean anything.

| Level | Title | Events | Rating | Attendance | Cancellations |
|---|---|---|---|---|---|
| 1 | Beginner | 0 | — | — | — |
| 2 | Regular | 5 | 3.5 | 80% | under 25% |
| 3 | Experienced | 12 | 4.0 | 88% | under 15% |
| 4 | Professional | 24 | 4.4 | 93% | under 10% |
| 5 | Expert | 41 | 4.6 | 96% | under 5% |

Retuning progression means editing `LEVEL_RULES` in that one file — no component
reads the thresholds directly. Level is never assigned by hand: it is recomputed
from the engine whenever a vendor submits a review. Progress bars report the
*weakest* unmet requirement, so they can't imply a worker is nearly there when
their attendance is what's holding them back.

Vendors can set a minimum level per event, which gates who can apply.

## Reviews

A vendor reviews each worker when they close an event, scoring overall quality,
work quality, punctuality, teamwork and professional behaviour, with an optional
written note. Reviews are tied to a completed booking, marked **Verified event**,
and workers cannot edit or remove them. Anyone can report a review for
moderation; reported reviews surface in the admin dashboard.

## Connecting Firebase

The services layer is the only thing that needs to change — see
[`src/services/README.md`](src/services/README.md) for the collection layout,
security rules worth enforcing, and a before/after example.

```bash
npm install firebase
cp .env.example .env.local          # fill in your Firebase keys
mv src/services/firebase.config.example.ts src/services/firebase.config.ts
```

Then rewrite each service function body against Firestore. Signatures stay the
same, so no page or component changes.

## Mock data

8 workers, 5 vendors, 20 events (10 open, 10 completed), 22 applications,
10 reviews, 10 notifications and 5 conversations — set in Thrissur, Kochi,
Ernakulam, Irinjalakuda, Kunnamkulam and Chalakudy, with rupee formatting
throughout. All names and businesses are invented.
