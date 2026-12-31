/* Aides de dessin partagées par les simulations de physique 5e (scènes, objets ombrés, poignées à glisser) */
window.P5x = (function(){
  var S = window.SFA, TAU = 2 * Math.PI;
  function hex(c){ var h = String(c).replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  /* éclaircit (f>0) ou assombrit (f<0) une couleur #rrggbb */
  function shade(c, f){ var r = hex(c); return "rgb(" + r.map(function(v){ return Math.round(f >= 0 ? v + (255 - v) * f : v * (1 + f)); }).join(",") + ")"; }
  function lin(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; }
  function rr(ctx, x, y, w, h, r){ S.draw.rrect({ctx: ctx}, x, y, w, h, r); }
  var P = {
    shade: shade, lin: lin, rr: rr,
    /* fond de scène en dégradé */
    sky: function(c, top, bot){ var ctx = c.ctx; ctx.fillStyle = lin(ctx, 0, 0, 0, c.H, [[0, top || "#eaf3fc"], [1, bot || "#f8fbff"]]); ctx.fillRect(0, 0, c.W, c.H); },
    /* sol : bande de y à la base ; ticks = décalage des repères (px), pas = écart */
    ground: function(c, y, o){ o = o || {}; var ctx = c.ctx, col = o.col || "#cfd8e3";
      ctx.fillStyle = lin(ctx, 0, y, 0, c.H, [[0, col], [1, shade(col, -0.12)]]); ctx.fillRect(0, y, c.W, c.H - y);
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(0, y, c.W, 2);
      if (o.pas){ var off = ((o.off || 0) % o.pas + o.pas) % o.pas; ctx.fillStyle = "rgba(15,27,45,.28)";
        for (var x = -off; x < c.W + o.pas; x += o.pas) ctx.fillRect(Math.round(x), y + 6, 2, 7); } },
    /* bloc ombré : cx = centre, by = bas */
    box: function(c, cx, by, w, h, col, label, o){ o = o || {}; var ctx = c.ctx; ctx.save();
      ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
      rr(ctx, cx - w / 2, by - h, w, h, o.r == null ? 5 : o.r); ctx.fillStyle = lin(ctx, 0, by - h, 0, by, [[0, shade(col, 0.28)], [1, shade(col, -0.08)]]); ctx.fill();
      ctx.shadowColor = "transparent"; ctx.lineWidth = 1.5; ctx.strokeStyle = shade(col, -0.35); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.28)"; rr(ctx, cx - w / 2 + 3, by - h + 3, w - 6, Math.min(8, h / 4), 3); ctx.fill(); ctx.restore();
      if (label) S.draw.text(c, label, cx, by - h / 2 + 2, {size: o.size || 12.5, color: o.tc || "#fff"}); },
    /* bloc incliné (rotation ang autour de son centre) */
    tilted: function(c, cx, cy, w, h, ang, col, label, o){ var ctx = c.ctx; ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
      rr(ctx, -w / 2, -h / 2, w, h, 4); ctx.fillStyle = lin(ctx, 0, -h / 2, 0, h / 2, [[0, shade(col, 0.3)], [1, shade(col, -0.1)]]); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.lineWidth = 1.5; ctx.strokeStyle = shade(col, -0.35); ctx.stroke(); ctx.restore();
      if (label) S.draw.text(c, label, cx, cy, {size: (o && o.size) || 11.5, color: "#fff"}); },
    /* polygone dégradé (pente, colline) */
    slope: function(c, pts, c0, c1, y0, y1){ var ctx = c.ctx; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath();
      ctx.fillStyle = lin(ctx, 0, y0, 0, y1, [[0, c0 || "#eef2f7"], [1, c1 || "#cdd6e2"]]); ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke(); },
    /* chariot à roues */
    cart: function(c, cx, by, w, h, col, label, o){ var ctx = c.ctx, rw = Math.max(4, h * 0.15);
      P.box(c, cx, by - rw, w, h - rw, col, label, o);
      [-0.3, 0.3].forEach(function(f){ ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(cx + f * w, by - rw, rw, 0, TAU); ctx.fill(); ctx.fillStyle = "#9aa6b6"; ctx.beginPath(); ctx.arc(cx + f * w, by - rw, rw * 0.4, 0, TAU); ctx.fill(); }); },
    /* sphère ombrée */
    ball: function(c, x, y, r, col){ var ctx = c.ctx; ctx.save();
      ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = r * 0.6; ctx.shadowOffsetY = r * 0.25;
      var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r); g.addColorStop(0, shade(col, 0.55)); g.addColorStop(0.55, col); g.addColorStop(1, shade(col, -0.4));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); },
    /* astre avec reflet (sans ombre portée) */
    planet: function(c, x, y, r, col, atmo){ var ctx = c.ctx; ctx.save();
      if (atmo){ var g0 = ctx.createRadialGradient(x, y, r * 0.95, x, y, r * 1.18); g0.addColorStop(0, S.draw.tint(atmo, 0.5)); g0.addColorStop(1, S.draw.tint(atmo, 0)); ctx.fillStyle = g0; ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, TAU); ctx.fill(); }
      var g = ctx.createRadialGradient(x - r * 0.4, y - r * 0.4, r * 0.1, x, y, r * 1.05); g.addColorStop(0, shade(col, 0.45)); g.addColorStop(0.6, col); g.addColorStop(1, shade(col, -0.5));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore(); },
    /* bonhomme simple : cx, by (pieds), h */
    person: function(c, cx, by, h, col, o){ o = o || {}; var ctx = c.ctx; ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = col; ctx.fillStyle = col;
      var hd = h * 0.13, ty = by - h + hd * 2.2, hy = by - h * 0.42, lean = (o.lean || 0) * h;
      ctx.lineWidth = Math.max(4, h * 0.11); ctx.beginPath(); ctx.moveTo(cx + lean, ty); ctx.lineTo(cx, hy); ctx.stroke();
      ctx.lineWidth = Math.max(3, h * 0.08); ctx.beginPath(); ctx.moveTo(cx, hy); ctx.lineTo(cx - h * 0.12, by); ctx.moveTo(cx, hy); ctx.lineTo(cx + h * 0.12, by); ctx.stroke();
      var ax = o.arm == null ? 0.18 : o.arm; ctx.beginPath(); ctx.moveTo(cx + lean * 0.8, ty + h * 0.08); ctx.lineTo(cx + lean * 0.8 + h * ax * (o.dir || 1), ty + h * 0.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + lean * 1.2, by - h + hd, hd, 0, TAU); ctx.fill(); ctx.restore();
      if (o.label) S.draw.text(c, o.label, cx + lean * 0.5, ty + h * 0.16, {size: Math.max(10, h * 0.16), color: "#fff"}); },
    /* ressort / câble en zigzag entre deux points */
    coil: function(c, x1, y1, x2, y2, n, amp, col, w){ var ctx = c.ctx, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
      ctx.save(); ctx.strokeStyle = col || "#6b7685"; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x1, y1);
      for (var i = 1; i < n * 2; i++){ var t = i / (n * 2), s = (i % 2 ? 1 : -1) * amp; ctx.lineTo(x1 + dx * t + nx * s, y1 + dy * t + ny * s); }
      ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); },
    /* poignée à saisir (cercle blanc cerclé de couleur, avec halo) */
    handle: function(c, x, y, col, r, on){ var ctx = c.ctx; r = r || 9; ctx.save();
      ctx.fillStyle = S.draw.tint(col, on ? 0.3 : 0.16); ctx.beginPath(); ctx.arc(x, y, r + 6, 0, TAU); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * 0.35, 0, TAU); ctx.fill(); ctx.restore(); },
    /* manipulation directe : handles() → [{x, y, set(px, py), r}] ; renvoie l'indice saisi via st.i */
    drag: function(c, k, handles, onEnd){ var st = {i: -1, hover: -1};
      c.pointer(function(type, p){
        var hs = handles(); if (!hs) return;
        if (type === "down" || type === "move" || type === "drag"){
          if (type === "down"){ var best = -1, bd = 1e9; hs.forEach(function(h, i){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d < (h.r || 26) && d < bd){ bd = d; best = i; } }); st.i = best; }
          if (type !== "down" && st.i < 0){ var hv = -1; hs.forEach(function(h, i){ if (Math.hypot(p.x - h.x, p.y - h.y) < (h.r || 26)) hv = i; }); if (hv !== st.hover){ st.hover = hv; c.cv.style.cursor = hv >= 0 ? "grab" : ""; } }
          if (st.i >= 0 && type !== "move"){ hs[st.i].set(p.x, p.y); c.cv.style.cursor = "grabbing"; k.redraw(); }
        } else if (type === "up"){ if (st.i >= 0 && onEnd) onEnd(st.i); st.i = -1; c.cv.style.cursor = st.hover >= 0 ? "grab" : ""; }
      }); c.cv.style.touchAction = "none"; return st; },
    /* petit encart d'instruction en haut à gauche */
    hint: function(c, s, o){ o = o || {}; S.draw.text(c, s, o.x == null ? 12 : o.x, o.y == null ? 14 : o.y, {align: o.align || "left", size: o.size || 12, color: o.color || "#6b7685", weight: 700}); },
    /* bandeau de résultat centré (succès / alerte) */
    banner: function(c, s, col, y, o){ S.draw.label(c, s, c.W / 2, y == null ? 22 : y, Object.assign({color: col, size: 13}, o || {})); },
    /* texte en pastille (taille lisible sur téléphone) */
    tag: function(c, s, x, y, col, o){ S.draw.label(c, s, x, y, Object.assign({color: col, size: 12}, o || {})); },
    /* palette de la matière (physique) */
    ice: "#e3f0fa", wood: "#c9a77c"
  };
  /* fond d'espace étoilé (positions pseudo-aléatoires fixes) */
  P.space = function(c, a){
    var ctx = c.ctx; ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, c.H, [[0, "#0b1530"], [1, "#16254d"]]); ctx.fillRect(0, 0, c.W, c.H);
    var s = 7; for (var i = 0; i < 70; i++){ s = (s * 9301 + 49297) % 233280; var x = s / 233280 * c.W; s = (s * 9301 + 49297) % 233280; var y = s / 233280 * c.H; s = (s * 9301 + 49297) % 233280;
      ctx.fillStyle = "rgba(255,255,255," + (0.25 + 0.5 * s / 233280).toFixed(2) + ")"; ctx.fillRect(x, y, 1.6, 1.6); }
  };
  return P;
})();

/* Petit moteur 3D maison (canvas 2D, sans bibliothèque) pour les scènes de physique 5e :
   caméra en orbite (glisser pour tourner), polygones ombrés triés par profondeur, tubes, sphères,
   flèches 3D et personnages en volume. Monde : x à droite, y vers le haut, z vers l'observateur (mètres). */
