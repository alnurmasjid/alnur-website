# Alnur website: exact published release files

This directory mirrors the static assets and bundled Worker modules published on December 3, 2026 for Cloudflare Worker `alnur-website`, version `4bb79331-39c0-4387-a7d5-f90e98257ac4`, deployment `12acbd75-2018-4c29-93bb-591d169211c4`. The 287 files in `assets/` and three files in `runtime/` match the active release. This is the deployable artifact, not a complete Astro source checkout. The original root Astro project and its existing GitHub build check are historical; do not publish their build output over this release.

- `assets/`: published HTML, CSS, JavaScript, photos, documents, redirects, headers, and site metadata. Keep Quest assets and legacy routes unless explicitly changing them.
- `runtime/`: the published `_headers` and `_redirects`. The Worker file `worker.js` is not in this public repository because it holds volunteer account records. The authorized publisher keeps the published copy and puts it back in `runtime/` before uploading. Do not rebuild an older Worker or remove Quest's existing database or secret bindings.
- `wrangler.example.json`: deployment configuration **shape only**. It cannot be used as-is. The publisher keeps the verified live configuration in a separate private working copy, not GitHub. Cloudflare holds the existing secret values; they are not needed in source or chat.

Claude authors changes on GitHub. A GitHub commit is not approval to publish. The publisher takes the exact approved main revision into a clean working copy and publishes it without editing tracked files.

## Publishing after Amine approves

Only the authorized publisher runs these commands. Use the institutional Alnur Mosque Islamic Center Cloudflare account and the existing `alnur-website` Worker. Do not connect a GitHub auto-deployment, change DNS, alter protected bindings, or re-enable public previews. Copy the validated private `wrangler.json` next to `assets/` and `runtime/` in the disposable release working copy. Never commit it.

From that working copy (Wrangler 4.134.0):

```sh
npx --yes wrangler@4.134.0 deployments list --config wrangler.json
npx --yes wrangler@4.134.0 deploy --dry-run --strict --config wrangler.json --outdir .dry-run
npx --yes wrangler@4.134.0 versions upload --config wrangler.json --message "Approved GitHub main release"
```

Record the currently active and uploaded version IDs as `BASE` and `CANDIDATE`. Check the candidate's bindings, runtime and expected complete asset list. With normal traffic still on the base version:

```sh
npx --yes wrangler@4.134.0 versions deploy "${BASE}@100%" "${CANDIDATE}@0%" --config wrangler.json --yes
curl -fsS -H "Cloudflare-Workers-Version-Overrides: alnur-website=\"${CANDIDATE}\"" https://www.alnurmasjid.org/en/
```

Test the staged site's locales, full asset paths, prayer endpoint and official fallback, Quest recap and public board, protected routes, and legacy/Ramadan redirects without submitting real data. If checks pass and current traffic is still as expected:

```sh
npx --yes wrangler@4.134.0 versions deploy "${CANDIDATE}@100%" --config wrangler.json --yes
npx --yes wrangler@4.134.0 deployments list --config wrangler.json
```

Repeat the checks on the public URLs without any override. Record the approved Git commit, deployment, current version, immediate previous version, and checks. Rollback is a version switch to the immediately prior verified version; do not roll back live database records. Recheck version and bindings before any authorized rollback.

See [Cloudflare version commands](https://developers.cloudflare.com/workers/wrangler/commands/workers/) and [version overrides](https://developers.cloudflare.com/workers/versions-and-deployments/version-overrides/).
