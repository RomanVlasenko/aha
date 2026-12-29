# Build brief: a visual catalogue of psychology concepts

"Psychology Atlas" is a working name.

## How to work
Read this whole brief, then propose a plan (stack, data model, page layout, visual direction) and wait for my approval before coding. If OpenSpec is set up in the repo, turn this brief into a change proposal first. Ask me about anything that is ambiguous.

## Goal
Help curious non-experts understand psychology concepts, see how they connect and reflect on themselves. It is educational, not diagnostic or therapeutic.

## Design
- The ease of use of untools.co is the inspiration: a browsable catalogue, one clear page per tool, little clutter.
- Do not copy its design, code, text, illustrations or branding. Create an original visual identity.
- Mobile first, light and dark mode, keyboard accessible, WCAG AA contrast.

## Technical constraints
- Static site, no backend, database, accounts or paid services. Deployable to any static host.
- Suggested: Astro with TypeScript, content in Markdown/MDX with a validated schema. Propose an alternative if it is clearly better.
- Adding a concept must only require adding a content file.
- No analytics, tracking or third-party requests at runtime.

## Pages
1. Home: catalogue with search and category filters.
2. Concept page (one per concept).
3. Map: an interactive graph of linked concepts, with a plain list alternative.
4. About: method, limits of the content, privacy.

## Concept page
- One-sentence definition
- Simple original diagram
- Explanation in plain language
- Two or three everyday examples
- Often confused with
- Related concepts, each link with its reason (e.g. "is a kind of"), shown in both directions
- **What the research says**
  - Holds up: what studies support
  - Less clear: mixed, untested or contradicted claims
  - Sources: two or three, preferably reviews or meta-analyses, with the date checked

No badges or one-word scientific ratings.

## Research rules
- Open and read every source before citing it. Never invent or guess a citation, DOI or link.
- State which part of each source you could read (full text or abstract).
- Judge individual claims, not whole concepts.
- If you find no good source, say so on the page.
- Mark each page as unreviewed until I approve it.

## Version one
1. Attachment styles
2. Drama triangle
3. Ego states (Parent, Adult, Child)
4. Defense mechanisms
5. Cognitive distortions

Link them only where the relationship can be explained.

## Self-reflection check (attachment only)
- Show two scales, attachment-related anxiety and avoidance, not a single type or a yes/no.
- Write original questions and label the check as not scientifically validated. Do not copy a published questionnaire unless its terms clearly allow it; tell me what you find.
- Explain how the score is calculated.
- Keep answers on the device, with a button to delete them.
- Use neutral wording. Say it cannot diagnose anything and suggest a professional if relationships are causing distress.

## Later (do not build yet)
- Transactional analysis: strokes, life scripts, games
- Psychodynamics: the unconscious, transference, object relations, Oedipus complex, shadow, archetypes, inferiority complex
- Schema therapy: needs, schemas, coping styles, modes
- Thinking habits: cognitive biases, locus of control, learned helplessness, self-efficacy
- Relationships: four horsemen, triangle of love, boundaries, codependency
- Personality and emotion: Big Five, dark triad, emotion regulation, burnout
- Myths: MBTI, love languages, left and right brain
- Thinking and decisions (from Daniel Kahneman's *Thinking, Fast and Slow*):
  - System 1 and System 2, as a hub card, presented as a metaphor and not as two brain parts
  - Anchoring, availability, representativeness, overconfidence, planning fallacy (these replace the general "cognitive biases" entry above)
  - Prospect theory, loss aversion, framing
  - Link to cognitive distortions and explain the difference: biases are common tendencies, distortions are a therapy concept about unhelpful thought patterns
  - Treat priming claims with care: check replication evidence before stating any
  - Self-reflection through short original puzzles that let people notice a bias, with no "how biased you are" score. Do not copy the book's text or examples.

No self-checks for clinical diagnoses.

## Done when
- The five concept pages, home, map and About work on phone and desktop.
- Search, filters and links work, with no broken links.
- The content schema rejects a page with missing fields.
- Scoring has tests, and the production build passes.
- A README explains how to run, deploy and add a concept.
- You give me a list of claims and sources I should check by hand.
