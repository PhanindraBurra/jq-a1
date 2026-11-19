## ADDED Requirements

### Requirement: Idempotent GRN and MDN Stock Synchronization
The system SHALL ensure that Goods Receipt Notes (GRN) and Material Dispatch Notes (MDN) integrate seamlessly with Gate Passes and Delivery Challans such that physical stock is credited or debited exactly once per transaction lifecycle.

#### Scenario: Preventing duplicate stock deduction on sales dispatch
- **WHEN** a delivery challan posts a 32 MT dispatch of 10mm aggregate with gate pass GP-2026-0891
- **THEN** the system links the Material Dispatch Note directly to the existing challan movement and prevents any secondary stock debit
