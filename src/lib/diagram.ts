const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

/** Replaces {{key}} placeholders in a shared SVG with one language's labels. */
export function fillDiagram(svg: string, labels: Record<string, string>): string {
  const used = new Set<string>();
  const filled = svg.replace(/\{\{(\w+)\}\}/g, (_, key: string) => {
    if (!(key in labels)) throw new Error(`diagram label "${key}" is missing`);
    used.add(key);
    return labels[key].replace(/[&<>"]/g, (ch) => escapes[ch]);
  });
  const unused = Object.keys(labels).filter((key) => !used.has(key));
  if (unused.length) throw new Error(`unused diagram labels: ${unused.join(', ')}`);
  return filled;
}
