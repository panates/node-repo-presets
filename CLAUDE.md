## Handoff note

A note for the next session goes to `.claude/local/handoff.md`. The folder is git-ignored and the note is never committed. A new note replaces the old one.

## Repository

- pnpm workspace (`pnpm-workspace.yaml`, `pnpm-lock.yaml`). `pnpm install`, `pnpm test` (one mocha run over `packages/*/test`), `pnpm run qc` (one ESLint run from the root over everything). CI runs both; the pre-commit hook runs `qc`.
- Before a release that changes a package's markdown, run `npx prettier . --check` inside that package. Its `prepublishOnly` runs the check from the package directory, and there it rejected a README table that passed from the root (same prettier, same `.prettierrc`), so `@panates/rman-preset` 2.3.0 failed at publish while CI's `test` and `qc` passed.
- Sibling packages depend on each other with `workspace:^`; pnpm writes the real range when it packs. The root lists every tool its own configs import (`eslint`, `globals`, `prettier`, the `@panates/*` presets as `workspace:*`), because pnpm does not hoist undeclared packages.
- The packages are plain JavaScript published in place: no `src/`, no build, no `private: true`, and `.rmanrc.yml` does not extend `@panates/rman-preset`. Run `pnpm run qc` and `pnpm run build`, never `rman lint` or `rman build`: rman 2 ignores scripts that only the root declares. The repository check's build-layout rules fail here by design. Why, and which rules: [docs/decisions/publish-in-place.md](docs/decisions/publish-in-place.md).

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- For codebase questions, first run `graphify query "<question>"` when graphify-out/graph.json exists. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
