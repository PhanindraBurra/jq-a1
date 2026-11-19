# stores-issue-and-transfers Specification

## Purpose
Governs the authorized issuance of stores materials and spare parts to plant equipment and cost centers, inter-location stock transfers between stockpiles, and material return workflows.

## Requirements

### Requirement: Material Issue Note (MIN/MIV) Execution
The system SHALL record Material Issue Notes (MIN) documenting material items, approved quantities, source store, recipient employee, destination machine asset or cost center, and operational purpose.

#### Scenario: Issuing crusher cone mantle to primary plant
- **WHEN** stores issues a cone mantle with approved MIN referencing machine asset "Cone Crusher #2" and cost center "Secondary Crushing"
- **THEN** the system deducts the mantle from available stores stock, posts consumption cost to the machinery maintenance account, and logs the issuing storekeeper

### Requirement: Material Return Note (MRtn) to Stores
The system SHALL allow unconsumed or salvageable issued materials to be returned to stores with an approved Material Return Note (MRtn), restoring stock and crediting the cost center.

#### Scenario: Returning unused lubricants to workshop store
- **WHEN** maintenance returns 2 unopened 20L pails of gear oil with an approved return note
- **THEN** the system increments workshop inventory balance by 40 Litres and reverses the departmental expense entry

### Requirement: Inter-Yard and Stock Transfer Notes (STN)
The system SHALL execute multi-step Stock Transfer Notes (STN) tracking transfer dispatch, in-transit state, and destination receipt between raw stone yards, stockpile bays, and store locations.

#### Scenario: Stock transfer between stockpiles
- **WHEN** 150 MT of 20mm aggregate is transferred from Stockpile Yard A to Bunkers Line B
- **THEN** the system records dispatch from Yard A, maintains in-transit status during movement, and completes receipt at Line B without artificial inventory gain or loss
