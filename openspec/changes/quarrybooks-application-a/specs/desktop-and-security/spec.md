## Purpose

Enforces desktop client security, offline LAN multi-user operational capability, secure Electron IPC architecture, PostgreSQL 16 database hardening, and automated encrypted backup and recovery.

## ADDED Requirements

### Requirement: Electron Security and Minimal IPC Surface
The system SHALL configure the Electron desktop application with context isolation enabled, node integration disabled in the renderer, sandbox enabled, a strict Content Security Policy, and typed, validated IPC handlers.

#### Scenario: Unauthorized node access blocked in renderer
- **WHEN** client JavaScript code attempts to access Node.js runtime primitives (such as child_process or fs)
- **THEN** execution fails as undefined, preventing arbitrary code execution from UI components

### Requirement: LAN Multi-User Operation Without Internet
The system SHALL operate seamlessly over an on-premises Local Area Network with multiple office desktop clients connected to the client's local NestJS server and PostgreSQL 16 instance without requiring internet connectivity for normal operations.

#### Scenario: Full functionality during internet outage
- **WHEN** the external internet connection drops while the local LAN and server remain operational
- **THEN** desktop users can continue creating invoices, recording weighbridge inward, posting production, and generating local reports without interruption

### Requirement: Automated Encrypted Database Backup and Safe Restore
The system SHALL execute scheduled daily pg_dump backups encrypted with AES-256, maintain an audit history of backups, support export to an external drive, and provide an isolated restore test workflow for Super Admins.

#### Scenario: Automated daily backup creation
- **WHEN** the daily backup schedule triggers
- **THEN** the system generates an encrypted PostgreSQL dump, logs the backup checksum and size in backup_history, and retains configured backup generations
