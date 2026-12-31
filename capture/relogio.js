// Relógio falso injetado na página antes de qualquer script. O tempo só anda quando o gravador chama
// __tour.passo(ms): requestAnimationFrame, timers, Date, performance.now e animações CSS/WAAPI avançam juntos.
(() => {
  const rafReal = window.requestAnimationFrame.bind(window);
  const DataReal = Date;
  const base = DataReal.now();
  let agora = 0, id = 1, css = false;
  let quadros = new Map();
  const timers = new Map();
  let semente = 7;
  Math.random = () => { semente = (semente * 16807) % 2147483647; return semente / 2147483647; }; // mesma piscada em toda gravação
  performance.now = () => agora;
  window.Date = class extends DataReal {
    constructor(...a) { if (a.length) super(...a); else super(base + agora); }
    static now() { return base + agora; }
  };
  window.requestAnimationFrame = (f) => (quadros.set(++id, f), id);
  window.cancelAnimationFrame = (i) => { quadros.delete(i); };
  const novo = (f, ms, cada, a) => (timers.set(++id, {f, em: agora + Math.max(ms || 0, cada ? 1 : 0), cada: cada ? Math.max(ms || 0, 1) : 0, a}), id);
  window.setTimeout = (f, ms, ...a) => novo(f, ms, false, a);
  window.setInterval = (f, ms, ...a) => novo(f, ms, true, a);
  window.clearTimeout = window.clearInterval = (i) => { timers.delete(i); };
  window.requestIdleCallback = (f) => novo(() => f({didTimeout: false, timeRemaining: () => 10}), 1, false, []);
  window.cancelIdleCallback = window.clearTimeout;
  const roda = (f, a) => { try { typeof f === 'function' ? f(...a) : 0; } catch (e) { console.error(e); } };

  const anima = (dt) => {
    for (const x of document.getAnimations()) {
      if (x.timeline !== document.timeline) continue;
      if (!x.__t) { x.pause(); x.__t = true; x.currentTime = 0; if (!css) continue; }
      if (!css) continue;
      const fim = x.effect ? x.effect.getComputedTiming().endTime : Infinity;
      const t = Number(x.currentTime ?? 0) + dt * (x.playbackRate || 1);
      if (Number.isFinite(fim) && t >= fim) { try { x.finish(); } catch { x.currentTime = fim; } } else x.currentTime = t;
    }
  };
  window.__tour = {
    // Enquanto falso, as animações CSS ficam no primeiro quadro (a página carrega "segurando" a entrada).
    css: (v) => { css = v; },
    async passo(dt, y) {
      agora += dt;
      if (y !== undefined && y !== null) window.scrollTo({top: y, behavior: 'instant'});
      await new Promise((r) => rafReal(r)); // o navegador entrega scroll e IntersectionObserver
      for (const [i, t] of [...timers]) {
        if (!timers.has(i) || t.em > agora) continue;
        if (t.cada) t.em += t.cada; else timers.delete(i);
        roda(t.f, t.a);
      }
      const fila = quadros; quadros = new Map();
      for (const f of fila.values()) roda(f, [agora]);
      await Promise.resolve();
      anima(dt);
    },
  };
})();
