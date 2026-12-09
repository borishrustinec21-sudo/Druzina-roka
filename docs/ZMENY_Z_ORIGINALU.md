# Prevod z pôvodného projektu

Zdroj: ZIP `druzinaroka-main` poskytnutý pri zadaní.

| Pôvodný stav | Nový stav |
| --- | --- |
| Next.js App Router, React, Prisma | samostatný React + Vite + TypeScript; žiadna Prisma závislosť |
| pôvodný header ako statický široký obrázok | navigácia + responzívny hero používajúci existujúcu grafiku |
| fixná šírka `w-5xl` a 1/5 sidebar | responzívna mriežka s bočným panelom, v mobile pod obsahom |
| backendové prihlásenie vo formulári | grafický formulár bez posielania hesiel |
| história hardcoded v JSX a poškodené kódovanie | lokálne dátové modely, async dátová vrstva; staré poškodené texty nevydávame za opravené |
| odkaz `/leaderboard` | odstránený z navigácie aj z React routingu |
| rozloženie a obsah zmiešané | `src/content/` + `src/services/` + prezentačné komponenty |
| informácie o registrácii ešte chýbajú | viditeľná sekcia s označením pripravovaného formulára |

**Prečo je pôvodná história uložená ako referenčný TXT:** obsah ročníka 2025 je čitateľný, staršie sekcie obsahujú chyby kódovania (`�`), chýbajúce lokálne obrázky a staršie externé URL. Bez overených podkladov sa nemajú automaticky publikovať.

## Úpravy december 2026

- **História:** typ `HistoryImage` a pole `images` pre galérie; komponent `HistoryGallery` (mriežka, lightbox, náhradný obrázok pri chybe). Stránka má stavy načítavania, chyby s tlačidlom „Skúsiť znova“ a prázdneho výsledku. Neoverené ročníky sú zhrnuté v kompaktnom zozname namiesto 16 prázdnych kariet.
- **Editovateľný obsah:** kroky „Ako to funguje“, príbeh ročníka, CTA, upozornenia k pravidlám a harmonogramu a čísla na stránke pravidiel sú v `src/content/site.ts`. Upozornenie pri harmonograme zmizne po nastavení `datesConfirmed: true`.
- **Dizajn a prístupnosť:** väčšie písmo drobných textov, 16px vstupy na mobile (bez zoomu v iOS), štítok „Ukážka“ a zobrazenie hesla pri prihlásení, Esc zatvára mobilné menu, opravený prekrytý popis v hero sekcii.
- **Overenie:** `typecheck` a `build` prešli; Playwright snímky na 1440, 820 a 390 px bez horizontálneho pretečenia a bez chýb v konzole.
