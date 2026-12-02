# Submodule collection experiment

## Objective

Keep the GSF source repository and its document-oriented layout unchanged while
maintaining an independently governed AI Primitives Hub collection. The
collection references the existing skill inside a Git submodule, following the
pattern of
[devops.slidev-skills-collection](https://github.com/Amadeus-xDLC/devops.slidev-skills-collection).
The submodule pins the whole upstream repository, not a single folder.

## Baseline and tooling

- Upstream: `Green-Software-Foundation/reference-implementations`, commit
  `03fd6047cfe30cd76514ae5355cee47947078950`.
- Entry: `upstream/reference-implementations/tools/gsf/green-code-skill/SKILL.md`.
- Node 24; isolated, pinned `@ai-primitives-hub/cli` 0.2.2.
- The documented VS Code **AI Primitives Hub: Scaffold Project** wizard was not
  callable from the agent session. The documented CLI collection scaffold was
  used instead, with a deliberately minimal repository, not an assertion that
  the VS Code template was run or reproduced in full.

## Validation and release boundary

Initialize submodules, run `npm ci`, `npm run validate` and `npm test`.
The test compares every bundled skill file byte-for-byte against the submodule
gitlink in the committed overlay, checks the archive inventory, manifest
digests and parent-revision provenance. CI checks out submodules recursively.

The installed 0.2.1 builder failed to resolve a skill inside the committed
gitlink; the pinned 0.2.2 builder can build it. Local validation is separate
from GitHub source discovery and target installation. Publishing is an explicit
manual workflow; neither a push nor local tests create a release. The workflow
uses the `green-code-v0.1.1` release tag and supplies the ZIP and standalone
manifest. Its behavior and real installation still require remote verification.

The local dependency install reported eight moderate advisory findings; review
the current `npm audit` output and upstream fixes before production adoption.
No speculative overrides have been applied.

## Updating and reversibility

Review upstream changes and license, update the submodule to an intentional
commit, bump collection/package/build/release versions together, and run the
checks before publishing. The GitHub workflow must have Actions and release
permissions available. An upstream change that moves or removes the skill is
expected to fail validation rather than silently substitute another path.

This repository can be archived or removed independently after a safety check;
the original source and other experiments remain untouched. Unpublished local
artifacts are under ignored `dist/` and `node_modules/`.
