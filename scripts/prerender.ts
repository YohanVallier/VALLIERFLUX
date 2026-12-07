import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { caseStudies } from '../src/content/case-studies';
import { siteCopy } from '../src/content/site';
import type { Locale } from '../src/types/content';

function resolveValidSiteUrl(raw: string | undefined): string | null {
  const trimmed = raw?.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol !== 'https:' ||
      parsed.username ||
      parsed.password ||
      parsed.search ||
      parsed.hash
    ) {
      return null;
    }
    return parsed.href.replace(/\/+$/, '');
  } catch {
    return null;
  }
}

function resolveBasePath(raw: string | undefined): string {
  const trimmed = raw?.trim();
  if (!trimmed || trimmed === '/') return '/';
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setMetaTag(
  html: string,
  attribute: 'name' | 'property',
  key: string,
  value: string,
): string {
  const pattern = new RegExp(`<meta\\s+${attribute}="${key}"\\s+content="[^"]*"`);
  if (!pattern.test(html)) {
    throw new Error(`Meta tag ausente no template: ${attribute}="${key}"`);
  }
  return html.replace(pattern, `<meta ${attribute}="${key}" content="${escapeHtml(value)}"`);
}

interface PrerenderPage {
  /** Caminho relativo dentro do site, sempre iniciando e terminando com "/". */
  path: string;
  outputFile: string;
  title: string;
  description: string;
  ogType: 'website' | 'article';
  locale: Locale;
  /** Caminhos equivalentes nos dois idiomas, para hreflang quando há domínio. */
  alternatePaths: Record<Locale, string>;
}

async function prerender(): Promise<void> {
  const rootDir = process.cwd();
  const distDir = resolve(rootDir, 'dist');
  const templatePath = resolve(distDir, 'index.html');
  const serverEntryPath = resolve(rootDir, 'dist-ssr', 'entry-server.js');

  if (!existsSync(templatePath)) {
    throw new Error('dist/index.html não encontrado. Execute vite build antes do prerender.');
  }
  if (!existsSync(serverEntryPath)) {
    throw new Error(
      'dist-ssr/entry-server.js não encontrado. Execute vite build --ssr antes do prerender.',
    );
  }

  // O bundle SSR já foi compilado pelo Vite (CSS Modules viram objetos JS),
  // então o Node consegue importá-lo sem tentar ler arquivos .css.
  const { render } = (await import(pathToFileURL(serverEntryPath).href)) as {
    render: (pathname?: string) => string;
  };

  const template = readFileSync(templatePath, 'utf8');
  const siteUrl = resolveValidSiteUrl(process.env.VITE_SITE_URL);
  const basePath = resolveBasePath(process.env.VITE_BASE_PATH);
  const hasOgCover = existsSync(resolve(rootDir, 'public/og-cover.png'));
  const imageFile = hasOgCover ? 'og-cover.png' : 'favicon.svg';
  const imageUrl = siteUrl ? `${siteUrl}/${imageFile}` : `${basePath}${imageFile}`;

  const pages: PrerenderPage[] = [];

  for (const locale of ['pt', 'en'] as const) {
    const copy = siteCopy[locale];
    const prefix = locale === 'en' ? 'en/' : '';

    pages.push({
      path: `/${prefix}`,
      outputFile: `${prefix}index.html`,
      title: copy.seo.title,
      description: copy.seo.description,
      ogType: 'website',
      locale,
      alternatePaths: { pt: '/', en: '/en/' },
    });

    for (const study of caseStudies[locale]) {
      pages.push({
        path: `/${prefix}projetos/${study.id}/`,
        outputFile: `${prefix}projetos/${study.id}/index.html`,
        title: `${study.title} | VALLIER FLUX`,
        description: study.description,
        ogType: 'article',
        locale,
        alternatePaths: {
          pt: `/projetos/${study.id}/`,
          en: `/en/projetos/${study.id}/`,
        },
      });
    }
  }

  const publishedUrls: string[] = [];
  let homeHtml = '';

  for (const page of pages) {
    const routePath = `${basePath}${page.path.replace(/^\//, '')}`;
    const appHtml = render(routePath);
    if (!appHtml.trim()) {
      throw new Error(`Renderização SSR retornou HTML vazio para ${page.path}.`);
    }

    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`);
    html = setMetaTag(html, 'name', 'description', page.description);
    html = setMetaTag(html, 'property', 'og:title', page.title);
    html = setMetaTag(html, 'property', 'og:description', page.description);
    html = setMetaTag(html, 'name', 'twitter:title', page.title);
    html = setMetaTag(html, 'name', 'twitter:description', page.description);
    html = setMetaTag(html, 'property', 'og:type', page.ogType);
    html = setMetaTag(html, 'property', 'og:image', imageUrl);
    html = setMetaTag(html, 'name', 'twitter:image', imageUrl);
    html = setMetaTag(html, 'property', 'og:locale', siteCopy[page.locale].seo.locale);
    html = html.replace(
      '<html lang="pt-BR">',
      `<html lang="${siteCopy[page.locale].seo.language}">`,
    );
    // Páginas internas ficam em subdiretórios: o caminho relativo do favicon quebraria.
    html = html.replace('href="./favicon.svg"', `href="${basePath}favicon.svg"`);

    if (siteUrl) {
      const canonicalUrl = `${siteUrl}${page.path}`;
      publishedUrls.push(canonicalUrl);
      html = html.replace(
        /<meta name="robots" content="[^"]*" data-prerender="robots" \/>/,
        '<meta name="robots" content="index, follow" data-prerender="robots" />',
      );
      const alternateLines = [
        `<link rel="alternate" hreflang="pt-BR" href="${siteUrl}${page.alternatePaths.pt}" />`,
        `<link rel="alternate" hreflang="en" href="${siteUrl}${page.alternatePaths.en}" />`,
        `<link rel="alternate" hreflang="x-default" href="${siteUrl}${page.alternatePaths.pt}" />`,
      ]
        .map((line) => `    ${line}\n`)
        .join('');
      html = html.replace(
        '  </head>',
        `    <link rel="canonical" href="${canonicalUrl}" />\n    <meta property="og:url" content="${canonicalUrl}" />\n${alternateLines}  </head>`,
      );
    }

    const outputPath = resolve(distDir, page.outputFile);
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, html, 'utf8');

    if (page.outputFile === 'index.html') homeHtml = html;
  }

  if (!homeHtml) {
    throw new Error('A página inicial não foi gerada.');
  }

  if (siteUrl) {
    writeFileSync(
      resolve(distDir, 'robots.txt'),
      `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`,
      'utf8',
    );
    const entries = publishedUrls.map((url) => `  <url><loc>${url}</loc></url>`).join('\n');
    writeFileSync(
      resolve(distDir, 'sitemap.xml'),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
      'utf8',
    );
  }

  console.log(
    JSON.stringify({
      event: 'prerender',
      level: 'info',
      result: 'success',
      routes: pages.length,
      indexable: Boolean(siteUrl),
      ogImageFallback: !hasOgCover,
    }),
  );
}

prerender().catch((error: unknown) => {
  console.error(
    JSON.stringify({
      event: 'prerender',
      level: 'error',
      result: 'failed',
      message: error instanceof Error ? error.message : 'prerender_error',
    }),
  );
  process.exitCode = 1;
});
