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

- **História:** fotky sa konečne zobrazujú. Každý ročník môže mať viac fotiek, dajú sa zväčšiť kliknutím. Keď sa fotka nenačíta, ukáže sa náhradný obrázok. Stránka ukáže aj načítavanie a chybu s tlačidlom „Skúsiť znova“. Prázdne ročníky sú v jednom krátkom zozname namiesto 16 prázdnych kariet.
- **Ľahšie úpravy:** texty z úvodnej stránky („Ako to funguje“, téma ročníka, výzva dole), čísla v pravidlách a upozornenia sú teraz v `src/content/site.ts`.
- **Vzhľad:** väčšie písmo, na mobile sa pri písaní do polí stránka nezväčšuje, prihlásenie má štítok „Ukážka“ a tlačidlo na zobrazenie hesla, `Esc` zavrie mobilné menu, opravený prekrytý text na úvodnom obrázku.
- **Komentáre v súboroch s obsahom** sú po slovensky.
- **Kontrola:** `typecheck` a `build` prešli. Web sme pozreli na šírke 1440, 820 a 390 px – nič nepretekalo do strany a v konzole neboli chyby.
