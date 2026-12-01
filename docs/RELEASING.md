# Releasing

Releases are private and GitHub-only for now. The package is marked
`"private": true` and is not published to npm.

## Release Checklist

1. Make sure `main` is green in CI.
2. Update `CHANGELOG.md`.
3. Choose the release type: patch, minor, or major.
4. Push the version commit and tag.
5. Confirm the GitHub Release contains the package `.tgz` artifact.

## Preview The Package

```sh
pnpm pack:dry
```

## Release The Current Version

Use this when `package.json` already has the version you want to release:

```sh
pnpm release:tag
pnpm release:push
```

## Create A New Version

Patch release:

```sh
pnpm release:patch
pnpm release:push
```

Minor release:

```sh
pnpm release:minor
pnpm release:push
```

Major release:

```sh
pnpm release:major
pnpm release:push
```

The release workflow validates the tag against `package.json`, builds the
package and example app, creates a packed `.tgz`, and attaches it to a private
GitHub Release.
