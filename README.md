# miniAngular

Minimal monorepo scaffold for the miniAngular project.

Getting started

1. Install dependencies (uses `npm` workspaces):

```bash
npm install
```

2. Build all packages and apps:

```bash
npm run build --workspaces
```

3. Build a specific package (example):

```bash
npm run build --workspace=@miniangular/core
```

Notes

- This repository uses `npm` workspaces and a strict TypeScript baseline.
- Node 18+ is recommended.
Repo structure

```
miniAngular/
	packages/
		common/      # shared utilities
		core/        # runtime primitives
		compiler/    # template compiler (future)
		cli/         # developer CLI tools
	apps/
		playground/  # example app
	tsconfig.base.json
	tsconfig.json
	package.json
```

How to add a new package

See docs/adding-packages.md for exact steps and common pitfalls.

Common setup failures and fixes

- "Missing composite option": ensure `composite: true` in package `tsconfig.json`.
- "Circular reference" errors: check `references` and remove cycles.
- If types are not found, run `npm run build --workspaces` to produce declarations.
