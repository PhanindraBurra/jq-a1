# Project State & Memory

## Current Milestone: Phase 5 Completed — Sales Billing, Dispatch & Receivables Engine
- **Status**: Phase 5 fully implemented and verified with 68 passing tests (60 in API, 8 in Desktop); ready for Phase 6.
- **Active Phase**: Phase 5 Complete ➔ Phase 6 (Purchases, Payables & Stores Consumables Engine)
- **Next Phase**: Phase 6 (Purchases, Payables & Stores Consumables Engine)

## Implemented in Phase 5
1. **Database Schema & Migrations**:
   - `db/migrations/005_sales_and_receivables_schema.sql`: Full DDL for:
     - `sales_invoices`: Sequential numbering (`INV/26-27/0001`), tax values, CGST/SGST/IGST breakdown, vehicle/driver info, destination site, e-Way bill references, credit days, due date, payment status.
     - `sales_invoice_lines`: Line items with HSN codes, unit rates, taxable amounts, CGST/SGST/IGST rates and amounts.
     - `delivery_challans`: Sequential numbering (`DC/26-27/0001`), vehicle details, net weight MT, idempotency key constraint, and stock decrement links.
     - `customer_bill_allocations`: Bill-by-bill receipt payment allocations.
2. **Backend API Services & Endpoints**:
   - `SalesService` & `SalesController`:
     - GST Tax Invoicing: Fixed-point arithmetic using `Decimal.js` for intra-state (CGST 50% + SGST 50%) and inter-state (100% IGST), multi-item round-off to nearest rupee, credit days to due date calculation, customer credit limit warning detection.
     - Outward Dispatch Delivery Challans: Idempotent processing guaranteeing stock is decremented exactly once even upon duplicate client retries, net weight verification (`gross - tare`), atomic finished goods stock decrement.
     - Bill-by-Bill Receipt Allocation: Updates invoice balance amounts and transitions payment statuses from `UNPAID` ➔ `PARTIAL` ➔ `PAID`; prevents over-allocation.
     - Debtor Ageing & Overdue Alerts: Computes 0-30, 31-60, 61-90, 90+ days ageing buckets for all customer outstanding balances; triggers overdue alerts for any invoice exceeding credit days.
3. **Frontend Desktop UI**:
   - Full GST Sales Tax Invoicing screen with customer credit limit snapshot, real-time GST computation preview, and intra/inter-state toggling.
   - Outward Dispatch Delivery Challan issuing screen with live tare/gross/net calculation.
   - Debtor Ageing matrix screen with KPI risk cards and color-coded overdue warnings.
   - Emergency Mandatory Overdue Debtors pop-up modal triggering on login to enforce credit control policy.
4. **Verification & Quality Gates**:
   - 68 automated tests passing across API (60 tests) and Desktop (8 tests) suites with zero failures.
   - Clean builds for `@quarrybooks/shared`, `@quarrybooks/api`, and `@quarrybooks/desktop`.
