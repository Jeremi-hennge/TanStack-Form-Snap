# Contributing

Thanks for helping improve TanStack Form Snap. This repository is currently
private, but the project is structured so it can be opened later without
rewriting the process.

## Development Setup

Install dependencies:

```sh
pnpm install
```

Run the full local validation suite:

```sh
pnpm validate
```

Run the example app:

```sh
pnpm example:dev
```

## Pull Request Checklist

- Keep changes focused on one problem or feature.
- Add or update examples when behavior changes.
- Run `pnpm validate` before requesting review.
- Update `README.md`, `CHANGELOG.md`, or docs when public behavior changes.
- Avoid committing generated outputs such as `dist/`, example builds, and
  package tarballs.

## Commit Style

Use short, imperative commit messages:

```text
Add field error render props
Fix control aria-describedby wiring
Document private release flow
```

## API Changes

TanStack Form Snap exposes small primitives, so API changes should be
deliberate. For changes to exported component names, props, package entry
points, peer dependencies, or runtime behavior, include:

- The user-facing motivation.
- Migration notes when existing usage changes.
- Example updates that show the new behavior.

## Release Process

See [docs/RELEASING.md](docs/RELEASING.md).
