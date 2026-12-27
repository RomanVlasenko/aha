import type { Lang } from './lib/schema';

export const ui = {
  en: {
    siteName: 'Psychology Atlas',
    tagline: 'Plain-language maps of psychology ideas. For learning, not diagnosis.',
    catalogue: 'All concepts',
    empty: 'No concepts are published yet.',
    skip: 'Skip to content',
    examples: 'Everyday examples',
    confused: 'Often confused with',
    related: 'Related concepts',
    relations: { kindOf: 'is a kind of', hasKind: 'includes the kind', partOf: 'is part of', hasPart: 'includes', sameRoots: 'shares roots with', contrastsWith: 'contrasts with' },
    research: 'What the research says',
    holds: 'Holds up',
    unclear: 'Less clear',
    sources: 'Sources',
    read: { 'full-text': 'read in full', abstract: 'abstract only' },
    checked: 'checked',
    draft: 'Draft: this page has not been reviewed yet.',
    categories: { relationships: 'Relationships', self: 'Models of the self', thinking: 'Thinking habits' },
  },
  uk: {
    siteName: 'Атлас психології',
    tagline: 'Психологічні ідеї простою мовою. Для навчання, а не для діагностики.',
    catalogue: 'Усі поняття',
    empty: 'Поки що нічого не опубліковано.',
    skip: 'Перейти до змісту',
    examples: 'Приклади з життя',
    confused: 'Часто плутають з',
    related: 'Пов’язані поняття',
    relations: { kindOf: 'це різновид', hasKind: 'має різновид', partOf: 'це частина', hasPart: 'містить', sameRoots: 'має спільне коріння', contrastsWith: 'протиставляється' },
    research: 'Що кажуть дослідження',
    holds: 'Має підтвердження',
    unclear: 'Менш зрозуміло',
    sources: 'Джерела',
    read: { 'full-text': 'прочитано повністю', abstract: 'лише анотація' },
    checked: 'перевірено',
    draft: 'Чернетка: цю сторінку ще не перевірено.',
    categories: { relationships: 'Стосунки', self: 'Моделі особистості', thinking: 'Звички мислення' },
  },
} satisfies Record<Lang, unknown>;

export const langNames: Record<Lang, string> = { en: 'English', uk: 'Українська' };
