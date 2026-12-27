import type { Item } from '../lib/scoring';
import type { Lang } from '../lib/schema';

/** Original questions written for this site. Not taken from a published questionnaire. */
export const items: (Item & { text: Record<Lang, string> })[] = [
  { id: "a1", scale: "anxiety", reversed: false, text: { en: "When someone close takes a while to reply, I start wondering whether something is wrong between us.", uk: "Коли близька людина довго не відповідає, я починаю думати, чи не сталося чогось між нами." } },
  { id: "v1", scale: "avoidance", reversed: false, text: { en: "When something is troubling me, I would rather handle it alone than bring it to someone close.", uk: "Коли мене щось турбує, мені легше впоратися наодинці, ніж поділитися з близькими." } },
  { id: "a2", scale: "anxiety", reversed: false, text: { en: "I look for reassurance that I still matter to the people I am close to.", uk: "Мені потрібні підтвердження, що я досі щось значу для близьких." } },
  { id: "v2", scale: "avoidance", reversed: false, text: { en: "I feel uneasy when a relationship starts to get very close.", uk: "Мені стає незатишно, коли стосунки робляться дуже близькими." } },
  { id: "a3", scale: "anxiety", reversed: false, text: { en: "After a disagreement, I find it hard to think about anything else until things feel settled.", uk: "Після сварки мені важко думати про щось інше, доки все не владнається." } },
  { id: "v3", scale: "avoidance", reversed: false, text: { en: "I hold back from showing the people close to me what I really feel.", uk: "Я стримуюся, щоб не показувати близьким, що відчуваю насправді." } },
  { id: "a4", scale: "anxiety", reversed: false, text: { en: "I sometimes fear that a relationship matters more to me than to the other person.", uk: "Часом я боюся, що ці стосунки важливіші для мене, ніж для іншої людини." } },
  { id: "v4", scale: "avoidance", reversed: false, text: { en: "Relying on someone else makes me uncomfortable.", uk: "Мені некомфортно покладатися на когось." } },
  { id: "a5", scale: "anxiety", reversed: true, text: { en: "I can spend time apart from someone close without doubting how they feel about me.", uk: "Я можу провести час окремо від близької людини й не сумніватися в її почуттях." } },
  { id: "v5", scale: "avoidance", reversed: true, text: { en: "It feels natural to ask someone close for help when I need it.", uk: "Мені легко попросити близьку людину про допомогу, коли це потрібно." } },
  { id: "a6", scale: "anxiety", reversed: true, text: { en: "When someone close is in a bad mood, I can usually assume it is not about me.", uk: "Коли близька людина не в гуморі, я зазвичай припускаю, що річ не в мені." } },
  { id: "v6", scale: "avoidance", reversed: true, text: { en: "I like it when someone close wants to know what is going on inside me.", uk: "Мені приємно, коли близькі хочуть знати, що в мене на душі." } },
];
