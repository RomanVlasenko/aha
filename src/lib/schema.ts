import { z } from 'astro/zod';

export const LANGS = ['en', 'uk'] as const;
export type Lang = (typeof LANGS)[number];

export const CATEGORIES = ['relationships', 'self', 'thinking', 'motivation', 'doubtful'] as const;
export type Category = (typeof CATEGORIES)[number];
export const LINK_TYPES = ['kindOf', 'partOf', 'sameRoots', 'contrastsWith'] as const;

const text = z.string().trim().min(1);
const bothLanguages = z.strictObject({ en: text, uk: text });

const source = z.strictObject({
  id: text,
  authors: text,
  year: z.number().int(),
  title: text,
  publication: text,
  url: z.url({ protocol: /^https$/ }),
  access: z.enum(['full-text', 'abstract']),
  checked: z.coerce.date(),
});

/** Language-independent data: concept.yaml */
export const conceptSchema = z
  .strictObject({
    category: z.enum(CATEGORIES),
    reviewed: z.boolean().default(false),
    links: z.array(z.strictObject({ to: text, type: z.enum(LINK_TYPES), reason: bothLanguages })),
    sources: z.array(source).max(3),
    claims: z.array(z.strictObject({ id: text, status: z.enum(['holds', 'unclear']), sources: z.array(text) })).min(1),
    noDiagramReason: text.optional(),
    selfCheck: z.enum(['attachment']).optional(),
  })
  .superRefine((concept, ctx) => {
    const ids = new Set(concept.sources.map((s) => s.id));
    for (const claim of concept.claims) {
      for (const id of claim.sources) {
        if (!ids.has(id)) ctx.addIssue({ code: 'custom', message: `claim "${claim.id}" cites unknown source "${id}"` });
      }
      if (claim.status === 'holds' && claim.sources.length === 0) {
        ctx.addIssue({ code: 'custom', message: `claim "${claim.id}" is marked as holding up but cites no source` });
      }
    }
  });

/** Per-language text: en.md and uk.md (the body is the plain-language explanation) */
export const textSchema = z.strictObject({
  title: text,
  /** An everyday sentence a reader might recognise, shown on the home page card. */
  hook: text.optional(),
  definition: text,
  examples: z.array(text).min(2).max(6),
  confusedWith: z.array(z.strictObject({ name: text, difference: text })).min(1),
  claims: z.record(z.string(), text),
  sourceNote: text.optional(),
  diagram: z.strictObject({ alt: text, labels: z.record(z.string(), text) }).optional(),
});

export type ConceptData = z.infer<typeof conceptSchema>;
export type TextData = z.infer<typeof textSchema>;
