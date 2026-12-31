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

  // O Motion (framer-motion) define startTime pelo relógio falso. Guardamos esse início e damos ao navegador o
  // equivalente no relógio real; sem isso a animação nasce terminada, ou nem começa.
  const inicios = new WeakMap();
  const inicio = Object.getOwnPropertyDescriptor(Animation.prototype, 'startTime');
  Object.defineProperty(Animation.prototype, 'startTime', {
    ...inicio,
    get() { return inicios.get(this) ?? inicio.get.call(this); },
    set(v) {
      if (typeof v !== 'number' || this.timeline !== document.timeline) { inicios.delete(this); inicio.set.call(this, v); return; }
      inicios.set(this, v);
      inicio.set.call(this, document.timeline.currentTime - (agora - v));
    },
  });
  // Referência forte: sem ela o navegador recicla o objeto da animação e o tempo voltaria a zero a cada quadro.
  const tempos = new Map();
  const anima = (dt) => {
    const vivas = new Set(document.getAnimations().filter((x) => x.timeline === document.timeline));
    for (const x of tempos.keys()) if (!vivas.has(x)) tempos.delete(x);
    for (const x of vivas) {
      if (x.playState === 'finished') { tempos.delete(x); continue; }
      const nova = !tempos.has(x);
      const rit = x.playbackRate || 1;
      const t = inicios.has(x) ? (agora - inicios.get(x)) * rit : nova || !css ? 0 : tempos.get(x) + dt * rit;
      const fim = x.effect ? x.effect.getComputedTiming().endTime : Infinity;
      if (nova) x.pause();
      if (Number.isFinite(fim) && t >= fim) { tempos.delete(x); try { x.finish(); } catch { x.currentTime = fim; } continue; }
      tempos.set(x, t);
      x.currentTime = t;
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
