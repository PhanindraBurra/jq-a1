Product Requirements Document

Application A — Official Accounting & Inventory | Stone Crushing Unit

Version 1.0  |  18 November 2026  |  Status: Draft for review

Source: Nova5 QuarryBooks SOW for Jetty Satyanarayana & Others (10 pages), Sections 2–5 and Annexure A. “SOW” means expressly scoped; “Proposed” means a development recommendation requiring approval.

1. Product purpose and boundaries

SOW: Windows desktop application used at the client premises for official accounting, GST sales/purchases, bank entries, customer/supplier outstanding, integrated inventory, crushing production and dispatch. The owner prioritizes visibility of overdue debtors and creditors. Application A has its own login and PostgreSQL database, physically separate from Application B.

Out of scope for this team: Application B cash ledger and mobile web frontend. The mobile team will need controlled interfaces to Application A, to be agreed at integration design. No native mobile apps.

2. Users and permissions


| Role | Core permissions (SOW) |

| --- | --- |

| Super Admin | Full rights; users, roles, period lock, approvals, backup/restore |

| Accountant | Masters add/edit, billing, purchases, bank, debtors/creditors, reports; post-save editing configurable |

| Billing Operator | Sales add/print, customer dues view, sales reports; no post-save edits |

| Store / Inventory Keeper | Material masters, inward, dispatch entries, inventory/production, stock reports; no post-save edits |

| Auditor | View only; exact screen visibility to be confirmed |




SOW: Permissions are screen/action-level (view/add/edit/delete/approve/print/export); Application A roles can be configured by Super Admin.

3. Functional requirements and acceptance checks

A01 Dashboard

SOW requirement: Show today’s sales, collections, payments, bank balances, cash-in-hand, stock, production and overdue summaries.

Acceptance check (proposed): Authorized user sees totals consistent with posted transactions and role access.

A02 Company & Masters

SOW requirement: Company, FY, chart of accounts, ledgers, customers, suppliers, transporters, vehicles, bank accounts, GST rates, units (Tonne/CFT/Brass/m³/Load), opening balances.

Acceptance check (proposed): Master entries can be saved, searched and selected in transactions; opening balances reconcile.

A03 Sales Billing & Dispatch

SOW requirement: GST invoice, delivery challan, size/grade, units/rate, vehicle, driver, transporter, delivery site, freight/loading, credit/advance sale, e-Way Bill-ready export.

Acceptance check (proposed): Posted invoice updates sales ledger and receivable; linked dispatch updates finished stock without double deduction.

A04 Purchases & Expenses

SOW requirement: Boulders, diesel, spares, consumables, service bills, TDS fields, expense heads and vouchers.

Acceptance check (proposed): Purchase is traceable to supplier and ledger; stock inward linked appropriately.

A05 Bank & Vouchers

SOW requirement: Bank receipts/payments, contra, journals, cheque/NEFT/RTGS/UPI references, PDC, cheque bounce, multi-bank BRS.

Acceptance check (proposed): Voucher balances and references are auditable; BRS reconciles bank entries.

A06 Debtors

SOW requirement: Bill-by-bill dues, due dates, credit days/limits, 0–30/31–60/61–90/90+ ageing, receipt allocation, advances/on-account.

Acceptance check (proposed): Partial receipt reduces selected bill balance and ageing correctly.

A07 Creditors

SOW requirement: Supplier bill dues, ageing, payment allocation, advances and due-this-week planner.

Acceptance check (proposed): Partial payment updates bill and supplier outstanding correctly.

A08 Overdue Alerts

SOW requirement: Login/interval pop-up, overdue filters, drill-down, snooze/acknowledge, credit-limit warning at billing.

Acceptance check (proposed): Overdue bill appears using configured due date and disappears/recalculates after settlement.

A09 GST & Statutory

SOW requirement: Sales/purchase registers, HSN-wise GSTR-1/GSTR-3B-ready summaries, tax ledger, TDS register; filing excluded.

Acceptance check (proposed): Reports reconcile to source invoices and tax ledger; export works.

A10 Financial Reports

SOW requirement: Day Book, Cash Book, Bank Book, Ledger, Trial Balance, P&L, Balance Sheet, party statements, sales/purchase analyses; print/PDF/Excel.

Acceptance check (proposed): Totals match posted ledger entries; filters and exports preserve amounts.

A11 Material Master

