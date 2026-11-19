# vehicle-operational-reporting Specification

## Purpose
Delivers operational reporting, turnaround analytics, gate security audits, and professional printable gate pass documentation for vehicle and weighbridge operations.

## Requirements

### Requirement: Printable Official Gate Pass Documents
The system SHALL generate formatted, printable PDF and desktop print preview Gate Passes for Inward and Outward movements displaying quarry company details, gate pass number, trip identifier, vehicle number, driver, material, quantity, measurement mode, weighment ticket reference where applicable, linked invoice or challan, and operator authorization signatures.

#### Scenario: Generate outward dispatch gate pass
- **WHEN** an aggregate dispatch is approved and gate pass requested
- **THEN** system renders a clean, professional print preview and printable document containing security verification markers and QR/barcode identifiers.

### Requirement: Vehicle Turnaround and Operational Reports
The system SHALL provide analytical reports covering Daily Inward Register, Daily Outward Register, Vehicle Turnaround Time (Gate In to Gate Out duration), Pending Gate Entries, Pending Weighments, Quantity Discrepancies between declared and weighbridge net weights, and Gate Operator Activity logs.

#### Scenario: Turnaround time reporting
- **WHEN** quarry manager queries turnaround time report for a date range
- **THEN** system renders itemized trips with entry time, exit time, total elapsed minutes, and flags trips exceeding turnaround threshold (> 60 minutes).
