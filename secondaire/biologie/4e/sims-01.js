/* <v8 aides> */
/* aides de dessin des simulations refaites en vague 8 (31/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode cinéma) ; servies par SFA.LX8, une seule fois par page */
(function(){
if (SFA.LX8) return;
var LX = (function(){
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
  var KS = [1, 0.72, 0.74, 1], KY = [0, 0.27, -0.36, 0], RW = 0.62, PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|√\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 2] : [m[3], 3]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width + (p[1] === 3 ? s * (RW + 0.12) : 0); }); ctx.font = f0; return v; };
  /* racine « √{25} » : signe et barre dessinés */
  function radical(ctx, x, y, s, w){ ctx.beginPath(); ctx.moveTo(x + s * 0.06, y + s * 0.06); ctx.lineTo(x + s * 0.17, y - s * 0.02); ctx.lineTo(x + s * 0.32, y + s * 0.4); ctx.lineTo(x + s * 0.5, y - s * 0.52); ctx.lineTo(x + s * (RW + 0.06) + w, y - s * 0.52); ctx.stroke(); }
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (p[1] === 3){ var wr = ctx.measureText(p[0]).width; ctx.save(); if (!st) ctx.strokeStyle = o.c || X.INK; ctx.lineWidth = Math.max(1.3, s * 0.1) + (st ? (o.hw || 4) : 0); radical(ctx, xx, yy, s, wr); ctx.restore(); xx += s * RW; } if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width + (p[1] === 3 ? s * 0.12 : 0); }); }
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
  X.head = function(ctx, W, big, small, chip, al, sc){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left", c:sc}); ctx.restore(); };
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
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:12.2, w:600, c:X.MUT, a:"right"}); });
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
  return X;
})();
/* aides propres à la statistique : personnes, flèches, titres de démo, accolades, poignées */
(function(X){
  X.VI = "#6236c4";
  /* silhouette sobre : tête et épaules ; (x, y) = centre de la tête, r = rayon de la tête ; hauteur totale 3,5 r, largeur 3,5 r */
  X.perso = function(ctx, x, y, r, col, o){ o = o || {}; var cn = X.nt(ctx, col), cd = X.dk(ctx) ? X.N.card : "#ffffff"; X.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.beginPath(); ctx.moveTo(x - r * 1.75, y + r * 2.5); ctx.bezierCurveTo(x - r * 1.75, y + r * 0.95, x - r * 0.9, y + r * 0.9, x, y + r * 0.9); ctx.bezierCurveTo(x + r * 0.9, y + r * 0.9, x + r * 1.75, y + r * 0.95, x + r * 1.75, y + r * 2.5); ctx.closePath();
      if (!o.nu){ ctx.lineJoin = "round"; ctx.strokeStyle = o.bord || cd; ctx.lineWidth = Math.min(2.4, r * 0.34); ctx.stroke(); } ctx.fillStyle = X.lin(ctx, 0, y + r * 0.9, 0, y + r * 2.5, [[0, X.shade(cn, 0.12)], [1, X.shade(cn, -0.14)]]); ctx.fill();
      if (!o.nu) X.disc(ctx, x, y, r + Math.min(1.2, r * 0.17), o.bord || cd); X.disc(ctx, x, y, r, X.shade(cn, 0.2)); if (r > 5) X.disc(ctx, x - r * 0.3, y - r * 0.32, r * 0.34, "rgba(255,255,255,.22)"); ctx.restore(); }); };
  X.TONS = ["#5b6f8c", "#7186a3", "#4c6180", "#8497b0"];
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, h){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); h = Math.min(h || 9, L); if (L < 0.5) return; X.line(ctx, [[x0, y0], [x1 - Math.cos(a) * h * 0.8, y1 - Math.sin(a) * h * 0.8]], col, w || 2.4); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  /* barre d'erreur horizontale, avec embouts ; hors du cadre [L ; R], une flèche remplace l'embout */
  X.barre = function(ctx, x0, x1, y, L, R, col, w, e){ var a = Math.max(L, x0), b = Math.min(R, x1); e = e || 7; X.line(ctx, [[a, y], [b, y]], col, w || 5); if (x0 >= L) X.line(ctx, [[a, y - e], [a, y + e]], col, 3); else X.arrow(ctx, a + 14, y, a - 6, y, col, w || 5, 13); if (x1 <= R) X.line(ctx, [[b, y - e], [b, y + e]], col, 3); else X.arrow(ctx, b - 14, y, b + 6, y, col, w || 5, 13); };
  /* accolade horizontale sous une pile : de x0 à x1, pointe vers le bas */
  X.accolade = function(ctx, x0, x1, y, h, col, w){ var m = (x0 + x1) / 2, r = Math.min(h / 2, (x1 - x0) / 4); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo(x0, y + h / 2, x0 + r, y + h / 2); ctx.lineTo(m - r, y + h / 2); ctx.quadraticCurveTo(m, y + h / 2, m, y + h); ctx.quadraticCurveTo(m, y + h / 2, m + r, y + h / 2); ctx.lineTo(x1 - r, y + h / 2); ctx.quadraticCurveTo(x1, y + h / 2, x1, y); ctx.stroke(); ctx.restore(); };
  /* titres d'une démo : [[début, grand, petit, options], …] ; le dernier commencé au temps t */
  X.titre = function(t, L){ var h = L[0]; L.forEach(function(z){ if (t >= z[0]) h = z; }); return h; };
  X.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ kd = kd || ""; if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  X.sg = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? " = " : " ≈ "; };
  /* nombre sans zéro inutile */
  X.nz = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* anneau qui signale un objet à attraper */
  X.appel = function(ctx, x, y, r, col, T){ var u = (T * 0.8) % 1; ctx.save(); ctx.strokeStyle = X.rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 6 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); u = X.clamp(u, 0, 1); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
})(LX);
SFA.LX8 = LX;
})();
/* </v8 aides> */
/* Biologie 4e · chapitre 1 · Niveaux d'organisation et observation de la cellule */
var B4 = window.B4 = {
  pal: (function(){ var p = SFA.draw.palette; return {acc:p.acc, red:p.red, green:p.green, violet:p.violet, amber:p.amber, teal:p.teal, ink:p.ink, grey:p.grey, light:p.light}; })(),
  ell: function(c, x, y, rx, ry, fill, stroke, lw, rot){
    var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.5, rx), Math.max(0.5, ry), rot || 0, 0, 2 * Math.PI);
    if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); } ctx.restore();
  },
  rr: function(c, x, y, w, h, r, fill, stroke, lw){
    var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
    if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); } ctx.restore();
  },
  txt: function(c, s, x, y, col, size, align){ SFA.draw.text(c, s, x, y, {size:size || 12, color:col || "#0f1b2d", align:align || "center"}); },
  nice: function(v){ var p = Math.pow(10, Math.floor(Math.log10(v))), m = v / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; },
  /* longueur lisible à partir d'une taille en mètres */
  len: function(m){
    var S = SFA;
    if (m >= 1) return S.fmt(m, 1) + " m";
    if (m >= 0.01) return S.fmt(m * 100, 1) + " cm";
    if (m >= 0.001) return S.fmt(m * 1000, 1) + " mm";
    if (m >= 1e-6) return S.fmt(m * 1e6, 2) + " µm";
    return S.fmt(m * 1e9, 2) + " nm";
  },
  /* graine pseudo-aléatoire reproductible */
  rng: function(seed){ var s = seed >>> 0; return function(){ s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; },
  /* bruit déterministe 0..1 pour une case (i, j) */
  hash: function(i, j, s){ var x = Math.sin(i * 127.1 + j * 311.7 + (s || 0) * 74.7) * 43758.5453; return x - Math.floor(x); },
  ease: function(x){ x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); },
  /* hauteur du canevas adaptée à la largeur : ratio « étroit » sous la largeur bp (téléphone), « large » au-dessus */
  adapt: function(c, rNarrow, rWide, bp){
    try { Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < (bp || 480) ? rNarrow : rWide; }}); c.resize(); } catch (e){}
  },
  /* hexagone (cycle d'un sucre) */
  hex: function(c, x, y, r, fill, stroke, lw){ var ctx = c.ctx; ctx.save(); ctx.beginPath(); for (var i = 0; i < 6; i++){ var a = i * Math.PI / 3 + Math.PI / 6; i ? ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) : ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.2; ctx.stroke(); } ctx.restore(); },
  /* texte sur plusieurs lignes (largeur maxi en px) ; renvoie la hauteur utilisée */
  wrap: function(c, s, x, y, maxW, opt){
    opt = opt || {}; var ctx = c.ctx, size = opt.size || 11, lh = opt.lh || size * 1.3, words = String(s).split(" "), line = "", n = 0;
    ctx.save(); ctx.font = (opt.weight || 600) + " " + size + "px Mulish, system-ui, sans-serif";
    var lines = []; words.forEach(function(w){ var t = line ? line + " " + w : w; if (ctx.measureText(t).width > maxW && line){ lines.push(line); line = w; } else line = t; }); if (line) lines.push(line);
    ctx.restore();
    lines.forEach(function(L, i){ SFA.draw.text(c, L, x, y + i * lh, {size:size, color:opt.color || "#2c3a4e", align:opt.align || "left", weight:opt.weight || 600}); n++; });
    return n * lh;
  },
  /* couleur (approchée) d'une longueur d'onde visible, en [r, g, b] */
  lrgb: function(l){
    var r = 0, g = 0, b = 0;
    if (l < 440){ r = -(l - 440) / 60; b = 1; } else if (l < 490){ g = (l - 440) / 50; b = 1; } else if (l < 510){ g = 1; b = -(l - 510) / 20; } else if (l < 580){ r = (l - 510) / 70; g = 1; } else if (l < 645){ r = 1; g = -(l - 645) / 65; } else r = 1;
    return [Math.round(255 * r), Math.round(255 * g), Math.round(255 * b)];
  }
};

