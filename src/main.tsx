import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './themes/button.css';
import './themes/input.css';
import './themes/card.css';
import './themes/scan-form.css';
import './themes/main-page.css';
import './themes/choose-repo-page.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router';
import './i18n';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
