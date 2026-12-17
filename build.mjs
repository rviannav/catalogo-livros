import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { books } from './books.mjs';

const site = new URL(process.env.CATALOG_URL || 'https://rviannav.github.io/catalogo-livros/');
if (!['http:', 'https:'].includes(site.protocol) || site.search || site.hash) throw new Error('CATALOG_URL deve ser a URL pública do catálogo.');
if (!site.pathname.endsWith('/')) site.pathname += '/';
const source = (file) => new URL(file, import.meta.url);
const out = (file) => source(`dist/${file}`);
const absolute = (path = '') => new URL(path, site).href;
const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const authorOf = (book) => book.author || 'Ricardo Vianna';
const bookPath = (book) => `livros/${book.slug}/`;
const coverPath = (book) => book.coverUrl || `assets/capas/${book.slug}.jpg`;
const schema = (data) => JSON.stringify(data).replaceAll('<', '\\u003c');

const ui = {
  'pt-BR': { langName: 'Português', skip: 'Pular para o conteúdo', main: 'Principal', catalog: 'Catálogo', authors: 'Serviços para autores', footer: 'Catálogo de livros', cover: 'Capa de', back: 'Voltar ao catálogo', about: 'Sobre o livro', buy: 'Onde comprar', related: 'Leia também', editions: 'Outras edições', unchecked: 'O link de compra desta edição está em verificação.' },
  es: { langName: 'Español', skip: 'Saltar al contenido', main: 'Principal', catalog: 'Catálogo', authors: 'Servicios para autores', footer: 'Catálogo de libros', cover: 'Portada de', back: 'Volver al catálogo', about: 'Sobre el libro', buy: 'Dónde comprar', related: 'También te puede interesar', editions: 'Otras ediciones', unchecked: 'El enlace de compra de esta edición está pendiente de verificación.' },
  en: { langName: 'English', skip: 'Skip to content', main: 'Main', catalog: 'Catalog', authors: 'Author services', footer: 'Book catalog', cover: 'Cover of', back: 'Back to the catalog', about: 'About the book', buy: 'Where to buy', related: 'Related reading', editions: 'Other editions', unchecked: 'The purchase link for this edition is pending verification.' },
  "zh-Hans": {"langName": "简体中文", "skip": "跳至内容", "main": "主导航", "catalog": "目录", "authors": "作者服务", "footer": "图书目录", "cover": "封面：", "back": "返回目录", "about": "关于本书", "buy": "购买渠道", "related": "相关阅读", "editions": "其他版本", "unchecked": "购买链接尚未核实。"},
  "zh-Hant": {"langName": "繁體中文", "skip": "跳至內容", "main": "主導覽", "catalog": "目錄", "authors": "作者服務", "footer": "圖書目錄", "cover": "封面：", "back": "返回目錄", "about": "關於本書", "buy": "購買管道", "related": "延伸閱讀", "editions": "其他版本", "unchecked": "購買連結尚未核實。"},
};
const languageOf = (book) => book.lang || 'pt-BR';
const translationsOf = (book) => book.translationGroup ? books.filter((other) => other.translationGroup === book.translationGroup) : [];

function layout({ title, description, path = '', prefix = '', image, data, body, lang = 'pt-BR', alternates = [] }) {
  const words = ui[lang];
  const defaultEdition = alternates.find((item) => languageOf(item) === 'pt-BR');
  return `<!doctype html>
<html lang="${escape(lang)}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escape(title)}</title>
  <meta name="description" content="${escape(description)}">
  <link rel="canonical" href="${escape(absolute(path))}">
  ${alternates.map((item) => `<link rel="alternate" hreflang="${escape(languageOf(item))}" href="${escape(absolute(bookPath(item)))}">`).join('\n  ')}
  ${defaultEdition ? `<link rel="alternate" hreflang="x-default" href="${escape(absolute(bookPath(defaultEdition)))}">` : ''}
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escape(title)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${escape(absolute(path))}">
  ${image ? `<meta property="og:image" content="${escape(absolute(image))}">` : ''}
  <link rel="stylesheet" href="${prefix}assets/style.css">
  <script type="application/ld+json">${schema(data)}</script>
</head>
<body>
  <a class="skip" href="#conteudo">${words.skip}</a>
  <header class="top"><div class="wrap top-row"><a class="brand" href="${prefix || './'}"><span class="mark" aria-hidden="true">RV</span> Ricardo Vianna</a><nav aria-label="${words.main}" style="display:flex;flex-wrap:wrap;column-gap:1rem;justify-content:flex-end"><a href="${prefix}#catalogo">${words.catalog}</a><a href="${prefix}para-autores/">${words.authors}</a></nav></div></header>
  <main id="conteudo">${body}</main>
  <footer class="footer"><div class="wrap">Ricardo Vianna <span>·</span> ${words.footer}</div></footer>
</body>
</html>`;
}

