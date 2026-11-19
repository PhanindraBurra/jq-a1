# configurable-weighbridge Specification

## Purpose
Enables configurable weighbridge operational modes supporting quarries with on-site physical weighbridges, external third-party weighbridge slips, or manual quantity measurement, while enforcing strict calculation integrity.

## Requirements

### Requirement: Mode A - On-Site Weighbridge Operations
The system SHALL support on-site electronic weighbridge operations by capturing initial weighment, final weighment, calculating net weight (`Net Weight = Gross Weight - Tare Weight`) using fixed-point decimal arithmetic, recording weighbridge operator ID, and generating unique weighment tickets.

#### Scenario: On-site electronic net weight computation
- **WHEN** gross weight and tare weight are recorded for a vehicle on the on-site weighbridge
- **THEN** system calculates net weight accurately to two decimal places, rejects negative net weights (`Gross < Tare`), and stamps the ticket with weighbridge station ID.

#### Scenario: Weighbridge hardware readiness
- **WHEN** manual weight entry is performed under Mode A
- **THEN** system flags the reading as manually entered from the physical indicator and preserves an optional software hook for future serial/TCP electronic indicator streaming.

### Requirement: Mode B - External Weighbridge Slip Validation
The system SHALL support external weighbridge operations by capturing external weighbridge vendor name, physical slip number, slip date/time, gross weight, tare weight, calculated net weight, and operator verification check.

#### Scenario: Register external weighbridge slip
- **WHEN** an inward or outward vehicle presents an external weighbridge slip
- **THEN** the operator inputs external vendor name, slip number, and weight figures, and the system records the source without treating it as an internal electronic sensor stream.

### Requirement: Mode C - No Weighbridge Manual Quantity Entry
The system SHALL support quarry operations without weighbridge access by recording manually entered material quantity, unit of measurement (Metric Tonnes, Brass, or Cubic Feet), measurement basis (Volumetric survey, vehicle rated volume, or approved estimate), and approving authority.

#### Scenario: Manual volumetric quantity recording
- **WHEN** an inward boulder or dispatch aggregate is recorded under Mode C
- **THEN** the system accepts quantity with explicit unit selection, marks the transaction as `MANUALLY_DECLARED`, and requires supervisor approval before inventory posting.

### Requirement: Configuration Integrity and Immutable Trip Preservation
The system SHALL store the active weighbridge mode securely under company settings, restrict mode alterations to authorized Super Administrators with audit logging, and preserve the original measurement mode of historical trips without retrospective recomputation.

#### Scenario: Changing weighbridge mode retains historical trips
- **WHEN** an administrator switches the company setting from Mode A (On-Site) to Mode B (External)
- **THEN** all historical tickets and completed trips continue to reflect Mode A, in-progress trips are safely concluded under their entry mode, and only subsequent trips adopt Mode B.