SFA.sim({
  id:"b4-c01-microscope", ch:"c01", tag:"Classique · microscope",
  titre:"Le microscope : grossir ou distinguer ?",
  resume:"Pilote un microscope optique : clique un objectif, tourne la vis, observe le champ. La loupe et sa courbe d'intensité montrent pourquoi grossir plus ne suffit pas à voir plus fin.",
  but:"Clique un objectif sur la tourelle, choisis l'oculaire et glisse la vis de mise au point (sur le dessin ou au curseur). Le champ montre la préparation ; la loupe et sa courbe disent si deux détails voisins sont séparés. Relève les défis chiffrés.",
  aRetenir:"Grossissement total = grossissement de l'objectif × grossissement de l'oculaire. Le pouvoir de résolution (d ≈ 0,61·λ / ON) est la plus petite distance entre deux points encore séparés : il dépend de l'objectif (son ouverture numérique ON) et de la lumière, pas de l'oculaire. En lumière visible, il ne descend pas sous ≈ 0,2 µm ; le microscope électronique descend beaucoup plus bas.",
  piege:"Un fort grossissement ne rend pas l'image plus nette : si deux points sont plus proches que la résolution, les agrandir ne les sépare pas (« grossissement vide »). Plus l'objectif est fort, plus la profondeur de champ est faible : il faut refaire la mise au point.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.2}); B4.adapt(c, 1.2, 1.02, 480);
    var obj = k.seg("Objectif", [[4,"×4"],[10,"×10"],[40,"×40"],[100,"×100"]], 40);
    var oc = k.seg("Oculaire", [[5,"×5"],[10,"×10"],[15,"×15"]], 10);
    var spec = k.select("Préparation sur la lame", [["oig","Épiderme d'oignon coloré (cellules ≈ 250 µm)"],["sang","Frottis de sang (globules rouges 7,5 µm)"],["bac","Bactéries E. coli (2 µm × 0,6 µm)"],["vir","Virus de la grippe (≈ 0,1 µm)"]], "oig");
    var lam = k.seg("Couleur de la lumière", [[650,"rouge"],[550,"verte"],[450,"bleue"]], 550);
    var foc = k.slider("Vis micrométrique (hauteur de la platine)", -30, 30, 0.5, 0, "µm");
    var dd = k.slider("Écart entre deux détails voisins (loupe)", 0.1, 4, 0.05, 0.5, "µm");
    var ro = k.readouts(["Grossissement total", "Champ observé (diamètre réel)", "Taille apparente de l'objet", "Résolution d = 0,61·λ/ON"]);
    var nt = k.note("", ""), nd = k.note("", "");
    var NA = {4:0.10, 10:0.25, 40:0.65, 100:1.25}, FN = {5:20, 10:18, 15:12}, RING = {4:"#d6453d", 10:"#e8b923", 40:"#5fb3e6", 100:"#f4f6f8"};
    var SIZE = {oig:250, sang:7.5, bac:2, vir:0.1}, NAME = {oig:"cellule d'oignon", sang:"globule rouge", bac:"bactérie", vir:"virus"};
    var st = {z0:0, t:0, defi:null, score:0, tot:0, hits:[], knob:null, drag:null, geo:{}}, cacheF = {}, cacheL = {};
    /* ---------- défis ---------- */
    var DEF = [
      function(){ var g = [40, 50, 100, 150, 200, 400, 600, 1000, 1500][Math.floor(Math.random() * 9)]; return {txt:"Obtiens un grossissement total de ×" + g + ".", ok:function(){ return G() === g; }}; },
      function(){ var o = [[7.5, 3, "un globule rouge (7,5 µm)"], [7.5, 0.75, "un globule rouge (7,5 µm)"], [2, 3, "une bactérie (2 µm)"], [250, 10, "une cellule d'oignon (250 µm)"], [2, 0.8, "une bactérie (2 µm)"]][Math.floor(Math.random() * 5)], g = Math.round(o[1] * 1000 / o[0]);
        return {txt:"Calcule puis règle : quel grossissement total donne à " + o[2] + " une taille apparente de " + S.fmt(o[1], 2) + " mm ?", ok:function(){ return G() === g; }, sol:"×" + g + " (" + S.fmt(o[1] * 1000, 0) + " µm ÷ " + S.fmt(o[0], 1) + " µm)"}; },
      function(){ var d = [0.3, 0.4, 0.6, 1, 1.5, 2.5][Math.floor(Math.random() * 6)]; dd.set(d); foc.set(st.z0);
        return {txt:"Sépare deux détails distants de " + S.fmt(d, 1) + " µm avec l'objectif le plus faible possible (la couleur de lumière compte).", ok:function(){ if (Math.abs(dd.value - d) > 1e-6 || !sep()) return false; var mn = [4, 10, 40, 100].filter(function(o){ return 0.61 * lam.value / 1000 / NA[o] <= d; })[0]; return +obj.value === mn; }}; },
      function(){ obj.set(40); var z; do { z = Math.round((Math.random() * 40 - 20) * 2) / 2; } while (Math.abs(z - foc.value) < 6); st.z0 = z; cacheF = {};
        return {txt:"La platine est déréglée : avec l'objectif ×40, tourne la vis jusqu'à une image nette (puis essaie ×100 : il faudra peut-être retoucher).", ok:function(){ return defocus() === 0 && +obj.value >= 40; }}; }
    ];
    k.button("Défi suivant", function(){ st.defi = DEF[Math.floor(Math.random() * DEF.length)](); st.defi.done = false; st.tot++; }, true);
    k.button("Mise au point parfaite", function(){ foc.set(st.z0); });
    function G(){ return +obj.value * +oc.value; }
    function res(){ return 0.61 * lam.value / 1000 / NA[obj.value]; }           /* µm */
    function dof(){ return lam.value / 1000 / (NA[obj.value] * NA[obj.value]); }  /* µm */
    function defocus(){ return Math.max(0, Math.abs(foc.value - st.z0) - dof() / 2) * 2 * NA[obj.value]; }   /* diamètre de flou (µm) */
    function sigma(){ var s0 = res() / 2, b = defocus() / 2; return Math.sqrt(s0 * s0 + b * b); }
    function sep(){ return dd.value >= 2 * sigma() - 1e-9; }
    /* ---------- préparation (en µm, centrée) ---------- */
    function specimen(ctx, sp, D, s){
      var h = B4.hash, R = D / 2 + 20, lw = 1 / s;
      if (sp === "oig"){
        var rh = 55;
        if (rh * s < 3){ ctx.fillStyle = "#ecd59b"; ctx.fillRect(-R, -R, 2 * R, 2 * R); ctx.strokeStyle = "rgba(150,105,45,.35)"; ctx.lineWidth = lw; for (var y = -R; y < R; y += rh){ ctx.beginPath(); ctx.moveTo(-R, y); ctx.lineTo(R, y); ctx.stroke(); } return; }
        for (var j = Math.floor(-R / rh); j * rh < R; j++){
          var x = -R - 300 * h(j, 3, 1);
          for (var i = 0; x < R; i++){
            var L = 210 + 90 * h(i, j, 2), y0 = j * rh;
            if (x + L > -R){
              ctx.fillStyle = "#f2dfa6"; ctx.fillRect(x, y0, L, rh);
              ctx.strokeStyle = "#9c6b2e"; ctx.lineWidth = Math.max(2.2, 1.2 * lw); ctx.strokeRect(x, y0, L, rh);
              var nx = x + L * (0.2 + 0.6 * h(i, j, 5)), ny = y0 + rh * (0.3 + 0.4 * h(i, j, 6));
              ctx.fillStyle = "#93591f"; ctx.beginPath(); ctx.ellipse(nx, ny, 10, 8, 0, 0, 6.2832); ctx.fill();
              ctx.fillStyle = "#5c3510"; ctx.beginPath(); ctx.arc(nx + 2, ny - 1.5, 2.6, 0, 6.2832); ctx.fill();
            }
            x += L;
          }
        }
      } else if (sp === "sang"){
        var g = 9.2;
        if (3.75 * s < 1.2){ ctx.fillStyle = "#f0c3c6"; ctx.fillRect(-R, -R, 2 * R, 2 * R); }
        else for (var a = Math.floor(-R / g); a * g < R; a++) for (var b = Math.floor(-R / g); b * g < R; b++){
          if (h(a, b, 9) < 0.08) continue;
          var px = a * g + (h(a, b, 1) - 0.5) * 4, py = b * g + (h(a, b, 2) - 0.5) * 4;
          var gr = ctx.createRadialGradient(px, py, 0.5, px, py, 3.75); gr.addColorStop(0, "#f7d9da"); gr.addColorStop(0.55, "#e9a5ab"); gr.addColorStop(1, "#c9636f");
          ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(px, py, 3.75, 0, 6.2832); ctx.fill();
        }
        var gw = 70;
        for (a = Math.floor(-R / gw); a * gw < R; a++) for (b = Math.floor(-R / gw); b * gw < R; b++){
          var wx = a * gw + 20 * h(a, b, 4), wy = b * gw + 20 * h(a, b, 5);
          if (h(a, b, 7) < 0.25){ ctx.fillStyle = "#e3d4ee"; ctx.beginPath(); ctx.arc(wx, wy, 6, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#5e3392"; [[-2, -1.5], [1.8, -2], [0.5, 2.2]].forEach(function(q){ ctx.beginPath(); ctx.arc(wx + q[0], wy + q[1], 1.9, 0, 6.2832); ctx.fill(); }); }
          if (h(a, b, 8) < 0.6){ ctx.fillStyle = "#7d4fb0"; ctx.beginPath(); ctx.arc(wx + 30, wy - 12, 1.2, 0, 6.2832); ctx.fill(); }
        }
      } else if (sp === "bac"){
        var gb = 5;
        ctx.fillStyle = "#fbf4f6"; ctx.fillRect(-R, -R, 2 * R, 2 * R);
        if (2 * s < 0.8){ ctx.fillStyle = "rgba(208,86,127,.18)"; ctx.fillRect(-R, -R, 2 * R, 2 * R); return; }
        ctx.strokeStyle = "#cc4f7c"; ctx.lineCap = "round"; ctx.lineWidth = 0.6;
        for (a = Math.floor(-R / gb); a * gb < R; a++) for (b = Math.floor(-R / gb); b * gb < R; b++){
          if (h(a, b, 3) > 0.55) continue;
          var bx = a * gb + (h(a, b, 1) - 0.5) * 3, by = b * gb + (h(a, b, 2) - 0.5) * 3, an = h(a, b, 4) * 3.1416;
          ctx.beginPath(); ctx.moveTo(bx - 0.7 * Math.cos(an), by - 0.7 * Math.sin(an)); ctx.lineTo(bx + 0.7 * Math.cos(an), by + 0.7 * Math.sin(an)); ctx.stroke();
        }
      } else {
        ctx.fillStyle = "#faf8fc"; ctx.fillRect(-R, -R, 2 * R, 2 * R);
        var gv = 2.5, al = Math.min(1, Math.pow(0.1 / res(), 2));
        if (gv * s < 2){ ctx.fillStyle = "rgba(107,74,160," + (0.12 * al) + ")"; ctx.fillRect(-R, -R, 2 * R, 2 * R); return; }
        ctx.fillStyle = "rgba(107,74,160," + al + ")";
        for (a = Math.floor(-R / gv); a * gv < R; a++) for (b = Math.floor(-R / gv); b * gv < R; b++){ if (h(a, b, 3) > 0.5) continue; ctx.beginPath(); ctx.arc(a * gv + h(a, b, 1), b * gv + h(a, b, 2), Math.max(0.05, 0.5 / s), 0, 6.2832); ctx.fill(); }
      }
    }
    function fieldImage(R){
      var D = FN[oc.value] * 1000 / obj.value, M = Math.max(40, Math.round(2 * R)), s = M / D, blur = Math.sqrt(Math.pow(res() * s, 2) + Math.pow(defocus() * s, 2));
      var key = [spec.value, obj.value, oc.value, M, Math.round(blur * 4), lam.value].join("|");
      if (cacheF.key === key) return cacheF.cv;
      var cv = document.createElement("canvas"); cv.width = cv.height = M; var x = cv.getContext("2d");
      x.fillStyle = "#fffdf7"; x.fillRect(0, 0, M, M);
      x.save(); x.translate(M / 2, M / 2); x.scale(s, s); specimen(x, spec.value, D, s); x.restore();
      if (blur > 1.15){
        var N = Math.max(6, Math.round(M / blur)), sm = document.createElement("canvas"); sm.width = sm.height = N; var y = sm.getContext("2d");
        y.imageSmoothingEnabled = true; y.drawImage(cv, 0, 0, N, N);
        x.imageSmoothingEnabled = true; x.clearRect(0, 0, M, M); x.drawImage(sm, 0, 0, M, M);
      }
      var rgb = B4.lrgb(+lam.value); x.globalCompositeOperation = "multiply"; x.fillStyle = "rgba(" + Math.round(205 + rgb[0] * 0.196) + "," + Math.round(205 + rgb[1] * 0.196) + "," + Math.round(205 + rgb[2] * 0.196) + ",1)"; x.fillRect(0, 0, M, M); x.globalCompositeOperation = "source-over";
      cacheF = {key:key, cv:cv, D:D}; return cv;
    }
    function loupeImage(Lp){
      var ppu = G() * 0.12, sg = sigma(), d = dd.value, key = [Lp, ppu, sg.toFixed(4), d, lam.value].join("|");
      if (cacheL.key === key) return cacheL.cv;
      var n = Math.max(30, Math.round(Lp)), cv = document.createElement("canvas"); cv.width = cv.height = n; var x = cv.getContext("2d"), im = x.createImageData(n, n), rgb = B4.lrgb(+lam.value);
      var base = [255 - (255 - rgb[0]) * 0.45, 255 - (255 - rgb[1]) * 0.45, 255 - (255 - rgb[2]) * 0.45], k2 = 1 / (2 * sg * sg), amp = 0.42 * Math.pow(res() / 2 / sg, 2);
      for (var j = 0; j < n; j++) for (var i = 0; i < n; i++){
        var ux = (i - n / 2) / ppu, uy = (j - n / 2) / ppu, A = Math.exp(-((ux + d / 2) * (ux + d / 2) + uy * uy) * k2) + Math.exp(-((ux - d / 2) * (ux - d / 2) + uy * uy) * k2), I = 1 - amp * A, o = (j * n + i) * 4;
        im.data[o] = base[0] * I; im.data[o + 1] = base[1] * I; im.data[o + 2] = base[2] * I; im.data[o + 3] = 255;
      }
      x.putImageData(im, 0, 0); cacheL = {key:key, cv:cv}; return cv;
    }
    function profile(u){ var sg = sigma(), d = dd.value, k2 = 1 / (2 * sg * sg); return 1 - 0.42 * Math.pow(res() / 2 / sg, 2) * (Math.exp(-(u + d / 2) * (u + d / 2) * k2) + Math.exp(-(u - d / 2) * (u - d / 2) * k2)); }
    /* ---------- dessin du microscope ---------- */
    function scope(ox, oy, u, cw){
      var ctx = c.ctx, X = function(v){ return ox + v * u; }, Y = function(v){ return oy + v * u; }, dz = Math.max(-1, Math.min(1, foc.value / 30)) * 2.2, o = +obj.value;
      st.hits = [];
      /* faisceau lumineux animé */
      ctx.save(); ctx.strokeStyle = "rgba(244,197,66,.55)"; ctx.lineWidth = 2.2 * u; ctx.setLineDash([2.2 * u, 3 * u]); ctx.lineDashOffset = -st.t * 18 * u; ctx.beginPath(); ctx.moveTo(X(24), Y(88)); ctx.lineTo(X(24), Y(2)); ctx.stroke(); ctx.restore();
      /* socle, lampe, potence */
      S.draw.rrect(c, X(5), Y(89), 50 * u, 9 * u, 2.5 * u); ctx.fillStyle = "#2f3e55"; ctx.fill();
      S.draw.glow(c, X(24), Y(89), 7 * u, P.yellow, 0.9); ctx.beginPath(); ctx.arc(X(24), Y(89.5), 2.4 * u, 0, 6.2832); ctx.fillStyle = "#ffe08a"; ctx.fill();
      ctx.save(); ctx.strokeStyle = "#3d4f6b"; ctx.lineWidth = 6 * u; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X(48), Y(89)); ctx.lineTo(X(48), Y(42)); ctx.quadraticCurveTo(X(48), Y(27), X(33), Y(25)); ctx.stroke(); ctx.restore();
      /* condenseur + platine (monte et descend avec la vis) */
      ctx.fillStyle = "#56677f"; ctx.beginPath(); ctx.moveTo(X(19), Y(70 + dz)); ctx.lineTo(X(29), Y(70 + dz)); ctx.lineTo(X(27), Y(76 + dz)); ctx.lineTo(X(21), Y(76 + dz)); ctx.closePath(); ctx.fill();
      S.draw.rrect(c, X(7), Y(65 + dz), 41 * u, 3.4 * u, u); ctx.fillStyle = "#2f3e55"; ctx.fill();
      S.draw.rrect(c, X(12), Y(63.6 + dz), 25 * u, 1.5 * u, 0.4 * u); ctx.fillStyle = "rgba(170,215,240,.9)"; ctx.fill(); ctx.strokeStyle = "#7fb2cf"; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); ctx.arc(X(24), Y(64.3 + dz), 1.6 * u, 0, 6.2832); ctx.fillStyle = spec.value === "oig" ? "#c9a35a" : spec.value === "sang" ? "#d9737d" : spec.value === "bac" ? "#cc4f7c" : "#8a6bbd"; ctx.fill();
      ctx.fillStyle = "#56677f"; ctx.fillRect(X(9), Y(62.2 + dz), 6 * u, 1.4 * u); ctx.fillRect(X(33), Y(62.2 + dz), 6 * u, 1.4 * u);
      /* vis macro / micrométrique (à glisser) */
      var kx = X(48), ky = Y(70), kr = 5 * u, rot = foc.value / 30 * 3.1416;
      ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 6.2832); ctx.fillStyle = "#506380"; ctx.fill(); ctx.strokeStyle = st.drag === "knob" ? P.red : "#24324a"; ctx.lineWidth = st.drag === "knob" ? 2.5 : 1.5; ctx.stroke();
      for (var q = 0; q < 10; q++){ var a = rot + q * 0.628; ctx.beginPath(); ctx.moveTo(kx + Math.cos(a) * kr * 0.55, ky + Math.sin(a) * kr * 0.55); ctx.lineTo(kx + Math.cos(a) * kr * 0.95, ky + Math.sin(a) * kr * 0.95); ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.beginPath(); ctx.arc(kx, ky, kr * 0.42, 0, 6.2832); ctx.fillStyle = "#7489a8"; ctx.fill();
      st.knob = {x:kx, y:ky, r:kr + 10};
      /* tube et oculaire */
      S.draw.rrect(c, X(20), Y(9), 8 * u, 18 * u, u); ctx.fillStyle = "#3d4f6b"; ctx.fill();
      S.draw.rrect(c, X(20.8), Y(2), 6.4 * u, 7.5 * u, u); ctx.fillStyle = "#24324a"; ctx.fill();
      ctx.fillStyle = "#c9d3df"; ctx.fillRect(X(20.8), Y(6.2), 6.4 * u, 0.9 * u);
      /* tourelle et objectifs */
      ctx.beginPath(); ctx.moveTo(X(15), Y(27)); ctx.lineTo(X(33), Y(27)); ctx.lineTo(X(30), Y(33)); ctx.lineTo(X(18), Y(33)); ctx.closePath(); ctx.fillStyle = "#56677f"; ctx.fill();
      var others = [4, 10, 40, 100].filter(function(v){ return v !== o; }), ang = [-0.62, 0.62, 0.0];
      var LEN = {4:9, 10:11, 40:14, 100:16};
      function objective(v, angle, active){
        var len = LEN[v] * (active ? 1 : 0.78), w = (active ? 4.4 : 3.6) * u;
        ctx.save(); ctx.translate(X(24), Y(32.5)); ctx.rotate(angle);
        ctx.globalAlpha = active ? 1 : 0.9;
        S.draw.rrect(c, -w / 2, 0, w, len * u, 0.8 * u); var gg = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); gg.addColorStop(0, "#c9d3df"); gg.addColorStop(0.5, "#f4f6f8"); gg.addColorStop(1, "#9aa6b6"); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = active ? "#13233a" : "#7b8694"; ctx.lineWidth = active ? 1.6 : 1; ctx.stroke();
        ctx.fillStyle = RING[v]; ctx.fillRect(-w / 2, len * u * 0.55, w, 1.4 * u); if (v === 100){ ctx.strokeStyle = "#13233a"; ctx.lineWidth = 0.8; ctx.strokeRect(-w / 2, len * u * 0.55, w, 1.4 * u); }
        S.draw.rrect(c, -w * 0.32, len * u - 0.4 * u, w * 0.64, 1.6 * u, 0.5 * u); ctx.fillStyle = "#56677f"; ctx.fill();
        ctx.restore();
        var tipx = X(24) + Math.sin(-angle) * len * u * 0.6, tipy = Y(32.5) + Math.cos(angle) * len * u * 0.6;
        st.hits.push({v:v, x:tipx, y:tipy, r:Math.max(14, 4 * u)});
        return {x:tipx, y:tipy, len:len};
      }
      objective(others[2], 0.0, false); objective(others[0], -0.62, false); objective(others[1], 0.62, false);
      var act = objective(o, 0, true);
      if (o === 100){ ctx.beginPath(); ctx.arc(X(24), Y(32.5 + LEN[100]) + 0.4 * u, 1.1 * u, 0, 3.1416); ctx.fillStyle = "rgba(240,220,140,.8)"; ctx.fill(); }
      /* étiquettes (dessinées après le champ) */
      st.lab = {X:X, Y:Y, o:o, dz:dz, kx:kx, ky:ky, kr:kr, cw:cw};
    }
    function scopeLabels(){
      var L = st.lab, X = L.X, Y = L.Y, o = L.o, dz = L.dz, kx = L.kx, ky = L.ky, kr = L.kr, cw = L.cw, fs = cw < 150 ? 9 : 10.5;
      S.draw.label(c, (cw < 150 ? "oc. ×" : "oculaire ×") + oc.value, X(29), Y(5), {color:P.ink, size:fs, align:"left"});
      S.draw.label(c, (cw < 150 ? "obj. ×" : "objectif ×") + o, X(29), Y(47.5), {color:"#1f4b9e", size:fs, align:"left"});
      S.draw.label(c, "platine", X(7.5), Y(60.5 + dz), {color:"#5f6b7a", size:fs, align:"left"});
      S.draw.label(c, "vis", kx, ky + kr + 9, {color:st.drag === "knob" ? P.red : "#5f6b7a", size:fs});
      S.draw.label(c, "lampe", X(13), Y(84.5), {color:"#8a6d1a", size:fs});
      S.draw.text(c, "clique un objectif", X(14), Y(51), {size:fs - 0.5, color:"#5f6b7a", weight:600});
    }
    var lp = k.loop(function(dt){ st.t += dt; k.redraw(); }); lp.play();
    c.pointer(function(type, p){
      if (type === "down"){
        if (st.knob && Math.hypot(p.x - st.knob.x, p.y - st.knob.y) < st.knob.r){ st.drag = "knob"; st.px = p.x; st.f0 = foc.value; return; }
        var g = st.geo; if (g.lx !== undefined && p.x >= g.lx && p.x <= g.lx + g.lp && p.y >= g.ly && p.y <= g.ly + g.lp){ st.drag = "loupe"; }
        else { var best = null; st.hits.forEach(function(hh){ if (Math.hypot(p.x - hh.x, p.y - hh.y) < hh.r) best = hh; }); if (best){ obj.set(best.v); k.redraw(); return; } }
      }
      if (type === "drag" && st.drag === "knob"){ foc.set(Math.round((st.f0 + (p.x - st.px) * 0.2) * 2) / 2); k.redraw(); }
      if ((type === "down" || type === "drag") && st.drag === "loupe"){ var gg = st.geo, u = Math.abs(p.x - (gg.lx + gg.lp / 2)) * 2 / (G() * 0.12); dd.set(Math.round(Math.max(0.1, Math.min(4, u)) * 20) / 20); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    c.cv.style.touchAction = "pan-y";
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 480;
      var topH = wide ? H * 0.6 : H * 0.56, cw = W * (wide ? 0.33 : 0.38);
      /* microscope */
      var u = Math.min(cw / 58, (topH - 8) / 100); scope(4 + (cw - 58 * u) / 2, 4 + (topH - 8 - 100 * u) / 2, u, cw);
      /* champ */
      var fx = cw + (W - cw) / 2, fy = topH / 2 + 2, Rmax = Math.min((W - cw) / 2 - 8, topH / 2 - 16), R = Rmax * Math.min(1, FN[oc.value] * oc.value / 180);
      var D = FN[oc.value] * 1000 / obj.value;
      ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, Rmax + 6, 0, 6.2832); ctx.fillStyle = "#0b1220"; ctx.fill(); ctx.restore();
      var img = fieldImage(R);
      ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, R, 0, 6.2832); ctx.clip(); ctx.imageSmoothingEnabled = true; ctx.drawImage(img, fx - R, fy - R, 2 * R, 2 * R);
      var vg = ctx.createRadialGradient(fx, fy, R * 0.65, fx, fy, R); vg.addColorStop(0, "rgba(0,0,0,0)"); vg.addColorStop(1, "rgba(10,18,32,.35)"); ctx.fillStyle = vg; ctx.fillRect(fx - R, fy - R, 2 * R, 2 * R);
      var bar = B4.nice(D / 4), bpx = bar / D * 2 * R; S.draw.line(c, fx - bpx / 2, fy + R * 0.78, fx + bpx / 2, fy + R * 0.78, "#13233a", 3); S.draw.label(c, (bar >= 1000 ? S.fmt(bar / 1000, 1) + " mm" : S.fmt(bar, bar < 1 ? 2 : 0) + " µm"), fx, fy + R * 0.78 - 12, {color:P.ink, size:10});
      ctx.restore();
      ctx.beginPath(); ctx.arc(fx, fy, R, 0, 6.2832); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 2; ctx.stroke();
      S.draw.text(c, "champ vu dans l'oculaire · " + S.fmt(D >= 1000 ? D / 1000 : D, D >= 1000 ? 2 : 0) + (D >= 1000 ? " mm" : " µm"), fx, topH - 4, {size:wide ? 11 : 9.5, color:"#5f6b7a", weight:600});
      scopeLabels();
      var blurF = defocus();
      if (blurF > 0.3 * res() + 0.05) S.draw.label(c, "flou : tourne la vis", fx, fy - R + 16, {color:P.red, size:10});
      /* loupe + courbe d'intensité */
      var by = topH + 16, bh = H - by - 6, lp2 = Math.min(bh - 18, W * (wide ? 0.3 : 0.36)), lx = 10, ly = by + 14;
      st.geo = {lx:lx, ly:ly, lp:lp2};
      S.draw.text(c, wide ? "Loupe sur deux détails (glisse dessus)" : "Loupe (glisse)", lx, by + 2, {size:wide ? 11 : 9.5, color:P.ink, align:"left"});
      ctx.save(); S.draw.rrect(c, lx, ly, lp2, lp2, 10); ctx.clip(); ctx.drawImage(loupeImage(lp2), lx, ly, lp2, lp2); ctx.restore();
      S.draw.rrect(c, lx, ly, lp2, lp2, 10); ctx.strokeStyle = st.drag === "loupe" ? P.red : "#13233a"; ctx.lineWidth = 2; ctx.stroke();
      var ppu = G() * 0.12, wl = lp2 / ppu, d = dd.value, rr = res(), sg = sigma(), ok = sep();
      [-d / 2, d / 2].forEach(function(xx){ var px = lx + lp2 / 2 + xx * ppu; if (px > lx && px < lx + lp2){ S.draw.line(c, px, ly + lp2 - 9, px, ly + lp2 - 2, P.red, 2.5); } });
      S.draw.label(c, "largeur " + (wl >= 1 ? S.fmt(wl, 1) : S.fmt(wl, 2)) + " µm", lx + lp2 / 2, ly + 12, {color:P.ink, size:9.5});
      var gx0 = lx + lp2 + 10;
      var pf = function(x){ return profile(x - wl / 2); };
      var ax = S.draw.axes(c, {x0:0, x1:wl, y0:0, y1:1.1, l:gx0 + 26, r:10, t:ly + 4, b:H - (ly + lp2) + 2, xl:"x (µm)", yl:"intensité", stepY:0.5});
      S.draw.area(c, ax, pf, 0, wl, ok ? P.green : P.amber, 0.12);
      S.draw.fn(c, ax, pf, ok ? P.green : P.amber, 2.6);
      [-d / 2, d / 2].forEach(function(xx){ if (xx > -wl / 2 && xx < wl / 2) S.draw.line(c, ax.X(xx + wl / 2), ax.B - 1, ax.X(xx + wl / 2), ax.B - 9, P.red, 2.5); });
      S.draw.label(c, ok ? "deux creux : séparés" : "un creux : confondus", W - 8, by + 2, {color:ok ? P.green : P.red, size:wide ? 10.5 : 9.5, align:"right"});
      /* lectures */
      var g = G(), size = SIZE[spec.value];
      ro.set(0, "×" + g + " (" + obj.value + " × " + oc.value + ")");
      ro.set(1, D >= 1000 ? S.fmt(D / 1000, 2) + " mm" : S.fmt(D, 0) + " µm");
      var app = size * g / 1000; ro.set(2, (app < 1 ? S.fmt(app, 2) : S.fmt(app, 1)) + " mm");
      ro.set(3, S.fmt(rr * 1000, 0) + " nm (ON " + S.fmt(NA[obj.value], 2) + ")");
      var vis = size >= rr, msg;
      if (!vis) msg = "Un " + NAME[spec.value] + " mesure ≈ " + S.fmt(size * 1000, 0) + " nm, moins que la résolution (" + S.fmt(rr * 1000, 0) + " nm) : au microscope optique on n'en voit au mieux qu'un vague grain, quel que soit le grossissement.";
      else if (size > D) msg = "L'objet (" + S.fmt(size, 0) + " µm) est plus grand que le champ (" + S.fmt(D, 0) + " µm) : on n'en voit qu'une partie. Prends un objectif plus faible.";
      else msg = "Taille apparente = " + S.fmt(size, size < 10 ? 1 : 0) + " µm × " + g + " = " + (app < 1 ? S.fmt(app, 2) : S.fmt(app, 1)) + " mm. On aligne ≈ " + S.fmt(D / size, D / size < 10 ? 1 : 0) + " " + NAME[spec.value] + "s dans le diamètre du champ.";
      msg += " Loupe : écart " + S.fmt(d, 2) + " µm " + (ok ? "≥" : "<") + " " + (sg > rr / 2 * 1.02 ? "résolution effective (flou compris) " + S.fmt(2 * sg, 2) : "résolution " + S.fmt(rr, 2)) + " µm : " + (ok ? "les deux détails sont séparés." : "ils se fondent en une tache. Change d'objectif ou de couleur, pas d'oculaire !");
      nt.set(msg, ok && vis ? "ok" : "warn");
      if (st.defi){
        if (!st.defi.done && st.defi.ok()){ st.defi.done = true; st.score++; }
        nd.set("<b>Défi " + st.tot + "</b> · " + st.defi.txt + (st.defi.done ? "<br><b>Réussi !</b>" + (st.defi.sol ? " Réponse : " + st.defi.sol + "." : "") : "") + " Score : " + st.score + " / " + st.tot + ".", st.defi.done ? "ok" : "warn");
      } else nd.set("Clique sur « Défi suivant » pour un objectif chiffré (grossissement, taille apparente, séparation, mise au point).", "");
    });
  }
});

