import type { RuleSection } from '../types/content';

/** Pravidlá súťaže. Každá sekcia je jeden rozbaľovací blok na stránke Pravidlá.
 * Text je prevzatý z pôvodného webu (2026). Vek, termíny a ročník musia ešte potvrdiť organizátori.
 */
export const rules: RuleSection[] = [
  {
    id: 'team',
    title: 'Zloženie družiny',
    paragraphs: [
      'Družina má spravidla 5 až 7 členov. Vo výnimočných prípadoch môže organizátor individuálne povoliť 8 členov.',
      'Ak radca súťaží spolu s družinou, započítava sa do počtu členov. Ak postupujúcej družine klesne počet členov pod 5, jej miesto vo finále zaujme ďalšia družina v poradí.',
      'Súťažiaca družina musí byť reálne fungujúca družina, nie účelovo zostavený výber z oddielu alebo zboru. Z jedného oddielu sa môže zapojiť viac družín.',
    ],
  },
  {
    id: 'age',
    title: 'Vek účastníkov a radca',
    paragraphs: [
      'Základné vekové rozpätie účastníkov je 11 až 15 rokov. Pôvodné pravidlá viazali vek na deň finále ročníka 2026; presný dátum pre ďalší ročník musí organizátor potvrdiť.',
      'Radca, ktorý sa zapája do súťaže, môže mať podľa pôvodných pravidiel najviac 17 rokov. Družinu môže sprevádzať jeden radca.',
      'Radca vo veku 18 a viac rokov nemôže súťažiť ani pomáhať riešiť úlohy. Môže však odosielať odpovede, komunikovať s organizátormi a zúčastniť sa finále.',
    ],
  },
  {
    id: 'membership',
    title: 'Členstvo v Slovenskom skautingu',
    paragraphs: [
      'Každý prihlásený člen musí byť členom Slovenského skautingu a mať v danom roku uhradený registračný poplatok ku dňu začatia súťaže.',
    ],
  },
  {
    id: 'rounds',
    title: 'Súťažné kolá a úlohy',
    paragraphs: [
      'Súťaž pozostáva z troch online kôl. V pôvodných pravidlách malo každé kolo 10 otázok. Prvé kolo trvalo tri týždne, druhé a tretie po dva týždne.',
      'Družina musí absolvovať všetky tri online kolá a odovzdať odpovede načas. Súčasťou súťaže je aj to-do list, ktorý sa plní počas online časti.',
      'Niektoré úlohy vyžadujú priložiť fotografiu alebo dokument ako dôkaz splnenia. Materiály môžu byť zverejnené podľa pravidiel organizátora.',
    ],
  },
  {
    id: 'submission',
    title: 'Odovzdávanie odpovedí',
    paragraphs: [
      'Odpovede sa odosielajú prostredníctvom formulára na webe súťaže. Formulár treba vyplniť v stanovenom termíne; neskoré odpovede sa spravidla neprijímajú.',
      'Splnenú úlohu z to-do listu označte iba raz, nie opakovane v ďalších formulároch. Technický spôsob odosielania bude dopracovaný po dodaní backendu.',
    ],
  },
];
