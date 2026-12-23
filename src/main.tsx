import { startTransition } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { preloadPage } from './pages/lazyPages'
import './index.css'
import { captureAttribution } from './utils/attribution'

captureAttribution();

// A transition lets React build the page in short slices. The prerendered HTML
// stays visible and usable meanwhile, so nobody waits on the difference.
const root = createRoot(document.getElementById("root")!);
const render = () => startTransition(() => root.render(<App />));

// Keep the prerendered HTML on screen until the page's code is ready. If it
// fails to load, render anyway so React handles the error as before.
preloadPage(window.location.pathname).then(render, render);
