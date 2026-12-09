# Updating the upstream version

Upstream is the `ghcr.io/kyonew/dvinyl` image, published by
[Kyonew/DVinyl](https://github.com/Kyonew/DVinyl) for every release, pinned in
`startos/manifest/index.ts` (`images.dvinyl.source.dockerTag`) by tag and multi-arch index digest.

## Determining the upstream version

```bash
gh release view -R Kyonew/DVinyl --json tagName -q .tagName
```

Read the release notes before bumping: DVinyl changes quickly, and a major release may change the
data layout (4.0 moved from MongoDB to SQLite) or add environment variables the package should set.
Compare `.env.example` between the old and new tags.

## Applying the bump

1. Get the index digest of the new tag (tags have no `v` prefix: release `v4.0.1` is image tag `4.0.1`):

   ```bash
   docker buildx imagetools inspect ghcr.io/kyonew/dvinyl:<version> | grep -m1 Digest
   ```

   Confirm `linux/amd64` and `linux/arm64` are both listed in that output.

2. Set `dockerTag` to `ghcr.io/kyonew/dvinyl:<version>@sha256:<digest>`.
3. In `startos/versions/current.ts`, set `version` to `'<version>:0'` and write `releaseNotes` in all five locales.
4. Run `npx tsc --noEmit`.

## Releasing

Pushing `master` with a new `version` publishes it: the Tag and Release workflow builds the package
and publishes it to `https://reg.jother.xyz`. A version already on the registry is skipped.
