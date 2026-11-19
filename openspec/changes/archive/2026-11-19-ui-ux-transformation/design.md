# Technical Design: QuarryBooks Application A — UI/UX Transformation & Workflow Architecture

## Context

See `proposal.md` for motivation. The existing frontend implementation is currently concentrated in a single 4,847-line `apps/desktop/src/renderer/src/App.tsx` file. State, mock collections, inline styling, and subtab conditions are intertwined, leading to:
1. `ReferenceError: salesInvoices is not defined` crashing "GST & Reports".
2. Default fallback placeholder on "Administration".
3. Lack of reusable design tokens and accessibility primitives.
4. Partial API bindings coexisting with static mock fallback data.

The NestJS backend API is fully implemented and tested (22 suites, 107 tests passing) on `http://127.0.0.1:4001/api`. The goal is to modularize the React desktop client, establish an authoritative design system, and wire all 18 functional modules directly to the backend.

## Goals / Non-Goals

**Goals:**
- Decompose `App.tsx` into clean, maintainable feature modules (`src/renderer/src/modules/`, `components/`, `layouts/`, `context/`, `services/`).
- Fix the blank white screen defect on "GST & Reports" and provide live GSTR-1, GSTR-3B, P&L, Balance Sheet, and Stock Valuation data.
- Implement the full Administration module (Users, Roles, Period Locks, Audit Trails, Backup/Restore).
- Implement a semantic design system conforming to the approved PRD and UI/UX Design specifications.
- Provide real-time LAN backend connection monitoring with clear offline recovery feedback.
- Deliver full keyboard accessibility, tabular numerals for financial precision, and responsive layout for 1366x768 to 1920x1080 Windows displays.

**Non-Goals:**
- Rewriting backend NestJS services, TypeORM entities, or PostgreSQL schema (these are tested, stable, and verified).
- Altering existing OWASP ASVS Level 2 security controls (bcrypt factor 12, JWT authentication, RBAC, parameter whitelisting).
- Cloud-only synchronization or web browser deployment (the application remains strictly a local LAN-based on-premises desktop application).

## Decisions

### 1. Feature-First Modular Frontend Structure
- **Decision:** Split the monolithic `App.tsx` into distinct domain directories:
  - `src/renderer/src/components/ui/`: Reusable primitive components (Button, Input, Select, Table, Modal, Badge, Card, Skeleton, Tabs).
  - `src/renderer/src/components/common/`: ErrorBoundary, Header, Sidebar, Breadcrumb, ConnectionIndicator.
  - `src/renderer/src/modules/`: Domain views (`dashboard/`, `masters/`, `purchases/`, `production/`, `sales/`, `inventory/`, `accounting/`, `outstanding/`, `reports/`, `admin/`).
  - `src/renderer/src/services/api/`: Typed API clients configured with JWT bearer tokens and base URL.
  - `src/renderer/src/context/`: AuthContext, CompanyContext, ConnectionContext.
- **Rationale:** Ensures maintainability, testability, and prevents variable scope pollution across modules.
- **Alternatives Considered:** Keeping a single file with sub-renderers (rejected due to cognitive overload and regression risk).

### 2. Design Token System in Tailwind CSS
- **Decision:** Configure semantic tokens in `apps/desktop/tailwind.config.js`:
  - `navy`: `{ 800: '#142D4E', 900: '#10233E', 700: '#1C3D68' }`
  - `qbblue`: `{ DEFAULT: '#2563EB', light: '#3B82F6', dark: '#1D4ED8' }`
  - `qbgray`: `{ bg: '#F5F7FB', border: '#E2E8F0', muted: '#64748B' }`
  - `text`: `{ primary: '#172B4D', secondary: '#64748B' }`
  - Tabular numbers utility: `font-tabular` (`font-variant-numeric: tabular-nums`).
- **Rationale:** Aligns with enterprise ERP aesthetics specified in the UI/UX Design Document.
- **Alternatives Considered:** Material UI or Ant Design libraries (rejected to maintain minimal desktop bundle size and complete control over offline styling).

### 3. API Communication & Error Handling Architecture
- **Decision:** Use an Axios client configured with:
  - Base URL: `http://127.0.0.1:4001/api` (configurable via `window.electronAPI.getServerUrl()`)
  - Request interceptor: Automatically injects stored JWT token from session storage.
  - Response interceptor: Normalizes backend validation errors (e.g., class-validator error arrays) into human-readable toast messages.
- **Rationale:** Decouples UI components from HTTP transport details and centralizes network error recovery.

### 4. Comprehensive Screen Inventory & API Mapping

