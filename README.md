# NiagaKit MY — Phase 1 UI

Responsive Next.js + TypeScript + PWA-ready UI scaffold for the NiagaKit MY business management SaaS.

## Included in Phase 1
- Responsive desktop, tablet and mobile shell
- Dashboard overview: sales, estimated profit, expenses, inventory
- Sidebar navigation and mobile bottom navigation
- English / Bahasa Melayu / 中文 language switch
- PWA manifest, icons and service worker registration
- Email registration / sign-in screen UI
- 14-day trial onboarding and plan messaging UI
- Interactive sample navigation, date range and quick actions
- Sample data only; no real customer or financial records

## Not included yet
This is a Phase 1 front-end prototype. Authentication, email verification, database, tenant isolation, real sales/inventory calculations, payment processing, subscription enforcement, and production-grade offline sync are not implemented. Do not accept real customer data or payments with this version.

## Run locally
1. Install Node.js 20.11+.
2. Extract this folder.
3. In this folder run:
   ```bash
   npm install
   npm run dev
   ```
4. Open http://localhost:3000

## Build check
```bash
npm run build
```

## Project structure
```text
niagakit-my-phase1/
├── public/
│   ├── icons/
│   │   ├── icon-192.svg
│   │   └── icon-512.svg
│   ├── manifest.webmanifest
│   └── sw.js
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AppShell.tsx
│   │   ├── Dashboard.tsx
│   │   ├── LoginScreen.tsx
│   │   └── MetricCard.tsx
│   └── lib/
│       └── translations.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Next implementation sequence
1. Phase 1 review: confirm visual language, navigation and mobile usability.
2. Phase 2: implement typed business entities and validated business workflows.
3. Phase 3: Supabase Auth + PostgreSQL + Row Level Security (RLS) with business-level tenant isolation.
4. Phase 4: reporting, CSV export, subscription provider and webhook-based trial lifecycle.
5. Phase 5: automated tests, security review, backup/restore and pilot merchants.
