import { Politician } from './data'

export type Lang = 'en' | 'ur'

export function getEmailTemplate(pol: Politician, lang: Lang): { subject: string; body: string } {
  if (lang === 'ur') {
    return {
      subject: `فوری: غزہ میں جنگ بندی کا مطالبہ`,
      body: `محترم ${pol.name}،

السلام علیکم

میں ایک فکرمند انسان کی حیثیت سے آپ کو لکھ رہا ہوں۔

غزہ پر جاری فوجی حملوں میں اب تک دسیوں ہزار معصوم شہری جاں بحق ہو چکے ہیں — جن میں ہزاروں بچے بھی شامل ہیں۔ لاکھوں افراد بے گھر ہیں، ہسپتال تباہ ہو چکے ہیں، اور خوراک و پانی کی فراہمی مکمل طور پر بند ہے۔ یہ صرف ایک جنگ نہیں — یہ ایک انسانی تباہی ہے۔

میں آپ سے پرزور مطالبہ کرتا ہوں کہ آپ:

١. فوری اور مستقل جنگ بندی کا مطالبہ کریں
٢. غزہ میں بلا روک ٹوک انسانی امداد کی رسائی کو یقینی بنائیں
٣. جنگی جرائم کی آزادانہ بین الاقوامی تحقیقات کی حمایت کریں
٤. اقوام متحدہ کی قراردادوں اور بین الاقوامی قانون کی پاسداری کریں
٥. فلسطینی عوام کے حق خودارادیت کی حمایت کریں

تاریخ ہمیں اس لمحے کے لیے جانچے گی۔ خاموشی بھی ایک انتخاب ہے — اور اس کے نتائج بھی ہیں۔

براہ کرم ابھی عمل کریں۔ انسانیت آپ کی طرف دیکھ رہی ہے۔

والسلام،
[آپ کا نام]
[آپ کا شہر / ملک]`
    }
  }

  return {
    subject: `Urgent: Demand for Immediate Ceasefire in Gaza`,
    body: `Dear ${pol.name},

I am writing to you as a deeply concerned human being, watching with horror the ongoing humanitarian catastrophe in Gaza.

Tens of thousands of civilians have been killed — including thousands of children. Over a million people have been forcibly displaced. Hospitals have been bombed. Food, water, and medicine are being withheld from an entire population. This is not just a military conflict. This is a humanitarian emergency of historic scale.

I urge you in the strongest possible terms to take the following actions:

1. Immediately call for a permanent, unconditional ceasefire
2. Demand unhindered humanitarian aid access to all of Gaza
3. Support an independent international investigation into war crimes
4. Uphold international law, UN resolutions, and the Geneva Conventions
5. Advocate for a just and lasting political solution that respects Palestinian self-determination

The international community has a moral obligation to act. Silence is complicity. History will judge us all by the actions we take — or fail to take — in this moment.

Please act now. The lives of innocent people depend on it.

Respectfully,
[Your Name]
[Your City / Country]`
  }
}
