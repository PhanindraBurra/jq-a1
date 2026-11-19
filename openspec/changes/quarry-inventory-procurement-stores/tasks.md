## 1. Shared Types, DTOs and Database Architecture

- [ ] 1.1 Define shared inventory and procurement enums, interfaces, and DTOs in `packages/shared` (`ItemClassification`, `RequisitionStatus`, `PoStatus`, `GrnStatus`, `IssueStatus`, `StockTransferStatus`, `StockAlertLevel`, `ValuationMethod`) and verify `npm run build` passes in shared workspace.
- [ ] 1.2 Create PostgreSQL entities and schema migration for `material_categories`, `material_items`, `purchase_requisitions`, `purchase_orders`, `goods_receipt_notes`, `material_issue_notes`, `stock_transfer_notes`, `diesel_dispense_logs`, and `equipment_assets` and verify tables exist via database query.
- [ ] 1.3 Implement unique item code constraint index and foreign key cascade rules preventing unsafe deletion of active transacted materials.

## 2. Material & Item Master Catalog Backend

- [ ] 2.1 Implement `MaterialCategoryService` and `MaterialCategoryController` supporting editable categories (Raw, Finished, Spares, Conveyor, Fuel, Workshop, Electrical) and verify CRUD unit tests pass.
- [ ] 2.2 Implement `MaterialItemService` and `MaterialItemController` supporting multi-UOM conversions, machine compatibility mapping, and reorder thresholds and verify duplicate item code rejection test passes.
- [ ] 2.3 Implement equipment asset registry for crusher models, screens, and tippers and verify compatibility query test returns linked spares.

## 3. Purchase Requisitions (PR/IND) Lifecycle Backend

- [ ] 3.1 Implement `PurchaseRequisitionService` supporting draft creation, multi-line items, requesting department, machine reference, and priority scoring and verify requisition creation tests pass.
- [ ] 3.2 Implement PR submission, review, approval, and rejection workflow with role guards (`manage:procurement`) and verify status transition test passes without modifying physical stock balances.

## 4. Purchase Order (PO) Management Backend

- [ ] 4.1 Implement `PurchaseOrderService` supporting approved PR conversion, vendor selection, payment terms, delivery date, line-item pricing, and sequential PO numbering (e.g. PO-2026-XXXX).
- [ ] 4.2 Implement decimal-safe tax engine calculating line-level and document-level CGST, SGST, IGST, and freight allocations and verify financial math tests pass.
- [ ] 4.3 Implement partial delivery tracking updating `receivedQuantity` and `pendingQuantity` per line item without generating duplicate orders.

## 5. Goods Receipt Notes (GRN) & Purchase Returns Backend

- [ ] 5.1 Implement `GoodsReceiptService` linking supplier challans, vehicle numbers, weighbridge tickets, and purchase orders and verify draft GRN creation tests pass.
- [ ] 5.2 Implement quality inspection workflow recording accepted quantity, rejected quantity, quarantine store routing, and inspector remarks and verify atomic stock increment test passes.
- [ ] 5.3 Implement Purchase Return Notes (PRN) for rejected or defective goods returning from quarantine to supplier and verify debit note ledger linkage test passes.

## 6. Stores Issues (MIN) & Stock Transfers (STN) Backend

- [ ] 6.1 Implement `MaterialIssueService` generating Material Issue Notes (MIN) to cost centers and machine assets with storekeeper authorization and verify physical stock deduction test passes.
- [ ] 6.2 Implement Material Return Notes (MRtn) returning unconsumed lubricants or salvageable spares to stores and verify inventory restoration test passes.
- [ ] 6.3 Implement multi-location Stock Transfer Notes (STN) with dispatch, in-transit state, and destination stockpile receipt and verify total quantity reconciliation test passes.
- [ ] 6.4 Implement Material Dispatch Notes (MDN) with idempotency tokens linked to delivery challans and gate passes, verifying zero duplicate stock deductions.

## 7. Diesel & Lubricant Management Backend

- [ ] 7.1 Implement bulk fuel storage tank management tracking daily dip rod physical levels, tanker decanting receipts, and density reconciliation.
- [ ] 7.2 Implement equipment and vehicle diesel dispensing logs capturing dispenser nozzle, hour meter/odometer readings, operator signature, and variance flags and verify fuel consumption calculation test passes.

## 8. Stockpile Valuation, Reorder Alerts & Physical Verification Backend

- [ ] 8.1 Implement inventory valuation engine supporting Weighted Average Cost and FIFO methods using `Decimal.js` and verify reconciliation with General Ledger Stock-in-Hand account.
- [ ] 8.2 Implement dynamic reorder alert engine classifying items into Adequate, Low Stock, Critical, Out of Stock, or Excess Stock and verify draft requisition proposal generation test passes.
- [ ] 8.3 Implement two-stage physical stock verification workflow (blind count entry → system variance calculation → approved Stock Adjustment Note posting) and verify period-lock enforcement test passes.

## 9. Modern Desktop UI Workspace (19 Subviews)

- [ ] 9.1 Build modular `InventoryView.tsx` with top navigation bar and KPI ribbon matching the approved charcoal/gold theme.
- [ ] 9.2 Implement Material & Item Master subview with searchable data table, category filter, and multi-tab Item creation modal.
- [ ] 9.3 Implement Requisition (PR/IND) and Purchase Order (PO) subviews with multi-line item builders, GST tax calculators, and approval action timeline.
- [ ] 9.4 Implement Goods Receipt Note (GRN) subview with inspection dispositioning (accepted vs rejected) and weighbridge ticket picker.
- [ ] 9.5 Implement Material Issue (MIN) and Stock Transfer (STN) subviews with equipment selector and destination stockpile dropdowns.
- [ ] 9.6 Implement Machinery Spares subview highlighting critical crusher components (jaw plates, mantles, concaves) with plant downtime risk indicators.
- [ ] 9.7 Implement Diesel & Fuel Management subview with tank level visual gauges, dip rod logger, and machine-wise fuel efficiency table.
- [ ] 9.8 Implement Stock Verification & Adjustment subview with blind physical count input, variance indicator, and dual-approval voucher modal.
- [ ] 9.9 Implement Low-Stock Alert Center with priority badges (Critical, Low, Out of Stock) and 1-click "Create Requisition" actions.
- [ ] 9.10 Implement Inventory Reports subview with multi-register filters (Inward, Outward, Issues, Transfers, Ageing), printable voucher previews, and Excel/PDF export.

## 10. Automated Tests & Desktop Verification

- [ ] 10.1 Write NestJS integration tests covering duplicate item code prevention, PR-to-PO conversion, partial GRNs, MIN machine postings, diesel dispensing, and stock count adjustment approvals.
- [ ] 10.2 Write Electron renderer tests for Inventory routes, modal forms, and tab switching and verify `npm test` passes across entire monorepo.
- [ ] 10.3 Build production desktop bundle with `npm run build` and verify TypeScript compilation and Vite assets build with zero errors.
- [ ] 10.4 Package and verify Windows NSIS installer (`QuarryBooks Official Accounting Setup 1.0.0.exe`) with electron-builder.
