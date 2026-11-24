# kcentrum.eu (Hugo)
`hugo server` / `hugo --minify`. Needs Hugo extended >= 0.128 (webp resize).

Where to edit what:
- Texts per section: `data/sections/<id>.yaml`
- Order of sections: `data/home.yaml`
- Menu, footer, org facts (address, ICO...), link labels: `data/site.yaml`
- Services: `content/sluzby/*.md` (front matter + short markdown body; weight = order)
- Dotace: `hugo new dotace/<name>.md` (starts as draft; newest first on /dotace/)
- Old URL redirects: `data/redirects.yaml` (outputs `_redirects` + `redirects.conf` for nginx)
- Layout: `layouts/partials/sections/*.html`; styles: `assets/css/main.css` (tokens at top)
- Images: `assets/images/` (auto-resized to webp); fonts: `static/fonts/Ubuntu-{Regular,Bold}.woff2`

New section: create partial + data yaml with the same name, add the name to `data/home.yaml`, add a nav item.

evangnet host-level redirect (nginx): `return 301 https://kcentrum.eu$request_uri;`
