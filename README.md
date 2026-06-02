# Passpoint Compliance Console

A production-quality KYC / AML / risk operations dashboard for internal compliance analysts. Built as a frontend portfolio project demonstrating advanced internal tooling architecture, complex data-heavy interfaces, and compliance-aware UX patterns.

---

## What It Does

The Passpoint Compliance Console gives compliance analysts, senior reviewers, and team leads a single workspace to:

- **Triage alerts** — review KYC/AML/sanctions alerts with severity scoring, source attribution, and assignment
- **Manage cases** — move reviews through a full case lifecycle (New → In Review → Escalated → Approved/Rejected)
- **Inspect merchants** — view full business identity, ownership structure, and verification status
- **Review documents** — queue-based document review with field comparison and mismatch detection
- **Screen for risk** — simulate watchlist, PEP, and adverse media matches with confidence scoring
- **Monitor team workload** — view analyst capacity, redistribute overloaded queues, track turnaround
- **Audit decisions** — every action produces a timestamped, attributable audit trail

---

## Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| Server state | TanStack Query |
| Client state | Zustand |
| Icons | Lucide React |

---

## Module Breakdown

```
src/
├── features/
│   ├── auth/           # Login page, session handling
│   ├── dashboard/      # Operational overview, metrics, chart, workload
│   ├── alerts/         # Alert queue with filters, tabs, bulk actions
│   ├── cases/          # Case list + full case detail workspace
│   ├── merchants/      # Merchant directory + merchant profile detail
│   ├── documents/      # Document review queue + field mismatch panel
│   ├── risk/           # Watchlist/PEP screening, risk score breakdown
│   ├── team/           # Analyst workload, capacity, redistribution
│   └── settings/       # Profile, notifications, permissions, audit export
├── components/
│   ├── AppShell.tsx    # Sidebar nav + topbar layout
│   ├── ConfirmModal.tsx # Confirmation dialog with rationale capture
│   └── ui.tsx          # SeverityBadge, StatusBadge, RiskScoreBar, Button...
├── data/
│   └── mockData.ts     # Realistic domain data
├── stores/
│   ├── authStore.ts    # Auth state (Zustand)
│   └── uiStore.ts      # UI/modal state (Zustand)
├── types/index.ts      # All domain types
└── routes/
    └── ProtectedRoute.tsx
```

---

## Routes

| Route | Page |
|---|---|
| `/login` | LoginPage |
| `/app` | Dashboard |
| `/app/alerts` | Alert Queue |
| `/app/cases` | Cases List |
| `/app/cases/:caseId` | Case Detail |
| `/app/merchants` | Merchants |
| `/app/merchants/:merchantId` | Merchant Detail |
| `/app/documents` | Document Review |
| `/app/risk-screening` | Risk Screening |
| `/app/team` | Team Workload |
| `/app/settings` | Settings |

All `/app/*` routes require authentication.

---

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`. Use the demo credentials shown on the login screen (any password).

```bash
npm run build    # production build
npm run preview  # preview production build
```

---

## Security-Conscious UI Decisions

- Protected routes redirect unauthenticated users
- Role-aware permission boundaries shown throughout UI
- Confirmation dialogs + required rationale on all critical actions
- Audit trail on every case with actor + timestamp
- No secrets, keys, or credentials in frontend code
- Session, 2FA, and last-login indicators in Settings
