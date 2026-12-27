import type { ConceptInput } from './assemble';
import type { ConceptData, Lang } from './schema';

type LinkType = ConceptData['links'][number]['type'];
export type Relation = LinkType | 'hasKind' | 'hasPart';

/** How a link reads from the target's side. */
const inverse: Record<LinkType, Relation> = {
  kindOf: 'hasKind',
  partOf: 'hasPart',
  sameRoots: 'sameRoots',
  contrastsWith: 'contrastsWith',
};

/**
 * Links are written once and shown on both pages.
 * Pass only visible concepts, so that nothing points at a hidden draft.
 */
export function relatedTo(slug: string, visible: ConceptInput[], lang: Lang) {
  const bySlug = new Map(visible.map((c) => [c.slug, c]));
  return visible.flatMap((from) =>
    from.data.links.flatMap((link) => {
      const outgoing = from.slug === slug;
      if (!outgoing && link.to !== slug) return [];
      const other = bySlug.get(outgoing ? link.to : from.slug);
      if (!other || !bySlug.has(slug)) return [];
      return [
        {
          slug: other.slug,
          title: other.texts[lang]!.data.title,
          relation: (outgoing ? link.type : inverse[link.type]) as Relation,
          reason: link.reason[lang],
        },
      ];
    }),
  );
}
