# Livros de Ricardo Vianna

Vitrine estática de livros. Cada obra tem uma página HTML própria, capa, sinopse e links diretos para as edições identificadas. A busca local funciona no navegador sem serviços externos.

Com Node.js instalado, execute `node build.mjs` e sirva a pasta `dist/` com um servidor estático. Por exemplo, `ruby -run -e httpd dist -p 4173`. Abra `http://localhost:4173/`.

Para atualizar o catálogo, edite `books.mjs` e guarde as capas de vitrine em `assets/capas/`. Use links específicos para cada edição disponível. Verifique os destinos antes de publicar e não inclua manuscritos ou dados de acesso.

Por padrão, URLs canônicas e sitemap usam `https://rviannav.github.io/catalogo-livros/`. Para outro endereço público, rode `CATALOG_URL=https://exemplo.com/ node build.mjs`. O fluxo do GitHub Pages publica `dist/` a partir de `main` quando a fonte de publicação do repositório estiver configurada como GitHub Actions.
