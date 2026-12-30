/**
 * The picture shown when a page is shared. Text is drawn as outlines from the site's own
 * fonts, so it looks the same whatever fonts the build machine has.
 */
import { readFileSync } from 'node:fs';
import { create, type Font } from 'fontkitten';
import sharp from 'sharp';

export const OG_SIZE = { width: 1200, height: 630 };

const load = (family: string) =>
  ['latin', 'cyrillic', 'latin-ext', 'cyrillic-ext'].map(
    (set) => create(readFileSync(`node_modules/@fontsource-variable/${family}/files/${family}-${set}-wght-normal.woff2`)) as Font,
  );
const sans = load('source-sans-3');
const serif = load('source-serif-4');

/** Splits text into stretches that one font file covers. */
function runs(fonts: Font[], text: string) {
  const out: { font: Font; text: string }[] = [];
  for (const char of text) {
    const font = fonts.find((f) => f.hasGlyphForCodePoint(char.codePointAt(0)!));
    if (!font) throw new Error(`No glyph for "${char}" in "${text}"`);
    const last = out.at(-1);
    if (last?.font === font) last.text += char;
    else out.push({ font, text: char });
  }
  return out;
}

const measure = (fonts: Font[], text: string, size: number) =>
  runs(fonts, text).reduce(
    (sum, run) => sum + run.font.glyphsForString(run.text).reduce((w, g) => w + g.advanceWidth, 0) * (size / run.font.unitsPerEm),
    0,
  );

// The variable files only give their lightest weight here, so an outline stroke adds the boldness.
function draw(fonts: Font[], text: string, x: number, y: number, size: number, colour: string, bold: number) {
  let out = '';
  for (const run of runs(fonts, text)) {
    const scale = size / run.font.unitsPerEm;
    for (const glyph of run.font.glyphsForString(run.text)) {
      out += `<path transform="translate(${x} ${y}) scale(${scale} ${-scale})" d="${glyph.path.toSVG()}" fill="${colour}" stroke="${colour}" stroke-width="${bold}" stroke-linejoin="round"/>`;
      x += glyph.advanceWidth * scale;
    }
  }
  return out;
}

function wrap(fonts: Font[], text: string, size: number, width: number) {
  const lines: string[] = [];
  for (const word of text.split(' ')) {
    const longer = lines.length ? `${lines.at(-1)} ${word}` : word;
    if (lines.length && measure(fonts, longer, size) <= width) lines[lines.length - 1] = longer;
    else lines.push(word);
  }
  return lines;
}

export interface Card {
  siteName: string;
  title?: string;
  text: string;
  colour: string;
  /** The concept's icon.svg. */
  icon?: string;
}

export function ogImage({ siteName, title, text, colour, icon }: Card): Promise<Buffer> {
  const ink = '#201a35';
  // The largest size at which the text fits in three lines.
  let size = 76;
  let lines = wrap(serif, text, size, 1040);
  while (lines.length > 3 && size > 40) lines = wrap(serif, text, (size -= 4), 1040);

  const picture = icon
    ? `<g transform="translate(940 60) scale(3.75)" fill="none" stroke="${colour}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${icon
        .replace(/<\/?svg[^>]*>/g, '')
        .replaceAll('class="dot"', 'fill="#ffd84d"')}</g>`
    : '';
  const titleSize = title ? Math.min(52, (52 * 1040) / measure(sans, title, 52)) : 0;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_SIZE.width}" height="${OG_SIZE.height}">
    <rect width="1200" height="630" fill="#f8f7fc"/>
    <rect width="24" height="630" fill="${colour}"/>
    <g transform="translate(80 70)">
      <rect width="64" height="64" rx="18" fill="#4b2fd1"/>
      <path d="M44.9 35.3A15 15 0 1 1 28.7 19.1" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <circle cx="40.6" cy="23.4" r="6.5" fill="#ffd84d"/>
    </g>
    ${draw(sans, siteName, 166, 117, 44, ink, 60)}
    ${picture}
    ${lines.map((line, i) => draw(serif, line, 80, 315 + i * size * 1.2 - (lines.length - 1) * size * 0.3, size, ink, 30)).join('')}
    <rect x="80" y="505" width="90" height="10" rx="5" fill="#ffd84d"/>
    ${title ? draw(sans, title, 80, 575, titleSize, colour, 60) : ''}
  </svg>`;
  return sharp(Buffer.from(svg)).png().toBuffer();
}
