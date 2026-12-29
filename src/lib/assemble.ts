import { LANGS, type ConceptData, type Lang, type TextData } from './schema';
import { fillDiagram } from './diagram';

export interface LocalisedText {
  data: TextData;
  body: string;
}

export interface ConceptInput {
  slug: string;
  data: ConceptData;
  texts: Partial<Record<Lang, LocalisedText>>;
  diagram?: string;
  icon?: string;
}

/** Rules that span several files. Throws so that the build fails. */
export function validateConcepts(concepts: ConceptInput[]): void {
  const slugs = new Set(concepts.map((c) => c.slug));
  for (const concept of concepts) {
    const fail = (message: string): never => {
      throw new Error(`${concept.slug}: ${message}`);
    };

    for (const link of concept.data.links) {
      if (!slugs.has(link.to)) fail(`links to missing concept "${link.to}"`);
      if (link.to === concept.slug) fail('links to itself');
    }

    if (concept.diagram && concept.data.noDiagramReason) fail('has a diagram and a reason for not having one');
    if (!concept.diagram && !concept.data.noDiagramReason) fail('needs diagram.svg or noDiagramReason');

    for (const lang of LANGS) {
      const text = concept.texts[lang];
      if (!text) fail(`is missing ${lang}.md`);
      const { data, body } = text!;
      if (!body.trim()) fail(`${lang}.md has no explanation`);

      const expected = concept.data.claims.map((c) => c.id).sort().join();
      if (Object.keys(data.claims).sort().join() !== expected) fail(`${lang}.md claims do not match concept.yaml`);

      if (concept.data.sources.length < 2 && !data.sourceNote) fail(`${lang}.md needs sourceNote: fewer than 2 sources`);

      if (concept.diagram) {
        if (!data.diagram) fail(`${lang}.md is missing diagram text`);
        fillDiagram(concept.diagram, data.diagram!.labels);
      }
    }
  }
}
