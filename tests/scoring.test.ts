import { describe, expect, it } from 'vitest';
import { cleanAnswers, score } from '../src/lib/scoring';
import { items } from '../src/selfcheck/attachment';

const all = (value: number) => Object.fromEntries(items.map(({ id }) => [id, value]));
/** Answers that express as much (or as little) anxiety and avoidance as possible. */
const extreme = (high: boolean) =>
  Object.fromEntries(items.map(({ id, reversed }) => [id, high !== reversed ? 7 : 1]));

describe('attachment check', () => {
  it('has six questions per scale, two of them reversed', () => {
    for (const scale of ['anxiety', 'avoidance']) {
      const own = items.filter((item) => item.scale === scale);
      expect(own).toHaveLength(6);
      expect(own.filter((item) => item.reversed)).toHaveLength(2);
    }
  });

  it('keeps the reversed questions at numbers 9 to 12, as the page says', () => {
    expect(items.flatMap((item, i) => (item.reversed ? [i + 1] : []))).toEqual([9, 10, 11, 12]);
  });

  it('gives no score until every question is answered', () => {
    const answers = all(4);
    delete answers.a1;
    expect(score(items, answers)).toBeNull();
  });

  it('covers the full range', () => {
    expect(score(items, extreme(true))).toEqual({ anxiety: 7, avoidance: 7 });
    expect(score(items, extreme(false))).toEqual({ anxiety: 1, avoidance: 1 });
    expect(score(items, all(4))).toEqual({ anxiety: 4, avoidance: 4 });
  });

  it('flips reversed questions and averages each scale separately', () => {
    // Four direct anxiety answers of 7 and two reversed answers of 7 (counted as 1).
    const answers = { ...all(1), a1: 7, a2: 7, a3: 7, a4: 7, a5: 7, a6: 7 };
    const result = score(items, answers)!;
    expect(result.anxiety).toBeCloseTo((4 * 7 + 2 * 1) / 6);
    expect(result.avoidance).toBeCloseTo((4 * 1 + 2 * 7) / 6);
  });

  it('ignores stored values that are not valid answers', () => {
    expect(cleanAnswers(items, { a1: 3, a2: 9, a3: '4', a4: 2.5, zz: 3 })).toEqual({ a1: 3 });
    expect(cleanAnswers(items, null)).toEqual({});
  });
});
