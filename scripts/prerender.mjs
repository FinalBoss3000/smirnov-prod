// Runs after `vite build`: renders the app to HTML and puts it inside <div id="root">.
// The browser shows that HTML at once; when the JavaScript arrives, React draws the same
// page over it (createRoot), so there is nothing to keep in sync by hand.
import fs from 'node:fs';
import { createServer } from 'vite';

const vite = await createServer({ mode: 'production', server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');
  const html = render();
  const file = 'dist/index.html';
  const page = fs.readFileSync(file, 'utf8');
  if (!page.includes('<div id="root"></div>')) throw new Error('root element not found in dist/index.html');
  fs.writeFileSync(file, page.replace('<div id="root"></div>', `<div id="root">${html}</div>`));
  console.log(`prerender: ${(html.length / 1024).toFixed(1)} kB of HTML written into ${file}`);
} finally {
  await vite.close();
}
