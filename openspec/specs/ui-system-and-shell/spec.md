# UI System and Shell Specification

## Purpose

Provides a cohesive enterprise design system, semantic styling tokens, accessible UI components, resilient application shell, and global error boundaries for the desktop client.

## Requirements

### Requirement: Enterprise Design Tokens and Palette
The desktop application SHALL enforce a unified, professional enterprise color palette using semantic CSS tokens: Primary Navy (`#142D4E`), Sidebar Navy (`#10233E`), Primary Blue (`#2563EB`), Application Background (`#F5F7FB`), Card Surface (`#FFFFFF`), Text Primary (`#172B4D`), Text Muted (`#64748B`), Border (`#E2E8F0`), Success (`#15803D`), Warning (`#D97706`), and Danger (`#DC2626`).

#### Scenario: Visual theme consistency
- **WHEN** any screen or component is rendered in the desktop client
- **THEN** it strictly utilizes semantic design system tokens with consistent contrast ratios (>= 4.5:1) and zero scattered hardcoded colors.

### Requirement: Tabular Numerals for Financial Data
The system SHALL render all monetary amounts, weights in metric tonnes, quantities, percentages, and serial numbers using fixed-width tabular numerals (`font-variant-numeric: tabular-nums`).

#### Scenario: Financial alignment
- **WHEN** financial figures or weight metrics are displayed in tables or summaries
- **THEN** numbers align vertically on decimal points and do not jitter during real-time balance updates.

### Requirement: Application Shell with Live Connectivity
The desktop layout SHALL provide a collapsible branded sidebar, current financial year badge, authenticated user role indicator, and a live health probe indicating real backend connection status.

#### Scenario: Backend disconnection
- **WHEN** the local backend server or LAN connection becomes unreachable
- **THEN** the status badge switches to "Offline / Disconnected", displays an informative warning, and provides an automatic retry mechanism without crashing the UI.

### Requirement: Top-Level Error Boundary
The React application SHALL wrap all navigation routes and modules with an accessible Error Boundary that catches runtime rendering exceptions and presents a recovery interface.

#### Scenario: Unexpected component crash
- **WHEN** an unhandled JavaScript or rendering exception occurs in any child view
- **THEN** the application presents a recovery view with a "Reload View" button and error details rather than a blank white screen.
