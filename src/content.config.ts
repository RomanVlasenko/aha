import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { conceptSchema, textSchema } from './lib/schema';

const base = './src/content/concepts';
const folder = (entry: string) => entry.split('/')[0];

export const collections = {
  concepts: defineCollection({
    loader: glob({ base, pattern: '*/concept.yaml', generateId: ({ entry }) => folder(entry) }),
    schema: conceptSchema,
  }),
  texts: defineCollection({
    loader: glob({
      base,
      pattern: '*/{en,uk}.md',
      generateId: ({ entry }) => entry.replace(/\.md$/, ''),
    }),
    schema: textSchema,
  }),
};
