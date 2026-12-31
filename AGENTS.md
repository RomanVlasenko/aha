# Guidelines for AI agents

The build brief is `SPEC.md`. Commands and how to add a concept are in `README.md`.
Commit messages: natural, with no AI attribution.

## Agreed with the owner
- Languages: English and Ukrainian to start; any language is welcome. A page is
  published only when every language is approved.
- Never set `reviewed: true` without the owner's explicit approval of that page.
- Name: "That Explains It" (en), "Ось воно що" (uk). Hosting: aha.romanvlasenko.com.
- Diagrams show one simple idea and are optional (give `noDiagramReason`).
- Before writing a concept: see how five popular plain-language sites (not
  Wikipedia) define and draw it, propose a definition and diagram in both
  languages, and wait for approval. These sites are not evidence.
- Every language must read naturally, not as a word-for-word translation.
  Check terms against sources in that language.
- Self-check results are not placed on the concept diagram.

## Live site
- The host's firewall blocks the visitor's IP (the owner's too) for HTTP probing: 13
  requests with 404/403 answers in about 3 minutes did it on 2026-12-30.
- Test wrong addresses and bulk checks locally. On the live site, request at most one
  missing page per check, and never attack-like paths (`/.env`, `/wp-admin/`, `/index.php`)
  or folder listings.
- If the site times out, check it from another network before changing anything.
- The owner deploys; pushing does not publish. `dist/` includes a hidden `.htaccess`.

## Adding a concept
1. Read the content, writing, diagram and card rules in `README.md`, and find the
   existing concepts closest to the new one.
2. Propose a definition and diagram (see above) and wait.
3. Write the page with `reviewed: false`, show a preview and wait for approval.
4. After approval, set `reviewed: true`, add the page's claims to `CLAIMS.md`
   unchecked, then run the tests, type check and build.
5. Give the owner the commit command. The owner commits, pushes and deploys.

Changes to an approved page also need approval. A normal build includes them, so
preview them with `SHOW_DRAFTS=1 npx astro build --outDir <temporary folder>`.

## Project state
- A page's `reviewed` field shows whether it is approved.
- Every topic in the "Later" list in `SPEC.md` has been written.
- Open: link the life script page to schema therapy.
- The map page was removed. Don't bring it back unless the owner asks.
