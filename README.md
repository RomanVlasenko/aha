# Psychology Atlas

A static, bilingual (English and Ukrainian) catalogue of psychology concepts.

## Run

    npm install
    npm run dev             # local server, shows drafts
    npm test                # schema, cross-file and diagram rules
    npm run check           # type check
    npm run build           # production build in dist/, approved pages only
    npm run build:drafts && npm run preview:drafts   # review drafts as built
    npx astro preview stop  # stop the preview server

Astro collects anonymous usage data from the command line (not from the site).
Turn it off with `npx astro telemetry disable`.

## Add a concept

Create `src/content/concepts/<slug>/` with:

| File | Contents |
|---|---|
| `concept.yaml` | category, links, sources (max 3), claims, `reviewed` |
| `en.md`, `uk.md` | title, definition, examples, confused-with, claim wording, diagram labels; the body is the explanation |
| `diagram.svg` | optional, with `{{label}}` placeholders; without it, set `noDiagramReason` |

Optional in `concept.yaml`: `selfCheck: attachment` adds the reflection check (questions in `src/selfcheck/`).

Copy `drama-triangle/` as a starting point. No code changes are needed.
The build fails on missing fields, a missing language, unknown sources,
links to missing concepts, or unfilled diagram labels.

## Publish a page

Set `reviewed: true` once both languages are approved.

## Deploy

Run `SITE_URL=https://<subdomain> npm run build` and upload `dist/` to any
static host, served from the root of the domain.
