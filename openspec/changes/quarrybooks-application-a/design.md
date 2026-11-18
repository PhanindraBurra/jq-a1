## Context

See `proposal.md` and `docs/QuarryBooks_AppA_Technical_Design.docx` for motivation and contractual context. The system is an on-premises Windows desktop accounting and inventory application with an on-premises NestJS server and PostgreSQL 16 database operating over an office Local Area Network.

## Goals / Non-Goals

**Goals:**
- Provide a modular, maintainable monorepo architecture: `apps/desktop` (Electron + React 18 + Vite/Webpack + Tailwind CSS), `apps/api` (NestJS REST API), `packages/shared` (DTOs, interfaces, validation schemas), and `db/migrations` (PostgreSQL DDL).
- Guarantee financial correctness: strict double-entry balancing (`debits == credits`), fixed-point decimal arithmetic (using `decimal.js` or `bignumber.js`), unique transaction numbers, idempotent posting, and period locking.
- Guarantee inventory integrity: auditable stock movement ledger with atomic transactions across raw stone inward, crushing production (with yield/loss tracking), finished stockpiles, stores issues, and adjustments.
- Comply with OWASP ASVS Level 2 baseline: bcrypt hashing (cost factor 12), JWT/session management with rate limiting, server-side RBAC, parameter-driven SQL, context-isolated Electron IPC, and AES-256 encrypted backups.
- Enable high-speed keyboard data entry and clear visual feedback per `QuarryBooks_AppA_UI_UX_Design.docx`.

**Non-Goals:**
- Application B (cash ledger) implementation (physically isolated).
- Mobile web frontend or native mobile app development (to be developed in a separate project; only clean REST API boundaries are maintained).
- Live IoT hardware integration (direct weighbridge serial port/CCTV/GPS/RFID streams are excluded by SOW).
- Direct internet statutory portal e-filing (reports produce GSTR-1/3B compliant export summaries).

## Decisions

### 1. Monorepo Structure & Package Management
- **Decision**: Use `pnpm` workspaces for the monorepo containing `apps/desktop`, `apps/api`, and `packages/shared`.
- **Rationale**: Enables sharing TypeScript interfaces, validation DTOs (`class-validator`), and business constants between Electron renderer, preload, and NestJS backend without duplication.
- **Alternatives Considered**: Multi-repo (rejected due to sync overhead and version drift) or single monolithic app (rejected because Electron renderer and NestJS server have distinct runtimes).

### 2. Electron Security Architecture
- **Decision**: Configure Electron with `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, strict CSP, and a typed `preload.ts` exposing only an explicit `window.api` bridge with input validation.
- **Rationale**: Adheres to OWASP Electron security recommendations. Prevents XSS from escalating into arbitrary Windows shell/system command execution.
- **Alternatives Considered**: Direct Node integration in React (rejected as critical security violation).

### 3. Backend Framework & Data Access
- **Decision**: NestJS with TypeORM (or Prisma/Kysely with raw SQL migrations) targeting PostgreSQL 16.
- **Rationale**: NestJS provides enterprise-grade dependency injection, modular controllers/services, built-in validation pipes, guards for RBAC, and clean transaction handling via query runners.
- **Alternatives Considered**: Express.js (too unopinionated, requires manual architecture scaffolding).

### 4. Financial & Stock Arithmetic Precision
- **Decision**: All monetary amounts stored as `NUMERIC(15, 2)` and quantities as `NUMERIC(12, 3)` in PostgreSQL; in TypeScript, use `decimal.js` for all calculations before rounding.
- **Rationale**: JavaScript IEEE-754 floating point arithmetic introduces rounding errors that violate financial auditability and double-entry balance constraints.
- **Alternatives Considered**: Integer cents/paise (less clear for quarry bulk quantities like 24.375 tonnes).

### 5. Single Trigger Stock Decrement Pattern
- **Decision**: Deduct finished stock inventory only upon Dispatch / Challan execution (or configurable direct sales invoice posting if dispatch is omitted), utilizing idempotency keys.
- **Rationale**: Stone crushing plants frequently invoice before loading or dispatch trucks before consolidating billing; single-point decrement prevents duplicate stock deductions.
- **Alternatives Considered**: Decrement on invoice creation AND dispatch (causes double deduction without complex linking logic).

## Risks / Trade-offs

- **[Risk] LAN Connectivity Fluctuation**: Office PCs may experience intermittent WiFi/LAN drops to the on-premise server.
  - **Mitigation**: Clear desktop connection status indicator in the topbar; automatic retry on transient network errors; idempotent API request tokens to prevent duplicate posting on re-submission.
- **[Risk] Concurrent Stock Depletion**: Multiple billing or dispatch operators might attempt to allocate the same remaining finished stockpile simultaneously.
  - **Mitigation**: Database-level row locking (`SELECT FOR UPDATE`) within the posting transaction to ensure sequential stock decrement and negative stock validation.
- **[Risk] Unaudited Ledger Edits**: Operators attempting post-save modifications to accounting vouchers.
  - **Mitigation**: Post-save editing disabled for Billing Operators and Storekeepers; Accountant edits strictly audited; closed financial periods locked against all edits except Super Admin overrides.

## Migration Plan

1. Initialize repository monorepo structure and build pipeline.
2. Run database migration scripts (`001_initial_schema.sql`) to establish PostgreSQL tables, indexes, constraints, and initial roles.
3. Seed default Super Admin account with temporary credentials requiring first-login password change.
4. Provide automated Windows deployment scripts for PostgreSQL service and NestJS background service (e.g., via NSSM or Windows Service wrapper).

## Open Questions

- *Customer Field Approvals*: Exact invoice format print layout (A4/A5, thermal slip) and preferred invoice numbering prefix (e.g., `QB/26-27/0001`).
- *Stock Valuation Method*: Confirmation between FIFO vs Weighted Average for statutory stock valuation reporting.
- *Default Credit Limits*: Customer-specific credit limits and allowable grace days before overdue alerts trigger.
