# School Canteen Simulator

An educational web game in Slovak where players plan a school lunch menu for five working days and see whether it meets selected school catering requirements. The game demonstrates how menu planning involves balancing popular choices with practical requirements.

The game is based on the **Material Consumption Standards and Recipes for School Catering (2024 revision)** published by the Ministry of Education, Research, Development and Youth of the Slovak Republic. It uses only a selection of the standards, so its result is not a professional assessment of a real school menu.

## Run locally

This is a static web application with no build step. Serve it over a local HTTP server so that JavaScript modules load correctly; do not open the HTML file directly:

```powershell
py -m http.server 8000 --directory public
```

Then open <http://localhost:8000>. The game is best played in landscape orientation. It can be played without signing in; saving results to Firestore depends on the available Firebase configuration and security rules.

## How the game works

1. The player chooses a soup, main course, and drink for each working day.
2. Selections are stored in the browser's `localStorage` during the game.
3. `public/game/08-checking.html` evaluates the menu against rules defined in JavaScript.
4. `public/game/09-result.html` displays the result and attempts to save it to the Firestore `gameResults` collection.

## Project structure

```text
public/                  User interface and game
  index.html             Landing page
  about.html             Game background and educational context
  style.css              Shared styles
  game/                  Game steps, standards check, and results
    firebase.js          Firebase Web SDK initialization
    gameResults.js       Save game results to Firestore
functions/               Firebase Cloud Functions (starter template for now)
dataconnect/             Firebase Data Connect schema, sample queries, and seed data
firebase.json            Firebase Hosting, Firestore, and emulator configuration
firestore.rules          Cloud Firestore access rules
firestore.indexes.json   Firestore indexes
```

The game uses Firestore from the browser through `public/game/firebase.js`. `dataconnect/` contains a separate schema and examples; the current game flow does not use them.

## Adapt it for educational use

- **Text and screens:** edit the HTML files in `public/`.
- **Appearance:** shared styles are in `public/style.css`; some pages also contain their own inline styles.
- **Meal choices and rules:** see `public/game/03-soup.html`, `04-main-course.html`, `05-drink.html`, and especially `08-checking.html`.
- **Results and saving:** see `public/game/09-result.html` and `public/game/gameResults.js`.

Refresh the page after making changes. When updating rules, clearly identify any requirements simplified by the simulation and verify them against current official materials.

## Firebase and deployment

Install and sign in to the Firebase CLI. Before deploying, configure your own Firebase project in `.firebaserc` and, if needed, update the configuration in `public/game/firebase.js`. You can then deploy Hosting with:

```powershell
firebase deploy --only hosting
```

**Review the configuration and security before using Firebase or deploying:**

- The `firestore.rules` in this repository allow reads and writes only until **May 11, 2026**. That date has passed, so Firestore requests using these rules will be denied. Do not replace them with unrestricted public access; configure rules appropriate for your project.
- `firebase.json` rewrites every request (`"**"`) to `/404.html`. Check whether this is intentional before deploying; otherwise remove or change the rule, or existing pages may also display the 404 page.
- The Firebase configuration in the web client identifies the project; it is not a substitute for security rules. Do not put private keys or credentials in the repository.
- When working with student results, use only data you are authorized to process and follow applicable privacy requirements.

`functions/` currently contains only the initial Cloud Functions template; the game does not use it.

## Background and license

The game was created by Ján Ivičič as part of the [Eco Schools](https://zelenaskola.sk) and [Greenfluenceri](https://www.greenfluenceri.sk) programs. The official material consumption standards are available on [the website of the Ministry of Education, Research, Development and Youth of the Slovak Republic](https://www.minedu.sk/materialno-spotrebne-normy-a-receptury-pre-skolske-stravovanie-revizia-2024-s-ucinnostou-od-1-9-2024/).

The source code is published under the [MIT License](LICENSE). Preserve the copyright and license notice when adapting or redistributing it.
