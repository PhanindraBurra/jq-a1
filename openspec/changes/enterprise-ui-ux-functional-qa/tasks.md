## 1. Design System & Semantic Color Tokens

- [x] 1.1 Enforce semantic Charcoal (`#1A1A1A`), Graphite (`#2A2A2A`), Gold (`#F5B400`), and Emerald/Crimson tokens in Tailwind configuration and verify color consistency across UI components.
- [x] 1.2 Update base UI components (`Button`, `Badge`, `Card`, `Input`, `Select`, `Table`, `Modal`, `KpiCard`) with 120–250ms transitions and verify visual compliance.

## 2. Universal Interactive Controls & Micro-Feedback

- [x] 2.1 Implement explicit hover, focus-visible, active/pressed, and disabled states across all buttons and inputs and verify keyboard accessibility.
- [x] 2.2 Implement asynchronous loading spinner and pointer-events lock on form submissions to prevent duplicate clicks and verify double-submission prevention.
- [x] 2.3 Implement accessible Toast notification manager for success, warning, and error confirmations and verify auto-dismissal behavior.

## 3. Premium Inventory Dashboard & Visual Hierarchy

- [x] 3.1 Upgrade Inventory Overview with 5 live KPI cards (Total Stock Value, Low Stock Items, Pending GRNs, Open POs, Critical Spares) calculated from backend data.
- [x] 3.2 Implement stock distribution progress gauges, bulk diesel level indicators, and quick action buttons linked to real workflows and verify end-to-end launching.
- [x] 3.3 Verify two-column master-detail navigation with 6 collapsible groups, instant search, and dynamic badge counters across all 22 subviews.

## 4. Application-Wide Screen Consistency & Navigation

- [x] 4.1 Audit and align page headers, breadcrumbs, and layout across all 11 modules (Dashboard, Vehicles, Masters, Purchases, Production, Sales, Inventory, Accounts, Outstanding, GST/Reports, Admin).
- [x] 4.2 Ensure zero blank screens and wrap all module views in dedicated ErrorBoundary containers and verify graceful fallback.
- [x] 4.3 Support keyboard shortcuts (`Alt + 1..6`, `ArrowUp`, `ArrowDown`, `Enter`) for module navigation and verify route state persistence.

## 5. Unified Refresh Mechanics & State Preservation

- [x] 5.1 Implement consistent Refresh button behavior across all modules with loading spinners and duplicate-click guards and verify data refresh.
- [x] 5.2 Preserve active query filters, category selection, and pagination during refresh cycles and verify state retention.

## 6. LAN Server Connectivity & Diagnostic Error Recovery

- [x] 6.1 Audit and harden NestJS CORS configuration in `apps/api/src/main.ts` for Electron desktop and LAN workstations and verify connectivity.
- [x] 6.2 Implement heartbeat health probe and graceful offline cached fallback in `apiClient` and verify offline data presentation.
- [x] 6.3 Replace raw "Failed to fetch" alerts with structured diagnostic recovery banners with manual "Retry Connection" and verify recovery.

## 7. Automated Testing, Visual Quality & Windows Packaging

- [x] 7.1 Run full API unit and integration test suite and verify 100% test pass rate across all modules.
- [x] 7.2 Run desktop route and electron security test suites and verify zero regressions.
- [x] 7.3 Build monorepo production bundle (`npm run build`) with zero TypeScript and Vite compilation errors.
- [x] 7.4 Package and verify Windows NSIS production installer (`QuarryBooks Official Accounting Setup 1.0.0.exe`).
