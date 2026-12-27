export const SCALES = ['anxiety', 'avoidance'] as const;
export type Scale = (typeof SCALES)[number];

export const MIN = 1;
export const MAX = 7;

export interface Item {
  id: string;
  scale: Scale;
  /** Agreeing means less anxiety or avoidance, so the answer is flipped. */
  reversed: boolean;
}

export type Answers = Record<string, number>;

const isAnswer = (value: unknown): value is number =>
  typeof value === 'number' && Number.isInteger(value) && value >= MIN && value <= MAX;

/** Keeps only valid answers to known questions, e.g. from stored data. */
export function cleanAnswers(items: Item[], stored: unknown): Answers {
  const source = (typeof stored === 'object' && stored !== null ? stored : {}) as Record<string, unknown>;
  return Object.fromEntries(items.flatMap(({ id }) => (isAnswer(source[id]) ? [[id, source[id]]] : [])));
}

/** The mean of each scale, or null until every question is answered. */
export function score(items: Item[], answers: Answers): Record<Scale, number> | null {
  if (!items.every(({ id }) => isAnswer(answers[id]))) return null;
  const mean = (scale: Scale) => {
    const values = items
      .filter((item) => item.scale === scale)
      .map(({ id, reversed }) => (reversed ? MIN + MAX - answers[id] : answers[id]));
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  };
  return { anxiety: mean('anxiety'), avoidance: mean('avoidance') };
}
