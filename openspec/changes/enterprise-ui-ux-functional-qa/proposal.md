## Why

While QuarryBooks Application A has achieved deep backend domain functionality and 100% test pass rates across financial, crushing production, and stores engines, the desktop user experience requires complete commercial-grade polish. Operational screens exhibited usability friction, including horizontal tab wrapping, server disconnection banners on network restarts, unhandled blank fallbacks, and inconsistent interactive button feedback. This change establishes the approved enterprise Charcoal (`#1A1A1A`) and Gold (`#F5B400`) design system across all 11 ERP modules, enforces non-negotiable functional completeness standards (zero decorative controls, zero fake timeouts, working refresh operations), and hardens local LAN server connectivity and QA automation for Windows desktop deployments.

## What Changes

- **Enterprise Design System & Theme Tokens**: Apply the approved enterprise visual hierarchy (Charcoal navigation, Gold accents, Graphite headings, clean borders, high-density layouts, accessible contrast) consistently across all 11 modules and subviews.
- **Premium Inventory Dashboard**: Upgrade the Inventory Overview with 5 live KPI cards (Total Stock Value, Low Stock Items, Pending GRNs, Open POs, Critical Spares), real-time stock distribution, quick action launchers, and automated reorder triggers.
- **Universal Interactive Controls & Feedback**: Implement explicit hover, focus, active, pressed, and disabled states across all buttons, dropdowns, and form elements, accompanied by micro-transitions (120–250ms), loading spinners, and toast notifications.
- **Unified Refresh Standard**: Implement atomic data re-fetching across Vehicle Management, Inventory, Sales, Purchases, and Production with loading spinners, filter/pagination state preservation, and graceful retry on network failure.
- **LAN Server Connectivity & Error Recovery**: Harden API client and NestJS CORS configuration against offline/reconnect transients; replace abrupt "Failed to fetch" alerts with structured diagnostic recovery banners and offline local cache.
- **Reusable Enterprise Data Tables & Forms**: Standardize data tables with column sorting, server-side pagination, search, category filters, and functional contextual three-dot menus; standardize forms with field validation and unsaved change protection.
- **Full Monorepo QA Automation & Installer Packaging**: Expand automated test coverage across renderer interactions, API error states, and package the release Windows NSIS desktop installer.

## Capabilities

### New Capabilities
- `enterprise-quality-assurance`: Comprehensive end-to-end user interaction testing, visual regression audit, local LAN server connectivity recovery, and production Windows desktop packaging verification.

### Modified Capabilities
- `ui-system-and-shell`: Refine enterprise Charcoal/Gold design tokens, interactive control states (hover, focus, active, disabled), notification toasts, and standard data table components.
- `operational-workflows-ui`: Standardize unified module headers, dynamic breadcrumbs, consistent refresh mechanics, and duplicate-submission prevention on all forms.

## Impact

- **Affected Code**: `apps/desktop/src/renderer/src/` (UI components, layout, module views), `apps/desktop/src/renderer/src/services/api/client.ts`, `apps/api/src/main.ts` (CORS and health), and shared design tokens.
- **APIs**: Health probes, connection status heartbeat, and streamlined response schemas.
- **Dependencies**: No external runtime dependencies added; leverages existing Tailwind CSS, Lucide React, and NestJS toolchain.
- **Systems**: Electron main/renderer IPC, local PostgreSQL 16 persistence, and Windows NSIS packaging.
