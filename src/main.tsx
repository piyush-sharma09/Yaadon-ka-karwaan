import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { updateDocumentSeoMetadata } from './config/siteConfig';

// Dynamically synchronize Canonical URL, Open Graph, Twitter, and JSON-LD structured data with centralized origin
updateDocumentSeoMetadata();

// Register PWA Service Worker with immediate update check and client claim
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', { scope: '/' })
      .then((reg) => {
        // Trigger background check for service worker updates
        reg.update().catch(() => {
          // Safe ignore if offline
        });
      })
      .catch(() => {
        // Safe graceful ignore
      });
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
