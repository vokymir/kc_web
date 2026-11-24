// Dev: bootstrap + main.css inlined. Production: unused CSS removed using Hugo's build stats.
const purgecss = require("@fullhuman/postcss-purgecss");
const prod = process.env.HUGO_ENVIRONMENT === "production";
module.exports = {
  plugins: [
    require("postcss-import"),
    ...(prod ? [purgecss({
      content: ["./hugo_stats.json"],
      defaultExtractor: (c) => {
        const s = JSON.parse(c).htmlElements;
        return [...s.tags, ...s.classes, ...s.ids];
      },
      // classes added by JS at runtime (not present in rendered HTML)
      safelist: { standard: ["show", "collapsing", "collapsed", "collapse", "d-none", /^(ratio|embed-)/, "iframe"] },
    })] : []),
  ],
};
