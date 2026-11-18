## Purpose

Manages the complete stone crushing physical stock lifecycle, including boulder inward weighbridge slips, multi-grade crushing production runs with yield and loss tracking, yard stockpiles, stores/diesel consumption, and physical count adjustments.

## ADDED Requirements

### Requirement: Raw Material Inward and Weighbridge Verification
The system SHALL record boulder inward receipts from quarry or third-party suppliers, validating gross weight, tare weight, net weight, vehicle registration, and royalty permit numbers.

#### Scenario: Raw boulder stock increment
- **WHEN** a weighbridge slip is saved with net boulder tonnage
- **THEN** the system increments raw boulder inventory in the raw stone stockpile and creates an auditable stock movement record

### Requirement: Crushing Production Run and Yield Calculation
The system SHALL post crushing production runs atomically, deducting raw boulder stock, increasing finished aggregate stockpiles (6mm, 10mm, 12mm, 20mm, 40mm, GSB, WMM, M-Sand, P-Sand, dust), and recording process loss and yield percentage.

#### Scenario: Atomic crushing production posting
- **WHEN** a crushing run is submitted with 100 tonnes boulder input and 95 tonnes aggregate outputs
- **THEN** raw stone decreases by 100 tonnes, graded stockpiles increase by 95 tonnes, 5 tonnes process loss (95% yield) is logged, machine running hours are recorded, and stock movements are committed in a single atomic transaction

#### Scenario: Abnormal yield notification
- **WHEN** aggregate production yield falls below the configurable unit yield threshold (e.g. 90%)
- **THEN** the system flags the production run with an abnormal yield warning and notifies the Super Admin

### Requirement: Physical Stock Verification and Super Admin Adjustment
The system SHALL support periodic physical stock counts and require explicit Super Admin approval with mandatory business reasons before shortage or excess adjustments update official stock ledgers.

#### Scenario: Unapproved stock adjustment blocked
- **WHEN** a storekeeper submits a physical stock shortage adjustment
- **THEN** the adjustment remains in pending approval status and does not alter official stock balances until approved by Super Admin