SOW requirement: Raw stone; aggregates 6/10/12/20/40mm; GSB, WMM, M-Sand, P-Sand, dust; stores, HSN, grade, units, conversion, min level and rate.

Acceptance check (proposed): Products have valid units and stock rules; conversions use approved factors.

A12 Raw Material Inward

SOW requirement: Own quarry/purchased boulders, supplier, vehicle, trips, weighbridge slip, gross/tare/net, royalty/permit, rate.

Acceptance check (proposed): Net weight validated; inward increases raw stock once.

A13 Crushing Production

SOW requirement: Shift/day input, outputs per grade, yield %, process loss, running hours and downtime reasons.

Acceptance check (proposed): Production consumes raw stock and adds finished stock atomically; yield alert uses approved threshold.

A14 Finished Stock & Dispatch

SOW requirement: Stock by yard/stockpile, movements, value, outward against invoice/challan, vehicle/load/weighbridge and pending delivery.

Acceptance check (proposed): Stock ledger reconciles by location; transfer does not change company total.

A15 Stores & Consumables

SOW requirement: Inward, issue to machine/vehicle/department, diesel per vehicle/machine, consumption per hour/trip, breakdown spares.

Acceptance check (proposed): Issue reduces stores stock and records destination.

A16 Stock Verification

SOW requirement: Physical counts, shortage/excess adjustment with reason and Super Admin approval.

Acceptance check (proposed): Unapproved adjustment cannot affect official balance.

A17 Inventory Reports

SOW requirement: Stock summary, item ledger, daily stock, production/inward/dispatch registers, vehicle trips, diesel, ageing, FIFO/weighted-average valuation.

Acceptance check (proposed): Stock reports reconcile to stock movements and selected valuation policy.

A18 Audit & Backup

SOW requirement: Period lock, edit restrictions, audit trail, user log, encrypted DB/backups, daily backup, external copy and admin restore.

Acceptance check (proposed): Unauthorized edit blocked; restore tested on sample backup.

4. End-to-end business scenarios

Purchase raw boulders → supplier payable and raw-material stock increase.

Crush raw stone → raw stock decrease; graded finished stock increase; production loss recorded.

Issue GST invoice and dispatch → sales/receivable created; finished stock reduced exactly once.

Receive customer bank payment → allocated invoice balance and customer ageing decrease; bank ledger increases.

Pay supplier → bill-wise payable decreases; bank ledger decreases.

Physical stock correction → reason and Super Admin approval → auditable adjustment.

5. Non-functional requirements

SOW: Windows 10/11 desktop, keyboard-friendly entry, local server/LAN; desktop continues without internet.

SOW: Electron + React 18 + TypeScript, NestJS REST backend, PostgreSQL 16; secure authentication and RBAC.

SOW: bcrypt passwords, AES-256 database/backup encryption, TLS, create/edit/delete audit trail, scheduled encrypted pg_dump and external copy.

Proposed: transactional consistency for inventory and ledger postings, clear error messages, pagination and searchable registers.

Proposed: no direct database connection from Electron renderer; all access through authenticated APIs.

6. Explicit exclusions

Native apps, live weighbridge/CCTV/GPS/RFID, automated SMS/WhatsApp Business API, Tally integration beyond Excel masters/opening balances, payroll/HR/attendance, royalty portal integration, statutory filing, historical back-entry beyond opening balances, hardware and network costs.

7. Customer decisions / unresolved requirements

Approve invoice/challan samples, field names, number sequences, tax rounding and HSN/GST treatment.

Confirm material conversion factors, stock valuation choice (FIFO or weighted average), yield tolerance and negative-stock policy.

Confirm when stock is decremented: invoice, dispatch or linked dispatch completion; avoid double posting.

Confirm approval/edit/cancel/reversal rules and period close behavior.

Confirm opening balances and migration format, role-level report visibility and audit retention.

Resolve SOW inconsistencies: cover SOW JS-009 vs page footers JS-001; quotation JS-009 vs JS-001; duration described as 15 weeks and 7 weeks.

Confirm integration API boundary for Super Admin mobile access without linking App A and App B databases.

8. Release and sign-off

Suggested increments: foundation/masters → purchasing/accounting → production/stock → sales/receivables → GST/reports → security/UAT/deployment. This is a proposed build order, not a replacement for the quotation timeline. Sign off a field-level SRS before implementing disputed workflows.