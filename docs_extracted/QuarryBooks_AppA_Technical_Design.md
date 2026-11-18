Technical Design Document

Application A — Architecture, database, APIs and deployment

Version 1.0  |  18 November 2026  |  Status: Draft for review

Source: Nova5 QuarryBooks SOW for Jetty Satyanarayana & Others (10 pages), Sections 2–5 and Annexure A. “SOW” means expressly scoped; “Proposed” means a development recommendation requiring approval.

1. Architecture and constraints

SOW architecture: Windows Electron/React 18/TypeScript desktop client → NestJS REST API on client-owned local server → PostgreSQL 16 Application A database. LAN supports multiple office users; desktop works without internet. App B is a separate installation, login and database. Mobile connectivity is a separate project component.

Proposed runtime: Electron renderer handles presentation; Electron main process manages windows and OS integration; NestJS owns business rules and database transactions. Never embed DB credentials in the desktop package.

2. Proposed repository structure

quarrybooks-app-a/  apps/desktop/ (Electron main, preload, React UI)  apps/api/ (NestJS modules, controllers, services)  packages/shared/ (DTOs/types/constants)  db/migrations/ (versioned SQL/ORM migrations)  docs/ (SRS, API contract, test cases)  scripts/ (backup, deployment, smoke tests)

3. Domain data model — proposed logical tables


| Area | Tables / important fields |

| --- | --- |

| Identity | users(id, username, password_hash, active), roles, permissions, user_roles, audit_events |

| Company & masters | companies, financial_years, ledger_groups, ledgers, parties, party_addresses, bank_accounts, vehicles, transporters, uoms, tax_rates |

| Accounting | vouchers(id,type,date,status), voucher_lines(voucher_id,ledger_id,debit,credit), allocations(voucher_id,bill_id,amount), bank_reconciliation, cheques |

| Sales | sales_invoices, sales_invoice_lines, delivery_challans, dispatches, dispatch_lines, customer_orders |

| Purchase | purchase_bills, purchase_lines, expense_vouchers, raw_material_inwards, weighbridge_slips |

| Inventory | materials, stock_locations, stock_movements, stock_counts, stock_adjustments, stock_valuation_layers |

| Production | production_runs, production_inputs, production_outputs, downtime_events |

| Stores | store_issues, store_issue_lines, machines, diesel_issues |

| Ops | alert_acknowledgements, app_settings, backup_history, session_devices |




Design rule (proposed): use immutable transaction IDs and document references; enforce foreign keys and unique invoice numbers per company/FY; decimal numeric for money and quantities, not floating point; timestamps in UTC with business-date fields as required.

4. Core posting logic

Purchase

Proposed workflow: Validate supplier/items/tax → save purchase bill → create balanced payable/expense or stock accounting voucher → create linked stock inward where applicable → commit as one database transaction.

Production

Proposed workflow: Validate stock availability → save run with inputs/outputs → write raw negative and finished positive stock movements → calculate yield/loss → commit atomically.

Sales/dispatch

Proposed workflow: Save invoice and balanced sales/tax/receivable voucher; save linked dispatch and decrement stock at the customer-approved trigger; enforce idempotency so invoice + dispatch cannot deduct twice.

Receipt/payment

Proposed workflow: Save bank voucher → allocate amount to selected bills → recalculate outstanding/advance → audit. Validate allocation ≤ available amount.

Corrections

Proposed workflow: Prefer controlled reversal/credit note/adjustment rather than silently overwriting posted financial records; exact cancellation workflow needs SRS approval.

5. API contracts — proposed examples


| Method/path | Purpose | Permission |

| --- | --- | --- |

| POST /auth/login | Login and issue short-lived session token | Public with rate limit |

| GET /dashboard | Role-filtered KPI snapshot | dashboard.view |

| GET/POST /masters/materials | List/create material | material.view/add |

| POST /purchases | Create purchase and posting | purchase.add |

| POST /production-runs | Post crushing run | production.add |

| POST /sales-invoices | Create GST invoice | sales.add |

| POST /dispatches | Dispatch linked stock | dispatch.add |

| POST /receipts | Receive and allocate payment | receipt.add |

| GET /outstanding?type=customer | Ageing and bill-wise balances | debtor.view |

| GET /reports/trial-balance | Financial report | report.financial.view |

| POST /stock-adjustments/{id}/approve | Approve stock correction | stock.approve |




Proposed: DTO validation, pagination, server-side permission checks, optimistic concurrency for edits, idempotency keys on posting endpoints, structured error responses. API endpoint names are not specified in SOW and need engineering approval.

6. Accounting and inventory invariants

Every posted voucher must balance: sum(debits) = sum(credits).

Outstanding = invoice/bill total − allocated settlements ± approved adjustments; advances remain separately traceable.

Stock by material/location = opening + inbound − outbound ± adjustments; production creates linked movements.

No duplicate posting on retry; stock and financial postings use database transactions.

Period lock enforced by backend, not only by disabled UI buttons.

Ageing based on approved due-date rules and a consistent business date.

7. Security, backups and operations

SOW: role/action-level access, bcrypt, TLS, AES-256 encryption, audit every create/edit/delete, automatic daily local backup, external drive copy and restore tested at go-live.

Proposed: store secrets in OS-protected server configuration; rotate credentials; secure Electron preload and context isolation; restrict navigation and IPC.

Proposed: API logs exclude passwords and sensitive tokens; audit actor, action, record ID, timestamp, before/after summary.

Proposed: schedule encrypted pg_dump; verify backup integrity and test restore in isolated database; document retention and recovery targets in SRS.

Proposed: installer signs and versions desktop app if certificates available; server deployment is separate from client installer.

8. Deployment plan

Client supplies main PC/server (recommended i5 12th gen/Ryzen 5, 16 GB, SSD + backup HDD, Windows 10/11 Pro, UPS), LAN and office PCs (i3+, 8 GB), printer, external backup drive. Install PostgreSQL and NestJS service on server, migrate App A schema, seed admin securely, configure firewall/LAN URL, install Electron Windows package on each office PC, verify print/PDF and daily backup.

9. Test plan

Unit tests: GST arithmetic, due dates, ageing, unit conversions, production yield, journal balancing.

Integration tests: purchases, production, dispatch, payments, stock adjustments and rollbacks.

Access tests: Billing Operator cannot edit posted bill; Store Keeper cannot view bank ledger; Auditor cannot mutate.

Concurrent users: two users post against same stock; avoid overselling and lost updates.

Recovery: server restart, internet outage (LAN still works), backup/restore and printer availability.

UAT: real customer sample invoices, masters, opening balances, sample crusher shift and bank statement.

10. Decisions to confirm before implementation

Database ORM/migration tool, tax engine rules, approved stock costing method, invoice numbering, journal reversals, offline LAN behavior under server outage (not guaranteed), audit/backup retention, exact SRS fields, and mobile API exposure. The SOW fixes the main stack but not these design choices.