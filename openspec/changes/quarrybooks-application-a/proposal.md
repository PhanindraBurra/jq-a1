## Why

QuarryBooks Application A is the official accounting, inventory, and crushing management system contracted by Jetty Satyanarayana & Others (Stone Crushing Unit) and engineered by Nova5 Technologies Consulting OPC Pvt Ltd. The quarry and stone crushing operation requires strict financial correctness, GST-compliant invoicing, real-time inventory tracking (from boulder inward to graded aggregate dispatch), customer/supplier outstanding tracking with overdue pop-up alerts, double-entry bookkeeping, and offline-capable LAN multi-user desktop access.

Currently, the project has authoritative documents (PRD, Technical Design, and UI/UX Design) in `docs/` and an empty code repository. This change proposes the architectural baseline, project foundation, security model, and implementation roadmap for Application A.

## What Changes

- Establish the monorepo architecture (`apps/desktop`, `apps/api`, `packages/shared`, `db/migrations`).
- Implement secure authentication and fine-grained Role-Based Access Control (Super Admin, Accountant, Billing Operator, Store/Inventory Keeper, Auditor) with OWASP ASVS L2 alignment.
- Implement company, financial year, chart of accounts, master data management, and opening balance reconciliation.
- Implement double-entry accounting engine enforcing balancing debits and credits, immutable voucher numbers, period locks, and audit trails.
- Implement inventory engine supporting boulders inward, crushing production with yield/loss calculations, finished goods stockpile tracking, stores/diesel consumption, and physical stock adjustments.
- Implement sales billing (GST compliant invoices, delivery challans, dispatch management) with credit limit warnings and e-Way Bill export readiness.
- Implement purchasing and expense management with supplier bill-wise dues and weighbridge slip integration.
- Implement receivables/debtors and payables/creditors tracking with 0-30/31-60/61-90/90+ ageing analysis and overdue alert pop-ups.
- Implement comprehensive financial, tax (GSTR-1/3B summaries), and inventory reports with PDF/Excel exports.
- Implement secure Electron desktop shell with context isolation, disabled Node integration in renderer, strict IPC validation, local network backend connectivity, and automated encrypted backup/restore.

## Capabilities

### New Capabilities
- `auth-and-rbac`: Multi-user authentication, bcrypt password hashing, session tokens, granular role-action permissions, period lock, and tamper-evident audit logging.
- `core-accounting`: Double-entry accounting engine, voucher types (receipt, payment, contra, journal), chart of accounts, bank reconciliation (BRS), and financial reports (Day Book, Trial Balance, P&L, Balance Sheet).
- `inventory-production`: Materials master, weighbridge inward slips, crushing production runs (yield/loss tracking), finished aggregates stockpiles, stores/diesel issues, and physical stock adjustments.
- `sales-and-receivables`: GST sales invoices, delivery challans, dispatch slips, customer bill-by-bill outstanding, ageing buckets, credit limit warnings, and overdue alert pop-ups.
- `purchases-and-payables`: Supplier purchase bills, boulder inward tracking, expense vouchers, supplier dues, bill-wise payment allocation, and due-this-week planner.
- `desktop-and-security`: Electron desktop application, secure IPC bridge, local LAN NestJS backend configuration, PostgreSQL 16 schema migrations, and AES-256 encrypted database backup/restore.

### Modified Capabilities
<!-- None: Greenfield project -->

## Impact

- **Affected Systems**: Complete Application A desktop and local server suite.
- **APIs**: New NestJS REST API endpoints across auth, masters, vouchers, sales, purchases, production, inventory, outstanding, reports, and backup.
- **Database**: PostgreSQL 16 dedicated Application A schema with relational constraints, foreign keys, decimal precision, and migration scripts.
- **Desktop**: Electron 28+ wrapper packaging React 18 frontend for Windows 10/11 Pro.
- **Boundaries**: Application A remains completely isolated from Application B (cash ledger) with no direct database coupling.
