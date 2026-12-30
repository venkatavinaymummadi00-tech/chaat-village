import React from 'react';
import ReactDOMServer from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';

/**
 * Server-side render helper used only at build time by scripts/prerender.mjs
 * to generate static SEO-ready HTML files for "/" and "/menu".
 */
export function render(url) {
  return ReactDOMServer.renderToString(
    <React.StrictMode>
      <StaticRouter basename={import.meta.env.BASE_URL} location={url}>
        <App />
      </StaticRouter>
    </React.StrictMode>
  );
}
