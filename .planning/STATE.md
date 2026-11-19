# Project State & Memory

## Current Milestone: PHASE 9 ACTIVE — Inventory Navigation, UX and Functional Completion
- **Status**: Active execution.
- **Goal**: Full UX restructuring of the Inventory & Stock module from horizontal tab overload to grouped secondary navigation (6 groups, 22 subviews), complete remediation of blank screens, offline resilience, and production desktop package.
- **Verification Baseline**: 100% automated test pass rate across 25 API test suites (138 tests) and 2 Desktop suites (13 tests).
- **Client**: Jetty Satyanarayana & Others (Stone Crushing Unit)
- **Development Company**: Nova5 Technologies Consulting OPC Pvt Ltd
- **Platform**: Windows 10/11 Desktop (Electron + React + NestJS + PostgreSQL 16)

---

## Complete Phase Execution Summary

### Phase 1 & 2: Architectural Foundation, OWASP Security Baseline & Masters Engine
- Monorepo configured with `packages/shared`, `apps/api`, `apps/desktop`.
- OWASP ASVS Level 2 authentication (bcrypt work factor 12, brute-force rate limiter, JWT access tokens).
- Role-based authorization (`RolesGuard`) with deny-by-default security model.
- Electron secure desktop shell (`contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, strict CSP).
- PostgreSQL transaction-safe schema & migrations (`companies`, `financial_years` with locked periods, `parties` with Indian GSTIN regex validation, `materials` with multi-UOM conversion engine Brass ➔ CFT ➔ MT).

### Phase 3: Double-Entry Accounting Engine, Registers & BRS
- Double-entry validation invariant: `sum(Dr) === sum(Cr)` enforced via `Decimal.js`.
- Sequential voucher numbering: `RCPT/26-27/0001`, `PMNT/26-27/0001`, `CONT/26-27/0001`, `JOUR/26-27/0001`.
- Day Book transaction registers, running ledger statements, Trial Balance with opening balance reconciliation.
- Bank Reconciliation Statement (BRS) engine matching bank clearance dates with un-reconciled item tracking.

### Phase 4: Quarry Production, Inward Weighbridge & Physical Stock Control
- Raw Boulder Inward Weighbridge slip generation (`Gross - Tare = Net`) with royalty permit recording.
- Multi-deck Crushing Production Run service: atomic deduction of raw boulders, increment of finished aggregates (40mm, 20mm, 10mm, M-Sand, Dust), process loss and yield % calculation with abnormal yield alerts (<90%).
- Diesel and machine spare parts consumption tracking with meter readings and negative stock prevention.
- Two-stage physical stock verification: audit counts recorded in `PENDING_APPROVAL`, requiring Super Admin authorization before affecting book stock.

### Phase 5: Sales Billing, Dispatch & Debtor Receivables Engine
- GST sales invoicing with fixed-point arithmetic (`Decimal.js`) for intra-state (CGST 2.5% + SGST 2.5%) and inter-state (5% IGST).
- Outward Dispatch Delivery Challans with idempotency keys guaranteeing single stock decrement.
- Bill-by-bill customer receipt allocation with automatic status transitions (`UNPAID` ➔ `PARTIAL` ➔ `PAID`).
- Debtor Ageing schedule (0-30, 31-60, 61-90, 90+ days) and mandatory overdue debtor pop-up on login.

### Phase 6: Purchases, Payables & Statutory GST Engine
- Purchase bills for raw boulders, diesel, and equipment spares with optional inward weighbridge slip linkage.
- Supplier payment allocation, creditor ageing schedule (0-30, 31-60, 61-90, 90+ days), and Due-This-Week cashflow planner.
- Statutory GST reports: GSTR-3B return summary (Table 3.1 outward tax liability vs Table 4 eligible ITC ➔ Table 5.1 net cash tax payable), GSTR-1 Table 4A outward B2B register, and HSN summary (Chapter 25).

### Phase 7: Financial, Statutory & Inventory Reporting Engine
- Profit & Loss Statement (P&L): Operating sales revenue, direct quarry extraction and crushing production costs (raw boulders, power, diesel, wear parts, wages, less closing stock), gross profit, administrative overheads, depreciation, and net profit before tax.
- Balance Sheet: Complete dual-column presentation (Partners Capital Account, Reserves & Retained Earnings, Term Loans, Creditors, Statutory Dues vs Fixed Assets net of depreciation, Closing Stock, Sundry Debtors, Cash & Bank, GST ITC) with mathematical balance verification (`Total Assets === Total Liabilities`).
- Itemized Stock Valuation Register: Weighted average / standard cost valuation across all 9 quarry stockpile categories.
- CSV / Structured data export for external audit and statutory review.

### Phase 8: Desktop Shell, Hardening, Backup & Production Packaging
- Automated PowerShell encrypted backup script (`scripts/backup.ps1`) executing AES-256-CBC encryption, SHA-256 integrity checksum generation, and 30-day retention pruning.
- Automated restore verification script (`scripts/restore.ps1`) verifying SHA-256 hash integrity and decrypting clean SQL payload.
- Windows desktop installer (.exe) configuration configured in `apps/desktop/package.json` with electron-builder and NSIS.
- OWASP ASVS Level 2 verification with 88 automated tests passing across 22 test suites with zero failures.
