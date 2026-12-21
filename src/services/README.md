# Services layer

Every page talks to the app through these modules and never touches storage
directly. That's deliberate: it's the seam where mock data gets replaced by
Firebase without any page component changing.

## How the swap works

Right now every service reads and writes through `db.ts`, which is a thin
localStorage wrapper. What it starts with depends on `VITE_DATA_SOURCE`
(see `src/config/appConfig.ts`):

| Mode | Store starts as | Used for |
|---|---|---|
| `mock` | seeded from `../data/dev/mockSeed.ts` | local development and UI testing |
| `empty` | no records at all | what a real deployment looks like on day one |
| `firebase` | no records until the services are pointed at Firestore | production |

Development defaults to `mock`; **production builds default to `empty`**, so
sample workers, vendors and events can never be served to real users.

To move to Firebase, you rewrite the **body** of each service function and
leave its **signature** alone. Nothing in `pages/` or `components/` changes.

```ts
// today — eventService.ts
export async function getEvent(id: string): Promise<CateringEvent | undefined> {
  await delay(200);
  return getCollection("events").find((e) => e.id === id);
}

// after — same signature, Firestore underneath
export async function getEvent(id: string): Promise<CateringEvent | undefined> {
  const snap = await getDoc(doc(db, "events", id));
  return snap.exists() ? ({ id: snap.id, ...snap.data() } as CateringEvent) : undefined;
}
```

## Suggested Firestore collections

| Service | Collection | Notes |
|---|---|---|
| `authService` | Firebase Auth + `users/{uid}` | store `role` on the user doc; it drives routing |
| `userService` | `workers/{id}`, `vendors/{id}` | split by role so queries stay cheap |
| `eventService` | `events/{id}` | index on `location`, `status`, `date`, `paymentPerWorker` |
| `applicationService` | `applications/{id}` | index on `workerId` and `eventId` |
| `reviewService` | `reviews/{id}` | index on `toId`; write rules must block worker edits |
| `messageService` | `conversations/{id}` + `messages` subcollection | good fit for `onSnapshot` live updates |
| `notificationService` | `notifications/{id}` | index on `userId` + `read` |
| Storage | `avatars/`, `logos/`, `attachments/` | the photo-upload buttons are already wired to call points |

## Things worth enforcing in security rules

- A worker must not be able to create, edit or delete a `review` where they are `toId`.
- `workersSelected` on an event should only move via an accepted application — a
  transaction or Cloud Function, not a client write.
- `verificationStatus` on a vendor should be admin-writable only.

## Where AI features would plug in

The brief asked for architecture that's ready for real AI rather than fake AI,
so nothing here pretends to be intelligent. Natural insertion points:

- **Smart worker matching** — a ranked `EventSort` value alongside `best-match`,
  backed by a Cloud Function that scores applicants.
- **Staffing recommendations** — a service call from `ManageEventPage` returning
  suggested workers for an under-filled crew.
- **Demand prediction** — a vendor-dashboard read model, computed offline.
- **Fraud / review detection** — a moderation flag written by a function that
  reads new `reviews`; the admin Reports tab already renders flagged items.
