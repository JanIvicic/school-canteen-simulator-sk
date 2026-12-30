# Simulátor školskej jedálne

Vzdelávacia webová hra v slovenčine, v ktorej si hráč zostaví jedálny lístok na päť pracovných dní a zistí, či spĺňa vybrané pravidlá školského stravovania. Hra ukazuje, že plánovanie jedálneho lístka znamená hľadať rovnováhu medzi obľúbenými jedlami a praktickými požiadavkami.

Hra vychádza z **Materiálno-spotrebných noriem a receptúr pre školské stravovanie (revízia 2024)** Ministerstva školstva, výskumu, vývoja a mládeže SR. Používa iba výber noriem; výsledok preto nie je odborným posúdením skutočného jedálneho lístka.

## Spustenie lokálne

Projekt je statická webová aplikácia bez build kroku. Na správne načítanie JavaScript modulov ju spusti cez lokálny HTTP server (nie priamym otvorením HTML súboru):

```powershell
py -m http.server 8000 --directory public
```

Potom otvor <http://localhost:8000>. Na hranie sa odporúča zariadenie otočené na šírku. Hra funguje bez prihlasovania; ukladanie výsledkov do Firestore závisí od dostupnej konfigurácie a pravidiel Firebase.

## Ako hra funguje

1. Hráč si vyberá polievku, hlavné jedlo a nápoj pre každý pracovný deň.
2. Výbery sa počas hry ukladajú do `localStorage` prehliadača.
3. Stránka `public/game/08-checking.html` vyhodnotí jedálny lístok podľa pravidiel definovaných v JavaScripte.
4. `public/game/09-result.html` zobrazí výsledok a pokúsi sa ho uložiť do kolekcie Firestore `gameResults`.

## Štruktúra projektu

```text
public/                  Používateľské rozhranie a hra
  index.html             Úvodná stránka
  about.html             Informácie o hre a jej vzdelávacom kontexte
  style.css              Spoločné štýly
  game/                  Kroky hry, kontrola noriem a výsledky
    firebase.js          Inicializácia Firebase Web SDK
    gameResults.js       Ukladanie výsledku hry do Firestore
functions/               Firebase Cloud Functions (momentálne štartovacia šablóna)
dataconnect/             Firebase Data Connect schéma, ukážkové query a seed dáta
firebase.json            Firebase Hosting, Firestore a emulátory
firestore.rules          Pravidlá prístupu ku Cloud Firestore
firestore.indexes.json   Indexy Firestore
```

Hra v prehliadači používa Firestore cez `public/game/firebase.js`. `dataconnect/` obsahuje samostatnú schému a príklady; aktuálny herný tok ich nepoužíva.

## Úpravy na vzdelávacie účely

- **Texty a obrazovky:** uprav HTML súbory v `public/`.
- **Vzhľad:** spoločné štýly sú v `public/style.css`; niektoré stránky majú aj vlastné vložené štýly.
- **Ponuka jedál a pravidlá:** pozri `public/game/03-soup.html`, `04-main-course.html`, `05-drink.html` a najmä `08-checking.html`.
- **Výsledná obrazovka a ukladanie:** `public/game/09-result.html` a `public/game/gameResults.js`.

Po úprave obnov stránku v prehliadači. Pri zmene pravidiel jasne označ, ktoré požiadavky sú v simulácii zjednodušené, a over ich voči aktuálnym oficiálnym materiálom.

## Firebase a nasadenie

Firebase CLI musí byť nainštalované a prihlásené. Pred nasadením si nastav vlastný Firebase projekt v `.firebaserc` a podľa potreby uprav konfiguráciu v `public/game/firebase.js`. Potom možno Hosting nasadiť príkazom:

```powershell
firebase deploy --only hosting
```

**Pred použitím Firebase alebo nasadením skontroluj konfiguráciu a bezpečnosť:**

- `firestore.rules` v tomto repozitári povoľujú čítanie aj zápis iba do **11. mája 2026**. Tento dátum už uplynul, takže Firestore požiadavky podľa týchto pravidiel budú zamietnuté. Nenahrádzaj ich verejným neobmedzeným prístupom; nastav pravidlá vhodné pre svoj projekt.
- `firebase.json` obsahuje rewrite všetkých požiadaviek (`"**"`) na `/404.html`. Pred nasadením over, či je to zamýšľané; v opačnom prípade pravidlo odstráň alebo uprav, inak sa môžu aj existujúce stránky zobrazovať ako stránka 404.
- Firebase konfigurácia vo webovom klientovi identifikuje projekt, nie je náhradou za bezpečnostné pravidlá. Do repozitára nevkladaj súkromné kľúče ani prihlasovacie údaje.
- Pri práci s výsledkami žiakov používaj iba údaje, na ktorých spracovanie máš oprávnenie, a dodrž pravidlá ochrany osobných údajov.

`functions/` obsahuje zatiaľ iba východiskovú šablónu Cloud Functions; hra ju v súčasnosti nepoužíva.

## Východiská a licencia

Hru vytvoril Ján Ivičič v rámci programov [Zelená škola](https://zelenaskola.sk) a [Greenfluenceri](https://www.greenfluenceri.sk). Oficiálne materiálno-spotrebné normy sú dostupné na [stránke ministerstva](https://www.minedu.sk/materialno-spotrebne-normy-a-receptury-pre-skolske-stravovanie-revizia-2024-s-ucinnostou-od-1-9-2024/).

Zdrojový kód je zverejnený pod licenciou [MIT](LICENSE). Pri úpravách a ďalšom použití zachovaj oznámenie o autorských právach a licencii.
