# Project State & Memory

## Current Milestone: Project Initialization & Architectural Baseline
- **Status**: Planning and proposal completed; awaiting user approval before Phase 1 implementation.
- **Active Phase**: Phase 0 (Planning & Architectural Alignment)
- **Next Phase**: Phase 1 (Workspace, Electron Shell & ASVS L2 Identity Foundation)

## Key Technical Decisions Made
1. **Architecture**: Monorepo using `pnpm` workspaces (`apps/desktop`, `apps/api`, `packages/shared`, `db/migrations`).
2. **Stack**: Electron + React 18 + TypeScript + Vite + Tailwind (Desktop), NestJS + TypeScript (Local REST API), PostgreSQL 16 (Isolated Database for Application A).
3. **Financial Precision**: `decimal.js` on runtime and `NUMERIC(15, 2)` in PostgreSQL. Float numbers strictly prohibited for authoritative monetary amounts.
4. **Stock Precision**: `NUMERIC(12, 3)` for stone tonnage and unit conversions.
5. **Inventory Trigger**: Stock decremented strictly upon dispatch challan execution (or single-point direct invoice posting), preventing duplicate stock deductions.
6. **Security Standard**: OWASP ASVS Level 2 baseline targeting authentication, session security, backend RBAC, parameterized SQL, context-isolated Electron IPC, and AES-256 backup encryption.

## Open Clarifications & Customer Decisions (PRD §7)
1. **Invoice Print Layout & Numbering**: Preferred invoice sequence format (e.g. `QB/26-27/0001`) and print paper size (A4, half-page, or thermal weighbridge slip).
2. **Stock Valuation Policy**: Official choice between FIFO and Weighted Average for statutory inventory valuation reports.
3. **Dispatch & Invoicing Precedence**: Plant operational norm for whether trucks are invoiced before dispatch loading or dispatched first and billed subsequently.
4. **Credit Limit Override Policy**: Whether credit limit breach at billing acts as a hard block or requires an authorized Super Admin PIN/override.
