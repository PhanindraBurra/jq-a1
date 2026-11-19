## MODIFIED Requirements

### Requirement: Comprehensive Inventory and Stores Workspace Navigation
The system SHALL provide a structured two-column master-detail Inventory & Stock workspace in the desktop application featuring 6 grouped categories (Overview, Materials & Masters, Procurement, Material Movements, Equipment & Fuel, Control & Reports) spanning 22 dedicated functional subviews with zero horizontal tab wrapping and zero blank fallback screens.

#### Scenario: Navigating to Inventory Stores subviews
- **WHEN** an inventory clerk selects "Machinery Spare Parts" or "Diesel Management" within the Inventory module
- **THEN** the system renders the corresponding specialized subview with real-time equipment linkages, balance gauges, and active transaction tables without full-page reloads.

## ADDED Requirements

### Requirement: Unified Module Refresh Mechanics
Every operational module and subview SHALL feature a primary "Refresh" action that re-fetches latest backend data, displays an active spinning state, preserves current filters and pagination, and provides clear error recovery banners if the network drops.

#### Scenario: Refreshing module state under active filters
- **WHEN** user clicks the Refresh button on an operational screen with active search and category filters
- **THEN** the system fetches fresh data from the server, updates dependent summary cards and tables, retains the operator's active search terms, and terminates the loading spinner.

### Requirement: Resilient LAN Server Connectivity & Diagnostics
The desktop shell SHALL continuously monitor backend API reachability; upon connectivity interruption, it SHALL display an informative diagnostic banner with a manual "Retry Connection" action and switch to an offline read-only cached view rather than crashing or showing unhandled exceptions.

#### Scenario: Temporary local backend disconnect
- **WHEN** the local NestJS server or LAN connection becomes unreachable
- **THEN** the application maintains current view state, indicates "LAN Offline Cache", enables manual reconnection retries, and prevents destructive data loss.