function cover(book, prefix = '', eager = false) {
  return `<img src="${escape(book.coverUrl || prefix + coverPath(book))}" alt="${escape(`${ui[languageOf(book)].cover} ${book.title}`)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}

if (new Set(books.map((book) => book.slug)).size !== books.length) throw new Error('O catálogo contém slugs duplicados.');

const categories = [...new Set(books.map((book) => book.category))];
const highlighted = books[0];
const list = books.map((book) => `<li class="card" data-category="${escape(book.category)}" data-query="${escape([book.title, book.summary, authorOf(book), book.category].join(' '))}">
    <a class="cover" href="${bookPath(book)}" tabindex="-1" aria-hidden="true">${cover(book)}</a>
    <div class="card-text"><p class="label">${escape(book.category)}</p><h3><a href="${bookPath(book)}">${escape(book.title)}</a></h3><p class="author">${escape(authorOf(book))}</p></div>
  </li>`).join('\n');

const home = layout({
  title: 'Catálogo de livros · Ricardo Vianna',
  description: 'Explore o catálogo de Ricardo Vianna, conheça as obras e encontre as edições em lojas de livros digitais.',
  data: { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Catálogo de livros de Ricardo Vianna', url: absolute(), mainEntity: { '@type': 'ItemList', itemListElement: books.map((book, n) => ({ '@type': 'ListItem', position: n + 1, url: absolute(bookPath(book)), name: book.title })) } },
  body: `<section class="hero"><div class="wrap hero-grid"><div class="intro"><p class="label">Ricardo Vianna</p><h1>Catálogo<br>de livros</h1><p>Obras sobre inteligência artificial, liderança, família e história. Explore as fichas e encontre a edição que você quer ler.</p><a class="button" href="#catalogo">Explorar catálogo <span aria-hidden="true">↓</span></a> <a class="button" href="para-autores/">Serviços para autores <span aria-hidden="true">↗</span></a></div><figure class="feature"><a href="${bookPath(highlighted)}">${cover(highlighted, '', true)}</a><figcaption><a href="${bookPath(highlighted)}">${escape(highlighted.title)} <span aria-hidden="true">↗</span></a></figcaption></figure></div></section>
  <section class="wrap catalog" id="catalogo"><div class="section-heading"><h2>Explore os livros</h2></div><div class="tools" hidden><label>Buscar no catálogo<input type="search" id="busca" placeholder="Título, autor ou tema"></label><label>Tema<select id="tema"><option value="">Todos os temas</option>${categories.map((category) => `<option>${escape(category)}</option>`).join('')}</select></label></div><p id="resultado" role="status"></p><ul class="books" id="livros">${list}</ul></section>
  <script src="assets/search.js" defer></script>`,
});

await mkdir(out(''), { recursive: true });
await cp(source('assets'), out('assets'), { recursive: true });
await cp(source('googled3c2918dbeb5c0ed.html'), out('googled3c2918dbeb5c0ed.html'));
await mkdir(out('para-autores/'), { recursive: true });
const authorPage = await readFile(source('servico-para-autores.html'), 'utf8');
if (!/^<!doctype html>/i.test(authorPage.trimStart())) throw new Error('A página de autores precisa ser HTML válido, sem blocos de código Markdown.');
await writeFile(out('para-autores/index.html'), authorPage.replaceAll('https://rviannav.github.io/catalogo-livros/', absolute()));
await writeFile(out('servico-para-autores.html'), `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Serviços para autores</title><link rel="canonical" href="${escape(absolute('para-autores/'))}"><meta http-equiv="refresh" content="0;url=para-autores/"></head><body><p><a href="para-autores/">Acessar serviços para autores</a></p></body></html>`);
await writeFile(out('index.html'), home);
await writeFile(out('.nojekyll'), '');
for (const book of books) {
  const path = bookPath(book);
  const prefix = '../../';
  const title = escape(book.title);
  const lang = languageOf(book);
  const words = ui[lang];
  const alternates = translationsOf(book);
  const editions = alternates.filter((other) => other.slug !== book.slug);
  const links = book.links.length ? `<ul class="buy-links">${book.links.map(([label, url]) => `<li><a class="button" href="${escape(url)}">${escape(label)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>` : `<p>${words.unchecked}</p>`;
  const related = books.filter((other) => other.slug !== book.slug && other.category === book.category && languageOf(other) === lang && !editions.includes(other)).slice(0, 3);
  const buySection = `<section><h2>${words.buy}</h2>${links}</section>`;
  const aboutSection = `<h2>${words.about}</h2><p class="summary">${escape(book.summary)}</p>${book.benefits ? `<p class="summary">${escape(book.benefits)}</p>` : ''}`;
  const page = layout({ title: book.seoTitle || `${book.title} · ${authorOf(book)}`, description: book.benefits || book.summary, path, prefix, lang, alternates, image: coverPath(book),
    data: { '@context': 'https://schema.org', '@type': 'Book', name: book.title, ...(book.editionCredit ? { contributor: { '@type': 'Person', name: book.editionCredit } } : {}), ...(book.audioOnly ? { bookFormat: 'https://schema.org/AudiobookFormat' } : {}), author: { '@type': 'Person', name: authorOf(book) }, description: book.summary, ...(book.audioLanguageUnconfirmed ? {} : { inLanguage: lang }), image: absolute(coverPath(book)), url: absolute(path) },
    body: `<div class="wrap detail"><a class="back" href="../../#catalogo">← ${words.back}</a><div class="detail-grid"><div class="detail-cover">${cover(book, prefix, true)}</div><article><p class="label">${escape(book.category)}</p><h1>${title}</h1><p class="byline">${escape(authorOf(book))}${book.editionCredit ? ` <span>·</span> ${escape(book.editionCredit)}` : ""} <span>·</span> ${book.audioLanguageUnconfirmed ? 'Audio language not verified' : words.langName}</p>${book.formatLabel ? `<p class="byline">${escape(book.formatLabel)}</p>` : ''}${book.purchaseFirst ? buySection + aboutSection : aboutSection + buySection}${editions.length ? `<nav aria-label="${words.editions}"><h2>${words.editions}</h2><ul>${editions.map((other) => `<li><a hreflang="${escape(languageOf(other))}" lang="${escape(languageOf(other))}" href="${prefix}${bookPath(other)}">${escape(ui[languageOf(other)].langName)} · ${escape(other.title)}</a></li>`).join('')}</ul></nav>` : ''}</article></div>${related.length ? `<aside class="related"><h2>${words.related}</h2><ul>${related.map((other) => `<li><a href="${prefix}${bookPath(other)}">${escape(other.title)}</a></li>`).join('')}</ul></aside>` : ''}</div>`,
  });
  if (!book.coverUrl) await readFile(source(coverPath(book)));
  await mkdir(out(path), { recursive: true });
  await writeFile(out(`${path}index.html`), page);
}
await writeFile(out('robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${absolute('sitemap.xml')}\n`);
await writeFile(out('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'para-autores/', ...books.map(bookPath)].map((path) => `  <url><loc>${escape(absolute(path))}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${books.length} livros gerados em ${fileURLToPath(out(''))}`);
