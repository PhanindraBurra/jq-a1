# Proposal: QuarryBooks Application A — Complete Premium UI/UX Transformation & Workflow Completion

## Why

The current desktop frontend of QuarryBooks Application A suffers from a critical blank white screen crash on "GST & Reports" (caused by referencing an undeclared `salesInvoices` variable instead of `invoices` without a React Error Boundary), displays an unfinished placeholder on "Administration" ("Connected to Application A backend. Ready for Phase 4–7 entity data binding"), and concentrates 4,847 lines of mixed mock state and inline styles into a single monolithic `App.tsx` file. 

This transformation modernizes the entire desktop experience into a modular, enterprise-grade, accessible Windows application with an authoritative Navy/Slate design system, true live NestJS API data bindings across all 18 PRD modules, keyboard-friendly data entry, and zero tolerance for mock data or unhandled rendering exceptions.

## What Changes

- **Root Cause Defect Fix (GST & Reports)**: Resolve the `ReferenceError: salesInvoices is not defined` crash in the reporting tab, introduce a top-level React `ErrorBoundary`, and connect all GST (GSTR-1, GSTR-3B, HSN) and financial statements (P&L, Balance Sheet, Stock Valuation, CSV export) to real backend REST endpoints.
- **Administration Module Completion**: Replace the placeholder screen with fully functional User Management, Role/Permission inspections, Financial Period Lock toggles, Audit Trail log explorer, and AES-256 Encrypted Backup/Restore controls.
- **Modular Frontend Architecture**: Refactor the monolithic 4,847-line `App.tsx` into a modular feature-based architecture (`src/renderer/src/modules/`, `components/`, `layouts/`, `context/`, `services/`).
- **Enterprise Design System & Shell**: Implement a semantic design token system (Primary Navy `#142D4E`, Sidebar Navy `#10233E`, Primary Blue `#2563EB`, Background `#F5F7FB`, Border `#E2E8F0`, Tabular Numerals, Inter font family) with reusable primitives: Data Tables, Form Controls, Modal Dialogs, KPI Cards, Status Badges, and Skeletons.
- **Application Shell & Real LAN Connectivity**: Implement branded collapsible sidebar, dynamic header with current Financial Year badge, authenticated user role indicator, and live ping-based backend health indicator with automatic retry.
- **Operational Workflow Completion**: Wire all transaction screens (Sales Invoicing, Weighbridge Inward, Crushing Production, Bank Vouchers, Purchase Bills, Physical Stock Count Approval, Debtor/Creditor Ageing) to verified NestJS APIs with explicit loading, empty, validation, and error states.
- **Accessibility & Windows Desktop Ergonomics**: Support standard Windows resolutions (1366x768 to 1920x1080), logical keyboard tab order, right-aligned monetary values with `tabular-nums`, and high-contrast text ratios (>= 4.5:1).

## Capabilities

### New Capabilities
- `ui-system-and-shell`: Enterprise design token system, branded desktop shell, collapsible sidebar, header with live LAN connectivity ping, and top-level React Error Boundary.
- `gst-and-reports-workspace`: Complete statutory GST (GSTR-1, GSTR-3B, HSN) and financial reports (P&L, Balance Sheet, Stock Valuation, Trial Balance, Day Book) connected to live APIs with CSV/print export.
- `administration-workspace`: Comprehensive administrator workspace covering user management, RBAC, financial year period locks, audit log search, and AES-256 encrypted backup triggers.
- `operational-workflows-ui`: Modularized, real API-bound interfaces for Dashboard KPIs, Masters CRUD, Inward Weighbridge, Crushing Production with yield indicators, Sales Dispatch, and Double-entry Vouchers.

### Modified Capabilities
*(None. The underlying backend REST endpoints, OWASP Level 2 controls, and PostgreSQL schemas remain 100% stable.)*

## Impact

- **Frontend Codebase**: Complete modularization of `apps/desktop/src/renderer/src/` from a single monolithic file into clean component and module directories.
- **Routing & State**: Introduction of modular navigation state management and API services with Axios/fetch client using JWT interceptors.
- **User Experience**: Fixes fatal blank-screen bugs, eliminates placeholder screens, provides cohesive enterprise styling, and gives immediate visual feedback on LAN connectivity.
- **Dependencies**: Lucide React icons, Tailwind CSS semantic tokens, React 18, and Electron preload contextBridge.
