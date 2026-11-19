# Change Proposal: quarry-inventory-procurement-stores

## Why

QuarryBooks Application A currently manages operational weighbridge movements, vehicle gate passes, crushing production postings, and sales invoicing. However, quarry sites require an end-to-end, enterprise-grade inventory, procurement, and stores management system to control the entire lifecycle of raw stone boulders, finished aggregates, machinery spares (jaw plates, mantles, rollers), high-value diesel/lubricants, and workshop consumables. 

Without a structured procurement and stores tracking engine, crushing plants suffer from unauthorized material consumption, crusher downtime due to missing critical spares, untracked fuel shrinkage, and inaccurate balance sheet inventory valuations. Implementing this comprehensive module directly within Application A brings procurement discipline, prevents stock double-postings, enforces two-stage stock count approvals, and reconciles stores valuation with financial ledgers.

## What Changes

- **Item & Material Master**: Centralized multi-category catalog (Raw Materials, Finished Aggregates, Fuels/Lubricants, Crusher & Screen Spares, Conveyor Spares, Electrical/Mechanical, Workshop Supplies) with duplicate code prevention, alternate UOM conversions, machine compatibility matrices, and min/max/safety thresholds.
- **Material Indents & Purchase Requisitions (PR/IND)**: Departmental requisition lifecycle (Draft → Submit → Review → Approve/Reject) linked to machines and cost centers without premature physical stock movements.
- **Purchase Order (PO) Management**: Vendor purchase orders with multi-line items, HSN/GST tax calculations, freight terms, approval workflows, and outstanding partial delivery tracking.
- **Goods Receipt Notes (GRN) & Purchase Returns (PRN)**: Formal goods inward inspection, accepted vs rejected quantity quarantine, weighbridge slip/ticket linkage, partial receipts, and vendor return vouchers.
- **Material Issue Notes (MIN/MIV)**: Controlled stores issuance to cost centers (crusher, screens, conveyors, tippers, workshop, maintenance) with machine-level consumption tracking.
- **Stock Transfers (STN) & Material Dispatch Notes (MDN)**: Internal yard-to-bin transfers, multi-stockpile tracking, and single-posting dispatch integration aligned with gate passes.
- **Diesel & Lubricant Management**: Fuel tank dip readings, fuel receipts, vehicle/equipment fuel issues with meter/hour tracking, consumption variance alerts, and reconciliation.
- **Machinery Spare Parts Tracking**: Criticality tagging for crusher and screening spares (mantles, concaves, jaw plates, bearings, idlers) to prevent plant shutdown.
- **Low Stock & Reorder Alert Engine**: Multi-tier alert classification (Adequate, Low Stock, Critical, Out of Stock, Excess Stock) with one-click draft PR/PO generation and lead-time tracking.
- **Physical Stock Verification & Adjustments (SAN)**: Two-stage physical count verification, variance calculation, and auditable adjustment vouchers with period-lock enforcement.
- **Stock Ledger & Financial Valuation**: FIFO and Weighted Average cost valuation with decimal-safe calculations and financial ledger reconciliation.
- **19-View Modern Inventory Workspace**: Enterprise charcoal/gold UI redesign with compact KPI ribbon, document registers, printable vouchers, and multi-format exports (PDF/Excel).

## Capabilities

### New Capabilities
- `material-master-catalog`: Comprehensive material master, category hierarchy, alternate UOM conversion factors, machine compatibility mapping, and reorder parameter maintenance.
- `procurement-indents-orders`: Purchase Requisition (PR/IND) authoring and approvals, PO creation, multi-tier tax/freight rules, and partial receipt tracking.
- `goods-receipt-and-returns`: Goods Receipt Note (GRN) workflow, quality inspection, accepted/rejected disposition, weighbridge integration, and Purchase Returns (PRN).
- `stores-issue-and-transfers`: Material Issue Notes (MIN) to cost centers, machine-wise spare consumption, and multi-location Stock Transfer Notes (STN).
- `diesel-lubricants-management`: Fuel storage tank balance monitoring, pump issues to machinery/tippers with meter readings, and variance analysis.
- `stockpile-valuation-reorder`: Physical stockpile balances, FIFO/Weighted Average stock valuation, automated reorder alerts, and two-stage physical verification adjustments (SAN).
- `inventory-reporting-workspace`: 19-subview desktop reporting suite with item ledgers, movement registers, consumption analytics, print layouts, and export capabilities.

### Modified Capabilities
- `operational-workflows-ui`: Redesigning the Inventory workspace navigation to support the 19 subviews, document registers, and approval dashboards.
- `gate-inward-outward-integration`: Integrating GRN and Material Dispatch Notes with gate passes and weighbridge tickets ensuring idempotent, single-event inventory deductions.

## Impact

- **Backend API (`apps/api`)**:
  - New entities: `MaterialItem`, `MaterialCategory`, `PurchaseRequisition`, `PurchaseRequisitionItem`, `PurchaseOrder`, `PurchaseOrderItem`, `GoodsReceiptNote`, `GoodsReceiptItem`, `MaterialIssueNote`, `MaterialIssueItem`, `StockTransferNote`, `StockTransferItem`, `StockAdjustmentNote`, `DieselDispenseLog`, `EquipmentMaster`.
  - New modules and controllers: `ProcurementModule`, `StoresModule`, `FuelModule`, `AlertsModule`.
  - Service extensions: `InventoryService`, `PurchasesService`, `AccountsService`, `AuditService`.
- **Desktop Frontend (`apps/desktop`)**:
  - Redesigned `InventoryView.tsx` with 19 subviews, tab navigation, document forms, approval modals, and alert badges.
  - New UI dialogs: `ItemModal`, `RequisitionModal`, `PurchaseOrderModal`, `GrnModal`, `IssueModal`, `TransferModal`, `FuelLogModal`, `StockCountModal`.
- **Shared Contracts (`packages/shared`)**:
  - New enums, DTOs, and interfaces for inventory documents, material classifications, alert levels, and valuation types.
- **Database (`PostgreSQL`)**:
  - New tables, foreign keys, unique constraint indices (duplicate code prevention), and audit logging.
- **Accounting & Invariants**:
  - Double-entry mathematical equalizer (`Dr === Cr`) preserved; fixed-point decimal math via `decimal.js`.
