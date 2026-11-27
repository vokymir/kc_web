# kcentrum.eu (Hugo ≥ 0.163 extended, Bootstrap 5.3, Pagefind)
`npm install`, then `hugo server`. Production: `npm run build` (Hugo + PurgeCSS + search index into `public/pagefind/`; search works only on that build).

Everything is a markdown page; text goes to the body, structured data to the front matter.
| What | Where |
|---|---|
| Home page sections and their order | `content/_index.md` (`sections:`) → files in `content/sections/` |
| Section layout | `component:` in its front matter → `layouts/_partials/components/<component>.html` |
| Service cards (also on /fotogalerie/) | `content/services/*.md` (file name = anchor, `weight` = order) |
| Dotace | `hugo new dotace/x.md` (draft by default, newest first) |
| Pages | `kurz.md`, `fotogalerie.md` (layout `cards-page`), `privacy.md` (/cookies/), `search.md`, `404.md` |
| Menus (plain lists) | `data/menu.yaml` |
| Global: brand, webmaster, statistics URL, UI strings | `data/site.yaml` · banner texts `data/consent.yaml` · redirects `data/redirects.yaml` |
| Colours, font | top of `assets/css/main.css` |

Google Drive in any markdown page (loads only after consent):
`{{< gdrive folder="ID" view="grid" >}}` · `{{< gdrive file="ID" >}}` · `{{< gdrive doc="ID" kind="spreadsheets" >}}`.
Empty `url` in a link or embed = hidden. Images: missing `alt` = file name; `alt: ""` = decorative.
Find/replace `webmaster@kcentrum.eu` (data/site.yaml, kurz.md, privacy.md). nginx: `error_page 404 /404.html;` + `include` parts of `public/redirects.conf`.

Dotace posters: `poster:` (+ `poster_alt:`) in the entry front matter; click opens an accessible overlay (native `<dialog>`: Esc, click outside, X). Photo galleries: put `{{< gdrive folder="ID" view="grid" >}}` in the entry body.
Starting another site from this one: see **CUSTOMIZE.md**.
