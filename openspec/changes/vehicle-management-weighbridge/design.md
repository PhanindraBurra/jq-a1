## Context

See `proposal.md` for background and operational motivation.

QuarryBooks Application A is an on-premises Windows desktop ERP built with Electron, React, TypeScript, and a modular NestJS backend. Core business domains (Masters, Inventory, Purchases, Production, Sales, and Accounting) currently utilize `@quarrybooks/shared` contracts, `decimal.js` for fixed-point math, and atomic state transitions with RBAC and immutable audit trails.

The existing weighbridge inward slip entry (`/api/inventory/inwards`) supports basic gross/tare entry for boulder purchases, but does not provide vehicle registration, driver management, gate entry/exit logging, turnaround analytics, or support for external weighbridges or manual volumetric quarry operations.

## Goals / Non-Goals

**Goals:**
- Implement a dedicated **Vehicle & Gate Operations** workspace with 6 core operational views: Vehicle Dashboard, Gate Entry Register, Gate Exit Register, Trip History, Vehicle Master, and Driver Master.
- Provide a configurable weighbridge architecture with 3 administrator-selectable modes:
  - **Mode A (On-Site Weighbridge)**: Electronic indicator gross and tare weighments with automated net weight calculation (`Net = Gross - Tare`).
  - **Mode B (External Weighbridge)**: Slip validation, vendor name, slip number, and manual verification check.
  - **Mode C (No Weighbridge / Manual Quantity)**: Manual volumetric (Brass/CFT) and approved MT entry with supervisor approval workflow.
- Integrate gate movements seamlessly with Purchases (raw material receipt) and Sales (aggregate dispatch challans) with atomic inventory updates occurring exactly once.
- Prevent duplicate active gate entries and unauthorized vehicular exits.
- Provide official printable PDF and print-preview Gate Passes with security markers.
- Deliver comprehensive vehicle turnaround, daily inward/outward registers, and operator audit reports.
- Adhere strictly to the approved Charcoal (`#1A1A1A`), Graphite, and Gold (`#F5B400`) desktop design system.

**Non-Goals:**
- Direct physical hardware RS-232 / COM port serial indicator communication without certified vendor hardware specs (software interfaces will accept indicator readings manually and provide an extensible hook for future hardware integration).
- Integration with Application B (Cash Ledger), which remains physically isolated.
- Automatic license plate recognition (ALPR) cameras or RFID barrier boom arms (manual operator confirmation at gate is the contractual scope baseline).

## Decisions

### 1. Data Modeling and Modular Domain Isolation
- **Shared Types (`packages/shared`)**: Define `VehicleDto`, `DriverDto`, `GateEntryDto`, `GateExitDto`, `WeighmentTicketDto`, `VehicleSettingsDto`, and enum `WeighbridgeMode` (`ON_SITE`, `EXTERNAL`, `MANUAL`).
- **Backend Modules**:
  - `apps/api/src/modules/vehicles/`: Manages vehicle registry, driver profiles, gate entry logs, and gate exit releases.
  - `apps/api/src/modules/weighbridge/`: Manages weighment tickets, mode calculations, external slip records, and manual quantity approvals.
- *Alternative Considered*: Overloading the existing `inventory.service.ts` with vehicle and gate logic. Rejected to avoid monolithic coupling; inventory should only receive clean, verified material movements.

### 2. Vehicle Trip State Machine
Vehicular gate movements follow a strict deterministic finite state machine:
```
[ARRIVAL]
   │
   ▼
[GATE_ENTERED] (Active Trip Opened; Vehicle marked INSIDE)
   │
   ├── Inward Movement:
   │     [FIRST_WEIGHMENT: Gross (or Empty Tare)] ──> [UNLOADING] ──> [SECOND_WEIGHMENT: Tare] ──> [INWARD_APPROVED]
   │
   └── Outward Movement:
         [FIRST_WEIGHMENT: Tare] ──> [LOADING] ──> [SECOND_WEIGHMENT: Gross] ──> [DISPATCH_APPROVED]
   │
   ▼
[GATE_PASS_ISSUED] (Printable Gate Pass generated)
   │
   ▼
[GATE_EXITED] (Exit confirmed; Vehicle marked OUTSIDE; Trip CLOSED)
```
- A vehicle with an active trip in status `GATE_ENTERED`, `IN_PROGRESS`, or `GATE_PASS_ISSUED` cannot create another gate entry until marked `GATE_EXITED` or explicitly `CANCELLED` by an authorized supervisor.

