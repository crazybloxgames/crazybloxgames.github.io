// Большая игра в ленте без правок в ней самой: лента говорит «пауза», игра видит скрытую вкладку и сама замирает и глохнет.
(() => {
  if (parent === window) return; const mark = document.currentScript.dataset.ready; // селектор «загрузка кончилась»
  const real = Object.getOwnPropertyDescriptor(Document.prototype, 'hidden').get; let held = true;
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => held || real.call(document) });
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => (document.hidden ? 'hidden' : 'visible') });
  const hold = (on) => { held = on; document.dispatchEvent(new Event('visibilitychange')); };
  addEventListener('message', (e) => { if (e.source !== parent || e.data?.src !== 'game-feed') return; if (e.data.type === 'play' || e.data.type === 'resume') hold(false); if (e.data.type === 'pause') hold(true); });
  const t = setInterval(() => { if (mark ? document.querySelector(mark) : window.__mc?.ready) { clearInterval(t); parent.postMessage({ src: 'game-feed', type: 'ready', own: true }, location.origin); } }, 100); // без селектора — __mc.ready, — флаг Мяу-хора
})();
