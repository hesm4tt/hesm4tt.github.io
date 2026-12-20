// Small motion kit shared by every design.
// Springs use Apple's two designer parameters: dampingRatio (1 = no overshoot, < 1 = bounce)
// and response (seconds to reach the target). They start from the current value and keep
// their velocity when re-targeted, so any motion can be grabbed and reversed mid-flight.
(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  class Spring {
    constructor(value = 0, { damping = 1, response = 0.4, epsilon = 0.01 } = {}) {
      this.x = value; this.v = 0; this.target = value; this.eps = epsilon;
      this.raf = 0; this.subs = []; this.tune(damping, response);
      this.tick = this.tick.bind(this);
    }
    tune(damping, response) {
      this.damping = damping; this.response = response;
      this.k = Math.pow((2 * Math.PI) / response, 2); // stiffness, mass 1
      this.c = (4 * Math.PI * damping) / response;     // damping coefficient
    }
    on(fn) { this.subs.push(fn); fn(this.x, this); return this; }
    emit() { for (const fn of this.subs) fn(this.x, this); }
    to(target, opts = {}) {
      if (opts.damping != null || opts.response != null) this.tune(opts.damping ?? this.damping, opts.response ?? this.response);
      this.target = target;
      if (opts.velocity != null) this.v = opts.velocity;
      this.done = opts.done;
      if (reduced.matches) return this.set(target);
      if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame(this.tick); }
      return this;
    }
    set(x) {
      cancelAnimationFrame(this.raf); this.raf = 0;
      this.x = this.target = x; this.v = 0; this.emit();
      const d = this.done; this.done = null; d && d();
      return this;
    }
    stop() { cancelAnimationFrame(this.raf); this.raf = 0; this.v = 0; }
    tick(now) {
      const dt = Math.min(0.064, (now - this.last) / 1000); this.last = now;
      const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n;
      for (let i = 0; i < n; i++) {
        const a = -this.k * (this.x - this.target) - this.c * this.v;
        this.v += a * h; this.x += this.v * h;
      }
      if (Math.abs(this.v) < this.eps && Math.abs(this.x - this.target) < this.eps) return this.set(this.target);
      this.emit();
      this.raf = requestAnimationFrame(this.tick);
    }
  }

  // Where a flick would come to rest (Apple's projection, scroll-like deceleration)
  const project = (velocity, rate = 0.998) => (velocity / 1000) * rate / (1 - rate);
  // Soft resistance past an edge
  const rubberband = (over, dim, c = 0.55) => (over * dim * c) / (dim + c * Math.abs(over));

  // Pointer velocity from the last ~100ms of moves, in px/s
  class Tracker {
    constructor() { this.pts = []; }
    add(x, y) { const t = performance.now(); this.pts.push({ x, y, t }); while (this.pts.length > 2 && t - this.pts[0].t > 100) this.pts.shift(); }
    velocity() {
      const p = this.pts; if (p.length < 2) return { x: 0, y: 0 };
      const a = p[0], b = p[p.length - 1], dt = Math.max(1, b.t - a.t) / 1000;
      return { x: (b.x - a.x) / dt, y: (b.y - a.y) / dt };
    }
  }

  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const url = u => /^https:\/\//i.test(u || '') ? u : '';
  const initials = n => esc(String(n).split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase());
  const art = (p, cls = '') => p.icon
    ? `<img class="${cls}" src="${esc(p.icon)}" alt="" draggable="false">`
    : `<span class="${cls} mono" style="background:${esc(p.color || '#ccc')}">${initials(p.name)}</span>`;
  const ext = (href, label, cls = '') => url(href) ? `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>` : '';
  // All the buttons for one project: site first, then source, then extras
  const actions = (p, main = 'btn main', other = 'btn') =>
    ext(p.site, 'Open site', main) +
    ext(p.repo, 'Source', url(p.site) ? other : main) +
    (p.links || []).map(l => ext(l.url, l.label, other)).join('');

  const projects = (window.PROJECTS || []).filter(p => p && p.name && !p.hidden);
  const platforms = [...new Set(projects.flatMap(p => p.platforms || []))];

  // iOS only shows :active styles once a touch listener exists
  document.addEventListener('touchstart', () => {}, { passive: true });

  window.Fluid = { Spring, project, rubberband, Tracker, esc, url, art, ext, actions, projects, platforms, reduced };
})();
