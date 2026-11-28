# Komenského centrum — website

Source code for [kcentrum.eu](https://kcentrum.eu/). The site is built with [Hugo](https://gohugo.io/) and published as static files.

The repository is the source of truth. Content, templates, styles and configuration live here; the deployed website is generated into `public/`. There is no WordPress runtime or database dependency in the published site.

## How the site is meant to work

The project follows a few simple rules:

- **Content belongs with its assets.** A page bundle contains its `index.md` and files used only by that page. This makes a page portable and easy to maintain.
- **Shared assets stay shared.** Reusable images and processed front-end assets live under `assets/`; files that should be copied unchanged live under `static/`.
- **Templates are reusable.** Layouts and partials define presentation; Markdown and front matter define content and page data.
- **The build is reproducible.** Hugo, PostCSS, PurgeCSS and Pagefind run from the project scripts and GitHub Actions.
- **Publishing follows Git.** A push to `master` starts a build and deploys the generated site to the directory configured for the current domain.

The site is deliberately static. PHP and WordPress are not needed to serve the generated pages. Server-specific redirect files are generated separately (see [Redirects](#redirects)).

## Requirements

Install:

- **Hugo Extended 0.170.0** — use the same version locally and in GitHub Actions.
- **Node.js 24** and npm.
- Git.

The project uses Bootstrap 5, PostCSS, PurgeCSS and Pagefind. The npm dependencies are recorded in `package-lock.json`; use `npm ci` for a clean, reproducible install.

## Local development

Clone the repository and install dependencies:

```sh
git clone https://github.com/vokymir/kc_web.git
cd kc_web
npm ci
```

Start the development server:

```sh
npm run dev
```

Hugo serves the site locally and watches for changes. Development CSS is processed through PostCSS; PurgeCSS is only enabled for production builds, so Bootstrap utilities are not removed while editing.

To create a production build locally:

```sh
npm run build
```

This runs the `build` script in `package.json`:

1. Hugo builds and minifies the site into `public/` (`--cleanDestinationDir` removes stale local output and `--gc` collects unused Hugo resource cache entries).
2. Pagefind indexes the generated HTML into `public/pagefind/`.

The search index is created by the production build. It is not expected to work fully in the live-reload development server.

To inspect the generated output, serve `public/` with any local static-file server. Do not edit `public/` by hand; it is generated and can be deleted at any time.

## Project structure

| Path | Purpose |
|---|---|
| `config/_default/hugo.toml` | Site identity, language, output formats, build statistics and mounts |
| `config/_default/params.toml` | Site description, brand, footer, webmaster contact, analytics and consent settings |
| `config/_default/menus.toml` | Header and footer navigation |
| `content/_index.md` | Homepage section order |
| `content/sections/` | Homepage sections and their content/data |
| `content/services/` | Service cards and service-related content |
| `content/dotace/` | Grant/project entries shown on `/dotace/` |
| `content/` | Standalone pages, such as the course, gallery, cookies/privacy, search and 404 pages |
| `data/` | Shared structured data, including the redirect source |
| `i18n/` | Translatable interface strings used by templates |
| `layouts/` | Page templates, partials, shortcodes and server-config output templates |
| `assets/css/` | Main stylesheet, Bootstrap imports and design tokens |
| `assets/js/` | JavaScript processed by Hugo Pipes |
| `assets/images/` | Shared images that are not specific to one page |
| `static/` | Files copied to the output unchanged, including fonts and other public files |
| `archetypes/dotace/` | Starting front matter for new grant/project entries |
| `.github/workflows/deploy.yaml` | Build and deployment workflow |

## Editing content

### Homepage and sections

The homepage is assembled from the section IDs listed in `content/_index.md`:

```toml
sections = ["hero", "kdo-jsme", "sluzby", "kalendar", "kontakt", "navstivte-nas"]
```

The order in this array is the display order. Each ID corresponds to a directory under `content/sections/`, for example:

```text
content/sections/kdo-jsme/
├── index.md
└── vanocni_hra.jpg
```

The section's front matter supplies data such as `component`, `id`, `class`, `image` and `alt`. The Markdown body supplies the text. The `component` value selects the corresponding presentation in `layouts/`.

These are homepage content blocks, not independent articles intended to have their own public URLs. When adding a section, create its directory and `index.md`, provide the component and data expected by that component, then add its ID to `content/_index.md`.

### Services

Service entries live in `content/services/<id>/index.md`. Their folder names are used as stable identifiers/anchors, and `weight` controls their order. The service data is reused on the homepage and the gallery page; update the source entry rather than duplicating the same card in two places.

### Grant and project entries (`/dotace/`)

Each project is a page bundle:

```text
content/dotace/my-project/
├── index.md
├── project-photo.jpg
└── supporting-document.pdf
```

The `archetypes/dotace/index.md` archetype provides the starting front matter. A typical entry looks like:

```toml
+++
title = "Project title"
date = 2025-08-01
draft = true
image = "project-photo.jpg"
alt = "Description of the image"
+++

Project description in Markdown.
```

Set `draft = false` when the entry is ready to publish. The listing is ordered newest first. The optional `image` and `alt` fields are used by the listing template.

Create a new project with the dotace archetype, or copy an existing project directory and edit its `index.md`. Keep project-specific photographs and documents in that bundle.

### Other pages

Standalone pages live under `content/`. The current site includes pages for the course (`/kurz/`), gallery (`/fotogalerie/`), privacy and cookies (`/cookies/`), search and the 404 page. Use the existing page as a model when adding another one; keep its URL/slug intentional because URLs may already be linked from elsewhere.

## Images and files

There are three useful locations:

1. **Page bundle** — an image used only by one page goes next to that page's `index.md`.
2. **`assets/images/`** — a shared image, such as the brand logo, used by multiple pages or components.
3. **`static/`** — a file that should be copied as-is and does not need Hugo resource processing (for example, fonts or a verification file).

Use the `image` partial/shortcode for images that should be processed. The partial first looks in the current page bundle (when a page is passed); if it does not find the file there, it falls back to `assets/images/`. It generates WebP sizes for raster images and a responsive `srcset`; SVGs are emitted without raster resizing.

Example in Markdown:

```go-html-template
{{</* image
  image="project-photo.jpg"
  alt="A description of the image"
  width=800
  sizes="(min-width: 992px) 800px, 100vw"
  class="img-fluid rounded"
*/>}}
```

For this example, `project-photo.jpg` can be in the current page bundle. For a shared image in `assets/images/dotace/`, use `image="dotace/project-photo.jpg"`.

Accessibility conventions:

- Supply meaningful `alt` text for informative images.
- `alt = ""` marks an image as decorative.
- If `alt` is omitted, the partial falls back to the filename. This is a fallback, not a substitute for meaningful alt text.

Use `static/` only when you do not need image processing. Do not put files in `public/` manually.

## Navigation, buttons and embeds

### Menus

Edit `config/_default/menus.toml`. Each menu item has a `name`, `url` and `weight`; lower weights appear earlier. Use root-relative URLs for internal links, for example `/fotogalerie/` or `/#kontakt`.

### Link buttons

Content components can define link buttons using `type`, `url` and an optional `label`. If `label` is omitted, the template uses the corresponding `link_<type>` translation from `i18n/cs.toml`. An empty URL is treated as hidden by the relevant component.

### Third-party embeds

Embeds should go through `layouts/_partials/embed.html`. External content is not loaded until the visitor gives consent through the site's consent interface.

Google Drive shortcodes can be used in Markdown:

```go-html-template
{{</* gdrive folder="FOLDER_ID" view="grid" */>}}
{{</* gdrive file="FILE_ID" */>}}
{{</* gdrive doc="DOCUMENT_ID" kind="document" */>}}
{{</* gdrive doc="SHEET_ID" kind="spreadsheets" */>}}
{{</* gdrive doc="PRESENTATION_ID" kind="presentation" */>}}
```

The optional `view` for folders is `list` or `grid`. The embed partial handles the consent gate and the link to open the item at Google.

## Interface translations (`i18n/`)

The files in `i18n/` contain **interface strings used by templates**: accessibility labels, navigation labels, cookie-consent text, embed messages, search messages and default button labels. They are separate from the actual Czech page content.

The current interface language is Czech, in `i18n/cs.toml`. Add or edit a key there, then reference it in a template with Hugo's `i18n` function:

```toml
my_label = { other = "Text v češtině" }
```

```go-html-template
{{ i18n "my_label" }}
```

For a second interface language, create a matching file such as `i18n/en.toml` and provide the same keys with translated values. Missing keys in another language fall back to the default language, but important interface copy should still be translated deliberately.

Adding `i18n/en.toml` alone does **not** translate pages or enable a second language. Full multilingual content also requires language configuration in Hugo and English versions of the content. For example, the language configuration in `config/_default/hugo.toml` would be extended along these lines:

```toml
defaultContentLanguage = "cs"
defaultContentLanguageInSubdir = false

[languages.cs]
  label = "Čeština"
  locale = "cs"
  title = "Komenského centrum v Přešticích"
  weight = 1

[languages.en]
  label = "English"
  locale = "en"
  title = "Komensky Centre in Prestice"
  weight = 2
```

Then add translated content files beside the Czech versions. For example, `content/kurz.md` and `content/kurz.en.md` are translations of the same logical page. In a page bundle, use language-specific content files such as `index.md` and `index.en.md`; keep page resources with the bundle. By default, Czech remains at the root and the non-default language gets a language prefix such as `/en/`. Decide URL and navigation behavior before translating many pages. Hugo's documentation: <https://gohugo.io/configuration/languages/> and <https://gohugo.io/content-management/multilingual/>.

## Styling and front-end build

- Edit design tokens (colours, spacing, typography) near the top of `assets/css/main.css`.
- Bootstrap is installed through npm and imported into the main stylesheet. Do not copy a second Bootstrap build into `static/`.
- `postcss.config.js` runs `postcss-import`; in production it also runs PurgeCSS.
- Hugo's `build.buildStats` generates `hugo_stats.json`. The module mount exposes it to the asset pipeline, and the cache-busters invalidate the processed CSS when the statistics or PostCSS configuration changes.
- The CSS pipeline in the base template must be deferred with `templates.Defer` so PostCSS/PurgeCSS sees the completed Hugo statistics after all pages have rendered. Do not remove that defer wrapper without checking the CSS output.
- JavaScript lives under `assets/js/` and is processed by Hugo Pipes from the base template.

If a Bootstrap class appears to have no styling in a production build, check the Hugo statistics, the PurgeCSS safelist in `postcss.config.js`, and whether the CSS processing is still deferred.

## Search

Pagefind creates the search index after Hugo has generated the HTML. The result is stored in `public/pagefind/` and is deployed with the rest of the site.

The production build script in `package.json` includes both Hugo and Pagefind. For a deployment to contain a working search index, GitHub Actions must run:

```sh
npm ci
npm run build
```

Running Hugo alone produces the pages but does not run Pagefind. If the workflow currently calls `hugo` directly, change its build step to `npm run build` (while keeping the `HUGO_BASEURL` and `HUGO_PARAMS_NOINDEX` environment variables described below).

## Deployment

### What happens on a push

`.github/workflows/deploy.yaml` runs when code is pushed to `master`; it can also be started manually with **Actions → Build and deploy to Rozhled → Run workflow**.

The workflow checks out the repository, installs Node dependencies, installs the configured Hugo Extended version, builds the site and publishes the contents of `public/` to the configured hosting directory.

The deployment target is controlled by GitHub repository configuration:

**Actions → Settings → Secrets and variables → Actions**

Repository secrets:

| Secret | Purpose |
|---|---|
| `FTP_SERVER` | Hosting FTP server name |
| `FTP_USERNAME` | Deployment account username |
| `FTP_PASSWORD` | Deployment account password |

Repository variables:

| Variable | Purpose |
|---|---|
| `SITE_BASE_URL` | Canonical base URL used for this build, including trailing slash |
| `FTP_SERVER_DIR` | Remote document-root directory receiving the contents of `public/` |
| `HUGO_PARAMS_NOINDEX` | `true` for staging; `false` for production |

The checked-in workflow must use the npm build script (not a direct `hugo` command) so the deployed site also contains the Pagefind index. The build step in `.github/workflows/deploy.yaml` should pass both build-specific values to Hugo and use the npm build script:

```yaml
- name: Build website
  env:
    HUGO_BASEURL: ${{ vars.SITE_BASE_URL }}
    HUGO_PARAMS_NOINDEX: ${{ vars.HUGO_PARAMS_NOINDEX }}
  run: npm run build
```

Keep the names in GitHub consistent with the workflow. Do not put credentials in the repository or in `README.md`.

**Important:** the deployment action synchronizes the generated site with the remote directory and can delete remote files that are no longer present in `public/`. The target directory must be dedicated to this Hugo site. Do not point it at a directory containing unrelated files or a WordPress installation you still need. Put files that should be deployed in `static/` or generate them during the build.

### Staging: `zkusebni.kcentrum.eu`

The staging site is for checking a production build on the real hosting before changing the main domain.

Set the GitHub variables to:

```text
SITE_BASE_URL = https://zkusebni.kcentrum.eu/
FTP_SERVER_DIR = <document root of zkusebni.kcentrum.eu>
HUGO_PARAMS_NOINDEX = true
```

The `zkusebni.kcentrum.eu` subdomain must already exist in the Rozhled hosting administration, point to the correct document root and have working HTTPS. The deployment account must be able to write to that directory. Use a separate directory from the current production/WordPress site.

### Prevent staging from appearing in search results

`config/_default/params.toml` sets `noindex = false` by default. This parameter only has an effect if the base template emits the robots meta tag. Ensure `layouts/baseof.html` includes this conditional in the HTML `<head>` (it is a required part of the staging setup):

```go-html-template
{{ if site.Params.noindex }}
<meta name="robots" content="noindex, nofollow">
{{ end }}
```

The workflow overrides the parameter through `HUGO_PARAMS_NOINDEX`. For staging, set it to `true`. Verify the generated HTML contains the robots meta tag before deploying.

`noindex` is not access control: anyone with the URL can still visit the staging site. Search engines must be able to crawl the page to see the `noindex` instruction, so do not block the entire staging site in `robots.txt` as a substitute. Keep staging marked `noindex` for its entire lifetime.

### Switch from staging to `kcentrum.eu`

Do this only when the staging site has been reviewed and the production hosting directory is ready.

1. Back up the current production site and any files that must be kept. Do not overwrite the existing WordPress document root until the migration is intentional.
2. In Rozhled, make sure `kcentrum.eu` is configured as a website/domain and has its own correct document root.
3. Point the domain's web DNS records to the hosting and confirm that `https://kcentrum.eu/` works with a valid certificate. Preserve mail-related DNS records (MX, SPF, DKIM, DMARC and any verification TXT records).
4. Create or configure a deployment account that can write to the production document root. Confirm the directory in FileZilla before changing the GitHub variable.
5. Change the GitHub repository variables:

   ```text
   SITE_BASE_URL = https://kcentrum.eu/
   FTP_SERVER_DIR = <production document root>
   HUGO_PARAMS_NOINDEX = false
   ```

6. Run the workflow manually once, then verify the homepage, internal links, images, search, canonical URLs, sitemap, robots instructions and redirects on the production domain.
7. Keep the staging site on `noindex` while it remains available. It can be removed or kept as a private-to-the-team preview, but `noindex` does not make it private.

No change to the `baseURL` in `config/_default/hugo.toml` should be needed: the workflow's `HUGO_BASEURL` value selects the domain for each deployment.

## Redirects

`data/redirects.toml` is the central, server-independent list of legacy URLs and their destinations. Hugo uses it to generate three server-specific files:

- `public/redirects.conf` — Nginx template: `layouts/home.nginx.conf`
- `public/redirects.caddyfile` — Caddy template: `layouts/home.caddy.caddyfile`
- `public/.htaccess` — Apache template: `layouts/home.htaccess.htaccess`

The list has two groups:

- `paths`: old paths on the current domain, such as `/kdo-jsme` or `/kategorie/ks`.
- `page_ids`: old WordPress URLs using `?page_id=N`.

Use root-relative destinations for pages on this site (for example `/#kontakt` or `/dotace/`). Use a full URL only for an external destination such as YouTube. The templates are responsible for converting old WordPress `page_id` URLs to the correct current site domain when required.

Generating a redirect file does not configure the web server by itself. `.htaccess` is read by Apache when overrides are enabled; Nginx and Caddy rules must be included in the relevant server/site configuration by whoever manages that server.

### Redirect TODO before the production switch

- [ ] Get the actual datovka.
- [ ] (opt) find out if messenger link really works
- [ ] Review all entries in `data/redirects.toml`; replace any staging or hard-coded production hostnames with root-relative internal destinations.
- [ ] Make the Nginx, Caddy and Apache templates handle `page_ids` consistently, using the build's `baseURL` where a redirect must leave the legacy host.
- [ ] Remove or correct any catch-all redirect that sends arbitrary unknown paths to the homepage. Unknown URLs should normally return a 404; only unknown legacy `page_id` requests should use a deliberate fallback.
- [ ] Test every important old WordPress URL and old path on staging, including query strings and fragment destinations.

## Site settings and maintenance

- Site title, default language and output formats: `config/_default/hugo.toml`.
- Description, brand, webmaster contact, GoatCounter and consent duration: `config/_default/params.toml`.
- Header/footer menus: `config/_default/menus.toml`.
- Interface strings: `i18n/cs.toml`.
- Design tokens: top of `assets/css/main.css`.
- Redirect source: `data/redirects.toml`.

Update the webmaster contact wherever it is shown in site content or policy text as well as in `config/_default/params.toml`. Check the course and privacy/cookie pages when changing contact details.

## Before publishing

- [ ] `npm ci` completes successfully.
- [ ] `npm run dev` works locally.
- [ ] `npm run build` completes and creates `public/pagefind/`.
- [ ] The production CSS still contains the Bootstrap components/utilities used by the templates.
- [ ] Page-bundle and shared images both resolve.
- [ ] Third-party embeds remain behind the consent interface.
- [ ] Staging uses the correct `SITE_BASE_URL`, `FTP_SERVER_DIR` and `HUGO_PARAMS_NOINDEX=true`.
- [ ] The deployment target contains only files managed by this site.
- [ ] Redirects have been reviewed before the production domain is switched.

## Useful references

- [Hugo documentation](https://gohugo.io/documentation/)
- [Hugo page bundles and page resources](https://gohugo.io/content-management/page-bundles/)
- [Hugo multilingual sites](https://gohugo.io/content-management/multilingual/)
- [Pagefind documentation](https://pagefind.app/docs/)
- [Bootstrap documentation](https://getbootstrap.com/docs/5.3/)