window.P5d = (function(){
  var S = window.SFA, TAU = 2 * Math.PI, RGB = {};
  function rgb(c){
    if (RGB[c]) return RGB[c];
    var r, m = /^rgba?\(([^)]+)\)/.exec(c);
    if (m) r = m[1].split(",").slice(0, 3).map(function(v){ return parseFloat(v); });
    else { var h = String(c).replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; r = [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
    RGB[c] = r; return r;
  }
  /* b < 1 : assombrit ; b > 1 : éclaircit vers le blanc */
  function lit(c, b, a){
    var r = rgb(c), o = r.map(function(v){ return Math.round(b <= 1 ? v * b : v + (255 - v) * Math.min(1, b - 1)); });
    return a == null || a >= 1 ? "rgb(" + o.join(",") + ")" : "rgba(" + o.join(",") + "," + a + ")";
  }
  function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a){ var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  var LIGHT = norm([-0.45, 0.85, 0.55]);

  /* caméra : o = {yaw, pitch (rad), dist (m), target [x,y,z], focal (px à 1 m), cx, cy} */
  function Cam(o){
    this.o = o; var cy = Math.cos(o.yaw), sy = Math.sin(o.yaw), cp = Math.cos(o.pitch), sp = Math.sin(o.pitch);
    this.k = [cy, sy, cp, sp]; var t = o.target;
    this.pos = [t[0] + o.dist * cp * sy, t[1] + o.dist * sp, t[2] + o.dist * cp * cy];
  }
  Cam.prototype.p = function(v){
    var o = this.o, k = this.k, x = v[0] - o.target[0], y = v[1] - o.target[1], z = v[2] - o.target[2];
    var x1 = x * k[0] - z * k[1], z1 = x * k[1] + z * k[0];
    var y1 = y * k[2] - z1 * k[3], z2 = y * k[3] + z1 * k[2];
    var d = Math.max(0.05, o.dist - z2), s = o.focal / d;
    return {x: o.cx + x1 * s, y: o.cy - y1 * s, d: d, s: s};
  };

  function Scene(c, cam){ this.c = c; this.cam = cam; this.it = []; }
  Scene.prototype.add = function(d, fn){ this.it.push({d: d, f: fn}); };
  /* polygone plan : pts = [[x,y,z]…] ; o = {alpha, stroke, lw, cull, flat, bias, glow} */
  Scene.prototype.poly = function(pts, col, o){
    o = o || {}; var cam = this.cam, P = pts.map(function(p){ return cam.p(p); });
    var n = norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
    var cen = [0, 0, 0]; pts.forEach(function(p){ cen = add(cen, p); }); cen = mul(cen, 1 / pts.length);
    var v = sub(cam.pos, cen);
    if (dot(n, v) < 0){ if (o.cull) return; n = mul(n, -1); }
    var b = o.flat ? 1 : 0.62 + 0.5 * Math.max(0, dot(n, LIGHT)) + (o.glow || 0);
    var d = 0; P.forEach(function(p){ d += p.d; }); d = d / P.length + (o.bias || 0);
    var fill = lit(col, b, o.alpha);
    this.add(d, function(ctx){
      ctx.beginPath(); P.forEach(function(p, i){ if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      if (o.stroke){ ctx.strokeStyle = o.stroke; ctx.lineWidth = o.lw || 1; ctx.stroke(); }
      else if (o.alpha == null || o.alpha >= 1){ ctx.strokeStyle = fill; ctx.lineWidth = 0.6; ctx.stroke(); }   /* bouche les fentes entre facettes */
    });
  };
  /* tube (membre, câble, barre) entre a et b ; w = diamètre en m */
  Scene.prototype.tube = function(a, b, w, col, o){
    o = o || {}; var A = this.cam.p(a), B = this.cam.p(b), d = (A.d + B.d) / 2 + (o.bias || 0), px = Math.max(o.min || 1, w * (A.s + B.s) / 2);
    var dark = lit(col, 0.72), base = lit(col, 1), hi = lit(col, 1.35);
    this.add(d, function(ctx){
      ctx.save(); ctx.lineCap = o.butt ? "butt" : "round"; if (o.alpha != null) ctx.globalAlpha = o.alpha;
      ctx.strokeStyle = dark; ctx.lineWidth = px + 1.2; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
      ctx.strokeStyle = base; ctx.lineWidth = px; ctx.stroke();
      if (px > 3 && !o.plain){ var ox = -px * 0.18, oy = -px * 0.18; ctx.strokeStyle = hi; ctx.lineWidth = px * 0.32; ctx.beginPath(); ctx.moveTo(A.x + ox, A.y + oy); ctx.lineTo(B.x + ox, B.y + oy); ctx.stroke(); }
      ctx.restore();
    });
  };
  /* sphère */
  Scene.prototype.ball = function(c0, r, col, o){
    o = o || {}; var P = this.cam.p(c0), R = Math.max(0.8, r * P.s), d = P.d + (o.bias || 0);
    this.add(d, function(ctx){
      ctx.save(); if (o.alpha != null) ctx.globalAlpha = o.alpha;
      var g = ctx.createRadialGradient(P.x - R * 0.35, P.y - R * 0.4, R * 0.08, P.x, P.y, R);
      g.addColorStop(0, lit(col, 1.45)); g.addColorStop(0.55, lit(col, 1)); g.addColorStop(1, lit(col, 0.62));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(P.x, P.y, R, 0, TAU); ctx.fill(); ctx.restore();
    });
  };
  /* ombre portée au sol (ellipse floue) */
  Scene.prototype.shadow = function(c0, rx, rz, a){
    var cam = this.cam, pts = [], i; for (i = 0; i < 16; i++){ var t = i / 16 * TAU; pts.push(cam.p([c0[0] + rx * Math.cos(t), c0[1], c0[2] + rz * Math.sin(t)])); }
    var d = 1e5 + cam.p(c0).d;   /* les ombres passent avant les objets (le sol est dessiné à part, avant la scène) */
    this.add(d, function(ctx){ ctx.save(); ctx.fillStyle = "rgba(15,27,45," + (a == null ? 0.18 : a) + ")"; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p.x, p.y); else ctx.moveTo(p.x, p.y); }); ctx.closePath(); ctx.fill(); ctx.restore(); });
  };
  /* flèche 3D toujours visible (dessinée par-dessus) */
  Scene.prototype.arrow = function(a, b, col, label, o){
    o = o || {}; var A = this.cam.p(a), B = this.cam.p(b), c = this.c;
    this.add(-1e6 + (o.bias || 0), function(ctx){
      var dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy); if (L < 3) return;
      var ux = dx / L, uy = dy / L, w = o.w || 4, hl = Math.min(L * 0.45, 9 + w * 2.2);
      ctx.save(); ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = w + 3; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x - ux * hl * 0.6, B.y - uy * hl * 0.6); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
      ctx.fillStyle = col; ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(B.x, B.y); ctx.lineTo(B.x - ux * hl - uy * hl * 0.55, B.y - uy * hl + ux * hl * 0.55); ctx.lineTo(B.x - ux * hl + uy * hl * 0.55, B.y - uy * hl - ux * hl * 0.55); ctx.closePath(); ctx.stroke(); ctx.fill();
      ctx.restore();
      if (label) S.draw.label(c, label, B.x + ux * 16 + (o.dx || 0), B.y + uy * 16 + (o.dy || 0), {color: col, size: o.size || 12});
    });
  };
  /* étiquette posée sur un point 3D */
  Scene.prototype.label = function(p, s, col, o){ var P = this.cam.p(p), c = this.c; o = o || {}; this.add(-2e6, function(){ S.draw.label(c, s, P.x + (o.dx || 0), P.y + (o.dy || 0), {color: col, size: o.size || 11.5, align: o.align}); }); };
  Scene.prototype.draw = function(){
    var ctx = this.c.ctx; this.it.sort(function(a, b){ return b.d - a.d; });
    this.it.forEach(function(i){ i.f(ctx); }); this.it = [];
  };
  /* boîte : centre c0, demi-dimensions h = [hx, hy, hz], rotation ry autour de y ; faces = couleurs (ou une seule) */
  Scene.prototype.box = function(c0, h, col, o){
    o = o || {}; var ry = o.ry || 0, cs = Math.cos(ry), sn = Math.sin(ry), self = this;
    function P(x, y, z){ return [c0[0] + x * cs + z * sn, c0[1] + y, c0[2] - x * sn + z * cs]; }
    var v = [P(-h[0], -h[1], -h[2]), P(h[0], -h[1], -h[2]), P(h[0], h[1], -h[2]), P(-h[0], h[1], -h[2]), P(-h[0], -h[1], h[2]), P(h[0], -h[1], h[2]), P(h[0], h[1], h[2]), P(-h[0], h[1], h[2])];
    var F = [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]];   /* avant, arrière, droite, gauche, dessus, dessous */
    F.forEach(function(f, i){ var cc = Array.isArray(col) ? col[i] : col; if (!cc) return; self.poly(f.map(function(j){ return v[j]; }), cc, {cull: true, alpha: o.alpha, stroke: o.stroke, lw: o.lw, bias: o.bias}); });
  };
  /* boîte dans un repère quelconque : T(local) → monde ; c0 = centre local, h = demi-dimensions ; col = couleur ou [avant, arrière, droite, gauche, dessus, dessous] */
  Scene.prototype.boxT = function(T, c0, h, col, o){
    o = o || {}; var self = this;
    function P(x, y, z){ return T([c0[0] + x, c0[1] + y, c0[2] + z]); }
    var v = [P(-h[0], -h[1], -h[2]), P(h[0], -h[1], -h[2]), P(h[0], h[1], -h[2]), P(-h[0], h[1], -h[2]), P(-h[0], -h[1], h[2]), P(h[0], -h[1], h[2]), P(h[0], h[1], h[2]), P(-h[0], h[1], h[2])];
    if (o.taper){ [3, 2, 6, 7].forEach(function(j, n){ var q = [[-1, 1, -1], [1, 1, -1], [1, 1, 1], [-1, 1, 1]][n]; v[j] = P(q[0] * h[0] * o.taper[0], h[1], q[2] * h[2] * o.taper[1] + (o.taper[2] || 0)); }); }
    [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]].forEach(function(f, i){ var cc = Array.isArray(col) ? col[i] : col; if (!cc) return; self.poly(f.map(function(j){ return v[j]; }), cc, {cull: true, alpha: o.alpha, stroke: o.stroke, lw: o.lw, bias: o.bias}); });
  };
  /* surface de révolution : anneau vertical (paroi de cylindre) de rayon r entre y0 et y1 autour de c0 */
  Scene.prototype.wall = function(c0, r, y0, y1, n, colFn, o){
    o = o || {}; for (var i = 0; i < n; i++){
      var a0 = i / n * TAU + (o.rot || 0), a1 = (i + 1) / n * TAU + (o.rot || 0);
      var p = [[c0[0] + r * Math.cos(a0), y0, c0[2] + r * Math.sin(a0)], [c0[0] + r * Math.cos(a1), y0, c0[2] + r * Math.sin(a1)], [c0[0] + r * Math.cos(a1), y1, c0[2] + r * Math.sin(a1)], [c0[0] + r * Math.cos(a0), y1, c0[2] + r * Math.sin(a0)]];
      var cc = colFn(i, a0, a1); if (cc) this.poly(p, cc.c || cc, {alpha: cc.a, cull: o.cull, bias: o.bias, stroke: cc.s, lw: cc.lw});
    }
  };
  Scene.prototype.disc = function(c0, r, n, col, o){ var p = []; for (var i = 0; i < n; i++){ var a = i / n * TAU; p.push([c0[0] + r * Math.cos(a), c0[1], c0[2] + r * Math.sin(a)]); } this.poly(p, col, o); };

  /* personnage en volume. o = {at:[x,y,z] (pieds), face: angle (rad, 0 = regarde vers +z), h: taille (m), lean: inclinaison avant (rad),
     side: inclinaison latérale (rad), shirt, pants, skin, hair, shoes, pose: {…points locaux en fraction de h : [droite, haut, avant]}} */
  var POSE = {footL: [-0.07, 0, 0.02], footR: [0.07, 0, 0.02], kneeL: [-0.065, 0.27, 0.02], kneeR: [0.065, 0.27, 0.02], hipL: [-0.06, 0.5, 0], hipR: [0.06, 0.5, 0],
    shL: [-0.13, 0.79, 0], shR: [0.13, 0.79, 0], elL: [-0.16, 0.63, -0.01], elR: [0.16, 0.63, -0.01], haL: [-0.17, 0.49, 0.02], haR: [0.17, 0.49, 0.02]};
  function person(sc, o){
    var h = o.h || 1.7, f = o.face || 0, cf = Math.cos(f), sf = Math.sin(f), pose = o.pose || {}, at = o.at;
    var lean = o.lean || 0, side = o.side || 0, cl = Math.cos(lean), sl = Math.sin(lean), cs = Math.cos(side), ss = Math.sin(side);
    function W(q){   /* local [r, u, f] (fraction de h) → monde */
      var r = q[0] * h, u = q[1] * h, fw = q[2] * h;
      var u1 = u * cl - fw * sl, f1 = u * sl + fw * cl;      /* penché en avant autour des pieds */
      var r2 = r * cs + u1 * ss, u2 = -r * ss + u1 * cs;     /* penché sur le côté */
      return [at[0] + r2 * cf + f1 * sf, at[1] + u2, at[2] - r2 * sf + f1 * cf];
    }
    function J(n){ return W(pose[n] || POSE[n]); }
    var shirt = o.shirt || "#2f7fd1", pants = o.pants || "#2c3a4e", skin = o.skin || "#f0c39b", hair = o.hair || "#5b3b25", shoes = o.shoes || "#1f2937";
    if (o.shadow !== false) sc.shadow([W([0, 0, 0])[0], at[1] + 0.005, W([0, 0, 0])[2]], 0.28 * h / 1.7, 0.2 * h / 1.7, 0.16);
    var lw = 0.085 * h, aw = 0.062 * h;
    /* jambes */
    sc.tube(J("hipL"), J("kneeL"), lw, pants); sc.tube(J("kneeL"), J("footL"), lw * 0.9, pants);
    sc.tube(J("hipR"), J("kneeR"), lw, pants); sc.tube(J("kneeR"), J("footR"), lw * 0.9, pants);
    var fwd = pose.toe || [0, 0, 0.07];
    [["footL", -1], ["footR", 1]].forEach(function(q){ var p = pose[q[0]] || POSE[q[0]]; sc.tube(W([p[0], p[1] + 0.012, p[2] - 0.01]), W([p[0] + fwd[0], p[1] + 0.012 + fwd[1], p[2] + fwd[2]]), 0.05 * h, shoes, {plain: true}); });
    /* bassin et torse (boîtes trapézoïdales) */
    var hipY = (pose.hipL || POSE.hipL)[1], shY = (pose.shL || POSE.shL)[1], tw = o.wide || 1;
    function slab(y0, y1, w0, w1, d0, d1, col, dz){
      dz = dz || 0;
      var v = [W([-w0, y0, -d0 + dz]), W([w0, y0, -d0 + dz]), W([w1, y1, -d1 + dz]), W([-w1, y1, -d1 + dz]), W([-w0, y0, d0 + dz]), W([w0, y0, d0 + dz]), W([w1, y1, d1 + dz]), W([-w1, y1, d1 + dz])];
      [[4, 5, 6, 7], [1, 0, 3, 2], [5, 1, 2, 6], [0, 4, 7, 3], [7, 6, 2, 3], [0, 1, 5, 4]].forEach(function(F){ sc.poly(F.map(function(j){ return v[j]; }), col, {cull: true}); });
    }
    slab(hipY - 0.03, hipY + 0.05, 0.095 * tw, 0.1 * tw, 0.06, 0.06, pants);
    slab(hipY + 0.05, shY + 0.02, 0.1 * tw, 0.135 * tw, 0.065, 0.07, shirt);
    /* bras */
    sc.tube(J("shL"), J("elL"), aw, shirt); sc.tube(J("elL"), J("haL"), aw * 0.85, o.sleeves === false ? skin : (o.short ? skin : shirt));
    sc.tube(J("shR"), J("elR"), aw, shirt); sc.tube(J("elR"), J("haR"), aw * 0.85, o.sleeves === false ? skin : (o.short ? skin : shirt));
    sc.ball(J("haL"), 0.034 * h, skin); sc.ball(J("haR"), 0.034 * h, skin);
    /* cou et tête */
    var hd = pose.head || [0, 0.905, 0.005];
    sc.tube(W([0, shY + 0.01, 0]), W([hd[0] * 0.5, shY + 0.06, 0.005]), 0.05 * h, skin);
    sc.ball(W([hd[0], hd[1] + 0.012, hd[2] - 0.022]), 0.07 * h, hair);
    sc.ball(W(hd), 0.064 * h, skin);
    if (o.cap) sc.ball(W([hd[0], hd[1] + 0.03, hd[2] - 0.01]), 0.062 * h, o.cap);
    sc.ball(W([hd[0] - 0.024, hd[1] + 0.008, hd[2] + 0.058]), 0.009 * h, "#1f2937");
    sc.ball(W([hd[0] + 0.024, hd[1] + 0.008, hd[2] + 0.058]), 0.009 * h, "#1f2937");
    return {W: W, J: J};
  }

  /* contrôle d'orbite : glisser = tourner la vue ; st = {yaw, pitch} ; lim = {p0, p1, y0, y1} ; onTap(x, y) si clic sans glisser */
  function orbit(c, k, st, lim, onTap){
    lim = lim || {}; var p0 = null, moved = false;
    c.pointer(function(type, q){
      if (type === "down"){ p0 = {x: q.x, y: q.y, yaw: st.yaw, pitch: st.pitch}; moved = false; }
      else if (type === "drag" && p0){
        if (Math.abs(q.x - p0.x) + Math.abs(q.y - p0.y) > 5) moved = true;
        if (!moved) return;
        st.yaw = p0.yaw - (q.x - p0.x) * 0.008;
        if (lim.y0 != null) st.yaw = Math.max(lim.y0, Math.min(lim.y1, st.yaw));
        st.pitch = Math.max(lim.p0 == null ? 0.05 : lim.p0, Math.min(lim.p1 == null ? 1.35 : lim.p1, p0.pitch + (q.y - p0.y) * 0.006));
        st.user = true; k.redraw();
      } else if (type === "up"){ if (p0 && !moved && onTap) onTap(q.x, q.y); p0 = null; }
    });
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
  }
  /* indication discrète en bas de la scène */
  function grabHint(c, s){ S.draw.text(c, s || "Glisse pour tourner la vue", c.W - 10, c.H - 11, {align: "right", size: 10.5, color: "rgba(80,92,110,.75)", weight: 600}); }
  /* cartouche d'information (titre coloré + lignes) en haut à gauche ; renvoie la hauteur */
  function card(c, x, y, title, lines, col, o){
    o = o || {}; var ctx = c.ctx, w = 0, fs = o.size || 12;
    ctx.save(); ctx.font = "800 " + (fs + 1.5) + "px Mulish, system-ui, sans-serif"; w = ctx.measureText(title).width;
    ctx.font = "600 " + fs + "px Mulish, system-ui, sans-serif"; lines.forEach(function(l){ w = Math.max(w, ctx.measureText(l).width); }); ctx.restore();
    w = Math.min(o.maxW || 9999, w + 22); var hh = 14 + (fs + 6) + lines.length * (fs + 5);
    if (o.align === "right") x -= w;
    S.draw.panel(c, x, y, w, hh, {radius: 9});
    S.draw.text(c, title, x + 11, y + 8 + (fs + 4) / 2 + 1, {align: "left", size: fs + 1.5, color: col || "#0f1b2d", weight: 800});
    lines.forEach(function(l, i){ S.draw.text(c, l, x + 11, y + 12 + (fs + 6) + i * (fs + 5) + fs / 2, {align: "left", size: fs, color: "#2c3a4e", weight: 600}); });
    return hh;
  }
  return {Cam: Cam, Scene: Scene, person: person, orbit: orbit, grabHint: grabHint, card: card, lit: lit, norm: norm, cross: cross, add: add, sub: sub, mul: mul, dot: dot,
    /* crée caméra + scène en une fois */
    scene: function(c, o){ var cam = new Cam(o); return new Scene(c, cam); }};
})();

