# Implementation Tasks: QuarryBooks Application A — UI/UX Transformation

## 1. Enterprise Design System & Shared Component Architecture

- [x] 1.1 Configure semantic enterprise design tokens in Tailwind (`navy`, `qbblue`, `qbgray`, `tabular-nums`) and verify CSS builds cleanly with zero errors
- [x] 1.2 Implement core UI primitives in `src/renderer/src/components/ui/` (`Button`, `Input`, `Select`, `Card`, `Badge`, `Modal`, `Table`, `Tabs`, `Skeleton`) and verify test renders
- [x] 1.3 Implement top-level React `ErrorBoundary` and verify it catches component render faults with an in-app reload recovery UI
- [x] 1.4 Refactor `src/renderer/src/components/common/Sidebar.tsx` and `Header.tsx` with collapsible navigation, user role display, and financial year indicator

## 2. API Transport & Live Backend Health Monitoring

- [x] 2.1 Implement typed API service client in `src/renderer/src/services/api/client.ts` with JWT bearer authorization and uniform error handling
- [x] 2.2 Implement `ConnectionIndicator` component with active ping to `GET /api/health` and verify state switches dynamically between Online and Disconnected
- [x] 2.3 Create `AuthContext` and `CompanyContext` to manage active session, user permissions, and company metadata across all screens

## 3. GST & Reports Workspace (High Priority Fix)

- [x] 3.1 Fix the `ReferenceError: salesInvoices is not defined` bug in reporting module and verify page mounts without white screen errors
- [x] 3.2 Wire GSTR-3B summary view to `GET /api/purchases/reports/gstr3b` and verify Table 3.1 and Table 4 live data rendering
- [x] 3.3 Wire GSTR-1 outward B2B register to `GET /api/purchases/reports/gstr1` and verify recipient GSTIN and taxable value breakdown
- [x] 3.4 Wire Profit & Loss statement to `GET /api/reports/pnl` and Balance Sheet to `GET /api/reports/balancesheet` with mathematical balance indicator
- [x] 3.5 Wire Stock Valuation register to `GET /api/reports/stock-valuation` and CSV export to `GET /api/reports/export` with verified download

## 4. Administration Workspace (High Priority Completion)

- [x] 4.1 Replace the fallback placeholder in Administration with a dedicated `AdminView` module
- [x] 4.2 Implement User Management and Role Matrix view displaying user accounts, assigned roles, and permission entitlements
- [x] 4.3 Implement Financial Period Lock view allowing Super Admin to toggle `isLocked` on financial years via `PUT /api/company/:id`
- [x] 4.4 Implement Audit Log Trail explorer with search and action filters bound to backend audit events
- [x] 4.5 Implement Encrypted Backup & Restore manager with manual backup trigger and archive list

## 5. Dashboard, Masters & Core Operational Views

- [x] 5.1 Implement `DashboardView` with live KPI calculation cards (Sales, Collections, Cash, Bank, Stock, Production) bound to backend reports
- [x] 5.2 Implement `MastersView` covering Company Profile, Customer/Supplier Parties, and Materials with UOM conversion tool
- [x] 5.3 Implement `PurchasesView` featuring Weighbridge Inward slip entry (Gross - Tare = Net) and Inward Purchase Bills
- [x] 5.4 Implement `ProductionView` with shift run entry, multiple output grades, yield % calculation, and abnormal yield alert

## 6. Sales, Dispatch, Banking & Receivables/Payables Ageing

- [x] 6.1 Implement `SalesView` with GST sales invoice builder (CGST/SGST/IGST), customer credit-limit checks, and delivery challans
- [x] 6.2 Implement `InventoryView` with stockpile balance cards, stock movement ledger, diesel machinery logs, and physical stock count approval
- [x] 6.3 Implement `AccountingView` with double-entry voucher entry (Receipt, Payment, Contra, Journal), Dr/Cr balance validator, and BRS reconciliation
- [x] 6.4 Implement `OutstandingView` with bill-wise debtor and creditor ageing buckets (0-30, 31-60, 61-90, 90+) and overdue login alert modal

## 7. Automated Testing, Packaged App Verification & Polish

- [x] 7.1 Add renderer component tests in `apps/desktop/test/` verifying all 10 sidebar routes mount cleanly without console errors
- [x] 7.2 Run full end-to-end integration regression test suite (`npm test`) across API and Desktop workspaces and verify 100% pass
- [x] 7.3 Rebuild production Windows NSIS installer using `npm --workspace=apps/desktop run package:win` and verify generated `.exe`
