// Dev: Bootstrap + main.css inlined. Production: unused CSS removed, based on Hugo's hugo_stats.json.
const path = require("node:path");
const purgecss = require("@fullhuman/postcss-purgecss");

const production = process.env.HUGO_ENVIRONMENT === "production";
// PurgeCSS globs want forward slashes, also on Windows
const statsFile = path.resolve(__dirname, "hugo_stats.json").split(path.sep).join("/");

// Never throws: an empty or broken stats file simply yields no selectors
const fromHugoStats = (content) => {
  try {
    const { tags = [], classes = [], ids = [] } = JSON.parse(content || "{}")?.htmlElements ?? {};
    return [...tags, ...classes, ...ids];
  } catch {
    return [];
  }
};

module.exports = {
  plugins: [
    require("postcss-import"),
    ...(production
      ? [
          purgecss({
            content: [statsFile],
            defaultExtractor: fromHugoStats,
            // classes and tags that only appear at runtime (JS-created)
            safelist: { standard: ["show", "collapsing", "collapsed", "collapse", "d-none", "iframe", /^ratio/, /^embed-/] },
          }),
        ]
      : []),
  ],
};
