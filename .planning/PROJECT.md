# QuarryBooks — Application A: Official Accounting & Inventory

## 1. Project Overview
- **Application**: QuarryBooks Application A (Official Accounting & Inventory)
- **Client**: Jetty Satyanarayana & Others (Stone Crushing Unit)
- **Development Company**: Nova5 Technologies Consulting OPC Pvt Ltd
- **Target OS**: Windows 10/11 Pro (Desktop installable package)
- **Deployment Mode**: On-premises Local Area Network (LAN) server with multi-user desktop clients; fully operational without external internet.

## 2. Core Purpose & Contractual Scope
Application A handles official accounting, GST sales/purchases, banking vouchers, customer receivables, supplier payables, inventory control, crushing production, and dispatch management. The business priority is total financial correctness, double-entry auditability, stock reconciliation, and visibility of overdue debtors and creditors.

### Strict Scope Boundaries
- **In Scope (Application A)**: Official books of accounts, GST invoicing, e-Way bill data readiness, bank reconciliation, crushing production runs with yield tracking, raw stone and finished aggregates stock, stores/diesel consumption, audit trail, period locks, encrypted backup/restore.
- **Out of Scope (Contractual Exclusions)**:
  - Application B (cash ledger) — physically isolated database and application.
  - Mobile web frontend and native mobile apps (handled in separate integration project; clean REST API boundary only).
  - Live IoT hardware integration (direct weighbridge serial port/CCTV/GPS/RFID streams).
  - Direct government portal API e-filing (reports produce GSTR-1/3B compliant export summaries).
  - Payroll/HR/Attendance.

## 3. Technology Stack
- **Frontend**: Electron (secure wrapper) + React 18 + TypeScript + Vite + Tailwind CSS.
- **Backend**: Node.js + NestJS + TypeScript (REST API).
- **Database**: PostgreSQL 16 (isolated database for Application A, versioned migrations, relational integrity, row-level locking for concurrency).
- **Security**: OWASP ASVS Level 2, bcrypt (cost factor 12), JWT/session tokens, server-side RBAC, context isolation, strict CSP, AES-256 backup encryption.
- **Financial Precision**: `decimal.js` on runtime / `NUMERIC(15, 2)` in PostgreSQL for currency; `NUMERIC(12, 3)` for stock quantities.

## 4. Key Architectural Invariants
1. **Double-Entry Bookkeeping**: Every posted voucher must satisfy `sum(debits) == sum(credits)`.
2. **Single Stock Trigger**: Finished stock decrements strictly upon dispatch challan execution (or single-point direct invoice posting), preventing double deductions.
3. **Atomic Transactions**: Multi-table updates (e.g. crushing input deduction + output addition + yield calculation) execute inside single atomic database transactions.
4. **Zero Renderer Node Access**: The Electron renderer operates with context isolation and sandboxing, accessing OS/backend features strictly via minimal, validated IPC channels.
5. **Tamper-Evident Auditability**: Every create, edit, delete, approval, and restore action is recorded in an immutable audit ledger with before/after state diffs.
