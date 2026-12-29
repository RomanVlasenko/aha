import { getCollection } from 'astro:content';
import { validateConcepts, type ConceptInput } from './assemble';
import type { Lang } from './schema';

const diagrams = import.meta.glob<string>('../content/concepts/*/diagram.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const icons = import.meta.glob<string>('../content/concepts/*/icon.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

async function loadAll(): Promise<ConceptInput[]> {
  const [concepts, texts] = await Promise.all([getCollection('concepts'), getCollection('texts')]);
  const all: ConceptInput[] = concepts.map(({ id, data }) => ({
    slug: id,
    data,
    texts: {},
    diagram: diagrams[`../content/concepts/${id}/diagram.svg`],
    icon: icons[`../content/concepts/${id}/icon.svg`],
  }));
  for (const entry of texts) {
    const [slug, lang] = entry.id.split('/');
    const concept = all.find((c) => c.slug === slug);
    if (!concept) throw new Error(`${entry.id}.md has no concept.yaml`);
    concept.texts[lang as Lang] = { data: entry.data, body: entry.body ?? '' };
  }
  validateConcepts(all);
  return all;
}

export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';

/** Every concept is validated; only approved ones are published. */
export async function getVisibleConcepts(): Promise<ConceptInput[]> {
  const all = await loadAll();
  return all.filter((c) => showDrafts || c.data.reviewed);
}
