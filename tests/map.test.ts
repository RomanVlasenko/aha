import { describe, expect, it } from 'vitest';
import type { ConceptInput } from '../src/lib/assemble';
import { labelLines, layoutMap } from '../src/lib/map';

const concept = (slug: string, to: string[] = []): ConceptInput => ({
  slug,
  data: {
    category: 'self',
    reviewed: true,
    links: to.map((target) => ({ to: target, type: 'contrastsWith', reason: { en: 'why', uk: 'чому' } })),
    sources: [],
    claims: [],
  },
  texts: {},
});

describe('map layout', () => {
  it('puts linked concepts next to each other and loners last', () => {
    const { nodes, edges } = layoutMap([concept('a'), concept('b', ['d']), concept('c'), concept('d')]);
    expect(nodes.map((n) => n.slug)).toEqual(['b', 'd', 'a', 'c']);
    expect(edges).toHaveLength(1);
    expect(edges[0].contrast).toBe(true);
  });

  it('never draws a line to a hidden page', () => {
    expect(layoutMap([concept('a', ['draft'])]).edges).toEqual([]);
  });

  it('wraps long titles and leaves out a part in brackets', () => {
    expect(labelLines('Захисні механізми психіки')).toEqual(['Захисні', 'механізми', 'психіки']);
    expect(labelLines('Ego states (Parent, Adult, Child)')).toEqual(['Ego states']);
  });
});
