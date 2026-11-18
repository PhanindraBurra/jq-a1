# Project State & Memory

## Current Milestone: Phase 6 Completed — Purchases, Payables & Statutory GST Engine
- **Status**: Phase 6 fully implemented and verified with 77 passing tests (69 in API, 8 in Desktop); ready for Phase 7.
- **Active Phase**: Phase 6 Complete ➔ Phase 7 (Financial, Statutory & Inventory Reporting Engine)
- **Next Phase**: Phase 7 (Financial Statements: P&L, Balance Sheet, Stock Valuation, Reports Export)

## Implemented in Phase 6
1. **Database Schema & Migrations**:
   - `db/migrations/006_purchases_and_statutory_schema.sql`: Full DDL for:
     - `purchase_bills`: Sequential numbering (`PUR/26-27/0001`), supplier invoice details, bill date, due date, inward weighbridge slip link (`inward_slip_id`), tax breakdown (CGST/SGST/IGST), payment status (`UNPAID`, `PARTIAL`, `PAID`).
     - `purchase_bill_lines`: Line items with HSN codes, UOM, unit rates, taxable amounts, CGST/SGST/IGST rates and amounts.
     - `supplier_bill_allocations`: Bill-by-bill payment allocations against bank/cash vouchers.
2. **Backend API Services & Endpoints**:
   - `PurchasesService` & `PurchasesController`:
     - Purchase Bills Recording: Fixed-point tax calculations, optional linkage to physical inward weighbridge slip, atomic stock increments for diesel/stores inventory, double-entry ledger postings.
     - Creditor Ageing Matrix: Categorization into 0-30, 31-60, 61-90, 90+ days ageing buckets for all trade payables.
     - Due-This-Week Cashflow Planner: Dynamic schedule of payables maturing within 7 calendar days to optimize quarry working capital.
     - Statutory GST Reporting: GSTR-3B return summary (Table 3.1 outward tax liability vs Table 4 eligible ITC ➔ Table 5.1 net cash tax payable), GSTR-1 Table 4A outward B2B register, and HSN summary (Chapter 25 aggregates & sand).
3. **Frontend Desktop UI**:
   - Purchases, Payables & Inward Linkage screen with dedicated sub-tabs for Purchase Bills register, Creditor Ageing matrix, and Due-this-Week Planner.
   - Statutory GST & Tax Reports screen with GSTR-3B reconciliation cards and Table 3.1/4 breakdowns, GSTR-1 B2B outward invoice table, and HSN-wise summary table.
4. **Verification & Quality Gates**:
   - 77 automated tests passing across API (69 tests) and Desktop (8 tests) suites with zero failures.
   - Clean builds for `@quarrybooks/shared`, `@quarrybooks/api`, and `@quarrybooks/desktop`.