SFA.sim({
  id:"b4-c01-zoom", ch:"c01", tag:"Puissances de 10 · zoom",
  titre:"Zoom 10ⁿ : du mètre à l'atome",
  resume:"Glisse sur l'échelle logarithmique : le viseur zoome sur un enfant, une fourmi, une cellule, une mitochondrie, l'ADN, un atome.",
  but:"Glisse le repère rouge sur l'échelle du bas (ou le curseur) : le viseur montre les objets de cette taille, avec la barre d'échelle. Lis l'instrument nécessaire et relève le défi.",
  aRetenir:"Chaque pas de l'échelle multiplie ou divise la taille par 10. Un globule rouge (7 µm) est environ 140 000 fois plus petit qu'un enfant d'1 m ; l'œil nu distingue ≈ 0,1 mm, le microscope optique ≈ 0,2 µm.",
  piege:"Sur une échelle logarithmique, des distances égales ne représentent pas des différences égales : de 10⁻⁶ m à 10⁻⁷ m, on divise par 10, on ne retranche pas 10⁻⁷.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.06});
    var n = k.slider("Exposant n (taille = 10ⁿ m)", -10, 0, 0.1, -5, "");
    var ro = k.readouts(["Taille", "Fois plus petit qu'1 m", "Instrument", "Objet le plus proche"]);
    var nt = k.note("", "");
    var items = [["enfant (1 m)", 0], ["main d'adulte (18 cm)", -0.74], ["fourmi (5 mm)", -2.3], ["ovule humain (0,12 mm)", -3.92], ["globule rouge (7 µm)", -5.15], ["bactérie E. coli (2 µm)", -5.7], ["mitochondrie (1 µm)", -6], ["virus grippal (100 nm)", -7], ["ribosome (25 nm)", -7.6], ["épaisseur de membrane (7 nm)", -8.15], ["diamètre de l'ADN (2 nm)", -8.7], ["molécule de glucose (≈ 1 nm)", -9.0], ["atome d'hydrogène (0,1 nm)", -10]];
    var target = null, geo = {};
    k.button("Défi : trouve la taille d'un objet", function(){ target = items[Math.floor(Math.random() * items.length)]; }, true);
    /* dessins : (x, y, d) d = diamètre/longueur en px ; renvoient rien */
    var D = [
      function(ctx, x, y, d){ ctx.fillStyle = "#f2b8a0"; ctx.beginPath(); ctx.arc(x, y - d * 0.36, d * 0.11, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#3b82c4"; S.draw.rrect(c, x - d * 0.13, y - d * 0.24, d * 0.26, d * 0.34, d * 0.06); ctx.fill(); ctx.fillStyle = "#294a77"; ctx.fillRect(x - d * 0.12, y + d * 0.1, d * 0.1, d * 0.3); ctx.fillRect(x + d * 0.02, y + d * 0.1, d * 0.1, d * 0.3); ctx.strokeStyle = "#f2b8a0"; ctx.lineWidth = d * 0.05; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - d * 0.13, y - d * 0.18); ctx.lineTo(x - d * 0.26, y + d * 0.05); ctx.moveTo(x + d * 0.13, y - d * 0.18); ctx.lineTo(x + d * 0.26, y + d * 0.05); ctx.stroke(); },
      function(ctx, x, y, d){ ctx.fillStyle = "#f2c3a8"; S.draw.rrect(c, x - d * 0.28, y - d * 0.1, d * 0.56, d * 0.42, d * 0.08); ctx.fill(); for (var i = 0; i < 4; i++){ S.draw.rrect(c, x - d * 0.28 + i * d * 0.14, y - d * 0.5 + (i === 1 || i === 2 ? -d * 0.05 : d * 0.04), d * 0.11, d * 0.45, d * 0.05); ctx.fill(); } S.draw.rrect(c, x - d * 0.5, y + d * 0.0, d * 0.25, d * 0.1, d * 0.05); ctx.fill(); },
      function(ctx, x, y, d){ ctx.fillStyle = "#4a2f27"; [[-0.3, 0.12], [0, 0.1], [0.3, 0.16]].forEach(function(p){ ctx.beginPath(); ctx.ellipse(x + d * p[0], y, d * p[1], d * p[1] * 0.75, 0, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = "#4a2f27"; ctx.lineWidth = Math.max(1, d * 0.012); for (var i = -1; i <= 1; i++){ ctx.beginPath(); ctx.moveTo(x + i * d * 0.12, y); ctx.lineTo(x + i * d * 0.2, y + d * 0.3); ctx.moveTo(x + i * d * 0.12, y); ctx.lineTo(x + i * d * 0.2, y - d * 0.3); ctx.stroke(); } },
      function(ctx, x, y, d){ S.draw.glow(c, x, y, d * 0.7, "#fff4c9", 0.9); ctx.beginPath(); ctx.arc(x, y, d * 0.42, 0, 6.2832); ctx.fillStyle = "#fbe4d4"; ctx.fill(); ctx.strokeStyle = "#d9a17f"; ctx.lineWidth = d * 0.04; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y, d * 0.12, 0, 6.2832); ctx.fillStyle = "#a9658a"; ctx.fill(); },
      function(ctx, x, y, d){ ctx.beginPath(); ctx.ellipse(x, y, d * 0.5, d * 0.46, 0, 0, 6.2832); ctx.fillStyle = "#d9534f"; ctx.fill(); ctx.strokeStyle = "#9f2b28"; ctx.lineWidth = Math.max(1, d * 0.04); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y, d * 0.22, d * 0.18, 0, 0, 6.2832); ctx.fillStyle = "#ee8a86"; ctx.fill(); },
      function(ctx, x, y, d){ ctx.fillStyle = "#e6a15b"; S.draw.rrect(c, x - d * 0.5, y - d * 0.17, d, d * 0.34, d * 0.17); ctx.fill(); ctx.strokeStyle = "#9b5f1f"; ctx.lineWidth = Math.max(1, d * 0.03); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + d * 0.5, y); ctx.bezierCurveTo(x + d * 0.75, y - d * 0.3, x + d * 0.9, y + d * 0.3, x + d * 1.1, y); ctx.stroke(); },
      function(ctx, x, y, d){ S.draw.rrect(c, x - d * 0.5, y - d * 0.28, d, d * 0.56, d * 0.28); ctx.fillStyle = "#7cc9a0"; ctx.fill(); ctx.strokeStyle = "#1f7a52"; ctx.lineWidth = Math.max(1, d * 0.035); ctx.stroke(); ctx.beginPath(); for (var i = -2; i <= 2; i++){ ctx.moveTo(x + i * d * 0.15, y - d * 0.18); ctx.lineTo(x + i * d * 0.15, y + (i % 2 ? 0.08 : 0.02) * d); } ctx.stroke(); },
      function(ctx, x, y, d){ ctx.beginPath(); ctx.arc(x, y, d * 0.4, 0, 6.2832); ctx.fillStyle = "#b7a0e6"; ctx.fill(); ctx.strokeStyle = "#6236c4"; ctx.lineWidth = Math.max(1, d * 0.03); for (var i = 0; i < 14; i++){ var a = i / 14 * 6.2832; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * d * 0.4, y + Math.sin(a) * d * 0.4); ctx.lineTo(x + Math.cos(a) * d * 0.55, y + Math.sin(a) * d * 0.55); ctx.stroke(); S.draw.dot(c, x + Math.cos(a) * d * 0.56, y + Math.sin(a) * d * 0.56, Math.max(1, d * 0.04), "#6236c4"); } ctx.stroke(); },
      function(ctx, x, y, d){ ctx.fillStyle = "#e07a8a"; ctx.beginPath(); ctx.arc(x - d * 0.18, y + d * 0.05, d * 0.3, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#c0506a"; ctx.beginPath(); ctx.arc(x + d * 0.2, y - d * 0.15, d * 0.22, 0, 6.2832); ctx.fill(); },
      function(ctx, x, y, d){ for (var i = -3; i <= 3; i++){ S.draw.dot(c, x + i * d * 0.15, y - d * 0.3, Math.max(1.5, d * 0.07), "#e8b04a"); S.draw.dot(c, x + i * d * 0.15, y + d * 0.3, Math.max(1.5, d * 0.07), "#e8b04a"); ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = Math.max(1, d * 0.03); ctx.beginPath(); ctx.moveTo(x + i * d * 0.15, y - d * 0.24); ctx.lineTo(x + i * d * 0.15, y + d * 0.24); ctx.stroke(); } },
      function(ctx, x, y, d){ ctx.lineWidth = Math.max(1.5, d * 0.04); for (var s = 0; s < 2; s++){ ctx.strokeStyle = s ? "#c43a7a" : "#2f7fd1"; ctx.beginPath(); for (var i = 0; i <= 40; i++){ var u = i / 40, xx = x - d * 0.5 + u * d, yy = y + Math.sin(u * 12.5 + s * 3.1416) * d * 0.2; i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } },
      function(ctx, x, y, d){ ctx.beginPath(); for (var i = 0; i < 6; i++){ var a = i * Math.PI / 3; i ? ctx.lineTo(x + d * 0.4 * Math.cos(a), y + d * 0.4 * Math.sin(a)) : ctx.moveTo(x + d * 0.4 * Math.cos(a), y + d * 0.4 * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = "#f7dc7a"; ctx.fill(); ctx.strokeStyle = "#7a5b12"; ctx.lineWidth = Math.max(1, d * 0.05); ctx.stroke(); S.draw.dot(c, x + d * 0.4, y, d * 0.1, "#c0321d"); },
      function(ctx, x, y, d){ S.draw.glow(c, x, y, d * 0.7, "#8ec5ff", 0.8); S.draw.dot(c, x, y, Math.max(2, d * 0.1), "#c0321d"); ctx.beginPath(); ctx.arc(x, y, d * 0.4, 0, 6.2832); ctx.strokeStyle = "rgba(47,127,209,.6)"; ctx.lineWidth = Math.max(1, d * 0.03); ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); }
    ];
    var LOC = [[0, 0], [-.2, .5], [.35, .25], [-.45, -.2], [.1, -.5], [-.35, .1], [.35, -.1], [-.2, .35], [.3, .4], [-.4, -.3], [.1, .5], [-.3, .5], [.4, -.35]];
    c.pointer(function(type, p){ if ((type === "down" || type === "drag") && geo.L && p.y > geo.ry - 32){ var v = -(p.x - geo.L) / (geo.R - geo.L) * 10; n.set(Math.round(Math.max(-10, Math.min(0, v)) * 10) / 10); k.redraw(); } });
    c.cv.style.touchAction = "pan-y";
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, L = 24, Rr = W - 24, vr = Math.min(W * 0.36, H * 0.3), vcx = W / 2, vcy = vr + 12;
      geo = {L:L, R:Rr, ry:vcy + vr + 40};
      var FOV = Math.pow(10, n.value + 1);       /* diamètre du viseur, en m */
      /* viseur */
      ctx.save(); ctx.beginPath(); ctx.arc(vcx, vcy, vr, 0, 6.2832); ctx.clip();
      var vg = ctx.createRadialGradient(vcx, vcy, vr * 0.2, vcx, vcy, vr); vg.addColorStop(0, "#fbfcff"); vg.addColorStop(1, "#dfe7f5"); ctx.fillStyle = vg; ctx.fillRect(vcx - vr, vcy - vr, 2 * vr, 2 * vr);
      var near = items.reduce(function(a, b){ return Math.abs(b[1] - n.value) < Math.abs(a[1] - n.value) ? b : a; });
      var order = items.map(function(it, i){ return i; }).sort(function(a, b){ return items[b][1] - items[a][1]; });
      order.forEach(function(i){
        var it = items[i], size = Math.pow(10, it[1]) * (i === 0 ? 1 : 1), r = size / FOV, d = r * 2 * vr; if (d < 3 || d > 7 * vr) return;
        var al = Math.min(1, (d - 3) / 12) * (d > vr * 1.3 ? 0.3 : 1) * (d > 2.4 * vr ? Math.max(0, 1 - (d - 2.4 * vr) / (3 * vr)) : 1);
        var lx = d > vr * 0.9 ? 0 : LOC[i][0] * vr * 0.7, ly = d > vr * 0.9 ? 0 : LOC[i][1] * vr * 0.7;
        ctx.save(); ctx.globalAlpha = al; D[i](ctx, vcx + lx, vcy + ly, d); ctx.restore();
        if (d > 16 && d < vr * 1.4){ ctx.save(); ctx.globalAlpha = al; S.draw.label(c, it[0].replace(/ \(.*\)/, ""), vcx + lx, vcy + ly + Math.min(d * 0.55, vr * 0.85) + 8, {color:P.ink, size:10}); ctx.restore(); }
      });
      ctx.restore();
      ctx.beginPath(); ctx.arc(vcx, vcy, vr, 0, 6.2832); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 4; ctx.stroke(); ctx.beginPath(); ctx.arc(vcx, vcy, vr + 5, 0, 6.2832); ctx.strokeStyle = "rgba(15,27,45,.12)"; ctx.lineWidth = 4; ctx.stroke();
      /* barre d'échelle = 10^n m */
      var bl = Math.pow(10, n.value) / FOV * 2 * vr; S.draw.line(c, vcx - bl / 2, vcy + vr - 14, vcx + bl / 2, vcy + vr - 14, P.red, 3.5); S.draw.label(c, B4.len(Math.pow(10, n.value)), vcx, vcy + vr - 28, {color:P.red, size:11});
      S.draw.label(c, "viseur : " + B4.len(FOV) + " de large", vcx, vcy + vr + 16, {color:"#5f6b7a", size:10});
      /* règle logarithmique */
      var ry = geo.ry + 6; function PX(e){ return L + (-e) / 10 * (Rr - L); }
      var bands = [["œil nu", 0, -4, "#fde68a"], ["optique", -4, -6.7, "#bfdbfe"], ["électronique", -6.7, -9.7, "#ddd6fe"]];
      bands.forEach(function(b){ S.draw.rrect(c, PX(b[1]), ry + 24, PX(b[2]) - PX(b[1]) - 2, 20, 5); ctx.fillStyle = b[3]; ctx.fill(); S.draw.text(c, b[0], (PX(b[1]) + PX(b[2])) / 2, ry + 34, {size:10.5, color:P.ink}); });
      S.draw.line(c, L, ry, Rr, ry, P.ink, 2);
      for (var e = 0; e >= -10; e--){ S.draw.line(c, PX(e), ry - 6, PX(e), ry + 6, P.ink, 2); S.draw.text(c, e === 0 ? "1 m" : "10" + String(e).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]; }), PX(e), ry + 17, {size:9.5, color:"#5f6b7a"}); }
      items.forEach(function(it){ S.draw.dot(c, PX(it[1]), ry, 3.5, P.teal); });
      var xm = PX(n.value); S.draw.line(c, xm, ry - 14, xm, ry + 50, P.red, 2.5); S.draw.dot(c, xm, ry - 14, 7, P.red);
      var m = Math.pow(10, n.value);
      var inst = n.value > -4 ? "œil nu" : n.value >= -6.7 ? "microscope optique" : n.value >= -9.7 ? "microscope électronique" : "techniques spéciales (≪ 0,2 nm)";
      ro.set(0, B4.len(m)); ro.set(1, S.sci(Math.pow(10, -n.value), 3)); ro.set(2, inst); ro.set(3, near[0]);
      if (target){
        var okc = Math.abs(n.value - target[1]) <= 0.3;
        nt.set("Défi : place le repère sur la taille de « " + target[0].replace(/ \(.*\)/, "") + " ». " + (okc ? "Bravo, c'est bien l'ordre de grandeur (" + target[0].replace(/.*\(|\)/g, "") + ") !" : "Tu en es à " + B4.len(m) + "."), okc ? "ok" : "warn");
      } else nt.set("Taille de l'objet voisin : " + near[0] + ". Tout à gauche : l'échelle humaine ; tout à droite : l'atome.", "");
    });
  }
});

