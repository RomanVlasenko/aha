/** Places the boxes of the map. Positions are box centres, in pixels. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  /** A fixed box pushes others away and does not move. */
  fixed?: boolean;
}
export interface Area {
  width: number;
  height: number;
}

const GAP = 8;

function clamp(box: Box, { width, height }: Area) {
  box.x = Math.min(width - box.w / 2, Math.max(box.w / 2, box.x));
  box.y = Math.min(height - box.h / 2, Math.max(box.h / 2, box.y));
}

/** Pushes overlapping boxes apart, along whichever direction needs the smaller move. */
export function separate(boxes: Box[], area: Area, passes = 200) {
  for (let pass = 0; pass < passes; pass++) {
    let moved = false;
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const a = boxes[i];
        const b = boxes[j];
        const overX = (a.w + b.w) / 2 + GAP - Math.abs(a.x - b.x);
        const overY = (a.h + b.h) / 2 + GAP - Math.abs(a.y - b.y);
        if (overX <= 0 || overY <= 0 || (a.fixed && b.fixed)) continue;
        moved = true;
        // A sideways move that the edge of the area would undo has to go up or down instead.
        const need = (a.w + b.w) / 2 + GAP;
        const blocked = [a, b].some((fixed, n) => {
          const other = n ? a : b;
          if (!fixed.fixed) return false;
          return other.x >= fixed.x ? fixed.x + need + other.w / 2 > area.width : fixed.x - need - other.w / 2 < 0;
        });
        const axis = overX < overY && !blocked ? 'x' : 'y';
        const push = (axis === 'x' ? overX : overY) * (a[axis] <= b[axis] ? 1 : -1);
        if (a.fixed) b[axis] += push;
        else if (b.fixed) a[axis] -= push;
        else {
          a[axis] -= push / 2;
          b[axis] += push / 2;
        }
        clamp(a, area);
        clamp(b, area);
      }
    }
    if (!moved) return;
  }
}

/**
 * A small force layout: links pull, boxes repel, and each box leans towards its group's anchor.
 * The same input always gives the same picture, so people can find their way back.
 */
export function arrange(boxes: Box[], links: [number, number][], anchors: { x: number; y: number }[], area: Area) {
  boxes.forEach((box, i) => {
    // Start in a spiral round the anchor, so that no two boxes share a spot.
    const angle = i * 2.4;
    box.x = anchors[i].x * area.width + Math.cos(angle) * (30 + i * 3);
    box.y = anchors[i].y * area.height + Math.sin(angle) * (30 + i * 3);
  });
  const rounds = 300;
  for (let round = 0; round < rounds; round++) {
    const heat = 1 - round / rounds;
    for (const [from, to] of links) {
      const a = boxes[from];
      const b = boxes[to];
      const distance = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const pull = ((distance - 130) / distance) * 0.05 * heat;
      const dx = (b.x - a.x) * pull;
      const dy = (b.y - a.y) * pull;
      a.x += dx;
      a.y += dy;
      b.x -= dx;
      b.y -= dy;
    }
    boxes.forEach((a, i) => {
      a.x += (anchors[i].x * area.width - a.x) * 0.035 * heat;
      a.y += (anchors[i].y * area.height - a.y) * 0.035 * heat;
      for (let j = i + 1; j < boxes.length; j++) {
        const b = boxes[j];
        const dx = b.x - a.x || 1;
        const dy = b.y - a.y || 1;
        // Only close neighbours repel; otherwise everything ends up along the edges.
        const square = Math.max(dx * dx + dy * dy, 400);
        if (square > 180 * 180) continue;
        const push = (900 * heat) / square;
        a.x -= dx * push * 0.5;
        a.y -= dy * push * 0.5;
        b.x += dx * push * 0.5;
        b.y += dy * push * 0.5;
      }
      clamp(a, area);
    });
    separate(boxes, area, 1);
  }
  separate(boxes, area, 600);
}
