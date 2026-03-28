# Pablo's Theme

![Captura do tema Pablo's Theme](img/screenshot.png)

`Pablo's Theme` is a custom Ghost theme built on top of a strong editorial foundation and reshaped into a warmer, bolder publication layout. It keeps the flexible Ghost templating model while giving the site a more authorial voice in navigation, cards, and post presentation.

## What is inside

- `default.hbs` defines the global shell, assets, and shared layout.
- `home.hbs` drives the homepage composition.
- `index.hbs` renders the archive feed for posts.
- `post.hbs` handles individual post pages and related content.
- `partials/components/` contains reusable blocks such as navigation, header, footer, CTA, and post lists.
- `partials/post-card.hbs` controls the feed cards used across home, archives, and related posts.
- `assets/css/screen.css` is the main source stylesheet.
- `assets/js/` contains the theme interactions for navigation, dropdowns, pagination, and lightbox behavior.

## Customization notes

Ghost themes use Handlebars helpers and template inheritance. You can create route-specific templates like:

- `page-about.hbs` for `/about/`
- `tag-news.hbs` for `/tag/news/`
- `author-pablo.hbs` for `/author/pablo/`

The theme also exposes multiple custom settings in Ghost Admin through `package.json`, including navigation layout, typography, header style, feed style, post metadata, and sidebar behavior.

The favicon is controlled through Ghost Admin using the publication icon (`Settings -> Brand -> Icon`). This theme reads that value and outputs favicon tags automatically, so no extra theme setting is required.

## Development

Install dependencies and start the local build watcher:

```bash
yarn install
yarn dev
```

The source CSS and JS live in `assets/css/` and `assets/js/`, and compile into `assets/built/`.

To package the theme for upload into Ghost:

```bash
yarn zip
```

To validate the theme against Ghost's theme rules:

```bash
yarn test
```

## Releases

This repository includes a manual GitHub Actions workflow at `.github/workflows/release.yml`.

Use it from the GitHub Actions tab to:

- sync the theme version in `package.json` and `package-lock.json`
- run the Ghost compatibility checks
- generate the release zip in `dist/`
- commit the version bump
- create and push the git tag
- publish a GitHub release with the zip attached

The default release target is `0.0.1`, which matches the current theme version.

## License

Released under the [MIT license](LICENSE).