SFA.sim({
  id:"b4-c01-mesure", ch:"c01", tag:"Mesure",
  titre:"Mesurer une cellule avec la barre d'échelle",
  resume:"Déplace les deux extrémités d'une règle sur une micrographie et convertis en taille réelle.",
  but:"Glisse les points rouges (souris ou doigt) pour mesurer le noyau, puis compare avec la vraie valeur.",
  aRetenir:"Taille réelle = longueur mesurée sur l'image ÷ grossissement. Avec une barre d'échelle : taille réelle = (longueur mesurée ÷ longueur de la barre) × valeur de la barre.",
  piege:"Ne mesure pas en « cm sur l'écran » sans la barre d'échelle : l'image peut être agrandie ou réduite, seul le rapport avec la barre est fiable.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.72});
    var st = {bar:10, Dc:40, Dn:12, A:{x:0.3, y:0.88}, B:{x:0.55, y:0.88}, seed:3, rev:false, drag:null};
    function neu(){
      var bars = [5, 10, 20, 50], mult = [3, 3.5, 4, 4.5, 5], nf = [0.25, 0.3, 0.35, 0.4];
      st.bar = bars[Math.floor(Math.random() * bars.length)];
      st.Dc = Math.round(st.bar * mult[Math.floor(Math.random() * mult.length)] * 10) / 10;
      st.Dn = Math.round(st.Dc * nf[Math.floor(Math.random() * nf.length)] * 10) / 10;
      st.seed = 1 + Math.floor(Math.random() * 9999); st.rev = false;
      st.A = {x:0.3, y:0.9}; st.B = {x:0.5, y:0.9};
    }
    neu();
    var ro = k.readouts(["Longueur mesurée (image)", "Barre d'échelle (image)", "Taille réelle mesurée", "Vraie valeur"]);
    var nt = k.note("", "");
    k.button("Nouvelle image", function(){ neu(); }, true);
    k.button("Révéler la vraie valeur", function(){ st.rev = true; });
    function geo(){ var cellPx = 0.7 * c.H; var ppu = cellPx / st.Dc; return {cellPx:cellPx, ppu:ppu}; }
    c.pointer(function(type, p){
      var fx = p.x / c.W, fy = p.y / c.H;
      if (type === "down"){ var da = Math.hypot(fx - st.A.x, (fy - st.A.y) * c.H / c.W), db = Math.hypot(fx - st.B.x, (fy - st.B.y) * c.H / c.W); st.drag = da < db ? "A" : "B"; }
      if ((type === "down" || type === "drag") && st.drag){ st[st.drag] = {x:Math.max(0.02, Math.min(0.98, fx)), y:Math.max(0.03, Math.min(0.97, fy))}; k.redraw(); }
      if (type === "up") st.drag = null;
    });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, g = geo(), cx = W / 2, cy = H * 0.46, rnd = B4.rng(st.seed);
      ctx.fillStyle = "#f3f5f9"; ctx.fillRect(0, 0, W, H);
      B4.ell(c, cx, cy, g.cellPx / 2, g.cellPx / 2 * 0.95, "rgba(150,200,170,.35)", B4.pal.green, 2.5);
      var nx = cx + (rnd() - 0.5) * (g.cellPx / 2 - st.Dn * g.ppu / 2) * 0.8, ny = cy + (rnd() - 0.5) * 0.3 * g.cellPx * 0.3;
      for (var i = 0; i < 7; i++){ var a = rnd() * 6.28, r = (0.2 + rnd() * 0.22) * g.cellPx; B4.ell(c, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.9, g.cellPx * 0.04, g.cellPx * 0.02, "rgba(180,83,9,.4)", null, 0, rnd() * 3); }
      B4.ell(c, nx, ny, st.Dn * g.ppu / 2, st.Dn * g.ppu / 2, "rgba(30,63,143,.4)", B4.pal.acc, 2);
      B4.ell(c, nx + st.Dn * g.ppu * 0.1, ny - st.Dn * g.ppu * 0.1, st.Dn * g.ppu * 0.1, st.Dn * g.ppu * 0.1, "rgba(30,63,143,.65)");
      var bpx = st.bar * g.ppu, bx = W - 20 - bpx, by = H - 18;
      S.draw.line(c, bx, by, bx + bpx, by, B4.pal.ink, 4); S.draw.line(c, bx, by - 6, bx, by + 6, B4.pal.ink, 2); S.draw.line(c, bx + bpx, by - 6, bx + bpx, by + 6, B4.pal.ink, 2);
      B4.txt(c, st.bar + " µm", bx + bpx / 2, by - 14, B4.pal.ink, 13);
      var ax = st.A.x * W, ay = st.A.y * H, bx2 = st.B.x * W, by2 = st.B.y * H, Lpx = Math.hypot(bx2 - ax, by2 - ay);
      S.draw.line(c, ax, ay, bx2, by2, B4.pal.red, 3); S.draw.dot(c, ax, ay, 9, B4.pal.red); S.draw.dot(c, bx2, by2, 9, B4.pal.red);
      var real = Lpx / g.ppu;
      ro.set(0, S.fmt(Lpx, 0) + " px"); ro.set(1, S.fmt(bpx, 0) + " px = " + st.bar + " µm"); ro.set(2, S.fmt(real, 1) + " µm"); ro.set(3, st.rev ? S.fmt(st.Dn, 1) + " µm" : "?");
      if (st.rev){ var err = Math.abs(real - st.Dn) / st.Dn * 100; nt.set("Diamètre réel du noyau : " + S.fmt(st.Dn, 1) + " µm ; ta mesure : " + S.fmt(real, 1) + " µm (écart " + S.fmt(err, 0) + " %). " + (err <= 10 ? "Très bien !" : "Place les points exactement sur le bord du noyau."), err <= 10 ? "ok" : "warn"); }
      else nt.set("Mesure le diamètre du noyau (disque bleu) : règle = " + S.fmt(Lpx, 0) + " px ; barre = " + S.fmt(bpx, 0) + " px pour " + st.bar + " µm. Calcul : " + S.fmt(Lpx, 0) + " ÷ " + S.fmt(bpx, 0) + " × " + st.bar + " = " + S.fmt(real, 1) + " µm.", "");
    });
  }
});

