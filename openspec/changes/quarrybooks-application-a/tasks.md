## 1. Monorepo & Project Scaffolding

- [ ] 1.1 Initialize monorepo structure (`apps/desktop`, `apps/api`, `packages/shared`, `db/migrations`) with `pnpm-workspace.yaml`, root `package.json`, and TypeScript configurations; verify `pnpm install` and build commands execute cleanly.
- [ ] 1.2 Scaffold NestJS backend in `apps/api` with environment configuration (`.env.example`), global validation pipe, and exception filter; verify health check endpoint returns 200 OK.
- [ ] 1.3 Scaffold Electron + React 18 frontend in `apps/desktop` with Vite/Tailwind, context-isolated preload script, and secure IPC stubs; verify desktop window launches cleanly and loads root React app.

## 2. Database & Identity Foundation (ASVS L2)

- [ ] 2.1 Author initial PostgreSQL 16 schema migrations (`db/migrations/001_initial_schema.sql`) defining tables for users, roles, permissions, audit_events, companies, financial_years, and ledger_groups; verify migrations apply cleanly and create indexes/constraints.
- [ ] 2.2 Implement backend authentication module with bcrypt password hashing (cost factor 12), JWT/session management, and rate limiting; verify unit tests for auth service and login endpoints pass.
- [ ] 2.3 Implement role-based access control (RBAC) guards and decorators verifying screen/action permissions (view, add, edit, delete, approve, print, export); verify integration tests reject unauthorized roles with 403 Forbidden.
- [ ] 2.4 Implement immutable audit logging service intercepting master and transactional modifications; verify audit records store actor, action, timestamp, entity ID, and change diffs.

## 3. Masters & Company Setup

- [ ] 3.1 Implement company and financial year management endpoints and React setup screens; verify active FY period lock is enforced in services.
- [ ] 3.2 Implement party masters (customers, suppliers, transporters) with GSTIN validation, credit limits, and credit days; verify DTO validations reject malformed GSTINs and negative limits.
- [ ] 3.3 Implement material and UOM masters (aggregates 6/10/12/20/40mm, GSB, WMM, M-Sand, P-Sand, dust, boulders, consumables) with conversion factors; verify material CRUD APIs and unit conversion tests pass.
- [ ] 3.4 Implement chart of accounts, bank accounts, and opening balance reconciliation; verify opening balance totals balance across debits and credits.

## 4. Double-Entry Accounting Engine

- [ ] 4.1 Implement core voucher engine supporting receipts, payments, contra, and journal vouchers with strict decimal arithmetic (`decimal.js`); verify unit test confirms vouchers where debits != credits are rejected.
- [ ] 4.2 Implement bank voucher workflows with cheque/NEFT/RTGS references, PDC handling, and Bank Reconciliation Statement (BRS) matching; verify BRS reconciliation tests pass.
- [ ] 4.3 Implement Day Book, Cash Book, Bank Book, and General Ledger queries and exports (PDF/Excel); verify ledger balance matches sum of line items.
- [ ] 4.4 Implement Trial Balance, Profit & Loss, and Balance Sheet generation; verify Trial Balance balances across debit and credit columns.

## 5. Inventory & Crushing Production Engine

- [ ] 5.1 Implement raw material inward weighbridge slip module with gross/tare/net weight calculations and royalty permit recording; verify net weight arithmetic and stock increment integration tests pass.
- [ ] 5.2 Implement crushing production run service with atomic transaction handling (raw stone deduction, finished aggregate stockpiles increment, process loss calculation, running hours); verify yield % calculation and atomic rollback on failure.
- [ ] 5.3 Implement stores, machine breakdown spares, and diesel consumption tracking per vehicle/machine; verify stores stock decrement tests pass.
- [ ] 5.4 Implement physical stock count verification and Super Admin adjustment approval workflow; verify unapproved adjustments do not affect official stock ledger.

## 6. Sales Billing, Dispatch & Receivables

- [ ] 6.1 Implement GST sales invoicing with automatic CGST/SGST/IGST calculation, vehicle/driver details, delivery site, and e-Way bill data export; verify invoice tax calculations and printable GST invoice layout.
- [ ] 6.2 Implement dispatch challan workflow with idempotent finished stock deduction; verify stock is decremented exactly once and duplicate submissions return existing dispatch.
- [ ] 6.3 Implement customer bill-by-bill outstanding tracking with 0-30, 31-60, 61-90, 90+ days ageing buckets; verify bill payment allocation and balance recalculation tests pass.
- [ ] 6.4 Implement overdue alert pop-up and credit limit warning during billing; verify pop-up triggers on login for users with overdue debtors.

## 7. Purchases, Payables & Statutory Reports

- [ ] 7.1 Implement purchase bills for boulders, diesel, and consumables with supplier bill-wise dues; verify purchase ledger posting and inward slip linkage tests pass.
- [ ] 7.2 Implement supplier payment allocation, due-this-week planner, and creditor ageing reports; verify partial payment reduces supplier bill balance correctly.
- [ ] 7.3 Implement GSTR-1 and GSTR-3B summary registers, HSN summary reports, and TDS registers; verify report figures reconcile with posted sales and purchase tax ledgers.

## 8. Desktop Shell, Backup & Production Packaging

- [ ] 8.1 Package React desktop application in Electron with secure IPC bridge, offline LAN backend configuration screen, and connection retry logic; verify desktop app connects to local NestJS backend over LAN.
- [ ] 8.2 Implement automated daily encrypted PostgreSQL backup script (`pg_dump` + AES-256) and administrative restore verification test; verify backup archive is created and decrypts cleanly.
- [ ] 8.3 Conduct OWASP ASVS L2 security audit and end-to-end integration test suite; verify all automated tests pass with zero critical/high security vulnerabilities.
