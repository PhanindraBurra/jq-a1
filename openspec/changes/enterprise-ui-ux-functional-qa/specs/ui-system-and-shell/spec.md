## MODIFIED Requirements

### Requirement: Enterprise Design Tokens and Palette
The desktop application SHALL enforce a unified, professional enterprise color palette using semantic CSS tokens: Primary Charcoal (`#1A1A1A`), Surface Graphite (`#2A2A2A`), Primary Accent Gold (`#F5B400`), Accent Dark Gold (`#D49B00`), Application Background (`#F8F9FA`), Card Surface (`#FFFFFF`), Text Primary (`#111827`), Text Muted (`#6B7280`), Border Subdued (`#E5E7EB`), Success Emerald (`#059669`), Warning Amber (`#D97706`), and Danger Crimson (`#DC2626`).

#### Scenario: Visual theme consistency
- **WHEN** any screen or component is rendered in the desktop client
- **THEN** it strictly utilizes semantic design system tokens with consistent contrast ratios (>= 4.5:1) and zero scattered hardcoded colors.

## ADDED Requirements

### Requirement: Universal Interactive Control States
All interactive components (buttons, tabs, inputs, dropdown items, table rows, and modal triggers) SHALL provide visible feedback for default, hover (120–180ms), focus-visible, active/pressed, and disabled states with zero dead or purely decorative elements.

#### Scenario: Asynchronous button execution
- **WHEN** user clicks an asynchronous action button (e.g. Save, Post, Approve, Submit)
- **THEN** the button immediately transitions to a loading state with spinner, disables pointer events to prevent accidental duplicate submission, and only displays success/error feedback after backend confirmation.

### Requirement: Reusable Enterprise Data Tables
The system SHALL provide standardized data tables featuring column sorting, server-side pagination, text search filtering, category selectors, clear empty states with actionable buttons, and functional contextual three-dot menus.

#### Scenario: Data table empty state recovery
- **WHEN** a data table query returns zero matching records
- **THEN** the table displays an informative empty state illustration, clear explanation, and a relevant primary action button (e.g., "Create First Record").
