// 0.1.74 (D83, Barna 2026-12-31: more appealing start, ending and refresh-rate pages, nothing distracting in the
// measurements): the picture of the refresh-rate check. A ring that fills once while the display is measured replaces
// the turning black-and-white wheel. measureRate (js/app.js) is unchanged and still calls draw() once per display
// frame, so the browser repaints the whole canvas on every frame as before.
// The ring track and the phone symbol are drawn in memory once (Barna's standing rule); each frame copies them and
// adds the arc.
export const RING_COLORS = Object.freeze({ track: '#dbe6f4', run: '#1b4f9c', ok: '#1f7a3d', bad: '#b45309', ink: '#1b4f9c' });
const TOP = -Math.PI / 2;

/** share of the ring filled at a time of the check: 0 at the start, 1 at the end */
export function ringShare(tMs, totalMs) { return Math.max(0, Math.min(1, tMs / totalMs)); }

export class CheckRing {
  /** @param {number} fullDeg  the angle measureRate passes at the end of the check */
  constructor(canvas, fullDeg) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.fullDeg = fullDeg; this.ok = null;
    this.size();
    // 0.1.77 (D86): the phone turns to landscape while this page opens, so the picture is made again for the new size.
    // As in js/wheel.js the layout is read only after a size change, never on every frame.
    this.dirty = false;
    CheckRing.watch?.disconnect();
    if (typeof ResizeObserver !== 'undefined') {
      CheckRing.watch = new ResizeObserver(() => { this.dirty = true; if (this.ok !== null) this.done(this.ok); });
      CheckRing.watch.observe(canvas);
    }
  }
  size() {
    const dpr = window.devicePixelRatio || 1, r = this.c.getBoundingClientRect();
    if (!r.width) return;   // page hidden: keep the last picture
    const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    if (this.base && w === this.c.width && h === this.c.height) return;
    this.c.width = w; this.c.height = h;
    this.s = Math.min(w, h); this.R = this.s * 0.42; this.w = this.s * 0.07;
    this.base = this.layer(g => { this.arc(g, 1, RING_COLORS.track); this.phone(g); });
  }
  fit() { if (this.dirty) { this.dirty = false; this.size(); } }
  layer(paint) {
    const c = document.createElement('canvas'); c.width = this.c.width; c.height = this.c.height;
    const g = c.getContext('2d'); paint(g); return c;
  }
  arc(g, share, color) {
    g.strokeStyle = color; g.lineWidth = this.w; g.lineCap = share < 1 ? 'round' : 'butt';
    g.beginPath(); g.arc(this.c.width / 2, this.c.height / 2, this.R, TOP, TOP + 2 * Math.PI * share); g.stroke();
  }
  phone(g) {   // a phone lying sideways, as it is held in the test
    const s = this.s, w = s * 0.42, h = s * 0.22, x = (this.c.width - w) / 2, y = (this.c.height - h) / 2;
    g.strokeStyle = RING_COLORS.ink; g.lineWidth = s * 0.018; g.lineJoin = 'round';
    g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, s * 0.035) : g.rect(x, y, w, h); g.stroke();
    g.beginPath(); g.moveTo(x + w * 0.9, y + h * 0.38); g.lineTo(x + w * 0.9, y + h * 0.62); g.stroke();
  }
  put(layer) { this.g.clearRect(0, 0, this.c.width, this.c.height); this.g.drawImage(layer, 0, 0); }
  draw(deg) {
    this.fit();
    this.put(this.base);
    const share = ringShare(deg, this.fullDeg);
    if (share > 0) this.arc(this.g, share, RING_COLORS.run);
  }
  /** still picture after the check: tick = the display fits the test, exclamation mark = it does not */
  done(ok) {
    this.ok = ok; this.fit();
    this.put(this.layer(g => {
      const color = ok ? RING_COLORS.ok : RING_COLORS.bad, s = this.s, cx = this.c.width / 2, cy = this.c.height / 2;
      this.arc(g, 1, color);
      g.strokeStyle = color; g.fillStyle = color; g.lineWidth = s * 0.075; g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath();
      if (ok) { g.moveTo(cx - s * 0.17, cy + s * 0.01); g.lineTo(cx - s * 0.05, cy + s * 0.13); g.lineTo(cx + s * 0.18, cy - s * 0.12); g.stroke(); }
      else { g.moveTo(cx, cy - s * 0.18); g.lineTo(cx, cy + s * 0.05); g.stroke();
        g.beginPath(); g.arc(cx, cy + s * 0.18, s * 0.045, 0, 2 * Math.PI); g.fill(); }
    }));
  }
}
