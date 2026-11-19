# material-master-catalog Specification

## Purpose
Establishes a centralized quarry material and stores item catalog supporting raw materials, aggregates, fuels, crusher spares, conveyor components, and workshop supplies with duplicate prevention and unit conversions.

## Requirements

### Requirement: Centralized Item Master Creation and Validation
The system SHALL support creating and maintaining material master items with unique alphanumeric item codes, descriptive names, HSN codes, classification categories, storage locations, and active status tracking.

#### Scenario: Unique item code enforcement
- **WHEN** an administrator creates an item with an item code that already exists in the database
- **THEN** the system rejects the submission with a 409 Conflict error specifying that the item code is already registered

#### Scenario: Item creation with mandatory attributes
- **WHEN** a user creates a new aggregate item with item code, name, category, base UOM, purchase rate, and valuation method
- **THEN** the system stores the item record, logs an audit trail event, and makes it available across procurement and inventory screens

### Requirement: Multi-Tier Material Categories
The system SHALL organize materials into editable hierarchical categories including Raw Materials (ROM Boulders), Finished Aggregates (6mm to 40mm, M-Sand, GSB), Fuels & Lubricants, Crusher & Screen Spares, Conveyor Spares, Electrical/Mechanical, and General Stores.

#### Scenario: Category assignment and filtering
- **WHEN** a user filters the item catalog by category "Crusher and Screen Spares"
- **THEN** the system displays only items classified under crusher and screen spares with machine compatibility details

### Requirement: Alternate Unit of Measure and Precision Conversion
The system SHALL support base UOM and alternate UOMs with approved fixed conversion factors (such as Metric Tonnes to Brass, CFT, or Litres) using decimal-safe arithmetic.

#### Scenario: Unit conversion on material transaction
- **WHEN** a material with base UOM "MT" is recorded in alternate UOM "BRASS" with conversion factor 4.25 MT per Brass
- **THEN** the system computes the exact equivalent MT quantity using fixed-point precision without floating-point drift

### Requirement: Machinery Compatibility Mapping for Spares
The system SHALL allow spare parts (jaw plates, mantles, concaves, toggle plates, conveyor rollers, motors) to be linked to specific equipment models, crusher assets, or plant lines.

#### Scenario: Filter spares by crushing plant asset
- **WHEN** a maintenance engineer selects "Primary Jaw Crusher CJ411" in the spare parts view
- **THEN** the system returns all compatible jaw plates, toggle plates, and bearings with current store balances
