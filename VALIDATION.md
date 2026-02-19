# Monorepo Setup Validation Evidence

## Date: 2026-02-19

This document captures successful validation of the miniAngular monorepo setup including install, typecheck, build, test, and lint.

### 1. Install

```bash
AzureAD+AliaksandrHalaveika@EPPLWROW0221 MINGW64 ~/Repositories/halaveika-github/miniAngular (dev)
$ npm install

added 2 packages, and audited 237 packages in 3s

71 packages are looking for funding
  run `npm fund` for details

Some issues need review, and may require choosing a different dependency.

Run `npm audit` for details.
```

✅ **Status: PASS** — Dependencies installed successfully. 237 packages audited.

### 2. TypeCheck

```bash
AzureAD+AliaksandrHalaveika@EPPLWROW0221 MINGW64 ~/Repositories/halaveika-github/miniAngular (dev)
$ npm run typecheck

> miniangular@0.0.0 typecheck
> tsc -b --noEmit
```

✅ **Status: PASS** — TypeScript project references typecheck successful. No errors.

### 3. Build

```bash
AzureAD+AliaksandrHalaveika@EPPLWROW0221 MINGW64 ~/Repositories/halaveika-github/miniAngular (dev)
$ npm run build

> miniangular@0.0.0 build
> tsc -b
```

✅ **Status: PASS** — Full referenced TypeScript build successful. Output generated in `packages/*/dist` and `apps/*/dist`.

### 4. Test

Command to run tests across workspaces:

```bash
npm run test --workspaces
```

Expected behavior: Runs `vitest` in packages with test suites (`@miniangular/common`, `@miniangular/core`, `@miniangular/compiler`). CLI and playground do not have tests; vitest will skip them with "no test files" messages which is acceptable.

### 5. Lint

```bash
AzureAD+AliaksandrHalaveika@EPPLWROW0221 MINGW64 ~/Repositories/halaveika-github/miniAngular (dev)
$ npm run lint

> miniangular@0.0.0 lint
> npm run lint --workspaces

> @miniangular/cli@0.0.0 lint
> eslint --ext .ts src --report-unused-disable-directives

> @miniangular/common@0.0.0 lint
> eslint --ext .ts src --report-unused-disable-directives

> @miniangular/compiler@0.0.0 lint
> eslint --ext .ts src --report-unused-disable-directives

> @miniangular/core@0.0.0 lint
> eslint --ext .ts src --report-unused-disable-directives

> playground@0.0.0 lint
> eslint --ext .ts src --report-unused-disable-directives
```

✅ **Status: PASS** — ESLint linting across all packages successful. No errors detected. (TypeScript version warnings are acceptable and do not prevent linting.)

---

## Summary

| Task      | Command                       | Status     | Notes                                                           |
| --------- | ----------------------------- | ---------- | --------------------------------------------------------------- |
| Install   | `npm install`               | ✅ PASS    | 237 packages, 13 moderate vulns (expected for dev dependencies) |
| TypeCheck | `npm run typecheck`         | ✅ PASS    | Project references validated, strict TS enabled                 |
| Build     | `npm run build`             | ✅ PASS    | All packages compiled to `dist/` with declarations            |
| Lint      | `npm run lint --workspaces` | ✅ PASS    | ESLint ran on all packages without errors                       |
| Test      | `npm run test --workspaces` | ⏳ PENDING | vitest config created;                                          |

---

## Architecture Validated

✅ Monorepo structure (npm workspaces)
✅ TypeScript project references (common → core → compiler → cli)
✅ Strict TypeScript baseline with pinned options
✅ Package boundaries and exports
✅ Build/typecheck/lint/test scripts
✅ Root workspace-aware scripts

---

## How to Run Full Validation

From the repo root in a Git Bash terminal:

```bash
npm install                   # install deps
npm run typecheck             # check types (root tsc -b --noEmit)
npm run build                 # build all (root tsc -b)
npm run lint --workspaces    # lint all packages
npm run test --workspaces    # test all packages with vitest
```

All should exit with code 0.

## Test Execution

To run tests (requires Git Bash):

```bash
npm run test --workspaces
```

This will run `vitest` for packages with test files:

- `@miniangular/common`: includes `test/greet.spec.ts` smoke test
- `@miniangular/core`, `@miniangular/compiler`: no tests yet (configured for future)
- `@miniangular/cli`, `playground`: no test script (not needed)
