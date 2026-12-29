# KisaraUI deployment

This repository holds what is specific to the official deployment at
[kisara-ui.com](https://kisara-ui.com). The source code of KisaraUI is in
[usegird/Kisara-UI](https://github.com/usegird/Kisara-UI).

| Path | Contents |
| --- | --- |
| `source.json` | The version of the public source to build, and its commit |
| `deployment/deployment.json` | Origins, contact and source URLs, revision and dates of the terms |
| `deployment/legal/` | Terms of Use and Privacy Policy. The Japanese text is authoritative; the others are translations |
| `deployment/messages/` | Interface texts that refer to the terms or to the operator |
| `deployment/announcements.json` | Notices shown from the bell in the app. Raise `id` for each new notice |
| `build.mjs` | Builds the public source with these settings |

Do not put secrets here. Everything in `deployment/` ends up in the published files.

## Release a version

1. Publish the version in the source repository, with its tag.
2. Set `tag` and `commit` (40 characters) in `source.json`.
3. If the terms changed, set `terms.effectiveDate` in `deployment/deployment.json` to the date they
   take effect (`YYYY-MM-DD`), and announce the change and that date beforehand (Article 13).
4. Push to `main`. Cloudflare Pages runs `node build.mjs app` and `node build.mjs gateway`.

## Rights

(c) 2026 Usegrid institute, all rights reserved. The texts in this repository are not licensed for
copying, modification or redistribution, and they apply only to the official deployment. They are
separate from the license of the KisaraUI source code.
