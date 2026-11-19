## ADDED Requirements

### Requirement: Vehicle and Weighbridge Configuration Management
The system SHALL provide an administration settings view allowing authorized administrators to configure the operational weighbridge mode (Mode A - On-Site Weighbridge, Mode B - External Weighbridge, Mode C - Manual Quantity), tare weight grace tolerances, turnaround warning thresholds, and automatic gate pass numbering templates.

#### Scenario: Update operational weighbridge mode
- **WHEN** Super Admin changes the active weighbridge mode in Administration Settings
- **THEN** system prompts for confirmation, records an immutable audit log entry, and updates active company settings without modifying historical completed trips.
