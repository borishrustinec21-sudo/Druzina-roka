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
