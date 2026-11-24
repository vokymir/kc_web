# kcentrum.eu (Hugo ≥ 0.163 extended + Bootstrap 5.3)
Setup: `npm install` (Node needed for PostCSS/esbuild deps), then `hugo server` / `npm run build`.
Production build purges unused Bootstrap CSS (PurgeCSS fed by Hugo's `hugo_stats.json`); JS bundles only Bootstrap's Collapse (menu, accordion, cookie settings).
If a class is added by JS at runtime, add it to `safelist` in `postcss.config.js`.

| Edit | Where |
|---|---|
| Section texts | `data/sections/<id>.yaml` |
| Section order + wrapper classes (backgrounds) | `data/home.yaml` |
| Menu, footer, org facts, link labels | `data/site.yaml` |
| Analytics ID, cookie texts, categories | `data/consent.yaml` |
| Services (cards) | `content/sluzby/*.md` |
| Dotace | `hugo new dotace/x.md` (draft by default; newest first) |
| Redirects (nginx) | `data/redirects.yaml` → `public/redirects.conf` |
| Layout | `layouts/_partials/sections/*.html` (Bootstrap classes) |
| Brand colours, font | top of `assets/css/main.css` |
| Images / fonts | `assets/images/` · `static/fonts/Ubuntu-{Regular,Bold}.woff2` |

Consent: only cookie `kc_consent` before opt-in. Google Analytics and all third-party iframes load after opt-in
(banner: Reject all / Accept all / Settings, equal prominence; withdrawal via footer link removes `_ga*` and iframes).
New third-party embed = use partial `embed.html` (never a raw iframe).

nginx: serve the generated 404 page with `error_page 404 /404.html;` and `include` `public/redirects.conf` parts (see comments in it).
Images: put originals (≤ ~3000 px wide is plenty) into `assets/images/`; Hugo converts to webp + srcset at build.
