# goods-receipt-and-returns Specification

## Purpose
Controls the formal receiving and verification of inward materials, quality inspection, accepted vs rejected dispositioning, weighbridge ticket linkage, and purchase returns.

## Requirements

### Requirement: Goods Receipt Note (GRN) Inward Processing
The system SHALL generate sequential Goods Receipt Notes (GRN) linking vendor challans, transporter vehicles, driver details, weighbridge tickets, and associated purchase orders.

#### Scenario: Registering a GRN with weighbridge ticket linkage
- **WHEN** an inward shipment of crusher oil arrives with vehicle registration AP39TG8899 and weighment ticket WT-2026-0105
- **THEN** the system links the weighment record, validates against open PO quantities, and generates a draft GRN for inspection

### Requirement: Quality Inspection and Quarantine of Rejected Items
The system SHALL require quality inspection recording accepted and rejected quantities, quarantine storage placement, and rejection reasons before stock posting.

#### Scenario: Partial rejection during inward inspection
- **WHEN** a batch of 20 conveyor idlers is inspected and 4 idlers fail dimensional specifications
- **THEN** the system posts 16 idlers to available stores stock, routes 4 idlers to the quarantine location, and logs the inspector's rejection justification

### Requirement: Purchase Return Note (PRN) Generation
The system SHALL support creating Purchase Return Notes (PRN) for rejected or defective goods returned to suppliers, adjusting accounts payable and inventory valuation accordingly.

#### Scenario: Returning quarantined goods to vendor
- **WHEN** a storekeeper dispatches 4 quarantined idlers back to the supplier with an approved PRN
- **THEN** the system relieves the quarantine inventory balance, creates an auditable debit note entry, and records the gate pass reference
