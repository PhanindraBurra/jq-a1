# inventory-reporting-workspace Specification

## Purpose
Delivers a comprehensive 19-subview operational and statutory inventory reporting suite with multi-parameter filtering, stock movement drill-downs, printable slips, and export formats.

## Requirements

### Requirement: Multi-Register Inventory Reporting Suite
The system SHALL provide real-time reporting across Material Inward (GRN), Material Outward (MDN), Material Issue (MIN), Stock Transfers (STN), Purchase Orders (PO Pending), and Physical Count Variance Registers.

#### Scenario: Filtering stock movement register by date range and category
- **WHEN** an auditor filters the inventory movement register for date range 01-Nov-2026 to 19-Nov-2026 for category "Fuels and Lubricants"
- **THEN** the system generates a chronological audit ledger displaying opening balance, decanted receipts, dispensed issues, closing stock, and voucher references

### Requirement: Machinery Spare Parts Consumption Analysis
The system SHALL generate asset-wise spare parts consumption reports detailing parts replaced, operational hours between failures, and maintenance expenditure per crusher, screen, or conveyor.

#### Scenario: Analyzing maintenance costs for Cone Crusher
- **WHEN** plant management runs the spare consumption report for "Secondary Cone Crusher" for the quarter
- **THEN** the system aggregates all mantles, concaves, and bearings issued to the unit, showing total consumed units, unit costs, and total maintenance cost

### Requirement: Document Print Layouts and Export Formats
The system SHALL provide professional branded print preview layouts and export capabilities (PDF and Excel/CSV) for all inventory vouchers, gate passes, and stock ledgers.

#### Scenario: Printing Goods Receipt Note
- **WHEN** a storekeeper clicks "Print GRN" on an approved receipt note
- **THEN** the system renders a clean A4/half-page printable voucher with company letterhead, GSTIN, PO reference, vehicle number, accepted items, and signature lines
