# Tech Stack

## Languages and runtimes

- Ruby/Jekyll static-site generator
- Liquid templates
- Markdown/Kramdown
- HTML and SCSS
- JavaScript ES2015-style source transpiled for browser use
- YAML configuration

## Framework and build versions

- Jekyll 4.4.1
- jekyll-sleek gem 0.2.0
- jekyll-seo-tag 2.7.1
- jekyll-sitemap 1.4.0
- kramdown 2.3.1
- kramdown-parser-gfm 1.1.0
- rouge 3.27.0
- sassc-rails 2.1.2
- sassc 2.4.0
- Bundler 2.5.3
- Ruby runtime 3.3 for GitHub Actions

## Browser dependencies

The browser build is managed by npm:

- jQuery 3.7.1
- Velocity 2.0.6
- Lazysizes 5.3.2
- esbuild 0.25.12
- Sass 1.93.2

## Build and deployment

- `script/bootstrap` bootstraps Ruby dependencies.
- `script/cibuild` runs asset, Jekyll and gem builds.
- `.github/workflows/build.yml` builds and deploys through GitHub Pages Actions.
- npm scripts compile CSS and JavaScript into `assets/`; Jekyll builds `_site/`.
- `_site/` is committed and also contains generated site output.

## Observed blockers or maintenance issues

- The local Ruby 2.7 installation in the development environment has a broken OpenSSL setup.
- Builds are reproducible with Ruby 3.3 and the tracked `Gemfile.lock`.
- Legacy Gulp, Browserify and SassC components have been replaced.
- `_site/` duplicates source-build output and can diverge from source.
