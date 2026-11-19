# Operational Workflows UI Specification

## Purpose

Provides modular, live API-integrated views for operational quarry workflows including Dashboard KPIs, Masters CRUD, Inward Weighbridge, Crushing Production, Sales Invoicing, and Double-entry Vouchers.

## Requirements

### Requirement: Operational Dashboard with Live KPIs
The system SHALL aggregate and display operational KPIs (Today's Sales, Today's Collections, Today's Payments, Bank Balances, Finished Stock, Daily Production, Overdue Debtors) fetched from live backend endpoints.

#### Scenario: Dashboard KPI refresh
- **WHEN** user opens or refreshes the Dashboard
- **THEN** all KPI cards calculate dynamically from real transactions and reflect verified ledger and inventory state.

### Requirement: Master Data Management
The system SHALL support complete search, filter, view, create, and edit operations for Company Profile, Financial Years, Chart of Accounts, Customers, Suppliers, Materials, and UOM conversions.

#### Scenario: Add new customer party
- **WHEN** user submits valid party details with GSTIN and credit limits
- **THEN** system posts to `POST /api/masters/parties`, updates master state, and reflects customer in transaction selectors.

### Requirement: Weighbridge Inward Slip Entry
The system SHALL provide an inward material entry interface supporting on-site electronic weighbridge gross/tare capture, external weighbridge slip recording, or manual approved quantity entry according to the company's active weighbridge mode, and automatically calculate net metric tonnage, validate gate entry linkage, and increment boulder inventory atomically.

#### Scenario: Record weighbridge slip
- **WHEN** weighbridge operator enters vehicle, supplier, gross weight, and tare weight
- **THEN** system validates weights, calculates net MT, posts to `POST /api/inventory/inwards`, verifies active gate entry linkage, and generates an official slip number.

#### Scenario: Record inward slip with external weighbridge or manual mode
- **WHEN** inward entry is submitted under Mode B (External) or Mode C (Manual)
- **THEN** system validates external slip metadata or manual quantity declaration and updates inventory and gate trip status accordingly without fabricating sensor weights.

### Requirement: Crushing Production Engine UI
The system SHALL display crushing run entry with raw stone consumption, multiple output grade specifications, and real-time calculation of yield percentage and process loss.

#### Scenario: Abnormal yield visual warning
- **WHEN** crushing run total output yields less than 90% of raw boulder input
- **THEN** the interface highlights process loss and displays a visible yield alert prior to posting.

### Requirement: Sales Invoicing and Delivery Challans
The system SHALL support GST sales tax invoice creation (CGST/SGST/IGST), delivery challan generation with idempotency keys, and credit-limit warning modals.

#### Scenario: Credit limit breach warning
- **WHEN** creating an invoice that pushes customer exposure past approved credit limit
- **THEN** system displays an explicit warning modal requiring user confirmation before proceeding.

### Requirement: Comprehensive Inventory and Stores Workspace Navigation
The system SHALL provide a unified 19-subview Inventory & Stock workspace in the desktop application featuring an overview dashboard, item catalog, requisition management, purchase orders, goods receipt notes, material issue notes, stock transfers, stockpile balances, diesel management, machinery spares, stock verification, and low-stock alerts.

#### Scenario: Navigating to Inventory Stores subviews
- **WHEN** an inventory clerk selects "Machinery Spare Parts" or "Diesel Management" within the Inventory module
- **THEN** the system renders the corresponding specialized subview with real-time equipment linkages, balance gauges, and active transaction tables without full-page reloads
