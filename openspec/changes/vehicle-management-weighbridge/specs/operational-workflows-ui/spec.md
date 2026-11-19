## MODIFIED Requirements

### Requirement: Weighbridge Inward Slip Entry
The system SHALL provide an inward material entry interface supporting on-site electronic weighbridge gross/tare capture, external weighbridge slip recording, or manual approved quantity entry according to the company's active weighbridge mode, and automatically calculate net metric tonnage, validate gate entry linkage, and increment boulder inventory atomically.

#### Scenario: Record weighbridge slip
- **WHEN** weighbridge operator enters vehicle, supplier, gross weight, and tare weight
- **THEN** system validates weights, calculates net MT, posts to `POST /api/inventory/inwards`, verifies active gate entry linkage, and generates an official slip number.

#### Scenario: Record inward slip with external weighbridge or manual mode
- **WHEN** inward entry is submitted under Mode B (External) or Mode C (Manual)
- **THEN** system validates external slip metadata or manual quantity declaration and updates inventory and gate trip status accordingly without fabricating sensor weights.