/* Chapitre 1 · Vecteurs, composition et décomposition des forces */
/* ---- aides du lot F (13/12/2026) ---- */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
/* PLF : petites aides du lot refonte-phys-f (forces, plans inclinés ; style « schéma 2D » et « labo épuré », 13/12/2026) ;
   elles s'appuient sur LABC ; même bloc dans chaque fichier, le premier chargé sert */
window.PLF = window.PLF || (function(){
  var D = window.LABC, X = {};
  X.g = 9.8;
  /* couleurs des forces, les mêmes dans les six simulations : P rouge, N bleu, frottement orange, traction violet, ΣF vert, vitesse bleu-vert */
  X.C = {P:"#c8372d", N:"#1a5fa8", f:"#d9771e", F:"#6d3fc0", S:"#0f7a5c", v:"#0e7490", ink:"#13233a", mut:"#5f6b7a", wedge:"#e3e8ef", wedgeEdge:"#8793a3"};
  /* nombre à d décimales fixes, virgule, signe − ; jamais « −0,0 » */
  X.fx = function(x, d){ d = d || 0; if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d), neg = x < 0 && +s !== 0; return (neg ? "−" : "") + s.replace(".", ","); };
  /* canevas avec palette de nuit (studio) ; hauteur = fd × largeur (ordinateur) ou fm × largeur (téléphone, largeur < 460 px) */
  X.canvas = function(k, fd, fm, map){ var c = k.canvas(400, {studio:true}); if (map) SFA.studioDark(c, map); D.adapt(c, function(w){ return Math.round(w * (w < 460 ? fm : fd)); }); return c; };
  /* flèche de force avec liseré clair (lisible sur un objet) ; lab = lettre posée près de la pointe, côté o.side (+1 / −1) */
  X.force = function(ctx, x0, y0, x1, y1, col, lab, o){
    o = o || {}; var L = Math.hypot(x1 - x0, y1 - y0); if (!(L >= 2)) return null;
    var w = o.w || 3.4, hs = o.hs || 11;
    if (o.halo !== false) D.arrow(ctx, x0, y0, x1, y1, "rgba(255,255,255,.92)", w + 3.5, hs + 2.5);
    D.arrow(ctx, x0, y0, x1, y1, col, w, hs, o.dash);
    if (!lab) return null;
    var ux = (x1 - x0) / L, uy = (y1 - y0) / L, sd = o.side || 0, gap = o.gap == null ? 12 : o.gap;
    var lx = x1 + ux * gap - uy * sd * (o.perp || 12), ly = y1 + uy * gap + ux * sd * (o.perp || 12);
    if (o.at != null){ lx = x0 + (x1 - x0) * o.at - uy * sd * (o.perp || 14); ly = y0 + (y1 - y0) * o.at + ux * sd * (o.perp || 14); }
    D.T(ctx, lab, lx, ly, {s:o.s || 14, w:800, c:col, halo:"#ffffff", hw:4});
    return [lx, ly];
  };
  /* lettre d'une force posée le long de la flèche (fraction at), décalée de perp px du côté side */
  X.label = function(ctx, x0, y0, x1, y1, col, lab, at, side, perp, size){ var L = Math.hypot(x1 - x0, y1 - y0); if (!(L >= 2)) return; var ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    D.T(ctx, lab, x0 + (x1 - x0) * at - uy * side * perp, y0 + (y1 - y0) * at + ux * side * perp, {s:size || 14, w:800, c:col, halo:"#ffffff", hw:4}); };
  /* place libre pour une étiquette de largeur tw dans la bande [y0, y1] : segs = [[x0, y0, x1, y1], …] et boîtes [[xa, xb]] à éviter ;
     renvoie le bord gauche le plus proche de xPref (à droite d'abord), entre xmin et xmax */
  X.freeX = function(segs, boxes, y0, y1, xPref, tw, xmin, xmax, pad){
    pad = pad == null ? 12 : pad; var iv = (boxes || []).slice();
    segs.forEach(function(q){ var ya = Math.min(q[1], q[3]), yb = Math.max(q[1], q[3]); if (yb < y0 || ya > y1) return;
      function xat(y){ return Math.abs(q[3] - q[1]) < 1e-6 ? q[0] : q[0] + (q[2] - q[0]) * (y - q[1]) / (q[3] - q[1]); }
      var a = Math.abs(q[3] - q[1]) < 1e-6 ? Math.min(q[0], q[2]) : xat(Math.max(ya, y0)), b = Math.abs(q[3] - q[1]) < 1e-6 ? Math.max(q[0], q[2]) : xat(Math.min(yb, y1));
      iv.push([Math.min(a, b) - pad, Math.max(a, b) + pad]); });
    function ok(x){ if (x < xmin || x + tw > xmax) return false; for (var i = 0; i < iv.length; i++) if (x < iv[i][1] && x + tw > iv[i][0]) return false; return true; }
    if (ok(xPref)) return xPref;
    var cand = []; iv.forEach(function(v){ cand.push(v[1], v[0] - tw); }); cand.push(xmin, xmax - tw);
    cand = cand.filter(ok).sort(function(a, b){ return Math.abs(a - xPref) - Math.abs(b - xPref); });
    return cand.length ? cand[0] : null;   /* aucune place libre : à l'appelant de choisir une autre bande */
  };
  /* bloc ombré (centre cx, cy ; tourné de ang, en radians, sens du canevas) */
  X.block = function(ctx, cx, cy, w, h, ang, col, o){
    o = o || {}; ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang || 0);
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    D.rr(ctx, -w / 2, -h / 2, w, h, o.r == null ? 5 : o.r); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, D.shade(col, 0.28)], [1, D.shade(col, -0.18)]]); ctx.fill(); ctx.restore();
    D.rr(ctx, -w / 2 + 0.5, -h / 2 + 0.5, w - 1, h - 1, o.r == null ? 5 : o.r); ctx.strokeStyle = D.shade(col, -0.35); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.28)"; D.rr(ctx, -w / 2 + 4, -h / 2 + 3, w - 8, Math.min(5, h * 0.18), 2); ctx.fill();
    if (o.label) D.T(ctx, o.label, 0, 1, {s:o.ls || 13, w:800, c:"#ffffff"});
    ctx.restore();
  };
  /* sol hachuré (trait épais, hachures en dessous) ; off fait défiler les hachures */
  X.ground = function(ctx, x0, x1, y, off, col){
    var o = ((off || 0) % 14 + 14) % 14; ctx.save(); ctx.strokeStyle = col || "#2b3646"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.beginPath(); ctx.rect(x0, y, x1 - x0, 12); ctx.clip(); ctx.lineWidth = 1.3; ctx.beginPath(); for (var x = x0 - o; x < x1 + 14; x += 14){ ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 10); } ctx.stroke(); ctx.restore();
  };
  /* arc d'angle (angles du canevas, en radians) */
  X.arc = function(ctx, x, y, r, a0, a1, col, w){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.8; ctx.beginPath(); ctx.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke(); ctx.restore(); };
  /* poignées à attraper : list() renvoie [{x, y, r, cur, set(p), end()}] ; onGrab() est appelé à la prise */
  X.drag = function(c, list, onGrab){
    var act = null;
    function hit(p){ var L = list() || [], best = null, bd = 1e9; L.forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d <= (h.r || 24) && d < bd){ bd = d; best = h; } }); return best; }
    c.pointer(function(type, p){
      if (type === "move"){ var h = hit(p); c.cv.style.cursor = h ? (h.cur || "grab") : "default"; return; }
      if (type === "down"){ act = hit(p); if (act){ if (onGrab) onGrab(act); act.set(p); } return; }
      if (type === "drag" && act){ act.set(p); return; }
      if (type === "up"){ if (act && act.end) act.end(); act = null; }
    });
  };
  /* anneau pointillé qui pulse : « tu peux attraper ici » */
  X.grip = function(ctx, x, y, col, t){ var r = 10 + Math.sin((t || 0) * 4) * 1.5; ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.restore(); };
  /* repère de graphe dans (x, y, w, h) : renvoie {X, Y, L, R, T, B} ; o = {x0, x1, y0, y1, sx, sy, xl, yl, dx, dy} */
  X.plot = function(ctx, o){
    var L = o.x + (o.pl || 40), R = o.x + o.w - (o.pr || 12), T = o.y + (o.pt || 26), B = o.y + o.h - (o.pb || 22), i, v;
    var Xf = function(q){ return L + (q - o.x0) / (o.x1 - o.x0) * (R - L); }, Yf = function(q){ return B - (q - o.y0) / (o.y1 - o.y0) * (B - T); };
    ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(120,135,155,.18)"; ctx.beginPath();
    for (v = o.x0 + o.sx; v <= o.x1 + 1e-9; v += o.sx){ ctx.moveTo(Math.round(Xf(v)) + 0.5, T); ctx.lineTo(Math.round(Xf(v)) + 0.5, B); }
    for (v = o.y0 + o.sy; v <= o.y1 + 1e-9; v += o.sy){ ctx.moveTo(L, Math.round(Yf(v)) + 0.5); ctx.lineTo(R, Math.round(Yf(v)) + 0.5); }
    ctx.stroke(); ctx.strokeStyle = "#5b6576"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(L + 0.5, T - 6); ctx.lineTo(L + 0.5, B + 0.5); ctx.lineTo(R + 4, B + 0.5); ctx.stroke(); ctx.restore();
    for (v = o.x0, i = 0; v <= o.x1 + 1e-9; v += o.sx, i++) if (!o.xskip || i % o.xskip === 0) D.T(ctx, X.fx(v, o.dx || 0), Xf(v), B + 11, {s:11, w:700, c:D.MUT});
    for (v = o.y0; v <= o.y1 + 1e-9; v += o.sy) D.T(ctx, X.fx(v, o.dy || 0), L - 6, Yf(v), {s:11, w:700, c:D.MUT, a:"right"});
    if (o.yl) D.T(ctx, o.yl, L + 6, o.y + 12, {s:12, w:800, c:o.yc || D.INK, a:"left"});
    if (o.xl) D.T(ctx, o.xl, R, B - 10, {s:11, w:800, c:D.MUT, a:"right"});
    return {X:Xf, Y:Yf, L:L, R:R, T:T, B:B};
  };
  return X;
})();
SFA.sim({
  id: "p5-c01-somme", ch: "c01", tag: "Vecteurs",
  titre: "Somme de deux forces : la règle du parallélogramme",
  resume: "Deux cordes tirent une caisse posée sur un sol glissant : la résultante se construit bout à bout, et elle est au plus égale à la somme des valeurs.",
  but: "Vue de dessus : deux cordes munies de dynamomètres tirent une caisse posée sur un sol glissant. Regarde la construction : F₂ est recopiée au bout de F₁, et la flèche qui va du départ à l'arrivée est la résultante ΣF = F₁ + F₂. Tire la pointe d'une flèche (ou les curseurs) pour changer une force. Défi : avec des dynamomètres bloqués à 3 N et 4 N, obtiens la résultante demandée.",
  aRetenir: "On additionne les forces comme des vecteurs : bout à bout (F₂ recopiée au bout de F₁), ce qui revient à la diagonale du parallélogramme, ou composante par composante : ΣF<sub>x</sub> = F₁<sub>x</sub> + F₂<sub>x</sub> et ΣF<sub>y</sub> = F₁<sub>y</sub> + F₂<sub>y</sub>. Avec deux forces de valeurs F₁ et F₂ : |F₁ − F₂| ≤ ΣF ≤ F₁ + F₂.",
  piege: "Additionner les valeurs (3 N + 4 N = 7 N) n'est vrai que si les deux cordes sont parallèles et tirent dans le même sens. Si elles sont perpendiculaires, ΣF = 5 N (Pythagore) ; si elles sont opposées, ΣF = 1 N.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 1.0, 1.3, {"#c79a62":"#7a5c3a", "#a87a45":"#5e4529", "s:#8a6233":"#c49a66"});
    var F1C = "#1a5fa8", F2C = "#c8372d", SC = C.S;
    function stop(){ demo.stop(); }
    var mode = k.seg("Mode", [["libre", "Libre"], ["defi", "Défi 3 N + 4 N"]], "libre", function(v){ stop(); if (v === "defi"){ n1.set(3); n2.set(4); } });
    var n1 = k.slider("Valeur de F₁ (dynamomètre bleu)", 0.5, 5, 0.1, 3, "N", stop);
    var d1 = k.slider("Direction de F₁", -180, 180, 1, 20, "°", stop);
    var n2 = k.slider("Valeur de F₂ (dynamomètre rouge)", 0.5, 5, 0.1, 4, "N", stop);
    var d2 = k.slider("Direction de F₂", -180, 180, 1, 110, "°", stop);
    var tg = k.toggle("Construction animée (bout à bout, puis parallélogramme)", true, stop);
    var demo = D.demo(k, function(){ st.dt = 0; st.T = 0; mode.set("libre"); n1.set(3); n2.set(4); d1.set(20); });
    var ro = k.readouts(["F₁ + F₂ (valeurs)", "ΣF (résultante)", "Angle θ entre les cordes", "ΣF<sub>x</sub> ; ΣF<sub>y</sub>", "Direction de ΣF"]);
    var nt = k.note("", "");
    var DEF = [[7, "7 N"], [5, "5 N"], [1, "1 N"], [6, "6 N"], [2.5, "2,5 N"]], di = 0, okCount = 0, lastOk = false;
    k.button("Défi suivant", function(){ stop(); mode.set("defi"); n1.set(3); n2.set(4); di = (di + 1) % DEF.length; lastOk = false; });
    var st = {T:0, dt:0, drag:false, touched:false}, G = {cx:0, cy:0, u:1, tx:0, ty:0};
    function theta(){ return Math.abs(((d2.value - d1.value) % 360 + 540) % 360 - 180); }
    function tipOf(n, d){ var a = d.value * Math.PI / 180; return [G.cx + n.value * G.u * Math.cos(a), G.cy - n.value * G.u * Math.sin(a)]; }
    function setFrom(n, d, p){
      var dx = (p.x - G.cx) / G.u, dy = -(p.y - G.cy) / G.u; if (Math.hypot(dx, dy) < 0.15) return;
      d.set(Math.round(Math.atan2(dy, dx) * 180 / Math.PI)); if (mode.value !== "defi") n.set(Math.round(D.clamp(Math.hypot(dx, dy), 0.5, 5) * 10) / 10);
    }
    X.drag(c, function(){ var a = tipOf(n1, d1), b = tipOf(n2, d2); return [
      {x:a[0], y:a[1], r:26, set:function(p){ setFrom(n1, d1, p); k.redraw(); }, end:function(){ st.drag = false; }},
      {x:b[0], y:b[1], r:26, set:function(p){ setFrom(n2, d2, p); k.redraw(); }, end:function(){ st.drag = false; }}]; },
      function(){ demo.stop(); st.drag = true; st.touched = true; });
    /* dynamomètre posé sur la corde, entre r0 et r1 (px depuis le centre), dans la direction a */
    function dyna(ctx, a, r0, r1, col, val){
      var cx = G.cx, cy = G.cy, ux = Math.cos(a), uy = -Math.sin(a), len = r1 - r0;
      ctx.save(); ctx.translate(cx + ux * r0, cy + uy * r0); ctx.rotate(Math.atan2(uy, ux));
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2;
      D.rr(ctx, 0, -7, len, 14, 6); ctx.fillStyle = D.lin(ctx, 0, -7, 0, 7, [[0, "#f7f9fb"], [0.5, "#dfe5ec"], [1, "#b9c3cf"]]); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; D.rr(ctx, 0.5, -6.5, len - 1, 13, 6); ctx.stroke();
      ctx.strokeStyle = "rgba(19,35,58,.45)"; for (var i = 1; i < 6; i++){ var x = 5 + (len - 10) * i / 6; ctx.beginPath(); ctx.moveTo(x, -6); ctx.lineTo(x, -2); ctx.stroke(); }
      ctx.fillStyle = col; ctx.fillRect(5, -1.5, (len - 10) * D.clamp(val / 5, 0, 1), 3); ctx.restore();
    }
    /* distance du centre de la caisse au bord de la scène, dans la direction (ux, uy) */
    function ray(ux, uy){ var b = G.box, t = 1e9; if (ux > 1e-6) t = Math.min(t, (b[2] - G.cx) / ux); if (ux < -1e-6) t = Math.min(t, (b[0] - G.cx) / ux); if (uy > 1e-6) t = Math.min(t, (b[3] - G.cy) / uy); if (uy < -1e-6) t = Math.min(t, (b[1] - G.cy) / uy); return Math.max(60, t); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, defi = mode.value === "defi", i;
      if (defi && (n1.value !== 3 || n2.value !== 4)){ n1.set(3); n2.set(4); }
      var a1 = d1.value * Math.PI / 180, a2 = d2.value * Math.PI / 180;
      var f1 = [n1.value * Math.cos(a1), n1.value * Math.sin(a1)], f2 = [n2.value * Math.cos(a2), n2.value * Math.sin(a2)], R = [f1[0] + f2[0], f1[1] + f2[1]], nr = Math.hypot(R[0], R[1]), th = theta();
      var sum = n1.value + n2.value, dif = Math.abs(n1.value - n2.value);
      c.clear(); D.paper(ctx, W, H);
      /* ---- carte du haut : valeur de ΣF et jauge |F₁ − F₂| ≤ ΣF ≤ F₁ + F₂ ---- */
      var hh = 92; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "ΣF = " + X.fx(nr, 1) + " N", 26, 34, {s:mob ? 22 : 24, w:800, a:"left", c:SC});
      D.T(ctx, th < 0.5 ? "cordes parallèles : ΣF = F₁ + F₂" : Math.abs(th - 180) < 0.5 ? "cordes opposées : ΣF = |F₁ − F₂|" : "ΣF est au plus égale à la somme F₁ + F₂ = " + X.fx(sum, 1) + " N", 26, 57, {s:12, w:600, a:"left", c:D.MUT});
      D.T(ctx, "θ = " + X.fx(th, 0) + "°", W - 26, 34, {s:mob ? 14 : 15, w:800, a:"right", c:"#b45309"});
      var gx0 = 26, gx1 = W - 26, gy = 74, GX = function(v){ return gx0 + (gx1 - gx0) * v / sum; };
      ctx.fillStyle = "#e6eaf0"; D.rr(ctx, gx0, gy - 3, gx1 - gx0, 6, 3); ctx.fill();
      ctx.fillStyle = "rgba(15,122,92,.28)"; D.rr(ctx, GX(dif), gy - 3, GX(sum) - GX(dif), 6, 3); ctx.fill();
      ctx.fillStyle = "#5f6b7a"; ctx.fillRect(GX(dif) - 1, gy - 6, 2, 12); ctx.fillRect(GX(sum) - 2, gy - 6, 2, 12);
      if (defi){ ctx.fillStyle = "#d08a1e"; ctx.fillRect(GX(Math.min(sum, DEF[di][0])) - 1.5, gy - 8, 3, 16); }
      D.ball(ctx, GX(nr), gy, 6, SC);
      D.T(ctx, "min |F₁ − F₂| = " + X.fx(dif, 1) + " N", gx0, gy + 13, {s:11, w:700, a:"left", c:D.MUT});
      D.T(ctx, "max F₁ + F₂ = " + X.fx(sum, 1) + " N", gx1, gy + 13, {s:11, w:700, a:"right", c:D.MUT});
      /* ---- scène vue de dessus ---- */
      var sy0 = 10 + hh + 8, sy1 = H - 10;
      var Rs = Math.min(W / 2 - 12, (sy1 - sy0) / 2 - 4), scx = W / 2, scy = (sy0 + sy1) / 2;
      G.u = 0.9 * (Rs - 40) / Math.max(sum / 2, 2.6);
      /* la caisse se place pour que la construction (parallélogramme) soit centrée ; elle ne bouge pas pendant qu'on tire */
      G.tx = scx - R[0] * G.u / 2; G.ty = scy + R[1] * G.u / 2;
      if (G.cx === 0 || G.W !== W || G.H !== H){ G.cx = G.tx; G.cy = G.ty; G.W = W; G.H = H; }
      G.box = [14, sy0 + 6, W - 14, sy1 - 6];
      var stepN = G.u < 15 ? 2 : 1, gs = G.u * stepN;
      ctx.save(); ctx.strokeStyle = "rgba(26,95,168,.07)"; ctx.lineWidth = 1; ctx.beginPath();
      for (var gxx = G.cx - Math.floor((G.cx - 10) / gs) * gs; gxx < W - 10; gxx += gs){ ctx.moveTo(Math.round(gxx) + 0.5, sy0); ctx.lineTo(Math.round(gxx) + 0.5, sy1); }
      for (var gyy = G.cy - Math.floor((G.cy - sy0) / gs) * gs; gyy < sy1; gyy += gs){ ctx.moveTo(10, Math.round(gyy) + 0.5); ctx.lineTo(W - 10, Math.round(gyy) + 0.5); }
      ctx.stroke(); ctx.restore();
      D.T(ctx, "1 carreau = " + stepN + " N", W - 14, sy1 - 8, {s:11, w:700, a:"right", c:D.MUT});
      var P0 = [G.cx, G.cy], t1 = [G.cx + f1[0] * G.u, G.cy - f1[1] * G.u], t2 = [G.cx + f2[0] * G.u, G.cy - f2[1] * G.u], tr = [G.cx + R[0] * G.u, G.cy - R[1] * G.u];
      /* phases de la construction (cycle de 8 s) ; pendant qu'on tire une flèche : construction finie */
      var ph = (!tg.value || st.drag) ? 99 : st.T % 8;
      var mv = D.ease((ph - 0.6) / 1.4), par = D.ease((ph - 2.4) / 0.8);
      /* cordes, dynamomètres (personnes hors du cadre) */
      var dtags = [];
      [[a1, n1.value, F1C], [a2, n2.value, F2C]].forEach(function(q, qi){
        var ux = Math.cos(q[0]), uy = -Math.sin(q[0]), r1 = ray(ux, uy), r0 = r1 - 34;
        D.line(ctx, [[G.cx, G.cy], [G.cx + ux * r0, G.cy + uy * r0]], "#b08a5a", 2.4);
        dyna(ctx, q[0], r0, r1 - 6, q[2], q[1]);
        ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(G.cx + ux * (r1 - 2), G.cy + uy * (r1 - 2), 4, 0, 6.2832); ctx.stroke();
        var pxs = uy, pys = -ux; if (pys > 0.01 || (Math.abs(pys) <= 0.01 && pxs < 0)){ pxs = -pxs; pys = -pys; }
        var lx = D.clamp(G.cx + ux * (r0 + 14) + pxs * 19, 40, W - 40), ly = D.clamp(G.cy + uy * (r0 + 14) + pys * 19, sy0 + 10, sy1 - 22);
        dtags.forEach(function(o){ if (Math.abs(o[0] - lx) < 52 && Math.abs(o[1] - ly) < 22){ var nx2 = D.clamp(G.cx + ux * (r0 + 14) - pxs * 19, 40, W - 40), ny2 = D.clamp(G.cy + uy * (r0 + 14) - pys * 19, sy0 + 10, sy1 - 22);
          if (Math.abs(o[0] - nx2) < 52 && Math.abs(o[1] - ny2) < 22){ nx2 = D.clamp(o[0] - ux * 60, 40, W - 40); ny2 = D.clamp(o[1] - uy * 60, sy0 + 10, sy1 - 22); if (Math.abs(o[0] - nx2) < 52 && Math.abs(o[1] - ny2) < 22) ny2 = o[1] + (o[1] < sy1 - 50 ? 24 : -24); }
          lx = nx2; ly = ny2; } });
        dtags.push([lx, ly]); G.dt = dtags;
        D.tag(ctx, X.fx(q[1], 1) + " N", lx, ly, {s:11, c:q[2]});
      });
      /* caisse vue de dessus, et ses « fantômes » quand elle part selon ΣF */
      var cs = Math.min(0.3 * Rs, 74);
      function crate(x, y, al){ ctx.save(); ctx.globalAlpha = al;
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; D.rr(ctx, x - cs / 2, y - cs / 2, cs, cs, 7); ctx.fillStyle = D.lin(ctx, x - cs / 2, y - cs / 2, x + cs / 2, y + cs / 2, [[0, "#d6ad78"], [1, "#b88a52"]]); ctx.fill(); ctx.restore();
        ctx.strokeStyle = "#8a6233"; ctx.lineWidth = 1.4; D.rr(ctx, x - cs / 2 + 0.5, y - cs / 2 + 0.5, cs - 1, cs - 1, 7); ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255,.22)"; D.rr(ctx, x - cs / 2 + 5, y - cs / 2 + 4, cs - 10, 6, 3); ctx.fill();
        ctx.restore(); }
      if (!D.dk(ctx) && tg.value && !st.drag && ph > 5 && ph < 7.8 && nr > 0.05){ var tt = (ph - 4.2) / 2.8; for (i = 3; i >= 1; i--){ var s = tt * tt * Math.min(Rs * 0.5, nr * G.u * 0.8) * i / 3; crate(G.cx + R[0] / nr * s, G.cy - R[1] / nr * s, 0.16); } }
      crate(G.cx, G.cy, 1);
      /* construction : copie de F₂ au bout de F₁, puis ΣF ; ensuite copie de F₁ au bout de F₂ (parallélogramme) */
      if (tg.value){
        if (par > 0){ ctx.save(); ctx.globalAlpha = 0.12 * par; ctx.fillStyle = SC; ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(t1[0], t1[1]); ctx.lineTo(tr[0], tr[1]); ctx.lineTo(t2[0], t2[1]); ctx.closePath(); ctx.fill(); ctx.restore();
          ctx.save(); ctx.globalAlpha = par; X.force(ctx, t2[0], t2[1], tr[0], tr[1], D.rgba(F1C, 0.6), "", {w:2.8, hs:12, dash:[7, 5], halo:false}); ctx.restore(); }
        if (ph > 0.6){ var ox = t1[0] - P0[0], oy = t1[1] - P0[1]; X.force(ctx, P0[0] + ox * mv, P0[1] + oy * mv, t2[0] + ox * mv, t2[1] + oy * mv, D.rgba(F2C, 0.65), "", {w:2.8, hs:12, dash:[7, 5], halo:false}); }
      }
      function side(a, b){ var L = Math.hypot(a[0], a[1]) || 1, px = -a[1] / L, py = a[0] / L; return (px * b[0] + py * b[1]) > 0 ? -1 : 1; }
      var v1 = [t1[0] - P0[0], t1[1] - P0[1]], v2 = [t2[0] - P0[0], t2[1] - P0[1]];
      G.sl = null;
      var par0 = th < 4, oxp = 0, oyp = 0; if (par0){ var Lm = Math.hypot(t1[0] - P0[0], t1[1] - P0[1]) || 1; oxp = -(t1[1] - P0[1]) / Lm * 4; oyp = (t1[0] - P0[0]) / Lm * 4; }
      var s1 = par0 ? 1 : side(v1, v2), s2 = par0 ? -1 : side(v2, v1), at1 = 0.66, at2 = 0.66;
      X.force(ctx, P0[0] + oxp, P0[1] + oyp, t1[0] + oxp, t1[1] + oyp, F1C, "", {w:5, hs:15});
      X.force(ctx, P0[0] - oxp, P0[1] - oyp, t2[0] - oxp, t2[1] - oyp, F2C, "", {w:5, hs:15});
      if (nr > 0.05){ X.force(ctx, P0[0], P0[1], tr[0], tr[1], SC, "", {w:6.5, hs:18});
        var ru = [(tr[0] - P0[0]) / (nr * G.u), (tr[1] - P0[1]) / (nr * G.u)], slx = tr[0] + ru[0] * 20, sly = tr[1] + ru[1] * 20, bad = slx < 26 || slx > W - 26 || sly < sy0 + 12 || sly > sy1 - 12;
        [a1, a2].forEach(function(aa){ var cu = [Math.cos(aa), -Math.sin(aa)], dx = slx - G.cx, dy = sly - G.cy, along = dx * cu[0] + dy * cu[1], perp = Math.abs(dx * cu[1] - dy * cu[0]); if (along > ray(cu[0], cu[1]) - 70 && perp < 28) bad = true; });
        (G.dt || []).forEach(function(o){ if (Math.abs(o[0] - slx) < 50 && Math.abs(o[1] - sly) < 24) bad = true; });
        if (th > 176) bad = true;
        if (bad){ var sd = par0 ? 1 : th > 176 ? -(R[0] * f2[0] + R[1] * f2[1] > 0 ? s2 : s1) : -side([tr[0] - P0[0], tr[1] - P0[1]], v1); slx = P0[0] + (tr[0] - P0[0]) * 0.86 - ru[1] * 24 * sd; sly = P0[1] + (tr[1] - P0[1]) * 0.86 + ru[0] * 24 * sd; }
        function tagHit(x, y){ return (G.dt || []).some(function(o){ return Math.abs(o[0] - x) < 48 && Math.abs(o[1] - y) < 24; }) || (!demo.on && !st.touched && x < 230 && y > sy1 - 36); }
        if (tagHit(slx, sly)){ var alt = [[0.86, -1], [0.55, 1], [0.55, -1], [0.3, 1], [0.3, -1]]; for (var qa = 0; qa < alt.length; qa++){ var sd2 = (bad ? 1 : 1) * alt[qa][1], x2 = P0[0] + (tr[0] - P0[0]) * alt[qa][0] - ru[1] * 24 * sd2, y2 = P0[1] + (tr[1] - P0[1]) * alt[qa][0] + ru[0] * 24 * sd2; if (!tagHit(x2, y2)){ slx = x2; sly = y2; break; } } }
        G.sl = [slx, sly];
        D.T(ctx, "ΣF", D.clamp(slx, 26, W - 26), D.clamp(sly, sy0 + 12, sy1 - 12), {s:18, w:800, c:SC, halo:"#ffffff", hw:4}); }
      /* lettres F₁ et F₂ : à mi-longueur, du côté opposé à l'autre force (de part et d'autre si elles sont parallèles) */
      if (!par0 && th > 176){ at1 = 0.6; at2 = 0.6; }
      function hitTag(x, y){ return (G.dt || []).some(function(o){ return Math.abs(o[0] - x) < 44 && Math.abs(o[1] - y) < 22; }) || (G.sl && Math.abs(G.sl[0] - x) < 30 && Math.abs(G.sl[1] - y) < 22); }
      function lab(t, col, lb, at, sd){ var L = Math.hypot(t[0] - P0[0], t[1] - P0[1]); if (L < 2) return; var ux = (t[0] - P0[0]) / L, uy = (t[1] - P0[1]) / L, tries = [[at, sd], [0.42, sd], [at, -sd], [0.42, -sd]];
        for (var q = 0; q < tries.length; q++){ var x = P0[0] + (t[0] - P0[0]) * tries[q][0] - uy * tries[q][1] * 19, y = P0[1] + (t[1] - P0[1]) * tries[q][0] + ux * tries[q][1] * 19; if (!hitTag(x, y) || q === tries.length - 1){ X.label(ctx, P0[0], P0[1], t[0], t[1], col, lb, tries[q][0], tries[q][1], 19, 18); return; } } }
      lab(t1, F1C, "F₁", at1, s1); lab(t2, F2C, "F₂", at2, s2);
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(P0[0], P0[1], 4, 0, 6.2832); ctx.fill();
      if (!demo.on && !st.touched){ X.grip(ctx, t1[0], t1[1], F1C, st.T); X.grip(ctx, t2[0], t2[1], F2C, st.T); }
      if (!demo.on && !st.touched && !defi) D.tag(ctx, "tire la pointe d'une flèche", 16, sy1 - 14, {s:11, a:"left", c:D.MUT});
      /* lectures */
      ro.set(0, X.fx(sum, 1) + " N"); ro.set(1, X.fx(nr, 2) + " N"); ro.set(2, X.fx(th, 0) + " °");
      ro.set(3, X.fx(R[0], 2) + " ; " + X.fx(R[1], 2) + " N"); ro.set(4, nr < 0.01 ? "—" : X.fx(Math.atan2(R[1], R[0]) * 180 / Math.PI, 0) + " °");
      if (defi){
        var ok = Math.abs(nr - DEF[di][0]) <= 0.06;
        if (ok && !lastOk) okCount++; lastOk = ok;
        var th0 = Math.acos(D.clamp((DEF[di][0] * DEF[di][0] - 25) / 24, -1, 1)) * 180 / Math.PI;
        nt.set("<b>Défi " + (di + 1) + "/5 · ΣF = " + DEF[di][1] + "</b> avec 3 N et 4 N. " + (ok ? "Réussi : θ = " + X.fx(th, 0) + " ° (calcul : cos θ = (ΣF² − 3² − 4²)/(2·3·4), θ = " + X.fx(th0, 0) + " °). " + okCount + " défi(s) réussi(s)." : "Pour l'instant ΣF = " + X.fx(nr, 2) + " N : tourne une corde."), ok ? "ok" : "");
      } else if (nr < 0.05) nt.set("ΣF = 0 : les deux tractions se compensent, la caisse reste immobile.", "ok");
      else if (th < 0.5) nt.set("Cordes parallèles et de même sens : ici seulement, ΣF = F₁ + F₂ = " + X.fx(nr, 1) + " N.", "ok");
      else if (Math.abs(th - 90) < 0.5) nt.set("Cordes perpendiculaires : ΣF = √(F₁² + F₂²) = " + X.fx(nr, 2) + " N (Pythagore).", "ok");
      else nt.set("Les cordes tirent avec " + X.fx(sum, 1) + " N en tout, mais la résultante ne vaut que ΣF = " + X.fx(nr, 2) + " N : les tractions se compensent en partie sur le côté. La caisse part selon ΣF.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (!st.drag){ var e = Math.min(1, dt * 3); G.cx += (G.tx - G.cx) * e; G.cy += (G.ty - G.cy) * e; }
      if (demo.on){ st.dt += dt; d2.set(Math.round(110 - 60 * Math.sin(2 * Math.PI * st.dt / 16))); }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c01-incline", ch: "c01", tag: "Décomposition",
  titre: "Le poids sur un plan incliné",
  resume: "Angle du plan → composantes parallèle et perpendiculaire du poids ; fil tendu, le bloc tient ; fil coupé, il glisse.",
  but: "Un bloc est posé sur un plan incliné sans frottement. Son poids P se décompose en P∥ (le long de la pente) et P⊥ (vers le plan). Fil tendu, la tension T compense P∥ et la réaction N compense P⊥ : le bloc tient. Coupe le fil : plus rien ne compense P∥, le bloc glisse. Fais varier l'angle α (curseur, ou tire le sommet du plan) et la masse.",
  aRetenir: "Sur un plan incliné d'angle α : P∥ = P·sin α (le long de la pente) et P⊥ = P·cos α (perpendiculaire au plan), avec P = m·g. Le poids lui-même ne change pas. La réaction du plan compense P⊥ : N = P·cos α. Sans frottement ni fil, il reste P∥ : le bloc glisse avec a = g·sin α.",
  piege: "Ne confonds pas sin et cos : l'angle α du plan se retrouve entre le poids et la perpendiculaire au plan, donc P⊥ = P·cos α. À 0°, tout le poids appuie (P⊥ = P) ; plus le plan est raide, plus P∥ grandit et P⊥ diminue.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 0.98, 1.5);
    function stop(){ demo.stop(); }
    var a = k.slider("Angle α du plan", 0, 80, 1, 30, "°", function(){ stop(); rearm(); });
    var m = k.slider("Masse m", 1, 10, 0.5, 5, "kg", stop);
    var fil = k.seg("Fil qui retient le bloc", [["tendu", "Fil tendu"], ["coupe", "Fil coupé"]], "tendu", function(v){ stop(); if (v === "coupe") cut(); else rearm(); });
    var demo = D.demo(k, function(){ st.dt = 0; rearm(); });
    var ro = k.readouts(["Poids P = m·g", "P∥ = P·sin α", "P⊥ = P·cos α", "Contrôle : √(P∥² + P⊥²)", "Fil coupé : a = g·sin α"]);
    var dfi = 0, defis = [["la composante P∥ vaut la moitié du poids", "par"], ["la composante P⊥ vaut la moitié du poids", "perp"], ["P∥ et P⊥ sont égales", "egal"]];
    var tgt = k.note("", "");
    k.button("Nouveau défi", function(){ stop(); dfi = (dfi + 1) % defis.length; });
    /* st.ph : "tenu" (fil en place), "glisse", "sol" (arrivé à plat au pied du plan) ; st.s : distance glissée (m) sur une pente de 3 m */
    var st = {T:0, dt:0, ph:"tenu", w:0, s:0, v:0, cutT:9, ft:0, touched:false}, G = {bx:0, by:0, x:0, y:0, smax:1, a:0};
    var LS = 3, SLOW = 1 / 3;
    function rearm(){ st.ph = "tenu"; st.w = 0; st.s = 0; st.v = 0; st.ft = 0; }
    function cut(){ st.ph = "glisse"; st.s = 0; st.v = 0; st.cutT = 0; st.ft = 0; }
    X.drag(c, function(){ return [{x:G.x, y:G.y, r:28, cur:"ns-resize", set:function(p){ a.set(Math.round(D.clamp(Math.atan2(G.by - p.y, Math.max(1, p.x - G.bx)) * 180 / Math.PI, 0, 80))); rearm(); k.redraw(); }}]; }, function(){ demo.stop(); st.touched = true; });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, dark = D.dk(ctx), al = a.value * Math.PI / 180, g = X.g, P = m.value * g, Ppar = P * Math.sin(al), Pper = P * Math.cos(al), cutv = fil.value === "coupe", i;
      c.clear(); D.paper(ctx, W, H);
      /* ---- carte du haut ---- */
      var hh = mob ? 66 : 60; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, st.ph === "sol" && cutv ? "au sol : P = N = " + X.fx(P, 1) + " N" : "P∥ = P·sin α = " + X.fx(Ppar, 1) + " N", 26, 10 + hh * 0.38, {s:mob ? 19 : 23, w:800, a:"left", c:C.P});
      var sub = !cutv ? "fil tendu : T compense P∥ et N compense P⊥" : a.value === 0 ? "plan horizontal : P∥ = 0, rien ne glisse" : st.ph === "sol" ? "le bloc est arrêté au pied du plan : ΣF = 0" : (mob ? "rien ne compense P∥ : a = g·sin α = " : "fil coupé : rien ne compense P∥, a = g·sin α = ") + X.fx(g * Math.sin(al), 2) + " m/s²" + (mob ? "" : " (ralenti ×3)");
      D.T(ctx, sub, 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:D.MUT});
      if (!mob) D.T(ctx, "m = " + X.fx(m.value, 1) + " kg", W - 26, 10 + hh * 0.38, {s:14, w:800, a:"right", c:D.INK});
      /* ---- géométrie : pied du plan à gauche (place pour le bloc arrivé au sol), sommet en haut à droite ---- */
      var card = !dark, bw = mob ? 76 : 100, bh = mob ? 50 : 64, Lp = mob ? 104 : 136, sc = Lp / P, Lpa = Ppar * sc, Lpe = Pper * sc;
      var top = 10 + hh + (card && mob ? 62 : 16), by = H - (Lp - bh / 2 + 30), bx = bw + 34, Lx0 = W - 22 - bx, Hav = by - top - 26;
      var Hh = Lx0 * Math.tan(al), Lx = Lx0; if (Hh > Hav){ Hh = Hav; Lx = Hav / Math.tan(al); } if (a.value === 0){ Hh = 0; Lx = Lx0; }
      var sl = Math.hypot(Lx, Hh), ux = Lx / sl, uy = -Hh / sl, nx = uy, ny = -ux, pxm = sl / LS, ang = Math.atan2(uy, ux);
      var S0 = Math.max(0.2 * LS, Math.min(0.72 * LS, LS - (bw / 2 + Lpa + 30) / pxm, Hh > 1 ? (by - top - 22 - Math.cos(al) * Lpe - bh) / (Math.sin(al) * pxm) : LS)), sBot = (bw / 2 + 2) / pxm;
      G.bx = bx; G.by = by; G.x = bx + Lx; G.y = by - Hh; G.smax = Math.max(0, S0 - sBot); G.a = g * Math.sin(al);
      /* sol : bande claire sous la ligne hachurée (les flèches peuvent y descendre) */
      ctx.fillStyle = D.lin(ctx, 0, by, 0, H, [[0, "#eef1f5"], [1, "#ffffff"]]); ctx.fillRect(10, by, W - 20, H - by - 10);
      X.ground(ctx, 10, W - 10, by, 0);
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + Lx, by); ctx.lineTo(bx + Lx, by - Hh); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, 0, by - Hh, 0, by, [[0, "#eef1f5"], [1, "#d5dce6"]]); ctx.fill(); ctx.strokeStyle = C.wedgeEdge; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
      if (Hh > 22){ ctx.strokeStyle = "#8793a3"; ctx.lineWidth = 1.2; ctx.strokeRect(bx + Lx - 12, by - 12, 12, 12); }
      X.arc(ctx, bx, by, 50, -al, 0, "#b45309", 2.2);
      /* position du bloc : sur la pente, ou posé à plat au pied */
      function onSlope(sp){ var x0 = bx + ux * sp * pxm, y0 = by + uy * sp * pxm; return [x0, y0, x0 + nx * bh / 2, y0 + ny * bh / 2]; }
      var sPos = S0 - Math.min(st.s, G.smax), q = onSlope(sPos), cx0 = q[0], cy0 = q[1], cx = q[2], cy = q[3], bang = ang, flat = 0;
      if (st.ph === "sol"){ flat = D.ease(st.ft / 0.3); var qb = onSlope(sBot), fx = bx - bw / 2 - 8, fy = by - bh / 2;
        cx = D.lerp(qb[2], fx, flat); cy = D.lerp(qb[3], fy, flat); bang = D.lerp(ang, 0, flat); cx0 = D.lerp(qb[0], fx, flat); cy0 = D.lerp(qb[1], by, flat); }
      /* traînée : 5 positions à intervalles de temps égaux, posées sur la pente */
      if (cutv && st.ph !== "tenu" && G.a > 0){ var Tsl = Math.sqrt(2 * G.smax / G.a);
        for (i = 0; i < 5; i++){ var sk = 0.5 * G.a * Math.pow(i * Tsl / 5, 2); if (sk > Math.min(st.s, G.smax) - 0.02) break; var qk = onSlope(S0 - sk); ctx.save(); ctx.globalAlpha = 0.2; X.block(ctx, qk[2], qk[3], bw, bh, ang, "#3f6fc6"); ctx.restore(); } }
      /* fil : du bloc au piton du sommet ; quand on le coupe, petit éclair et deux bouts qui se rétractent */
      var peg = [bx + Lx + nx * 4, by - Hh + ny * 4], bf = [cx + ux * bw / 2, cy + uy * bw / 2];
      ctx.fillStyle = "#5f6b7a"; ctx.beginPath(); ctx.arc(peg[0], peg[1], 4.5, 0, 6.2832); ctx.fill();
      if (st.ph === "tenu") D.line(ctx, [bf, [peg[0] + nx * (bh / 2 - 4) - ux * 2, peg[1] + ny * (bh / 2 - 4) - uy * 2], peg], "#4b5563", 2);
      else if (a.value > 0){ var r = D.clamp(1 - st.cutT / 0.45, 0, 1), L1 = 18 + 30 * r;
        D.line(ctx, [peg, [peg[0] - ux * L1 + nx * (8 + 10 * (1 - r)), peg[1] - uy * L1 + ny * (8 + 10 * (1 - r))]], "#4b5563", 2);
        if (r > 0 && st.ph === "glisse") D.line(ctx, [bf, [bf[0] + ux * 30 * r + nx * 6 * (1 - r), bf[1] + uy * 30 * r + ny * 6 * (1 - r)]], "#4b5563", 2);
        if (st.cutT < 0.35){ var fl = 1 - st.cutT / 0.35, mid = [(peg[0] + bf[0]) / 2 + nx * bh * 0.4, (peg[1] + bf[1]) / 2 + ny * bh * 0.4]; ctx.save(); ctx.globalAlpha = fl; ctx.strokeStyle = "#e8590c"; ctx.lineWidth = 3.5; ctx.lineCap = "round"; ctx.beginPath();
          for (var j = 0; j < 8; j++){ var aa = j * Math.PI / 4, r0 = 6, r1 = 16 + 12 * (1 - fl); ctx.moveTo(mid[0] + Math.cos(aa) * r0, mid[1] + Math.sin(aa) * r0); ctx.lineTo(mid[0] + Math.cos(aa) * r1, mid[1] + Math.sin(aa) * r1); } ctx.stroke(); ctx.restore(); } }
      X.block(ctx, cx, cy, bw, bh, bang, "#3f6fc6");
      /* vecteurs (une seule échelle) */
      var eu = [Math.cos(bang), Math.sin(bang)], en = [Math.sin(bang), -Math.cos(bang)], Pa = flat > 0.5 ? 0 : Lpa, Pe = flat > 0.5 ? Lp : Lpe;
      if (flat > 0.5){
        /* au sol : P (depuis le centre) et N (depuis le contact), même échelle ; lettres sur le côté */
        var Lg = Lp;
        X.force(ctx, cx + 10, cy, cx + 10, cy + Lg, C.P, "", {w:4.4, hs:14});
        X.force(ctx, cx - 10, by, cx - 10, by - Lg, C.N, "", {w:4.4, hs:14});
        D.T(ctx, "P", cx + 26, cy + Lg - 12, {s:17, w:800, c:C.P, a:"left", halo:"#ffffff", hw:4});
        D.T(ctx, "N", cx - 10, by - Lg - 14, {s:17, w:800, c:C.N, halo:"#ffffff", hw:4});
      } else {
        var ex = cx - ux * Lpa, ey = cy - uy * Lpa, qx = cx - nx * Lpe, qy = cy - ny * Lpe, sliding = cutv && st.ph === "glisse" && Lpa > 2;
        D.line(ctx, [[ex, ey], [cx, cy + Lp], [qx, qy]], "rgba(200,55,45,.4)", 1.3, [4, 4]);
        X.force(ctx, cx, cy, qx, qy, "rgba(200,55,45,.7)", "", {w:2.6, hs:11, dash:[7, 4], halo:false});
        if (sliding || cutv) X.force(ctx, cx, cy, ex, ey, C.P, "", {w:3.6, hs:14, dash:[9, 5]});
        else X.force(ctx, cx, cy, ex, ey, "rgba(200,55,45,.75)", "", {w:2.6, hs:11, dash:[7, 4], halo:false});
        X.force(ctx, cx, cy, cx, cy + Lp, C.P, "P", a.value > 55 ? {w:4.4, hs:14, side:-1, perp:16, at:0.72, s:17} : {w:4.4, hs:14, gap:15, s:17});
        var steep = a.value > 55; if (Lpa > bw / 2 + 10) D.T(ctx, "P∥", ex - ux * (steep ? 6 : 18) + nx * (steep ? 26 : 10), ey - uy * (steep ? 6 : 18) + ny * (steep ? 26 : 10), {s:cutv ? 18 : 15, w:800, c:C.P, halo:"#ffffff", hw:4});
        if (Lpe > bh / 2 + 22) X.label(ctx, cx, cy, qx, qy, C.P, "P⊥", 0.9, a.value < 24 ? -1 : 1, 17, 14);
        X.force(ctx, cx0, cy0, cx0 + nx * Lpe, cy0 + ny * Lpe, C.N, Lpe > bh * 0.7 ? "N" : "", {w:4.4, hs:14, gap:14, s:17});
        if (!cutv && Lpa > 2) X.force(ctx, cx + ux * bw / 2, cy + uy * bw / 2, cx + ux * (bw / 2 + Lpa), cy + uy * (bw / 2 + Lpa), C.F, "T", {w:4.2, hs:13, side:-1, perp:6, s:17});
      }
      /* étiquette α = … sous le sol, là où aucune flèche ne passe */
      var alab = "α = " + X.fx(a.value, 0) + "°", atw = D.tw(ctx, alab, 15, 800), segsA = [[cx, cy, cx, cy + Lp + 18]];
      if (flat <= 0.5) segsA.push([cx, cy, cx - nx * Lpe, cy - ny * Lpe], [cx, cy, cx - ux * Lpa, cy - uy * Lpa], [cx - ux * Lpa, cy - uy * Lpa, cx, cy + Lp], [cx - nx * Lpe, cy - ny * Lpe, cx, cy + Lp]);
      else segsA.push([cx + 10, cy, cx + 10, cy + Lp], [cx + 20, cy + Lp - 22, cx + 44, cy + Lp - 2]);
      var aly = by + 26, alx = null; for (var yb = by + 26; yb < H - 14 && alx == null; yb += 22){ alx = X.freeX(segsA, [], yb - 11, yb + 11, bx + 10, atw, 16, W - 16, 10); aly = yb; }
      if (alx != null) D.T(ctx, alab, alx, aly, {s:15, w:800, c:"#b45309", halo:"#ffffff", a:"left"});
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(cx, cy, 3.4, 0, 6.2832); ctx.fill();
      if (!demo.on && !st.touched) X.grip(ctx, G.x, G.y, "#b45309", st.T);
      /* ---- carte de la décomposition (retirée en studio) ---- */
      var rows = [["P = m·g", X.fx(P, 1) + " N"], ["P∥ = P·sin α", X.fx(Ppar, 1) + " N"], ["P⊥ = P·cos α", X.fx(Pper, 1) + " N"], [cutv ? "N = P⊥" : "T = P∥ · N = P⊥", ""]];
      /* carte « décomposition » (ordinateur) : coin haut gauche ou haut droit, celui qu'aucune flèche ni le bloc ne traverse */
      function pickCard(kw, kh){
        var segsC = [[cx0, cy0, cx0 + nx * Lpe, cy0 + ny * Lpe - 22], [cx - bw * 0.7, cy - bh * 0.7, cx + bw * 0.7, cy + bh * 0.7], [cx + bw * 0.7, cy - bh * 0.7, cx - bw * 0.7, cy + bh * 0.7], [bx + Lx - 30, by - Hh - 20, bx + Lx + 10, by - Hh + 10]];
        if (!cutv) segsC.push([cx, cy, cx + ux * (bw / 2 + Lpa + 20), cy + uy * (bw / 2 + Lpa + 20) - 20]);
        function hit(x){ var b = [x, top, x + kw, top + kh]; return segsC.some(function(q){ var x0 = q[0], y0 = q[1], x1 = q[2], y1 = q[3], t0 = 0, t1 = 1, dx = x1 - x0, dy = y1 - y0, pp = [-dx, dx, -dy, dy], qq = [x0 - b[0], b[2] - x0, y0 - b[1], b[3] - y0];
          for (var i = 0; i < 4; i++){ if (pp[i] === 0){ if (qq[i] < 0) return false; } else { var t = qq[i] / pp[i]; if (pp[i] < 0){ if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; } } } return true; }); }
        var L = 12, Rr = W - kw - 12, pref = G.card === "R" ? [Rr, L] : [L, Rr];
        for (var i = 0; i < 2; i++) if (!hit(pref[i])){ G.card = pref[i] === L ? "L" : "R"; return pref[i]; }
        return null;
      }
      if (card && mob){ var kx = 10, ky = 10 + hh + 8, kw = W - 20, kh = 40; D.card(ctx, kx, ky, kw, kh, {fill:"rgba(255,255,255,.94)"});
        [["P = ", P], ["P∥ = ", Ppar], ["P⊥ = ", Pper]].forEach(function(r, i){ var x = kx + 10 + i * (kw - 20) / 3; D.T(ctx, r[0] + X.fx(r[1], 1) + " N", x, ky + kh / 2, {s:12, w:800, a:"left", c:i ? C.P : D.INK}); }); }
      else if (card && pickCard(160, 124) != null){ var kw2 = 160, ky2 = top, kx2 = pickCard(kw2, 124); D.card(ctx, kx2, ky2, kw2, 124, {fill:"rgba(255,255,255,.94)"});
        D.T(ctx, "décomposition de P", kx2 + 10, ky2 + 15, {s:11, w:800, a:"left", c:D.MUT});
        rows.forEach(function(r, i){ var y = ky2 + 37 + i * 22; D.T(ctx, r[0], kx2 + 10, y, {s:i === 3 ? 11 : 12, w:800, a:"left", c:i === 3 ? C.N : C.P}); if (r[1]) D.T(ctx, r[1], kx2 + kw2 - 10, y, {s:12, w:800, a:"right", c:D.INK}); }); }
      /* lectures */
      ro.set(0, X.fx(P, 1) + " N"); ro.set(1, X.fx(Ppar, 1) + " N"); ro.set(2, X.fx(Pper, 1) + " N"); ro.set(3, X.fx(Math.hypot(Ppar, Pper), 1) + " N"); ro.set(4, X.fx(g * Math.sin(al), 2) + " m/s²");
      var d = defis[dfi], ok = d[1] === "par" ? Math.abs(Math.sin(al) - 0.5) < 0.01 : d[1] === "perp" ? Math.abs(Math.cos(al) - 0.5) < 0.01 : Math.abs(Math.sin(al) - Math.cos(al)) < 0.015;
      tgt.set("<b>Défi " + (dfi + 1) + "/3.</b> Règle l'angle pour que " + d[0] + ". " + (ok ? "Réussi : α = " + X.fx(a.value, 0) + " °. Retrouve-le par le calcul avec sin α ou cos α." : "Pas encore."), ok ? "ok" : "");
    }
    k.draw(render);
    var ANG = [30, 50, 20, 40, 60];
    var lp = k.loop(function(dt){
      st.T += dt; st.cutT += dt;
      if (demo.on){
        st.dt += dt; var cyc = Math.floor(st.dt / 8), t = st.dt % 8, tg = ANG[cyc % ANG.length], pv = ANG[(cyc + ANG.length - 1) % ANG.length];
        if (t < 1.6){ a.set(Math.round(D.lerp(pv, tg, D.ease(t / 1.6)))); if (fil.value !== "tendu") fil.set("tendu"); if (st.ph !== "tenu") rearm(); }
        else if (t >= 3.4 && fil.value !== "coupe"){ fil.set("coupe"); cut(); }
      }
      if (fil.value === "tendu"){ if (st.ph !== "tenu") rearm(); }
      else if (a.value > 0){
        if (st.ph === "tenu"){ st.w += dt; if (st.w > 0.6) cut(); }
        else if (st.ph === "glisse"){ var h = dt * SLOW; st.v += G.a * h; st.s += st.v * h; if (st.s >= G.smax){ st.s = G.smax; st.ph = "sol"; st.ft = 0; } }
        else { st.ft += dt; if (!demo.on && st.ft > 1.6) rearm(); }
      }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c01-remorqueurs", ch: "c01", tag: "Application",
  titre: "Deux remorqueurs tirent un cargo",
  resume: "Angle des câbles → force résultante et direction du cargo.",
  but: "Règle les forces et les angles des deux remorqueurs (ou attrape un remorqueur pour changer l'angle de son câble). Le cargo avance réellement dans la direction de la résultante R. Défi : fais avancer le cargo tout droit (composante latérale nulle) avec une résultante d'au moins 120 kN.",
  aRetenir: "Seule la composante des forces dans le sens du déplacement fait avancer le cargo ; les composantes latérales se compensent, ou le font dévier. Plus l'angle entre les câbles est grand, plus on gaspille de force.",
  piege: "Deux remorqueurs de 100 kN ne donnent pas 200 kN de traction vers l'avant, sauf si les câbles sont parallèles : R = 2·F·cos(θ) pour deux forces égales à ±θ de l'axe.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.72});
    if (c.W < 470){ c.ratio = 1.0; c.resize(); }
    var f1 = k.slider("Force du remorqueur 1", 0, 100, 5, 70, "kN");
    var t1 = k.slider("Angle du câble 1 (à gauche de l'axe)", 0, 80, 1, 30, "°");
    var f2 = k.slider("Force du remorqueur 2", 0, 100, 5, 70, "kN");
    var t2 = k.slider("Angle du câble 2 (à droite de l'axe)", 0, 80, 1, 30, "°");
    var cp = k.toggle("Composantes (avant / latérale)", true);
    var ro = k.readouts(["Avant (Rx)", "Latéral (Ry)", "‖R‖", "F₁ + F₂", "Part utile Rx/(F₁+F₂)"]);
    var nt = k.note("", "");
    var st = {x: 0, z: 0, t: 0, yaw: 0, pitch: 1.0, path: []};
    var BOW = 19, LC = 26, SC = 0.17;   /* proue (m), longueur des câbles (m), échelle des flèches : 1 kN ↔ 0,17 m */
    function forces(){
      var a1 = t1.value * Math.PI / 180, a2 = t2.value * Math.PI / 180, F1 = f1.value, F2 = f2.value;
      return {a1: a1, a2: a2, F1: F1, F2: F2, rx: F1 * Math.cos(a1) + F2 * Math.cos(a2), ry: F1 * Math.sin(a1) - F2 * Math.sin(a2)};   /* ry > 0 : vers le remorqueur 1 */
    }
    var lp = k.loop(function(dt){
      var r = forces(), K = 0.02;   /* vitesse de croisière ∝ R (frottement de l'eau, modèle simplifié) : 100 kN → 2 m/s */
      st.t += dt; st.x += r.rx * K * dt; st.z += -r.ry * K * dt;
      if (!st.path.length || Math.hypot(st.x - st.path[st.path.length - 1][0], st.z - st.path[st.path.length - 1][1]) > 1.5){ st.path.push([st.x, st.z]); if (st.path.length > 60) st.path.shift(); }
      k.redraw();
    });
    lp.play();
    k.button("↺ Recentrer le cargo", function(){ st.x = 0; st.z = 0; st.path = []; });
    /* souris : attraper un remorqueur règle l'angle de son câble ; ailleurs, on tourne la vue */
    var drag = null, cam0 = null;
    function tugPos(side, ang){ var a = ang * Math.PI / 180; return [st.x + BOW + LC * Math.cos(a), 0.6, st.z + side * LC * Math.sin(a)]; }
    c.pointer(function(type, q){
      if (!cam0) return;
      if (type === "down"){
        drag = null;
        [[1, t1, -1], [2, t2, 1]].forEach(function(T){ var p = cam0.p(tugPos(T[2], T[1].value)); if (Math.hypot(p.x - q.x, p.y - q.y) < 34) drag = {tug: T}; });
        if (!drag) drag = {orbit: true, x: q.x, y: q.y, yaw: st.yaw, pitch: st.pitch};
      } else if (type === "drag" && drag){
        if (drag.tug){ var best = 0, bd = 1e9; for (var a = 0; a <= 80; a++){ var p = cam0.p(tugPos(drag.tug[2], a)), d = Math.hypot(p.x - q.x, p.y - q.y); if (d < bd){ bd = d; best = a; } } drag.tug[1].set(best); }
        else { st.yaw = drag.yaw - (q.x - drag.x) * 0.008; st.pitch = Math.max(0.35, Math.min(1.35, drag.pitch + (q.y - drag.y) * 0.006)); }
        k.redraw();
      } else if (type === "up") drag = null;
    });
    c.cv.style.touchAction = "none";
    /* coque vue de dessus (contour), extrudée de la ligne de flottaison au pont */
    function hull(sc, cx, cz, len, beam, hgt, col, deck, ang){
      var ca = Math.cos(ang || 0), sa = Math.sin(ang || 0), o = [];
      var shape = [[-0.5, -0.42], [0.3, -0.5], [0.42, -0.36], [0.5, 0], [0.42, 0.36], [0.3, 0.5], [-0.5, 0.42], [-0.52, 0]];
      shape.forEach(function(p){ var x = p[0] * len, z = p[1] * beam; o.push([cx + x * ca - z * sa, cz + x * sa + z * ca]); });
      for (var i = 0; i < o.length; i++){ var p0 = o[i], p1 = o[(i + 1) % o.length]; sc.poly([[p0[0], 0, p0[1]], [p1[0], 0, p1[1]], [p1[0], hgt, p1[1]], [p0[0], hgt, p0[1]]], col); }
      sc.poly(o.map(function(p){ return [p[0], hgt, p[1]]; }), deck, {bias: 0.3});
      return function(x, z){ return [cx + x * ca - z * sa, cz + x * sa + z * ca]; };
    }
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, r = forces(), small = c.W < 470, X = st.x, Z = st.z;
      var cam = {yaw: st.yaw, pitch: st.pitch, dist: small ? 98 : 128, target: [X + (small ? 19 : 17), 0, Z], focal: Math.min(c.W * 1.45, c.H * 2.05), cx: c.W / 2, cy: c.H * 0.5};
      var C0 = new P5d.Cam(cam); cam0 = C0;
      ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, c.H, [[0, "#2f6f9e"], [1, "#4f93c2"]]); ctx.fillRect(0, 0, c.W, c.H);
      var hz = C0.p([X, 0, Z - 3000]).y; if (hz > 0){ ctx.fillStyle = "#cfe3f3"; ctx.fillRect(0, 0, c.W, hz); }
      /* 1. eau : crêtes de vagues fixes dans l'eau (elles défilent quand le convoi avance) */
      var W1 = P5d.scene(c, cam), gx0 = Math.floor((X - 90) / 14), gz0 = Math.floor((Z - 70) / 10);
      for (var gx = gx0; gx < gx0 + 15; gx++) for (var gz = gz0; gz < gz0 + 15; gz++){
        var hsh = Math.sin(gx * 12.9898 + gz * 78.233) * 43758.5, fr = hsh - Math.floor(hsh), wx = gx * 14 + fr * 9, wz = gz * 10 + fr * 5, ph = Math.sin(st.t * 1.6 + fr * 6.28);
        W1.tube([wx, 0, wz], [wx + 3 + 1.5 * ph, 0, wz + 0.6], 0.35, "#d8ecf8", {plain: true, alpha: 0.45 + 0.25 * ph});
      }
      W1.draw();
      /* 2. sillages (dans la direction opposée au mouvement) */
      var W2 = P5d.scene(c, cam), Rn = Math.hypot(r.rx, r.ry);
      if (st.path.length > 1){ for (var i = 1; i < st.path.length; i++){ var p0 = st.path[i - 1], p1 = st.path[i], al = i / st.path.length; W2.tube([p0[0] - 18, 0, p0[1]], [p1[0] - 18, 0, p1[1]], 7 * (0.4 + 0.6 * al), "#eaf6fd", {plain: true, alpha: 0.35 * al}); } }
      W2.draw();
      /* 3. navires, câbles, forces */
      var sc = P5d.scene(c, cam);
      var H = hull(sc, X, Z, 40, 9, 2.6, "#a9302a", "#5b6573");
      /* conteneurs */
      var CC = ["#2f7fd1", "#e07a1f", "#24775a", "#c43a7a", "#f4c542", "#6236c4", "#0e7f96"];
      for (var row = 0; row < 6; row++) for (var col = 0; col < 3; col++) for (var lev = 0; lev < 2; lev++){ var n = (row * 3 + col * 5 + lev * 2) % CC.length; sc.box([X - 9 + row * 4.4, 2.6 + 1.25 + lev * 2.5, Z - 2.8 + col * 2.8], [2.1, 1.2, 1.3], CC[n]); }
      /* passerelle et cheminée à la poupe */
      sc.box([X - 16.5, 6.5, Z], [2.2, 3.9, 3.6], ["#f4f6f8", "#e3e7ed", "#f4f6f8", "#e3e7ed", "#ffffff", null]);
      sc.box([X - 15.6, 9.2, Z], [1.35, 0.5, 3.65], "#26364f");
      sc.box([X - 18, 11.5, Z], [0.9, 1.4, 0.9], ["#c0321d", "#c0321d", "#c0321d", "#c0321d", "#1f2329", null]);
      var bow = [X + BOW, 2.8, Z];
      /* remorqueurs, orientés selon leur câble */
      [[r.a1, -1, r.F1, pal.acc, "1"], [r.a2, 1, r.F2, pal.red, "2"]].forEach(function(T){
        var tp = tugPos(T[1], T[0] * 180 / Math.PI), ang = T[1] * T[0];
        var hh = hull(sc, tp[0] + 4 * Math.cos(T[0]), tp[2] + T[1] * 4 * Math.sin(T[0]), 11, 4.2, 1.6, T[3], "#3b4250", ang);
        var cab = hh(0.5, 0); sc.box([cab[0], 2.8, cab[1]], [1.6, 1.2, 1.4], ["#ffffff", "#e3e7ed", "#ffffff", "#e3e7ed", "#d0d6de", null], {ry: -ang});
        var fu = hh(-1.6, 0); sc.box([fu[0], 4.3, fu[1]], [0.45, 0.6, 0.45], "#1f2329", {ry: -ang});
        /* remous de l'hélice, derrière le remorqueur */
        var pr = hh(-7.5 - 1.5 * Math.sin(st.t * 3), 0); sc.ball([pr[0], 0.05, pr[1]], 1.6 + T[2] / 60, "#ffffff", {alpha: 0.35});
        sc.tube(bow, [tp[0], 1.6, tp[2]], 0.25, "#3b3328", {plain: true});
        sc.label([tp[0] + 5 * Math.cos(T[0]), 6, tp[2] + T[1] * 5 * Math.sin(T[0])], "Remorqueur " + T[4] + " · " + S.fmt(T[2], 0) + " kN", T[3], {size: 11});
      });
      /* forces au point d'attache (dessinées au-dessus du pont) */
      var fy = 4, o = [bow[0], fy, bow[2]];
      function V(fx, fz){ return [o[0] + fx * SC, fy, o[2] + fz * SC]; }
      var F1v = [r.F1 * Math.cos(r.a1), -r.F1 * Math.sin(r.a1)], F2v = [r.F2 * Math.cos(r.a2), r.F2 * Math.sin(r.a2)];
      if (cp.value){
        var D = function(a, b, col, lab){ var A = C0.p(a), B = C0.p(b); sc.add(-9e5, function(cx){ cx.save(); cx.strokeStyle = col; cx.lineWidth = 2.6; cx.setLineDash([6, 4]); cx.beginPath(); cx.moveTo(A.x, A.y); cx.lineTo(B.x, B.y); cx.stroke(); cx.restore(); }); if (lab) sc.label(b, lab, col, {size: 11, dx: 0, dy: 0}); };
        if (r.F1 > 0){ D(V(F1v[0], 0), V(F1v[0], F1v[1]), "rgba(31,75,158,.7)"); D(o, V(0, F1v[1]), pal.acc, "F₁y = " + S.fmt(r.F1 * Math.sin(r.a1), 0)); }
        if (r.F2 > 0){ D(V(F2v[0], 0), V(F2v[0], F2v[1]), "rgba(192,50,29,.7)"); D(o, V(0, F2v[1]), pal.red, "F₂y = " + S.fmt(r.F2 * Math.sin(r.a2), 0)); }
      }
      if (r.F1 > 0) sc.arrow(o, V(F1v[0], F1v[1]), pal.acc, "F₁", {w: 4});
      if (r.F2 > 0) sc.arrow(o, V(F2v[0], F2v[1]), pal.red, "F₂", {w: 4});
      if (Rn > 0.5) sc.arrow(o, V(r.rx, -r.ry), pal.green, "R", {w: 5.5, size: 13});
      sc.draw();
      /* tableau de bord */
      var straight = Math.abs(r.ry) <= 2, okD = r.rx >= 120 && straight;
      P5d.card(c, 10, 10, okD ? "Défi réussi : tout droit, R ≥ 120 kN" : straight ? "Le cargo va tout droit" : "Le cargo dérive vers le remorqueur " + (r.ry > 0 ? "1" : "2"),
        ["R = " + S.fmt(Rn, 1) + " kN · avant Rx = " + S.fmt(r.rx, 1) + " kN", "latéral : F₁y − F₂y = " + S.fmt(r.ry, 1) + " kN"], okD ? pal.green : straight ? pal.acc : pal.amber, {size: small ? 10.5 : 11.5});
      S.draw.text(c, "100 kN ↔ " + S.fmt(100 * SC, 0) + " m sur l'eau", c.W - 10, c.H - 28, {align: "right", size: 10.5, color: "#e8f2fa", weight: 700});
      S.draw.text(c, small ? "Glisse un remorqueur ou la vue" : "Attrape un remorqueur pour changer son angle · glisse ailleurs pour tourner la vue", c.W - 10, c.H - 12, {align: "right", size: 10.5, color: "rgba(232,242,250,.8)", weight: 600});
      var nr = Rn;
      ro.set(0, S.fmt(r.rx, 1) + " kN"); ro.set(1, S.fmt(r.ry, 1) + " kN"); ro.set(2, S.fmt(nr, 1) + " kN"); ro.set(3, S.fmt(r.F1 + r.F2, 0) + " kN");
      ro.set(4, r.F1 + r.F2 > 0 ? S.fmt(100 * r.rx / (r.F1 + r.F2), 0) + " %" : "—");
      if (okD) nt.set("Réussi : le cargo avance droit avec " + S.fmt(r.rx, 1) + " kN vers l'avant (latéral = " + S.fmt(r.ry, 1) + " kN).", "ok");
      else if (!straight) nt.set("Le cargo dévie vers le " + (r.ry > 0 ? "remorqueur 1 (à gauche)" : "remorqueur 2 (à droite)") + " : composante latérale " + S.fmt(Math.abs(r.ry), 1) + " kN. Compense en changeant une force ou un angle.", "warn");
      else nt.set("Le cargo va droit mais Rx = " + S.fmt(r.rx, 1) + " kN : il en faut au moins 120. Augmente les forces ou rapproche les câbles de l'axe.", "");
    });
  }
});

