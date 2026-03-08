# miniAngular CLI - Project Generator

## Overview

The `mini-ng` command-line tool enables developers to scaffold new miniAngular projects with a single command. This implements the core workflow for the first developer-facing tool in the miniAngular framework.

## Installation

The CLI is available as `@miniangular/cli`. When installed, the `mini-ng` command becomes available globally:

```bash
npm install -g @miniangular/cli
```

Or use it directly with `npx`:

```bash
npx @miniangular/cli new my-app
```

## Commands

### `mini-ng new <name> [--dry-run]`

Creates a new miniAngular project scaffold.

**Arguments:**
- `<name>`: Project directory name (required)
  - Must start with a letter
  - Can contain letters, numbers, hyphens, and underscores
  - Cannot be a reserved name (e.g., `node_modules`)
  - Cannot contain path separators

**Options:**
- `--dry-run`: Preview the scaffold without creating files (optional)

**Examples:**

```bash
# Create a new project
mini-ng new my-app

# Dry-run to preview files
mini-ng new my-app --dry-run
```

## Generated Scaffold

When you run `mini-ng new <name>`, the following structure is created:

```
<name>/
├── package.json        # Project metadata and build scripts
├── tsconfig.json       # TypeScript configuration
└── src/
    └── index.ts        # Entry point
```

### Generated Files

**package.json:**
- Sets project name and version (0.0.0)
- Includes `build` and `typecheck` scripts using `tsc`
- Marked as private

**tsconfig.json:**
- Inherits compiler settings for miniAngular projects
- Targets ES2020 with strict type checking
- Includes TypeScript declarations

**src/index.ts:**
- Simple starter file with console.log example

## Next Steps

After generation, users see clear instructions:

```
Next steps:
  cd <name>
  npm install
  npm run build
```

## Error Handling

The CLI validates input and provides clear error messages:

```bash
# Invalid names
mini-ng new bad/name
# Error: Project name must not contain path separators.

mini-ng new _private
# Error: Invalid project name. Use letters, numbers, hyphens or underscores, and start with a letter.

mini-ng new node_modules
# Error: "node_modules" is a reserved name and cannot be used.

# Filesystem conflicts
mini-ng new existing-app  # if directory already exists
# Error: Directory "existing-app" already exists.
```

## Testing

Run the test suite to verify scaffold generation:

```bash
npm run test --workspace=@miniangular/cli
```

Tests cover:
- ✅ Valid and invalid name validation
- ✅ Successful project creation
- ✅ Dry-run mode (no files written)
- ✅ Directory conflict detection
- ✅ CLI argument parsing and error messages

## Acceptance Criteria (Met)

- ✅ `mini-ng new <name>` creates expected project scaffold
- ✅ Invalid names and path conflicts fail with clear guidance
- ✅ Generated files are valid TypeScript
- ✅ Success output includes actionable next steps
- ✅ Comprehensive tests validate generation and error paths

## Architecture

The CLI is structured in two modules:

1. **generator.ts**: Core scaffolding logic
   - `validateProjectName()`: Input validation
   - `createProject()`: File generation
   - `prepareFiles()`: Template rendering
   - Error handling and atomic operations

2. **index.ts**: CLI entry point
   - Command parsing (`new <name>`)
   - Option handling (`--dry-run`)
   - Error formatting and exit codes
   - Testable `main()` function

## Future Enhancements

Possible extensions (out of scope for P1-T2):
- Multiple starter presets/templates
- Interactive wizards
- Component generation (`mini-ng generate component`)
- Plugin scaffolding
- Custom configuration templates
