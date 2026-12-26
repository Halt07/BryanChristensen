import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import '@fontsource/fahkwang/400.css';
// Title fonts for some books: see titleFonts.ts. Browsers only download them on pages that use them
import '@fontsource/cinzel-decorative/400.css';
import '@fontsource/pirata-one/400.css';
import '@fontsource-variable/wix-madefor-text/index.css';
import './styles.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);
// Built pages already contain their HTML; the dev server starts empty
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
