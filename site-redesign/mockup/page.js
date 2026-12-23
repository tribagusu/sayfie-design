// Mockup only: ?menu=1 opens the phone menu, ?hover=1 shows the hovered tool card; reports the page height to the renderer.
const q = new URLSearchParams(location.search), d = document.documentElement;
if (q.get('menu')) d.dataset.menu = 'open';
if (q.get('hover')) d.dataset.hover = '1';
document.fonts.ready.then(() => { const h = d.scrollHeight; document.body.setAttribute('data-h', h); if (parent !== window) parent.postMessage({ h }, '*'); });
