## Purpose

Enforces double-entry bookkeeping, balanced ledger vouchers, chart of accounts management, multi-bank reconciliation, and standard financial reporting for official stone crushing business records.

## ADDED Requirements

### Requirement: Balanced Double-Entry Posting
The system SHALL require that every posted accounting voucher balances exactly such that total debits equal total credits, utilizing fixed-point decimal arithmetic for all monetary amounts.

#### Scenario: Balanced voucher posting
- **WHEN** a user posts a voucher where total debits equal total credits
- **THEN** the system generates unique voucher sequence numbers and posts entries to the corresponding ledger accounts atomically

#### Scenario: Unbalanced voucher rejection
- **WHEN** a voucher request has debit total unequal to credit total
- **THEN** the system rejects the transaction with an unbalancing voucher error and writes nothing to the ledger

### Requirement: Bank Reconciliation and Voucher Lifecycle
The system SHALL support bank receipts, payments, contra, journal, and PDC transactions with cheque/NEFT/RTGS/UPI reference tracking and statement reconciliation (BRS).

#### Scenario: Bank payment and reconciliation
- **WHEN** a bank payment voucher is created with cheque reference and later matched against bank statement date
- **THEN** the voucher is marked as reconciled with clearance date without altering the book voucher date

### Requirement: Financial Reporting Generation
The system SHALL generate Day Book, Cash Book, Bank Book, General Ledger, Trial Balance, Profit & Loss, and Balance Sheet reports strictly reconciling to posted ledger balances for the selected date range.

#### Scenario: Trial balance reconciliation
- **WHEN** an authorized user generates the Trial Balance for a financial year
- **THEN** the system computes opening, debit movement, credit movement, and closing balance for each ledger, verifying total debits match total credits
