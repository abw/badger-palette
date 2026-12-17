# CLAUDE.md

`@abw/badger-palette`: a Node CLI and library which generates SCSS colour
files for Badger CSS. Extracted from `../badger-css`. See README.md.

## Commands

    pnpm test          # one-off test run
    pnpm lint
    pnpm typecheck
    pnpm build         # tsc into dist/

## Notes

- Strict TypeScript, ESM only, `NodeNext`: relative imports end in `.js`.
- No bundler. `src/version.ts` reads `../package.json` at run time.
- `test/expected/` is the exact output for `examples/`. It is used to build
  Badger CSS, so only change it when a change in output is intended.
- Code style: no semicolons, single quotes, 2-space indent, no final newline.
- Never publish. Andy does that.
