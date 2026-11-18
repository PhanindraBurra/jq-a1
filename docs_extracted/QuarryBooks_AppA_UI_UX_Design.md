UI / UX Design Document

Application A — Windows desktop screen specification

Version 1.0  |  18 November 2026  |  Status: Draft for review

Source: Nova5 QuarryBooks SOW for Jetty Satyanarayana & Others (10 pages), Sections 2–5 and Annexure A. “SOW” means expressly scoped; “Proposed” means a development recommendation requiring approval.

1. Design objective

Proposed UI: professional keyboard-friendly Windows desktop application for accountants, billing operators and store staff. The SOW requires modules and workflows but does not prescribe colors, typography or wireframes. All screen layouts below are recommendations pending SRS/UI sign-off.

2. Desktop layout and visual system

Target desktop canvas: 1366×768 minimum design reference (proposed; test smaller resolutions).

Persistent left navigation; top bar with company/FY, user, notifications and connection status; main content with title, filters, actions and data table.

Suggested palette: navy #142F52, blue #2162A5, white #FFFFFF, light gray #F4F7FA, danger red #C83A3A; high contrast and readable text.

Suggested type: Segoe UI or Aptos, 13–14 px body, 20–24 px screen heading.

Data-entry pattern: tab order, Enter-to-next field where safe, searchable dropdowns, explicit Save/Save & Print/Cancel, confirmation for irreversible actions.

3. Navigation sitemap

DashboardMasters → Company, Financial Year, Customers, Suppliers, Ledgers, Materials, Vehicles, Transporters, Banks, Units, GST RatesPurchases → Purchase Bills, Raw Material Inward, ExpensesProduction → Crushing Entry, Production RegisterSales & Dispatch → Sales Invoices, Delivery Challans, Dispatch RegisterInventory → Stock Summary, Transfers, Stores Issue, Stock Verification, Stock AdjustmentsAccounts → Bank Receipts, Bank Payments, Contra, Journal, PDC, Bank ReconciliationOutstanding → Debtors, Creditors, Overdue AlertsGST & Reports → Tax Registers, Financial Reports, Inventory ReportsAdministration → Users/Roles, Period Lock, Audit Log, Backup/Restore

4. Screen-by-screen designs

Login

Main content (proposed): Username, password, company context if required; sign-in; validation, inactive user and lockout messages.

Behavior/validation: Role-specific landing dashboard; no shared App B login.

Dashboard

Main content (proposed): KPI cards for sales/collections/payments/banks/cash, production/stock, overdue tables, quick actions.

Behavior/validation: Filters by date/FY; role-specific visibility; alert popup on login.

Customer / Supplier Master

Main content (proposed): Party code, name, GSTIN, contact, address, credit days/limit, opening balance; list/search/edit.

Behavior/validation: Required fields and GSTIN format validation as approved.

Material Master

Main content (proposed): Category, name, grade/size, HSN, base unit, conversions, min stock, rate; item list.

Behavior/validation: Units and conversions validated; cannot silently change historical quantities.

Purchase Bill

Main content (proposed): Supplier, bill/date, items, qty/unit/rate, tax, totals, expenses, payment terms; save/print.

Behavior/validation: Post purchase and related ledger; separate inward link if required.

Raw Material Inward

Main content (proposed): Source, supplier, vehicle, trips, weighbridge slip, gross/tare/net, permit, rate, location.

Behavior/validation: Net weight computed; duplicate slip warning.

Crushing Production

Main content (proposed): Shift/date, input material/qty, outputs by grade, yield, loss, hours, downtime.

Behavior/validation: Show computed totals before posting; flag abnormal yield.

Sales Invoice

Main content (proposed): Customer, invoice date/no, item/grade, qty/unit/rate, GST, vehicle, driver, site, freight/loading, totals.

Behavior/validation: Preview GST invoice; check credit limit and approved stock rule.

Dispatch / Challan

Main content (proposed): Invoice/order reference, material, dispatched qty, vehicle, driver, weighbridge, location, pending qty.

Behavior/validation: Prevent dispatch beyond approved pending quantity.

Bank Receipt / Payment

Main content (proposed): Date, bank, party, amount, method/reference, bill allocation grid, notes.

Behavior/validation: Allocation total cannot exceed transaction amount; show remaining advance.

Debtors / Creditors

Main content (proposed): Party summary, bill number/date/due date, ageing buckets, balance, filters, statement export.

Behavior/validation: Drill into bill and allocations; overdue highlighting.

Inventory & Stores

Main content (proposed): Stock by location, movement history, stock transfers, diesel/spares issue and reorder status.

Behavior/validation: Show opening, inward, outward, closing and valuation.

Reports

Main content (proposed): Report selector, date/party/material filters, preview, print, PDF, Excel.

Behavior/validation: Report totals reconcile to ledger/stock movements.

Users / Roles / Audit

Main content (proposed): User list, role matrix, rights checkboxes, activity log, period lock, backup actions.

Behavior/validation: Only authorized Super Admin actions enabled.

5. Example wireframe — Dashboard

[Sidebar]  Dashboard | Masters | Purchases | Production | Sales | Inventory | Accounts | Reports[Topbar]  Jetty Satyanarayana & Others  |  FY 2026–27  |  Notifications  |  User[Cards]  Today Sales | Collections | Receivables | Payables[Main left]  Overdue customer/supplier bills with days overdue[Main right]  Finished stock by material and stockpile[Bottom]  Quick actions: New Purchase | Crushing Entry | Sales Invoice | Receipt | Reports

6. Example wireframe — Sales invoice

[Header] Invoice No | Date | Customer | GSTIN | Due Date[Line grid] Material | Grade | Qty | UOM | Rate | Tax % | Line Total[Transport] Vehicle | Driver | Transporter | Delivery Site | Freight | Loading[Totals] Taxable Value | GST | Charges | Grand Total | Paid/Advance | Balance[Actions] Save Draft | Post | Print | Cancel (permission controlled)

7. Interaction, error and empty states

Mandatory field errors beside the field, plus a top-level summary when save fails.

Draft vs posted status visually clear; posted financial edits restricted by role/period.

Confirmation dialogs for approval, reversal, restore and stock adjustments.

Empty states explain next action (“No invoices found — change filters or create invoice”).

Network/server disconnected state must block unsafe posting and allow safe retry; do not promise offline transactions without an approved sync design.

Overdue pop-up supports filters, drill-down and snooze/acknowledge; credit-limit warning at billing.

8. Accessibility and usability QA

Keyboard access for all main forms, visible focus state, sensible tab order.

Readable numeric columns, right-aligned amounts, consistent ₹ and units; show currency and quantity precision.

Do not convey overdue status by color alone; include text/days.

Test print previews for GST invoices/challans and report export.

Role-based menu hiding plus backend enforcement; UI hiding alone is insufficient.

9. Approval checklist

Client signs off navigation, screen field list and sample invoice/challan printouts.

Client confirms required/optional fields, defaults, validations, keyboard shortcuts and terminology.

Client confirms ageing pop-up behavior, stock screens and material units.

Developer verifies screenshots against approved SRS before implementing all forms.