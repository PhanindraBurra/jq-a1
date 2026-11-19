# Administration Workspace Specification

## Purpose

Provides administrative controls for user authentication, role assignment, financial period lock toggles, audit trail log inspection, and encrypted database backup triggers.

## Requirements

### Requirement: User and Role Management Interface
The system SHALL provide an administrative view to inspect active users, view assigned roles (`SUPER_ADMIN`, `ACCOUNTANT`, `BILLING_OPERATOR`), and view associated permission matrices.

#### Scenario: Administrator user list inspection
- **WHEN** Super Admin accesses the Administration workspace
- **THEN** system displays existing users with their role assignments, account lockout status, and active session attributes.

### Requirement: Financial Period Lock Control
The system SHALL allow authorized administrators to toggle the locked state (`isLocked`) of financial periods to prevent retrospective edits.

#### Scenario: Lock expired financial year
- **WHEN** Super Admin toggles a financial period to locked
- **THEN** backend confirms the status change and subsequent voucher or invoice edits falling within that period are prohibited.

### Requirement: Audit Log Trail Explorer
The system SHALL provide an audit explorer displaying timestamped events (user, action, entity type, entity ID, and changes) fetched from the backend audit log service.

#### Scenario: Search audit events
- **WHEN** user filters audit logs by action type or entity name
- **THEN** matching audit records are displayed in chronological order with full event details.

### Requirement: Database Backup and Restore Trigger
The system SHALL provide manual trigger actions for authorized administrators to generate encrypted AES-256 database backups and inspect recent backup archives.

#### Scenario: Initiate on-demand encrypted backup
- **WHEN** Super Admin clicks "Generate Encrypted Backup"
- **THEN** application requests backend script execution, generates an encrypted archive with SHA-256 checksum, and displays confirmation of archive location.

### Requirement: Vehicle and Weighbridge Configuration Management
The system SHALL provide an administration settings view allowing authorized administrators to configure the operational weighbridge mode (Mode A - On-Site Weighbridge, Mode B - External Weighbridge, Mode C - Manual Quantity), tare weight grace tolerances, turnaround warning thresholds, and automatic gate pass numbering templates.

#### Scenario: Update operational weighbridge mode
- **WHEN** Super Admin changes the active weighbridge mode in Administration Settings
- **THEN** system prompts for confirmation, records an immutable audit log entry, and updates active company settings without modifying historical completed trips.
