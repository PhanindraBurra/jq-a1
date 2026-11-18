# Project State & Memory

## Current Milestone: Phase 4 Completed — Raw Material Inward & Crushing Production Engine
- **Status**: Phase 4 fully implemented and verified with 57 passing tests (49 in API, 8 in Desktop); ready for Phase 5.
- **Active Phase**: Phase 4 Complete ➔ Phase 5 (Sales Billing, Dispatch & Receivables Engine)
- **Next Phase**: Phase 5 (Sales Billing, Dispatch & Receivables Engine)

## Implemented in Phase 4
1. **Database Schema & Migrations**:
   - `db/migrations/004_production_and_inward_schema.sql`: Full DDL for:
     - `weighbridge_inwards`: Gross/tare/net weight MT tracking, royalty permits, DMG transit passes.
     - `production_runs`: Crushing shift runs, raw boulder consumed MT, finished goods MT, process loss MT, yield %, machine hours, electricity kWh, abnormal yield flag (<90%).
     - `production_run_outputs`: Multi-grade stone output distribution (40mm, 20mm, 10mm, 6mm, M-Sand, P-Sand, GSB, Dust).
     - `diesel_consumptions`: Machine/vehicle issue logs with hour/km meter readings.
     - `stores_issues`: Machinery maintenance and breakdown spare parts issue logs.
     - `stock_counts`: Physical stockpile verification audits with Super Admin approval workflow.
     - `stock_balances`: Real-time stock levels per material with reorder thresholds.
     - `stock_ledger_entries`: Immutable journal of all stock movements.
2. **Backend API Services & Endpoints**:
   - `InventoryService` & `InventoryController`:
     - Inward Weighbridge: Gross - Tare = Net calculation, validation (tare < gross, net > 0), sequential slip numbering (`INW/26-27/0001`), atomic raw boulder stockpile increment.
     - Crushing Production Run: Atomic deduction of raw boulder stock, atomic increments of all multi-grade output stockpiles, process loss and yield percentage calculation, abnormal yield alert flag (<90%), invariant enforcement (`total finished goods <= raw stone consumed`).
     - Diesel & Stores: Meter tracking, stock deduction, and negative balance protection.
     - Physical Stock Verification: Strict two-stage workflow where audit count records in `PENDING_APPROVAL` without altering official book stock; once approved by Super Admin, updates book balance and writes `ADJUSTMENT_ADD` or `ADJUSTMENT_SUB` stock ledger entry.
3. **Frontend Desktop UI**:
   - Full interactive screens for Crushing Production Run (with live yield % preview and abnormal loss alerts), Live Stockpile Balances table, Weighbridge Inward Slip entry, Physical Stock Verification audit with Super Admin approval buttons, and Diesel issue logger.
4. **Verification & Quality Gates**:
   - 57 automated tests passing across API and Desktop suites (zero failures).
   - Clean builds for `@quarrybooks/shared`, `@quarrybooks/api`, and `@quarrybooks/desktop`.
