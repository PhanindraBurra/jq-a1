# Implementation Tasks: Vehicle Management, Gate Operations & Configurable Weighbridge

## 1. Shared Contracts & Data Models (`packages/shared`)

- [x] 1.1 Define vehicle, driver, and gate entry/exit enums (`VehicleCategory`, `VehicleOwnership`, `TripDirection`, `TripPurpose`, `TripStatus`, `WeighbridgeMode`) in `packages/shared/src/vehicles.ts` and verify export compilation
- [x] 1.2 Define DTOs and interfaces for `VehicleDto`, `DriverDto`, `GateEntryDto`, `GateExitDto`, `WeighmentTicketDto`, `VehicleSettingsDto`, and reporting structures in `packages/shared/src/` and verify clean build with `npm run build:shared`

## 2. Vehicle & Driver Backend Management (`apps/api`)

- [x] 2.1 Implement `VehiclesService` and `VehiclesController` in `apps/api/src/modules/vehicles/` supporting Vehicle Master CRUD, search, and validation and verify with unit tests
- [x] 2.2 Implement Driver Master CRUD with privacy controls in `apps/api/src/modules/vehicles/` and verify registration with unit tests
- [x] 2.3 Implement Gate Entry registration with duplicate active-entry prevention and verify that a vehicle cannot enter twice concurrently
- [x] 2.4 Implement Gate Exit release checks requiring verified weighment/quantity and gate pass approval, and verify unauthorized exit attempts are blocked

## 3. Configurable Weighbridge Engine & Strategy Pattern (`apps/api`)

- [x] 3.1 Implement `WeighbridgeService` and `WeighbridgeController` supporting Mode A (On-Site Weighbridge Gross - Tare = Net) with fixed-point decimal arithmetic and verify calculation test suite
- [x] 3.2 Implement Mode B (External Weighbridge Slip recording and validation) and Mode C (Manual volumetric Brass/CFT/MT declaration with approval) and verify mode isolation
- [x] 3.3 Add Vehicle & Weighbridge configuration settings to `CompanyService` with RBAC authorization (`ADMIN` only) and immutable audit logging, and verify setting changes do not alter historical trips

## 4. Inward & Outward Workflow Integration (`apps/api`)

- [x] 4.1 Link Gate Entry and Weighment/Manual Quantity to Raw Boulder Inward slips in `InventoryService` and verify stock increases atomically exactly once
- [x] 4.2 Link Gate Exit and Weighment/Manual Quantity to Finished Aggregate Sales Delivery Challans, enforce customer credit limits and stockpile sufficiency, and verify atomic stock deduction
- [x] 4.3 Implement trip cancellation compensation workflow to reverse stock deductions if a loaded vehicle trip is aborted before gate exit and verify with unit tests

## 5. Vehicle & Gate Operations UI Module (`apps/desktop`)

- [x] 5.1 Create `VehicleView.tsx` and sub-components (`VehicleDashboard`, `GateEntryTab`, `GateExitTab`, `TripHistoryTab`, `VehicleMasterTab`, `DriverMasterTab`) in `apps/desktop/src/renderer/src/modules/vehicles/` adhering to Charcoal (`#1A1A1A`) and Gold (`#F5B400`) design system
- [x] 5.2 Implement live operational KPI cards (Vehicles Inside, Today's Inward/Outward, Pending Weighments, Turnaround Time) bound to backend aggregates
- [x] 5.3 Implement Gate Entry and Gate Exit interactive forms with vehicle/driver selectors and validation feedback
- [x] 5.4 Mount "Vehicle & Gate Operations" navigation in `Sidebar.tsx` and `App.tsx` and verify route rendering in `renderer-routes.spec.ts`

## 6. Weighbridge Settings, Gate Passes & Printable Documents (`apps/desktop`)

- [x] 6.1 Add "Weighbridge Settings" tab to `AdminView.tsx` allowing administrators to toggle Mode A, Mode B, and Mode C with prompt confirmations
- [x] 6.2 Implement printable Gate Pass modal (`GatePassModal.tsx`) with PDF generation, desktop print preview, QR/barcode markers, and official signatures
- [x] 6.3 Implement Weighment Ticket slip preview for Mode A and Mode B supporting direct receipt printing

## 7. Operational Reporting & Analytics (`apps/api` + `apps/desktop`)

- [x] 7.1 Implement backend report endpoints for Daily Vehicle Inward/Outward, Turnaround Time analysis, Quantity Discrepancies, and Operator Activity in `reports.service.ts`
- [x] 7.2 Implement Vehicle Reports view with date filters, export to CSV, and turnaround duration threshold warnings
- [x] 7.3 Implement trip timeline modal in `TripHistoryTab` visualizing complete vehicle lifecycle from gate entry to gate exit

## 8. Verification & Packaging

- [x] 8.1 Write comprehensive integration tests covering all 3 weighbridge modes, duplicate gate prevention, and inward/outward inventory reconciliation
- [x] 8.2 Run full automated regression test suite (`npm test`) across API and Desktop workspaces and verify 100% pass rate
- [x] 8.3 Package production Windows desktop installer (`npm --workspace=apps/desktop run package:win`) and verify executable binary generation
