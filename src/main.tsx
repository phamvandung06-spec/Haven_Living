import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root')!;

// Use hydrateRoot when serving build-time SSG pre-rendered HTML; fallback to createRoot in Vite dev
const hasPrerenderedDom =
  rootEl.hasChildNodes() &&
  Array.from(rootEl.childNodes).some((node) => node.nodeType === Node.ELEMENT_NODE);

if (hasPrerenderedDom) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}
