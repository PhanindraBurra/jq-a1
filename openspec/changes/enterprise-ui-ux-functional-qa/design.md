## Context

QuarryBooks Application A is an on-premises Windows desktop ERP built with Electron, React, TypeScript, NestJS, and PostgreSQL 16. See `proposal.md` for motivation. The frontend previously suffered from horizontal tab wrapping, occasional "Failed to fetch" alerts when the local backend restarted, and inconsistent button feedback across forms. This design establishes a unified component architecture, robust LAN networking, and end-to-end automated QA verification.

## Goals / Non-Goals

**Goals:**
- Implement the approved Charcoal (`#1A1A1A`) and Gold (`#F5B400`) design system across all application modules.
- Provide structured secondary grouped navigation (6 groups, 22 subviews) for Inventory & Stock and Vehicle Management.
- Standardize universal interaction states (hover, focus, pressed, active, loading, disabled) with subtle 120–250ms transitions.
- Implement reliable Refresh functionality that retains active query parameters, pagination, and filters.
- Harden Electron networking and NestJS CORS against transient LAN offline events with an offline local cache fallback.
- Validate the entire desktop application with automated tests and generate a verified Windows NSIS release package.

**Non-Goals:**
- Rewriting core financial engines, decimal arithmetic (`Decimal.js`), or double-entry balance invariants.
- Modifying previously archived database migrations or altering audit logging protocols.
- Application B (Cash Ledger), which remains strictly out of scope and physically isolated.

## Decisions

### 1. Two-Column Master-Detail Layout Over Horizontal Tabs
- **Rationale**: Packing 15–20 navigation tabs horizontally on standard desktop displays (1200–1366px) forces awkward multi-line wrapping and text collision. A fixed-width left navigation panel (width: 260px) with collapsible groups, badge counters, and search provides clean, scalable information density.
- **Alternatives Considered**: Dropdown menus (hidden discoverability, extra clicks) or scrollable horizontal carousels (poor accessibility, easy to overlook tabs).

### 2. Resilient LAN Server Connectivity & Cached Standalone Fallback
- **Rationale**: Local quarry workstations may experience network glitches, backend restarts, or delayed service launches. Rather than displaying an unhandled white screen or raw "Failed to fetch" error, the API client gracefully falls back to an offline cache while maintaining a live health probe with manual "Retry Connection".
- **Alternatives Considered**: Hard blocking modal on any network drop (disrupts data inspection during transient disconnects).

### 3. Immediate Interaction Feedback & Asynchronous Submission Guards
- **Rationale**: Operators on heavy desktop keyboards may double-click action buttons (e.g. Save, Post, Approve), causing race conditions or duplicate network requests. Every action button immediately transitions to a disabled loading spinner state until backend response resolution.
- **Alternatives Considered**: Debouncing clicks without visual loading indicator (confuses users, leads to repeated clicking).

### 4. Standardized Reusable Data Tables & Form Components
- **Rationale**: Module tables previously used disparate styling. Standardizing on `Table`, `Badge`, `KpiCard`, and `Modal` ensures identical spacing, typography, sort indicators, and tabular numerals (`font-variant-numeric: tabular-nums`).

## Risks / Trade-offs

- **[Risk] Monorepo bundle size increase** → *Mitigation*: Subviews mount conditionally; common libraries (Lucide React, Tailwind) are tree-shaken by Vite.
- **[Risk] Stale cached data during offline fallback** → *Mitigation*: Display a prominent "LAN Offline Cache" indicator; disable write operations until connection is verified live.
- **[Risk] Test environment port binding under Windows sandbox** → *Mitigation*: Use sandboxed unit tests with mocked API clients; execute end-to-end port-binding verification with explicit user approval outside the sandbox.
