import { describe, expect, it } from 'vitest';
import { arrange, separate, type Box } from '../src/lib/graph';

const area = { width: 900, height: 700 };
const boxes = (count: number): Box[] => Array.from({ length: count }, () => ({ x: 0, y: 0, w: 140, h: 40 }));
const overlaps = (list: Box[]) =>
  list.flatMap((a, i) => list.slice(i + 1).filter((b) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2));
const inside = (b: Box) => b.x - b.w / 2 >= 0 && b.x + b.w / 2 <= area.width && b.y - b.h / 2 >= 0 && b.y + b.h / 2 <= area.height;

describe('map layout', () => {
  const links: [number, number][] = Array.from({ length: 30 }, (_, i) => [i, (i * 7 + 3) % 45]);
  const anchors = Array.from({ length: 45 }, (_, i) => ({ x: (i % 3) * 0.3 + 0.2, y: (i % 2) * 0.5 + 0.25 }));
  const place = () => {
    const list = boxes(45);
    arrange(list, links, anchors, area);
    return list;
  };

  it('keeps boxes inside the area and apart', () => {
    const list = place();
    expect(overlaps(list)).toEqual([]);
    expect(list.every(inside)).toBe(true);
  });

  it('gives the same picture every time', () => {
    expect(place()).toEqual(place());
  });

  it('goes above or below a fixed box when there is no room beside it', () => {
    const narrow = { width: 300, height: 400 };
    const list: Box[] = [{ x: 150, y: 200, w: 110, h: 60, fixed: true }, { x: 244, y: 205, w: 112, h: 40 }];
    separate(list, narrow);
    expect(overlaps(list)).toEqual([]);
  });

  it('leaves a fixed box where it is', () => {
    const list: Box[] = [{ x: 450, y: 350, w: 200, h: 60, fixed: true }, { x: 460, y: 355, w: 140, h: 40 }];
    separate(list, area);
    expect(list[0]).toMatchObject({ x: 450, y: 350 });
    expect(overlaps(list)).toEqual([]);
  });
});
