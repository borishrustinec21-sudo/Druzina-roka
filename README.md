# Družina roka — React frontend

Samostatná, modernizovaná frontendová verzia pôvodného projektu `skautisk/druzinaroka`.

**Technológie:** React 19, TypeScript, Vite, React Router, čisté CSS a ikony Lucide. **Bez Next.js, Prisma, databázy a backendu.** Z originálu sú zachované vybrané obrázky a vizuály (sú v `public/`).

## Spustenie vo Windows / VS Code

Nainštaluj Node.js 22 LTS alebo novší, rozbaľ ZIP a otvor **tento priečinok**, v ktorom je `package.json`. Najjednoduchšie je na Windowse dvakrát kliknúť na `START-WINDOWS.bat`. Ak chceš použiť terminál VS Code (PowerShell), zadaj:

```powershell
npm.cmd install
npm.cmd run dev
```

Potom otvor adresu, ktorú vypíše Vite (bežne <http://localhost:3000/>). Na overenie zostavenia:

```powershell
npm.cmd run typecheck
npm.cmd run build
```

Ak PowerShell nemá problém so skriptmi, môžeš používať aj `npm` bez `.cmd`.

### Najčastejšie chyby

- `ENOENT package.json` → si v nesprávnom adresári. Otvor priamo `druzinaroka-react`.
- `npm.ps1 cannot be loaded` → použi `npm.cmd`, nie `npm`.
- Port 3000 je obsadený → Vite vypíše inú lokálnu adresu; otvor tú.
- Nové obrázky sa nezobrazujú → patria do `public/`, názov a príponu musíš upraviť v `src/content/site.ts`.

## Kde meniť obsah bez programovania komponentov

| Súbor | Čo obsahuje |
| --- | --- |
| `src/content/site.ts` | ročník, nadpisy, farby, obrázky, termíny, kroky „Ako to funguje“, príbeh ročníka, čísla (aj na stránke pravidiel), kontakty a informačné boxy |
| `src/content/rules.ts` | všetky sekcie pravidiel |
| `src/content/history.ts` | ročníky, texty, víťazi, odkazy a galérie fotografií (`images`) |
| `public/history/<rok>/` | fotografie histórie (návod v `public/history/README.md`) |
| `public/` | obrázky, logá a grafika |
| `src/services/historyService.ts` | jediné miesto, kde neskôr nahradiť testovacie dáta volaním API |
| `src/styles.css` | rozloženie, mobilná verzia, veľkosti a detailný styling |

Príklad výmeny grafiky: vlož `public/novy-vizual.jpg` a v `src/content/site.ts` zmeň `images.hero` na `'/novy-vizual.jpg'`. Zmeny v konfiguračnom súbore sa zobrazia pri vývoji automaticky.

## Čo je implementované

- `/` — nová úvodná stránka: hero vizuál, opis súťaže, čísla, priebeh, téma ročníka, CTA.
- `/pravidla` — prehľad pravidiel a rozbaľovacie kategórie.
- `/historia` — zvýraznený posledný ročník, galéria fotografií s lightboxom (klávesy ←/→, Esc), náhradný obrázok pri chybe načítania, stavy načítavania/chyby/prázdneho výsledku, vyhľadávanie a zoznam ročníkov čakajúcich na doplnenie. Dáta idú cez `historyService`.
- `/kontakt` — e-mail a sociálna sieť podľa pôvodnej stránky.
- `/registracia` — viditeľný placeholder, nie aktívny zber údajov.
- Prihlásenie v sidebare — označené „Ukážka“, zobrazenie hesla, odkaz „Prihlásenie“ v menu presunie kurzor do formulára; **nie skutočné prihlasovanie**, nič sa neodosiela ani neukladá.
- Odstránený rebríček. Pôvodné anglické URL `/rules`, `/history`, `/contact`, `/registration` sú presmerované.

### Pridanie fotografií do histórie

1. Skopíruj fotky do `public/history/2025/` (napr. `finale-01.jpg`).
2. V `src/content/history.ts` doplň do ročníka 2025:

```ts
images: [
  { src: '/history/2025/finale-01.jpg', alt: 'Finalisti pri záverečnom ohni', caption: 'Finále 2025', credit: 'Foto: …' },
],
```

Prvá fotka je titulná. Ak pole chýba alebo je prázdne, zobrazí sa „Fotogaléria čaká na fotografie“. Ročník s `published: false` sa ukáže len v zozname čakajúcich ročníkov.

## Čo nie je implementované (zámerne)

- Backend, autentifikácia a uloženie hesiel, administrácia, databáza, odosielanie formulárov, nahrávanie fotiek.
- Dynamické interné stránky po prihlásení (úlohy, odovzdanie, administrátor). Organizátori ich majú ešte špecifikovať.
- Grafický editor / CMS. Úpravy zatiaľ prebiehajú v súboroch.

**Pozor:** Pred publikovaním musí organizátor potvrdiť obsah a aktuálne termíny. Zdrojové stránky v pôvodnom projekte miešajú ročníky 2026/2027 a niektoré texty archívu majú pokazené kódovanie. V tejto verzii sú neoverené termíny výslovne označené, archív 2025 vychádza z pôvodného textu a staršie ročníky sú označené ako „doplnia organizátori“. Pôvodná stránka histórie je zachovaná ako čitateľný referenčný zdroj v `docs/history-source-reference.txt`, nie ako aktívny komponent.

## Ako to dať na GitHub bezpečne

Tento ZIP je **samostatná React verzia**, nie úprava GitHub repozitára priamo. Nemeň `main` bez schválenia; najprv vo svojom lokálnom klone založ branch:

```powershell
git switch -c frontend/react-redesign
```

Následne na tomto branchi nahraď starý Next.js frontend obsahom tohto ZIP-u. Stará Next.js / Prisma implementácia zostane v `main` a v histórii Gitu. Po kontrole vytvor pull request. Ak sa backend bude vyvíjať v tom istom repozitári, treba sa s tímom dohodnúť na oddelení frontend/backendu, aby sa neprepísali cudzie úpravy.

## API integrácia neskôr

V `src/services/historyService.ts` je funkcia `loadHistory(): Promise<HistoryEntry[]>`. Aktuálne vracia testovacie `historyEntries`. Po dohode API sa prepne napr. na `fetch('/api/history')`, doplní validácia odpovedí a ošetrenie chýb. Login ani formuláre **nestačí** spraviť pomocou údajov v Reacte — autentifikácia patrí do backendu.

## Poznámky k deployu

Vite vytvorí `dist/` cez `npm.cmd run build`. Server musí pri priamom otvorení URL ako `/pravidla` vracať `index.html` (SPA fallback). Vite development server to podporuje automaticky.
