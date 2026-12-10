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
- **Nový obrázok sa neukazuje** – skontroluj, či je v priečinku `public/` a či sedí názov aj prípona (`.jpg`, `.png`…).

## Kde čo meniť

Texty, obrázky a dátumy sa menia **v súboroch v `src/content/`**. Komponenty (súbory v `src/pages/` a `src/components/`) netreba otvárať.

| Súbor | Čo v ňom je |
| --- | --- |
| `src/content/site.ts` | ročník, farby, obrázky, nadpisy, texty na úvodnej stránke, čísla, harmonogram, e-mail a sociálne siete |
| `src/content/rules.ts` | pravidlá súťaže |
| `src/content/history.ts` | ročníky na stránke História (text, víťaz, odkaz, fotky) |
| `public/` | obrázky a logá |
| `public/history/<rok>/` | fotky starších ročníkov |
| `src/styles.css` | vzhľad webu (veľkosti, rozloženie, mobilná verzia) |

### Zmena hlavného obrázka alebo loga

1. Daj nový obrázok do `public/`, napríklad `public/vizual-2027.jpg`.
2. V `src/content/site.ts` prepíš cestu v časti `images`:

```ts
images: {
  hero: '/vizual-2027.jpg',
  ...
}
```

Cesta začína lomkou `/` a slovo `public` sa do nej nepíše.

### Zmena farieb

V `src/content/site.ts` v časti `theme`. Hlavná farba tlačidiel je `accent`, tmavá farba je `navy`.

### Zmena dátumov (harmonogram)

Na konci súboru `src/content/site.ts` je zoznam `schedule`. Keď organizátori dátumy potvrdia, nastav `datesConfirmed: true` a zmizne upozornenie „čakajú na potvrdenie“.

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
- `caption` – popis pod fotkou (nepovinné)
- `credit` – autor fotky (nepovinné)

Prvá fotka v zozname je hlavná (najväčšia). Na fotku sa dá kliknúť a zväčšiť ju, šípkami sa prepína a `Esc` ju zavrie.
Ak ročník nemá žiadne fotky, ukáže sa namiesto nich „Fotogaléria čaká na fotografie“.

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

## Čo web už vie

- **Úvod (`/`)** – veľký obrázok, čo je súťaž, čísla, ako to funguje, téma ročníka.
- **Pravidlá (`/pravidla`)** – pravidlá v rozbaľovacích blokoch.
- **História (`/historia`)** – posledný ročník, galéria fotiek, vyhľadávanie podľa roku a zoznam ročníkov, ktoré ešte treba doplniť.
- **Kontakt (`/kontakt`)** a **Registrácia (`/registracia`)** – registrácia je zatiaľ len miesto pre budúci formulár.
- **Prihlásenie v bočnom paneli** – je to iba ukážka vzhľadu. Nič sa neodosiela ani neukladá.
- Rebríček je úplne odstránený.
- Web funguje na počítači, tablete aj mobile.

## Čo zatiaľ nefunguje (zámerne)

- Skutočné prihlásenie, registrácia, odovzdávanie úloh a administrácia – čakáme na backend a zadanie od organizátorov.
- Termíny a pravidlá sú z ročníka 2026 a na webe sú označené ako nepotvrdené.
- Texty a fotky starších ročníkov ešte musia poslať organizátori.

Otvorené otázky pre organizátorov sú v `docs/CO_OD_ORGANIZATOROV.md` a zoznam zmien v `docs/ZMENY_Z_ORIGINALU.md`.

## Napojenie na API neskôr

História sa načítava cez funkciu `loadHistory()` v `src/services/historyService.ts`. Keď bude API, stačí zmeniť iba túto funkciu (príklad je priamo v nej). Prihlásenie musí riešiť backend, nie React.

## Nasadenie na server

`npm.cmd run build` vytvorí priečinok `dist/`. Server musí pri adresách ako `/pravidla` vrátiť `index.html` (tzv. SPA fallback), inak sa po obnovení stránky ukáže chyba 404.

## Práca s Gitom

Do vetvy `main` nepíšeme priamo. Každá zmena ide do vlastnej vetvy a potom cez pull request.
