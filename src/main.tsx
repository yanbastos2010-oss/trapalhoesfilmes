import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const productionHost = 'trapalhoesfilmes.vercel.app';
const desktopDestination = 'https://trapalhoesfilmess.vercel.app/';
const current = new URL(window.location.href);
const isPreview = import.meta.env.DEV
  || window.self !== window.top
  || current.searchParams.get('preview') === 'codex';
const isMobileOrTablet = /Android|iPhone|iPad|iPod|Mobile|Tablet/i.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

if (!isPreview && current.hostname === productionHost && !isMobileOrTablet) {
  const destination = new URL(desktopDestination);
  const presetParameters = new Set(destination.searchParams.keys());
  for (const [name, value] of current.searchParams) {
    if (!presetParameters.has(name)) destination.searchParams.append(name, value);
  }
  if (destination.hostname !== current.hostname) window.location.replace(destination.href);
} else {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
