/* Plasma-ball + oscilloscope background for the hero.
   Usage: HVPALPlasma.mount(canvasElement, { mode: "hero" | "mini" }) */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function rand(a, b) { return a + Math.random() * (b - a); }

  function mount(canvas, opts) {
    opts = opts || {};
    var mini = opts.mode === "mini";
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = 0, H = 0, cx = 0, cy = 0, R = 0, mobile = false;
    var N = mini ? 9 : 15;
    var tendrils = [];
    for (var i = 0; i < N; i++) {
      tendrils.push({
        base: (i / N) * Math.PI * 2 + rand(-0.2, 0.2),
        drift: rand(0.12, 0.3), dp: rand(0, 6.28),
        a1: rand(0.35, 0.7), a2: rand(0.9, 1.6), s1: rand(0.6, 1.4), s2: rand(1.2, 2.4),
        p1: rand(0, 6.28), p2: rand(0, 6.28), amp: rand(0.05, 0.1),
        hue: rand(258, 292), fork: Math.random() < 0.55, forkAt: rand(0.45, 0.75), forkDir: Math.random() < 0.5 ? -1 : 1
      });
    }
    var running = true, raf = 0, t0 = performance.now();

    function resize() {
      var r = canvas.getBoundingClientRect();
      W = Math.max(1, r.width); H = Math.max(1, r.height);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mobile = W < 860;
      if (mini) { cx = mobile ? W + 30 : W - Math.min(140, W * 0.12); cy = H * 0.5; R = Math.max(H * 0.95, 160); }
      else if (mobile) { cx = W * 0.5; cy = 112; R = Math.min(W * 0.3, 100); }
      else { cx = W * 0.75; cy = H * 0.46; R = Math.min(H * 0.36, W * 0.2, 270); }
    }

    function tendrilPath(td, t, len, ang) {
      var pts = [], steps = 26;
      for (var k = 0; k <= steps; k++) {
        var u = k / steps, rr = 12 + u * (len - 12);
        var wob = Math.sin(u * 10 * td.a1 + t * td.s1 + td.p1) * 0.6 + Math.sin(u * 10 * td.a2 - t * td.s2 + td.p2) * 0.4;
        var off = wob * td.amp * len * Math.sin(u * Math.PI) + (Math.random() - 0.5) * 2.2 * u;
        var a = ang + off / Math.max(rr, 1) * 0.9;
        pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
      }
      return pts;
    }

    function stroke(pts, w, color, blur) {
      ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.lineWidth = w; ctx.strokeStyle = color; ctx.shadowBlur = blur; ctx.shadowColor = color; ctx.stroke();
    }

    function grid() {
      if (mini) return;
      var step = mobile ? 44 : 56;
      ctx.save(); ctx.strokeStyle = "rgba(120,150,255,0.07)"; ctx.lineWidth = 1;
      for (var x = (W % step) / 2; x < W; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
      for (var y = (H % step) / 2; y < H; y += step) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      ctx.restore();
    }

    function scope(t) {
      if (mini) return;
      var base = H - (mobile ? 46 : 70), pts = [], period = mobile ? 420 : 620, speed = 70;
      for (var x = 0; x <= W; x += 3) {
        var ph = ((x + t * speed) % period + period) % period, y = 0;
        var d = ph - period * 0.62;
        if (d > 0 && d < 120) y = -Math.exp(-d / 26) * Math.sin(d / 4.2) * (mobile ? 26 : 38);
        y += Math.sin(x * 0.05 + t * 3) * 0.8;
        pts.push([x, base + y]);
      }
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      stroke(pts, 3, "rgba(46,123,255,0.35)", 14);
      stroke(pts, 1.4, "rgba(150,195,255,0.9)", 4);
      ctx.restore();
    }

    function frame(now) {
      var t = (now - t0) / 1000;
      ctx.shadowBlur = 0; ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = (mini && mobile) ? 0.55 : 1;
      grid();
      // sphere
      var g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.15);
      g.addColorStop(0, "rgba(140,90,255,0.30)"); g.addColorStop(0.55, "rgba(70,60,200,0.12)"); g.addColorStop(1, "rgba(30,40,120,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.15, 0, Math.PI * 2); ctx.fill();
      if (!mini) {
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.lineWidth = 1.5; ctx.strokeStyle = "rgba(170,190,255,0.22)"; ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, R * 0.97, -2.4, -1.2); ctx.lineWidth = 3; ctx.strokeStyle = "rgba(255,255,255,0.10)"; ctx.stroke();
      }
      ctx.save(); ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < tendrils.length; i++) {
        var td = tendrils[i];
        var ang = td.base + Math.sin(t * td.drift + td.dp) * 0.45;
        var flick = 0.75 + 0.25 * Math.sin(t * 7 + i * 3.1) + (Math.random() < 0.02 ? 0.35 : 0);
        var pts = tendrilPath(td, t, R * 0.985, ang);
        var col = "hsla(" + td.hue + ",100%,70%," + (0.35 * flick).toFixed(3) + ")";
        stroke(pts, mini ? 3 : 4.5, col, 18);
        stroke(pts, 1.1, "rgba(255,235,255," + (0.85 * flick).toFixed(3) + ")", 6);
        if (td.fork) {
          var s = Math.floor(pts.length * td.forkAt), fp = [pts[s]], fa = ang + td.forkDir * 0.32, r0 = Math.hypot(pts[s][0] - cx, pts[s][1] - cy);
          for (var k = 1; k <= 8; k++) {
            var rr = r0 + (R * 0.98 - r0) * (k / 8);
            fp.push([cx + Math.cos(fa + (Math.random() - 0.5) * 0.04) * rr, cy + Math.sin(fa + (Math.random() - 0.5) * 0.04) * rr]);
          }
          stroke(fp, 1.2, "hsla(" + td.hue + ",100%,75%," + (0.45 * flick).toFixed(3) + ")", 10);
        }
        var e = pts[pts.length - 1];
        var eg = ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 16);
        eg.addColorStop(0, "rgba(255,210,255," + (0.55 * flick).toFixed(3) + ")"); eg.addColorStop(1, "rgba(160,80,255,0)");
        ctx.shadowBlur = 0; ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(e[0], e[1], 16, 0, Math.PI * 2); ctx.fill();
      }
      // core
      var cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, mini ? 40 : 60);
      cg.addColorStop(0, "rgba(255,255,255,0.95)"); cg.addColorStop(0.25, "rgba(255,200,255,0.7)"); cg.addColorStop(1, "rgba(150,80,255,0)");
      ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(cx, cy, mini ? 40 : 60, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      scope(t);
      if (running && !reduce) raf = requestAnimationFrame(frame);
    }

    resize();
    var ro = new ResizeObserver(function () { resize(); if (reduce || !running) frame(performance.now()); });
    ro.observe(canvas);
    var io = new IntersectionObserver(function (en) {
      var vis = en[0].isIntersecting;
      if (vis && !running) { running = true; raf = requestAnimationFrame(frame); }
      else if (!vis) { running = false; cancelAnimationFrame(raf); }
    });
    io.observe(canvas);
    raf = requestAnimationFrame(frame);
    return function destroy() { running = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
  }

  window.HVPALPlasma = { mount: mount };
})();
