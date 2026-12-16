const { defineConfig } = require("@vue/cli-service");

const repoName = "nome-do-repositorio"; // Altere se for publicar no GitHub Pages em subrota

module.exports = defineConfig({
  transpileDependencies: true,
  publicPath:
    process.env.NODE_ENV === "production" ? `/${repoName}/` : "/",
});