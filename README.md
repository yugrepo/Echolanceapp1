# Echolance Mobile App (React Native / Expo)

Echolance is an all-in-one Institute Operations and Super Admin Platform prototype built with React Native and Expo.

## Features Overview

### 1. Onboarding & Authentication
- 3-screen swipeable introduction cards (first open only)
- Role toggle: **Institute** vs **Admin**
- Email/Password fields with 1-tap demo credentials buttons
- "Forgot password" informative dialog
- Session logout accessible from both dashboards

### 2. Institute Dashboard
- **Overview / Home**: Summary KPIs (total students, today's attendance %, fees due, upcoming tests), quick action buttons, today's schedule, latest notice feed.
- **Students & Batches**: Student roster with batch filter & search, add/edit student modal, batch creation, detailed student view (attendance %, fee status, report card).
- **Fees**: Monthly collection vs pending breakdown progress bar, student status badges (Paid/Due/Overdue), record payment modal with payment method selection.
- **Daily Attendance**: Date strip navigation & batch picker, present/absent/late toggles per student, instant batch calculation.
- **Results & Exams**: Scheduled tests, pass rates, score entry sheet with stepper controls and grade calculation.
- **Timetable**: Weekly schedule per batch (Mon–Sat) with classroom and instructor metadata, add class slot modal.
- **Announcements**: Notice broadcast feed with urgent alert toggles, post announcement modal.
- **AI Chatbot Preview**: Interactive test chat sandbox with canned keyword matcher + FAQ knowledge base editor.
- **Profile & Settings**: Institute directory, principal contact, campus info, mock notification preferences, logout.

### 3. Super Admin Dashboard
- **Overview**: Platform KPIs (total clients, active vs setup vs churned, monthly MRR, open tickets), pipeline breakdown.
- **Clients**: Multi-tenant institute directory with plan tiers (Starter, Pro, Enterprise), add client modal, client detail view.
- **Usage Analytics**: Per-client comparison of AI queries, active students, and storage provisioned.
- **Onboarding Pipeline**: Kanban-style stage management (Lead → Setup → Live → Churned) with stage transition controls.
- **Support Resolution Desk**: Ticket queue with priority tags, status filter, detail view with conversation history, admin reply input, and resolve/reopen toggle.
- **Billing & Revenue**: MRR breakdown (collected vs overdue), client subscription list.
- **Admin Governance & Team**: Admin profile, system build specs, team member roster (view, add, remove).

## Running the App

```bash
# Start development server
npx expo start

# Run in Web browser
npx expo start --web

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios
```
