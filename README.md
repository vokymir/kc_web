# kcentrum.eu (Hugo ≥ 0.163 extended, Bootstrap 5.3, Pagefind)
.
`npm install`, then `hugo server`. Production: `npm run build` (Hugo + PurgeCSS + search index in `public/pagefind/`; search works only on that build).

## Where things live
| What | Where |
|---|---|
| Site title, outputs, build pipeline | `config/_default/hugo.toml` |
| Description, brand, webmaster, statistics, consent days | `config/_default/params.toml` |
| Menus (name, url, weight) | `config/_default/menus.toml` |
| All template texts (Czech) | `i18n/cs.toml` (another language = `i18n/en.toml` + `defaultContentLanguage`) |
| Home page and the order of its sections | `content/_index.md` (`sections = [...]`) |
| Sections (never rendered as pages) | `content/sections/<id>/index.md`: text = body, data = front matter, layout = `component` |
| Service cards (also on /fotogalerie/) | `content/services/<id>/index.md` (`weight` = order, folder name = anchor) |
| Dotace (shown on /dotace/ only) | `hugo new dotace/<slug>` (draft by default, newest first; `image`, `alt` optional) |
| Pages | `kurz.md`, `fotogalerie.md`, `privacy.md` (/cookies/), `search.md`, `404.md` |
| Redirects (server-neutral) | `data/redirects.toml` → `public/redirects.conf` (nginx), `public/redirects.caddyfile` (Caddy) |
| Colours, spacing, font | token block at the top of `assets/css/main.css` |

## Conventions
- Images: front matter `image` (+ `alt`), file lies next to the page's `index.md` (page bundle). Global images (logo) in `assets/images/`. Missing `alt` = file name, `alt = ""` = decorative.
- Links and menu items: `url` + label. Link buttons: `{ type, url, label? }`, label defaults to `i18n link_<type>`. Empty `url` = hidden.
- Embeds (`url`, `title`, `provider`, ...) always go through `partials/embed.html`: third-party content loads only after consent. Google Drive in any page: `{{< gdrive folder="ID" view="grid" >}}`, `{{< gdrive file="ID" >}}`, `{{< gdrive doc="ID" kind="spreadsheets" >}}`.
- Replace `webmaster@kcentrum.eu` in `params.toml`, `kurz.md`, `privacy.md`.