SFA.sim({
  id: "p5-c01-cables", ch: "c01", tag: "Pour aller plus loin",
  titre: "Pourquoi un câble ne peut jamais être tendu à l'horizontale",
  resume: "Une lanterne au milieu d'un câble entre deux poteaux : plus on tend le câble, plus la tension explose, jusqu'à la rupture.",
  but: "Écarte les poteaux (glisse le poteau de droite) ou tire la lanterne vers le haut : le câble s'aplatit et l'angle α diminue. Surveille la tension sur le graphe. Défi : tends le câble au maximum (angle le plus petit) sans le rompre.",
  aRetenir: "À l'équilibre, les deux tensions et le poids se compensent : 2·T·sin α = m·g, donc T = m·g / (2·sin α). Quand α → 0, sin α → 0 et T devient immense : un câble parfaitement horizontal est impossible avec une charge au milieu.",
  piege: "La tension n'est pas égale à la moitié du poids : elle ne vaut m·g/2 que si les câbles sont verticaux (α = 90°). Plus le câble est tendu, plus chaque moitié porte… et c'est la composante horizontale T·cos α qui grandit.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.66}), g = k.canvas(190);
    var al = k.slider("Angle α de chaque moitié avec l'horizontale", 2, 80, 0.5, 25, "°", function(){ chk(); });
    var m = k.slider("Masse de la lanterne", 2, 60, 1, 20, "kg", function(){ chk(); });
    var lim = k.slider("Résistance maximale du câble", 0.2, 3, 0.1, 1, "kN", function(){ chk(); });
    var ro = k.readouts(["Poids P = m·g", "Tension T dans chaque moitié", "Composante verticale T·sin α", "Composante horizontale T·cos α", "Angle minimal permis"]);
    var nt = k.note("", "");
    var brk = null, best = null;
    var lp = k.loop(function(dt){ if (!brk){ lp.pause(); return; } brk.t += dt; if (brk.t > 2.2) lp.pause(); k.redraw(); });
    function val(){ var A = al.value * Math.PI / 180, W = m.value * P5.g, T = W / (2 * Math.sin(A)), Tm = lim.value * 1000, r = W / (2 * Tm); return {A: A, W: W, T: T, Tm: Tm, amin: r <= 1 ? Math.asin(r) * 180 / Math.PI : null}; }
    function chk(){ var v = val(); if (v.T > v.Tm){ if (!brk){ brk = {t: 0}; lp.play(); } } else brk = null; }
    k.button("Remplacer le câble (α = 30°)", function(){ al.set(30); brk = null; });
    var Gm = {}, gx = null;
    /* poignées : poteau de droite (horizontal) et lanterne (vertical) */
    P5x.drag(c, k, function(){ return [
      {x: Gm.xr, y: Gm.top - 6, r: 34, set: function(px){ var hs = P5.clamp(px - Gm.mx, Gm.l * Math.cos(80 * Math.PI / 180), Gm.l * Math.cos(2 * Math.PI / 180)); al.set(Math.round(Math.acos(hs / Gm.l) * 360 / Math.PI) / 2); chk(); }},
      {x: Gm.mx, y: Gm.ly + 18, r: 34, set: function(px, py){ var sag = P5.clamp(py - 18 - Gm.top, Gm.l * Math.sin(2 * Math.PI / 180), Gm.l * Math.sin(80 * Math.PI / 180)); al.set(Math.round(Math.asin(sag / Gm.l) * 360 / Math.PI) / 2); chk(); }}]; });
    P5x.drag(g, k, function(){ if (!gx) return null; var v = val(); return [{x: gx.X(al.value), y: gx.Y(Math.min(v.T / 1000, gx.y1)), r: 30, set: function(px){ al.set(Math.round(P5.clamp(gx.ix(px), 2, 80) * 2) / 2); chk(); }}]; });
    function lantern(ctx, x, y, s, lit){
      ctx.save(); ctx.translate(x, y);
      if (lit){ var gl = ctx.createRadialGradient(0, 22 * s, 2, 0, 22 * s, 46 * s); gl.addColorStop(0, "rgba(255,214,110,.55)"); gl.addColorStop(1, "rgba(255,214,110,0)"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(0, 22 * s, 46 * s, 0, 7); ctx.fill(); }
      ctx.fillStyle = "#2c3a4e"; ctx.beginPath(); ctx.moveTo(-4 * s, 0); ctx.lineTo(4 * s, 0); ctx.lineTo(12 * s, 9 * s); ctx.lineTo(-12 * s, 9 * s); ctx.closePath(); ctx.fill();
      ctx.fillStyle = lit ? "#ffe39a" : "#cfd6df"; ctx.beginPath(); ctx.moveTo(-10 * s, 9 * s); ctx.lineTo(10 * s, 9 * s); ctx.lineTo(7 * s, 30 * s); ctx.lineTo(-7 * s, 30 * s); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#2c3a4e"; ctx.lineWidth = 2 * s; ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 9 * s); ctx.lineTo(0, 30 * s); ctx.stroke();
      ctx.fillStyle = "#2c3a4e"; ctx.fillRect(-8 * s, 30 * s, 16 * s, 4 * s); ctx.restore();
    }
    function pole(ctx, x, top, base){
      ctx.fillStyle = P5x.lin(ctx, x - 5, 0, x + 5, 0, [[0, "#6b7685"], [0.5, "#aab4c3"], [1, "#5b6676"]]); ctx.fillRect(x - 5, top - 16, 10, base - top + 16);
      ctx.fillStyle = "#4b5563"; ctx.fillRect(x - 9, base - 6, 18, 6); ctx.beginPath(); ctx.arc(x, top - 16, 6, 0, 7); ctx.fill();
    }
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H, v = val(), broke = v.T > v.Tm;
      var top = 46, base = H - 14, l = Math.min(W * 0.44, (base - top - 60) / Math.sin(80 * Math.PI / 180));
      var mx = W / 2, hs = l * Math.cos(v.A), sag = l * Math.sin(v.A), xl = mx - hs, xr = mx + hs, ly = top + sag;
      Gm = {mx: mx, xr: xr, top: top, l: l, ly: ly};
      /* rue au crépuscule */
      ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, H, [[0, "#2b3a63"], [0.7, "#5a6a96"], [1, "#8d97b5"]]); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#3b4669"; for (var b = 0; b < 7; b++){ var bw = W / 7, bh = 40 + (b * 37 % 50); ctx.fillRect(b * bw, base - bh, bw - 4, bh); }
      ctx.fillStyle = "rgba(255,220,140,.5)"; for (b = 0; b < 7; b++) for (var wy = 0; wy < 2; wy++) ctx.fillRect(b * W / 7 + 8 + (b % 2) * 10, base - 30 - wy * 16, 6, 8);
      ctx.fillStyle = "#59617a"; ctx.fillRect(0, base, W, H - base);
      pole(ctx, xl, top, base); pole(ctx, xr, top, base);
      /* couleur du câble selon la charge T/Tmax */
      var q = Math.min(1, v.T / v.Tm), col = q < 0.6 ? "#9fe0b8" : q < 0.9 ? "#ffcf6e" : "#ff7a6b";
      var fall = 0;
      if (broke && brk){
        var t = Math.min(brk.t, 2.2), yF = ly + 0.5 * 900 * t * t; fall = Math.min(yF, base - 34) - ly;
        /* deux bouts de câble qui pendent */
        var sw = Math.sin(brk.t * 6) * Math.exp(-brk.t * 1.5) * 18;
        ctx.strokeStyle = "#ff7a6b"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(xl, top); ctx.quadraticCurveTo(xl + hs * 0.3, top + 40, xl + 10 + sw, top + Math.min(l * 0.9, base - top - 10)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(xr, top); ctx.lineTo(mx + 6, ly + fall); ctx.stroke();
        lantern(ctx, mx, ly + fall, Math.max(0.9, W / 480), false);
        if (fall >= base - 34 - ly - 1){ ctx.fillStyle = "rgba(255,240,200,.9)"; for (var s = 0; s < 8; s++){ ctx.beginPath(); ctx.arc(mx - 22 + s * 6, base - 3 - (s % 3) * 3, 2, 0, 7); ctx.fill(); } }
        P5x.banner(c, "RUPTURE : T = " + S.fmt(v.T / 1000, 2) + " kN > " + S.fmt(lim.value, 1) + " kN", pal.red, 20);
      } else {
        ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(xl, top); ctx.lineTo(mx, ly); ctx.lineTo(xr, top); ctx.stroke();
        lantern(ctx, mx, ly, Math.max(0.9, W / 480), true);
        /* tensions et décomposition, au point d'accroche */
        var sc = Math.min(95, 36 + 55 * q), Lx = sc * Math.cos(v.A), Ly = sc * Math.sin(v.A);
        P5.vec(c, mx, ly, mx - Lx, ly - Ly, "#ffffff", "T", {w: 2.8});
        P5.vec(c, mx, ly, mx + Lx, ly - Ly, "#ffffff", "T", {w: 2.8});
        S.draw.line(c, mx + Lx, ly, mx + Lx, ly - Ly, "#ffcf6e", 1.6, [3, 3]); S.draw.line(c, mx, ly, mx + Lx, ly, "#ffcf6e", 1.6, [3, 3]);
        S.draw.line(c, xl, top, xl + 44, top, "rgba(255,255,255,.5)", 1, [3, 3]);
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(xl, top, 34, 0, v.A); ctx.stroke();
        S.draw.text(c, "α", xl + 44 * Math.cos(v.A / 2), top + 44 * Math.sin(v.A / 2) + 3, {color: "#fff", size: 13});
        P5x.handle(c, mx, ly + 18, "#ffcf6e", 7, false);
        P5x.handle(c, xr, top - 6, "#ffcf6e", 7, false);
        P5x.tag(c, "T = " + S.fmt(v.T / 1000, 2) + " kN (" + S.fmt(100 * q, 0) + " % de la limite)", mx, ly + 56, q < 0.6 ? pal.green : q < 0.9 ? pal.amber : pal.red, {size: 11.5, fill: "rgba(255,255,255,.94)"});
      }
      P5x.hint(c, "Glisse le poteau de droite ou la lanterne", {color: "#eef2f8", size: 11, y: H - 7});
      /* graphe T(α) */
      g.clear();
      var ymax = Math.max(lim.value * 1.8, v.W / 1000 * 1.2);
      gx = S.draw.axes(g, {x0: 0, x1: 80, y0: 0, y1: ymax, xl: "α (°)", yl: "T (kN)", stepX: 10, l: 46});
      S.draw.area(g, gx, function(){ return ymax; }, 0, 80, pal.red, 0.07, lim.value);
      S.draw.line(g, gx.X(0), gx.Y(lim.value), gx.X(80), gx.Y(lim.value), pal.red, 1.8, [6, 4]);
      P5x.tag(g, "rupture au-dessus de " + S.fmt(lim.value, 1) + " kN", gx.X(79), gx.Y(lim.value) - 12, pal.red, {align: "right", size: 11});
      S.draw.line(g, gx.X(0), gx.Y(v.W / 2000), gx.X(80), gx.Y(v.W / 2000), pal.grey, 1.2, [3, 3]);
      P5x.tag(g, "m·g/2", gx.X(62), gx.Y(v.W / 2000) - 11, "#4b5868", {size: 11});
      S.draw.fn(g, gx, function(x){ return v.W / (2 * Math.sin(Math.max(x, 0.5) * Math.PI / 180)) / 1000; }, pal.acc, 3);
      if (v.amin !== null){ S.draw.line(g, gx.X(v.amin), gx.Y(0), gx.X(v.amin), gx.Y(lim.value), pal.amber, 1.4, [3, 3]); P5x.tag(g, "α min", gx.X(v.amin) + 4, gx.Y(0) - 12, pal.amber, {align: "left", size: 11}); }
      P5x.handle(g, gx.X(al.value), gx.Y(Math.min(v.T / 1000, ymax)), broke ? pal.red : pal.green, 7);
      P5x.hint(g, "Glisse le point le long de la courbe", {x: g.W - 10, y: 12, align: "right", size: 11});
      ro.set(0, S.fmt(v.W, 0) + " N"); ro.set(1, S.fmt(v.T, 0) + " N"); ro.set(2, S.fmt(v.T * Math.sin(v.A), 0) + " N (= P/2)"); ro.set(3, S.fmt(v.T * Math.cos(v.A), 0) + " N");
      ro.set(4, v.amin === null ? "aucun" : S.fmt(v.amin, 1) + " °");
      if (v.amin === null) nt.set("Même avec des câbles verticaux, chaque moitié porterait " + S.fmt(v.W / 2, 0) + " N, plus que les " + S.fmt(v.Tm, 0) + " N permis : ce câble est trop faible pour cette lanterne. Choisis un câble plus résistant.", "warn");
      else if (broke) nt.set("Rupture : à α = " + S.fmt(al.value, 1) + " °, T = m·g/(2 sin α) = " + S.fmt(v.T, 0) + " N. Il faut α ≥ " + S.fmt(v.amin, 1) + " ° (sin α ≥ m·g / (2·T max)). Remonte l'angle ou remplace le câble.", "warn");
      else {
        var gap = al.value - v.amin;
        if (gap <= 1){ best = best === null ? al.value : Math.min(best, al.value); nt.set("<b>Défi réussi</b> : α = " + S.fmt(al.value, 1) + " °, à moins de 1 ° de l'angle minimal " + S.fmt(v.amin, 1) + " °. La tension vaut " + S.fmt(100 * v.T / v.Tm, 0) + " % de la limite.", "ok"); }
        else nt.set("<b>Défi</b> : tends le câble au maximum sans le rompre (à moins de 1 ° de l'angle minimal). Ici α = " + S.fmt(al.value, 1) + " °, encore " + S.fmt(gap, 1) + " ° de marge ; T = " + S.fmt(v.T, 0) + " N.", "");
      }
    });
  }
});
