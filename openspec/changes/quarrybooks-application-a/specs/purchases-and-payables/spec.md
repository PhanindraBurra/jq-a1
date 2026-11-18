## Purpose

Manages boulder, diesel, machinery spare, and consumable purchases, expense vouchers, supplier dues, bill-wise payment settlement, and cash outflow planning.

## ADDED Requirements

### Requirement: Purchase Bill and Inward Integration
The system SHALL record supplier purchase bills with supplier GSTIN, invoice reference, HSN/SAC codes, input GST, and linked raw boulder inward weighbridge slips or stores receipts.

#### Scenario: Purchase bill ledger posting
- **WHEN** a purchase bill for raw boulders is posted
- **THEN** supplier payable ledger is credited, raw material purchase ledger is debited, input GST tax ledgers are updated, and the record is linked to the inward slip

### Requirement: Supplier Bill-Wise Payment Allocation
The system SHALL track supplier bills individually, allowing partial and full payment allocation from bank payment vouchers and computing due-this-week schedules.

#### Scenario: Partial payment allocation
- **WHEN** a bank payment voucher is allocated to specific supplier purchase bills
- **THEN** each selected bill balance is reduced by the allocated amount, supplier ageing reflects remaining dues, and unallocated amounts are tracked as supplier advances
