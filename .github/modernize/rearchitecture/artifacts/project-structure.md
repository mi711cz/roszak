# Project Structure

## Project type

Full static frontend project built by Jekyll; it has no application server or database.

## Top-level areas

- `_layouts/`: page skeletons for the home, page and post views.
- `_includes/`: reusable head, navigation, footer, cards, form and metadata partials.
- `_sass/`: SCSS theme sources divided into abstracts, base, components, layout, pages and vendor styles.
- `_js/`: jQuery/Velocity browser behavior.
- `_posts/`: content for Services and References.
- `assets/`: source-built CSS, JavaScript and images.
- `_site/`: generated Jekyll output and committed build artifacts.
- `_img/`: source images for responsive image generation.
- `script/`: bootstrap and CI build scripts.

## Entry points

- `index.md` renders the home page and enumerates `site.posts`.
- `_posts/*.md` provide the Services and References routes.
- Top-level Markdown pages provide About, Contact, Categories, Impressum and 404 routes.
- `package.json` defines asset build, test and local preview scripts.
- `_config.yml` declares site configuration, navigation and plugins.
- `.travis.yml` declares Ruby 2.3.3 build and GitHub Pages deployment.

## Functional areas

- Company overview
- Contact details and external form submission
- Services
- Project references
- Categories
- Legal information/privacy/disclaimer
- Responsive navigation and lazy-loaded presentation
