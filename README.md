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

All commands are executable from the repository root and use `npm workspaces` to coordinate execution:

| Command | Purpose | Output |
|---------|---------|--------|
| `npm install` | Install dependencies for all packages | `node_modules/`, `package-lock.json` |
| `npm run typecheck` | Type-check without building (strict mode enforced) | No errors if successful |
| `npm run build` | Build all packages to `dist/` with declarations | `.js`, `.d.ts`, `.d.ts.map` files |
| `npm run build:packages` | Build only packages (excludes apps) | Package dist/ artifacts |
| `npm run build:apps` | Build only apps | App dist/ artifacts |
| `npm run lint` | Lint all packages with ESLint | ESLint report (strict rules) |
| `npm run test --workspaces` | Run all tests (vitest + smoke tests) | Test results |
| `npm run clean` | Remove all build artifacts and node_modules | Clean state |
| `npm run dev` | Run start scripts in all packages (development) | Package-specific output |

## TypeScript Configuration

- **Strict Mode**: Enabled globally in `tsconfig.base.json`  
  - `strict: true` — All strict checks enabled
  - `noUncheckedIndexedAccess: true` — Prevent unsafe index access
  - `noImplicitOverride: true` — Require explicit override keyword
  - `exactOptionalPropertyTypes: true` — Strict optional property handling
  
- **Project References**: Root `tsconfig.json` uses TypeScript project references for incremental builds and type safety across packages.

- **Module Resolution**: `node` — supports ES2022 modules with proper esModuleInterop

## Building & Running

### From Clean Environment
```bash
# Complete build pipeline (as CI would do)
npm install
npm run typecheck
npm run build
npm run lint
npm run test --workspaces
```

### Development Workflow
```bash
# During development, use typecheck for fast feedback
npm run typecheck

# Build when ready to test artifacts
npm run build

# Run specific package command
npm run build --workspace=@miniangular/core
npm run test --workspace=@miniangular/common
```

### Testing
```bash
# Run all tests across packages
npm run test --workspaces

# Run specific package tests only
npm run test --workspace=@miniangular/common

# Test files are located in: packages/*/test/*.spec.ts
```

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

### "Missing composite option" error
Ensure `composite: true` is set in the package's `tsconfig.json`:
```json
{
  "compilerOptions": {
    "composite": true
  }
}
```

### "Circular reference" errors
Check that all `references` in `tsconfig.json` files follow the acyclic dependency chain. Use `npm run typecheck` to identify the problematic reference.

### "Cannot find module" or type errors
1. Ensure dependencies have been built: `npm run build`
2. Verify `@miniangular/*` imports point to correct package names  
3. Check that the imported package exports are defined in its `package.json` exports field

### Build takes long time
Use workspace-scoped builds to avoid unnecessary compilation:
```bash
# Only rebuild affected package
npm run build --workspace=@miniangular/core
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
✅ Root-level `typecheck`, `build`, `lint`, `test` commands all succeed  
✅ Deterministic builds from clean environment  
✅ Package declarations (`.d.ts`) generated correctly  
✅ Type checking enforces all strict rules (see `VALIDATION.md` for evidence)

## See Also

- [VALIDATION.md](VALIDATION.md) — Detailed validation evidence and test results  
- [docs/adding-packages.md](docs/adding-packages.md) — Guide to adding new packages  
- [docs/tsconfig-flags.md](docs/tsconfig-flags.md) — TypeScript compiler flag reference
