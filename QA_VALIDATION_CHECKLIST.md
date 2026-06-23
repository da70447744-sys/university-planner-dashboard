# QA Validation Checklist

Developer-only verification document for the **University Planner Dashboard**.  
Complete every item manually before deploying to Vercel.

**Tester:** _______________  
**Date:** _______________  
**Build / commit:** _______________  
**Browser(s) tested:** _______________

---

## How to Use

1. Run `npm run dev` locally (or test the production build via `npm run build && npm run preview`).
2. Open DevTools → Application → Local Storage and verify keys after each section.
3. Mark each item: ✅ Pass | ❌ Fail | ⏭️ N/A
4. Log failures in the **Issues Found** section at the bottom.

### Local Storage Keys

| Key | Expected type |
|-----|---------------|
| `subjects` | `Subject[]` |
| `assignments` | `Assignment[]` |
| `exams` | `Exam[]` |
| `notes` | `Note[]` |
| `theme` | `"light"` \| `"dark"` |

---

## 1. Subjects — CRUD

| # | Test | Pass |
|---|------|------|
| 1.1 | Add subject with valid name, instructor, and color → appears in list | ☐ |
| 1.2 | Toast shown on add | ☐ |
| 1.3 | Edit subject → changes reflected in list and linked assignments/exams | ☐ |
| 1.4 | Toast shown on edit | ☐ |
| 1.5 | Delete subject → confirmation modal appears | ☐ |
| 1.6 | Confirm delete → subject removed; linked assignments and exams also removed | ☐ |
| 1.7 | Toast shown on delete | ☐ |
| 1.8 | Submit with empty name → validation error shown | ☐ |
| 1.9 | Submit duplicate name (case-insensitive) → validation error shown | ☐ |
| 1.10 | Search filters subjects by name and instructor | ☐ |
| 1.11 | Empty state shown when no subjects; CTA button works | ☐ |

---

## 2. Assignments — CRUD

| # | Test | Pass |
|---|------|------|
| 2.1 | Add assignment with title, subject, due date → appears in list | ☐ |
| 2.2 | Toast shown on add | ☐ |
| 2.3 | Edit assignment → changes saved | ☐ |
| 2.4 | Delete assignment → confirmation + toast | ☐ |
| 2.5 | Change status (Pending → In Progress → Completed) → toast + visual update | ☐ |
| 2.6 | Completed assignments have distinct styling (muted / strikethrough) | ☐ |
| 2.7 | Overdue assignments (past due, not completed) are visually highlighted | ☐ |
| 2.8 | Validation: empty title, missing subject, missing due date | ☐ |
| 2.9 | Filter: All / Pending / In Progress / Completed — each shows correct subset | ☐ |
| 2.10 | Sort: Nearest Deadline — earliest due date first | ☐ |
| 2.11 | Sort: Latest Deadline — latest due date first | ☐ |
| 2.12 | Sort: Priority — High → Medium → Low | ☐ |
| 2.13 | Search filters by title and description | ☐ |
| 2.14 | Drag and drop reorder (unfiltered, no search) → order persists after refresh | ☐ |
| 2.15 | Empty state shown when no assignments; CTA works | ☐ |

---

## 3. Exams — CRUD

| # | Test | Pass |
|---|------|------|
| 3.1 | Add exam with title, subject, date, location | ☐ |
| 3.2 | Toast shown on add | ☐ |
| 3.3 | Edit exam → changes saved | ☐ |
| 3.4 | Delete exam → confirmation + toast | ☐ |
| 3.5 | Exams sorted by nearest date first | ☐ |
| 3.6 | Countdown displays Days, Hours, Minutes | ☐ |
| 3.7 | Countdown updates automatically (wait ≥1 minute) | ☐ |
| 3.8 | Past exams show countdown at zero | ☐ |
| 3.9 | Validation: empty title, missing subject, missing date | ☐ |
| 3.10 | Empty state shown when no exams; CTA works | ☐ |

---

## 4. Notes — CRUD

