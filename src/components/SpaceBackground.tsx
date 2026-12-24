"use client";
import { useEffect, useRef } from "react";

type Star = { x: number; y: number; r: number; a: number; c: string; tw: number; ph: number; glow: boolean };
type Shooter = { x: number; y: number; vx: number; vy: number; life: number; max: number; len: number };

// Deterministic RNG so the sky looks the same on every load.
function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STAR_COLORS = ["#ffffff", "#ffffff", "#ffffff", "#dbe4ff", "#ffe9d6", "#ffd6ec", "#cfe9ff"];

export default function SpaceBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = () => window.innerWidth < 768;

    let W = 0;
    let H = 0;
    let DPR = 1;
    let pageH = 1;
    const TALL = 2.2; // layers are taller than the viewport so parallax never exposes an edge

    // Static layers (rebuilt on resize)
    let nebula: HTMLCanvasElement;
    let milky: HTMLCanvasElement;
    let dust: HTMLCanvasElement;
    let layers: { stars: Star[]; factor: number; drift: number }[] = [];
    let bodies: HTMLCanvasElement;

    const mk = (w: number, h: number) => {
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w));
      c.height = Math.max(1, Math.round(h));
      return c;
    };

    const cloud = (
      c: CanvasRenderingContext2D,
      x: number,
      y: number,
      rx: number,
      ry: number,
      rot: number,
      color: string,
      alpha: number
    ) => {
      c.save();
      c.translate(x, y);
      c.rotate(rot);
      c.scale(rx, ry);
      const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      g.addColorStop(0, color.replace("ALPHA", String(alpha)));
      g.addColorStop(0.35, color.replace("ALPHA", String(alpha * 0.55)));
      g.addColorStop(0.7, color.replace("ALPHA", String(alpha * 0.18)));
      g.addColorStop(1, color.replace("ALPHA", "0"));
      c.fillStyle = g;
      c.beginPath();
      c.arc(0, 0, 1, 0, Math.PI * 2);
      c.fill();
      c.restore();
    };

    const buildScene = () => {
      const rnd = mulberry32(20261224);
      const m = mobile();
      pageH = Math.max(document.documentElement.scrollHeight, H);
      const big = Math.max(W, H);

      // --- Nebula clouds (drawn at half res, soft by nature) ---
      const s = 0.5;
      nebula = mk(W * s, H * s * TALL);
      const nc = nebula.getContext("2d")!;
      nc.globalCompositeOperation = "lighter";
      const PINK = "rgba(255,110,180,ALPHA)";
      const VIOLET = "rgba(130,105,255,ALPHA)";
      const MINT = "rgba(80,230,190,ALPHA)";
      const BLUE = "rgba(80,140,255,ALPHA)";
      const MAGENTA = "rgba(215,80,200,ALPHA)";
      // positions relative to viewport; drawn taller than viewport so parallax has room
      const clouds: [number, number, number, number, number, string, number][] = [
        // x, y, rx, ry, rot, color, alpha  (kept at edges/corners, small and faint)
        [0.0, 0.02, 0.28, 0.2, -0.4, VIOLET, 0.1],
        [-0.02, 0.2, 0.2, 0.16, 0.2, PINK, 0.07],
        [1.0, 0.62, 0.26, 0.2, 0.5, VIOLET, 0.09],
        [1.02, 0.08, 0.18, 0.14, -0.3, PINK, 0.05],
        [-0.02, 0.72, 0.24, 0.18, 0.3, MINT, 0.05],
        [0.05, 1.1, 0.28, 0.2, -0.2, VIOLET, 0.08],
        [1.02, 1.25, 0.26, 0.2, 0.4, BLUE, 0.07],
        [-0.02, 1.5, 0.24, 0.2, -0.5, MAGENTA, 0.06],
        [1.02, 1.8, 0.26, 0.2, -0.3, PINK, 0.06],
        [0.0, 1.95, 0.26, 0.2, 0.4, VIOLET, 0.08],
        [1.0, 2.12, 0.22, 0.16, -0.2, MINT, 0.05],
      ];
      for (const [x, y, rx, ry, rot, col, a] of clouds) {
        const px = x * W * s;
        const py = y * H * s;
        cloud(nc, px, py, rx * big * s * (m ? 0.8 : 1), ry * big * s * (m ? 0.8 : 1), rot, col, m ? a * 0.55 : a);
        // smaller wisps around each cloud for texture
        for (let i = 0; i < 5; i++) {
          const ox = (rnd() - 0.5) * rx * big * s * 1.4;
          const oy = (rnd() - 0.5) * ry * big * s * 1.4;
          cloud(nc, px + ox, py + oy, rx * big * s * (0.25 + rnd() * 0.3), ry * big * s * (0.2 + rnd() * 0.3), rnd() * 3, col, a * 0.35);
        }
      }
      // dark dust lanes cutting through clouds
      nc.globalCompositeOperation = "destination-out";
      for (let i = 0; i < 12; i++) {
        cloud(nc, rnd() * W * s, rnd() * H * TALL * s, (0.25 + rnd() * 0.25) * big * s, (0.03 + rnd() * 0.04) * big * s, -0.55 + rnd() * 0.3, "rgba(0,0,0,ALPHA)", 0.55);
      }

      // --- Milky Way band: diagonal, built from many faint clouds + dense stars ---
      milky = mk(W * s, H * s * TALL);
      const mc = milky.getContext("2d")!;
      mc.globalCompositeOperation = "lighter";
      const ang = -Math.PI / 3.1; // band direction
      const dx = Math.cos(ang);
      const dy = Math.sin(ang);
      const cx0 = W * s * 0.62;
      const cy0 = H * s * TALL * 0.5;
      const span = big * s * 2.6;
      for (let i = 0; i < 90; i++) {
        const t = (i / 89 - 0.5) * 2 * span;
        const off = (rnd() - 0.5) * big * s * 0.16;
        const x = cx0 + dx * t - dy * off;
        const y = cy0 + dy * t + dx * off;
        const warm = rnd();
        const col = warm < 0.35 ? "rgba(255,225,235,ALPHA)" : warm < 0.7 ? "rgba(205,200,255,ALPHA)" : "rgba(190,220,255,ALPHA)";
        cloud(mc, x, y, (0.08 + rnd() * 0.16) * big * s, (0.025 + rnd() * 0.05) * big * s, ang + (rnd() - 0.5) * 0.3, col, 0.009 + rnd() * 0.008);
      }
      // core glow of the band
      for (let i = 0; i < 30; i++) {
        const t = (i / 29 - 0.5) * 2 * span;
        cloud(mc, cx0 + dx * t, cy0 + dy * t, 0.12 * big * s, 0.035 * big * s, ang, "rgba(255,235,245,ALPHA)", 0.007);
      }
      // dark rift along the band
      mc.globalCompositeOperation = "destination-out";
      for (let i = 0; i < 26; i++) {
        const t = (i / 25 - 0.5) * 2 * span;
        const off = (rnd() - 0.5) * big * s * 0.04;
        cloud(mc, cx0 + dx * t - dy * off + dy * big * s * 0.012, cy0 + dy * t + dx * off - dx * big * s * 0.012, 0.09 * big * s, 0.012 * big * s, ang, "rgba(0,0,0,ALPHA)", 0.5);
      }

      // Dense faint stars inside the band (drawn on the dust canvas at full res)
      dust = mk(W, H * TALL);
      const dc = dust.getContext("2d")!;
      const bandStars = Math.round((W * H) / (m ? 900 : 650));
      for (let i = 0; i < bandStars; i++) {
        const t = (rnd() - 0.5) * 2 * span * 2;
        // gaussian-ish offset
        const off = ((rnd() + rnd() + rnd()) / 3 - 0.5) * big * 0.34;
        const x = cx0 * 2 + dx * t - dy * off;
        const y = cy0 * 2 + dy * t + dx * off;
        if (x < 0 || y < 0 || x > W || y > H * TALL) continue;
        const r = 0.25 + rnd() * 0.55;
        dc.globalAlpha = 0.18 + rnd() * 0.45;
        dc.fillStyle = STAR_COLORS[Math.floor(rnd() * STAR_COLORS.length)];
        dc.beginPath();
        dc.arc(x, y, r, 0, Math.PI * 2);
        dc.fill();
      }
      dc.globalAlpha = 1;

      // --- Star field layers: far (tiny, many), mid, near (few, bright, glowing) ---
      const area = W * H;
      const mkStars = (n: number, rMin: number, rMax: number, aMin: number, aMax: number, glow: boolean): Star[] =>
        Array.from({ length: n }, () => ({
          x: rnd() * W,
          y: rnd() * H,
          r: rMin + Math.pow(rnd(), 2) * (rMax - rMin),
          a: aMin + rnd() * (aMax - aMin),
          c: STAR_COLORS[Math.floor(rnd() * STAR_COLORS.length)],
          tw: 0.4 + rnd() * 1.4,
          ph: rnd() * Math.PI * 2,
          glow: glow && rnd() < 0.6,
        }));
      layers = [
        { stars: mkStars(Math.round(area / (m ? 1500 : 1100)), 0.3, 0.8, 0.25, 0.6, false), factor: 0.02, drift: 0.4 },
        { stars: mkStars(Math.round(area / (m ? 5200 : 4200)), 0.7, 1.3, 0.5, 0.9, false), factor: 0.06, drift: 0.8 },
        { stars: mkStars(Math.round(area / (m ? 26000 : 22000)), 1.1, 2.1, 0.8, 1, true), factor: 0.12, drift: 1.3 },
      ];

      // --- Celestial bodies: ringed planet top-right, moon mid-left, small moon lower-right ---
      bodies = mk(W, H);
      const bc = bodies.getContext("2d")!;
      const drawPlanet = (x: number, y: number, R: number, ringed: boolean) => {
        // atmosphere halo
        const halo = bc.createRadialGradient(x, y, R * 0.9, x, y, R * 1.6);
        halo.addColorStop(0, "rgba(180,150,255,0.035)");
        halo.addColorStop(1, "rgba(180,150,255,0)");
        bc.fillStyle = halo;
        bc.beginPath();
        bc.arc(x, y, R * 1.6, 0, Math.PI * 2);
        bc.fill();

        if (ringed) {
          bc.save();
          bc.translate(x, y);
          bc.rotate(-0.38);
          bc.scale(1, 0.28);
          for (const [r0, r1, a] of [
            [1.35, 1.55, 0.035],
            [1.6, 1.95, 0.05],
            [2.0, 2.1, 0.02],
            [2.15, 2.35, 0.028],
          ] as const) {
            const rg = bc.createRadialGradient(0, 0, R * r0, 0, 0, R * r1);
            rg.addColorStop(0, "rgba(255,210,230,0)");
            rg.addColorStop(0.5, `rgba(240,205,235,${a})`);
            rg.addColorStop(1, "rgba(200,180,255,0)");
            bc.fillStyle = rg;
            bc.beginPath();
            bc.arc(0, 0, R * r1, 0, Math.PI * 2);
            bc.arc(0, 0, R * r0, 0, Math.PI * 2, true);
            bc.fill();
          }
          bc.restore();
        }

        bc.save();
        bc.beginPath();
        bc.arc(x, y, R, 0, Math.PI * 2);
        bc.clip();
        // base: lit from upper-left
        const base = bc.createRadialGradient(x - R * 0.45, y - R * 0.45, R * 0.1, x, y, R * 1.15);
        if (ringed) {
          base.addColorStop(0, "#2c2340");
          base.addColorStop(0.35, "#1b1530");
          base.addColorStop(0.7, "#0e0b1c");
          base.addColorStop(1, "#05040b");
        } else {
          base.addColorStop(0, "#2e3242");
          base.addColorStop(0.4, "#1b1d29");
          base.addColorStop(0.75, "#0d0e17");
          base.addColorStop(1, "#04050a");
        }
        bc.fillStyle = base;
        bc.fillRect(x - R, y - R, R * 2, R * 2);
        if (ringed) {
          // gas bands
          bc.save();
          bc.translate(x, y);
          bc.rotate(-0.38);
          for (let i = -6; i <= 6; i++) {
            bc.fillStyle = i % 2 === 0 ? "rgba(255,200,225,0.04)" : "rgba(0,0,0,0.25)";
            bc.fillRect(-R, (i * R) / 6 - R / 18, R * 2, R / 9);
          }
          bc.restore();
        } else {
          // craters
          for (let i = 0; i < 14; i++) {
            const a = rnd() * Math.PI * 2;
            const d = Math.sqrt(rnd()) * R * 0.85;
            const cr = R * (0.05 + rnd() * 0.12);
            const cxx = x + Math.cos(a) * d;
            const cyy = y + Math.sin(a) * d;
            const cg = bc.createRadialGradient(cxx - cr * 0.3, cyy - cr * 0.3, 0, cxx, cyy, cr);
            cg.addColorStop(0, "rgba(20,22,36,0.35)");
            cg.addColorStop(0.8, "rgba(20,22,36,0.18)");
            cg.addColorStop(1, "rgba(255,255,255,0.12)");
            bc.fillStyle = cg;
            bc.beginPath();
            bc.arc(cxx, cyy, cr, 0, Math.PI * 2);
            bc.fill();
          }
        }
        // night side shadow
        const shadow = bc.createRadialGradient(x - R * 0.5, y - R * 0.5, R * 0.4, x - R * 0.2, y - R * 0.2, R * 1.7);
        shadow.addColorStop(0, "rgba(4,5,10,0.25)");
        shadow.addColorStop(0.45, "rgba(4,5,10,0.82)");
        shadow.addColorStop(1, "rgba(4,5,10,0.98)");
        bc.fillStyle = shadow;
        bc.fillRect(x - R, y - R, R * 2, R * 2);
        // thin lit rim on the upper-left limb (clipped to the disc)
        bc.strokeStyle = ringed ? "rgba(240,200,235,0.42)" : "rgba(220,228,250,0.38)";
        bc.lineWidth = Math.max(1.5, R * 0.035);
        bc.beginPath();
        bc.arc(x, y, R - bc.lineWidth / 2, Math.PI * 0.8, Math.PI * 1.55);
        bc.stroke();
        bc.restore();

        // rim light
        bc.strokeStyle = ringed ? "rgba(255,190,230,0.18)" : "rgba(210,225,255,0.15)";
        bc.lineWidth = Math.max(1, R * 0.012);
        bc.beginPath();
        bc.arc(x, y, R - bc.lineWidth / 2, Math.PI * 0.75, Math.PI * 1.6);
        bc.stroke();
      };

      if (m) {
        drawPlanet(W * 1.02, H * 0.2, W * 0.2, true);
        drawPlanet(-W * 0.04, H * 0.78, W * 0.13, false);
      } else {
        drawPlanet(W * 1.0, H * 0.24, Math.min(W, H) * 0.2, true);
        drawPlanet(W * 0.035, H * 0.8, Math.min(W, H) * 0.1, false);
        drawPlanet(W * 0.93, H * 0.92, Math.min(W, H) * 0.035, false);
      }
    };

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      DPR = Math.min(window.devicePixelRatio || 1, mobile() ? 1.5 : 2);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      buildScene();
    };

    let scrollY = window.scrollY;
    let shooters: Shooter[] = [];
    let nextShot = 1800 + Math.random() * 2500;
    let last = performance.now();
    let elapsed = 0;
    let raf = 0;
    let running = false;

    const wrap = (v: number, max: number) => ((v % max) + max) % max;

    const drawStars = (t: number, animate: boolean) => {
      for (const L of layers) {
        const off = scrollY * L.factor + (animate ? t * L.drift : 0);
        for (const st of L.stars) {
          const y = wrap(st.y - off + (animate ? Math.sin(t * 0.05 + st.ph) * 2 : 0), H);
          const x = wrap(st.x + (animate ? t * L.drift * 0.35 : 0), W);
          let a = st.a;
          if (animate && st.glow) a *= 0.65 + 0.35 * Math.sin(t * st.tw + st.ph);
          else if (animate) a *= 0.8 + 0.2 * Math.sin(t * st.tw * 0.7 + st.ph);
          if (st.glow) {
            const g = ctx.createRadialGradient(x, y, 0, x, y, st.r * 6);
            g.addColorStop(0, st.c);
            g.addColorStop(0.2, st.c);
            g.addColorStop(1, "rgba(255,255,255,0)");
            ctx.globalAlpha = a * 0.35;
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(x, y, st.r * 6, 0, Math.PI * 2);
            ctx.fill();
            // subtle diffraction spikes on the brightest stars
            if (st.r > 1.6) {
              ctx.globalAlpha = a * 0.35;
              ctx.strokeStyle = st.c;
              ctx.lineWidth = 0.6;
              const L2 = st.r * 7;
              ctx.beginPath();
              ctx.moveTo(x - L2, y);
              ctx.lineTo(x + L2, y);
              ctx.moveTo(x, y - L2);
              ctx.lineTo(x, y + L2);
              ctx.stroke();
            }
          }
          ctx.globalAlpha = a;
          ctx.fillStyle = st.c;
          ctx.beginPath();
          ctx.arc(x, y, st.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const drawShooters = (dt: number) => {
      for (const s of shooters) {
        s.life += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const p = s.life / s.max;
        const fade = p < 0.15 ? p / 0.15 : 1 - (p - 0.15) / 0.85;
        const sp = Math.hypot(s.vx, s.vy);
        const tx = s.x - (s.vx / sp) * s.len;
        const ty = s.y - (s.vy / sp) * s.len;
        const g = ctx.createLinearGradient(tx, ty, s.x, s.y);
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(0.7, `rgba(220,210,255,${0.5 * fade})`);
        g.addColorStop(1, `rgba(255,255,255,${0.95 * fade})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        const hg = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 6);
        hg.addColorStop(0, `rgba(255,255,255,${0.9 * fade})`);
        hg.addColorStop(1, "rgba(255,200,240,0)");
        ctx.fillStyle = hg;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      shooters = shooters.filter((s) => s.life < s.max);
    };

    const spawnShooter = () => {
      const fromRight = Math.random() < 0.6;
      const ang = (Math.PI / 180) * (fromRight ? 150 + Math.random() * 15 : 15 + Math.random() * 15);
      const speed = 0.55 + Math.random() * 0.35; // px per ms
      shooters.push({
        x: fromRight ? W * (0.45 + Math.random() * 0.55) : W * Math.random() * 0.5,
        y: H * Math.random() * 0.35,
        vx: Math.cos(ang) * speed,
        vy: Math.abs(Math.sin(ang)) * speed,
        life: 0,
        max: 900 + Math.random() * 500,
        len: 120 + Math.random() * 140,
      });
    };

    const render = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      const animate = !reduce.matches;
      if (animate) elapsed += dt;
      const t = elapsed / 1000;
      scrollY = window.scrollY;
      const prog = Math.min(1, scrollY / Math.max(1, pageH - H));

      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      // deep space base
      const bg = ctx.createLinearGradient(0, 0, W * 0.3, H);
      bg.addColorStop(0, "#05060a");
      bg.addColorStop(0.5, "#04050a");
      bg.addColorStop(1, "#030408");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      ctx.globalCompositeOperation = "lighter";
      // nebula: slow drift + parallax
      const nDrift = animate ? Math.sin(t * 0.07) * 14 : 0;
      const nY = -prog * H * (TALL - 1.1) + (animate ? Math.cos(t * 0.05) * 8 : 0);
      ctx.globalAlpha = 1;
      ctx.drawImage(nebula, -20 + nDrift, nY, W + 40, H * TALL);

      // milky way band, slightly different parallax
      ctx.globalAlpha = 0.8;
      ctx.drawImage(milky, -10 - nDrift * 0.6, -prog * H * (TALL - 1.05), W + 20, H * TALL);
      ctx.globalAlpha = 0.7;
      ctx.drawImage(dust, 0, -prog * H * (TALL - 1.05), W, H * TALL);
      ctx.globalAlpha = 1;

      drawStars(t, animate);

      // planets / moons with parallax across the page
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.92;
      ctx.drawImage(bodies, animate ? Math.sin(t * 0.04) * 4 : 0, -prog * H * 0.55);
      ctx.globalAlpha = 1;

      if (animate) {
        nextShot -= dt;
        if (nextShot <= 0) {
          spawnShooter();
          if (Math.random() < 0.2) spawnShooter();
          nextShot = (mobile() ? 4500 : 3000) + Math.random() * 5000;
        }
        drawShooters(dt);
      }

      // readability vignette: darken edges slightly and keep overall contrast
      ctx.globalCompositeOperation = "source-over";
      const vg = ctx.createRadialGradient(W / 2, H * 0.45, Math.min(W, H) * 0.35, W / 2, H * 0.5, Math.max(W, H) * 0.8);
      vg.addColorStop(0, "rgba(3,3,8,0)");
      vg.addColorStop(1, "rgba(3,3,8,0.45)");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);

      if (running) raf = requestAnimationFrame(render);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(render);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const renderOnce = () => {
      const wasRunning = running;
      running = false;
      render(performance.now());
      running = wasRunning;
    };

    resize();
    if (reduce.matches) renderOnce();
    else start();

    let rT = 0;
    const onResize = () => {
      window.clearTimeout(rT);
      rT = window.setTimeout(() => {
        resize();
        if (!running) renderOnce();
      }, 150);
    };
    const onVis = () => {
      if (document.hidden) stop();
      else if (!reduce.matches) start();
    };
    const onScroll = () => {
      if (!running) renderOnce();
    };
    const onReduce = () => {
      if (reduce.matches) {
        stop();
        renderOnce();
      } else start();
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    reduce.addEventListener("change", onReduce);
    const ro = new ResizeObserver(() => {
      const h = document.documentElement.scrollHeight;
      if (Math.abs(h - pageH) > 50) {
        pageH = h;
        if (!running) renderOnce();
      }
    });
    ro.observe(document.body);

    return () => {
      stop();
      window.clearTimeout(rT);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
      reduce.removeEventListener("change", onReduce);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 h-full w-full" />;
}
