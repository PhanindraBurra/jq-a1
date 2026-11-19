# gate-inward-outward-integration Specification

## Purpose
Provides end-to-end integration linking gate entries, material weighments or manual quantities, purchase inward receipts, and sales dispatch delivery challans with atomic stock ledger postings.

## Requirements

### Requirement: Raw Material Inward Workflow Integration
The system SHALL execute the material inward process (Gate Entry → Weighment or Manual Quantity → Stockpile receipt → Gate Exit) by linking movements to raw boulder suppliers or internal pit quarry sources, raw material stockpiles, and purchase inward bills while updating inventory exactly once.

#### Scenario: Inward raw boulder receipt with weighbridge
- **WHEN** a supplier truck arrives with raw boulders, logs gate entry, records gross weight, unloads at raw boulder stockpile, records tare weight, and receives inward approval
- **THEN** the system atomically increments raw boulder stock in the inventory ledger, creates a linked inward slip record, and unlocks the vehicle for gate exit.

#### Scenario: Inward boulder receipt without weighbridge
- **WHEN** raw boulder arrives under Mode C with volumetric Brass quantity
- **THEN** system applies standard conversion (`1 Brass = 4.00 MT`), requests supervisor approval, increments boulder stock accordingly, and clears the trip for exit.

### Requirement: Finished Aggregate Outward Dispatch Integration
The system SHALL execute the finished aggregate outward process (Gate Entry → Material Loading → Weighment or Manual Quantity → Dispatch Approval → Gate Pass → Gate Exit) by linking movements to customer accounts, sales orders or GST tax invoices, and delivery challans while enforcing credit limits and stock availability.

#### Scenario: Aggregate dispatch weighment and stock reduction
- **WHEN** a customer truck enters empty, records tare weight, loads 20mm aggregate, records gross weight, and dispatch is approved
- **THEN** the system verifies stock availability, checks customer credit limit, decrements 20mm stockpile atomically, generates an authorized Gate Pass with delivery challan, and permits gate exit.

#### Scenario: Negative stock and credit limit protection
- **WHEN** dispatch quantity exceeds available stockpile or pushes customer exposure past credit limit
- **THEN** system blocks gate pass generation and warns operator with required managerial override before release.

### Requirement: Idempotent GRN and MDN Stock Synchronization
The system SHALL ensure that Goods Receipt Notes (GRN) and Material Dispatch Notes (MDN) integrate seamlessly with Gate Passes and Delivery Challans such that physical stock is credited or debited exactly once per transaction lifecycle.

#### Scenario: Preventing duplicate stock deduction on sales dispatch
- **WHEN** a delivery challan posts a 32 MT dispatch of 10mm aggregate with gate pass GP-2026-0891
- **THEN** the system links the Material Dispatch Note directly to the existing challan movement and prevents any secondary stock debit