| # | Test | Pass |
|---|------|------|
| 4.1 | Add note with title and content | ☐ |
| 4.2 | Toast shown on add | ☐ |
| 4.3 | Edit note → `updatedAt` changes | ☐ |
| 4.4 | Delete note → confirmation + toast | ☐ |
| 4.5 | Search filters by title and content | ☐ |
| 4.6 | Validation: empty title or content | ☐ |
| 4.7 | Responsive card grid (1 / 2 / 3 columns at breakpoints) | ☐ |
| 4.8 | Empty state shown when no notes; CTA works | ☐ |

---

## 5. Local Storage Persistence

| # | Test | Pass |
|---|------|------|
| 5.1 | Add data across all modules → refresh page → all data restored | ☐ |
| 5.2 | `subjects` key updated after subject CRUD | ☐ |
| 5.3 | `assignments` key updated after assignment CRUD / reorder / status change | ☐ |
| 5.4 | `exams` key updated after exam CRUD | ☐ |
| 5.5 | `notes` key updated after note CRUD | ☐ |
| 5.6 | `theme` key updated after theme toggle | ☐ |
| 5.7 | Theme preference restored after refresh | ☐ |
| 5.8 | Assignment `order` field persists after drag-and-drop + refresh | ☐ |
| 5.9 | Cascade delete: removing subject removes linked assignments/exams from storage | ☐ |

---

## 6. Dashboard — Calculations

Verify each stat card matches manual count from raw data.

| # | Metric | Formula | Pass |
|---|--------|---------|------|
| 6.1 | Total Subjects | `subjects.length` | ☐ |
| 6.2 | Total Assignments | `assignments.length` | ☐ |
| 6.3 | Completed Assignments | `status === "Completed"` count | ☐ |
| 6.4 | Pending Assignments | `status !== "Completed"` count | ☐ |
| 6.5 | Due Soon | Assignments due within next 3 days, not completed | ☐ |
| 6.6 | Upcoming Exams | `examDate > today` count | ☐ |
| 6.7 | Nearest Deadline | Closest pending assignment `dueDate` | ☐ |
| 6.8 | Overall Completion % | `completed / total × 100` (0% when no assignments) | ☐ |

### Subject Progress Bars

| # | Test | Pass |
|---|------|------|
| 6.9 | Per-subject progress = `completed / total × 100` for that subject's assignments | ☐ |
| 6.10 | Progress bar and percentage update instantly when assignment status changes | ☐ |
| 6.11 | Subject with zero assignments shows 0% | ☐ |

### Dashboard Quick Actions

| # | Test | Pass |
|---|------|------|
| 6.12 | "Add Subject" button opens Subject form modal | ☐ |
| 6.13 | "Add Assignment" button opens Assignment form modal | ☐ |
| 6.14 | "Add Exam" button opens Exam form modal | ☐ |
| 6.15 | "Add Note" button opens Note form modal | ☐ |
| 6.16 | Submitting from quick-action modal saves data and updates dashboard stats | ☐ |
| 6.17 | Modal closes after successful submit | ☐ |

### Dashboard Recent Activity

| # | Test | Pass |
|---|------|------|
| 6.18 | Recently added assignments appear, sorted newest `createdAt` first | ☐ |
| 6.19 | Recently added exams appear, sorted newest `createdAt` first | ☐ |
| 6.20 | Recently added notes appear, sorted newest `createdAt` first | ☐ |
| 6.21 | Adding a new item moves it to top of its activity group | ☐ |
| 6.22 | Empty activity sections show meaningful message (no blank area) | ☐ |

---

## 7. Charts (Recharts)

| # | Test | Pass |
|---|------|------|
| 7.1 | Assignment Status Distribution — Completed / Pending / In Progress counts match data | ☐ |
| 7.2 | Chart updates when assignment status changes | ☐ |
| 7.3 | Assignments Per Subject — bar heights match per-subject counts | ☐ |
| 7.4 | Chart updates when assignments added or deleted | ☐ |
| 7.5 | Upcoming Exams Timeline — only future exams shown, ordered by date | ☐ |
| 7.6 | Charts show empty-state message when no data (not blank/broken) | ☐ |

---

