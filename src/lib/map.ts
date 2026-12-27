import type { ConceptInput } from './assemble';

export const WIDTH = 360;
export const NODE = { width: 150, height: 64 };
const STEP = 70;
const MARGIN = 6;

export interface MapNode {
  slug: string;
  x: number;
  y: number;
  column: 0 | 1;
}

export interface MapEdge {
  from: string;
  to: string;
  contrast: boolean;
  path: string;
}

/** Keeps linked concepts next to each other; the biggest group comes first, loners last. */
function order(slugs: string[], links: { from: string; to: string }[]): string[] {
  const seen = new Set<string>();
  const groups: string[][] = [];
  const visit = (slug: string, group: string[]) => {
    if (seen.has(slug)) return;
    seen.add(slug);
    group.push(slug);
    for (const { from, to } of links) {
      if (from === slug) visit(to, group);
      if (to === slug) visit(from, group);
    }
  };
  for (const slug of slugs) {
    const group: string[] = [];
    visit(slug, group);
    if (group.length) groups.push(group);
  }
  return groups.sort((a, b) => b.length - a.length).flat();
}

/**
 * Two staggered columns that grow downwards, so any number of concepts fits a phone.
 * Lines run only through the gap between the columns and so never cross a box.
 */
export function layoutMap(concepts: ConceptInput[]) {
  const visible = new Set(concepts.map((c) => c.slug));
  const links = concepts.flatMap((c) =>
    c.data.links
      .filter((link) => visible.has(link.to))
      .map((link) => ({ from: c.slug, to: link.to, contrast: link.type === 'contrastsWith' })),
  );

  const nodes: MapNode[] = order(concepts.map((c) => c.slug), links).map((slug, i) => {
    const column = (i % 2) as 0 | 1;
    return { slug, column, x: column ? WIDTH - MARGIN - NODE.width : MARGIN, y: MARGIN + i * STEP };
  });

  const bySlug = new Map(nodes.map((n) => [n.slug, n]));
  const inner = (n: MapNode) => ({ x: n.column ? n.x : n.x + NODE.width, y: n.y + NODE.height / 2 });
  const edges: MapEdge[] = links.map((link) => {
    const a = inner(bySlug.get(link.from)!);
    const b = inner(bySlug.get(link.to)!);
    // Both control points sit on one vertical line in the gap; ends in the same column bow towards it.
    const bend = a.x === b.x ? a.x + (a.x < WIDTH / 2 ? 40 : -40) : WIDTH / 2;
    return { ...link, path: `M${a.x} ${a.y}C${bend} ${a.y} ${bend} ${b.y} ${b.x} ${b.y}` };
  });

  const height = nodes.length ? nodes[nodes.length - 1].y + NODE.height + MARGIN : 0;
  return { nodes, edges, height };
}

/** Splits a title into short lines, because SVG text does not wrap. A part in brackets is left out. */
export function labelLines(title: string, max = 15): string[] {
  const lines: string[] = [];
  for (const word of title.replace(/\s*\([^)]*\)$/, '').split(' ')) {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= max) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  return lines;
}
