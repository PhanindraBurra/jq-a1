# procurement-indents-orders Specification

## Purpose
Manages the upstream purchasing lifecycle from departmental material indents and purchase requisitions through multi-line purchase orders, approval gates, tax calculations, and partial fulfillment tracking.

## Requirements

### Requirement: Purchase Requisition and Material Indent Lifecycle
The system SHALL support creating, submitting, reviewing, approving, and rejecting Purchase Requisitions (PR/IND) with cost center, machine reference, urgency priority, and justification.

#### Scenario: Submitting a departmental requisition
- **WHEN** a plant supervisor submits a requisition for replacement conveyor belts specifying priority "HIGH" and cost center "Screening Plant"
- **THEN** the system creates the PR with status "SUBMITTED", records requesting user metadata, and triggers an approval notification without modifying physical stock

#### Scenario: Requisition approval workflow
- **WHEN** an authorized procurement manager reviews and approves a submitted requisition
- **THEN** the system transitions the PR status to "APPROVED", locks edit access, and marks it eligible for conversion into a Purchase Order

### Requirement: Purchase Order Creation and Multi-Line Tax Calculation
The system SHALL generate formal Purchase Orders (PO) containing vendor details, payment terms, expected delivery dates, line-item quantities, unit rates, HSN codes, CGST, SGST, IGST, and freight charges.

#### Scenario: Converting approved requisition to purchase order
- **WHEN** a purchasing officer converts an approved requisition into a PO for supplier "Sandvik Mining Supplies"
- **THEN** the system generates a unique sequential PO number (e.g. PO-2026-0042), copies approved lines, calculates GST breakdowns, and maintains linkage to the originating PR

### Requirement: Partial Delivery and Outstanding Quantity Tracking
The system SHALL track pending and delivered quantities per PO line item across multiple partial receipts without duplicate ordering.

#### Scenario: Partial shipment receipt against purchase order
- **WHEN** a PO ordered 100 rollers and a goods receipt arrives with 40 accepted units
- **THEN** the system updates the PO line fulfillment to 40 received, marks remaining balance as 60 pending, and keeps PO status in "PARTIALLY_FULFILLED"
