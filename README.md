# That Explains It

**[aha.romanvlasenko.com](https://aha.romanvlasenko.com)**

An atlas of psychology ideas: the words you keep hearing, explained in plain
language, drawn and checked against research. It starts in English and
Ukrainian, and translations into any language are welcome.

This is for learning and self-reflection. It does not diagnose and is not a
substitute for professional help.

## What's on a page

- A one-sentence definition, often with a simple diagram
- A plain-language explanation and everyday examples
- What it is often confused with, and how it links to other ideas
- **What the research says:** what holds up, what is less clear, and the sources

The first pages cover attachment styles, the drama triangle, ego states,
defense mechanisms and cognitive distortions.

## Run

Needs Node.js 22.12 or newer.

    npm install
    npm run dev             # local server, shows drafts
    npm test                # schema, cross-file and diagram rules
    npm run check           # type check
    npm run build           # production build in dist/, approved pages only
    npm run build:drafts && npm run preview:drafts   # review drafts as built
    npx astro preview stop  # stop the preview server

Astro collects anonymous usage data from the command line (not from the site).
Turn it off with `npx astro telemetry disable`.

## Contribute

Translations, corrections, better wording and new concepts are all welcome.
For a new concept, open an issue first with a proposed definition and diagram
in the site's current languages, so we can agree on them before you write the
page.

### Add a language

Open an issue first. A new language currently needs small code changes as well
as translated text, and every published concept has to be available in it,
because the build fails on a missing language.

### Add a concept

Create `src/content/concepts/<slug>/` with:

| File | Contents |
|---|---|
| `concept.yaml` | category, links, sources (max 3), claims, `reviewed` |
| `en.md`, `uk.md` | title, an optional everyday quote (`hook`), definition, examples, confused-with, claim wording, diagram labels; the body is the explanation |
| `icon.svg` | optional, the card picture: a 48×48 line drawing; `class="dot"` marks the yellow parts |
| `diagram.svg` | optional, with `{{label}}` placeholders; without it, set `noDiagramReason` |

Optional in `concept.yaml`: `selfCheck: attachment` adds the reflection check (questions in `src/selfcheck/`).

Copy `drama-triangle/` as a starting point. No code changes are needed.
The build fails on missing fields, a missing language, unknown sources,
links to missing concepts, or unfilled diagram labels.

### Content rules

- Open and read every source before citing it. Prefer reviews and meta-analyses,
  and say whether you read the full text or only the abstract.
- Judge individual claims, not whole concepts. If you find no good source, say so.
- Write your own text and diagrams. Don't copy them from other sites or books.
- Write plain, natural text in every language, not word-for-word translation.
  Check terms against sources in that language.
- Leave new pages as `reviewed: false`.

### Writing

- Use everyday speech and read each sentence aloud. No literary or word-for-word phrasing.
- Each sentence should make sense to someone who doesn't know the theory.
- Say who introduced the idea. Don't write "only two" or "free" where it misleads.
- Advice says when it applies and names concrete actions.
- Examples show different sides of the idea, not one side three times.
- Say how the idea differs from its closest neighbours: one plain contrast, on both pages.

### Diagrams

- A diagram makes sense without reading the page and uses a realistic everyday example.
- Arrows mean what they show: draw a chain only if one step leads to the next.
- A note sits next to the thing it explains.

### Card quote and picture

- The quote sounds spoken and shows the idea in action, without the speaker analysing it.
- The picture shows what the idea does, in simple lines that are readable at card size.

## Publish a page

The maintainer sets `reviewed: true` once every language is approved.

## Deploy

The site lives at https://aha.romanvlasenko.com. Run `npm run build` and upload `dist/` to any
static host, served from the root of the domain. Unknown addresses should show
`404.html`: `.htaccess` in `dist/` does this on Apache, so upload hidden files too. Delete files on the
host that are no longer in `dist/`.

## License

- **Code:** [MIT](LICENSE)
- **Content** (text and diagrams in `src/content/`, questions in `src/selfcheck/`):
  [CC BY-SA 4.0](LICENSE-CONTENT). You may reuse
  and adapt it, including commercially, if you credit "That Explains It", link
  to the site, note your changes and share adaptations under the same license.

By contributing, you agree to release your contribution under these licenses.
Cited works belong to their authors.
