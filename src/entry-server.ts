import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { parseRoute } from './lib/routes';

/** Usado apenas no build: gera o HTML estático de cada rota publicada. */
export function render(pathname = '/'): string {
  const route = parseRoute(pathname, import.meta.env.BASE_URL);
  return renderToString(createElement(App, { route }));
}
