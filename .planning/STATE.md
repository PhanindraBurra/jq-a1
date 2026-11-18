# Project State & Memory

## Current Milestone: Phase 2 Completed — Company Setup, Master Data & Chart of Accounts
- **Status**: Phase 2 fully implemented and verified with 35 passing tests; ready for Phase 3.
- **Active Phase**: Phase 2 Complete ➔ Phase 3 (Core Double-Entry Accounting Engine & Banking)
- **Next Phase**: Phase 3 (Core Double-Entry Accounting Engine & Banking)

## Implemented in Phase 2
1. **Database Schema & Migrations**:
   - `db/migrations/002_masters_schema.sql`: Full DDL for `companies`, `financial_years` (with period locks), `ledger_groups`, `ledgers` (opening balances, balance types), `parties` (customers, suppliers, transporters), `bank_accounts`, `vehicles`, `transporters`, `uoms`, `materials` (stone grades 6/10/12/20/40mm, GSB, WMM, M-Sand, dust, diesel, consumables), `material_conversions`, and `tax_rates`.
   - Seeded default Chart of Accounts groups, standard GST tax rates (0%, 5%, 12%, 18%, 28%), UOMs, and default quarry stone products.
2. **Backend API Services & Endpoints**:
   - `CompanyService` & `CompanyController`: Company setup, active FY management, and strict period lock assertion.
   - `PartyService` & `PartyController`: Customer, Supplier, Transporter CRUD with Indian GSTIN validation regex (`^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$`), credit limit validation, and credit terms.
   - `MaterialService` & `MaterialController`: Crushing stone grades CRUD, unit conversion calculator using `Decimal.js` (Brass <-> CFT, m³ <-> CFT, Tonne <-> CFT based on bulk density).
   - `AccountsService` & `AccountsController`: General ledger management and Opening Balance Reconciliation Validator enforcing `sum(Debits) === sum(Credits)` and reporting out-of-balance differences.
3. **Frontend Desktop UI**:
   - Full Master Data screen with sub-tabs for Parties, Materials & Unit Conversion Calculator, Chart of Accounts with live opening trial balance check, and Company & Financial Period Lock toggle.
4. **Verification & Quality Gates**:
   - 35 automated tests passing across API and Desktop suites.
   - Clean builds for `@quarrybooks/shared`, `@quarrybooks/api`, and `@quarrybooks/desktop`.
