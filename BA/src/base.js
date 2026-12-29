/* aides de dessin des simulations de biologie refaites en vague 7 (29/12/2026) : style « labo épuré » et « schéma 2D », nuit comprise (mode studio) ; chargées ici, servies à tous les chapitres */
var BIOX = window.BIOX = (function(){
  var X = {}, FNT = "Mulish, system-ui, sans-serif";
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e"; X.OTX = "#a85a00";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + FNT; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  X.u = function(t, a, b){ return X.clamp((t - a) / (b - a), 0, 1); };
  X.inBox = function(R, p, m){ m = m || 0; return !!R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  /* cadre logique de hauteur VH : largeur bornée à [335 ; 600]. Sous 335 px on réduit l'ensemble, au-delà de 600 px on centre.
     begin() renvoie la largeur logique, end() referme, pt(p) convertit la position du pointeur */
  X.view = function(c, VH){
    var v = {sc:1, ox:0, W:335, H:VH};
    function dims(w){ v.sc = Math.min(1, w / 335); v.W = Math.min(600, w / v.sc); v.ox = (w / v.sc - v.W) / 2; return Math.round(VH * v.sc); }
    Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return dims(w) / w; }}); c.resize();
    v.begin = function(){ var ctx = c.ctx; dims(c.W); c.clear(); X.bg(ctx, c.W, c.H, 24); ctx.save(); ctx.scale(v.sc, v.sc); ctx.translate(v.ox, 0); return v.W; };
    v.end = function(){ c.ctx.restore(); };
    v.pt = function(p){ return {x:p.x / v.sc - v.ox, y:p.y / v.sc}; };
    return v; };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m) return [+m[1], +m[2], +m[3]]; var n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.rgba = function(h, a){ var q = hex(h); return "rgba(" + q[0] + "," + q[1] + "," + q[2] + "," + a + ")"; };
  X.shade = function(h, f){ return "rgb(" + hex(h).map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  /* mode studio : dk dit si la palette de nuit est active ; raw dessine sans traduction des couleurs ; nt = couleur traduite, à employer dans raw */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.nt = function(ctx, col){ return X.dk(ctx) ? SFA.night(col, "f") : col; };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)"};
  X.bg = function(ctx, W, H, s){ var i, dk = X.dk(ctx); if (dk) ctx.clearRect(0, 0, W, H); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H); }
    X.raw(ctx, function(){ ctx.strokeStyle = dk ? X.N.grid : "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = s; i < W; i += s){ ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, i + 0.5); ctx.lineTo(W, i + 0.5); } ctx.stroke(); }); };
  X.card = function(ctx, x, y, w, h, r){ var dk = X.dk(ctx); r = r || 12;
    X.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.12)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; } X.rr(ctx, x, y, w, h, r); ctx.fillStyle = dk ? X.N.card : "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? X.N.edge : "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); }); };
  X.halo = function(ctx){ return X.dk(ctx) ? X.N.card : "rgba(255,255,255,.95)"; };
  X.line = function(ctx, P, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  X.disc = function(ctx, x, y, r, col){ if (r <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* point d'une courbe, poignée à glisser : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ X.raw(ctx, function(){ X.disc(ctx, x, y, r || 6.5, "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  /* textes : indices « p_{12} », exposants « 10^{4} », écrits avec les vrais chiffres de la police, abaissés ou surélevés */
  var KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : [m[2], 2]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
    if (o.halo) X.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo === true ? X.halo(ctx) : o.halo; pass(1); }); ctx.fillStyle = o.c || X.INK; pass(0); ctx.restore(); return tw; };
  /* la plus longue version qui tient dans la largeur mx (de la plus longue à la plus courte) */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (X.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte ajusté : version la plus longue possible, puis corps réduit jusqu'à 12,2 */
  X.fit = function(ctx, L, x, y, mx, o){ o = o || {}; var s = o.s || 13, t = X.pick(ctx, L, s, o.w || 700, mx), q = {}, k; for (k in o) q[k] = o[k]; while (s > 12.2 && X.tw(ctx, t, s, o.w || 700) > mx) s -= 0.2; q.s = s; return X.T(ctx, t, x, y, q); };
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += X.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, w){ var tw = X.segW(ctx, P, s, w), x0 = a === "right" ? x - tw : a === "center" ? x - tw / 2 : x; P.forEach(function(p){ x0 += X.T(ctx, p[0], x0, y, {s:s, w:w || 800, a:"left", c:p[1]}); }); return tw; };
  /* pastille : fond clair cerclé (ou bg plein) */
  X.tagW = function(ctx, t, s){ return X.tw(ctx, t, s || 12.5, 800) + 16; };
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12.5, w = X.tagW(ctx, t, s), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, col = o.c || X.INK;
    X.raw(ctx, function(){ X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || (X.dk(ctx) ? X.N.tag : "rgba(255,255,255,.95)"); ctx.fill(); }); if (!o.bg){ ctx.strokeStyle = col; ctx.lineWidth = 1.2; X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke(); }
    if (o.bg) X.raw(ctx, function(){ X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:"#ffffff", a:"left"}); }); else X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:col, a:"left"}); return w; };
  /* bandeau du haut : grande valeur (segments [texte, couleur]), phrase, pastille à droite (chip.t : un texte, ou plusieurs du plus long au plus court) ; al estompe la valeur et la phrase, pas la pastille : si la place manque, c'est alors l'ancienne valeur qui s'efface */
  X.head = function(ctx, W, big, small, chip, al){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left"}); ctx.restore(); };
  /* formule en ligne. Morceaux : "texte" ou ["texte", couleur] ; {f:[haut, bas]} fraction avec barre ; {p:[morceaux], e:"12"} parenthèses et exposant ; {q:[morceaux]} racine carrée ; {l:"n → ∞"} limite. y = axe des barres de fraction */
  function eqGo(ctx, L, x, y, s, col, on){ var x0 = x; (Array.isArray(L) ? L : [L]).forEach(function(q){
      if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; if (on) X.T(ctx, t, x, y, {s:s, w:800, c:c, a:"left"}); x += X.tw(ctx, t, s, 800); return; }
      var cc = q.c || col, w, a, b, g, i0;
      if (q.f){ a = eqGo(ctx, q.f[0], 0, 0, s, cc, 0); b = eqGo(ctx, q.f[1], 0, 0, s, cc, 0); w = Math.max(a, b) + 5; g = s * 0.64;
        if (on){ eqGo(ctx, q.f[0], x + 1 + (w - a) / 2, y - g - 0.5, s, cc, 1); eqGo(ctx, q.f[1], x + 1 + (w - b) / 2, y + g + 1.5, s, cc, 1); X.line(ctx, [[x + 2, y], [x + w, y]], cc, Math.max(1.3, s * 0.1)); } x += w + 2; return; }
      if (q.l){ a = X.tw(ctx, "lim", s, 800); g = Math.max(12.2, s * 0.72); b = X.tw(ctx, q.l, g, 700); w = Math.max(a, b); if (on){ X.T(ctx, "lim", x + w / 2, y, {s:s, w:800, c:cc}); X.T(ctx, q.l, x + w / 2, y + s * 0.98, {s:g, w:700, c:cc}); } x += w + 5; return; }   /* limite : « lim », et dessous « n → ∞ » */
      var tall = q.tall || (q.p || q.q).some(function(z){ return z && z.f; }), h = s * (tall ? 1.28 : 0.66);
      if (q.p){ a = eqGo(ctx, q.p, 0, 0, s, cc, 0); i0 = s * 0.42;
        if (on){ ctx.save(); ctx.strokeStyle = cc; ctx.lineWidth = Math.max(1.4, s * 0.12); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + i0, y - h); ctx.quadraticCurveTo(x - i0 * 0.1, y, x + i0, y + h); ctx.moveTo(x + i0 + a + 3, y - h); ctx.quadraticCurveTo(x + i0 * 2.1 + a + 3, y, x + i0 + a + 3, y + h); ctx.stroke(); ctx.restore(); eqGo(ctx, q.p, x + i0 + 1.5, y, s, cc, 1); }
        x += a + i0 * 2 + 4; if (q.e){ if (on) X.T(ctx, q.e, x, y - h + s * 0.32, {s:s * 0.82, w:800, c:q.ec || cc, a:"left"}); x += X.tw(ctx, q.e, s * 0.82, 800) + 2; } return; }
      a = eqGo(ctx, q.q, 0, 0, s, cc, 0); i0 = s * 0.62; h *= 1.14; x += 2; if (on){ X.line(ctx, [[x + 1, y + h * 0.1], [x + i0 * 0.35, y], [x + i0 * 0.66, y + h * 0.92], [x + i0, y - h], [x + i0 + a + 3, y - h]], cc, Math.max(1.3, s * 0.1)); eqGo(ctx, q.q, x + i0 + 2, y, s, cc, 1); } x += i0 + a + 7; }); return x - x0; }
  X.eqW = function(ctx, L, s){ return eqGo(ctx, L, 0, 0, s, X.INK, 0); };
  /* o = {s, c, a, mx} : corps réduit pour tenir dans mx */
  X.eq = function(ctx, L, x, y, o){ var s = o.s; while (s > 12.2 && o.mx && X.eqW(ctx, L, s) > o.mx) s -= 0.2; var w = X.eqW(ctx, L, s); eqGo(ctx, L, o.a === "right" ? x - w : o.a === "center" ? x - w / 2 : x, y, s, o.c || X.INK, 1); return w; };
  /* graphe : quadrillage léger, axes, graduations [[valeur, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var L = o.L, R = o.R, T = o.T, B = o.B, dk = X.dk(ctx), a = {L:L, R:R, T:T, B:B}, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)";
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    X.raw(ctx, function(){ o.xt.forEach(function(t){ X.line(ctx, [[a.X(t[0]), T], [a.X(t[0]), B]], g, 1); }); o.yt.forEach(function(t){ X.line(ctx, [[L, a.Y(t[0])], [R, a.Y(t[0])]], g, 1); }); });
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:o.sy || 12.2, w:600, c:X.MUT, a:"right"}); });
    X.raw(ctx, function(){ X.line(ctx, [[L, T - 4], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); return a; };
  /* nombres : d décimales, milliers séparés par une espace fine */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d).split("."), n = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 && +s.join(".") !== 0 ? "−" : "") + n + (s[1] ? "," + s[1] : ""); };
  X.pc = function(v, d){ return X.fx(v * 100, d == null ? 1 : d) + "\u00a0%"; };
  /* pas « rond » (1, 2 ou 5 fois une puissance de dix) */
  X.nice = function(z){ var d = Math.pow(10, Math.floor(Math.log10(z) + 1e-9)), m = z / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, start){ var d = {on:true, t:0, stop:function(){ d.on = false; }}; k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; start(); }); return d; };
  /* ---- volume ---- */
  /* bille ombrée : image préparée une fois par couleur, puis recopiée à la taille voulue */
  var SP = {}; X.sprite = function(col){ if (SP[col]) return SP[col]; var q = document.createElement("canvas"), s = 128, g, x; q.width = q.height = s; x = q.getContext("2d"); g = x.createRadialGradient(s * 0.36, s * 0.32, s * 0.02, s * 0.5, s * 0.5, s * 0.5); g.addColorStop(0, X.shade(col, 0.72)); g.addColorStop(0.32, X.shade(col, 0.22)); g.addColorStop(0.68, col); g.addColorStop(1, X.shade(col, -0.42)); x.fillStyle = g; x.beginPath(); x.arc(s / 2, s / 2, s / 2 - 1, 0, 6.2832); x.fill(); return (SP[col] = q); };
  X.ball = function(ctx, x, y, r, col, al){ if (!(r > 0.3) || al <= 0.01) return; if (al < 1){ ctx.save(); ctx.globalAlpha *= al; } ctx.drawImage(X.sprite(col), x - r, y - r, 2 * r, 2 * r); if (al < 1) ctx.restore(); };
  /* surface de protéine : réunion de billes S = [[x, y, z, r, couleur], …] éclairée point par point, contour sombre aux ruptures de relief ; image gardée en mémoire */
  var SF = {}, SN = 0; X.surf = function(ctx, key, S, w, h, o){ o = o || {}; var sc = o.sc || Math.min(3, Math.max(1.5, Math.round(ctx.getTransform().a * 2) / 2)), k = key + "|" + sc + "|" + Math.round(w) + "|" + Math.round(h); if (SF[k]) return SF[k]; if (++SN > 160){ SF = {}; SN = 0; }
    var W = Math.ceil(w * sc), H = Math.ceil(h * sc), q = document.createElement("canvas"), x = q.getContext("2d"), Z = new Float32Array(W * H).fill(-1e9), I = new Int16Array(W * H).fill(-1), im = x.createImageData(W, H), d = im.data, i, j, px, py, n, C = S.map(function(b){ return hex(b[4]); }), ed = (o.edge || 5) * sc; q.width = W; q.height = H;
    S.forEach(function(b, m){ var cx = (b[0] + w / 2) * sc, cy = (b[1] + h / 2) * sc, r = b[3] * sc, z0 = b[2] * sc, x0 = Math.max(0, Math.floor(cx - r)), x1 = Math.min(W - 1, Math.ceil(cx + r)), y0 = Math.max(0, Math.floor(cy - r)), y1 = Math.min(H - 1, Math.ceil(cy + r)); for (py = y0; py <= y1; py++) for (px = x0; px <= x1; px++){ var dx = px - cx, dy = py - cy, e = r * r - dx * dx - dy * dy; if (e <= 0) continue; var z = z0 + Math.sqrt(e); n = py * W + px; if (z > Z[n]){ Z[n] = z; I[n] = m; } } });
    for (py = 0; py < H; py++) for (px = 0; px < W; px++){ n = py * W + px; if (I[n] < 0) continue; var b = S[I[n]], r = b[3] * sc, nx = (px - (b[0] + w / 2) * sc) / r, ny = (py - (b[1] + h / 2) * sc) / r, nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), li = 0.66 + 0.4 * Math.max(0, -0.45 * nx - 0.6 * ny + 0.66 * nz), c = C[I[n]], g = 0, lim = 0;
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function(t){ var a = px + t[0], e = py + t[1], m = e * W + a; if (a < 0 || e < 0 || a >= W || e >= H || I[m] < 0){ lim = 1; return; } if (Z[n] < Z[m] - ed) g = 1; else if (I[m] !== I[n] && Z[n] < Z[m]) g = Math.max(g, 0.35); });
      li *= lim ? 0.6 : 1 - 0.34 * g; li *= X.clamp(0.86 + 0.14 * Z[n] / ((o.prof || 40) * sc), 0.7, 1.06); i = n * 4; for (j = 0; j < 3; j++) d[i + j] = Math.max(0, Math.min(255, c[j] * li + (li > 1 ? (li - 1) * 120 : 0))); d[i + 3] = 255; }
    x.putImageData(im, 0, 0); return (SF[k] = q); };
  X.putSurf = function(ctx, key, S, x, y, w, h, o){ var q = X.surf(ctx, key, S, w, h, o); ctx.drawImage(q, x - w / 2, y - h / 2, w, h); };
  /* hasard reproductible */
  X.rng = function(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; };
  /* cordon en volume le long d'une ligne : bord sombre, corps, reflet */
  X.tube = function(ctx, P, w, col, o){ o = o || {}; if (P.length < 2) return; X.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = o.cap || "round"; if (o.al != null) ctx.globalAlpha *= o.al; function tr(c, l, dx, dy){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0] + dx, q[1] + dy); else ctx.moveTo(q[0] + dx, q[1] + dy); }); ctx.stroke(); }
      tr(X.shade(col, -0.36), w, 0, 0); tr(col, w * 0.76, -w * 0.03, -w * 0.05); if (w > 3.4) tr(X.shade(col, 0.42), w * 0.26, -w * 0.1, -w * 0.17); ctx.restore(); }); };
  /* bâton entre deux atomes, moitié de chaque couleur */
  X.bond = function(ctx, a, b, w, c1, c2){ var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; function tr(p, q, col){ ctx.strokeStyle = X.shade(col, -0.3); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); ctx.strokeStyle = X.shade(col, 0.22); ctx.lineWidth = w * 0.45; ctx.beginPath(); ctx.moveTo(p[0] - w * 0.1, p[1] - w * 0.12); ctx.lineTo(q[0] - w * 0.1, q[1] - w * 0.12); ctx.stroke(); } ctx.lineCap = "butt"; tr(a, [mx, my], c1); tr([mx, my], b, c2); };
  /* couleurs des atomes */
  X.EL = {C:"#5a6577", H:"#e9edf3", O:"#d63a2f", N:"#3566c4", P:"#d98a1f", S:"#d9b52e"}; X.RA = {C:0.4, H:0.27, O:0.42, N:0.42, P:0.54, S:0.5};
  /* rotations : [x, y, z] tourné de a autour de x, de b autour de y */
  X.rx = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c]; }; X.ry = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c]; }; X.rz = function(v, a){ var c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]; };
  X.e = function(t, a, b){ return X.ease(X.u(t, a, b)); };
  /* suite d'images clés : K = [[t, valeur], …], adoucie entre deux clés */
  X.keys = function(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return X.lerp(K[i - 1][1], K[i][1], X.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  /* titre courant d'une démo : L = [[début, …], …] */
  X.at = function(t, L){ var r = L[0]; L.forEach(function(z){ if (t >= z[0]) r = z; }); return r; };
  X.clip = function(ctx, x, y, w, h, r, fn){ ctx.save(); X.rr(ctx, x, y, w, h, r); ctx.clip(); fn(); ctx.restore(); };
  /* n chiffres significatifs, puissance de dix si besoin (exposant dessiné) */
  X.sg = function(x, n){ if (!x) return "0"; var e = Math.floor(Math.log10(Math.abs(+x.toPrecision(n))) + 1e-12); if (e >= -3 && e < 5) return X.fx(+x.toPrecision(n), Math.max(0, n - 1 - e)); var p = x.toExponential(n - 1).split("e"); return p[0].replace(".", ",").replace("-", "−") + "·10^{" + p[1].replace("+", "").replace("-", "−") + "}"; };
  X.htm = function(s){ return String(s).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>"); };
  /* pose des étiquettes : première place libre ; O = obstacles [[x0, y0, x1, y1], …], cadre B ; C = [[x, y, alignement], …] de la meilleure à la moins bonne */
  X.poser = function(ctx, B){ var O = [], q = {O:O}; q.line = function(P, r){ r = r || 3; for (var i = 1; i < P.length; i++){ var a = P[i - 1], b = P[i], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5)); for (var j = 0; j <= n; j++){ var x = X.lerp(a[0], b[0], j / n), y = X.lerp(a[1], b[1], j / n); O.push([x - r, y - r, x + r, y + r]); } } }; q.dot = function(x, y, r){ O.push([x - r, y - r, x + r, y + r]); };
    q.put = function(t, C, o){ var s = o.s || 13.5, L = X.tw(ctx, t, s, o.w || 800), bc = 1e9, b0 = null; C.forEach(function(c, i){ var x0 = c[2] === "right" ? c[0] - L : c[2] === "center" ? c[0] - L / 2 : c[0], b = [x0 - 3, c[1] - s * 0.55, x0 + L + 3, c[1] + s * 0.5], k = i * 0.2; if (b[0] < B[0] + 2 || b[2] > B[2] - 2 || b[1] < B[1] || b[3] > B[3]) k += 1000; O.forEach(function(z){ if (Math.min(b[2], z[2]) > Math.max(b[0], z[0]) && Math.min(b[3], z[3]) > Math.max(b[1], z[1])) k += z[4] ? 300 : 4; }); var brut = k; if (o.mem && o.mem[o.key] === i) k -= o.tient || 3.7; if (k < bc){ bc = k; b0 = [c, b, i, brut]; } }); if (o.mem) o.mem[o.key] = b0[2]; if (o.seul && b0[3] >= 4) return null; b0[1].push(1); O.push(b0[1]); X.T(ctx, t, b0[0][0], b0[0][1], {s:s, w:o.w || 800, c:o.c, a:b0[0][2] || "left", halo:o.halo === undefined ? true : o.halo}); return b0[1]; }; return q; };
  /* souris et doigt en coordonnées logiques ; un geste interrompu (défilement de la page) se termine comme un geste fini */
  X.ptr = function(c, V, fn){ var last = {x:0, y:0}, on = false; c.pointer(function(ty, z){ last = V.pt(z); if (ty === "down") on = true; if (ty === "up") on = false; fn(ty, last); }); c.cv.addEventListener("pointercancel", function(){ if (on){ on = false; fn("up", last); } }); };
  /* décimales utiles seulement : 6 ; 0,125 */
  X.tr = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* note mise à jour seulement si elle change */
  X.note = function(k){ var n = k.note("", ""), v = null; return function(h, kd){ if (v !== h + kd){ v = h + kd; n.set(h, kd || ""); } }; };
  /* curseur, bouton : cacher ou montrer sa case */
  X.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  return X;
})();
