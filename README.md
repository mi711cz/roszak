# Roszak Fliesen & Trockenbau

Die Website ist eine statische Jekyll-Seite für Roszak Fliesen & Trockenbau. Inhalte werden mit Markdown gepflegt, Layouts und Navigation mit Liquid gerendert. CSS und JavaScript werden separat mit Sass und esbuild gebaut.

Das Layout basiert auf dem [Sleek-Jekyll-Theme](https://github.com/janczizikow/sleek). Lizenzinformationen stehen in [LICENSE.txt](LICENSE.txt).

## Voraussetzungen

- Ruby 3.3
- Bundler
- Node.js 20
- npm

## Installation

```sh
bundle install
npm ci
```

## Lokale Entwicklung

```sh
npm run serve
```

Die Website ist danach unter `http://localhost:4000` verfügbar. Sass- oder JavaScript-Änderungen müssen mit `npm run assets` neu gebaut werden.

## Build und Tests

```sh
npm run build
npm test
```

`npm run build` kompiliert CSS und JavaScript und erstellt die statische Website im Verzeichnis `_site/`. `npm test` führt den Build und anschließend Smoke-Checks für Seitenrouten, Navigation, lokale Referenzbilder, Assets und zentrale Homepage-Inhalte aus.

## Projektstruktur

- `_posts/`: Leistungsbeschreibung und Referenzen
- `_layouts/`, `_includes/`: Seitenlayouts und gemeinsame Komponenten
- `_sass/`, `_js/`: SCSS- und JavaScript-Quellen
- `assets/`: Bilder und generierte CSS-/JavaScript-Dateien
- `script/verify-site.js`: statische Smoke-Checks
- `_site/`: generierte Website

## Deployment

GitHub Actions führt Build und Tests bei Pull Requests aus. Pushes auf `master` werden nach erfolgreichem Build über GitHub Pages veröffentlicht. In den Repository-Einstellungen muss GitHub Pages als Quelle „GitHub Actions“ verwenden.
