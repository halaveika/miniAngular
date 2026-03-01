# miniAngular

Minimal monorepo scaffold for the miniAngular project with strict TypeScript, workspace-based structure, and deterministic builds.

## Quick Start

### Prerequisites

- **Node.js**: 18.0.0 or higher  
- **npm**: 9.0.0 or higher (uses `npm` workspaces)

### Installation & Validation

```bash
# Clone and navigate to the repository
git clone <repo-url>
cd miniAngular

# Install all dependencies
npm install

# Run full validation pipeline
npm run typecheck      # Type-check all packages with strict settings
npm run build          # Build all packages with TypeScript project references
npm run lint           # Lint all packages with ESLint
npm run test           # Run all tests (vitest + smoke tests)
```

Each command should exit with code 0 and complete successfully.

## Repo Structure

```
miniAngular/
├── packages/
│   ├── common/       # Shared utilities (no dependencies)
│   ├── core/         # Runtime primitives (depends on common)
│   ├── compiler/     # Template compiler (depends on core)
│   └── cli/          # Developer CLI tools (depends on compiler)
├── apps/
│   └── playground/   # Example application (depends on core)
├── tsconfig.base.json    # Shared TypeScript configuration
├── tsconfig.json         # Root project references
├── vitest.config.ts      # Test runner configuration
└── package.json          # Workspace root definition
```

## Available Commands

All commands are executable from the repository root and enforce consistency across all packages:

| Command | Purpose | Notes |
|---------|---------|-------|
| `npm install` | Install dependencies for all packages | Installs all workspace packages |
| `npm run lint` | ESLint static analysis across packages | Uses TypeScript-aware rules; strict |
| `npm run typecheck` | Type-check with strict settings (no build) | Uses TypeScript project references |
| `npm run build` | Build all packages to `dist/` with declarations | Incremental, respects package references |
| `npm run build:packages` | Build only packages (excludes apps) | Faster for package-only development |
| `npm run build:apps` | Build only apps | Faster for app-only development |
| `npm run test` | Run all vitest tests across workspace | Smoke tests verify wiring |
| `npm run check` | Full validation: lint → typecheck → test | **Recommended before every commit** |
| `npm run clean` | Remove all build artifacts and node_modules | Returns to clean state |
| `npm run dev` | Run start scripts in all packages | For local development |

## TypeScript Configuration

- **Strict Mode**: Enabled globally in `tsconfig.base.json`  
  - `strict: true` — All strict checks enabled
  - `noUncheckedIndexedAccess: true` — Prevent unsafe index access
  - `noImplicitOverride: true` — Require explicit override keyword
  - `exactOptionalPropertyTypes: true` — Strict optional property handling
  
- **Project References**: Root `tsconfig.json` uses TypeScript project references for incremental builds and type safety across packages.

- **Module Resolution**: `node` — supports ES2022 modules with proper esModuleInterop

## Building & Running

### Pre-Commit Quality Gate
Before committing code, run the `check` command to validate lint, types, and tests:
```bash
npm run check
```
This runs (in order):
1. **Lint** (`npm run lint`) — ESLint with TypeScript rules
2. **Type Check** (`npm run typecheck`) — Strict TypeScript validation  
3. **Test** (`npm run test`) — Vitest suite execution

Exit code 0 means all checks passed. Fix any reported issues before committing.

### From Clean Environment
```bash
# Complete validation pipeline (as CI would do)
npm install
npm run check          # Runs lint → typecheck → test
npm run build          # Build all packages with declarations
```

### Development Workflow
```bash
# Type-check only (fast feedback during development)
npm run typecheck

# Format and lint code
npm run lint           # Check for violations
npm run lint --fix     # Auto-fix fixable issues (through ESLint)

# Test a specific package
npm run test -- packages/common  # Run only common package tests

# Build specific package (incremental)
npm run build --workspace=@miniangular/core

# Full local validation before pushing
npm run check
```

### Testing & Linting

**Vitest** is configured to discover tests in `**/ test/**/*.spec.ts` patterns:
```bash
# Run all tests
npm run test

# Watch mode (for development)
npm run test -- --watch

# Run specific package tests
npm run test -- packages/common
```