## 8. Calendar (FullCalendar)

| # | Test | Pass |
|---|------|------|
| 8.1 | Assignment deadlines appear on calendar (color = subject color) | ☐ |
| 8.2 | Exam dates appear on calendar | ☐ |
| 8.3 | Month view works | ☐ |
| 8.4 | Week view works | ☐ |
| 8.5 | Day view works | ☐ |
| 8.6 | Clicking an event opens detail modal with correct info | ☐ |
| 8.7 | Modal shows assignment details (title, subject, due date, status, priority) | ☐ |
| 8.8 | Modal shows exam details (title, subject, date, location) | ☐ |
| 8.9 | New assignments/exams appear on calendar without refresh | ☐ |

---

## 9. Dark Mode

| # | Test | Pass |
|---|------|------|
| 9.1 | Theme toggle switches light ↔ dark | ☐ |
| 9.2 | Toast shown on theme change | ☐ |
| 9.3 | All pages render correctly in dark mode | ☐ |
| 9.4 | Modals, forms, and dropdowns styled in dark mode | ☐ |
| 9.5 | Charts readable in dark mode | ☐ |
| 9.6 | FullCalendar readable in dark mode | ☐ |
| 9.7 | Preference persists after page refresh | ☐ |

---

## 10. Toast Notifications

| # | Action | Toast shown | Pass |
|---|--------|-------------|------|
| 10.1 | Add (any entity) | ✅ | ☐ |
| 10.2 | Edit (any entity) | ✅ | ☐ |
| 10.3 | Delete (any entity) | ✅ | ☐ |
| 10.4 | Assignment status change | ✅ | ☐ |
| 10.5 | Theme change | ✅ | ☐ |

---

## 11. Accessibility

| # | Test | Pass |
|---|------|------|
| 11.1 | Tab navigation reaches all interactive elements | ☐ |
| 11.2 | Modals trap focus; Escape closes modal | ☐ |
| 11.3 | Focus returns to trigger element after modal close | ☐ |
| 11.4 | Icon-only buttons have `aria-label` | ☐ |
| 11.5 | Form fields associated with labels / `aria-describedby` for errors | ☐ |
| 11.6 | Semantic landmarks: `nav`, `main`, `header` present | ☐ |

---

## 12. Responsive Design

Test at: **375px** (mobile) | **768px** (tablet) | **1024px** (laptop) | **1440px** (desktop)

| # | Test | Pass |
|---|------|------|
| 12.1 | No horizontal scrolling on any page at any breakpoint | ☐ |
| 12.2 | Sidebar collapses to mobile nav on small screens | ☐ |
| 12.3 | Dashboard stat cards reflow (1 → 2 → 3/4 columns) | ☐ |
| 12.4 | Assignment list usable on mobile | ☐ |
| 12.5 | Note card grid adapts (1 → 2 → 3 columns) | ☐ |
| 12.6 | Calendar usable on tablet and desktop | ☐ |
| 12.7 | Modals fit within viewport on mobile | ☐ |
| 12.8 | Quick Actions buttons accessible and tappable on mobile | ☐ |

---

## 13. Loading States

| # | Test | Pass |
|---|------|------|
| 13.1 | Skeleton placeholders shown on initial load | ☐ |
| 13.2 | Content fades in / replaces skeletons when data ready | ☐ |
| 13.3 | No layout shift when skeletons replaced | ☐ |

---

## 14. Production Build & Deploy

| # | Test | Pass |
|---|------|------|
| 14.1 | `npm run build` completes with zero errors | ☐ |
| 14.2 | `npm run preview` — all routes work (SPA routing) | ☐ |
| 14.3 | Direct URL navigation works (e.g. `/assignments`) | ☐ |
| 14.4 | `vercel.json` SPA rewrite configured | ☐ |

---

## Issues Found

| # | Section | Description | Severity | Status |
|---|---------|-------------|----------|--------|
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |

---

## Sign-off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Developer | | | ☐ |
| Reviewer | | | ☐ |

**Deployment approved:** ☐ Yes &nbsp; ☐ No — blockers listed above
