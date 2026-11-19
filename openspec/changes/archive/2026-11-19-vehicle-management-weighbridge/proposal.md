## Why

Commercial stone crushing quarries operate across diverse operational environments: some maintain heavy on-site electronic weighbridges (gross minus tare), some rely on nearby external certified weighbridges with physical weigh slips, and smaller pit operations record approved volumetric (Brass/CFT) or manual metric tonne quantities. Currently, QuarryBooks Application A lacks unified gate access control, vehicle master records, driver logs, gate pass validation, and configurable weighbridge modes. This creates operational friction, risk of unauthorized vehicular exit, and inventory reconciliation gaps between gate arrivals, weighments, and final sales dispatch.

Introducing a unified **Vehicle Management, Gate Operations, Material Inward/Outward, and Configurable Weighbridge Module** empowers quarry operators to track every vehicle from arrival through weighment, loading/unloading, inventory posting, and authorized gate exit, while adhering strictly to financial, inventory, and OWASP security controls.

## What Changes

- **Dedicated Navigation Section**: Add "Vehicle & Gate Operations" to the desktop shell sidebar featuring Vehicle Dashboard, Vehicle Master, Driver Master, Gate Entry Register, Gate Exit Register, and Trip History.
- **Configurable Weighbridge Modes (Admin Settings)**: Add selectable weighbridge modes in Administration:
  - **Mode A (On-Site Weighbridge)**: Electronic gross and tare weighments with automated net weight calculation (`Net = Gross - Tare`) and slip generation.
  - **Mode B (External Weighbridge)**: Recording external weighbridge name, slip reference, gross/tare weights, and verification checks.
  - **Mode C (No Weighbridge / Manual Quantity)**: Manual entry of volumetric brass, cubic feet, or approved metric tonnes with explicit manual labeling and approval controls.
- **Vehicle & Driver Masters**: Authorized registry for vehicle numbers, vehicle types (tippers, multi-axle trucks, trailers), ownership (own, hired, customer, supplier), reference tare weights, driver details, and contact numbers.
- **Gate Entry & Exit Control**: Idempotent gate entry recording with unique gate numbers, entry timestamps, trip purposes, driver/vehicle capture, loading/unloading status, and prevention of unauthorized gate exit.
- **Material Inward & Outward Workflows**:
  - Inward raw boulder / quarry material linking Gate Entry → Weighment/Manual Quantity → Stockpile receipt → Gate Exit.
  - Outward finished aggregate dispatch linking Sales Order / Invoice → Delivery Challan → Weighment/Manual Quantity → Authorized Gate Pass → Gate Exit.
- **Printable Gate Passes & Reports**: Official printable PDF/paper Gate Passes (Entry, Inward Weighment, Dispatch Gate Pass) and comprehensive analytical reports (Vehicle Turnaround Time, Daily Inward/Outward, Discrepancies, and Operator Activity).

## Capabilities

### New Capabilities
- `vehicle-and-gate-operations`: Dedicated module for vehicle tracking, driver profiles, gate entry logging, gate exit clearance, and detailed trip history registers.
- `configurable-weighbridge`: Administration settings and runtime engines supporting Mode A (On-Site), Mode B (External), and Mode C (Manual Quantity) operations with immutable historical trip preservation.
- `gate-inward-outward-integration`: End-to-end integration linking gate entries, material weighments, purchase inward slips, and sales dispatch challans with atomic stock ledger postings.
- `vehicle-operational-reporting`: Operational reports for vehicle turnaround, daily inward/outward summaries, operator audit trails, and printable gate pass generation.

### Modified Capabilities
- `operational-workflows-ui`: Update inward slip entry and dispatch challan requirements to support configurable weighbridge modes (On-site, External, Manual) and vehicle trip gate linkage.
- `administration-workspace`: Update to include Vehicle & Weighbridge configuration settings under Administration.

## Impact

- **Shared Contracts (`packages/shared`)**: New interfaces, enums, and DTOs for `VehicleDto`, `DriverDto`, `GateEntryDto`, `GateExitDto`, `WeighbridgeMode`, `WeighmentTicketDto`, `VehicleSettingsDto`, and reporting structures.
- **API Backend (`apps/api`)**: New `vehicles` module (`VehiclesController`, `VehiclesService`), `weighbridge` module (`WeighbridgeController`, `WeighbridgeService`), extended `InventoryService` and `SalesService` for gate pass linking and atomic stock movement.
- **Desktop Frontend (`apps/desktop`)**: New `VehicleView.tsx` with sub-tabs (Dashboard, Gate Entry, Gate Exit, Trips, Vehicles, Drivers), new Weighbridge settings panel in `AdminView.tsx`, printable Gate Pass modal components, and updated sidebar routing.
- **Database & Integrity**: Atomic state transitions for vehicle movements, duplicate entry prevention, credit limit checks before gate clearance, and full audit logging for configuration updates.
