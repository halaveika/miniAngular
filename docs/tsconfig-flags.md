# TypeScript strict flags and rationale

This document explains non-default strict TypeScript flags enabled in `tsconfig.base.json` and why they help project quality.

- `strict`: Enables a set of strict type-checking options to catch common mistakes early.
- `noUncheckedIndexedAccess`: Treats `obj[key]` as possibly `undefined`, forcing explicit checks and reducing runtime errors when indexing.
- `noImplicitOverride`: Ensures derived class members explicitly use `override` when they replace base class members; prevents accidental API breaking changes.
- `exactOptionalPropertyTypes`: Makes optional properties truly optional (`T | undefined`) instead of widening; encourages correct handling of missing fields.
- `declaration` / `declarationMap`: Emit types for packages so downstream consumers and package references get accurate typing and faster incremental builds.
- `sourceMap`: Helpful for debugging compiled outputs during development.
- `composite`: Required for project references and incremental builds.
