# Hospitel frontend (concept demo)

A login-first, YouTube-style (left sidebar) healthcare app prototype for the Hospitel concept.
Everything is **simulated, fictional data** that lives in the browser (localStorage). There is no backend,
no API key and nothing paid - it runs entirely on free tooling.

## Run it

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

Demo login: enter any phone number, press **Send OTP**, then any 6-digit code (e.g. `123456`) - or press
**Continue as Demo Patient**.

## What is inside

| Route | Screen |
| --- | --- |
| `/login` | Demo login (OTP flow, English / Hindi toggle) |
| `/` | Dashboard: next appointment, today's doses, consent requests, delivery, adherence |
| `/records` | Medical records timeline, filters, detail drawer, add record |
| `/consent` | Consent requests, approve / deny, scope + duration, revoke, audit log |
| `/appointments` | Find doctors, book slots, reschedule / cancel |
| `/medications` | Dose schedule, taken / missed / snooze, adherence chart, caregiver view |
| `/generics` | Brand vs generic comparison with savings and safety note |
| `/orders` | Cart, simulated checkout, delivery tracking |
| `/family` | Family members and caregivers |
| `/notifications`, `/settings`, `/help` | Alerts, preferences (dark mode, reset demo data), FAQ |

Stack: Vite, React 19, React Router 7, Tailwind CSS 3, shadcn/ui-style components (Radix), lucide-react.
Global state is in `src/context/AppContext.jsx`; fictional seed data is in `src/lib/seed.js`.

## Provenance

This source was reconstructed from the compiled preview build of an Emergent-generated prototype (the
original project files were not available), then rebuilt as a standard Vite project. Behaviour and look
match the preview; original developer comments and some exact formatting could not be recovered.
