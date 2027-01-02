# Simulátor školskej jedálne · v2.0

Statická vzdelávacia hra v siedmich jazykoch. Webové súbory sú v priečinku public.

## Lokálne spustenie

    python -m http.server 8000 --directory public

Otvorte http://localhost:8000.

## GitHub Pages

V Settings → Pages zvoľte Deploy from a branch, vyberte vetvu a priečinok / (root). Koreňový index.html načítava spoločné súbory z public. Súbor .nojekyll nahrajte spolu s projektom. Ak zmeníte hlavičku public/index.html, upravte aj odkazy v koreňovom index.html.

## Firebase Hosting

Konfigurácia firebase.json používa priečinok public. Pred publikovaním skontrolujte projekt uvedený v .firebaserc. Z koreňa projektu potom spustite

    firebase deploy --only hosting

Oba hostingy používajú spoločné herné súbory v public. Publikovanie sa pri príprave balíka nevykonalo.

## Súkromie

Priebeh hry ostáva v sessionStorage a zvolený jazyk v localStorage. Hra neodosiela výsledky do databázy a nepoužíva analytické ani reklamné cookies. Informácie o úložisku sú na stránke ochrany osobných údajov a v úvodnom oznámení. Hosting môže spracúvať technické údaje podľa svojich podmienok. Pred zverejnením overte podmienky zvoleného hostingu, dobu uchovávania a právny základ uvedený v informáciách o súkromí.

## Licencia

Zdrojový kód je pod licenciou MIT. Zachovajte priložené oznámenie o autorských právach.
