# Green Code AI Primitives

Experimental AI Primitives Hub collection wrapping the Green Software Foundation
[green-code-skill](https://github.com/Green-Software-Foundation/reference-implementations/tree/main/tools/gsf/green-code-skill)
without changing its document-oriented upstream layout.

The upstream repository is pinned as a Git submodule. The wrapper is independently
maintained and is not an official Green Software Foundation release.

```sh
git clone --recurse-submodules https://github.com/AmadeusITGroup/green-code-ai-primitives.git
cd green-code-ai-primitives
npm ci
npm run validate
npm test
```

For an existing clone, run `git submodule update --init --recursive`. After
reviewing an upstream update, update the submodule to the chosen upstream commit
and commit the gitlink. A submodule tracks the whole upstream repository; it does
not copy the skill's source into this repository.

`npm test` builds from the committed overlay revision and checks that every
skill file in the ZIP matches the submodule commit recorded by that revision.
The builder needs Node 24, an initialized submodule, a GitHub origin and
`unzip`. Uncommitted changes are not the release source. The direct submodule
build failed with Hub CLI 0.2.1 but succeeded with the pinned 0.2.2.

The GitHub source requires a release containing a bundle ZIP and a deployment
manifest. After review, the manually dispatched release workflow publishes
`green-code-v0.1.1`; it never publishes on an ordinary push. Update the version
in the collection, package, build command and release workflow together before
a later release. A validated local build is not proof of publication, Hub
discovery or installation. Refer to
[the publishing guide](https://github.com/AmadeusITGroup/prompt-registry/blob/main/docs/author-guide/publishing.md).

The upstream repository and skill are MIT-licensed; their respective license
notices are included in the bundle. This overlay carries the upstream root
license notice and does not imply GSF authorship of the wrapper.

This repository is an isolated experiment. Updating or deleting it does not
change the upstream repository or the other packaging experiments.