**ESLint** configuration enforces TypeScript rules:
- Uses `@typescript-eslint/parser` for TS-aware analysis
- Extends `plugin:@typescript-eslint/recommended`
- Prettier integration for consistent formatting
- Ignores: `dist/`, `node_modules/`

```bash
# Check all code
npm run lint

# Auto-fix fixable violations
npm run lint -- --fix
```

## Using the CLI

### mini-ng - Project Scaffolding Tool

The `mini-ng` CLI provides a command to quickly scaffold new miniAngular projects:

```bash
# Create a new project
mini-ng new my-app

# Preview what would be created (no files written)
mini-ng new my-app --dry-run
```

The scaffold creates a minimal but complete miniAngular starter project with:
- `package.json` with build scripts
- `tsconfig.json` with strict TypeScript configuration  
- `src/index.ts` starter entry point

**After scaffolding**, follow the printed next steps:
```bash
cd my-app
npm install
npm run build
```

See [docs/cli.md](docs/cli.md) for complete CLI documentation.

## How to Add a New Package

See [docs/adding-packages.md](docs/adding-packages.md) for step-by-step instructions, including:

1. Creating directory structure  
2. Configuring `tsconfig.json` with correct references  
3. Defining `package.json` with appropriate exports  
4. Adding to root `tsconfig.json` references

## Circular Dependency Validation

This monorepo is designed to prevent circular dependencies through TypeScript project references and strict folder isolation:

- **Dependency Chain**: `common` → `core` → `compiler` → `cli` (acyclic)  
- **App Dependencies**: `playground` → `core` only
- **Verification**: `npm run typecheck` will fail if circular references are introduced

To verify no cycles exist:
```bash
npm run typecheck  # TS1023 error if cycles detected
```

## Troubleshooting

### Lint errors on import paths
**Error**: `eslint Cannot find module '@miniangular/...'`  
**Solution**: 
- Ensure packages are built: `npm run build`
- Check `package.json` exports field is properly configured
- Verify vitest.config.ts has correct path aliases

### Tests not discovered
**Error**: `vitest No test files found`  
**Solution**:
- Test files must match pattern: `**/*test**/*.spec.ts` or `**/test/**/*.spec.ts`
- Ensure correct extension: `.spec.ts` not `.test.ts`
- Check vitest.config.ts includes pattern

### Type errors in one package block entire build
**Error**: `tsc error TS...` in a single package  
**Reason**: This is intentional — TypeScript project references require all packages to be type-safe  
**Solution**: Fix the type error in the reported package, then rerun `npm run typecheck`

### ESLint reports "unused disable directives"
**Error**: `/* eslint-disable-next-line */ unused`  
**Solution**: Remove the disable comment (rule already fixed or doesn't apply)

### All linting errors appear suddenly after npm install
**Cause**: Version mismatch in eslint or typescript  
**Solution**: 
```bash
npm run clean          # Remove node_modules
npm install            # Fresh install
npm run check          # Validate again
```

## Development Guidelines

- **Package Boundaries**: Each package in `packages/` should be independently useful
- **No Circular Imports**: Enforce with `npm run typecheck` regularly
- **Export Discipline**: Define explicit exports in `package.json`
- **Testing**: Add `.spec.ts` files in `test/` folders; enable with `"test": "vitest run"` script
- **Linting**: All code must pass `npm run lint` (ESLint + TypeScript strict checks)

## Validation Evidence

This setup has been validated to ensure:

✅ Monorepo structure with npm workspaces  
✅ TypeScript strict mode enabled across all packages  
✅ No circular project references (DAG verified)  
✅ Root-level `lint`, `typecheck`, `build`, `test`, `check` commands all succeed  
✅ Deterministic builds from clean environment  
✅ Package declarations (`.d.ts`) generated correctly  
✅ Type checking enforces all strict rules  
✅ ESLint lints all workspace packages with TypeScript rules  
✅ Vitest discovers and runs all `.spec.ts` tests  
✅ Smoke test in `@miniangular/common` validates wiring  
✅ Check command runs quality gates in recommended order (lint → typecheck → test)  

## See Also

- [VALIDATION.md](VALIDATION.md) — Detailed validation evidence and test results  
- [docs/adding-packages.md](docs/adding-packages.md) — Guide to adding new packages  
- [docs/tsconfig-flags.md](docs/tsconfig-flags.md) — TypeScript compiler flag reference
