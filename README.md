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
npm run build
```

For an existing clone, run `git submodule update --init --recursive`. After
reviewing an upstream update, update the submodule to the chosen upstream commit
and commit the gitlink. A submodule tracks the whole upstream repository; it does
not copy the skill's source into this repository.

The GitHub source requires a release containing a bundle ZIP and a deployment
manifest. A validated local build is not proof of publication, Hub discovery or
installation. Refer to [the publishing guide](https://github.com/AmadeusITGroup/prompt-registry/blob/main/docs/author-guide/publishing.md).

The upstream skill is MIT-licensed; see its license inside the submodule.
