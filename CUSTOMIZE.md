# Using this as a template for another site

Rule of the project: **code** (`layouts/`, `assets/js`, `assets/css`, `postcss.config.js`, `package.json`) is generic;
everything site-specific lives in **content** (`content/`), **data** (`data/`), `hugo.yaml` and `assets/images/`.
You normally never touch the code to start a new site. Run `grep -rn TODO .` to find every placeholder.

## 1. Start (10 minutes)
1. Copy the folder, `npm install`, `hugo server`.
2. `hugo.yaml`: `baseURL`, `title`, `params.description`, `locale`.
3. `data/site.yaml`: `brand`, `logo`, `webmaster`, `copyright`, `goatcounter` (empty = no statistics script).
4. `assets/css/main.css` top: `--kc-primary` / `--kc-secondary` (+ their rgb triplets), font files in `static/fonts/` (or change the `@font-face`).
5. Replace the placeholder files in `assets/images/` (same names, or change the names in the markdown).

## 2. Content
- Home page: `content/_index.md` lists the sections in order; each one is a file in `content/sections/` (text = body, data = front matter, layout = `component:`).
- Cards (activities, services, products...): `content/services/*.md`, shown on the home page and on the `cards-page` page.
- Dated entries with an optional poster: `content/dotace/` (rename the folder and `layouts/dotace/` if you prefer another name; drop both and the menu item if unused).
- Plain pages: any markdown file with `url:`. With `embed:` / `links:` in front matter they show a gated embed and buttons (see `content/example-page.md`).
- Menus: `data/menu.yaml`. Redirects from an old site: `data/redirects.yaml`.
- Google Drive in any page: `{{< gdrive folder="ID" view="grid" >}}`, `{{< gdrive file="ID" >}}`, `{{< gdrive doc="ID" kind="spreadsheets" >}}`.

## 3. Legal text (do not skip)
- `content/privacy.md` is a draft for a small non-profit. Replace the bracketed parts, remove what you do not use, have it checked.
- `data/consent.yaml`: banner texts. Third-party embeds load only after consent; statistics (GoatCounter) use no cookies.
- Adding any other third-party script or iframe: use `partials/embed.html` (never a raw iframe), and list the provider in the privacy page.

## 4. Typical changes
- New section type: copy a file in `layouts/_partials/components/`, give it a name, use it as `component:` in a new `content/sections/*.md`, add the file name to `content/_index.md`.
- Remove search: delete `content/search.md`, `layouts/search/`, the search partials, `pagefind` from `package.json`, the menu item, and the search box in `layouts/not-found/`.
- Another language: change `locale`, translate `data/*.yaml` UI strings and the content. Pagefind follows `<html lang>`.
- Deploy: `npm run build`, upload `public/`. nginx: `error_page 404 /404.html;` and include parts of `public/redirects.conf`.
