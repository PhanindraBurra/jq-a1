# QuarryBooks Application A — Phased Implementation Roadmap

```mermaid
flowchart TD
    P1[Phase 1: Workspace, Electron Shell & ASVS L2 Identity] --> P2[Phase 2: Company Setup, Master Data & Chart of Accounts]
    P2 --> P3[Phase 3: Double-Entry Accounting Engine & Banking]
    P2 --> P4[Phase 4: Raw Material Inward & Crushing Production Engine]
    P3 --> P5[Phase 5: Sales Billing, Dispatch & Receivables Engine]
    P4 --> P5
    P3 --> P6[Phase 6: Purchases, Payables & Stores Consumables Engine]
    P4 --> P6
    P5 --> P7[Phase 7: Financial, Statutory & Inventory Reporting]
    P6 --> P7
    P7 --> P8[Phase 8: Security Audit, Encrypted Backup & Windows Packaging]
    P8 --> P9[Phase 9: Inventory Navigation, UX and Functional Completion]
```

---

## Phase 1: Workspace, Electron Shell & ASVS L2 Identity Foundation
- **Goal**: Establish the monorepo workspace, secure Electron desktop container, local NestJS REST backend, PostgreSQL schema migrations, and OWASP ASVS Level 2 authentication/RBAC foundation.
- **Requirements Covered**: REQ-A18 (part), SEC-01, SEC-02, SEC-03, SEC-04, SEC-05, SEC-06, SEC-07, SEC-08.
- **Deliverables**:
  - `pnpm` workspace setup (`apps/desktop`, `apps/api`, `packages/shared`, `db/migrations`).
  - Electron main/preload architecture with `contextIsolation: true`, `nodeIntegration: false`, typed IPC handlers.
  - NestJS server with global validation pipes, exception filters, JWT/session handling, bcrypt (factor 12) auth.
  - Initial database migration: `users`, `roles`, `permissions`, `user_roles`, `audit_events`.
  - Super Admin seed script with secure initial credentials.
- **Verification Gates**:
  - Unit tests: bcrypt work factor, token issuance, invalid credentials rejection, login rate limiting.
  - Integration tests: unauthorized endpoint access returns 403 Forbidden; audit event created on login.
  - Electron security check verifies Node primitives are undefined in renderer.

---

## Phase 2: Company Setup, Master Data & Chart of Accounts
- **Goal**: Implement multi-entity company setup, financial year control with period locking, full master records, unit conversions, and opening balance reconciliation.
- **Requirements Covered**: REQ-A02, REQ-A11, NFR-04.
- **Deliverables**:
  - Tables & APIs for `companies`, `financial_years`, `ledger_groups`, `ledgers`, `parties`, `party_addresses`, `bank_accounts`, `vehicles`, `transporters`, `materials`, `uoms`, `tax_rates`.
  - Material conversion engine (Tonne, CFT, Brass, m³, Load).
  - React desktop screens for Company & FY settings, Party Master (Customer/Supplier with GSTIN format check), Material Master, Chart of Accounts, and Opening Balances entry.
- **Verification Gates**:
  - Unit tests: Unit conversion arithmetic across all units; GSTIN regex validation; negative rate rejection.
  - Integration tests: CRUD operations on masters; opening balance balancing validator (`sum(Dr) == sum(Cr)`).
  - RBAC verification: Billing Operator and Storekeeper cannot access Company Setup.

---

## Phase 3: Double-Entry Accounting Engine & Banking
- **Goal**: Build the core financial accounting engine, enforcing strict double-entry invariants, voucher numbering, banking vouchers, BRS reconciliation, and ledger balance queries.
- **Requirements Covered**: REQ-A05, REQ-A10 (core), NFR-04.
- **Deliverables**:
  - Tables & APIs for `vouchers`, `voucher_lines`, `bank_reconciliation`, `cheques`.
  - Voucher creation endpoints for Receipt, Payment, Contra, and Journal with immutable references.
  - Precise arithmetic service using `decimal.js` for all debit/credit sums.
  - Bank Reconciliation Statement (BRS) module to match bank clearance dates against book vouchers.
  - React desktop voucher entry forms with keyboard-friendly navigation (Tab/Enter) and Day Book view.