/* <v8 b4-c01-comparer> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : trois cellules dessinées en grand, une même structure s'allume dans chacune ou manque ; puis les trois à la même échelle */
var PT = {
  adn: {n: "ADN", c: "#6236c4", h: [1, 1, 1], p: [["ADN libre"], ["ADN dans le noyau", "ADN (noyau)"], ["ADN dans le noyau", "ADN (noyau)"]], s: ["libre chez la bactérie, dans le noyau chez les deux autres", "libre chez la bactérie, sinon dans le noyau"], ro: ["oui, libre", "oui, dans le noyau", "oui, dans le noyau"]},
  noyau: {n: "Noyau", c: "#1a5fa8", h: [0, 1, 1], p: [["pas de noyau"], ["un noyau"], ["un noyau"]], s: ["la bactérie n'en a pas : c'est une procaryote", "la bactérie n'en a pas : procaryote"], ro: ["non", "oui", "oui"]},
  mito: {n: "Mitochondries", c: "#c2560c", h: [0, 1, 1], p: [["pas de mitochondrie", "aucune"], ["mitochondries"], ["mitochondries"]], s: ["animale et végétale : la respiration s'y déroule", "la respiration s'y déroule"], ro: ["non", "oui", "oui"]},
  chloro: {n: "Chloroplastes", c: "#0f7a5c", h: [0, 0, 1], p: [["pas de chloroplaste", "aucun"], ["pas de chloroplaste", "aucun"], ["chloroplastes"]], s: ["ici, seule la cellule végétale fait la photosynthèse", "seule la végétale fait la photosynthèse"], ro: ["non", "non", "oui"]},
  paroi: {n: "Paroi", c: "#8a5a17", h: [1, 0, 1], p: [["paroi"], ["pas de paroi"], ["paroi de cellulose", "paroi"]], s: ["la cellule animale n'a que sa membrane", "l'animale n'a que sa membrane"], ro: ["oui", "non", "oui, cellulose"]},
  vac: {n: "Grande vacuole", c: "#0e7f96", h: [0, 0, 1], p: [["pas de grande vacuole", "pas de vacuole"], ["pas de grande vacuole", "pas de vacuole"], ["grande vacuole"]], s: ["une réserve d'eau et de sels, chez la végétale", "réserve d'eau, chez la végétale"], ro: ["non", "non", "oui"]},
  ribo: {n: "Ribosomes", c: "#3f5573", h: [1, 1, 1], p: [["ribosomes"], ["ribosomes"], ["ribosomes"]], s: ["ils fabriquent les protéines, dans toutes les cellules", "ils fabriquent les protéines"], ro: ["oui", "oui", "oui"]},
  mem: {n: "Membrane", c: "#b8336a", h: [1, 1, 1], p: [["membrane"], ["membrane"], ["membrane"]], s: ["elle limite la cellule et contrôle les échanges", "elle limite chaque cellule"], ro: ["oui", "oui", "oui"]}
}, OR = ["adn", "noyau", "mito", "chloro", "paroi", "vac", "ribo", "mem"], NOM = ["Bactérie", "Cellule animale", "Cellule végétale"], TA = [2, 20, 80];
SFA.sim({
  id: "b4-c01-comparer", ch: "c01", tag: "Comparaison · trois cellules",
  titre: "Bactérie, cellule animale, cellule végétale",
  resume: "Une même structure s'allume dans les trois cellules, ou manque : ADN, noyau, mitochondries, chloroplastes, paroi. Puis les trois cellules à la même échelle.",
  but: "Clique une structure dans une cellule (ou choisis-la dans la liste) : elle s'allume partout où elle existe. Passe ensuite à la même échelle pour comparer les tailles réelles.",
  aRetenir: "Toutes les cellules ont une membrane, des ribosomes et de l'ADN (rare exception : nos globules rouges, qui perdent leur ADN et leurs ribosomes en mûrissant). Les cellules eucaryotes (animales, végétales) ont un noyau délimité par une enveloppe et des mitochondries ; les bactéries (procaryotes) ont leur ADN libre dans le cytoplasme. Des trois, seule la cellule végétale a des chloroplastes, une grande vacuole et une paroi de cellulose.",
  piege: "Les bactéries ont bien de l'ADN : c'est l'enveloppe du noyau qui manque. Les cellules végétales ont aussi des mitochondries. Et une cellule de racine, à l'abri de la lumière, n'a pas de chloroplastes.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25, TAU = 6.28319, G = {hit: []};
    var st = {T: 0, sel: null, prev: null, uc: 1, z: 0, zc: 0, su: "s", touch: false};
    var sg = k.seg("Structure à chercher", OR.map(function(p){ return [p, PT[p].n]; }), "", function(v){ stop(); choisir(v); });
    var se = k.seg("Échelle", [["p", "chaque cellule en grand"], ["m", "la même pour les trois"]], "p", function(v){ stop(); st.zc = v === "m" ? 1 : 0; if (v === "m"){ if (st.sel){ st.der = st.sel; st.prev = st.sel; st.sel = null; st.uc = 0; } sg.set(""); st.su = "t"; } else choisir(st.sel || st.der || "adn"); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Structure observée", "Bactérie", "Cellule animale", "Cellule végétale"]), nt = D.note(k);
    function choisir(p){ if (p !== st.sel){ st.prev = st.sel; st.sel = p; st.uc = 0; } st.su = "s"; sg.set(p); }
    function stop(){ if (demo.on){ demo.stop(); st.uc = 1; st.zc = st.z > 0.5 ? 1 : 0; se.set(st.zc ? "m" : "p"); if (!st.sel && !st.zc) choisir("adn"); st.su = st.zc ? "t" : "s"; } st.touch = true; }
    /* ---- démo : tout l'état se déduit de t ---- */
    var PL = [[0, null], [1.8, "adn"], [5.2, "noyau"], [8.4, "mito"], [11.5, "chloro"], [14.4, "paroi"], [17.4, null]];
    function drive(t){ var i = 0; PL.forEach(function(z, j){ if (t >= z[0]) i = j; }); st.sel = PL[i][1]; st.prev = i ? PL[i - 1][1] : null; st.uc = i ? D.u(t, PL[i][0], PL[i][0] + 0.45) : 1; st.z = st.zc = D.ease(D.u(t, 17.7, 20)); st.su = t >= 17.4 ? "t" : "s"; sg.set(st.sel || ""); se.set(t >= 17.7 ? "m" : "p"); }
    function entete(p){ var n = PT[p].h[0] + PT[p].h[1] + PT[p].h[2]; return [[[PT[p].n + " : " + n + (n > 1 ? " cellules" : " cellule") + " sur 3", PT[p].c]], PT[p].s]; }
    var TIT = [[["Bactérie : 10 fois plus petite", D.INK]], ["≈ 2 µm, contre ≈ 20 µm (animale) et ≈ 80 µm (végétale)", "≈ 2 µm, contre ≈ 20 et ≈ 80 µm"]];
    function titre(t){ if (t < 1.8) return ["Qu'ont-elles en commun ?", ["une bactérie, une cellule animale, une cellule végétale", "bactérie, animale, végétale"]]; if (st.sel) return entete(st.sel); if (t < 20) return ["Et à la même échelle ?", ["on ramène les trois dessins au même grossissement", "un seul grossissement pour les trois"]]; return TIT; }
    /* ---- gestes ---- */
    function vise(p){ var b = null, bd = 1e9; G.hit.forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]) - h[3]; if (d < 5 && d < bd){ bd = d; b = h[0]; } }); if (b) return b;
      (G.zo || []).forEach(function(z){ if (Math.abs(p.x - z[0]) < z[2] + 7 && Math.abs(p.y - z[1]) < z[3] + 7){ var e = Math.max(Math.abs(p.x - z[0]) - z[2], Math.abs(p.y - z[1]) - z[3]); b = e > -9 ? z[4] : z[5] && D.inBox(z[5], p) ? "vac" : "ribo"; } }); return b; }
    c.pointer(function(ty, q){ var p = V.pt(q), h = vise(p); if (ty === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; } if (ty === "down" && h){ stop(); choisir(h); k.redraw(); } });
    /* ---- opacité et éclat d'une structure ---- */
    function va(s, p){ return !s || s === p ? 1 : s === "adn" && p === "noyau" ? 0.42 : s === "noyau" && p === "adn" ? 0.6 : 0.16; }
    function A(p){ return D.lerp(va(st.prev, p), va(st.sel, p), D.ease(st.uc)); }
    function E(p){ return st.sel === p ? D.ease(st.uc) * (0.72 + 0.28 * Math.sin(st.T * 4)) : 0; }
    function part(ctx, p, fn){ ctx.save(); ctx.globalAlpha *= A(p); fn(E(p)); ctx.restore(); }
    function lueur(ctx, p, e, b){ if (e > 0.02){ ctx.shadowColor = D.rgba(D.dk(ctx) ? D.shade(PT[p].c, 0.45) : PT[p].c, 0.9 * e); ctx.shadowBlur = b || 14; } }
    var RN = (function(){ var s = 7, L = [], i; function r(){ s = (s * 48271) % 2147483647; return s / 2147483647; } for (i = 0; i < 90; i++) L.push([r(), r(), r()]); return L; })();
    function H1(ctx, p, x, y, r){ var m = ctx.getTransform(), z = G.m0, X = m.a * x + m.c * y + m.e, Y = m.b * x + m.d * y + m.f; G.hit.push([p, (X - z.e) / z.a, (Y - z.f) / z.d, r * Math.hypot(m.a, m.b) / z.a]); }
    /* ---- organites ---- */
    function mito(ctx, x, y, a, L){ var h = L * 0.24; part(ctx, "mito", function(e){ ctx.translate(x, y); ctx.rotate(a); H1(ctx, "mito", 0, 0, L * 0.42); ctx.save(); lueur(ctx, "mito", e); D.rr(ctx, -L / 2, -h, L, 2 * h, h); ctx.fillStyle = D.lin(ctx, 0, -h, 0, h, [[0, "#ffd9ad"], [0.5, "#f0a35c"], [1, "#c86a24"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#93430c"; ctx.lineWidth = Math.max(1.1, L * 0.045); ctx.stroke();
        ctx.beginPath(); var n = 5, w = L * 0.74, i; for (i = 0; i < n; i++){ var xx = -w / 2 + w * i / (n - 1), u = i % 2 ? 1 : -1; ctx.moveTo(xx, u * h * 0.82); ctx.lineTo(xx + L * 0.02, -u * h * 0.34); } ctx.lineWidth = Math.max(1.1, L * 0.05); ctx.lineCap = "round"; ctx.strokeStyle = "#8f3f0a"; ctx.stroke(); }); }
    function chloro(ctx, x, y, a, L){ var h = L * 0.3; part(ctx, "chloro", function(e){ ctx.translate(x, y); ctx.rotate(a); H1(ctx, "chloro", 0, 0, L * 0.42); ctx.save(); lueur(ctx, "chloro", e, 16); ctx.beginPath(); ctx.ellipse(0, 0, L / 2, h, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, -L * 0.14, -h * 0.4, 1, L * 0.56, [[0, "#b9e8a4"], [0.55, "#5fb356"], [1, "#2c7d3a"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#1d5a2b"; ctx.lineWidth = Math.max(1, L * 0.035); ctx.stroke();
        for (var i = -1; i <= 1; i++) for (var j = 0; j < 3; j++){ ctx.fillStyle = "#1f6b30"; D.rr(ctx, i * L * 0.25 - L * 0.08, (j - 1) * L * 0.085 - L * 0.028 + (i ? 0 : L * 0.02), L * 0.16, L * 0.056, 1); ctx.fill(); } }); }
    function noyau(ctx, x, y, r){ part(ctx, "noyau", function(e){ H1(ctx, "noyau", x, y, r * 0.95); ctx.save(); lueur(ctx, "noyau", e, 20); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, "#f3f7ff"], [0.55, "#c6d8f4"], [1, "#86a8dc"]])); ctx.restore(); ctx.strokeStyle = "#1a5fa8"; ctx.lineWidth = r * 0.07; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke(); ctx.save(); ctx.setLineDash([r * 0.34, r * 0.13]); ctx.lineWidth = r * 0.045; ctx.beginPath(); ctx.arc(x, y, r * 0.88, 0, TAU); ctx.stroke(); ctx.restore(); D.disc(ctx, x + r * 0.36, y + r * 0.3, r * 0.2, "#5d7fbf"); });
      part(ctx, "adn", function(e){ lueur(ctx, "adn", e, 12); fil(ctx, x - r * 0.08, y - r * 0.06, r * 0.62, r * 0.6, r * 0.085, 3); }); }
    /* fil d'ADN pelotonné */
    function fil(ctx, x, y, a, b, w, sd, nu){ var i, n = nu ? 260 : 130, P = []; for (i = 0; i <= n; i++){ var s = i / n * TAU; P.push(nu ? [x + a * (0.74 * Math.cos(s) + 0.3 * Math.cos(11 * s + 0.6) * (0.75 + 0.25 * Math.sin(3 * s))), y + b * (0.52 * Math.sin(s) + 0.5 * Math.sin(10 * s) + 0.16 * Math.sin(4 * s + 1))] : [x + a * (0.6 * Math.sin(3 * s + sd) + 0.4 * Math.sin(7 * s + 1.3 * sd)), y + b * (0.6 * Math.cos(2 * s + sd * 0.7) + 0.4 * Math.sin(5 * s + sd))]); } [["#4a2399", 1], ["#8a63e0", 0.45]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = w * z[1]; ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.shadowBlur = 0; }); }
    function ribos(ctx, L, r){ part(ctx, "ribo", function(e){ var R = r * (1 + 0.75 * e); L.forEach(function(q, i){ var x = q[0] + 1.6 * Math.sin(st.T * 1.3 + i * 2.1), y = q[1] + 1.6 * Math.cos(st.T * 1.1 + i * 1.7); D.disc(ctx, x, y, R, "#3f5573"); D.disc(ctx, x - R * 0.25, y - R * 0.3, R * 0.4, "#a9bbd3"); }); }); }
    function ombre(ctx, dk){ if (!dk){ ctx.shadowColor = "rgba(30,50,80,.24)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; } }
    /* ---- bactérie : L = longueur (2 µm), h = épaisseur ---- */
    function bacterie(ctx, L, h, dk){ var i, x, y, w = h * 0.085, P = [];
      ctx.lineCap = "round"; ctx.globalAlpha *= 1; ctx.save(); ctx.globalAlpha *= A("autre"); ctx.strokeStyle = dk ? "#d9b98a" : "#8a6a3c"; ctx.lineWidth = h * 0.045; ctx.beginPath(); for (i = 0; i <= 40; i++){ x = L / 2 + i / 40 * L * 0.28; y = Math.sin(i * 0.42 - st.T * 7) * h * 0.12 * Math.min(1, i / 8); if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y); } ctx.stroke(); ctx.lineWidth = Math.max(0.8, h * 0.018); ctx.beginPath(); for (i = 0; i < 12; i++){ x = -L * 0.32 + L * 0.64 * i / 11; var sg2 = i % 2 ? 1 : -1; ctx.moveTo(x, sg2 * h / 2); ctx.lineTo(x + Math.sin(st.T * 2 + i) * 2, sg2 * (h / 2 + h * 0.1)); } ctx.stroke(); ctx.restore();
      ctx.save(); ombre(ctx, dk); D.rr(ctx, -L / 2, -h / 2, L, h, h / 2); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, "#fffaf0"], [0.6, "#fbeccb"], [1, "#eccf98"]]); ctx.fill(); ctx.restore();
      part(ctx, "paroi", function(e){ lueur(ctx, "paroi", e, 18); D.rr(ctx, -L / 2 + w / 2, -h / 2 + w / 2, L - w, h - w, h / 2); ctx.strokeStyle = "#b07a2c"; ctx.lineWidth = w * (1 + 0.25 * e); ctx.stroke(); });
      part(ctx, "mem", function(e){ lueur(ctx, "mem", e, 12); var q = w * 1.65; D.rr(ctx, -L / 2 + q, -h / 2 + q, L - 2 * q, h - 2 * q, h / 2); ctx.strokeStyle = "#b8336a"; ctx.lineWidth = w * (0.38 + 0.3 * e); ctx.stroke(); });
      for (i = 0; i < 26; i++){ x = (RN[i][0] - 0.5) * L * 0.8; y = (RN[i][1] - 0.5) * h * 0.64; if (Math.abs(x) < L * 0.27 && Math.abs(y) < h * 0.22) y += (y < 0 ? -1 : 1) * h * 0.16; if (Math.abs(x) > L * 0.33) y *= 0.7; P.push([x, y]); } ribos(ctx, P, h * 0.026);
      part(ctx, "adn", function(e){ lueur(ctx, "adn", e, 14); fil(ctx, 0, 0, L * 0.27, h * 0.24, h * 0.04, 1.2, 1); H1(ctx, "adn", 0, 0, h * 0.24); H1(ctx, "adn", -L * 0.15, 0, h * 0.2); H1(ctx, "adn", L * 0.15, 0, h * 0.2); }); }
    /* ---- cellule animale : demi-axes a (20 µm de large), b ---- */
    function animale(ctx, a, b, dk){ var i, P = [], M; function bord(f){ ctx.beginPath(); for (var j = 0; j <= 72; j++){ var s = j / 72 * TAU, r = 0.965 * f * (1 + 0.032 * Math.sin(3 * s + 0.8 + 0.25 * Math.sin(st.T * 0.8)) + 0.02 * Math.sin(5 * s - st.T * 0.5)); if (j) ctx.lineTo(a * r * Math.cos(s), b * r * Math.sin(s)); else ctx.moveTo(a * r, b * r * Math.sin(s)); } ctx.closePath(); }
      ctx.save(); ombre(ctx, dk); bord(1); ctx.fillStyle = D.rad(ctx, -a * 0.25, -b * 0.3, a * 0.1, Math.max(a, b) * 1.1, [[0, "#fff8f6"], [0.65, "#fde3dc"], [1, "#f3bdb4"]]); ctx.fill(); ctx.restore();
      part(ctx, "mem", function(e){ lueur(ctx, "mem", e, 18); bord(1); ctx.strokeStyle = "#b8336a"; ctx.lineWidth = a * (0.034 + 0.02 * e); ctx.stroke(); ctx.shadowBlur = 0; bord(1); ctx.strokeStyle = "#f7c6d8"; ctx.lineWidth = a * 0.01; ctx.stroke(); });
      ctx.save(); ctx.globalAlpha *= A("autre"); ctx.strokeStyle = "#c98b9b"; ctx.lineCap = "round"; ctx.lineWidth = a * 0.024; for (i = 0; i < 3; i++){ ctx.beginPath(); ctx.ellipse(-a * 0.08, -b * 0.06, a * (0.47 + 0.075 * i), a * (0.47 + 0.075 * i), 0, 0.15 + 0.06 * i, 1.35 - 0.05 * i); ctx.stroke(); } ctx.restore();
      for (i = 0; i < 46; i++){ var q = Math.sqrt(0.2 + 0.8 * RN[i][0]) * 0.84, s = RN[i][1] * TAU, x = a * q * Math.cos(s), y = b * q * Math.sin(s); if (Math.hypot(x + a * 0.08, y + b * 0.06) > a * 0.43) P.push([x, y]); } ribos(ctx, P, a * 0.017);
      noyau(ctx, -a * 0.08, -b * 0.06, a * 0.37); M = [[0.55, -0.5, 0.7], [-0.42, -0.68, -0.4], [-0.68, 0.16, 1.35], [-0.32, 0.64, 0.35], [0.36, 0.72, -0.35], [0.72, 0.16, 1.7]]; M.forEach(function(m, j){ mito(ctx, a * m[0] + 2.2 * Math.sin(st.T * 0.9 + j * 1.9), b * m[1] + 2.2 * Math.cos(st.T * 0.7 + j), m[2] + 0.12 * Math.sin(st.T * 0.6 + j), a * 0.31); }); }
    /* ---- cellule végétale : demi-largeur a, demi-hauteur b (80 µm de haut) ---- */
    function vegetale(ctx, a, b, dk){ var w = a * 0.085, i, g = a * 0.36, P = [], vx0 = -a + w + g, vx1 = a - w - g, vy0 = -b + w + g * 1.12, vy1 = b - w - g * 1.12, ny = b * 0.2, nx = -a + w + a * 0.31, nr = a * 0.25;
      ctx.save(); ombre(ctx, dk); D.rr(ctx, -a, -b, 2 * a, 2 * b, a * 0.17); ctx.fillStyle = D.lin(ctx, -a, -b, a, b, [[0, "#f6fbea"], [0.6, "#e2f1cb"], [1, "#c5dfa3"]]); ctx.fill(); ctx.restore();
      part(ctx, "paroi", function(e){ lueur(ctx, "paroi", e, 20); D.rr(ctx, -a + w / 2, -b + w / 2, 2 * a - w, 2 * b - w, a * 0.15); ctx.strokeStyle = "#8d9a45"; ctx.lineWidth = w * (1 + 0.2 * e); ctx.stroke(); ctx.shadowBlur = 0; ctx.strokeStyle = "#cdd595"; ctx.lineWidth = w * 0.3; ctx.stroke(); });
      part(ctx, "mem", function(e){ lueur(ctx, "mem", e, 14); var q = w * 1.45; D.rr(ctx, -a + q, -b + q, 2 * a - 2 * q, 2 * b - 2 * q, a * 0.12); ctx.strokeStyle = "#b8336a"; ctx.lineWidth = a * (0.018 + 0.022 * e); ctx.stroke(); });
      part(ctx, "vac", function(e){ ctx.save(); lueur(ctx, "vac", e, 20); D.rr(ctx, vx0, vy0, vx1 - vx0, vy1 - vy0, a * 0.3); ctx.fillStyle = D.lin(ctx, vx0, vy0, vx1, vy1, [[0, "#e6f7fd"], [0.5, "#bfe5f4"], [1, "#8cc8e2"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = "#3d9cbb"; ctx.lineWidth = a * 0.018; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.5)"; D.rr(ctx, vx0 + a * 0.1, vy0 + a * 0.22, a * 0.07, (vy1 - vy0) * 0.3, a * 0.035); ctx.fill(); });
      D.disc(ctx, nx, ny, nr * 1.24, "#e6f3d1");
      for (i = 0; i < 74; i++){ var u = RN[i][0], sd = i % 4, x = sd < 2 ? (sd ? 1 : -1) * (a - w - g * (0.2 + 0.62 * RN[i][2])) : (u - 0.5) * 1.6 * a, y = sd < 2 ? (u - 0.5) * 1.84 * b : (sd === 2 ? -1 : 1) * (b - w - g * (0.2 + 0.7 * RN[i][2])); if (Math.hypot(x - nx, y - ny) > nr * 1.15) P.push([x, y]); } ribos(ctx, P, a * 0.015);
      noyau(ctx, nx, ny, nr);
      var o = g * 0.52, C = [[-1, -0.62], [-1, -0.3], [-1, -0.02], [-1, 0.52], [1, -0.7], [1, -0.4], [1, 0.2], [1, 0.5]], d = 5 * Math.sin(st.T * 0.6); C.forEach(function(q, j){ chloro(ctx, q[0] * (a - w - o), b * q[1] - q[0] * d, 1.5708 + 0.07 * Math.sin(st.T * 0.8 + j * 2), a * 0.36); }); [[-0.42, -1], [0.3, -1], [-0.2, 1], [0.48, 1]].forEach(function(q, j){ chloro(ctx, a * q[0] + q[1] * d * 0.6, q[1] * (b - w - o), 0.08 * Math.sin(st.T * 0.7 + j), a * 0.36); });
      [[1, -0.13, 1.35], [-1, 0.73, 1.75], [1, 0.76, 1.4]].forEach(function(q, j){ mito(ctx, q[0] * (a - w - o), b * q[1] - q[0] * d, q[2] + 0.1 * Math.sin(st.T + j), a * 0.23); });
      return [vx0, vy0, vx1, vy1]; }
    /* ---- verdict sous une cellule : coche ou croix, et texte ---- */
    function verdict(ctx, i, x, y, mx){ if (!st.sel || st.uc < 0.35) { if (demo.on && demo.t < 1.8) D.T(ctx, "?", x, y, {s: 18, w: 800, c: D.MUT}); return; } var p = PT[st.sel], ok = p.h[i], s = 14, t = D.pick(ctx, p.p[i], 13.4, 800, mx - 40), w, col = ok ? D.GREEN : D.RED; while (s > 12.2 && D.tw(ctx, t, s, 800) > mx - 40) s -= 0.2; w = D.tw(ctx, t, s, 800) + 38;
      ctx.save(); ctx.globalAlpha *= D.u(st.uc, 0.35, 0.9); D.raw(ctx, function(){ D.rr(ctx, x - w / 2, y - 13, w, 26, 13); ctx.fillStyle = D.dk(ctx) ? D.rgba(D.nt(ctx, col), 0.16) : D.rgba(col, 0.09); ctx.fill(); }); D.disc(ctx, x - w / 2 + 14, y, 8.5, col); D.raw(ctx, function(){ var q = x - w / 2 + 14, cc = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[q - 3.8, y + 0.2], [q - 1, y + 3.2], [q + 4, y - 3]], cc, 2.2); else { D.line(ctx, [[q - 3, y - 3], [q + 3, y + 3]], cc, 2.2); D.line(ctx, [[q + 3, y - 3], [q - 3, y + 3]], cc, 2.2); } }); D.T(ctx, t, x - w / 2 + 27, y + 0.5, {s: s, w: 800, c: col, a: "left"}); ctx.restore(); }
    function barre(ctx, x, y, L, t){ D.line(ctx, [[x - L, y], [x, y]], D.INK, 3); D.line(ctx, [[x - L, y - 4], [x - L, y + 4]], D.INK, 1.6); D.line(ctx, [[x, y - 4], [x, y + 4]], D.INK, 1.6); D.T(ctx, t, x - L / 2, y - 11, {s: 12.4, w: 700}); }
    /* cote d'une longueur entre deux points */
    function cote(ctx, x0, y0, x1, y1){ D.arrow(ctx, (x0 + x1) / 2, (y0 + y1) / 2, x0, y0, D.INK, 1.8, 7); D.arrow(ctx, (x0 + x1) / 2, (y0 + y1) / 2, x1, y1, D.INK, 1.8, 7); }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, z = st.z, cw = (W - 20) / 2, xl = 10 + cw / 2, xr = W - 10 - cw / 2, xm = W / 2, h;
      G.hit = []; G.m0 = ctx.getTransform(); h = on ? titre(t) : st.su === "t" ? TIT : entete(st.sel); D.head(ctx, W, h[0], h[1]); D.card(ctx, 10, 90, W - 20, 520);
      D.raw(ctx, function(){ var q = dk ? "rgba(130,160,210,.18)" : "rgba(19,35,58,.10)"; D.line(ctx, [[xm, 102], [xm, 598]], q, 1); D.line(ctx, [[22, 268], [xm - 12, 268]], q, 1); });
      /* dimensions en grand, puis facteurs de réduction vers l'échelle commune (celle de la cellule végétale) */
      var bV = Math.min(217, (cw - 20) / 2 * 2.95), aV = Math.min((cw - 20) / 2, bV / 1.75), LB = Math.min(210, (cw - 18) / 1.29), hB = LB * 0.46, aA = Math.min(112, (cw - 18) / 2), bA = Math.min(122, aA * 1.42), pu = 2 * bV / 80, kB = D.lerp(1, 2 * pu / LB, z), kA = D.lerp(1, 20 * pu / (2 * aA), z), yB = 178, yA = 432, yV = 344, vb;
      D.T(ctx, NOM[0], 24, 108, {s: 14.5, w: 800, a: "left"}); D.T(ctx, W < 420 ? "Animale" : NOM[1], 24, 286, {s: 14.5, w: 800, a: "left"}); D.T(ctx, W < 420 ? "Végétale" : NOM[2], xm + 12, 108, {s: 14.5, w: 800, a: "left"});
      D.raw(ctx, function(){ ctx.save(); ctx.translate(xl - LB * 0.12 * (1 - z), yB + Math.sin(st.T * 1.4) * 2 * (1 - z)); ctx.rotate(-0.1); ctx.scale(kB, kB); bacterie(ctx, LB, hB, dk); ctx.restore(); ctx.save(); ctx.translate(xl, yA); ctx.scale(kA, kA); animale(ctx, aA, bA, dk); ctx.restore(); ctx.save(); ctx.translate(xr, yV); vb = vegetale(ctx, aV, bV, dk); ctx.restore(); });
      G.zo = [[xl - LB * 0.12 * (1 - z), yB, LB / 2 * kB, hB / 2 * kB, "paroi"], [xl, yA, aA * kA, bA * kA, "mem"], [xr, yV, aV, bV, "paroi", [xr + vb[0], yV + vb[1], xr + vb[2], yV + vb[3]]]];
      /* échelles : une barre par cellule, puis une seule ; les tailles n'apparaissent qu'avec le titre qui les donne */
      if (!on && z < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * z; barre(ctx, xm - 14, 114, LB / 4, "0,5 µm"); barre(ctx, xm - 14, 292, aA / 2, "5 µm"); barre(ctx, W - 24, 114, 0.25 * bV, "10 µm"); ctx.restore(); }
      if (z > 0.6){ ctx.save(); ctx.globalAlpha = D.u(z, 0.6, 1); var rb = 21; ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xl, yB, rb, 0, TAU); ctx.stroke(); if (!on || t >= 20){ D.T(ctx, "≈ 2 µm", xl + rb + 8, yB, {s: 15, w: 800, c: D.BLUE, a: "left"}); var ya = yA + bA * kA + 14; cote(ctx, xl - aA * kA, ya, xl + aA * kA, ya); D.T(ctx, "≈ 20 µm", xl, ya + 16, {s: 15, w: 800, c: D.BLUE}); cote(ctx, xr, yV - bV + 3, xr, yV + bV - 3); D.tag(ctx, "≈ 80 µm", xr, yV - 40, {s: 15, c: D.BLUE}); } if (!on || t < 20) barre(ctx, W - 24, 114, 10 * pu, "10 µm"); ctx.restore(); }
      verdict(ctx, 0, xl, 249, cw - 14); verdict(ctx, 1, xl, 583, cw - 14); verdict(ctx, 2, xr, 583, cw - 14);
      if (!on && !st.touch && G.hit.length) D.appel(ctx, xl, yA, 20, D.ORANGE, st.T);
      V.end();
      /* ---- cases et note ---- */
      var p = st.sel && PT[st.sel], att = on && (t < 1.8 || t >= 17.4 && t < 20); ro.set(0, on && t < 1.8 ? "?" : st.su === "t" ? "Taille" : p.n); [0, 1, 2].forEach(function(i){ ro.set(i + 1, att ? "?" : st.su === "t" ? "≈ " + TA[i] + " µm" : p.ro[i]); });
      nt(on && t < 1.8 ? "Trois cellules, dessins simplifiés. Clique une structure pour la chercher dans les trois." : att ? "Jusqu'ici, chaque cellule avait sa propre échelle. Avec un seul grossissement, laquelle devient la plus petite ?" : st.su === "t" ? "Ordres de grandeur : 2, 20 et 80 µm. La cellule animale est 20 ÷ 2 = 10 fois plus longue que la bactérie, donc environ 10³ = 1 000 fois plus volumineuse à forme égale ; la végétale est 80 ÷ 2 = 40 fois plus longue." : "<b>" + p.n + ".</b> " + NO[st.sel]);
    }
    var NO = {adn: "Les trois cellules ont de l'ADN. Chez la bactérie, il baigne dans le cytoplasme ; chez l'animale et la végétale, il est enfermé dans le noyau.", noyau: "Une cellule qui a un noyau est eucaryote (animale, végétale) ; une cellule sans noyau est procaryote (bactérie).", mito: "La cellule végétale en a aussi : elle respire, comme la cellule animale. La bactérie n'a pas d'organites entourés d'une membrane.", chloro: "Ils contiennent la chlorophylle : c'est là que se fait la photosynthèse. Toutes les cellules d'une plante n'en ont pas : celles des racines n'en ont pas.", paroi: "Rigide, elle entoure la membrane. Elle est en cellulose chez la plante, d'une autre matière chez la bactérie. La cellule animale n'en a pas.", vac: "Remplie d'eau et de sels minéraux, elle occupe presque toute la cellule végétale et repousse les organites contre la paroi.", ribo: "Présents dans toutes les cellules : ils assemblent les protéines. Ils sont dessinés plus gros qu'en vrai.", mem: "Toute cellule est limitée par une membrane plasmique. Chez la bactérie et la végétale, elle est plaquée sous la paroi."};
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { st.uc = Math.min(1, st.uc + dt / 0.45); var d = st.zc - st.z; st.z = Math.abs(d) < 0.004 ? st.zc : st.z + d * Math.min(1, dt * 4.5); } render(); }).play();
  }
});
})();
/* </v8 b4-c01-comparer> */
