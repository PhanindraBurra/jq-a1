# vehicle-and-gate-operations Specification

## Purpose
Provides comprehensive vehicle fleet management, driver identity registration, automated gate entry logging, gate exit clearance, and complete chronological trip history tracking.

## Requirements

### Requirement: Vehicle Master Registry
The system SHALL maintain an authorized vehicle register recording registration number, vehicle category (tipper, tractor, dumper, multi-axle truck), ownership type (own fleet, customer vehicle, supplier vehicle, hired transporter), certified gross vehicle weight capacity, default tare weight (maintained as non-binding operational reference only), active status, and operational notes.

#### Scenario: Register new commercial vehicle
- **WHEN** an authorized operator registers a new vehicle with valid registration number, type, and capacity
- **THEN** the system validates uniqueness of the registration number, saves the vehicle profile, and enables it across gate transaction selectors.

#### Scenario: Prevent automatic reference tare usage as certified weighment
- **WHEN** a vehicle with a recorded default reference tare enters the gate
- **THEN** the system displays the reference tare for guidance but DOES NOT substitute it for an authorized electronic or manual tare weighment.

### Requirement: Driver Master Directory
The system SHALL maintain a driver directory capturing driver full name, contact mobile number, driving licence reference number, assigned primary vehicle if applicable, and active status while enforcing personal data protection and role-based viewing permissions.

#### Scenario: Driver profile creation and vehicle assignment
- **WHEN** a gate supervisor records a driver profile with valid contact information and licence details
- **THEN** the system stores the driver record and allows quick selection during gate entry registration.

### Requirement: Gate Entry Access Control
The system SHALL record vehicular gate entry by generating a sequential, unique gate entry number, timestamping entry time, recording driver, transporter, trip direction (Inward / Outward), trip purpose (Raw Material Inward, Finished Goods Dispatch, Maintenance, Fuel/Stores, General Visit), vehicle number, and reference documentation.

#### Scenario: Prevent duplicate active gate entry
- **WHEN** an operator attempts to log gate entry for a vehicle that already has an open, unexited gate entry record
- **THEN** the system rejects the entry attempt with an informative warning indicating the existing active trip number.

#### Scenario: Allow legitimate repeat trips
- **WHEN** a vehicle completes a trip and is officially marked as exited at the gate
- **THEN** subsequent gate entries for the same vehicle are permitted and receive a new unique trip identifier.

### Requirement: Gate Exit Verification and Release
The system SHALL prohibit vehicular gate exit unless an authorized trip record exists with completed weighment (or approved manual quantity verification), confirmed loading/unloading status, and an authorized gate pass.

#### Scenario: Unauthorized gate exit attempt blocked
- **WHEN** a gate operator attempts to release a vehicle that lacks a verified gate pass or has pending weighment
- **THEN** the system blocks exit confirmation, displays the missing prerequisite, and requires supervisor clearance.

#### Scenario: Authorized gate exit completion
- **WHEN** all loading/weighment approvals are satisfied and the exit operator confirms exit
- **THEN** the system stamps exit timestamp, marks the trip as `COMPLETED`, records the exit gate operator, and closes the active gate record.

### Requirement: Chronological Trip History Explorer
The system SHALL provide a searchable, filterable, and paginated trip register detailing trip identifier, vehicle number, driver, movement direction, material, verified quantity, measurement mode, entry/exit timestamps, turnaround duration, linked business documents, and full audit logs.

#### Scenario: Audit complete vehicle turnaround
- **WHEN** an auditor inspects a completed trip in the trip history register
- **THEN** the system displays the complete chronological timeline from initial gate entry, initial weighment, material loading/unloading, final weighment, gate pass issue, to gate exit.
