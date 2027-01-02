# School Canteen Simulator

An interactive educational game that helps students understand the challenges of managing a school canteen.

Players take on the role of a canteen manager and plan five days of school lunches. Each day includes a soup, a main course and a drink. The completed menu is evaluated against 31 selected Slovak school catering standards.

The project is based on the [Material Consumption Standards for School Catering (2024 revision)](https://www.minedu.sk/materialno-spotrebne-normy-a-receptury-pre-skolske-stravovanie-revizia-2024-s-ucinnostou-od-1-9-2024/), published by the Slovak Ministry of Education.

## Features

- Seven languages — Slovak, English, German, Spanish, Italian, French and Ukrainian.
- Interactive weekly menu planning.
- Progressive evaluation of 31 catering rules.
- Menu summaries and detailed results.
- Responsive layouts for desktop, tablet and mobile devices.
- Five-day layout on mobile devices in landscape orientation.
- Privacy information and browser storage notice.
- No student registration or database integration.
- Static hosting support for Firebase Hosting and GitHub Pages.

## Project Structure

```text
/
├── index.html          # GitHub Pages entry point
├── firebase.json       # Firebase Hosting configuration
├── .firebaserc         # Firebase project configuration
├── .nojekyll           # Disables Jekyll processing on GitHub Pages
├── LICENSE             # MIT License
├── README.md
└── public/
    ├── index.html      # Main application entry point
    ├── app.js          # Application logic and navigation
    ├── rules.js        # Meal data and evaluation rules
    ├── translations.js # Multilingual content
    ├── style.css       # Responsive styling
    ├── food.svg        # Homepage illustration
    └── favicon.ico     # Website icon
```

## How It Works

1. The player starts a new game.
2. The player selects soups, main courses and drinks for Monday through Friday.
3. The application displays the complete weekly menu.
4. The evaluation engine checks the menu against the selected rules.
5. The results appear progressively, showing which requirements were satisfied.
6. The player can revise the menu and try again.

The simulator is intended for educational purposes. Its evaluation covers selected standards and does not replace a professional assessment of a real school menu.

## Development

The application uses HTML, CSS and vanilla JavaScript with ES modules.

No build tools or package installation are required.

### Run Locally

From the project directory, run

```bash
python -m http.server 8000 --directory public
```

Open [http://localhost:8000](http://localhost:8000).

### Editing the Project

| File | Purpose |
|---|---|
| `public/app.js` | Game flow, navigation, interface and browser storage |
| `public/rules.js` | Meal definitions and evaluation conditions |
| `public/translations.js` | Interface, meal and rule translations |
| `public/style.css` | Layout, styling and responsive breakpoints |
| `public/index.html` | Application entry point |

Meal identifiers and evaluation logic remain consistent across languages. Translations can be updated independently of the evaluation conditions.

The root `index.html` references assets from `public/`. If the HTML entry point changes, keep the relative asset paths in both files synchronized.

## Deployment

### GitHub Pages

1. Push the project to your GitHub repository.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**.
4. Choose the desired branch and the `/(root)` folder.
5. Save the settings.

The root entry point supports deployment under a repository path.

### Firebase Hosting

Ensure that the intended Firebase project is selected in `.firebaserc`.

From the project root, run

```bash
firebase deploy --only hosting
```

Firebase Hosting serves the contents of `public/`.

## Privacy

The application stores game progress in `sessionStorage` and the selected language in `localStorage`.

Game results remain in the browser. The application does not send student information or results to a database and does not include advertising or analytics integrations.

Hosting providers may process technical request data. Review the privacy notice against the selected hosting environment before publishing.

## License

This project is distributed under the [MIT License](LICENSE).

Created by [Ján Ivičič](https://janivicic.github.io).

Developed as part of the [Zelená škola](http://zelenaskola.sk) and [Greenfluenceri](https://greenfluenceri.sk) programmes.
