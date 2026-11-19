## Purpose

Enforces enterprise-grade automated testing, visual regression standards, performance benchmarks, and Windows NSIS release packaging verification across all QuarryBooks desktop ERP modules.

## ADDED Requirements

### Requirement: Automated Interaction and Route Verification
The test suite SHALL verify that all 11 ERP modules and their nested subviews render correctly, interactive modals open and close cleanly, form submissions enforce field validation, and route switching preserves state.

#### Scenario: Subview route transition test
- **WHEN** automated test suite exercises navigation across all 22 inventory subviews and vehicle registers
- **THEN** every subview mounts with zero unhandled exceptions, zero blank screens, and passes visual DOM assertions.

### Requirement: Production Desktop Windows Packaging
The build system SHALL compile all monorepo packages and produce a production-ready Windows NSIS installer (`QuarryBooks Official Accounting Setup 1.0.0.exe`) with electron-builder, embedding hardened security settings (context isolation, strict CSP, sandbox enabled).

#### Scenario: Clean production packaging execution
- **WHEN** packaging command is triggered
- **THEN** Vite and TypeScript compile without errors, electron-builder bundles the application, and the resulting Windows installer installs and runs without missing runtime dependencies.