- **Verification Gates**:
  - Unit tests: Unbalanced voucher rejection (`Dr != Cr`); decimal precision verification (no float drift).
  - Integration tests: Contra voucher updates both bank/cash ledgers atomically; BRS marks cleared vouchers correctly.
  - Concurrency tests: Sequential voucher numbering under concurrent submissions.

---

## Phase 4: Raw Material Inward & Crushing Production Engine
- **Goal**: Implement stone crushing physical inventory tracking: boulder weighbridge inward slips, multi-grade crushing production runs with yield and loss calculations, and stock verification.
- **Requirements Covered**: REQ-A12, REQ-A13, REQ-A14 (stockpiles), REQ-A16.
- **Deliverables**:
  - Tables & APIs for `weighbridge_slips`, `raw_material_inwards`, `production_runs`, `production_inputs`, `production_outputs`, `downtime_events`, `stock_movements`, `stock_counts`, `stock_adjustments`.
  - Inward slip processing with gross/tare/net weight arithmetic and duplicate slip rejection.
  - Crushing production service: atomic raw stone deduction, multi-grade aggregate increment (6/10/12/20/40mm, GSB, WMM, M-Sand, P-Sand, dust), yield % computation, and abnormal yield flagging (<90%).
  - Physical stock verification and adjustment workflow requiring Super Admin sign-off.
  - React desktop screens for Weighbridge Inward, Crushing Entry, and Physical Stock Verification.
- **Verification Gates**:
  - Unit tests: Weight calculation (`Gross - Tare = Net`); yield % calculation; process loss tracking.
  - Integration tests: Crushing run executes in a single database transaction; unapproved adjustment does not alter official stock balance.
  - Concurrency tests: Raw material stock cannot be overdrawn beyond available tonnage.

---

## Phase 5: Sales Billing, Dispatch & Customer Receivables Engine
- **Goal**: Implement GST sales invoicing, delivery challan generation, outward stock dispatch with single-point stock deduction, bill-by-bill customer receivables, and overdue alert pop-ups.
- **Requirements Covered**: REQ-A03, REQ-A06, REQ-A08, REQ-A14 (dispatch).
- **Deliverables**:
  - Tables & APIs for `sales_invoices`, `sales_invoice_lines`, `delivery_challans`, `dispatches`, `dispatch_lines`, `customer_allocations`.
  - Invoicing service: tax calculation (CGST, SGST, IGST), e-Way bill data generation, credit limit validation.
  - Outward dispatch service: idempotent finished stock deduction linked to invoice/challan.
  - Customer outstanding engine: bill-wise balances, 0-30, 31-60, 61-90, 90+ days ageing buckets, payment allocation.
  - Overdue pop-up alert system triggered upon login and billing credit-limit breach warnings.
  - React desktop screens for Sales Invoice, Delivery Challan, Dispatch Register, and Debtors Ageing.
- **Verification Gates**:
  - Unit tests: GST tax distribution (intra-state CGST+SGST vs inter-state IGST); customer ageing categorization.
  - Integration tests: Invoice + Dispatch decrements finished stock exactly once; partial payment reduces specific invoice balance.
  - UI verification: Overdue pop-up displays on login when customers exceed credit terms.

---

## Phase 6: Purchases, Payables & Stores Consumables Engine
- **Goal**: Implement supplier billing for boulders, diesel, and consumables, supplier bill-wise dues tracking, due-this-week cash planning, and stores issue tracking.
- **Requirements Covered**: REQ-A04, REQ-A07, REQ-A15.
- **Deliverables**:
  - Tables & APIs for `purchase_bills`, `purchase_lines`, `expense_vouchers`, `store_issues`, `store_issue_lines`, `machines`, `diesel_issues`, `supplier_allocations`.
  - Purchase bill posting linked to raw material inward slips and expense ledgers.
  - Stores and diesel issue service tracking consumption per machine/vehicle/trip.
  - Supplier dues engine: bill-by-bill outstanding, creditor ageing, payment allocation, and due-this-week planner.
  - React desktop screens for Purchase Bill, Stores Issue, Diesel Entry, and Creditors Ageing.
- **Verification Gates**:
  - Unit tests: Supplier ageing buckets; diesel consumption rate calculations (litres/hour or litres/trip).
  - Integration tests: Purchase bill updates supplier payable ledger and stock inward atomically; stores issue decrements consumables stock.
  - Access control: Storekeeper cannot view purchase financial amounts.

---

