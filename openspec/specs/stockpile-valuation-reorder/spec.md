# stockpile-valuation-reorder Specification

## Purpose
Calculates accurate inventory valuations using approved FIFO and Weighted Average methods, triggers multi-level reorder alerts, and governs two-stage physical stock reconciliation and adjustments.

## Requirements

### Requirement: Low Stock and Reorder Point Alert Engine
The system SHALL evaluate available stock against item-specific minimum stock, safety stock, reorder point, target stock, and maximum stock thresholds to classify stock health into Adequate, Low Stock, Critical, Out of Stock, or Excess Stock.

#### Scenario: Critical stock alert on primary crusher jaw plate
- **WHEN** physical on-hand stock of 40mm jaw plates falls to 0 pairs while reorder point is 2 pairs
- **THEN** the system generates an immediate "CRITICAL" low-stock banner on the operational dashboard, suggests procurement of 2 pairs from preferred supplier, and offers one-click draft requisition creation

### Requirement: Two-Stage Physical Stock Verification and Adjustment (SAN)
The system SHALL support periodic stock counts with blind physical count entry, system balance variance calculation, supervisor review, and approved Stock Adjustment Note (SAN) posting.

#### Scenario: Approving physical count variance
- **WHEN** physical stock count reveals a shortage of 15 MT on 10mm aggregate stockpile due to yard settling
- **THEN** the system requires dual-manager approval, records an auditable adjustment voucher, posts variance loss to inventory adjustment ledger, and updates stock balance without overwriting historical transactions

### Requirement: Inventory Valuation and Financial Ledger Reconciliation
The system SHALL compute inventory valuation using Weighted Average Cost and FIFO methods with decimal-safe calculations, ensuring stock balances reconcile with General Ledger asset accounts.

#### Scenario: Inventory valuation reconciliation
- **WHEN** financial month-end closes and the stock valuation report is generated
- **THEN** the system verifies that the sum of all material inventory asset valuations matches the Trial Balance Stock-in-Hand ledger balance with zero discrepancy
