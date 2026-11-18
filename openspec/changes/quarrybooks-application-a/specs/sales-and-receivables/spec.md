## Purpose

Manages GST-compliant sales billing, delivery challan generation, finished goods dispatch deduction, customer receivables, ageing buckets, credit limit warnings, and overdue pop-up notifications.

## ADDED Requirements

### Requirement: GST Sales Invoicing and Delivery Challans
The system SHALL generate GST sales invoices and linked delivery challans with customer GSTIN, HSN codes, tax rates (CGST, SGST, IGST), vehicle details, driver name, delivery site, and e-Way Bill export readiness.

#### Scenario: Sales invoice posting and ledger integration
- **WHEN** a sales invoice is posted
- **THEN** sales revenue, output GST ledgers, and customer receivable balances are updated atomically, and an invoice printable document is prepared

### Requirement: Idempotent Stock Dispatch Allocation
The system SHALL ensure that stock is decremented for a sale exactly once at the approved dispatch trigger, preventing double deductions between invoices and linked challans.

#### Scenario: Dispatch stock decrement without duplicate posting
- **WHEN** an outward dispatch is executed against an approved sales order or invoice
- **THEN** finished goods stockpile is decremented by the dispatched tonnage and marked fulfilled, rejecting any duplicate dispatch requests on retry

### Requirement: Customer Outstanding Ageing and Overdue Alerts
The system SHALL track customer dues on a bill-by-bill basis, categorizing unpaid balances into ageing buckets (0-30, 31-60, 61-90, 90+ days), enforcing credit limits, and triggering alert pop-ups upon login and billing.

#### Scenario: Overdue pop-up alert upon user login
- **WHEN** an authorized user logs into the application and customers have unpaid bills exceeding credit days
- **THEN** an overdue alert modal appears displaying party names, overdue amounts, days past due, and drill-down links to customer ledgers

#### Scenario: Credit limit warning during billing
- **WHEN** a billing operator creates a sales invoice for a customer whose total outstanding plus invoice value exceeds approved credit limit
- **THEN** the system displays a prominent credit limit breach warning requiring explicit override approval if configured
