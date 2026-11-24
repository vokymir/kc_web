# kcentrum.eu (Hugo ≥ 0.163, extended)
`hugo server` · `hugo build --minify` · check deprecations: `hugo build --logLevel info | grep deprecate`

| Edit | Where |
|---|---|
| Section texts / order | `data/sections/<id>.yaml`, `data/home.yaml` |
| Menu, footer, org facts, link labels | `data/site.yaml` |
| Analytics ID + cookie banner texts | `data/consent.yaml` (empty `ga_id` = no banner, no analytics) |
| Services (cards) | `content/sluzby/*.md` |
| Dotace | `hugo new dotace/x.md` → newest first; `draft: true` hides |
| Redirects | `data/redirects.yaml` → `public/redirects.conf` (nginx) |
| Layout | `layouts/_partials/sections/*.html`; styles `assets/css/main.css` |
| Images | `assets/images/` (`# orig:` comments show where the old site has them) |
| Fonts | `static/fonts/Ubuntu-{Regular,Bold}.woff2` |

New section: partial + data yaml with the same name, add to `data/home.yaml`, add a nav item.
Cookie consent: cookie `kc_consent` (granted/denied, 1 year); GA loads only after "granted"; changing to "denied" removes `_ga*` cookies.
