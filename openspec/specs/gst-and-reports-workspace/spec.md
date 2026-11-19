# GST and Reports Workspace Specification

## Purpose

Delivers a comprehensive statutory GST and financial reporting workspace bound to verified backend calculation endpoints with multi-period filtering and export capabilities.

## Requirements

### Requirement: Statutory GSTR-3B Summary Workspace
The system SHALL display an official GSTR-3B return summary calculated from live backend invoice and purchase data via `GET /api/purchases/reports/gstr3b`.

#### Scenario: View monthly GSTR-3B return
- **WHEN** user selects the GSTR-3B tab for an active financial period
- **THEN** system renders Table 3.1 outward liabilities, Table 4 eligible ITC, and Table 5.1 net tax payable in cash matching backend ledger records.

### Requirement: GSTR-1 Outward B2B Register
The system SHALL provide a GSTR-1 Table 4A outward supplies register fetched from `GET /api/purchases/reports/gstr1` displaying recipient GSTIN, invoice details, taxable value, and CGST/SGST/IGST breakdown.

#### Scenario: Audit outward B2B invoices
- **WHEN** user inspects the GSTR-1 register
- **THEN** all posted GST sales invoices appear with validated 15-character GSTINs, state codes, and tax breakdown.

### Requirement: Financial Profit and Loss Statement
The system SHALL present an official Profit & Loss statement fetched from `GET /api/reports/pnl` broken down into Operating Sales Revenue, Direct Production Costs, Gross Profit, Indirect Expenses, and Net Profit.

#### Scenario: P&L financial analysis
- **WHEN** an authorized accountant views the Profit & Loss statement
- **THEN** the system displays live income and expense totals with calculated profit margins and schedule drill-downs.

### Requirement: Balance Sheet Verification
The system SHALL present a statutory dual-column Balance Sheet fetched from `GET /api/reports/balancesheet` displaying Capital & Liabilities alongside Assets, including an explicit mathematical balance indicator.

#### Scenario: Balance sheet inspection
- **WHEN** user navigates to the Balance Sheet view
- **THEN** system displays total assets, total liabilities, and confirms `isBalanced === true` with difference equal to zero.

### Requirement: Stock Valuation Register and CSV Export
The system SHALL display itemized stock valuation by material grade fetched from `GET /api/reports/stock-valuation` and support clean CSV export via `GET /api/reports/export`.

#### Scenario: Export valuation report
- **WHEN** user clicks "Export Statement (CSV)"
- **THEN** the application downloads a cleanly formatted CSV file containing official company header and itemized records.
