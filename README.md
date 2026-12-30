# RiftBuddy

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.34.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

To open the app from a phone on the same Wi-Fi, run this instead and use the `Network` address it prints:

```bash
npm run start:phone
```

## Android app

The interface uses [Ionic](https://ionicframework.com/docs/angular/overview) components and [Capacitor](https://capacitorjs.com/docs) turns the built site into an Android app. The native project is in `android/`, its settings in `capacitor.config.ts`.

To build, install and open the app on a phone connected by USB, with USB debugging on:

```bash
npm run android
```

To only create the installable file, `android/app/build/outputs/apk/debug/app-debug.apk`:

```bash
npm run android:apk
```

The Android SDK is required. Gradle finds it through `ANDROID_HOME` or `android/local.properties`, which is different on each computer and not in Git.

## Card catalog

Card data comes from [OpenRift](https://openrift.app/developers) and is stored in `public/data/catalog.json`. To download the latest version (new sets, errata, bans), run:

```bash
npm run catalog:update
```

Card images are loaded from OpenRift, which asks not to mirror them in bulk.

## Code structure

Everything is in `src/app`:

| Folder        | What it contains                                                      |
| ------------- | --------------------------------------------------------------------- |
| `cards-page/` | Home page: expansion selector, search, filters and the card grid      |
| `card-page/`  | Page of a single card (`/cards/:slug`), one component for each part   |
| `catalog/`    | Loads the catalog and turns it into what the pages show. No HTML here |
| `shared/`     | Components used by both pages: card image, rules text, credits, error |
| `i18n/`       | Selected language and all interface texts (`messages.ts`)             |

`CatalogService` downloads the JSON files. `buildExpansions()` prepares the data for the home page, `searchCards()` applies search, filters and sorting, and `buildCardDetails()` prepares the card page.

### Navigation

Search, filters and sorting are kept in the address (`/?set=OGN&q=poro&domains=fury,calm&finishes=foil`), so they survive a reload and can be shared. The card page browses the same list through the `CardList` service. Ionic keeps the grid open behind the card page, so going back finds it at the same position.

### Game terms

A game term is translated only when Riot translates it on [playriftbound.com](https://playriftbound.com/it-it/card-gallery/). All the others stay in English, for example Domain, Spell or Might in Italian. Terms that come from the catalog are in `catalog/card-terms.ts`, the others in `i18n/messages.ts`.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
# Riftbuddy
