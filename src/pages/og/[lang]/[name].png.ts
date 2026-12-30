import type { APIRoute } from 'astro';
import { ui } from '../../../i18n';
import { getVisibleConcepts } from '../../../lib/concepts';
import { ogImage, type Card } from '../../../lib/og';
import { LANGS, type Category } from '../../../lib/schema';

const colours: Record<Category, string> = {
  relationships: '#ad2a57',
  self: '#4b2fd1',
  thinking: '#08716c',
  motivation: '#8a5200',
  doubtful: '#5c5c6e',
};
const quoted = { en: (s: string) => `“${s}”`, uk: (s: string) => `«${s}»` };

export async function getStaticPaths() {
  const concepts = await getVisibleConcepts();
  return LANGS.flatMap((lang) => {
    const { siteName, tagline } = ui[lang];
    const home = { params: { lang, name: 'home' }, props: { siteName, text: tagline, colour: colours.self } };
    return [
      home,
      ...concepts.map((c) => {
        const { title, hook, definition } = c.texts[lang]!.data;
        const text = hook ? quoted[lang](hook) : definition;
        return { params: { lang, name: c.slug }, props: { siteName, title, text, colour: colours[c.data.category], icon: c.icon } };
      }),
    ];
  });
}

export const GET: APIRoute<Card> = async ({ props }) =>
  new Response(new Uint8Array(await ogImage(props)), { headers: { 'Content-Type': 'image/png' } });
