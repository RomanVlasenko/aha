import { describe, expect, it } from 'vitest';
import type { ConceptInput } from '../src/lib/assemble';
import { relatedTo } from '../src/lib/links';

const concept = (slug: string, links: ConceptInput['data']['links'] = []): ConceptInput => ({
  slug,
  data: { category: 'self', reviewed: true, links, sources: [], claims: [] },
  texts: {
    en: { body: '', data: { title: slug, definition: '', examples: [], confusedWith: [], claims: {} } },
  },
});
const a = concept('a', [{ to: 'b', type: 'kindOf', reason: { en: 'why', uk: 'чому' } }]);
const b = concept('b');

describe('related concepts', () => {
  it('shows a link on both pages with the wording reversed', () => {
    expect(relatedTo('a', [a, b], 'en')).toEqual([{ slug: 'b', title: 'b', relation: 'kindOf', reason: 'why' }]);
    expect(relatedTo('b', [a, b], 'en')).toEqual([{ slug: 'a', title: 'a', relation: 'hasKind', reason: 'why' }]);
  });

  it('never points at a hidden page', () => {
    expect(relatedTo('a', [a], 'en')).toEqual([]);
    expect(relatedTo('b', [b], 'en')).toEqual([]);
  });
});
