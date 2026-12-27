import { describe, expect, it } from 'vitest';
import { conceptSchema, textSchema } from '../src/lib/schema';
import { validateConcepts, type ConceptInput } from '../src/lib/assemble';
import { fillDiagram } from '../src/lib/diagram';

const concept = {
  category: 'relationships',
  links: [],
  sources: [],
  claims: [{ id: 'a', status: 'unclear', sources: [] }],
};
const text = {
  title: 'T',
  definition: 'D',
  examples: ['1', '2'],
  confusedWith: [{ name: 'N', difference: 'D' }],
  claims: { a: 'A' },
  sourceNote: 'None found.',
};
const input = (): ConceptInput => ({
  slug: 'x',
  data: conceptSchema.parse({ ...concept, noDiagramReason: 'A list has no shape.' }),
  texts: {
    en: { data: textSchema.parse(text), body: 'Body' },
    uk: { data: textSchema.parse(text), body: 'Body' },
  },
});

describe('schema', () => {
  it('accepts a complete page and defaults to unreviewed', () => {
    expect(conceptSchema.parse(concept).reviewed).toBe(false);
    expect(textSchema.safeParse(text).success).toBe(true);
  });

  it.each(['title', 'definition', 'examples', 'confusedWith', 'claims'])('rejects a page without %s', (field) => {
    expect(textSchema.safeParse({ ...text, [field]: undefined }).success).toBe(false);
  });

  it.each(['category', 'links', 'sources', 'claims'])('rejects a concept without %s', (field) => {
    expect(conceptSchema.safeParse({ ...concept, [field]: undefined }).success).toBe(false);
  });

  it('rejects a supported claim without a source', () => {
    const claims = [{ id: 'a', status: 'holds', sources: [] }];
    expect(conceptSchema.safeParse({ ...concept, claims }).success).toBe(false);
  });

  it('rejects an unknown source id', () => {
    const claims = [{ id: 'a', status: 'unclear', sources: ['nope'] }];
    expect(conceptSchema.safeParse({ ...concept, claims }).success).toBe(false);
  });
});

describe('cross-file rules', () => {
  it('accepts a consistent concept', () => {
    expect(() => validateConcepts([input()])).not.toThrow();
  });

  it('rejects a missing translation', () => {
    const c = input();
    delete c.texts.uk;
    expect(() => validateConcepts([c])).toThrow('missing uk.md');
  });

  it('rejects a broken link', () => {
    const c = input();
    c.data.links = [{ to: 'gone', type: 'kindOf', reason: { en: 'r', uk: 'r' } }];
    expect(() => validateConcepts([c])).toThrow('missing concept');
  });

  it('rejects a missing diagram without a reason', () => {
    const c = input();
    delete c.data.noDiagramReason;
    expect(() => validateConcepts([c])).toThrow('noDiagramReason');
  });

  it('requires a note when there are fewer than two sources', () => {
    const c = input();
    delete c.texts.en!.data.sourceNote;
    expect(() => validateConcepts([c])).toThrow('sourceNote');
  });
});

describe('diagram labels', () => {
  it('fills and escapes placeholders', () => {
    expect(fillDiagram('<text>{{a}}</text>', { a: '<&>' })).toBe('<text>&lt;&amp;&gt;</text>');
  });

  it('rejects missing and unused labels', () => {
    expect(() => fillDiagram('{{a}}', {})).toThrow('missing');
    expect(() => fillDiagram('', { a: 'x' })).toThrow('unused');
  });
});
