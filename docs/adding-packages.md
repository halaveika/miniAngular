# Adding a new package

Steps to add a new package consistent with workspace references and strict TS:

1. Create folder under `packages/yourpkg` with `src/`.
2. Add `package.json` with `name` and `exports` pointing to `dist`.
3. Add `tsconfig.json` extending root `tsconfig.base.json` and set `composite: true`.
4. Add any `references` to packages this package depends on.
5. Add `build` and `typecheck` scripts using `tsc -b`.
6. Run `npm install` then `npm run build --workspaces` to validate references.

Common pitfalls

- Circular references: always ensure dependencies point in one direction.
- Missing `composite: true` will break project references.
- When adding exports, ensure only public entry files are exposed.
