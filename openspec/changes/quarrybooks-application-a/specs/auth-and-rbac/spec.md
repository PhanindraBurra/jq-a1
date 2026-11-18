## Purpose

Provides secure user authentication, credential lifecycle management, fine-grained role-based access control, financial period locking, and auditable event logging for QuarryBooks Application A.

## ADDED Requirements

### Requirement: User Authentication and Session Security
The system SHALL authenticate users using bcrypt-hashed credentials, issue cryptographically signed session tokens, and enforce login rate limiting and account lockout after repeated failures.

#### Scenario: Successful login with valid credentials
- **WHEN** an active user submits valid username and password
- **THEN** the system issues an authenticated session token, logs an audit event, and returns the authorized role and profile permissions

#### Scenario: Account lockout on repeated failures
- **WHEN** 5 consecutive failed login attempts occur for an account within 10 minutes
- **THEN** the system temporarily locks the account for 15 minutes and records a security audit warning

### Requirement: Role-Based Access Enforcement
The system SHALL enforce screen- and action-level permissions (view, add, edit, delete, approve, print, export) on the backend for all API routes and resources, defaulting to deny.

#### Scenario: Unauthorized action blocked
- **WHEN** a Billing Operator attempts to edit a posted invoice or access the Bank Book endpoint
- **THEN** the server returns HTTP 403 Forbidden and records an unauthorized access attempt in the audit log

### Requirement: Financial Period Lock
The system SHALL prevent creation, modification, or deletion of financial and inventory transactions in locked periods, modifiable only by Super Admin.

#### Scenario: Transaction blocked in closed period
- **WHEN** a user attempts to post a voucher with a date falling inside a locked financial period
- **THEN** the system rejects the transaction with a period locked error

### Requirement: Tamper-Evident Audit Trail
The system SHALL record an immutable audit log entry for every create, edit, delete, approval, and backup/restore operation, capturing actor ID, timestamp, entity type, record ID, and before/after state summaries.

#### Scenario: Audit capture on record modification
- **WHEN** an authorized accountant updates master or configuration records
- **THEN** the system stores an audit record capturing the user, client IP, action, timestamp, and delta values
