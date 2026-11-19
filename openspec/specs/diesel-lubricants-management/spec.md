# diesel-lubricants-management Specification

## Purpose
Provides high-precision tracking of fuel and lubricant bulk storage tanks, dispensing logs to heavy earthmoving equipment and tippers, meter/hour readings, and consumption variance detection.

## Requirements

### Requirement: Bulk Fuel Storage Tank Balance and Dip Logging
The system SHALL maintain calibrated bulk storage tank records (Tank 1, Tank 2) with daily physical dip rod readings, temperature compensation, and water bottom checks.

#### Scenario: Inward bulk diesel decanting
- **WHEN** a 12,000 Litre diesel tanker decants into Main Storage Tank #1 with tanker invoice and weighment slip
- **THEN** the system increments Tank #1 ledger balance by 12,000 Litres and calculates opening-to-closing stock reconciliation

### Requirement: Machinery and Fleet Fuel Dispensing Logs
The system SHALL capture individual fueling events recording dispensing nozzle, vehicle/machinery number, equipment hour meter or odometer, quantity in litres, and authorized operator signature.

#### Scenario: Fueling quarry excavator with hour meter reading
- **WHEN** 250 Litres of diesel is dispensed to Excavator EX-200 with current hour meter 4,820 hrs
- **THEN** the system logs the dispensing event, deducts 250 Litres from Tank #1, computes Litres-per-hour fuel efficiency, and flags abnormal deviations exceeding the equipment baseline
