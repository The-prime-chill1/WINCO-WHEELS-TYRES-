import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </BrowserRouter>
  </React.StrictMode>
);

const location = window.location.pathname + window.location.search;
if (root.dataset.prerenderLocation === location && !window.location.hash) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
