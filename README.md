# Družina roka – web (frontend)

Toto je nová verzia webu súťaže Družina roka. Je spravená v **Reacte + TypeScripte + Vite**.
Je to iba **frontend**, teda to, čo vidí návštevník. Backend (prihlasovanie, databázu, odosielanie formulárov) dodajú organizátori neskôr.

## Ako web spustiť (Windows, VS Code)

1. Nainštaluj si **Node.js** (verzia 22 alebo novšia).
2. Vo VS Code otvor priečinok, v ktorom je súbor `package.json`.
3. V termináli napíš:

```powershell
npm.cmd install
npm.cmd run dev
```

4. Otvor adresu, ktorú vypíše terminál (väčšinou <http://localhost:3000/>).

Na Windowse môžeš aj dvakrát kliknúť na `START-WINDOWS.bat`.

Kontrola, či je všetko v poriadku:

```powershell
npm.cmd run typecheck
npm.cmd run build
```

### Keď niečo nejde

- **`ENOENT package.json`** – si v zlom priečinku. Otvor ten, kde je `package.json`.
- **`npm.ps1 cannot be loaded`** – píš `npm.cmd` namiesto `npm`.
- **Port 3000 je obsadený** – Vite sám vyberie iný port, otvor adresu z terminálu.
- **Písmo vyzerá inak ako má** – spusti znova `npm.cmd install` (písma sa inštalujú spolu s ostatnými balíčkami).
- **Nový obrázok sa neukazuje** – skontroluj, či je v priečinku `public/` a či sedí názov aj prípona (`.jpg`, `.png`, `.webp`…).

## Kde čo meniť

Texty, obrázky a dátumy sa menia **v súboroch v `src/content/`**. Komponenty (súbory v `src/pages/` a `src/components/`) netreba otvárať.

| Súbor | Čo v ňom je |
| --- | --- |
| `src/content/site.ts` | ročník, farby, obrázky, texty na úvodnej stránke, čísla, harmonogram, menu, e-mail a sociálne siete |
| `src/content/rules.ts` | pravidlá súťaže |
| `src/content/history.ts` | ročníky na stránke História (text, víťaz, odkaz, fotky) |
| `public/` | obrázky a logá, ktoré web používa |
| `public/history/<rok>/` | fotky starších ročníkov |
| `grafika/` | veľké originály grafiky (web ich nepoužíva, sú tu na neskoršie úpravy) |
| `src/styles.css` | vzhľad webu (veľkosti, rozloženie, mobilná verzia, animácie) |

### Zmena obrázkov ročníka

Na úvodnej stránke sú dva obrázky:

- `hero` – veľký obrázok hore. Text je vpravo, preto má byť to dôležité na obrázku **vľavo**.
- `theme` – obrázok v sekcii „Téma ročníka“. Mal by byť iný ako ten hore (napríklad iný výrez plagátu).

1. Daj nový obrázok do `public/`, napríklad `public/hero-2027.webp`. Veľký originál môžeš odložiť do `grafika/`.
2. V `src/content/site.ts` prepíš cestu v časti `images` a aj popis `heroAlt`:

```ts
images: {
  hero: '/hero-2027.webp',
  heroAlt: 'Krátky popis, čo je na obrázku',
  theme: '/tema-2027.webp',
  ...
}
```

Cesta začína lomkou `/` a slovo `public` sa do nej nepíše.

Obrázok môže byť JPG, PNG alebo WebP. Čím menší súbor, tým rýchlejšie sa web načíta. Hlavný obrázok daj ideálne
v šírke 1920 px a do 300 kB. Zmenšiť a prerobiť na WebP ho vieš napríklad na stránke squoosh.app.

### Zmena farieb

V `src/content/site.ts` v časti `theme`:

| Názov | Kde sa používa |
| --- | --- |
| `night` | tmavé pozadie (hlavička, úvod, trasa, pätička) |
| `nightRaised` | o niečo svetlejšia tmavá |
| `paper`, `paperDeep` | svetlé pozadia sekcií |
| `ink`, `inkSoft` | farba textu a slabšieho textu |
| `fog` | slabší text na tmavom pozadí |
| `ember` | skautská žltá: tlačidlá, trasa, zvýraznenia |
| `emberInk` | tmavšia žltá na text na svetlom pozadí (aby sa dal dobre čítať) |

Keď meníš farby, skontroluj, či sa text dá dobre čítať aj na mobile.

### Písma

Nadpisy sú v písme **Fraunces**, ostatný text v písme **Archivo**. Obe sa inštalujú cez `npm` (balíčky `@fontsource-variable/...`),
takže web nič nesťahuje z Google Fonts.

### Zmena dátumov (harmonogram)

Na konci súboru `src/content/site.ts` je zoznam `schedule`. Na úvodnej stránke sa z neho kreslí „Trasa ročníka“:
každý riadok je jedna zastávka a posledná zastávka je cieľ. Keď organizátori dátumy potvrdia, nastav `datesConfirmed: true`
a zmizne upozornenie „čakajú na potvrdenie“.

### Pridanie fotiek do histórie

1. Fotky nahraj do priečinka podľa roku, napríklad `public/history/2025/finale-01.jpg`.
2. V `src/content/history.ts` ich pri danom roku zapíš do `images`:

```ts
images: [
  { src: '/history/2025/finale-01.jpg', alt: 'Finalisti pri záverečnom ohni', caption: 'Finále 2025', credit: 'Foto: Meno Priezvisko' },
  { src: '/history/2025/finale-02.jpg', alt: 'Družina rieši úlohu v lese' },
],
```

- `src` – cesta k fotke (povinné)
- `alt` – krátky popis, čo je na fotke (povinné, pomáha nevidiacim a ukáže sa, keď sa fotka nenačíta)
- `caption` – popis, ktorý sa ukáže pri zväčšenej fotke (nepovinné)
- `credit` – autor fotky (nepovinné)

Prvá fotka v zozname je hlavná (najväčšia). Na fotku sa dá kliknúť a zväčšiť ju, šípkami sa prepína a `Esc` ju zavrie.
Ak ročník nemá žiadne fotky, ukáže sa namiesto nich rámik s textom, že fotografie doplnia organizátori.

**Dávaj sem iba fotky, ktoré organizátori dovolili zverejniť.** Ideálne JPG so šírkou okolo 1600 px a do 400 kB.

### Pridanie nového ročníka do histórie

Do zoznamu v `src/content/history.ts` pridaj nový objekt:

```ts
{
  year: 2026,
  title: 'Správne miesto, správny čas?',
  summary: 'Krátky popis ročníka…',
  winner: 'Názov družiny – zbor, mesto',
  images: [],
  published: true,
},
```

`published: false` znamená, že ročník ešte nemá overený text. Taký ročník sa ukáže iba v zozname „Ročníky čakajúce na doplnenie“.
Najnovší zverejnený ročník sa ukáže aj na úvodnej stránke v sekcii „Z histórie“.

## Ako web vyzerá a prečo

Dizajn sa volá **„Stopa“**. Web vyzerá ako skautský denník z výpravy:

- tmavé nočné pozadie podľa grafiky ročníka a k nemu svetlé „papierové“ sekcie,
- skautská žltá iba na tlačidlá a na trasu,
- vrstevnice ako na turistickej mape (súbor `public/topo.svg`),
- harmonogram ako vyznačená trasa so zastávkami a cieľom,
- pravidlá ako očíslovaný dokument s obsahom na boku.

Animácie sú len tam, kde niečo vysvetľujú: úvod sa raz objaví pri načítaní, trasa sa nakreslí, keď k nej návštevník príde,
a tlačidlá reagujú na myš. Ak má návštevník v systéme zapnuté obmedzenie pohybu, animácie sa vypnú a všetko sa ukáže hneď.

## Čo web už vie

- **Úvod (`/`)** – veľký obrázok, čo je súťaž, čísla, ako to funguje, trasa ročníka (harmonogram), téma ročníka, posledný ročník z histórie.
- **Pravidlá (`/pravidla`)** – pravidlá ako očíslovaný dokument. Obsah na boku ukazuje, kde práve si.
- **História (`/historia`)** – posledný ročník, galéria fotiek, vyhľadávanie podľa roku a zoznam ročníkov, ktoré ešte treba doplniť.
- **Kontakt (`/kontakt`)** a **Registrácia (`/registracia`)** – registrácia je zatiaľ len miesto pre budúci formulár.
- **Prihlásenie** – otvorí sa ako panel z tlačidla „Prihlásenie“ v hlavičke (alebo cez odkaz `/#prihlasenie`). Je to iba ukážka vzhľadu. Nič sa neodosiela ani neukladá.
- Na mobile je menu cez celú obrazovku. Menu aj prihlásenie sa dajú zavrieť klávesom `Esc`.
- Rebríček je úplne odstránený.
- Web funguje na počítači, tablete aj mobile.

## Čo zatiaľ nefunguje (zámerne)

- Skutočné prihlásenie, registrácia, odovzdávanie úloh a administrácia – čakáme na backend a zadanie od organizátorov.
- Termíny a pravidlá sú z ročníka 2026 a na webe sú označené ako nepotvrdené.
- Texty a fotky starších ročníkov ešte musia poslať organizátori.

## Napojenie na API neskôr

História sa načítava cez funkciu `loadHistory()` v `src/services/historyService.ts`. Keď bude API, stačí zmeniť iba túto funkciu (príklad je priamo v nej). Prihlásenie musí riešiť backend, nie React.

## Nasadenie na server

`npm.cmd run build` vytvorí priečinok `dist/`. Server musí pri adresách ako `/pravidla` vrátiť `index.html` (tzv. SPA fallback), inak sa po obnovení stránky ukáže chyba 404.

## Práca s Gitom

Do vetvy `main` nepíšeme priamo. Každá zmena ide do vlastnej vetvy a potom cez pull request.