## Phase 7: Financial, Statutory & Inventory Reporting
- **Goal**: Implement business intelligence dashboard, comprehensive statutory reports (GSTR-1, GSTR-3B summaries, TDS), financial statements, and inventory valuation registers with PDF/Excel export.
- **Requirements Covered**: REQ-A01, REQ-A09, REQ-A10, REQ-A17.
- **Deliverables**:
  - Dashboard API: KPI cards (Today Sales, Collections, Payments, Bank Balances, Stock Summary, Daily Production, Overdue Totals).
  - Statutory reports: GSTR-1 sales summary (B2B, B2C, HSN-wise), GSTR-3B tax summary, purchase tax register, TDS register.
  - Financial reports: Day Book, Cash Book, Bank Book, Ledger statement, Trial Balance, Profit & Loss, Balance Sheet.
  - Inventory reports: Stock Summary by yard, Stock Movement Ledger, Crushing Production Register, Diesel Consumption Report, Stock Valuation (FIFO/Weighted Average).
  - Export utilities: PDF print generation and Excel workbook downloads.
- **Verification Gates**:
  - Reconciliation test: Trial Balance debit total equals credit total.
  - Tax reconciliation test: GSTR-1 taxable values and tax match general ledger tax accounts.
  - Stock reconciliation test: Closing stock equals sum of opening plus inwards minus outwards plus adjustments.
  - Export test: PDF and Excel files generate with intact numbers and formatting.

---

## Phase 8: Hardening, Encrypted Backup, Windows Packaging & Acceptance
- **Goal**: Finalize production hardening, execute full OWASP ASVS Level 2 security verification, implement automated encrypted backups and disaster recovery restore scripts, and package Windows installer.
- **Requirements Covered**: REQ-A18, SEC-01 through SEC-09, Windows Deployment (§12).
- **Deliverables**:
  - Automated daily backup script: `pg_dump` piped to AES-256 encryption with external drive mirror copy.
  - Administrator restore verification script with automated dry-run in an isolated database.
  - Windows desktop installer (`.exe`) via electron-builder with local server LAN configuration screen.
  - Local server installation and deployment guide (NestJS Windows Service + PostgreSQL 16 setup).
  - OWASP ASVS L2 security audit report and complete end-to-end UAT sign-off documentation.
- **Verification Gates**:
  - Security audit: Zero critical or high-severity vulnerabilities in dependency audit and SAST scans.
  - Disaster recovery: Encrypted backup archive decrypts and successfully restores without data loss.
  - Offline test: Desktop clients operate on LAN during complete internet disconnect.
  - Multi-user concurrency: Concurrent invoice generation and stock deduction without race conditions.

---

## Phase 9: Inventory Navigation, UX and Functional Completion (Enhancement Milestone)
- **Goal**: Restructure the Inventory module from overloaded horizontal tabs into an intuitive, enterprise-grade grouped navigation system across 6 major domains and 22 subviews; remediate all blank screens; integrate complete interactive features, loading/empty/error states; and guarantee reliable LAN server connectivity and workflow integrity.
- **Requirements Covered**: REQ-A12, REQ-A13, REQ-A14, REQ-A15, REQ-A16, REQ-A17, REQ-A18, UX-INV-01 through UX-INV-22.
- **Deliverables**:
  - Secondary grouped navigation panel with collapsible categories (Overview, Materials & Masters, Procurement, Material Movements, Equipment & Fuel, Control & Reports), search filter, badge counters, and keyboard navigation.
  - 22 dedicated, fully implemented subview components with zero blank screens.
  - ErrorBoundary isolation per subview and resilient offline cache/fallback.
  - Backend endpoints and DTOs for storage locations, reorder settings, material dispatches, consumption logs, and adjustments.
  - Restored server connection indicator, CORS for Electron desktop apps, and connection retry mechanisms.
  - Monorepo automated test suite verification and updated Windows installer packaging.
- **Verification Gates**:
  - Every one of the 22 inventory pages renders without blank white screens or runtime exceptions.
  - Every navigation item opens the correct page with breadcrumbs and persistent route state.
  - All modals and forms (Item, Requisition, PO, GRN, MIN, STN, Fuel Dispense, Stock Count) validate and submit.
  - All automated API and desktop tests pass cleanly.
  - Electron desktop application builds and packages into production Windows NSIS installer.