| Requirement | Module & Screen | Primary UI Components | API Endpoint | Permission |
| :--- | :--- | :--- | :--- | :--- |
| **REQ-A01** | Dashboard | KPI Summary Cards, Quick Actions, Overdue Debtors Banner | `GET /api/reports/pnl`, `GET /api/sales/ageing`, `GET /api/inventory/balances` | `view:dashboard` |
| **REQ-A02** | Masters: Company | Company Profile Card, Financial Year Manager, Period Lock Toggle | `GET /api/company`, `PUT /api/company/:id` | `manage:company` |
| **REQ-A02** | Masters: Parties | Party Data Table, Filter Tabs (Customer, Supplier, Transporter), Create Party Modal | `GET /api/masters/parties`, `POST /api/masters/parties` | `manage:parties` |
| **REQ-A11** | Masters: Materials | Material Grid, UOM Converter Tool (Brass/CFT/MT) | `GET /api/masters/materials`, `POST /api/masters/materials/convert` | `manage:materials` |
| **REQ-A12** | Purchases: Weighbridge | Weighbridge Inward Slip Form (Gross/Tare), Inward Slip Table | `GET /api/inventory/inwards`, `POST /api/inventory/inwards` | `manage:inventory` |
| **REQ-A04** | Purchases: Bills | Inward Purchase Bill Entry, Expense Lines, Supplier Ledger | `GET /api/purchases/bills`, `POST /api/purchases/bills` | `manage:purchases` |
| **REQ-A13** | Production: Crushing | Shift/Day Entry, Raw Consumption, Output Grades, Yield Indicator | `GET /api/inventory/production`, `POST /api/inventory/production` | `manage:production` |
| **REQ-A14** | Inventory: Stock & Yards | Stockpile Balances, Stock Movement Ledger, Yard Transfers | `GET /api/inventory/balances`, `GET /api/inventory/ledger` | `view:inventory` |
| **REQ-A15** | Inventory: Stores & Diesel| Heavy Machinery Diesel Log, Consumables & Spares Issue Form | `GET /api/inventory/diesel`, `POST /api/inventory/diesel` | `manage:inventory` |
| **REQ-A16** | Inventory: Stock Counts | 2-Stage Physical Stock Count Entry & Admin Approval | `GET /api/inventory/stock-counts`, `POST .../approve` | `approve:inventory` |
| **REQ-A03** | Sales: Tax Invoices | GST Invoice Builder (CGST/SGST/IGST), Credit Limit Check | `GET /api/sales/invoices`, `POST /api/sales/invoices` | `manage:sales` |
| **REQ-A03** | Sales: Dispatch Challans | Idempotent Delivery Challan Entry, Net Tonnage Decrement | `GET /api/sales/challans`, `POST /api/sales/challans` | `manage:sales` |
| **REQ-A05** | Banking: Double-Entry | Voucher Entry (Receipt, Payment, Contra, Journal), Dr/Cr Match | `GET /api/accounting/vouchers`, `POST /api/accounting/vouchers`| `manage:vouchers` |
| **REQ-A05** | Banking: BRS | Bank Reconciliation Statement, Cleared Date Marker | `GET /api/accounting/brs`, `POST /api/accounting/brs/reconcile` | `manage:accounting` |
| **REQ-A06/07**| Outstanding: Ageing | Debtor & Creditor Bill-wise Ageing (0-30, 31-60, 61-90, 90+) | `GET /api/sales/ageing`, `GET /api/purchases/ageing` | `view:reports` |
| **REQ-A08** | Outstanding: Login Alert | Overdue Debtors Modal on Login, Dispatch Warning Acknowledgement | `GET /api/sales/overdue-alerts` | `view:sales` |
| **REQ-A09** | Reports: Statutory GST | GSTR-3B Table 3.1 & Table 4 Summary, GSTR-1 Outward B2B Table | `GET /api/purchases/reports/gstr3b`, `.../gstr1` | `view:reports` |
| **REQ-A10** | Reports: Financials | Profit & Loss Statement, Dual-Column Balance Sheet, CSV Export | `GET /api/reports/pnl`, `.../balancesheet`, `.../export` | `view:reports` |
| **REQ-A17** | Reports: Stock Valuation| Itemized Stock Valuation by Material Grade (Weighted Avg) | `GET /api/reports/stock-valuation` | `view:reports` |
| **REQ-A18** | Administration | User Management, Role Matrix, Audit Log Explorer, Backup Trigger | `GET /api/auth/users`, `POST /api/auth/backup` | `manage:admin` |

## Risks / Trade-offs

- **[Risk] Monolithic refactoring introduces regressions** → *Mitigation:* Keep existing tests green throughout. Decompose module by module with dedicated component tests.
- **[Risk] High-DPI Windows Scaling blur or clipping** → *Mitigation:* Use vector SVG icons (`lucide-react`), flexible flexbox/grid containers with min/max bounds, and responsive breakpoints (`@media`).
- **[Risk] LAN Latency during multi-user operations** → *Mitigation:* Implement optimistic UI updates where safe, paired with clear loading spinners and disabled submit buttons during active network roundtrips.
