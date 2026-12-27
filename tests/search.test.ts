import { describe, expect, it } from 'vitest';
import { matches, normalise } from '../src/lib/search';

const page = normalise('Захисні механізми психіки\nСпособи, якими психіка пом’якшує болісне.\n- **Проєкція** — бачити в інших');

describe('catalogue search', () => {
  it('ignores case and matches part of a word', () => {
    expect(matches(page, 'ПРОЄК')).toBe(true);
  });

  it('needs every word, in any order', () => {
    expect(matches(page, 'психіки захисні')).toBe(true);
    expect(matches(page, 'захисні трикутник')).toBe(false);
  });

  it('treats the different apostrophes as one', () => {
    expect(matches(page, "пом'якшує")).toBe(true);
    expect(matches(page, 'помʼякшує')).toBe(true);
  });

  it('shows everything for an empty query', () => {
    expect(matches(page, '   ')).toBe(true);
  });
});
