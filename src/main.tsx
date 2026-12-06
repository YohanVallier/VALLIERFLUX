import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { parseRoute } from './lib/routes';
import './styles/global.css';

const root = document.getElementById('root');
if (!root) throw new Error('Application root not found.');

const route = parseRoute(window.location.pathname, import.meta.env.BASE_URL);
const application = (
  <StrictMode>
    <App route={route} />
  </StrictMode>
);
if (root.hasChildNodes()) {
  hydrateRoot(root, application);
} else {
  createRoot(root).render(application);
}
