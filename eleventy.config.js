// Configurazione Eleventy (generatore di siti statici)
module.exports = function (eleventyConfig) {
  // File copiati così come sono nella cartella di output
  eleventyConfig.addPassthroughCopy({ "src/assets/css/style.css": "assets/css/style.css" });
  eleventyConfig.addPassthroughCopy("src/assets/js");
  eleventyConfig.addPassthroughCopy("src/assets/img");

  // Ricarica il browser quando Tailwind rigenera il CSS
  eleventyConfig.addWatchTarget("src/assets/css/style.css");

  // Filtri usati nei template
  eleventyConfig.addFilter("categories", (list, order = []) => {
    const found = [...new Set(list.map((p) => p.category))];
    const rank = (c) => (order.indexOf(c) === -1 ? order.length : order.indexOf(c));
    return found.sort((a, b) => rank(a) - rank(b));
  });
  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("linkRows", (list) =>
    list.map((s) => ({ label: s.label, value: s.url.replace(/^https?:\/\//, ""), href: s.url, external: true }))
  );

  return {
    dir: { input: "src", output: "dist", includes: "_includes", data: "_data" },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk"
  };
};
