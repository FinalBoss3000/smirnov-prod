// Build-time render of the page (Hebrew, default state) into dist/index.html, so the hero,
// the services and the contact details are in the HTML itself: they show on the first paint,
// before any JavaScript, and also when JavaScript is off. See scripts/prerender.mjs.
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function render() {
  return renderToString(<App />);
}
