import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { preloadPage } from './pages/lazyPages'
import './index.css'
import { captureAttribution } from './utils/attribution'

captureAttribution();

const render = () => createRoot(document.getElementById("root")!).render(<App />);

// Keep the prerendered HTML on screen until the page's code is ready. If it
// fails to load, render anyway so React handles the error as before.
if (window.location.pathname === "/") render();
else preloadPage(window.location.pathname).then(render, render);