### 3. Configurable Weighbridge Strategy Pattern
- The calculation engine abstracts weighment processing behind a unified interface:
  - `calculateNetWeight(gross, tare)` for Mode A: `new Decimal(gross).minus(tare).toFixed(2)`.
  - `validateExternalSlip(slipDetails)` for Mode B: records vendor, slip number, tare, gross, and net without fabricating sensor readings.
  - `convertVolumetricOrManual(qty, uom, basis)` for Mode C: converts Brass (1 Brass = 100 CFT = 4.00 MT) and marks entry as `MANUALLY_DECLARED`.
- Changing the company setting updates the company configuration in PostgreSQL and audit logs the action; existing historical tickets retain their original immutable mode and calculations.

### 4. Atomic Inventory Integration & Duplicate Prevention
- **Material Inward**: Inward receipt triggers an atomic stock increment (`movementType: PURCHASE_INWARD`) and links to the gate trip and purchase bill.
- **Material Outward**: Dispatch verification checks customer credit limit and stockpile availability. Deduction occurs atomically (`movementType: SALES_DISPATCH`) exactly once when the delivery challan / gate pass is approved.
- Idempotency tokens on gate actions prevent duplicate stock postings if an operator double-clicks or retries after network hiccups.

### 5. UI Architecture and Enterprise Visual Design
- Create `apps/desktop/src/renderer/src/modules/vehicles/VehicleView.tsx` with sub-tab navigation:
  1. *Dashboard*: Real-time operational KPIs (Inside Quarry, Today's Inward, Today's Outward, Turnaround Time, Pending Weighments) with SVG charts.
  2. *Gate Entry*: Interactive form for logging vehicle arrivals with driver auto-complete, trip purpose, and vehicle validation.
  3. *Gate Exit*: Clearance queue showing loaded/weighed vehicles awaiting gate release with one-click gate pass inspection.
  4. *Trip History*: Comprehensive data table with multi-parameter filtering, date ranges, status filters, and timeline inspection modal.
  5. *Vehicles*: Fleet master management with vehicle category, capacity, and reference tare.
  6. *Drivers*: Driver directory with phone and licence management.
- Update `AdminView.tsx` with a new "Weighbridge Settings" tab allowing Super Admin to switch modes (Mode A, B, C) and set operational thresholds.
- Styling strictly adheres to `#1A1A1A` Charcoal, `#F5B400` Gold, and `#F5F5F5` Canvas.

## Risks / Trade-offs

- **[Risk 1: Accidental tare weight substitution]** Operator might mistakenly assume the registered vehicle default reference tare is an approved electronic weighment.
  - *Mitigation*: The reference tare is explicitly labeled as non-binding reference only; weighbridge forms require an actual weighment ticket or external slip.
- **[Risk 2: Setting change mid-trip]** An administrator changes weighbridge mode from Mode A to Mode C while vehicles are inside the quarry.
  - *Mitigation*: The trip snapshot captures the `measurementMode` active at the moment of gate entry. The trip lifecycle concludes using its entry mode.
- **[Risk 3: Unbalanced inventory on cancelled trips]** A vehicle loads material, deducts stock, but the trip is aborted at the gate.
  - *Mitigation*: Gate exit cancellation requires managerial authorization and executes a compensatory reversal transaction (`movementType: DISPATCH_REVERSAL`) restoring stockpile balance.

## Migration & Rollback Plan

1. Schema and shared types are non-destructive and backward compatible with existing inward slips and delivery challans.
2. Default weighbridge mode defaults to `ON_SITE` (Mode A) matching current operations.
3. Rollback can be performed cleanly by reverting frontend routing and keeping backend endpoints dormant without data loss.
