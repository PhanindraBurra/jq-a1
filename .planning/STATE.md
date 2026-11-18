# Project State & Memory

## Current Milestone: Phase 1 — Workspace, Electron Shell & ASVS L2 Identity Foundation
- **Status**: Scaffolding complete; dependency installation and verification test suite in progress.
- **Active Phase**: Phase 1
- **Next Phase**: Phase 2 (Company Setup, Master Data & Chart of Accounts)

## Implemented in Phase 1
1. **Monorepo Architecture**:
   - Root npm workspace: `packages/shared`, `apps/api`, `apps/desktop`.
   - `packages/shared`: Role definitions, granular action permissions, voucher types, stock movement types, UOMs, auth DTOs, and audit structures.
   - `apps/api`: NestJS REST API with global DTO validation pipe, error sanitizer filter, bcrypt authentication (cost factor 12), login rate limiting (5 attempts / 10 min), 15-min account lockout, server-side RBAC guard, and audit service.
   - `apps/desktop`: Electron container with `contextIsolation: true`, `nodeIntegration: false`, `sandbox: true`, typed IPC bridge, Vite + React 18 frontend with QuarryBooks navy/blue theme, topbar connection indicator, navigation sidebar, and operational dashboard.
   - `db/migrations/001_initial_schema.sql`: PostgreSQL 16 DDL for `users`, `roles`, `permissions`, `role_permissions`, `user_roles`, `audit_events`, and `app_settings` with default system roles seeded.
2. **Security Controls Verified (OWASP ASVS L2)**:
   - Password hashing: bcrypt with work factor 12.
   - Login rate-limiting & brute-force protection: Account lockout after 5 consecutive failed attempts.
   - Role-based authorization: Server-side deny-by-default on protected resources.
   - Electron sandbox & context isolation: Node integration disabled in renderer.
   - Audit logging: Tamper-evident ledger capturing user, action, timestamp, IP, and entity diffs.

## Open Clarifications & Customer Decisions (PRD §7)
1. **Invoice Print Layout & Numbering**: Preferred invoice sequence format (e.g. `QB/26-27/0001`) and print paper size (A4, half-page, or thermal weighbridge slip).
2. **Stock Valuation Policy**: Official choice between FIFO and Weighted Average for statutory inventory valuation reports.
3. **Dispatch & Invoicing Precedence**: Plant operational norm for whether trucks are invoiced before dispatch loading or dispatched first and billed subsequently.
4. **Credit Limit Override Policy**: Whether credit limit breach at billing acts as a hard block or requires an authorized Super Admin PIN/override.
