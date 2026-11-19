# Technical Design: quarry-inventory-procurement-stores

## Context

QuarryBooks Application A is a Windows desktop ERP built with Electron, React, NestJS, and PostgreSQL 16. The backend currently manages accounting vouchers, master registers, basic raw stone purchases, aggregate sales dispatch, crushing production runs, and weighbridge gate passes. 

See `proposal.md` for business motivation and `specs/` for behavioral contracts.

This design introduces a comprehensive inventory, procurement, and stores management system spanning material catalogs, purchase requisitions, purchase orders, goods receipt notes, material issues, returns, stock transfers, fuel management, equipment spares, physical stock reconciliation, and financial ledger balancing.

## Goals / Non-Goals

### Goals
- **End-to-End Procurement Lifecycle**: Requisition (PR/IND) → Purchase Order (PO) → Goods Receipt Note (GRN) → Inward Bill → Store Stock.
- **Controlled Stores Consumption**: Material Issue Notes (MIN) tagged to crusher assets and cost centers.
- **Stock Movement Idempotency**: Strict single-deduction dispatch linked to gate passes and delivery challans without double counting.
- **Accurate Inventory Valuation**: Decimal-safe FIFO and Weighted Average valuation reconciling with the Stock-in-Hand General Ledger account.
- **Low-Stock Alerting**: Dynamic threshold engine (Adequate, Low, Critical, Out of Stock, Excess) with 1-click draft PR/PO generation.
- **Machinery Spares & Diesel Tracking**: Machine-level spare consumption and fuel tank dip/dispensing reconciliation.
- **Desktop UI Shell Integration**: 19 cohesive subviews styled according to the approved charcoal/graphite and gold enterprise theme.

### Non-Goals
- Automated direct electronic EDI placement to external vendor ERPs (orders are generated as approved PDF/print documents).
- Continuous real-time IoT tank level radar telemetry (daily manual dip rod entry with calibration curves is standard for quarry tanks).
- Modifying historical closed financial periods or rewriting audited stock vouchers.

## Decisions

### Decision 1: Modular Entity Architecture with Immutable Stock Ledger
- **Choice**: Separate document entities (`PurchaseRequisition`, `PurchaseOrder`, `GoodsReceiptNote`, `MaterialIssueNote`, `StockTransferNote`, `StockAdjustmentNote`) from the core immutable `StockMovement` ledger table.
- **Rationale**: Keeps procurement document workflows flexible (drafting, approvals, partial deliveries) while ensuring that physical stock is affected ONLY when a document is officially approved and posted. Every inventory increase or decrease produces an immutable `StockMovement` row with timestamp, user ID, cost basis, and voucher reference.
- **Alternatives Considered**: Direct field increments on an item table. Rejected because it destroys auditability, prevents point-in-time reconstruction, and violates accounting principles.

### Decision 2: Document State Machine and Approval Gates
- **Requisition (PR/IND)**: `DRAFT` → `SUBMITTED` → `APPROVED` / `REJECTED` → `PO_GENERATED` / `CLOSED`.
- **Purchase Order (PO)**: `DRAFT` → `APPROVED` → `PARTIALLY_FULFILLED` → `FULFILLED` → `CANCELLED`.
- **Goods Receipt Note (GRN)**: `RECEIVED` → `INSPECTED` → `POSTED` → `REVERSED`.
- **Material Issue Note (MIN)**: `DRAFT` → `APPROVED` → `ISSUED`.
- **Stock Transfer Note (STN)**: `DISPATCHED` → `IN_TRANSIT` → `RECEIVED`.
- **Rationale**: Enforces segregation of duties between plant supervisors (requesting), procurement managers (ordering), and storekeepers (inspecting/issuing).

### Decision 3: Idempotent Gate and Challan Dispatch Integration
- **Choice**: Material Dispatch Notes (MDN) and delivery challans share an idempotency composite key `(company_id, trip_id, source_document_id)`.
- **Rationale**: When a tipper leaves with 35 MT of 20mm aggregate, the delivery challan or gate pass exit already decrements the stockpile. The MDN registers this movement as the stores authorization without executing a second debit.

### Decision 4: Decimal-Safe Financial Valuation (Weighted Average & FIFO)
- **Choice**: All inventory quantities and unit rates use `Decimal` (from `decimal.js` or PostgreSQL `NUMERIC(14, 4)` and `NUMERIC(14, 2)`).
- **Rationale**: Eliminates JavaScript floating-point errors (e.g. `0.1 + 0.2 = 0.30000000000000004`). Ensures that total stock quantity multiplied by unit cost exactly matches the balance sheet asset value.

### Decision 5: Equipment Master & Machine Compatibility Matrix
- **Choice**: Dedicated `EquipmentAsset` entity linking crushers, screens, conveyors, tippers, and generators to compatible spare parts and fuel logs.
- **Rationale**: Allows maintenance managers to query exact spare availability for "Cone Crusher #2" and tracks machine-wise fuel consumption (Litres/hour) to immediately detect engine inefficiencies or fuel theft.

### Decision 6: Two-Stage Physical Count Verification
- **Choice**: Blind count entry (technician enters physical count without seeing expected system balance) followed by variance calculation and managerial Stock Adjustment Note (SAN).
- **Rationale**: Eliminates bias during yard stock counts and enforces audit integrity when writing off settling or crushing losses.

## Data Model Overview

```
MaterialCategory (id, code, name, type, active)
       │
       ▼
MaterialItem (id, code, name, categoryId, baseUom, altUom, conversionRate,
              minStock, maxStock, reorderPoint, reorderQty, valuationMethod,
              criticality, preferredSupplierId, defaultRate, active)
       │
       ├─────────────────────────┬─────────────────────────┐
       ▼                         ▼                         ▼
PurchaseRequisitionItem    PurchaseOrderItem         GoodsReceiptItem
(prId, itemId, qty, rate) (poId, itemId, qty, rate) (grnId, itemId, acceptedQty, rejectedQty)
       │                         │                         │
       └─────────────────────────┴─────────────────────────┘
                                 │
                                 ▼
                     StockMovement (Ledger)
                     (id, companyId, itemId, locationId, direction,
                      quantity, unitRate, totalCost, documentType,
                      documentId, costCenterId, equipmentId, timestamp)
```

## Risks / Trade-offs

- **[Risk] High volume of partial receipts complicates PO line balances**  
  → *Mitigation*: The `PurchaseOrderItem` entity maintains explicit `orderedQuantity`, `receivedQuantity`, `rejectedQuantity`, and `cancelledQuantity` columns calculated via database transactions.
- **[Risk] Accidental double-deduction during sales dispatch**  
  → *Mitigation*: Unique constraints on movement idempotency tokens prevent duplicate debit rows for the same gate pass.
- **[Risk] Decimal rounding accumulation across thousands of bag/brass conversions**  
  → *Mitigation*: All UOM conversion arithmetic is handled in `Decimal.js` with standard 4-decimal precision on conversion factors and 2-decimal financial rounding.

## Migration Plan

1. Execute additive PostgreSQL migration adding new inventory, procurement, and equipment tables with foreign key constraints.
2. Seed initial material categories (Raw Materials, Finished Goods, Fuels/Lubricants, Crusher & Screen Spares, Conveyor Spares, Electrical/Mechanical, General Stores).
3. Provide automated database migration linking existing items into the enhanced catalog without resetting business records.
4. Verify all existing tests pass before mounting new API endpoints.
