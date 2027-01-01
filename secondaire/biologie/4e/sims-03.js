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
/* <v10 styles> */
/* styles « page de manuel » (X.M) et « maquette isométrique » (X.Q), choisis par Enzo le 01/01/2027 ; X = SFA.LX8. Écrits à la main, sans ressource externe. */
(function(X){
if (!X || (X.M && X.M.v >= 3)) return;
var TAU = 6.283185307, M = {v:3}, Q = {v:3}, SE = '"SFA Math","STIX Two Text",Cambria,Georgia,serif';
/* ---------- police mathématique : fichiers du site (kit/fonts), chargés une fois ---------- */
(function(){ if (!window.FontFace || window.SFA_MATH) return; window.SFA_MATH = 1; var s = [].slice.call(document.scripts).map(function(e){ return e.src || ""; }).filter(function(u){ return /\/(kit|secondaire|universite)\//.test(u); })[0]; if (!s) return;
  var b = s.replace(/\/(kit|secondaire|universite)\/.*$/, "/kit/fonts/stix-two-"), L = []; function ch(f, w, st, r){ var g = new FontFace("SFA Math", "url(" + b + f + ".woff2)", {weight:w, style:st, unicodeRange:r}); document.fonts.add(g); L.push(g.load()["catch"](function(){})); }
  [["latin", "U+0000-00FF,U+2000-206F,U+20AC,U+2212"], ["greek", "U+0370-03FF"]].forEach(function(r){ [["500", "normal"], ["500", "italic"], ["600", "normal"]].forEach(function(f){ ch("text-" + r[0] + "-" + f[0] + "-" + f[1], f[0], f[1], r[1]); }); });
  [["500", "normal"], ["500", "italic"], ["600", "normal"]].forEach(function(f){ ch("math-symboles", f[0], f[1], "U+207A-207B,U+2100-214F,U+2190-2211,U+2213-22FF,U+25B3,U+25E6,U+27E8-27E9,U+27F6"); });
  Promise.all(L).then(function(){ window.dispatchEvent(new Event("resize")); }); })();
function cl(v, a, b){ return v < a ? a : v > b ? b : v; }
/* =====================================================  M : page de manuel  ===================================================== */
/* couleurs par leur nom : EN encre, BL bleu, OR orange, VE vert, RO rouge, GR gris, CL gris clair ; une autre couleur (#rrggbb) passe telle quelle */
var JOUR = {EN:"#15191f", BL:"#1f5fbf", OR:"#d9650f", VE:"#1f7a4d", RO:"#c22f2f", GR:"#6d7480", CL:"#d5dae1", FD:"#ffffff"}, NUIT = {EN:"#eef2f8", BL:"#7db2ff", OR:"#ffa25c", VE:"#5fd39a", RO:"#ff8a80", GR:"#a3aec0", CL:"#3a475c", FD:"#101a2b"};
M.col = function(ctx, c){ c = c || "EN"; if (c[0] === "=") return c.slice(1); var n = X.dk(ctx); return (n ? NUIT : JOUR)[c] || (n ? X.nt(ctx, c) : c); };
M.pale = function(ctx, c, k){ return "=" + X.mix(M.col(ctx, c).slice(0, 7), M.col(ctx, "FD"), k == null ? 0.5 : k); };
if (!X.mix) X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
M.font = function(s, st){ st = st || ""; return (st.indexOf("i") >= 0 ? "italic " : "") + (st.indexOf("b") >= 0 && st.indexOf("i") < 0 ? 600 : 500) + " " + s + "px " + SE; };
M.page = function(ctx, W, H){ X.raw(ctx, function(){ if (X.dk(ctx)) ctx.clearRect(-400, -400, W + 1600, H + 1600); else { ctx.fillStyle = "#ffffff"; ctx.fillRect(-400, -400, W + 1600, H + 1600); } }); };
/* texte : *x* met en italique (toutes les variables, aussi dans un texte déjà en italique), _{12} indice, ^{2} exposant. o = {s corps, c couleur, a left|center|right, st "b" gras, "i" tout en italique, mx largeur à ne pas dépasser} ; renvoie la largeur */
var PC = {}, PN = 0;
function mots(t, it){ var k = t + (it ? "|i" : ""); if (PC[k]) return PC[k]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|\*([^*]+)\*/g, m, l = 0;
  function add(s, n, i){ if (s) out.push([s, n, i]); } function sous(s, n){ s.split(/\*([^*]+)\*/).forEach(function(q, j){ add(q, n, it || j % 2); }); }
  while ((m = re.exec(t))){ add(t.slice(l, m.index), 0, !!it); if (m[1] != null) sous(m[1], 1); else if (m[2] != null) sous(m[2], 2); else add(m[3], 0, 1); l = re.lastIndex; }
  add(t.slice(l), 0, !!it); if (++PN > 2000){ PC = {}; PN = 0; } return (PC[k] = out); }
var KS = [1, 0.70, 0.70], KY = [0, 0.27, -0.38];
function larg(ctx, t, s, st){ var w = 0, b = (st || "").indexOf("b") >= 0 ? "b" : ""; mots(String(t), (st || "").indexOf("i") >= 0).forEach(function(p){ ctx.font = M.font(s * KS[p[1]], p[2] ? "i" : b); w += ctx.measureText(p[0]).width; }); return w; }
M.w = function(ctx, t, s, st){ ctx.save(); var w = larg(ctx, t, s, st); ctx.restore(); return w; };
M.T = function(ctx, t, x, y, o){ o = o || {}; t = String(t); var s = o.s || 16, st = o.st || "", b = st.indexOf("b") >= 0 ? "b" : "", w; ctx.save(); w = larg(ctx, t, s, st); if (o.mx) while (w > o.mx && s > 12.2){ s -= 0.25; w = larg(ctx, t, s, st); }
  var x0 = o.a === "center" ? x - w / 2 : o.a === "right" ? x - w : x; X.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, o.c); ctx.textAlign = "left"; ctx.textBaseline = "middle"; if (o.fond){ var pc = ctx.fillStyle; ctx.fillStyle = M.col(ctx, "FD"); ctx.fillRect(x0 - 4, y - s * 0.62, w + 8, s * 1.24); ctx.fillStyle = pc; }
    mots(t, st.indexOf("i") >= 0).forEach(function(p){ ctx.font = M.font(s * KS[p[1]], p[2] ? "i" : b); ctx.fillText(p[0], x0, y + s * KY[p[1]] + s * 0.04); x0 += ctx.measureText(p[0]).width; }); }); ctx.restore(); return w; };
/* la plus longue version qui tient */
M.pick = function(ctx, L, s, st, mx){ L = [].concat(L); for (var i = 0; i < L.length; i++) if (M.w(ctx, L[i], s, st) <= mx) return L[i]; return L[L.length - 1]; };
/* titre de la page : grand = texte ou segments [[texte, couleur], …] ; petit = texte, ou versions de la plus longue à la plus courte ; occupe y de 0 à 78 */
M.head = function(ctx, W, big, small, al, sc){ var P = typeof big === "string" ? [[big]] : big, s = W < 420 ? 25 : 29, ss = W < 420 ? 16 : 17.5; function tw(){ return P.reduce(function(a, p){ return a + M.w(ctx, p[0], s, "b"); }, 0); } while (s > 17 && tw() > W - 40) s -= 0.5;
  ctx.save(); if (al != null) ctx.globalAlpha *= al; var x = 20; P.forEach(function(p){ x += M.T(ctx, p[0], x, 34, {s:s, st:"b", c:p[1]}); }); if (small) M.T(ctx, M.pick(ctx, small, ss, "i", W - 40), 20, 62, {s:ss, st:"i", c:sc || "GR", mx:W - 40}); ctx.restore(); };
M.line = function(ctx, P, c, w, dash){ X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = w || 1.6; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash === true ? [5, 4] : dash); ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.restore(); }); };
function tete(ctx, x, y, a, h, l){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(a) * h - Math.sin(a) * l, y - Math.sin(a) * h + Math.cos(a) * l); ctx.lineTo(x - Math.cos(a) * h * 0.78, y - Math.sin(a) * h * 0.78); ctx.lineTo(x - Math.cos(a) * h + Math.sin(a) * l, y - Math.sin(a) * h - Math.cos(a) * l); ctx.closePath(); ctx.fill(); }
/* flèche (vecteur, sens) ; M.vec ajoute le nom du vecteur (notation SFA : flèche au lycée, barre à l'université, choisie d'après l'adresse de la page) : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); if (/\/secondaire\//.test(location.pathname)) M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); else X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = Math.max(1.1, s * 0.075); ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x0 + 1, y - s * 0.55); ctx.lineTo(x0 + w + 2, y - s * 0.55); ctx.stroke(); ctx.restore(); }); return w + wi; };
M.vec = function(ctx, x0, y0, x1, y1, c, n, o){ o = o || {}; M.fl(ctx, x0, y0, x1, y1, c, o.w || 2.4); if (!n) return; var a = Math.atan2(y1 - y0, x1 - x0), s = o.s || 19; M.nomvec(ctx, n, o.i, (o.m ? (x0 + x1) / 2 : x1) + (o.dx != null ? o.dx : Math.cos(a) * 14), (o.m ? (y0 + y1) / 2 : y1) + (o.dy != null ? o.dy : Math.sin(a) * 16), s, c, o.a || "center"); };
/* cote d'une longueur : trait interrompu autour du texte, deux pointes */
M.cote = function(ctx, x0, y0, x1, y1, t, c, s){ s = s || 16; var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = t ? M.w(ctx, t, s) : 0, g = t ? Math.min(Math.abs(ux) > 1e-3 ? (w / 2 + 5) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-3 ? (s * 0.68) / Math.abs(uy) : 1e9) : 0, h = L / 2 - g;
  if (h > 7){ M.fl(ctx, mx - ux * g, my - uy * g, x0, y0, c, 1.2, 7); M.fl(ctx, mx + ux * g, my + uy * g, x1, y1, c, 1.2, 7); if (t) M.T(ctx, t, mx, my, {s:s, c:c, a:"center"}); }
  else { M.fl(ctx, x0 - ux * 14, y0 - uy * 14, x0, y0, c, 1.2, 7); M.fl(ctx, x1 + ux * 14, y1 + uy * 14, x1, y1, c, 1.2, 7); if (t) M.T(ctx, t, mx + (Math.abs(uy) > 0.5 ? w / 2 + 9 : 0), my - (Math.abs(uy) > 0.5 ? 0 : s * 0.95), {s:s, c:c, a:"center"}); } };
/* appui hachuré : les hachures sont à gauche du sens (x0, y0) → (x1, y1) ; M.sol = sol de gauche à droite, hachures dessous */
M.appui = function(ctx, x0, y0, x1, y1, c){ var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, i; M.line(ctx, [[x0, y0], [x1, y1]], c, 2.2); for (i = 4; i < L; i += 8.5) M.line(ctx, [[x0 + ux * i, y0 + uy * i], [x0 + ux * (i - 6) + uy * 8, y0 + uy * (i - 6) - ux * 8]], c, 0.9); };
M.sol = function(ctx, x0, x1, y, c){ M.appui(ctx, x1, y, x0, y, c); };
/* hachures d'une zone : chemin = fonction qui trace le contour */
M.hach = function(ctx, chemin, c, pas, B){ X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); chemin(ctx); ctx.clip(); ctx.strokeStyle = M.col(ctx, c); ctx.globalAlpha *= 0.55; ctx.lineWidth = 1; var i, b = B || [0, 0, 700, 700], h = b[3] - b[1]; ctx.beginPath(); for (i = b[0] - h; i < b[2]; i += pas || 7){ ctx.moveTo(i, b[3]); ctx.lineTo(i + h, b[1]); } ctx.stroke(); ctx.restore(); }); };
M.zone = function(ctx, chemin, c, al){ X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); chemin(ctx); ctx.globalAlpha *= al == null ? 0.16 : al; ctx.fillStyle = M.col(ctx, c); ctx.fill(); ctx.restore(); }); };
/* point plein cerclé de blanc ; M.poi = poignée à glisser (anneau) ; M.cercle = contour */
M.pt = function(ctx, x, y, c, r){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, (r || 6) + 1.6, 0, TAU); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r || 6, 0, TAU); ctx.fillStyle = M.col(ctx, c); ctx.fill(); }); };
M.poi = function(ctx, x, y, c, r, T){ r = r || 8; X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); if (T != null){ var u = (T * 0.8) % 1; ctx.globalAlpha *= 0.55 * (1 - u); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r + 3 + 8 * u, 0, TAU); ctx.stroke(); ctx.restore(); ctx.save(); ctx.strokeStyle = M.col(ctx, c); } ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }); };
M.cercle = function(ctx, x, y, r, c, w, fond){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fond){ ctx.fillStyle = M.col(ctx, fond === true ? "FD" : fond); ctx.fill(); } ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = w || 1.6; ctx.stroke(); }); };
/* angle marqué de a0 à a1 (radians, y vers le bas), nom au milieu */
M.angle = function(ctx, x, y, r, a0, a1, c, t, s){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, r, a0, a1, a1 < a0); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = 1.5; ctx.stroke(); }); if (t){ var m = (a0 + a1) / 2; s = s || 17; M.T(ctx, t, x + Math.cos(m) * (r + s * 0.8), y + Math.sin(m) * (r + s * 0.72), {s:s, c:c, a:"center"}); } };
/* axes fléchés qui passent par zéro s'il est visible. o = {L, R, T, B, x0, x1, y0, y1, xt:[[valeur, texte]…], yt, nx, ny, quad:true} ; renvoie {X, Y, ix, iy, L, R, T, B} */
M.axes = function(ctx, o){ var a = {L:o.L, R:o.R, T:o.T, B:o.B}; a.X = function(v){ return o.L + (v - o.x0) / (o.x1 - o.x0) * (o.R - o.L); }; a.Y = function(v){ return o.B - (v - o.y0) / (o.y1 - o.y0) * (o.B - o.T); }; a.ix = function(p){ return o.x0 + (p - o.L) / (o.R - o.L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (o.B - p) / (o.B - o.T) * (o.y1 - o.y0); };
  var ax = a.X(cl(0, o.x0, o.x1)), ay = a.Y(cl(0, o.y0, o.y1)), s = o.s || 14.5; a.ax = ax; a.ay = ay;
  if (o.quad){ (o.xt || []).forEach(function(t){ M.line(ctx, [[a.X(t[0]), o.T], [a.X(t[0]), o.B]], M.pale(ctx, "CL", 0.45), 1); }); (o.yt || []).forEach(function(t){ M.line(ctx, [[o.L, a.Y(t[0])], [o.R, a.Y(t[0])]], M.pale(ctx, "CL", 0.45), 1); }); }
  M.fl(ctx, o.L - 4, ay, o.R + 12, ay, "EN", 1.3, 9); M.fl(ctx, ax, o.B + 4, ax, o.T - 12, "EN", 1.3, 9);
  (o.xt || []).forEach(function(t){ var x = a.X(t[0]); if (Math.abs(x - ax) > 2 || o.x0 === t[0]) M.line(ctx, [[x, ay - 3.5], [x, ay + 3.5]], "EN", 1.2); if (t[1]) M.T(ctx, t[1], x, ay + 15, {s:s, c:"GR", a:"center"}); });
  (o.yt || []).forEach(function(t){ var y = a.Y(t[0]); if (Math.abs(y - ay) > 2 || o.y0 === t[0]) M.line(ctx, [[ax - 3.5, y], [ax + 3.5, y]], "EN", 1.2); if (t[1]) M.T(ctx, t[1], ax - 9, y, {s:s, c:"GR", a:"right"}); });
  if (o.nx) M.T(ctx, o.nx, o.R + 12, ay + (o.nxb ? 16 : -14), {s:17, a:"right"}); if (o.ny) M.T(ctx, o.ny, ax + 10, o.T - 8, {s:17}); return a; };
/* courbe de f de x0 à x1 dans les axes a, coupée au cadre */
M.courbe = function(ctx, f, a, x0, x1, c, w, dash, n){ var P = [], i, x, y; n = n || 160; X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(a.L - 2, a.T - 2, a.R - a.L + 4, a.B - a.T + 4); ctx.clip(); }); for (i = 0; i <= n; i++){ x = x0 + (x1 - x0) * i / n; y = f(x); if (isFinite(y)) P.push([a.X(x), cl(a.Y(y), a.T - 400, a.B + 400)]); else if (P.length){ M.line(ctx, P, c, w || 2.6, dash); P = []; } } if (P.length > 1) M.line(ctx, P, c, w || 2.6, dash); ctx.restore(); };
/* ---- grande formule. Morceaux : "texte" (mêmes signes que M.T) ou ["texte", couleur] ; {f:[haut, bas]} fraction ; {q:[…]} racine ; {p:[…], e:"2"} parenthèses et exposant ; {v:"F", i:"12"} vecteur ;
   {g:"∑" | "∫" | "lim", b:"dessous", h:"dessus"} ; c = couleur du morceau. M.eq(ctx, L, x, y, {s, c, a, mx}), y = axe de la formule ---- */
function boite(ctx, L, s, col){ var K = (Array.isArray(L) && !(L.length === 2 && typeof L[0] === "string" && typeof L[1] === "string" && /^(EN|BL|OR|VE|RO|GR|CL|#.{6})$/.test(L[1])) ? L : [L]).map(function(q){ return noeud(ctx, q, s, col); }), w = 0, h = 0, d = 0; K.forEach(function(n){ n.x = w; w += n.w; h = Math.max(h, n.h); d = Math.max(d, n.d); }); return {w:w, h:h, d:d, go:function(x, y){ K.forEach(function(n){ n.go(x + n.x, y); }); }}; }
function noeud(ctx, q, s, col){ var a, b, w;
  if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; w = M.w(ctx, t, s); var ex = /\^\{/.test(t), su = /_\{/.test(t); return {w:w, h:s * (ex ? 0.66 : 0.44), d:s * (su ? 0.52 : 0.36), go:function(x, y){ M.T(ctx, t, x, y, {s:s, c:c}); }}; }
  var cc = q.c || col;
  if (q.f){ var k = s * 0.84; a = boite(ctx, q.f[0], k, cc); b = boite(ctx, q.f[1], k, cc); w = Math.max(a.w, b.w) + s * 0.28; return {w:w + s * 0.16, h:a.h + a.d + s * 0.16, d:b.h + b.d + s * 0.16, go:function(x, y){ x += s * 0.08; a.go(x + (w - a.w) / 2, y - s * 0.12 - a.d); b.go(x + (w - b.w) / 2, y + s * 0.14 + b.h); M.line(ctx, [[x, y], [x + w, y]], cc, Math.max(1.3, s * 0.045)); }}; }
  if (q.q){ a = boite(ctx, q.q, s, cc); var H = a.h + s * 0.14, D = a.d + s * 0.04, g = s * 0.52 + (H + D) * 0.06; return {w:a.w + g + s * 0.14, h:H + s * 0.05, d:D, go:function(x, y){ M.line(ctx, [[x + s * 0.03, y + D * 0.30], [x + s * 0.13, y + D * 0.16], [x + g * 0.52, y + D], [x + g * 0.92, y - H], [x + g + a.w + s * 0.10, y - H]], cc, Math.max(1.4, s * 0.05)); a.go(x + g + s * 0.04, y); }}; }
  if (q.p){ a = boite(ctx, q.p, s, cc); var hh = Math.max(a.h, a.d) + s * 0.06, pw = s * 0.30, ew = q.e ? M.w(ctx, q.e, s * 0.68) + 2 : 0; return {w:a.w + pw * 2 + ew, h:hh + (q.e ? s * 0.2 : 0), d:hh, go:function(x, y){ X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, cc); ctx.lineWidth = Math.max(1.4, s * 0.055); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + pw * 0.8, y - hh); ctx.quadraticCurveTo(x - pw * 0.25, y, x + pw * 0.8, y + hh); var z = x + pw * 2 + a.w; ctx.moveTo(z - pw * 0.8, y - hh); ctx.quadraticCurveTo(z + pw * 0.25, y, z - pw * 0.8, y + hh); ctx.stroke(); ctx.restore(); }); a.go(x + pw, y); if (q.e) M.T(ctx, q.e, x + a.w + pw * 2 + 1, y - hh + s * 0.08, {s:s * 0.68, c:cc}); }}; }
  if (q.v){ w = M.w(ctx, "*" + q.v + "*" + (q.i ? "_{" + q.i + "}" : ""), s); return {w:w + 2, h:s * 0.72, d:s * 0.45, go:function(x, y){ M.nomvec(ctx, q.v, q.i, x, y, s, cc); }}; }
  if (q.g){ var lim = q.g.length > 1, bs = lim ? s : s * 1.5, e = s * 0.56, wb = q.b ? M.w(ctx, q.b, e) : 0, wh = q.h ? M.w(ctx, q.h, e) : 0; a = M.w(ctx, q.g, bs); w = Math.max(a, wb, wh) + s * 0.14; return {w:w, h:(lim ? s * 0.44 : s * 0.8) + (q.h ? e * 1.15 : 0), d:(lim ? s * 0.4 : s * 0.72) + (q.b ? e * 1.2 : 0), go:function(x, y){ M.T(ctx, q.g, x + w / 2, y, {s:bs, c:cc, a:"center"}); if (q.b) M.T(ctx, q.b, x + w / 2, y + (lim ? s * 0.72 : s * 1.16), {s:e, c:cc, a:"center"}); if (q.h) M.T(ctx, q.h, x + w / 2, y - (lim ? s * 0.74 : s * 1.12), {s:e, c:cc, a:"center"}); }}; }
  return {w:0, h:0, d:0, go:function(){}}; }
M.eqb = function(ctx, L, s){ var b = boite(ctx, L, s, "EN"); return {w:b.w, h:b.h, d:b.d}; };
M.eq = function(ctx, L, x, y, o){ o = o || {}; var s = o.s || 30, b = boite(ctx, L, s, o.c || "EN"); while (o.mx && b.w > o.mx && s > 13){ s -= 0.5; b = boite(ctx, L, s, o.c || "EN"); } b.go(o.a === "left" ? x : o.a === "right" ? x - b.w : x - b.w / 2, y); return {w:b.w, h:b.h, d:b.d, s:s}; };
/* légende centrée : [["*T* : période", couleur], …], sur une ou deux lignes */
M.leg = function(ctx, W, y, L, s){ s = s || 15.5; var g = 22, w = L.map(function(l){ return M.w(ctx, l[0], s, "i"); }), R = [[]], t = 0; L.forEach(function(l, i){ if (t && t + w[i] + g > W - 32){ R.push([]); t = 0; } R[R.length - 1].push(i); t += w[i] + g; }); R.forEach(function(r, j){ var tt = r.reduce(function(a, i){ return a + w[i]; }, 0) + g * (r.length - 1), x = (W - tt) / 2; r.forEach(function(i){ M.T(ctx, L[i][0], x, y + (j - (R.length - 1) / 2) * s * 1.4, {s:s, st:"i", c:L[i][1]}); x += w[i] + g; }); }); };
/* =====================================================  Q : maquette isométrique  ===================================================== */
/* a va vers la droite et vers toi, b vers la gauche et vers toi, c vers le haut. Dessiner du fond (petits a + b) vers l'avant. Toujours dans Q.scene : les couleurs y gardent leur valeur la nuit. */
Q.scene = function(ctx, fn){ X.raw(ctx, fn); };
Q.fond = function(ctx, W, H){ X.raw(ctx, function(){ if (X.dk(ctx)) ctx.clearRect(-400, -400, W + 1600, H + 1600); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#d3e6f8"], [1, "#aecdeb"]]); ctx.fillRect(-400, -400, W + 1600, H + 1600); } }); };
Q.head = function(ctx, W, big, small, al, sc){ var P = typeof big === "string" ? [[big]] : big, n = X.dk(ctx), s = W < 420 ? 25 : 29, f = function(z, w){ return w + " " + z + "px Mulish, system-ui, sans-serif"; }, ss = W < 420 ? 15 : 16.5, tw, x; X.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    do { ctx.font = f(s, 900); tw = P.reduce(function(a, p){ return a + ctx.measureText(p[0]).width; }, 0); s -= 0.5; } while (tw > W - 32 && s > 15); x = (W - tw) / 2; P.forEach(function(p){ ctx.fillStyle = n ? (p[1] ? X.nt(ctx, p[1]) : "#ffffff") : p[1] || "#10305c"; ctx.fillText(p[0], x, 32); x += ctx.measureText(p[0]).width; });
    if (small){ var L = [].concat(small), t = L[L.length - 1], i; for (i = L.length - 1; i >= 0; i--){ ctx.font = f(ss, 700); if (ctx.measureText(L[i]).width <= W - 32) t = L[i]; } while (ss > 12.2 && (ctx.font = f(ss, 700), ctx.measureText(t).width > W - 32)) ss -= 0.25; ctx.textAlign = "center"; ctx.fillStyle = n ? (sc ? X.nt(ctx, sc) : "#b9cdea") : sc || "#2c5d96"; ctx.fillText(t, W / 2, 60); } ctx.restore(); }); };
/* calque gardé en mémoire : Q.calque(mem, ctx, W, H, clé, function(x){ … }), à appeler après Q.vue ; redessiné seulement si la taille, la clé, la nuit ou la vue change */
Q.calque = function(mem, ctx, W, H, cle, fn, orb){ orb = orb || Q._orb; var r = ctx.getTransform().a, k = [Math.round(W), Math.round(H), r.toFixed(3), cle, X.dk(ctx), orb ? orb.a.toFixed(3) + "/" + orb.e.toFixed(3) : ""].join(); if (mem.k !== k){ mem.k = k; mem.cv = document.createElement("canvas"); mem.cv.width = Math.max(1, Math.round(W * r)); mem.cv.height = Math.max(1, Math.round(H * r)); mem.cv._night = ctx.canvas._night; var x = mem.cv.getContext("2d"); x._raw = true; x.scale(r, r); fn(x); } X.raw(ctx, function(){ ctx.drawImage(mem.cv, 0, 0, W, H); }); };
/* vue : S pixels par unité, (CX, CY) = position à l'écran du point (0, 0, 0) ; orb = orbite (Q.orbite) pour que l'élève tourne la maquette.
   V.rx, V.ry : demi-axes à l'écran d'un cercle horizontal de rayon 1 ; V.vz : hauteur à l'écran d'une unité verticale. À employer pour tout dessin fait à la main. */
Q.vue = function(S, CX, CY, nuit, orb){ Q._orb = orb || null; var V = {S:S, CX:CX, CY:CY, n:!!nuit, orb:orb}, al = Math.PI / 4 + (orb ? orb.a : 0), ep = 0.6154797 + (orb ? orb.e : 0), K = 1.2247449, ca = Math.cos(al) * K * S, sa = Math.sin(al) * K * S, se = Math.sin(ep), vz = V.vz = Math.cos(ep) * K * S; V.rx = K * S; V.ry = K * S * se;
  function I(a, b, c){ return [CX + a * ca - b * sa, CY + (a * sa + b * ca) * se - (c || 0) * vz]; } V.I = I;
  /* point du plan horizontal de hauteur c sous le pointeur */
  V.inv = function(x, y, c){ var u = (x - CX) / (K * K * S * S), v = (y - CY + (c || 0) * vz) / (se * K * K * S * S); return [u * ca + v * sa, v * ca - u * sa]; };
  /* profondeur d'un point : dessiner du plus petit au plus grand ; V.trie(ctx, [[a, b, fn], …]) le fait tout seul, quelle que soit la vue */
  V.prof = function(a, b){ return a * sa + b * ca; }; V.trie = function(ctx, L){ L.map(function(o){ return [V.prof(o[0], o[1]), o[2]]; }).sort(function(p, q){ return p[0] - q[0]; }).forEach(function(o){ o[1](ctx); }); };
  function P(ctx, L){ ctx.beginPath(); L.forEach(function(p, i){ var q = I(p[0], p[1], p[2]); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); }
  V.poly = function(ctx, L, c, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; P(ctx, L); ctx.fillStyle = c; ctx.fill(); if (al == null){ ctx.strokeStyle = c; ctx.lineWidth = 0.7; ctx.lineJoin = "round"; ctx.stroke(); } ctx.restore(); };
  V.col = function(c){ return Array.isArray(c) ? c : [X.shade(c, 0.22), X.shade(c, -0.10), X.shade(c, -0.27)]; };
  /* boîte : coin (a, b, c), côtés A, B, C ; couleur unique (ombrée seule) ou [dessus, face gauche, face droite] */
  V.boite = function(ctx, a, b, c, A, B, C, col){ var k = V.col(col); V.poly(ctx, [[a, b, c + C], [a + A, b, c + C], [a + A, b + B, c + C], [a, b + B, c + C]], k[0]); V.poly(ctx, [[a, b + B, c], [a + A, b + B, c], [a + A, b + B, c + C], [a, b + B, c + C]], k[1]); V.poly(ctx, [[a + A, b, c], [a + A, b + B, c], [a + A, b + B, c + C], [a + A, b, c + C]], k[2]); };
  /* dessin à plat : sur un plan d'origine o et de côtés u, v (vecteurs) ; fn(ctx) dessine dans le carré [0 ; 1] × [0 ; 1] */
  V.plan = function(ctx, o, u, v, fn){ var p = I(o[0], o[1], o[2]), q = I(o[0] + u[0], o[1] + u[1], o[2] + u[2]), r = I(o[0] + v[0], o[1] + v[1], o[2] + v[2]); ctx.save(); ctx.transform(q[0] - p[0], q[1] - p[1], r[0] - p[0], r[1] - p[1], p[0], p[1]); fn(ctx); ctx.restore(); };
  /* disque posé à plat (ombre, flaque, cible) */
  V.disque = function(ctx, a, b, c, r, col, al){ V.plan(ctx, [a, b, c], [1, 0, 0], [0, 1, 0], function(x){ x.globalAlpha *= al == null ? 1 : al; x.fillStyle = col; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); }); };
  V.ombre = function(ctx, a, b, r, al){ V.disque(ctx, a + r * 0.25, b + r * 0.25, 0, r, V.n ? "#000814" : "#3b2a17", al == null ? 0.22 : al); };
  /* cylindre vertical ; o.haut couleur du dessus, o.al transparence (verre) */
  V.cyl = function(ctx, a, b, c, r, h, col, o){ o = o || {}; var p = I(a, b, c), q = I(a, b, c + h), rx = r * V.rx, ry = r * V.ry; ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = X.lin(ctx, p[0] - rx, 0, p[0] + rx, 0, [[0, X.shade(col, -0.08)], [0.32, X.shade(col, 0.28)], [0.6, X.shade(col, -0.04)], [1, X.shade(col, -0.32)]]); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, TAU); ctx.fillStyle = o.haut || X.shade(col, 0.34); ctx.fill(); ctx.restore(); };
  /* bille : trois tons et un reflet */
  V.bille = function(ctx, a, b, c, r, col){ var p = I(a, b, c), R = r * S * 1.1; ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fillStyle = X.shade(col, -0.26); ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0] - R * 0.2, p[1] - R * 0.24, R * 0.98, 0, TAU); ctx.fill(); ctx.fillStyle = X.shade(col, 0.42); ctx.beginPath(); ctx.arc(p[0] - R * 0.34, p[1] - R * 0.42, R * 0.5, 0, TAU); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(p[0] - R * 0.4, p[1] - R * 0.48, R * 0.17, 0, TAU); ctx.fill(); ctx.restore(); };
  /* barre, tuyau, câble entre deux points ; w en unités ; reflet si plus de 3 px */
  V.tige = function(ctx, p, q, w, col){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]), e = Math.max(0.8, w * S); ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = X.shade(col, -0.18); ctx.lineWidth = e; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); if (e > 3){ ctx.strokeStyle = X.shade(col, 0.26); ctx.lineWidth = e * 0.36; ctx.beginPath(); ctx.moveTo(A[0] - e * 0.14, A[1] - e * 0.14); ctx.lineTo(B[0] - e * 0.14, B[1] - e * 0.14); ctx.stroke(); } ctx.restore(); };
  V.fleche = function(ctx, p, q, w, col){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]), h = Math.min(L, 7 + w * 2.4); if (L < 2) return; ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0] - Math.cos(a) * h * 0.75, B[1] - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, B[0], B[1], a, h, h * 0.45); ctx.restore(); };
  /* socle de la maquette, avec son ombre : rectangle [a0 ; a1] × [b0 ; b1], dessus à c = 0. o = {sol : parquet, carrelage, herbe, beton, eau ou une couleur ; ep épaisseur ; tranche couleur} */
  V.socle = function(ctx, a0, a1, b0, b1, o){ o = o || {}; var e = o.ep || 0.16, m = 0.05, n = V.n, sol = o.sol || "parquet", i, k, N;
    ctx.save(); ctx.filter = "blur(" + Math.max(4, S * 0.14).toFixed(1) + "px)"; V.poly(ctx, [[a0 + 0.08, b0 + 0.08, -e - 0.26], [a1 + 0.24, b0 + 0.08, -e - 0.26], [a1 + 0.24, b1 + 0.24, -e - 0.26], [a0 + 0.08, b1 + 0.24, -e - 0.26]], n ? "#000814" : "#1c426e", n ? 0.6 : 0.36); ctx.restore();
    V.boite(ctx, a0 - m, b0 - m, -e, a1 - a0 + 2 * m, b1 - b0 + 2 * m, e, o.tranche || (n ? ["#4d6a93", "#1b3558", "#264a78"] : ["#f4f8fc", "#2c5d96", "#3f79b8"]));
    var C = {parquet:["#e9cda6", "#e4c498", "#ecd2ae"], carrelage:["#eef3f8", "#dfe8f1"], herbe:["#a9d08a", "#9fc87f"], beton:["#d9dee5", "#d3d9e1"], eau:["#7fc4e8", "#76bde4"]}[sol] || [sol, sol]; if (n) C = C.map(function(c){ return X.shade(c, -0.52); });
    if (sol === "parquet"){ N = Math.max(3, Math.round((b1 - b0) / 0.14)); for (i = 0; i < N; i++){ var u = b0 + (b1 - b0) * i / N, v = b0 + (b1 - b0) * (i + 1) / N; V.poly(ctx, [[a0, u, 0], [a1, u, 0], [a1, v, 0], [a0, v, 0]], C[i % 3]); ctx.strokeStyle = X.shade(C[1], -0.14); ctx.lineWidth = 0.8; for (k = 0; k < (a1 - a0) / 0.8; k++){ var z = a0 + (k * 0.8 + i * 0.37) % (a1 - a0), p = I(z, u), q = I(z, v); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } }
    else { V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b1, 0], [a0, b1, 0]], C[0]); if (sol === "carrelage" || sol === "herbe" || sol === "beton"){ var t = o.pas || 0.25, na = Math.ceil((a1 - a0) / t - 1e-6), nb = Math.ceil((b1 - b0) / t - 1e-6); for (i = 0; i < na; i++) for (k = 0; k < nb; k++) if ((i + k) % 2) V.poly(ctx, [[a0 + i * t, b0 + k * t, 0], [Math.min(a1, a0 + (i + 1) * t), b0 + k * t, 0], [Math.min(a1, a0 + (i + 1) * t), Math.min(b1, b0 + (k + 1) * t), 0], [a0 + i * t, Math.min(b1, b0 + (k + 1) * t), 0]], C[1]); } } };
  /* deux murs du fond, hauteur h : mur A (le long de a, à b = b0, regarde vers la gauche de l'écran) et mur B (le long de b, à a = a0) */
  V.murs = function(ctx, a0, a1, b0, b1, h, o){ o = o || {}; var n = V.n, cA = o.cA || (n ? "#31496d" : "#f7fafd"), cB = o.cB || (n ? "#263b5b" : "#dfeaf5"), pl = o.plinthe || (n ? ["#1b3558", "#16294a"] : ["#3f79b8", "#2c5d96"]), cr = n ? ["#4d6a93", "#3a5580", "#2c4468"] : ["#ffffff", "#e3edf7", "#cfdfef"];
    V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, h], [a0, b0, h]], cA); V.poly(ctx, [[a0, b0, 0], [a0, b1, 0], [a0, b1, h], [a0, b0, h]], cB); V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, 0.09], [a0, b0, 0.09]], pl[0]); V.poly(ctx, [[a0, b0, 0], [a0, b1, 0], [a0, b1, 0.09], [a0, b0, 0.09]], pl[1]);
    V.boite(ctx, a0 - 0.06, b0 - 0.06, h, a1 - a0 + 0.06, 0.06, 0.03, cr); V.boite(ctx, a0 - 0.06, b0 - 0.06, h, 0.06, b1 - b0 + 0.06, 0.03, cr); V.poly(ctx, [[a1, b0 - 0.06, 0], [a1, b0, 0], [a1, b0, h + 0.03], [a1, b0 - 0.06, h + 0.03]], cr[2]); V.poly(ctx, [[a0 - 0.06, b1, 0], [a0, b1, 0], [a0, b1, h + 0.03], [a0 - 0.06, b1, h + 0.03]], cr[2]); };
  /* fenêtre sur le mur B (a = a0), de b = u à u + L, de c = v à v + H */
  V.fenetre = function(ctx, a0, u, v, L, H){ function r(x0, y0, x1, y1, c){ V.poly(ctx, [[a0, u + x0, v + y0], [a0, u + x1, v + y0], [a0, u + x1, v + y1], [a0, u + x0, v + y1]], c); } var n = V.n, e = 0.04; r(0, 0, L, H, n ? "#5d7aa3" : "#ffffff"); r(e, e, L - e, H - e, n ? "#0c1830" : "#8fd0f5"); V.poly(ctx, [[a0, u + e, v + e], [a0, u + L - e, v + e], [a0, u + L - e, v + H * 0.24], [a0, u + e, v + H * 0.36]], n ? "#14324a" : "#7cc79a"); r(L / 2 - 0.018, e, L / 2 + 0.018, H - e, n ? "#5d7aa3" : "#ffffff"); r(e, H / 2 - 0.018, L - e, H / 2 + 0.018, n ? "#5d7aa3" : "#ffffff"); V.boite(ctx, a0, u - 0.04, v - 0.04, 0.06, L + 0.08, 0.03, n ? "#5d7aa3" : ["#ffffff", "#d6e3f0", "#c4d8ec"]); };
  /* tableau sur le mur A (b = b0), coin haut gauche en a = u, c = v ; fn(ctx, l, h) écrit dans un cadre de l × h pixels ; formules : M.eq avec c "#f4f8f2" */
  V.tableau = function(ctx, b0, u, v, L, H, fn, vert){ var e = 0.04; V.poly(ctx, [[u - e, b0, v - H - e], [u + L + e, b0, v - H - e], [u + L + e, b0, v + e], [u - e, b0, v + e]], V.n ? "#7d5a35" : "#c58b4e"); V.poly(ctx, [[u, b0, v - H], [u + L, b0, v - H], [u + L, b0, v], [u, b0, v]], vert || "#1d4f46"); V.plan(ctx, [u, b0, v], [L, 0, 0], [0, 0, -H], function(x){ var l = 100 * L, h = 100 * H; x.scale(1 / l, 1 / h); fn(x, l, h); }); };
  /* table : plateau de A × B à la hauteur h, quatre pieds */
  V.table = function(ctx, a, b, A, B, h, col){ col = col || (V.n ? "#6f5638" : "#d9a066"); var p = 0.05, k = X.shade(col, -0.2); [[a + 0.03, b + 0.03], [a + A - 0.08, b + 0.03], [a + 0.03, b + B - 0.08], [a + A - 0.08, b + B - 0.08]].forEach(function(z){ V.boite(ctx, z[0], z[1], 0, p, p, h - 0.05, k); }); V.boite(ctx, a, b, h - 0.05, A, B, 0.05, col); };
  /* récipient en verre de rayon r et hauteur h, rempli jusqu'à nv ; fn(ctx) dessine ce qui est dedans */
  V.verre = function(ctx, a, b, c, r, h, nv, liq, fn){ var p = I(a, b, c), q = I(a, b, c + h), rx = r * V.rx, ry = r * V.ry; ctx.save(); ctx.fillStyle = V.n ? "rgba(160,200,240,.10)" : "rgba(255,255,255,.42)"; ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.restore(); if (nv > 0.002) V.cyl(ctx, a, b, c, r * 0.94, nv, liq || "#5bb4e6", {al:0.78}); if (fn) fn(ctx);
    ctx.save(); ctx.strokeStyle = V.n ? "rgba(190,215,245,.75)" : "rgba(60,100,140,.75)"; ctx.lineWidth = Math.max(1.2, S * 0.012); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.moveTo(p[0] - rx, p[1]); ctx.lineTo(q[0] - rx, q[1]); ctx.moveTo(p[0] + rx, p[1]); ctx.lineTo(q[0] + rx, q[1]); ctx.stroke(); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = Math.max(1.5, S * 0.022); ctx.beginPath(); ctx.moveTo(p[0] - rx * 0.66, p[1] + ry * 0.55); ctx.lineTo(q[0] - rx * 0.66, q[1] + ry + S * 0.03); ctx.stroke(); ctx.restore(); };
  V.arbre = function(ctx, a, b, h, t){ var n = V.n, c = n ? ["#1d4a3a", "#26604a", "#32785b"] : ["#3c9163", "#4fa975", "#6cc08d"], p = I(a, b, h * 0.62), R = h * 0.34 * S, w = t ? Math.sin(t * 1.3 + a * 5) * R * 0.04 : 0; V.ombre(ctx, a, b, h * 0.26, 0.2); V.tige(ctx, [a, b, 0], [a, b, h * 0.45], h * 0.09, n ? "#4b3826" : "#8a5f3b"); [[0, 0, 1, 0], [-0.16, -0.18, 0.78, 1], [-0.26, -0.32, 0.44, 2]].forEach(function(q){ ctx.fillStyle = c[q[3]]; ctx.beginPath(); ctx.arc(p[0] + q[0] * R + w, p[1] + q[1] * R, R * q[2], 0, TAU); ctx.fill(); }); };
  V.plante = function(ctx, a, b, k){ k = k || 1; V.boite(ctx, a - 0.07 * k, b - 0.07 * k, 0, 0.14 * k, 0.14 * k, 0.15 * k, V.n ? "#8a4a28" : ["#7a4a2b", "#e07a3f", "#bf5f2b"]); var c = V.n ? ["#26604a", "#32785b", "#1d4a3a"] : ["#3f9e68", "#57b57e", "#2f8456"]; for (var i = 0; i < 9; i++){ var g = i / 9 * TAU, p = I(a, b, 0.15 * k), q = I(a + 0.15 * k * Math.cos(g), b + 0.15 * k * Math.sin(g), (0.35 + 0.09 * Math.sin(i * 2.1)) * k), x = (p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.18 * (i % 2 ? 1 : -1), y = (p[1] + q[1]) / 2 - S * 0.045 * k, e = S * 0.04 * k; ctx.fillStyle = c[i % 3]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(x - e, y, q[0], q[1]); ctx.quadraticCurveTo(x + e, y, p[0], p[1]); ctx.fill(); } };
  /* bâtiment : base (a, b), côtés A × B, hauteur h ; toit "plat" ou "pente" ; lum = part des fenêtres allumées [0 ; 1] ; ne, nf = étages et fenêtres par étage */
  V.maison = function(ctx, a, b, A, B, h, col, o){ o = o || {}; var n = V.n, ne = o.ne || Math.max(1, Math.round(h / 0.2)), nf = o.nf || Math.max(1, Math.round(A / 0.16)), nb = Math.max(1, Math.round(B / 0.16)), i, j, kk = 0; if (n) col = X.shade(col, -0.45); V.boite(ctx, a, b, 0, A, B, h, col);
    function allume(){ kk++; return (kk * 0.618) % 1 < (o.lum == null ? (n ? 0.7 : 0) : o.lum); } var on = "#ffd75e", off = n ? "#20324f" : "#9db7d3";
    for (i = 0; i < ne; i++){ var z = h * (i + 0.28) / ne, hz = h / ne * 0.46; for (j = 0; j < nf; j++){ var u = a + A * (j + 0.24) / nf, du = A / nf * 0.52; V.poly(ctx, [[u, b + B, z], [u + du, b + B, z], [u + du, b + B, z + hz], [u, b + B, z + hz]], allume() ? on : off); } for (j = 0; j < nb; j++){ var v = b + B * (j + 0.24) / nb, dv = B / nb * 0.52; V.poly(ctx, [[a + A, v, z], [a + A, v + dv, z], [a + A, v + dv, z + hz], [a + A, v, z + hz]], allume() ? on : X.shade(off, -0.12)); } }
    if (o.toit === "pente"){ var t = o.ct || (n ? "#6b3324" : "#d8603c"), e = 0.03, H = Math.min(A, B) * 0.5; V.poly(ctx, [[a - e, b + B / 2, h + H], [a + A + e, b + B / 2, h + H], [a + A + e, b - e, h], [a - e, b - e, h]], X.shade(t, 0.1)); V.poly(ctx, [[a + A, b, h], [a + A, b + B, h], [a + A, b + B / 2, h + H]], V.col(col)[2]); V.poly(ctx, [[a - e, b + B + e, h - 0.01], [a + A + e, b + B + e, h - 0.01], [a + A + e, b + B / 2, h + H], [a - e, b + B / 2, h + H]], t); } };
  return V; };
/* vue qui tient toujours dans le cadre : comme Q.vue, mais réduite et recentrée si la maquette, une fois tournée, dépassait. L = points extrêmes [[a, b, c], …] (coins du socle, haut des objets), W largeur, h0 et h1 = haut et bas permis (en px) */
Q.cadre = function(S, CX, CY, n, orb, L, W, h0, h1, mx){ var Y = Q.vue(S, CX, CY, n, orb), a = 1e9, b = -1e9, u = 1e9, v = -1e9, f, m = mx == null ? 6 : mx; if (!orb || (!orb.a && !orb.e)) return Y; L.forEach(function(p){ var q = Y.I(p[0], p[1], p[2] || 0); a = Math.min(a, q[0]); b = Math.max(b, q[0]); u = Math.min(u, q[1]); v = Math.max(v, q[1]); }); f = Math.min(1, (W - 2 * m) / (b - a), (h1 - h0) / (v - u)); a = CX + (a - CX) * f; b = CX + (b - CX) * f; u = CY + (u - CY) * f; v = CY + (v - CY) * f; return Q.vue(S * f, CX + Math.max(0, m - a) - Math.max(0, b - W + m), CY + Math.max(0, h0 - u) - Math.max(0, v - h1), n, orb); };
/* orbite : orb = Q.orbite(c, redessine) ; la maquette tourne quand on glisse dans le vide (± 40° autour de la vue de départ, penchée de − 20° à + 22°), au doigt comme à la souris, sans arrêter la démo ; double-clic ou double tape : vue de départ.
   Dans le gestionnaire de c.pointer, appeler en premier : if (orb.geste(type, p, pris)) return; où pris = vrai si le doigt est sur une poignée, une courbe ou un objet à glisser. Passer orb à Q.vue (5e argument). orb.conseil(ctx, x, y) dessine « glisse pour tourner » tant que personne ne l'a fait. */
Q.orbite = function(c, redessine){ var o = {a:0, e:0, va:0, ve:0, tient:false, fait:false}, x0, y0, t0 = 0, xt = 0, yt = 0; if (c && c.cv) c.cv.style.touchAction = "pan-y";
  function pose(a, e){ o.a = cl(a, -0.70, 0.70); o.e = cl(e, -0.35, 0.38); }
  o.geste = function(type, p, pris){ var n; if (type === "down"){ if (pris) return false; n = performance.now(); if (n - t0 < 330 && Math.hypot(p.x - xt, p.y - yt) < 24){ o.retour = true; t0 = 0; } else { t0 = n; o.retour = false; } xt = p.x; yt = p.y; o.tient = true; x0 = p.x; y0 = p.y; if (c && c.cv) c.cv.style.cursor = "grabbing"; return true; }
    if (type === "drag" && o.tient){ var dx = p.x - x0, dy = p.y - y0; if (Math.abs(dx) + Math.abs(dy) > 1) o.fait = true; if (o.fait) o.retour = false; pose(o.a - dx * 0.0075, o.e + dy * 0.0055); x0 = p.x; y0 = p.y; if (redessine) redessine(); return true; }
    if (type === "up" && o.tient){ o.tient = false; if (c && c.cv) c.cv.style.cursor = "grab"; if (redessine) redessine(); return true; } return false; };
  /* à appeler à chaque image avec dt : retour en douceur à la vue de départ après un double-clic */
  o.pas = function(dt){ if (!o.retour) return false; var k = Math.min(1, dt * 6); o.a += -o.a * k; o.e += -o.e * k; if (Math.abs(o.a) + Math.abs(o.e) < 0.004){ o.a = o.e = 0; o.retour = false; } return true; };
  o.remet = function(){ o.retour = true; };
  o.conseil = function(ctx, x, y, T){ if (o.fait) return; X.raw(ctx, function(){ ctx.save(); var n = X.dk(ctx), u = Math.sin((T || 0) * 2.2) * 3; ctx.globalAlpha *= 0.9; ctx.font = "800 12.5px Mulish, system-ui, sans-serif"; var t = "glisse pour tourner", w = ctx.measureText(t).width + 50; ctx.fillStyle = n ? "rgba(27,44,71,.92)" : "rgba(255,255,255,.88)"; X.rr(ctx, x - w / 2, y - 12, w, 24, 12); ctx.fill(); ctx.fillStyle = ctx.strokeStyle = n ? "#cfe0f6" : "#2c5d96"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(t, x - w / 2 + 38, y + 0.5); ctx.lineWidth = 2; ctx.lineCap = "round"; var z = x - w / 2 + 17 + u; ctx.beginPath(); ctx.ellipse(z, y, 8, 3.6, 0, 0.5, 5.6); ctx.stroke(); tete(ctx, z + 7.6, y + 3.2, 1.9, 6, 3); ctx.restore(); }); };
  return o; };
/* étiquette blanche : lignes [[texte, couleur, corps], …], pointe vers (px, py) si donné ; (x, y) = milieu de l'étiquette ; renvoie [x0, y0, x1, y1] */
Q.tag = function(ctx, x, y, L, px, py, W){ var n = X.dk(ctx), R; X.raw(ctx, function(){ ctx.save(); L = L.map(function(l){ return typeof l === "string" ? [l] : l; }); var w = 0, h = 9; L.forEach(function(l){ ctx.font = "800 " + (l[2] || 14.5) + "px Mulish, system-ui, sans-serif"; w = Math.max(w, ctx.measureText(l[0]).width); h += (l[2] || 14.5) * 1.28; }); w += 20; if (W) x = cl(x, w / 2 + 8, W - w / 2 - 8); var f = n ? "#1b2c47" : "#ffffff";
    ctx.shadowColor = n ? "rgba(0,0,0,.5)" : "rgba(20,60,110,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = f; X.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fill(); ctx.shadowColor = "transparent"; if (px != null){ var hz = Math.abs(px - x) / w > Math.abs(py - y) / h, s; ctx.beginPath(); if (hz){ s = px > x ? 1 : -1; ctx.moveTo(x + s * (w / 2 - 1), y - 6); ctx.lineTo(px, py); ctx.lineTo(x + s * (w / 2 - 1), y + 6); } else { s = py > y ? 1 : -1; var bx = cl(px, x - w / 2 + 16, x + w / 2 - 16); ctx.moveTo(bx - 6, y + s * (h / 2 - 1)); ctx.lineTo(px, py); ctx.lineTo(bx + 6, y + s * (h / 2 - 1)); } ctx.fill(); }
    var yy = y - h / 2 + 4.5; ctx.textAlign = "center"; ctx.textBaseline = "middle"; L.forEach(function(l){ var s = l[2] || 14.5; ctx.font = "800 " + s + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = n ? (l[1] ? X.nt(ctx, l[1]) : "#ffffff") : l[1] || "#10305c"; ctx.fillText(l[0], x, yy + s * 0.68); yy += s * 1.28; }); R = [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; ctx.restore(); }); return R; };
/* carte blanche pour un graphe ou des barres sous la maquette : même allure que Q.tag */
Q.carte = function(ctx, x, y, w, h){ X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = X.dk(ctx) ? "rgba(0,0,0,.45)" : "rgba(20,60,110,.22)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; ctx.fillStyle = X.dk(ctx) ? "#16243a" : "#ffffff"; X.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.restore(); }); };
X.M = M; X.Q = Q;
})(window.SFA && SFA.LX8);
/* </v10 styles> */
/* Biologie 4e · chapitre 3 · Membrane cellulaire, diffusion et osmose */
/* <v8 b4-c03-diffusion> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une cuve d'eau en verre coupée par une paroi percée ; les particules vont au hasard, les deux côtés s'égalisent. Tirage reproductible : la démo est la même à chaque fois */
var Q = D.Q, H = 620, BLE = "#1a5fa8", VER = "#0f7a5c", OR = "#d9731a", A = 1.25, B = 0.45, C = 0.70, GR = 347, SUIVI = 0;
SFA.sim({
  id:"b4-c03-diffusion", ch:"c03", tag:"Classique · particules",
  titre:"Diffusion : les particules s'égalisent toutes seules",
  resume:"Une cuve coupée par une paroi percée, 120 particules d'un côté, 20 de l'autre : chacune bouge au hasard, et pourtant les deux côtés s'égalisent.",
  but:"Glisse l'anneau bleu pour ouvrir ou fermer la paroi, change la température et le nombre de particules. Suis la particule orange et compare les passages vers la droite et vers la gauche. Glisse dans le vide pour tourner la cuve.",
  aRetenir:"La diffusion est le déplacement net des particules du milieu où elles sont les plus concentrées vers celui où elles le sont le moins, à cause de leur agitation. Elle ne demande pas d'énergie. Quand les concentrations sont égales, le déplacement net s'arrête, mais les particules continuent de bouger. Elle est plus rapide quand la température monte.",
  piege:"À l'équilibre, les particules ne s'arrêtent pas : il en passe autant dans un sens que dans l'autre. Elles ne « veulent » pas s'égaliser : c'est l'effet du hasard sur un grand nombre de particules.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.6, T0 = 0, G = {}, mem = {}, mem2 = {}, drag = false, orb = Q.orbite(c), g0 = GR, s = GR, P = [], tps = 0, nb = 0, HI = [], CR = [], TR = [], eg = null;
    var nl = k.slider("Particules à gauche", 0, 200, 10, 120, "", neuf), nr = k.slider("Particules à droite", 0, 200, 10, 20, "", neuf), T = k.slider("Température", 0, 80, 1, 37, "°C", stop), gap = k.slider("Surface de paroi ouverte", 0, 100, 5, 40, "%", stop);
    k.button("Recommencer", function(){ neuf(); }, true);
    var demo = D.demo(k, function(){ nl.set(120); nr.set(20); T.set(37); gap.set(40); orb.remet(); init(GR); }), ro = k.readouts(["À gauche", "À droite", "Écart", "Égalité (à 10 % près) atteinte à"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function neuf(){ demo.stop(); g0 = (g0 * 7 + 131) % 99991; init(g0); }
    /* ---- tirage au sort et marche au hasard ---- */
    function R(){ s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }
    function dir(){ var z = 2 * R() - 1, a = 6.2832 * R(), r = Math.sqrt(1 - z * z); return [r * Math.cos(a), r * Math.sin(a), z]; }
    function init(g){ var i, q, N = +nl.value + +nr.value; s = g >>> 0; P = []; for (i = 0; i < N; i++){ q = i < nl.value ? -1 : 1; P.push({a:q * (0.03 + (A - 0.06) * R()), b:(2 * R() - 1) * (B - 0.05), c:0.05 + (C - 0.1) * R(), u:dir()}); } tps = 0; nb = 0; CR = []; TR = []; eg = null; HI = [+nl.value]; }
    function eta(t){ return Math.pow(10, 247.8 / (t + 133.15)); }                                                   /* viscosité de l'eau, à un facteur près */
    function pas(){ var h = 1 / 60, v = 1.15 * (+T.value + 273.15) / 310.15 * eta(37) / eta(+T.value), o = gap.value / 100 * B, i, p, a, b, z; for (i = 0; i < P.length; i++){ p = P[i]; if (R() < h * 2.2) p.u = dir(); a = p.a + p.u[0] * v * h; b = p.b + p.u[1] * v * h; z = p.c + p.u[2] * v * h;
        if (Math.abs(b) > B - 0.05){ p.u[1] *= -1; b = p.b; } if (z < 0.05 || z > C - 0.05){ p.u[2] *= -1; z = p.c; } if (Math.abs(a) > A - 0.05){ p.u[0] *= -1; a = p.a; } if ((p.a < 0) !== (a < 0)){ if (Math.abs(b) <= o) CR.push([tps, a > 0 ? 1 : -1]); else { p.u[0] *= -1; a = p.a; } } p.a = a; p.b = b; p.c = z; }
      if (P[SUIVI] && nb % 2 === 0){ TR.push([P[SUIVI].a, P[SUIVI].b, P[SUIVI].c]); if (TR.length > 70) TR.shift(); } nb++; tps = nb / 60; if (nb % 15 === 0){ var L = gauche(), N = P.length; HI.push(L); if (eg === null && N && Math.abs(nl.value - nr.value) > 0.1 * N && Math.abs(2 * L - N) <= 0.1 * N) eg = tps; if (HI.length > 2400) HI.shift(); } while (CR.length && CR[0][0] < tps - 3) CR.shift(); }
    function gauche(){ var n = 0, i; for (i = 0; i < P.length; i++) if (P[i].a < 0) n++; return n; }
    init(GR);
    var TI = [[0, "Qui pousse les particules à droite ?", null],
      [3.3, [["Ça passe surtout "], ["vers la droite", BLE]], ["plus de particules à gauche : plus de candidates pour traverser", "elles sont plus nombreuses à gauche"]],
      [7.4, [["Pourtant, "], ["chacune va au hasard", OR]], ["suis la particule orange : elle va et vient, sans but", "suis l'orange : elle va et vient"]],
      [11.7, [["Égalité : "], ["environ 70 et 70", VER]], ["la concentration est devenue la même des deux côtés", "même concentration des deux côtés"]],
      [15.8, "Et rien ne s'arrête", ["autant de passages vers la droite que vers la gauche", "autant de passages dans chaque sens"]],
      [20.3, "Personne ne pousse : c'est le hasard", ["du côté le plus rempli vers l'autre, sans énergie fournie", "sans aucune énergie fournie"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = G.po && Math.hypot(p.x - G.po[0], p.y - G.po[1]) < 24; if (orb.geste(type, p, h || p.y > G.yc)) return; if (type === "move"){ c.cv.style.cursor = h ? "grab" : p.y < G.yc ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); drag = true; } if (type === "drag" && drag){ var z = G.Y.inv(p.x, p.y, C + 0.12), b = z[1] - z[0] * 0; var e0 = G.Y.I(0, 0, C + 0.12), e1 = G.Y.I(0, 1, C + 0.12), dx = e1[0] - e0[0], dy = e1[1] - e0[1]; b = ((p.x - e0[0]) * dx + (p.y - e0[1]) * dy) / (dx * dx + dy * dy); gap.set(D.clamp(Math.round(b / B * 20) * 5, 0, 100)); } if (type === "up") drag = false; });
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), N = P.length, L = gauche(), Rr = N - L, i, pd = 0, pg = 0; CR.forEach(function(q){ if (q[1] > 0) pd++; else pg++; });
      Q.fond(ctx, c.W, c.H); var egal = N && Math.abs(2 * L - N) <= 0.1 * N, dit = !on || t >= 3.3;
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (!N) Q.head(ctx, W, "La cuve est vide", "ajoute des particules"); else if (+gap.value === 0) Q.head(ctx, W, [["Paroi fermée : "], ["rien ne passe", "#c8372d"]], "chaque côté garde ses particules"); else Q.head(ctx, W, [[L + " à gauche, " + Rr + " à droite", egal ? VER : BLE]], egal ? ["à peu près l'égalité, mais ça passe toujours dans les deux sens", "presque l'égalité, mais tout bouge encore"] : ["elles passent surtout vers la " + (L > Rr ? "droite" : "gauche") + ", le côté le moins rempli", "elles passent surtout vers la " + (L > Rr ? "droite" : "gauche")]);
      var yc = G.yc = mob ? 396 : 404, a1 = A + 0.10, b1 = B + 0.10, SS = Math.min((W - 14) / (2 * (a1 + b1) * 0.866), 112), pts = [[-a1, -b1], [a1, -b1], [a1, b1], [-a1, b1], [a1, b1, -0.16], [-a1, b1, -0.16], [a1, -b1, -0.16], [-A, -B, C + 0.16], [A, -B, C + 0.16], [-A, B, C + 0.16]], Y = G.Y = Q.cadre(SS, W * 0.5, yc - 10 - (a1 + b1) * 0.5 * SS - 0.14 * SS, dk, orb, pts, W, 78, yc - 8), I = Y.I, o = gap.value / 100 * B, hv = C + 0.12;
      Q.scene(ctx, function(){
        var eau = dk ? "rgba(70,140,215," : "rgba(84,170,232,", vr = dk ? "rgba(190,215,245," : "rgba(255,255,255,", ar = dk ? "rgba(190,215,245,.75)" : "rgba(45,95,145,.65)";
        Q.calque(mem, ctx, W, H, "f" + Y.S.toFixed(2) + Y.CX.toFixed(1) + Y.CY.toFixed(1), function(x){ Y.socle(x, -a1, a1, -b1, b1, {sol:dk ? "#2c456b" : "#dfeaf5", ep:0.14});
          /* fond et parois arrière, eau comprise */ Y.poly(x, [[-A, -B, 0.01], [A, -B, 0.01], [A, B, 0.01], [-A, B, 0.01]], dk ? "#16304f" : "#b9dcf3"); Y.poly(x, [[-A, -B, 0], [A, -B, 0], [A, -B, hv], [-A, -B, hv]], vr + ".25)", 1); Y.poly(x, [[-A, -B, 0], [-A, B, 0], [-A, B, hv], [-A, -B, hv]], vr + ".20)", 1); Y.poly(x, [[-A, -B, 0], [A, -B, 0], [A, -B, C], [-A, -B, C]], eau + ".42)", 1); Y.poly(x, [[-A, -B, 0], [-A, B, 0], [-A, B, C], [-A, -B, C]], eau + ".52)", 1);
          for (i = 0; i < 2; i++){ var z = i ? hv : 0.01; D.line(x, [I(-A, B, z), I(-A, -B, z), I(A, -B, z)], ar, 1.2); } D.line(x, [I(-A, -B, 0), I(-A, -B, hv)], ar, 1.2); D.line(x, [I(-A, B, C), I(-A, -B, C), I(A, -B, C)], eau + ".95)", 1.4); });
        /* particules, rangées du fond vers l'avant ; la paroi se dessine entre les deux moitiés */
        var ga = [], dr = [], r = 0.040; for (i = 0; i < N; i++){ var p = P[i]; (p.a < 0 ? ga : dr).push([Y.prof(p.a, p.b) + 0.02 * p.c, i]); } var tri = function(a, b){ return a[0] - b[0]; }; ga.sort(tri); dr.sort(tri);
        function bi(q){ var p = P[q[1]], su = q[1] === SUIVI && nl.value > 0; if (su){ var z = I(p.a, p.b, p.c); D.disc(ctx, z[0], z[1], Y.S * 0.085, "rgba(255,160,50,.35)"); } Y.bille(ctx, p.a, p.b, p.c, su ? 0.055 : r, su ? "#f08a1c" : "#2f74d6"); }
        function trace(sg){ if (!(nl.value > 0)) return; for (var j = 1; j < TR.length; j++){ if ((TR[j][0] >= 0 ? 1 : -1) !== sg) continue; ctx.globalAlpha = 0.85 * j / TR.length; D.line(ctx, [I(TR[j - 1][0], TR[j - 1][1], TR[j - 1][2]), I(TR[j][0], TR[j][1], TR[j][2])], dk ? "#ffb057" : "#e07412", 2.4); } ctx.globalAlpha = 1; }
        trace(-1); ga.forEach(bi);
        /* paroi : deux panneaux pleins, l'ouverture au milieu */
        var e = 0.03, pc = dk ? ["#b9cbe4", "#6a82a8", "#8aa1c3"] : ["#f2f6fb", "#7f95b2", "#a9bbd0"]; ctx.save(); ctx.globalAlpha = 0.86; if (o < B - 0.005){ Y.boite(ctx, -e / 2, -B, 0, e, B - o, hv, pc); } ctx.restore();
        if (o > 0.005){ ctx.save(); ctx.globalAlpha = 0.9; var pl = dk ? "#9db7d3" : "#7f97b3"; D.line(ctx, [I(0, -o, hv), I(0, o, hv)], pl, 2, [3, 4]); D.line(ctx, [I(0, -o, 0.01), I(0, o, 0.01)], pl, 2, [3, 4]); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = 0.80; if (o < B - 0.005) Y.boite(ctx, -e / 2, o, 0, e, B - o, hv, pc); ctx.restore();
        trace(1); dr.forEach(bi);
        /* surface de l'eau et verre de devant */
        Y.poly(ctx, [[-A, -B, C], [A, -B, C], [A, B, C], [-A, B, C]], dk ? "rgba(120,185,240,.16)" : "rgba(255,255,255,.26)", 1); D.line(ctx, [I(A, -B, C), I(A, B, C), I(-A, B, C)], dk ? "rgba(150,205,250,.9)" : "rgba(60,140,205,.9)", 1.5); Y.poly(ctx, [[-A, B, 0], [A, B, 0], [A, B, hv], [-A, B, hv]], eau + ".13)", 1); Y.poly(ctx, [[A, -B, 0], [A, B, 0], [A, B, hv], [A, -B, hv]], eau + ".18)", 1);
        D.line(ctx, [I(-A, B, 0), I(A, B, 0), I(A, -B, 0)], ar, 1.5); D.line(ctx, [I(-A, B, hv), I(A, B, hv), I(A, -B, hv)], ar, 1.8); [[-A, B], [A, B], [A, -B]].forEach(function(q){ D.line(ctx, [I(q[0], q[1], 0), I(q[0], q[1], hv)], ar, 1.6); }); D.line(ctx, [I(-A + 0.10, B, 0.12), I(-A + 0.10, B, 0.60)], "rgba(255,255,255,.75)", 3); D.line(ctx, [I(A, B - 0.10, 0.12), I(A, B - 0.10, 0.45)], "rgba(255,255,255,.6)", 3); });
      /* étiquettes : le compte de chaque côté ; anneau de la paroi */
      var fs = mob ? 15 : 16.5, q0 = I(-A, 0.1 * B, hv), q1 = I(A * 0.55, -B, hv), q2 = I(-A * 0.72, 0, C * 0.8), q3 = I(A * 0.5, 0, C * 0.96); Q.tag(ctx, q0[0] - (mob ? 0 : 26), Math.max(96, q0[1] - 42), [[L + " à gauche", BLE, fs]], q2[0], q2[1], W); Q.tag(ctx, Math.max(q1[0] + 20, q0[0] + 150), Math.max(100, q1[1] - 34), [[Rr + " à droite", VER, fs]], q3[0], q3[1], W);
      var po = G.po = I(0, o, hv); D.raw(ctx, function(){ if (!on) D.appel(ctx, po[0], po[1], 9, dk ? "#9cc8ff" : BLE, T0); }); D.dot(ctx, po[0], po[1], BLE, 8); if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0);
      /* carte : passages des trois dernières secondes, puis les deux nombres au cours du temps */
      var x0 = 14, w0 = W - 28; Q.carte(ctx, x0, yc, w0, H - yc - 14); D.T(ctx, mob ? "passages en 3 s" : "passages en 3 secondes", x0 + 14, yc + 20, {s:mob ? 13.5 : 14, w:700, a:"left"});
      var xa = x0 + w0 - (mob ? 156 : 168), yp = yc + 20; function fl(x, n, sg, tx){ var l = 24, w = D.clamp(1.5 + n / 7, 1.5, 7); if (sg > 0) D.arrow(ctx, x, yp, x + l, yp, BLE, w, 8 + w); else D.arrow(ctx, x + l, yp, x, yp, VER, w, 8 + w); D.T(ctx, tx, x + l + 7, yp + 0.5, {s:16, w:800, a:"left", c:sg > 0 ? BLE : VER}); } fl(xa, dit ? pd : 0, 1, dit ? "" + pd : "?"); fl(xa + 82, dit ? pg : 0, -1, dit ? "" + pg : "?");
      var t1 = Math.max(30, Math.ceil(tps / 10) * 10), t2 = Math.max(0, tps - HI.length / 4 - 0.5), ym = Math.max(20, Math.ceil(Math.max(N, 20) / 40) * 40), st = t1 > 60 ? Math.ceil(t1 / 6 / 10) * 10 : 10, xt = [], M = D.plot; for (i = 0; i <= t1; i += st) xt.push([i, "" + i]); var X = D.plot(ctx, {L:x0 + 44, R:x0 + w0 - 18, T:yc + 62, B:H - 49, x0:0, x1:t1, y0:0, y1:ym, xt:xt, yt:[[0, "0"], [ym / 2, "" + ym / 2], [ym, "" + ym]]});
      D.T(ctx, "particules", x0 + 14, yc + 46, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps (s)", X.R, X.B + 24, {s:13, w:700, c:D.MUT, a:"right"}); if (N){ D.line(ctx, [[X.L, X.Y(N / 2)], [X.R, X.Y(N / 2)]], dit ? D.MUT : D.MUT, 1.4, [5, 5]);
        var K1 = [], K2 = [], off = nb / 15 - (HI.length - 1); HI.forEach(function(v, j){ var xx = X.X((Math.floor(off) + j) / 4); K1.push([xx, X.Y(v)]); K2.push([xx, X.Y(N - v)]); }); K1.push([X.X(tps), X.Y(L)]); K2.push([X.X(tps), X.Y(Rr)]); D.line(ctx, K2, VER, 2.6); D.line(ctx, K1, BLE, 2.8); var e1 = K1[K1.length - 1], e2 = K2[K2.length - 1]; D.disc(ctx, e2[0], e2[1], 4.5, VER); D.disc(ctx, e1[0], e1[1], 4.5, BLE);
        var hg = nl.value >= nr.value, mx = Math.max(nl.value, nr.value), mi = Math.min(nl.value, nr.value), yh = Math.max(X.T + 8, X.Y(mx) - (mx - mi < 30 ? 13 : 5)), yb = Math.min(X.B - 9, X.Y(mi) + (mx - mi < 30 ? 13 : 2)), xl = X.X(t1 * 0.14); D.T(ctx, "à gauche", xl, hg ? yh : yb, {s:14, w:800, c:BLE, a:"left", halo:true}); D.T(ctx, "à droite", xl, hg ? yb : yh, {s:14, w:800, c:VER, a:"left", halo:true}); }
      V.end();
      ro.set(0, L); ro.set(1, Rr); ro.set(2, Math.abs(L - Rr)); ro.set(3, !N ? "aucune" : eg !== null ? "≈ " + D.fx(eg, 0) + " s" : Math.abs(nl.value - nr.value) <= 0.1 * N ? "dès le départ" : "pas encore");
      nt(!N ? "Ajoute des particules pour observer la diffusion." : +gap.value === 0 ? "Aucune particule ne peut traverser : l'écart reste le même. Ouvre un peu la paroi." : egal ? "Le déplacement net est nul, mais les particules traversent toujours dans les deux sens. Les nombres oscillent un peu autour de l'égalité : c'est le hasard." : "Déplacement net : du côté le plus concentré vers le moins concentré. Une particule seule ne « sait » pas où aller : c'est le nombre qui fait la différence. Modèle simplifié, temps de la simulation.", !N || +gap.value === 0 ? "warn" : egal ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = Math.min(0.25, tick()), n; T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; init(GR); } for (n = 0; n < 40 && tps < demo.t - 1e-6; n++) pas(); } else { G.r = (G.r || 0) + dt * 60; for (n = 0; G.r >= 1 && n < 20; n++){ G.r--; pas(); } if (n === 20) G.r = 0; } render(); }).play();
  }
});
})();
/* </v8 b4-c03-diffusion> */

/* <v8 b4-c03-osmose> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : un tube en U en verre, gradué, avec une membrane au milieu vue à la loupe ; l'eau traverse, le sucre non, les niveaux bougent jusqu'à l'égalité des concentrations */
var H = 588, SU = "#d9731a", EA = "#1a5fa8", VER = "#0f7a5c", Y0 = 340, SC = 1.08, KF = 60;
SFA.sim({
  id:"b4-c03-osmose", ch:"c03", tag:"Classique · modèle",
  titre:"Osmose : l'eau va vers le plus concentré",
  resume:"Un tube en U coupé par une membrane qui laisse passer l'eau mais pas le sucre : le niveau monte du côté le plus sucré, jusqu'à l'égalité des concentrations.",
  but:"Clique dans un côté du tube pour y ajouter du sucre, ou règle les deux concentrations de départ. Regarde à la loupe ce qui traverse la membrane, puis compare les niveaux au repère vert. Essaie aussi une membrane qui laisse passer le sucre.",
  aRetenir:"L'osmose est le passage de l'eau, à travers une membrane perméable à l'eau mais pas au soluté, du compartiment le moins concentré (hypotonique) vers le plus concentré (hypertonique). Le déplacement net s'arrête quand les concentrations sont égales (milieux isotoniques).",
  piege:"L'eau n'est pas « attirée par le sucre » et elle ne va pas du plus concentré vers le moins concentré en soluté : c'est l'inverse. Modèle simplifié : on néglige la pression due à la différence de niveau, et chaque côté garde entre 10 et 190 mL.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, G = {}, st = {V:100, nL:60, nR:20}, pose = [], h3 = function(a, b){ var z = Math.sin(a * 127.1 + b * 311.7 + 7.3) * 43758.5453; return z - Math.floor(z); };
    var cl = k.slider("Concentration de départ à gauche", 0, 1, 0.05, 0.6, "mol/L", neuf), cr = k.slider("Concentration de départ à droite", 0, 1, 0.05, 0.2, "mol/L", neuf), sol = k.toggle("Membrane qui laisse aussi passer le sucre", false, neuf);
    k.button("Recommencer", function(){ neuf(); }, true);
    var demo = D.demo(k, function(){ cl.set(0.6); cr.set(0.2); if (sol.value) sol.set(false); pose = []; drive(0); }), ro = k.readouts(["Volume à gauche", "Volume à droite", "Concentration à gauche", "Concentration à droite"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function neuf(){ stop(); st = {V:100, nL:cl.value * 100, nR:cr.value * 100, w:0.5}; pose = []; }
    function prevu(){ var s = st.nL + st.nR; return sol.value || s < 1e-9 ? 100 : D.clamp(200 * st.nL / s, 10, 190); }
    /* un pas de temps : débit d'eau proportionnel à l'écart des concentrations ; si le sucre passe, c'est lui qui diffuse */
    function avance(q, dt, su){ var n = Math.ceil(dt * 120), h = dt / Math.max(1, n), i; for (i = 0; i < n; i++){ var d = q.nL / q.V - q.nR / (200 - q.V); if (su){ q.nL -= 50 * d * h; q.nR += 50 * d * h; } else q.V = D.clamp(q.V + KF * d * h, 10, 190); } return q; }
    function drive(t){ st = {V:100, nL:60, nR:20}; avance(st, D.clamp(t - 6.7, 0, 9), false); if (t > 13 && Math.abs(st.V - 150) < 0.7) st.V = 150; }
    var TI = [[0, "De quel côté l'eau va-t-elle passer ?", null],
      [3.2, [["À gauche, "], ["3 fois plus de sucre", SU]], ["0,6 mol/L à gauche, 0,2 mol/L à droite"]],
      [6.7, [["L'eau", EA], [" traverse, pas "], ["le sucre", SU]], ["le sucre est trop gros pour les trous de la membrane", "le sucre est trop gros pour la membrane"]],
      [13.4, [["Égalité : "], ["0,4 mol/L partout", VER]], ["150 mL à gauche, 50 mL à droite : les niveaux s'arrêtent", "150 mL et 50 mL : ça s'arrête"]],
      [18, [["L'eau", EA], [" va vers le plus concentré"]], ["elle dilue le côté sucré jusqu'à l'égalité : c'est l'osmose", "jusqu'à l'égalité : c'est l'osmose"]]];
    /* ---- gestes : un clic dans un côté ajoute 5 mmol de sucre ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g; if (!g) return; var z = p.y > 86 && p.y < 398 ? (p.x > g.xl - 6 && p.x < g.xl + g.w + 6 ? "L" : p.x > g.xr - 6 && p.x < g.xr + g.w + 6 ? "R" : null) : null; if (type === "move"){ c.cv.style.cursor = z ? "pointer" : "default"; return; }
      if (type === "down" && z){ var s0 = z === "L" ? cl : cr; stop(); cl.set(Math.round(cl.value * 20) / 20); if (s0.value < 0.999){ s0.set(Math.round((s0.value + 0.05) * 20) / 20); pose.push({z:z, t:0, x:(h3(T0, 2) - 0.5) * 0.5}); } } });
    c.cv.style.touchAction = "pan-y";
    /* ---- dessins ---- */
    function sucre(x, a, b, r, al){ var i, g; x.save(); x.globalAlpha *= al; x.beginPath(); for (i = 0; i < 6; i++){ g = i * 1.0472 + 0.5236; x[i ? "lineTo" : "moveTo"](a + r * Math.cos(g), b + r * Math.sin(g)); } x.closePath(); x.fillStyle = D.rad(x, a - r * 0.35, b - r * 0.4, r * 0.1, r * 1.3, [[0, "#ffe2b8"], [0.5, "#f09a3a"], [1, "#b85a08"]]); x.fill(); x.strokeStyle = "rgba(120,55,0,.55)"; x.lineWidth = Math.max(0.8, r * 0.1); x.stroke(); x.restore(); }
    function eauM(x, a, b, r, al, an){ x.save(); x.globalAlpha *= al; x.translate(a, b); x.rotate(an || 0); D.disc(x, -r * 0.75, r * 0.5, r * 0.55, "#e9f3ff"); D.disc(x, r * 0.75, r * 0.5, r * 0.55, "#e9f3ff"); x.fillStyle = D.rad(x, -r * 0.3, -r * 0.4, r * 0.1, r * 1.2, [[0, "#b9dcff"], [0.5, "#3b8fe8"], [1, "#164f9c"]]); x.beginPath(); x.arc(0, 0, r, 0, 6.2832); x.fill(); x.restore(); }
    function verre(x, x0, x1, yh, dk){ x.fillStyle = D.lin(x, x0, 0, x1, 0, dk ? [[0, "rgba(190,215,245,.22)"], [0.2, "rgba(190,215,245,.05)"], [0.8, "rgba(190,215,245,.04)"], [1, "rgba(190,215,245,.2)"]] : [[0, "rgba(120,150,185,.30)"], [0.2, "rgba(255,255,255,.45)"], [0.75, "rgba(255,255,255,.25)"], [1, "rgba(120,150,185,.34)"]]); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), su = !!sol.value, VL = st.V, VR = 200 - VL, cL = st.nL / VL, cR = st.nR / VR, dc = cL - cR, fin = Math.abs(dc) < 0.006, eq = prevu(), ceq = su ? (st.nL + st.nR) / 200 : st.nL / eq, lim = !su && (VL <= 10.01 || VL >= 189.99) && !fin, i, j, f2 = function(z){ return D.nz(z, 2); }, f0 = function(z){ return D.fx(z, 0); }, mvt = !su && !fin && !lim && (!on || t >= 6.7);
      if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else if (st.nL + st.nR < 1e-9) D.head(ctx, W, "Eau pure des deux côtés", ["rien ne change : ajoute du sucre d'un côté", "ajoute du sucre d'un côté"]); else if (su) D.head(ctx, W, fin ? [["Égalité : "], [f2(ceq) + " mol/L", VER]] : [["Le sucre", SU], [" passe aussi"]], ["les niveaux ne bougent pas : ce n'est plus de l'osmose", "les niveaux ne bougent pas"]); else if (lim) D.head(ctx, W, "Presque toute l'eau a traversé", ["il reste 10 mL : la limite de ce modèle", "limite du modèle : 10 mL"]); else if (fin) D.head(ctx, W, [["Égalité : "], [f2(ceq) + " mol/L", VER]], Math.abs(VL - 100) < 0.3 ? ["l'eau passe autant dans un sens que dans l'autre", "les niveaux ne bougent pas"] : [f0(VL) + " mL à gauche, " + f0(VR) + " mL à droite : plus de déplacement net", f0(VL) + " mL et " + f0(VR) + " mL : ça s'arrête"]); else D.head(ctx, W, [["L'eau", EA], [" va vers la " + (dc > 0 ? "gauche" : "droite")]], ["le côté " + (dc > 0 ? "gauche" : "droit") + " est le plus concentré en sucre", "c'est le côté le plus sucré"]);
      var w = mob ? 76 : 106, mg = mob ? 42 : 50, xl = mg, xr = W - mg - w, xm = W / 2, yt = Y0 - 200 * SC - 12, yb = Y0 + 54, hy = function(v){ return Y0 - v * SC; }, e = 8, yL = hy(VL), yR = hy(VR), n0 = function(a){ return [Math.floor(a), a - Math.floor(a)]; }; G.g = {xl:xl, xr:xr, w:w};
      D.raw(ctx, function(){
        function corps(x){ x.beginPath(); x.moveTo(xl, yt); x.lineTo(xl, yb - 24); x.arcTo(xl, yb, xl + 24, yb, 24); x.lineTo(xr + w - 24, yb); x.arcTo(xr + w, yb, xr + w, yb - 24, 24); x.lineTo(xr + w, yt); x.lineTo(xr, yt); x.lineTo(xr, Y0 - 10); x.arcTo(xr, Y0, xr - 10, Y0, 10); x.lineTo(xl + w + 10, Y0); x.arcTo(xl + w, Y0, xl + w, Y0 - 10, 10); x.lineTo(xl + w, yt); x.closePath(); }
        /* ombre au sol */ ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(25,45,75,.15)"; ctx.beginPath(); ctx.ellipse(W / 2, yb + 5, W / 2 - mg + 14, 7, 0, 0, 6.2832); ctx.fill();
        /* eau */ var E1 = dk ? "#2f72bb" : "#a6d3f5"; ctx.save(); corps(ctx); ctx.clip(); verre(ctx, xl, xl + w, yt, dk); ctx.fillRect(xl, yt, w, yb - yt); verre(ctx, xr, xr + w, yt, dk); ctx.fillRect(xr, yt, w, yb - yt);
        ctx.fillStyle = E1; ctx.fillRect(xl, Y0 - 1, xr + w - xl, yb - Y0 + 1); var so = dk ? "rgba(8,32,68," : "rgba(28,104,176,", cla = dk ? "rgba(120,180,240," : "rgba(255,255,255,"; [[xl, yL, 1], [xr, yR, 0]].forEach(function(q){ ctx.fillStyle = E1; ctx.fillRect(q[0], q[1], w, Y0 - q[1] + 1); [[0, 0.30, 1], [1, 0.70, 0]].forEach(function(b){ var ou = q[2] === b[2], X0 = q[0] + b[0] * w; ctx.fillStyle = D.lin(ctx, X0, 0, q[0] + b[1] * w, 0, [[0, so + ".42)"], [1, so + "0)"]]); ctx.fillRect(b[0] ? q[0] + b[1] * w : q[0], q[1], w * 0.30, (ou ? yb : Y0 - 4) - q[1]); }); ctx.fillStyle = D.lin(ctx, q[0] + w * 0.16, 0, q[0] + w * 0.62, 0, [[0, cla + "0)"], [0.4, cla + ".34)"], [1, cla + "0)"]]); ctx.fillRect(q[0], q[1], w, Y0 - q[1]); }); ctx.fillStyle = D.lin(ctx, 0, yb - 30, 0, yb, [[0, so + "0)"], [1, so + ".42)"]]); ctx.fillRect(xl, yb - 30, xr + w - xl, 30);
        ctx.restore();
        /* sucre : le nombre de grains ne change pas quand l'eau bouge */
        function grains(n, x0, yn, s, tube){ var q = n0(n * 0.5), i, N = q[0] + (q[1] > 0.02 ? 1 : 0); for (i = 0; i < N; i++){ var a = i === q[0] ? q[1] : 1, u = (0.5 + i * 0.61803) % 1, z = (0.5 + i * 0.41421 + 0.1 * h3(i, s)) % 1, wx = Math.sin(T0 * (0.7 + 0.5 * h3(i, 3)) + i * 2.4) * 5, wy = Math.cos(T0 * (0.6 + 0.5 * h3(i, 4)) + i * 1.7) * 4, r = mob ? 4.6 : 5.4; if (i % 6 === 4){ var t0 = x0 + w * 0.5, t1 = xm + tube * 22; sucre(ctx, D.lerp(t0, t1, u) + wx, D.lerp(Y0 + 15, yb - 14, z) + wy, r, a); } else sucre(ctx, x0 + 11 + u * (w - 22) + wx * 0.6, D.lerp(yn + 13, Y0 + 2, z) + wy * Math.min(1, (Y0 - yn) / 60), r, a); } }
        grains(st.nL, xl, yL, 1, -1); grains(st.nR, xr, yR, 2, 1);
        /* surfaces, verre */
        [[xl, yL], [xr, yR]].forEach(function(q){ ctx.beginPath(); ctx.ellipse(q[0] + w / 2, q[1], w / 2 - 1, e, 0, 0, 6.2832); ctx.fillStyle = dk ? "#5fa3e6" : "#dff0fc"; ctx.fill(); ctx.strokeStyle = dk ? "#9ccbff" : "#4f9ad6"; ctx.lineWidth = 1.4; ctx.stroke(); }); corps(ctx); ctx.strokeStyle = dk ? "#a9c4e6" : "#58728f"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.stroke(); [xl, xr].forEach(function(x0){ ctx.beginPath(); ctx.ellipse(x0 + w / 2, yt, w / 2, e, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(190,215,245,.18)" : "rgba(255,255,255,.8)"; ctx.fill(); ctx.stroke(); ctx.strokeStyle = dk ? "rgba(220,235,255,.28)" : "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x0 + 11, yt + 24); ctx.lineTo(x0 + 11, Y0 - 24); ctx.stroke(); ctx.strokeStyle = dk ? "#a9c4e6" : "#58728f"; ctx.lineWidth = 2.4; });
        /* membrane dans le tube */ ctx.fillStyle = dk ? "#8fa5c4" : "#5f7088"; D.rr(ctx, xm - 9, Y0 - 7, 18, 9, 3); ctx.fill(); D.rr(ctx, xm - 9, yb - 2, 18, 9, 3); ctx.fill(); for (i = 0; i < 6; i++){ ctx.fillStyle = dk ? "#e8c27a" : "#a8742a"; D.rr(ctx, xm - 4, Y0 + 3 + i * 8.5, 8, 5.4, 2); ctx.fill(); } });
      /* graduations */
      for (i = 0; i <= 200; i += 25){ var gy = hy(i), gr = i % 50 === 0; if (i === 0) continue; [[xl, -1], [xr + w, 1]].forEach(function(q){ D.line(ctx, [[q[0], gy], [q[0] - q[1] * (gr ? 13 : 8), gy]], dk ? "#dbe9fb" : "#3f5671", gr ? 1.8 : 1.2); if (gr) D.T(ctx, "" + i, q[0] + q[1] * 7, gy, {s:12.5, w:700, c:D.MUT, a:q[1] < 0 ? "right" : "left"}); }); }
      /* niveau prévu, volume lu */
      var vp = (!on || t >= 13.4) && !su && st.nL + st.nR > 0; if (vp) [[xl, eq], [xr, 200 - eq]].forEach(function(q){ D.line(ctx, [[q[0] - 4, hy(q[1])], [q[0] + w + 4, hy(q[1])]], dk ? "#5fe0b0" : VER, 2.4, [7, 5]); });
      [[xl, VL, yL, eq], [xr, VR, yR, 200 - eq]].forEach(function(q){ var ty = q[2] - 21; if (ty < yt + 16 || (vp && hy(q[3]) < q[2] - 3)) ty = q[2] + 24; D.T(ctx, f0(q[1]) + " mL", q[0] + w / 2, ty, {s:mob ? 15 : 17, w:800, c:EA, halo:true}); });
      /* loupe sur la membrane */
      var R = Math.min((xr - xl - w) / 2 - 4, 84), lx = xm, ly = mob ? 226 : 214; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(150,190,240,.16)" : "rgba(70,120,180,.13)"; ctx.beginPath(); ctx.moveTo(xm - 10, Y0 + 8); ctx.lineTo(lx - R * 0.94, ly + R * 0.34); ctx.lineTo(lx + R * 0.94, ly + R * 0.34); ctx.lineTo(xm + 10, Y0 + 8); ctx.fill();
        D.disc(ctx, lx + 2, ly + 5, R + 4, dk ? "rgba(0,0,0,.5)" : "rgba(20,40,70,.18)"); D.disc(ctx, lx, ly, R + 4, dk ? "#a9c4e6" : "#3f5671"); ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, ly - R, 0, ly + R, dk ? [[0, "#1d4f86"], [1, "#163a66"]] : [[0, "#e4f2fd"], [1, "#bfdff6"]]); ctx.fillRect(lx - R, ly - R, 2 * R, 2 * R);
        var pas = su ? 38 : 27, tr = su ? 25 : 10, hb = pas - tr, nb = Math.ceil(R / pas) + 1, pr = D.clamp(0.5 + (mvt ? 0.42 * Math.tanh(dc * 5) : 0), 0, 1), rs = mob ? 8.5 : 10.5;
        for (i = 0; i < 34; i++){ var bx = (h3(i, 1) * 2 - 1) * R, by = (h3(i, 2) * 2 - 1) * R; if (Math.abs(bx) < 16) bx += bx < 0 ? -16 : 16; eauM(ctx, lx + bx + 5 * Math.sin(T0 * 1.1 + i), ly + by + 5 * Math.cos(T0 * 0.9 + i * 2), 3.2, 0.5, i + T0 * 0.5); }
        /* sucre de chaque côté, en nombre proportionnel à la concentration */
        [[-1, cL], [1, cR]].forEach(function(q){ var m = q[1] * 10, n = Math.ceil(m), i; for (i = 0; i < Math.min(n, 11); i++){ var a = D.clamp((m - i) * 4 - 1.2, 0, 1), P = [[0.42, 0.05], [0.66, -0.42], [0.55, 0.50], [0.33, -0.70], [0.82, 0.10], [0.28, 0.80], [0.36, -0.30], [0.80, -0.20], [0.30, 0.38], [0.62, 0.22], [0.58, -0.12]][i], o = 15 + rs; sucre(ctx, lx + q[0] * Math.max(o, P[0] * R + 4 * Math.sin(T0 * 1.3 + i * 2)), ly + P[1] * R + 5 * Math.cos(T0 * 1.1 + i * 1.3), rs, a); } });
        /* membrane : blocs et trous */ for (i = -nb; i <= nb; i++){ var my = ly + i * pas; ctx.fillStyle = D.lin(ctx, lx - 9, 0, lx + 9, 0, [[0, "#8a5a1a"], [0.4, "#e2b366"], [1, "#9a6520"]]); D.rr(ctx, lx - 9, my + tr / 2, 18, hb, 5); ctx.fill(); }
        /* eau qui traverse, et sucre si la membrane le laisse passer */ var NM = 12; for (i = 0; i < NM; i++){ var dg = (i + 0.5) / NM < pr ? -1 : 1, lane = Math.round((h3(i, 7) * 2 - 1) * (nb - 2)), u = (T0 * (0.30 + 0.12 * h3(i, 8)) + i * 0.618) % 1, px = dg * (-1 + 2 * u) * 46; eauM(ctx, lx + px, ly + lane * pas + (Math.abs(px) > 12 ? (Math.abs(px) - 12) * (h3(i, 9) - 0.5) * 0.9 : 0), 4.7, Math.min(1, u * 6, (1 - u) * 6), T0 * 2 + i); }
        if (su){ var ps = D.clamp(0.5 + 0.42 * Math.tanh(dc * 5), 0, 1); for (i = 0; i < 4; i++){ var d2 = (i + 0.5) / 4 < ps ? 1 : -1, u2 = (T0 * 0.22 + i * 0.25) % 1; sucre(ctx, lx + d2 * (-1 + 2 * u2) * 50, ly + (i % 2 ? 1 : 0) * pas - (i === 3 ? pas : 0), rs, st.nL + st.nR > 0 ? Math.min(1, u2 * 5, (1 - u2) * 5) : 0); } }
        ctx.restore(); ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, ly, R - 5, 3.6, 4.5); ctx.stroke(); });
      D.T(ctx, D.pick(ctx, ["la membrane, à la loupe", "membrane à la loupe", "membrane"], 13.5, 800, xr - xl - w - 14), lx, ly - R - 16, {s:13.5, w:800, c:"#8a5a1a"});
      /* sens de l'eau */ if (mvt){ var s = dc > 0 ? -1 : 1, la = 34 + 20 * Math.min(1, Math.abs(dc) * 2), ya = (Y0 + yb) / 2; D.arrow(ctx, xm - s * la, ya, xm + s * la, ya, EA, 3 + 5 * Math.min(1, Math.abs(dc) * 2), 15); D.T(ctx, "eau", xm - s * (la + 20), ya, {s:15, w:800, c:EA, halo:true}); }
      if (!on){ [["L", xl], ["R", xr]].forEach(function(q){ D.tag(ctx, "+ sucre", q[1] + w / 2, yt - 15, {s:13, c:SU}); }); pose.forEach(function(p){ var x0 = (p.z === "L" ? xl : xr) + w * (0.5 + p.x), y1 = p.z === "L" ? yL : yR, yy = D.lerp(yt - 2, y1 - 6, p.t * p.t); D.raw(ctx, function(){ ctx.save(); ctx.translate(x0, yy); ctx.rotate(p.t * 2); ctx.fillStyle = "#ffffff"; D.rr(ctx, -8, -8, 16, 16, 3); ctx.fill(); ctx.strokeStyle = SU; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }); }); }
      /* carte : les deux concentrations sur la même échelle */
      var yc = 410; D.card(ctx, 10, yc, W - 20, H - yc - 10); var L = 26, Q = W - 26, X = function(z){ return L + z * (Q - L); }, hb = 24; [["à gauche", cL, st.nL, VL], ["à droite", cR, st.nR, VR]].forEach(function(q, i){ var y = yc + 32 + i * 58, xx = X(Math.min(1, q[1])); D.T(ctx, q[0] + " : " + D.nz(q[2], 1) + " mmol de sucre dans " + f0(q[3]) + " mL", L, y - 13, {s:mob ? 13 : 14, w:700, a:"left"});
        D.raw(ctx, function(){ D.rr(ctx, L, y, Q - L, hb, 8); ctx.fillStyle = dk ? "#22324d" : "#e9edf3"; ctx.fill(); ctx.save(); D.rr(ctx, L, y, Q - L, hb, 8); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + hb, [[0, "#f3a95c"], [0.5, dk ? "#d07a2b" : SU], [1, "#b65c0e"]]); ctx.fillRect(L, y, xx - L, hb); ctx.restore(); }); D.T(ctx, f2(q[1]) + " mol/L", xx + 8 + D.tw(ctx, f2(q[1]) + " mol/L", 15, 800) > Q ? xx - 8 : xx + 8, y + hb / 2 + 0.5, {s:15, w:800, c:xx + 8 + D.tw(ctx, f2(q[1]) + " mol/L", 15, 800) > Q ? "#ffffff" : D.OTX, a:xx + 8 + D.tw(ctx, f2(q[1]) + " mol/L", 15, 800) > Q ? "right" : "left"}); });
      var y2 = yc + 32 + 58 + hb; [0, 0.5, 1].forEach(function(z){ D.T(ctx, D.nz(z, 1), X(z), y2 + 18, {s:12.5, w:600, c:D.MUT, a:z === 0 ? "left" : z === 1 ? "right" : "center"}); }); D.T(ctx, mob ? "concentration (mol/L)" : "concentration en sucre (mol/L)", Q, y2 + 36, {s:13, w:700, c:D.MUT, a:"right"});
      if ((!on || t >= 13.4) && !lim && st.nL + st.nR > 0){ var xe = X(ceq), vt = dk ? "#5fe0b0" : VER; D.raw(ctx, function(){ ctx.fillStyle = vt; [yc + 32 + hb + 2, y2 + 2].forEach(function(y){ ctx.beginPath(); ctx.moveTo(xe, y); ctx.lineTo(xe - 6, y + 9); ctx.lineTo(xe + 6, y + 9); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(L + 6, y2 + 31); ctx.lineTo(L, y2 + 40); ctx.lineTo(L + 12, y2 + 40); ctx.fill(); }); D.T(ctx, "égalité : " + f2(ceq), L + 17, y2 + 36, {s:13.5, w:800, c:VER, a:"left"}); }
      V.end();
      ro.set(0, f0(VL) + " mL"); ro.set(1, f0(VR) + " mL"); ro.set(2, f2(cL) + " mol/L"); ro.set(3, f2(cR) + " mol/L");
      nt(st.nL + st.nR < 1e-9 ? "Sans sucre, l'eau traverse la membrane autant dans un sens que dans l'autre : les niveaux ne bougent pas." : su ? "Le sucre diffuse du côté le plus concentré vers le moins concentré, jusqu'à l'égalité. L'eau n'a plus de raison de se déplacer : pas d'osmose." : lim ? "Un côté n'a presque pas de sucre : l'égalité est impossible, l'eau passe jusqu'à la limite du modèle." : fin ? "Milieux isotoniques : l'eau traverse toujours, mais autant dans un sens que dans l'autre. La quantité de sucre de chaque côté n'a pas changé." : (dc > 0 ? "À gauche, le milieu est hypertonique ; à droite, hypotonique." : "À droite, le milieu est hypertonique ; à gauche, hypotonique.") + (on && t < 13.4 ? " De quel côté le niveau va-t-il monter ?" : " Niveaux prévus (tirets verts) : " + f0(eq) + " mL à gauche, " + f0(200 - eq) + " mL à droite, quand les concentrations seront égales."), fin ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = Math.min(0.1, tick()), i; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { pose.forEach(function(p){ p.t += dt * 2; if (p.t >= 1){ if (p.z === "L") st.nL = Math.min(100, st.nL + 5); else st.nR = Math.min(100, st.nR + 5); } }); pose = pose.filter(function(p){ return p.t < 1; }); if (st.w > 0) st.w -= dt; else { avance(st, dt, !!sol.value); if (!sol.value && Math.abs(st.V - prevu()) < 0.25) st.V = prevu(); } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c03-osmose> */

/* <v8 b4-c03-bain> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un globule rouge ou une cellule végétale en grand dans un bain plus ou moins salé ; l'eau traverse la membrane, le volume suit, la courbe se trace */
SFA.sim({
  id: "b4-c03-bain", ch: "c03", tag: "Osmose · bain salé",
  titre: "Une cellule dans un bain : gonfler, éclater, plasmolyser",
  resume: "L'eau traverse la membrane vers le côté le plus salé : le globule rouge se ratatine ou éclate, la cellule végétale résiste grâce à sa paroi.",
  but: "Choisis la cellule, puis glisse le point du graphe (ou le curseur) pour saler ou dessaler le bain. Compare les deux concentrations : l'eau va vers la plus forte.",
  aRetenir: "Cellule animale : milieu hypotonique → l'eau entre, elle gonfle et peut éclater (hémolyse) ; isotonique (≈ 0,9 % de NaCl, soit 9 g/L : sérum physiologique) → volume stable ; hypertonique → l'eau sort, elle se ratatine. Cellule végétale : la paroi empêche l'éclatement (turgescence) ; en milieu hypertonique, la membrane se décolle de la paroi (plasmolyse).",
  piege: "L'eau va vers le milieu le plus concentré en solutés, pas l'inverse. Éclater dans l'eau pure ne vaut que pour une cellule sans paroi : une cellule végétale devient turgescente. Modèle simplifié : cellule à 0,9 % au départ, 25 % du volume ne contient pas d'eau échangeable, éclatement à 1,6 fois le volume de départ.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.5, TAU = 6.28319, G = {}, CI = 0.9, B = 0.25, LY = 1.6, VX = 1.1;
    var st = {T: 0, ty: "a", c: CI, v: 1, f: 0, ly: 0, al: 1, touch: false, drag: false};
    var se = k.seg("Cellule", [["a", "globule rouge (animale)"], ["v", "cellule végétale"]], "a", function(v){ stop(); neuve(v); });
    var sl = k.slider("Concentration du bain (NaCl)", 0, 3, 0.05, CI, "%", function(v){ stop(); bain(v); });
    k.button("Eau pure", function(){ stop(); bain(0); }); k.button("Sérum physiologique (0,9 %)", function(){ stop(); bain(CI); }); k.button("Eau très salée (3 %)", function(){ stop(); bain(3); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Bain comparé à 0,9 %", "Sens net de l'eau", "Volume V/V₀", "État de la cellule"]), nt = D.note(k);
    function veq(cc, ty){ var v = cc <= 0 ? 99 : B + (1 - B) * CI / cc; return ty === "a" ? Math.min(v, LY) : Math.min(v, VX); }
    function stop(){ if (demo.on){ demo.stop(); st.al = 1; st.c = Math.round(st.c * 20) / 20; sl.set(st.c); if (st.ly > 0) st.ly = 1; } st.touch = true; }
    function neuve(ty){ st.ty = ty; st.v = 1; st.ly = 0; st.f = 0; st.al = 0; se.set(ty); }
    function bain(v){ st.c = v; sl.set(v); if (st.ly > 0 && veq(v, st.ty) < LY - 1e-9) neuve(st.ty); }
    /* ---- démo : tout l'état se déduit de t ---- */
    function vt(t){ return t < 8.7 ? D.lerp(1, veq(3, "a"), D.ease(D.u(t, 2.1, 5.6))) : t < 16.1 ? D.lerp(1, LY, D.u(t, 10.1, 12.8)) : t < 22 ? D.lerp(1, VX, D.ease(D.u(t, 17.7, 19.2))) : D.lerp(VX, veq(3, "v"), D.ease(D.u(t, 22.4, 25))); }
    function ct(t){ return t < 8.4 ? D.lerp(CI, 3, D.ease(D.u(t, 1.7, 2.7))) : t < 16 ? D.lerp(D.lerp(3, CI, D.u(t, 8.4, 8.8)), 0, D.ease(D.u(t, 9.4, 10.3))) : D.lerp(0, 3, D.ease(D.u(t, 21.8, 22.8))); }
    function drive(t){ st.ty = t < 16.1 ? "a" : "v"; st.c = ct(t); st.v = vt(t); st.f = t > 0.1 ? (vt(t + 0.03) - vt(t - 0.03)) / 0.06 : 0; if (Math.abs(st.f) > 2) st.f = 0; st.ly = t >= 12.8 && t < 16.1 ? D.u(t, 12.8, 14.2) : 0; st.al = Math.min(1 - Math.max(0, D.u(t, 8.35, 8.7) - D.u(t, 8.7, 9.1)), 1 - Math.max(0, D.u(t, 15.7, 16.1) - D.u(t, 16.1, 16.6))); sl.set(Math.round(st.c * 20) / 20); se.set(st.ty); }
    var QU = [[0, 2, "Trop de sel : que fait l'eau ?", ["un globule rouge, dans un bain de plus en plus salé", "un globule rouge, bain salé"]], [8.5, 10.2, "Et dans l'eau pure ?", ["un globule rouge neuf, dans un bain sans sel", "un globule neuf, sans sel"]], [16, 17.9, "Et une cellule végétale ?", ["le même bain d'eau pure, mais une paroi autour", "même bain, mais avec une paroi"]], [21.6, 22.6, "Et si on sale le bain ?", ["la même cellule végétale, à 3 % de sel"]]];
    function question(){ if (!demo.on) return null; var r = null; QU.forEach(function(q){ if (demo.t >= q[0] && demo.t < q[1]) r = q; }); return r; }
    function f2(v){ return D.nz(v + 1e-9, 2); }
    /* ---- ce que la scène montre, en mots ---- */
    function dire(){ var a = st.ty === "a", x = "× " + f2(st.v), e = veq(st.c, st.ty), mv = Math.abs(st.f) > 0.012;
      if (st.ly > 0) return {h: "À × 1,6, il éclate", c: D.RED, s: ["hémolyse : sans paroi, la membrane cède", "hémolyse : la membrane cède"], e: "éclatée (hémolyse)", w: "plus de membrane", n: "L'eau est entrée jusqu'à la limite : la membrane se déchire et l'hémoglobine rouge se répand. C'est l'hémolyse. Seuil de rupture du modèle : 1,6 fois le volume de départ, atteint pour tout bain à 0,5 % ou moins."};
      if (mv && st.f < 0) return {h: "L'eau sort de la cellule", c: D.BLUE, s: ["elle va vers le plus concentré : le bain", "vers le plus concentré : le bain"], e: a ? "elle se vide" : "elle se vide", w: "vers l'extérieur", n: "Le bain est plus concentré que la cellule. L'eau traverse la membrane, le sel non : elle va vers le côté le plus concentré, jusqu'à ce que les deux concentrations soient égales."};
      if (mv) return {h: "L'eau entre dans la cellule", c: D.BLUE, s: ["elle va vers le plus concentré : la cellule", "vers le plus concentré : la cellule"], e: "elle gonfle", w: "vers l'intérieur", n: "Le bain est moins concentré que la cellule. L'eau traverse la membrane, le sel non : elle va vers le côté le plus concentré, donc elle entre."};
      if (Math.abs(st.v - 1) < 0.005) return {h: "Équilibre : volume × 1", c: D.GREEN, s: ["0,9 % des deux côtés : autant d'eau entre que sort", "autant d'eau entre que sort"], e: a ? "normale" : "flasque", w: "nul", n: "Mêmes concentrations : l'eau continue de traverser la membrane, mais autant dans un sens que dans l'autre. À 0,9 % de NaCl (9 g/L), le bain est isotonique : c'est le sérum physiologique."};
      if (st.v < 1) return {h: (a ? st.v < 0.85 ? "Ratatiné" : "Un peu dégonflé" : "Plasmolyse") + " : volume " + x, c: D.OTX, s: a ? ["l'eau est sortie jusqu'à l'égalité des concentrations", "concentrations égales : l'eau s'arrête"] : ["la membrane se décolle, la paroi garde sa forme", "la membrane se décolle de la paroi"], e: a ? st.v < 0.85 ? "ratatinée" : "un peu dégonflée" : "plasmolysée", w: "nul", n: (a ? "Le globule a perdu de l'eau : ses solutés, eux, sont restés." : "La vacuole a perdu de l'eau et la membrane s'est décollée de la paroi. Le bain passe à travers la paroi et occupe la place libre.") + " À l'équilibre : V/V₀ = 0,25 + 0,75 × 0,9 ÷ " + f2(st.c) + (Math.abs(st.v * 100 - Math.round(st.v * 100)) < 1e-6 ? " = " : " ≈ ") + f2(st.v) + "."};
      if (a) return {h: (st.v > 1.2 ? "Gonflé" : "Un peu gonflé") + " : volume " + x, c: D.OTX, s: ["la membrane tient : l'éclatement est à × 1,6", "il éclaterait à × 1,6"], e: st.v > 1.2 ? "gonflée" : "un peu gonflée", w: "nul", n: "L'eau est entrée jusqu'à l'égalité des concentrations. V/V₀ = 0,25 + 0,75 × 0,9 ÷ " + f2(st.c) + (Math.abs(st.v * 100 - Math.round(st.v * 100)) < 1e-6 ? " = " : " ≈ ") + f2(st.v) + ". Dessale encore un peu le bain : à 0,5 %, il éclate."};
      return {h: (st.v >= VX - 0.001 ? "La paroi résiste : volume " : "Turgescente : volume ") + x, c: D.GREEN, s: ["turgescente : elle est gonflée, mais n'éclate pas", "gonflée, elle n'éclate pas"], e: "turgescente", w: "nul", n: st.v >= VX - 0.001 ? "Rigide, la paroi appuie sur le contenu : cette pression arrête l'entrée d'eau, même si la cellule reste plus concentrée que le bain. Son volume ne dépasse pas 1,1 fois celui de départ (valeur du modèle)." : "Un peu d'eau est entrée, la membrane appuie sur la paroi : la cellule est ferme."}; }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), g = G.a, on = g && p.y > g.T - 26 && p.y < g.B + 24 && p.x > g.L - 14 && p.x < g.R + 14; if (ty === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (ty === "down" && on){ stop(); st.drag = true; } if (ty === "up") st.drag = false; if (st.drag && ty !== "up"){ bain(D.clamp(Math.round(g.ix(p.x) * 20) / 20, 0, 3)); k.redraw(); } });
    /* ---- hasard reproductible ---- */
    var RN = (function(){ var s = 23, L = [], i; function r(){ s = (s * 48271) % 2147483647; return s / 2147483647; } for (i = 0; i < 520; i++) L.push([r(), r(), r()]); return L; })();
    /* contour de la membrane : rayon selon l'angle, d'aire proportionnelle au volume */
    function forme(ty, v, r0, ax, ay){ var N = 120, R = [], i, s, r, A = 0, n = D.lerp(2.6, 9, D.u(v, 0.5, 1)), am = 0.075 * D.u(v, 0.9, 0.55); if (v >= 0.9) am = 0;
      for (i = 0; i < N; i++){ s = i / N * TAU; r = ty === "a" ? 1 + am * Math.sin(12 * s) + 0.35 * am * Math.sin(5 * s + 1) : 1 / Math.pow(Math.pow(Math.abs(Math.cos(s)) / ax, n) + Math.pow(Math.abs(Math.sin(s)) / ay, n), 1 / n); R.push(r); A += r * r / 2 * TAU / N; }
      var A0 = ty === "a" ? Math.PI * r0 * r0 : G.A0 || A, z = Math.sqrt(v * A0 / A); if (ty === "v" && v >= 1) z = Math.sqrt(v); return R.map(function(q){ return q * z; }); }
    function ray(R, s){ var N = R.length, q = ((s / TAU) % 1 + 1) % 1 * N, i = Math.floor(q); return D.lerp(R[i % N], R[(i + 1) % N], q - i); }
    function trace(ctx, R, f, a0, a1){ var n = 120, i, s; ctx.beginPath(); for (i = 0; i <= n; i++){ s = D.lerp(a0 || 0, a1 == null ? TAU : a1, i / n); var r = ray(R, s) * f; if (i) ctx.lineTo(r * Math.cos(s), r * Math.sin(s)); else ctx.moveTo(r * Math.cos(s), r * Math.sin(s)); } }
    function eau(ctx, x, y, a, al, z){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(a); if (z) ctx.scale(z, z); ctx.lineWidth = 1; [-0.91, 0.91].forEach(function(s){ ctx.beginPath(); ctx.arc(4.1 * Math.cos(s), 4.1 * Math.sin(s), 2.5, 0, TAU); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#1a5fa8"; ctx.stroke(); }); D.disc(ctx, 0, 0, 4, "#1a6fd0"); D.disc(ctx, -1.2, -1.3, 1.4, "rgba(255,255,255,.55)"); ctx.restore(); }
    function sel(ctx, x, y){ D.disc(ctx, x, y, 3.3, "#a8660c"); D.disc(ctx, x, y, 2.6, "#f2ac32"); D.disc(ctx, x - 0.8, y - 0.9, 0.9, "#fff1cf"); }
    function chloro(ctx, x, y, a, L){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); ctx.ellipse(0, 0, L / 2, L * 0.29, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, -L * 0.14, -L * 0.12, 1, L * 0.56, [[0, "#b9e8a4"], [0.55, "#5fb356"], [1, "#2c7d3a"]]); ctx.fill(); ctx.strokeStyle = "#1d5a2b"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = "#1f6b30"; for (var i = -1; i <= 1; i++) ctx.fillRect(i * L * 0.24 - L * 0.07, -L * 0.08, L * 0.14, L * 0.16); ctx.restore(); }
    function globule(ctx, R, r0, dk){ var v = st.v, rm = r0 * Math.sqrt(v), pal = D.clamp(1 - Math.abs(v - 1) * 2.2, 0, 1), q = st.ly;
      if (q > 0){ var ga = -0.75, op = 0.5 * D.ease(D.u(q, 0, 0.35)); ctx.fillStyle = D.rad(ctx, rm * 0.5 * q, -rm * 0.4 * q, rm * 0.2, rm * (1 + 0.55 * D.ease(q)), [[0, "rgba(205,60,48," + 0.62 * (1 - 0.45 * q) + ")"], [0.6, "rgba(205,60,48," + 0.4 * (1 - 0.35 * q) + ")"], [1, "rgba(205,60,48,0)"]]); ctx.beginPath(); ctx.arc(rm * 0.5 * q, -rm * 0.4 * q, rm * 1.6, 0, TAU); ctx.fill();
        for (var i = 0; i < 46; i++){ var z = RN[i], s = ga + (z[0] - 0.5) * 1.7, d = rm * (0.55 + D.ease(q) * (0.3 + 0.75 * z[1])); ctx.globalAlpha = 0.75 * (1 - 0.35 * q); D.disc(ctx, d * Math.cos(s) + 3 * Math.sin(st.T + i), d * Math.sin(s) + 3 * Math.cos(st.T * 0.8 + i), 2 + 2.6 * z[2], "#c9382c"); } ctx.globalAlpha = 1;
        trace(ctx, R, 1 - 0.05 * q, ga + op, ga + TAU - op); ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.strokeStyle = "#8f1f18"; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = "#f3a79d"; ctx.stroke(); return; }
      ctx.save(); if (!dk){ ctx.shadowColor = "rgba(90,20,15,.35)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; } trace(ctx, R, 1); ctx.closePath(); ctx.fillStyle = D.rad(ctx, -rm * 0.32, -rm * 0.38, rm * 0.08, rm * 1.15, [[0, "#f59a8c"], [0.5, "#e0594b"], [1, "#b4332a"]]); ctx.fill(); ctx.restore();
      if (pal > 0){ ctx.save(); ctx.globalAlpha *= pal; D.disc(ctx, 0, 0, rm * 0.62, D.rad(ctx, rm * 0.06, rm * 0.08, rm * 0.05, rm * 0.62, [[0, "rgba(255,214,204,.95)"], [0.55, "rgba(246,160,146,.7)"], [0.85, "rgba(190,56,44,.35)"], [1, "rgba(190,56,44,0)"]])); ctx.restore(); }
      trace(ctx, R, 1); ctx.closePath(); ctx.lineJoin = "round"; ctx.lineWidth = 5.5; ctx.strokeStyle = "#8f1f18"; ctx.stroke(); ctx.lineWidth = 1.7; ctx.strokeStyle = "#f3a79d"; ctx.stroke(); }
    function vegetale(ctx, R, ax, ay, dk){ var v = st.v, w = 11, z = v >= 1 ? Math.sqrt(v) : 1, X = ax * z + w, Y = ay * z + w, i, vac = Math.sqrt(Math.max(0.05, (v - 0.33) / v)), dd = D.u(v, 1, 0.5);
      ctx.save(); if (!dk){ ctx.shadowColor = "rgba(40,70,30,.32)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6; } D.rr(ctx, -X, -Y, 2 * X, 2 * Y, 20); ctx.fillStyle = D.mix(dk ? "#22405f" : "#e3f1fb", "#c6e09f", D.u(v, 0.965, 0.995)); ctx.fill(); ctx.restore();
      D.rr(ctx, -X + w / 2, -Y + w / 2, 2 * X - w, 2 * Y - w, 16); ctx.lineWidth = w; ctx.strokeStyle = "#7f8f3a"; ctx.stroke(); ctx.lineWidth = w * 0.62; ctx.strokeStyle = "#a9b861"; ctx.stroke(); ctx.lineWidth = w * 0.2; ctx.strokeStyle = "#dde5ae"; ctx.stroke();
      if (dd > 0.06){ ctx.lineWidth = 1.2; ctx.strokeStyle = D.rgba("#b8336a", 0.45); ctx.beginPath(); for (i = 0; i < 14; i++){ var s = i / 14 * TAU + 0.2, r = ray(R, s), n = 9, rw = 1 / Math.pow(Math.pow(Math.abs(Math.cos(s)) / ax, n) + Math.pow(Math.abs(Math.sin(s)) / ay, n), 1 / n); ctx.moveTo(r * Math.cos(s), r * Math.sin(s)); ctx.lineTo(rw * Math.cos(s), rw * Math.sin(s)); } ctx.stroke(); }
      trace(ctx, R, 0.985); ctx.closePath(); ctx.fillStyle = D.rad(ctx, -ax * 0.3, -ay * 0.35, 4, ax * 1.25, [[0, "#f3fae3"], [0.6, "#d9eebb"], [1, "#b5d68c"]]); ctx.fill(); ctx.lineWidth = 3.4; ctx.strokeStyle = "#b8336a"; ctx.stroke();
      trace(ctx, R, 0.985 * vac * 0.94); ctx.closePath(); ctx.fillStyle = D.lin(ctx, -ax * vac, -ay * vac, ax * vac, ay * vac, [[0, D.mix("#e2f5fc", "#a9d3e6", dd)], [1, D.mix("#97cfe6", "#4f9dbd", dd)]]); ctx.fill(); ctx.lineWidth = 1.8; ctx.strokeStyle = "#3d9cbb"; ctx.stroke();
      [0.02, 0.62, 1.2, 1.95, 2.55, 3.75, 4.3, 5.0, 5.65].forEach(function(s, j){ var a = s + 0.03 * Math.sin(st.T * 0.7 + j), r = ray(R, a) * (1 + vac * 0.94) / 2 * 0.985; chloro(ctx, r * Math.cos(a), r * Math.sin(a), Math.abs(Math.cos(a)) * ay > Math.abs(Math.sin(a)) * ax ? 1.57 + 0.1 * Math.sin(j) : 0.1 * Math.sin(j * 2), ax * 0.21); });
      var an = 3.2, rn = ray(R, an) * (1 + vac) / 2 * 0.95, q = ax * 0.12; D.disc(ctx, rn * Math.cos(an), rn * Math.sin(an), q, D.rad(ctx, rn * Math.cos(an) - q * 0.3, rn * Math.sin(an) - q * 0.3, 1, q, [[0, "#f3f7ff"], [0.6, "#c0d3f2"], [1, "#86a8dc"]])); ctx.beginPath(); ctx.arc(rn * Math.cos(an), rn * Math.sin(an), q, 0, TAU); ctx.lineWidth = 1.6; ctx.strokeStyle = "#1a5fa8"; ctx.stroke(); }
    /* flèche pleine cerclée de blanc */
    function fleche(ctx, p, q, col){ var L = Math.hypot(q[0] - p[0], q[1] - p[1]); ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(Math.atan2(q[1] - p[1], q[0] - p[0])); ctx.beginPath(); [[0, -3], [L - 19, -3], [L - 21, -10], [L, 0], [L - 21, 10], [L - 19, 3], [0, 3]].forEach(function(z, i){ if (i) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.closePath(); ctx.lineJoin = "round"; ctx.lineWidth = 4; ctx.strokeStyle = "#ffffff"; ctx.stroke(); ctx.fillStyle = col; ctx.fill(); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, Q = question(), M = dire(), i, a = st.ty === "a", x0 = 22, x1 = W - 22, y0 = 132, y1 = 432, cx = W / 2, cy = (y0 + y1) / 2 + 6, r0 = Math.min(97, (x1 - x0) * 0.285), ax = r0 * 1.28, ay = r0 * 1.02, moc = Math.abs(st.f) > 0.012 ? st.f : 0;
      if (Q) D.head(ctx, W, Q[2], Q[3]); else D.head(ctx, W, [[M.h, M.c]], M.s); D.card(ctx, 10, 90, W - 20, 356);
      /* les deux concentrations, comparées */
      var ci = CI * (1 - B) / (st.v - B), eg = Math.abs(ci - st.c) < 0.02, cs = W < 420 ? 15.5 : 17, sg = eg ? "=" : st.c > ci ? ">" : "<"; if (st.ly > 0) D.seg(ctx, [["bain " + f2(st.c) + " %", D.OTX], ["   cellule éclatée", D.RED]], cx, 112, cs, "center"); else D.seg(ctx, [["bain " + (on ? D.nz(st.c, 1) : f2(st.c)) + " %", D.OTX], ["  " + sg + "  ", D.INK], ["cellule " + (moc ? D.fx(ci, 1) : eg ? (on ? D.nz(st.c, 1) : f2(st.c)) : D.nz(ci, 2)) + " %", D.RED]], cx, 112, cs, "center");
      /* bac */
      G.A0 = null; G.A0 = (function(){ var N = 120, A = 0, j; for (j = 0; j < N; j++){ var s = j / N * TAU, r = 1 / Math.pow(Math.pow(Math.abs(Math.cos(s)) / ax, 9) + Math.pow(Math.abs(Math.sin(s)) / ay, 9), 1 / 9); A += r * r / 2 * TAU / N; } return A; })(); var R = forme(st.ty, st.v, r0, ax, ay);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 16); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, dk ? [[0, "#1d3c5c"], [1, "#152b45"]] : [[0, "#eff8fe"], [1, "#cfe6f6"]]); ctx.fill(); ctx.clip();
        /* solutés du bain : leur nombre suit la concentration */
        var n = Math.round(st.c / 3 * (x1 - x0) * (y1 - y0) / 330), r, s, x, y, rw; for (i = 0; i < 64; i++){ x = x0 + (RN[i + 400][0] * (x1 - x0) + st.T * 6 * (RN[i][1] - 0.5)); y = y0 + RN[i + 400][1] * (y1 - y0) + 5 * Math.sin(st.T * 0.7 + i); if (Math.hypot(x - cx, y - cy) > (a ? r0 * 1.35 : ax * 1.3)) eau(ctx, x, y, i + st.T * 0.5, 0.6, 0.85); }
        for (i = 0; i < Math.min(n, 400); i++){ x = x0 + 8 + RN[i][0] * (x1 - x0 - 16) + 3 * Math.sin(st.T * 0.9 + i); y = y0 + 8 + RN[i][1] * (y1 - y0 - 16) + 3 * Math.cos(st.T * 0.8 + i * 1.7); s = Math.atan2(y - cy, x - cx); r = Math.hypot(x - cx, y - cy); if (st.al > 0.5 && r < ray(R, s) + 9 && !(st.ly > 0.4)) continue; if (!a && Math.abs(Math.max(Math.abs(x - cx) - ax, Math.abs(y - cy) - ay)) < 14 && st.al > 0.5) continue; sel(ctx, x, y); }
        ctx.save(); ctx.globalAlpha *= st.al; ctx.translate(cx, cy); if (a) globule(ctx, R, r0, dk); else { vegetale(ctx, R, ax, ay, dk); for (i = 0; i < Math.min(n, 400); i++){ x = x0 + 8 + RN[i][0] * (x1 - x0 - 16) + 3 * Math.sin(st.T * 0.9 + i) - cx; y = y0 + 8 + RN[i][1] * (y1 - y0 - 16) + 3 * Math.cos(st.T * 0.8 + i * 1.7) - cy; if (Math.abs(x) < ax - 5 && Math.abs(y) < ay - 5 && Math.hypot(x, y) > ray(R, Math.atan2(y, x)) + 7) sel(ctx, x, y); } }
        /* solutés dedans : toujours le même nombre */
        for (i = 0; i < 24; i++){ s = RN[i + 300][0] * TAU + 0.12 * Math.sin(st.T * 0.5 + i); r = Math.sqrt(0.04 + 0.96 * RN[i + 300][1]) * 0.84 * ray(R, s); if (st.ly > 0) r *= 1 + 0.75 * D.ease(st.ly) * RN[i + 300][2]; sel(ctx, r * Math.cos(s), r * Math.sin(s)); } ctx.restore();
        /* molécules d'eau qui traversent la membrane */
        if (!(st.ly > 0)){ var N = 20, po = moc < 0 ? 0.95 : moc > 0 ? 0.05 : 0.5; for (i = 0; i < N; i++){ s = i / N * TAU + 0.1; var o = ((i * 7) % N + 0.5) / N < po ? 1 : -1, ph = (st.T * (moc ? 0.62 : 0.34) + i * 0.618) % 1; r = ray(R, s) + (ph - 0.5) * 78 * o; eau(ctx, cx + r * Math.cos(s), cy + r * Math.sin(s), s + st.T * 0.8 + i, st.al * Math.min(1, 5 * ph, 5 * (1 - ph)), 1.12); } }
        ctx.restore(); ctx.strokeStyle = dk ? "#7fa3cc" : "#8fb2d0"; ctx.lineWidth = 2.4; D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 16); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.12 : 0.6) + ")"; D.rr(ctx, x0 + 8, y0 + 18, 5, 90, 2.5); ctx.fill(); });
      /* sens net de l'eau */
      if (moc){ var fo = D.u(Math.abs(moc), 0.012, 0.08); ctx.save(); ctx.globalAlpha = fo; [-0.62, 0.62, 2.52, 3.76].forEach(function(s){ var r = ray(R, s), a0 = r - 34, a1 = r + 40; if (moc > 0){ r = a0; a0 = a1; a1 = r; } var p0 = [cx + a0 * Math.cos(s), cy + a0 * Math.sin(s)], p1 = [cx + a1 * Math.cos(s), cy + a1 * Math.sin(s)]; D.raw(ctx, function(){ fleche(ctx, p0, p1, dk ? "#6aa8ff" : "#1a5fa8"); }); }); ctx.restore(); }
      /* légende */
      D.raw(ctx, function(){ D.rr(ctx, x0 + 8, y1 - 30, 140, 22, 11); ctx.fillStyle = dk ? "rgba(13,20,33,.78)" : "rgba(255,255,255,.88)"; ctx.fill(); eau(ctx, x0 + 22, y1 - 19, -1.57, 1, 0.95); sel(ctx, x0 + 72, y1 - 19); }); D.T(ctx, "eau", x0 + 31, y1 - 18.5, {s: 13, w: 700, a: "left"}); D.T(ctx, "sel, solutés", x0 + 79, y1 - 18.5, {s: 12.4, w: 700, a: "left"});
      if (!a && st.al > 0.9 && st.v < 0.7 && !moc){ D.tag(ctx, "paroi", x1 - 40, y0 + 22, {s: 13, c: "#6d7a2c"}); D.line(ctx, [[x1 - 44, y0 + 34], [cx + ax * 0.93, cy - ay - 4]], "#6d7a2c", 1.6); D.tag(ctx, "membrane", x1 - 56, y1 - 19, {s: 13, c: "#b8336a"}); D.line(ctx, [[x1 - 66, y1 - 31], [cx + ray(R, 0.6) * Math.cos(0.6), cy + ray(R, 0.6) * Math.sin(0.6)]], "#b8336a", 1.6); }
      /* ---- courbe ---- */
      D.card(ctx, 10, 454, W - 20, 156); D.fit(ctx, ["volume V/V₀ à l'équilibre, selon le sel du bain (NaCl)", "volume V/V₀ selon le sel du bain"], 22, 471, W - 44, {s: 13.5, w: 800, a: "left"});
      var g = D.plot(ctx, {L: 50, R: W - 32, T: 492, B: 584, x0: -0.09, x1: 3, y0: 0.2, y1: 1.8, xt: [[0, "0"], [0.9, "0,9"], [1.5, "1,5"], [2, "2"], [2.5, "2,5"], [3, "3 %"]], yt: [[0.5, "0,5"], [1, "1"], [1.6, "1,6"]]}); G.a = g;
      function courbe(ty, u0, u1, col, al, dash){ var P = [], j, u; for (j = 0; j <= 60; j++){ u = D.lerp(u0, u1, j / 60); P.push([g.X(u), g.Y(veq(u, ty))]); } ctx.save(); ctx.globalAlpha *= al; D.line(ctx, P, col, 3, dash); ctx.restore(); }
      function vu(t0){ return !on ? 1 : D.u(t, t0, t0 + 0.5); }
      if (a || on){ var af = a ? 1 : 0.3; if (vu(5.6) > 0) courbe("a", CI, 3, D.RED, af * vu(5.6)); if (vu(12.8) > 0){ courbe("a", 0.5, CI, D.RED, af * vu(12.8)); ctx.save(); ctx.globalAlpha = af * vu(12.8); D.line(ctx, [[g.L, g.Y(LY)], [g.R, g.Y(LY)]], D.RED, 1.4, [5, 4]); if (a) D.T(ctx, "au-delà de 1,6 : il éclate", g.R - 2, g.Y(LY) + 12, {s: 12.8, w: 800, c: D.RED, a: "right"}); ctx.restore(); } }
      if (!a){ if (vu(19.2) > 0) courbe("v", 0, CI, D.GREEN, vu(19.2)); if (vu(25) > 0) courbe("v", CI, 3, D.GREEN, vu(25)); }
      var px = g.X(st.c), py = g.Y(st.v), pc = a ? D.RED : D.GREEN; D.line(ctx, [[px, py], [px, g.B]], D.rgba(pc, 0.4), 1.6, [3, 3]); if (!on && !st.touch || !on && !st.drag && !moc) D.appel(ctx, px, py, 8, pc, st.T); if (st.ly > 0){ D.line(ctx, [[px - 6, py - 6], [px + 6, py + 6]], pc, 3.4); D.line(ctx, [[px - 6, py + 6], [px + 6, py - 6]], pc, 3.4); } else D.dot(ctx, px, py, pc, 7);
      V.end();
      /* ---- cases et note ---- */
      ro.set(0, Q ? "?" : st.c < CI - 0.01 ? "hypotonique" : st.c > CI + 0.01 ? "hypertonique" : "isotonique"); ro.set(1, Q ? "?" : M.w); ro.set(2, Q && !(t < 1.6) ? "?" : st.ly > 0 ? "rupture à 1,6" : (Math.abs(st.v * 100 - Math.round(st.v * 100)) < 1e-6 ? "" : "≈ ") + f2(st.v)); ro.set(3, Q ? "?" : M.e);
      nt(Q ? "Compare les deux concentrations au-dessus du bac. L'eau traverse la membrane, le sel non : dans quel sens va-t-elle aller ?" : M.n);
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { st.al = Math.min(1, st.al + dt * 3); if (st.ly > 0) st.ly = Math.min(1, st.ly + dt / 1.4); else { var e = veq(st.c, st.ty), d = e - st.v, q = D.clamp(d * 1.6, -0.3, 0.3); if (Math.abs(d) < 0.004){ st.v = e; st.f = 0; } else if (st.al > 0.9){ st.v += q * dt; st.f = q || 0; if (Math.abs(st.f) < 0.013) st.f = 0.013 * (d > 0 ? 1 : -1); } if (st.ty === "a" && st.v >= LY - 0.004){ st.v = LY; st.f = 0; st.ly = 0.01; } } }
      render(); }).play();
  }
});
})();
/* </v8 b4-c03-bain> */

/* <v8 b4-c03-pompe> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un morceau de membrane posé au-dessus du cytoplasme ; deux canaux laissent fuir les ions, la pompe les remet à leur place tant qu'elle a de l'ATP */
var Q = D.Q, H = 620;
SFA.sim({
  id:"b4-c03-pompe", ch:"c03", tag:"Transport actif · maquette",
  titre:"Pompe Na⁺/K⁺ : l'ATP maintient le gradient",
  resume:"Coupe l'ATP d'une cellule et regarde le sodium envahir l'intérieur par les canaux, puis rends-lui l'énergie.",
  but:"Glisse la réglette d'ATP sous la maquette (ou touche la pompe) : sans énergie, la pompe s'arrête et le sodium entre par son canal. Rends l'ATP et regarde la cellule se rétablir. Glisse la maquette pour la tourner.",
  aRetenir:"Les ions fuient en permanence par diffusion à travers les canaux, chacun selon son gradient : Na⁺ entre, K⁺ sort. La pompe Na⁺/K⁺ utilise l'ATP pour rejeter 3 Na⁺ et faire rentrer 2 K⁺ : c'est un transport actif, contre le gradient. Sans ATP (cyanure, manque d'oxygène), la pompe s'arrête et le gradient s'effondre.",
  piege:"Une concentration qui ne change pas ne veut pas dire que rien ne passe : au repos, autant de Na⁺ entre par les canaux qu'il en est rejeté par la pompe. Modèle simplifié, valeurs d'exemple : retiens le principe, pas les durées.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, mem = {}, mem2 = {}, drag = false, orb = Q.orbite(c);
    var NA = "#e0701a", KA = "#159a68", VI = "#6f4fd0", JA = "#ffcf33", NT = "#a84a06", KT = "#0f7a5c";
    var atp = k.slider("ATP disponible", 0, 100, 5, 100, "%", stop), leak = k.slider("Fuite par les canaux", 0.5, 3, 0.1, 1, "×", stop);
    var demo = D.demo(k, function(){ leak.set(1); orb.remet(); evN = []; evK = []; drive(0); });
    k.button("Couper ou rendre l'ATP", bascule); k.button("↺ Cellule saine", function(){ stop(); atp.set(100); leak.set(1); st = {na:12, k:140, t:0, h:[[0, 12, 140]]}; });
    var ro = k.readouts(["[Na⁺] dans la cellule", "[K⁺] dans la cellule", "Na⁺ qui entre", "Na⁺ rejeté par la pompe"]), nt = D.note(k);
    /* modèle : fuite proportionnelle à l'écart de concentration, pompe qui sature, dehors constant */
    var NAO = 145, KO = 5, LK = 0.1, LKK = 0.0659, KM = 15, PM = 30, UN = 6;
    function pr(na, a){ return PM * a / 100 * na / (na + KM); }
    function pas(s, a, l, dt){ var n = Math.max(1, Math.ceil(dt / 0.02)), h = dt / n, i, p; for (i = 0; i < n; i++){ p = pr(s.na, a); s.na = D.clamp(s.na + (LK * l * (NAO - s.na) - p) * h, 0, NAO); s.k = D.clamp(s.k + (p * 2 / 3 - LKK * l * (s.k - KO)) * h, KO, 160); } s.t += dt; }
    /* trajet de la démo, calculé une fois : 5 min de repos, 20 min sans ATP, puis l'ATP revient */
    var TR = [], s0 = {na:12, k:140, t:0}, DT = 0.1, i; for (i = 0; i <= 600; i++){ TR.push([s0.t, s0.na, s0.k]); pas(s0, i * DT >= 5 - 1e-9 && i * DT < 25 - 1e-9 ? 0 : 100, 1, DT); }
    var st = {na:12, k:140, t:0, h:[[0, 12, 140]]}, A = 100, vit = 0;
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    var TAU = [[0, 0], [7.6, 5], [9.4, 5], [14, 25], [18.6, 25], [22.6, 45], [28, 52]];
    function drive(t){ var m = va(t, TAU), q = Math.floor(m / DT), u = m / DT - q, a = TR[q], b = TR[Math.min(TR.length - 1, q + 1)]; A = va(t, [[7.7, 100], [8.7, 0], [17.2, 0], [18.2, 100]]); atp.set(Math.round(A / 5) * 5);
      vit = (va(t + 0.05, TAU) - m) / 0.05; st = {na:D.lerp(a[1], b[1], u), k:D.lerp(a[2], b[2], u), t:m, h:TR.slice(0, q + 1)}; }
    function stop(){ if (demo.on){ demo.stop(); st.h = st.h.slice(); } A = +atp.value; }
    function bascule(){ stop(); atp.set(atp.value > 0 ? 0 : 100); A = +atp.value; }
    var TI = [[0, null], [3.4, [["La pompe ", 0], ["rejette le sodium", NT]], ["à chaque tour : 3 Na⁺ sortent, 2 K⁺ entrent", "3 Na⁺ sortent, 2 K⁺ entrent"]], [7.6, "On coupe son énergie, l'ATP"],
      [14, [["Le sodium ", NT], ["envahit la cellule", 0]], ["de 12 à 127 mmol/L en 20 minutes"]], [17.1, "On lui rend l'ATP"], [22.6, [["La pompe ", 0], ["garde le sodium dehors", NT]], ["sans énergie, il envahirait la cellule"]]];
    function titre2(ctx, W, L, al){ var n = D.dk(ctx), s = W < 420 ? 25 : 29; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = n ? "#ffffff" : "#10305c"; ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; L.forEach(function(z, i){ ctx.fillText(z, W / 2, 29 + i * 33); }); ctx.restore(); }); }
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, h = g && p.x > g[0] - 18 && p.x < g[1] + 18 && Math.abs(p.y - g[2]) < 20, m = G.p && Math.hypot(p.x - G.p[0], p.y - G.p[1]) < 46;
      if (type === "down") G.d = {x:p.x, y:p.y, m:m}; if (type === "up" && G.d && G.d.m && Math.hypot(p.x - G.d.x, p.y - G.d.y) < 6) bascule(); if (type === "up") G.d = null;
      if (orb.geste(type, p, h || p.y > Y0)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : m ? "pointer" : p.y < Y0 ? "grab" : "default"; return; }
      if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ stop(); atp.set(D.clamp(Math.round((p.x - g[0]) / (g[1] - g[0]) * 20) * 5, 0, 100)); A = +atp.value; } if (type === "up") drag = false; });
    /* géométrie (a, b, c) : plancher = cytoplasme ; membrane coupée à b = B1 ; dehors au-dessus */
    var A0 = -1.5, A1 = 1.5, B0 = -0.5, B1 = 0.28, BS = 0.76, Z0 = 0.60, Z1 = 0.88, ZM = 0.74, ZH = 1.27, XP = 0.72, XN = -1.08, XK = -0.5, R = 0.058, BF = B1 + 0.13, Y0 = 450, rnd = B4.rng(9);
    var EX = [], IN = [], IK = [], evN = [], evK = [], aN = 0, aK = 0.5, ph = 0.05, al = {}, AT = [[0.34, 0.64, 0.14], [-0.22, 0.66, 0.30], [-0.80, 0.62, 0.14], [-1.22, 0.50, 0.30]];
    (function(){ function loin(L, p, d){ return L.every(function(q){ var x = (p[0] - q[0] - p[1] + q[1]) * 0.866, y = (p[0] - q[0] + p[1] - q[1]) * 0.5 - p[2] + q[2]; return Math.hypot(x, y) > d; }); }
      var g = 0, T = []; while (EX.length < 25 && g++ < 9000){ var p = [A0 + 0.12 + rnd() * (A1 - A0 - 0.24), B0 + 0.08 + rnd() * (B1 - B0 - 0.14), Z1 + 0.13 + rnd() * 0.23, rnd() * 6.28]; if (loin(EX, p, g < 6000 ? 0.19 : 0.13)) EX.push(p); }
      g = 0; while (T.length < 49 && g++ < 30000){ p = [A0 + 0.1 + rnd() * (A1 - A0 - 0.2), B0 + 0.1 + rnd() * (BS - B0 - 0.18), 0.08 + rnd() * 0.42, rnd() * 6.28]; if (0.5 * p[1] - p[2] < 0.5 * B1 - Z0 + 0.13) continue; if (Math.abs(p[0] - XP) < 0.42 && p[2] > 0.2 && p[1] < B1 + 0.2) continue; if (loin(T, p, g < 15000 ? 0.155 : 0.12)) T.push(p); }
      T.forEach(function(p, i){ (i % 2 ? IN : IK).push(p); }); })();
    function prisme(x, Y, L, b0, b1, col){ var a = Math.PI / 4 + orb.a, ep = 0.6154797 + orb.e, n = L.length, i, s = 0, p, q; for (i = 0; i < n; i++){ p = L[i]; q = L[(i + 1) % n]; s += p[0] * q[1] - q[0] * p[1]; }
      for (i = 0; i < n; i++){ p = L[i]; q = L[(i + 1) % n]; var g = s > 0 ? 1 : -1, na = (q[1] - p[1]) * g, nc = -(q[0] - p[0]) * g, f = Math.hypot(na, nc) || 1; if (na * Math.sin(a) * Math.cos(ep) + nc * Math.sin(ep) > 0) Y.poly(x, [[p[0], b0, p[1]], [q[0], b0, q[1]], [q[0], b1, q[1]], [p[0], b1, p[1]]], D.shade(col, nc / f > 0 ? 0.10 + 0.22 * nc / f : -0.30)); }
      Y.poly(x, L.map(function(p){ return [p[0], b1, p[1]]; }), col); }
    function tete(x, Y, a, b, z, r, n){ var p = Y.I(a, b, z), q = r * Y.S; D.disc(x, p[0], p[1], q, n ? "#5d7596" : "#9fb4cf"); D.disc(x, p[0] - q * 0.2, p[1] - q * 0.24, q * 0.72, n ? "#7f98bb" : "#c6d5e7"); }
    function fond(x, Y, n){ Y.socle(x, A0, A1, B0, BS, {sol:n ? "#2b3c33" : "#dff0e4", ep:0.14}); x.save(); x.filter = "blur(5px)"; Y.poly(x, [[A0 + 0.04, B0, 0.005], [A1, B0, 0.005], [A1, B1 + 0.1, 0.005], [A0 + 0.04, B1 + 0.1, 0.005]], "#0b3a2c", n ? 0.5 : 0.20); x.restore(); }
    function membrane(x, Y, n){ var i, j, na = 26, nb = 7, da = (A1 - A0) / na, db = (B1 - B0) / nb, L = [];
      Y.poly(x, [[A0, B0, Z1], [A1, B0, Z1], [A1, B0, ZH], [A0, B0, ZH]], n ? "#2f5f9a" : "#ffffff", n ? 0.28 : 0.36); Y.poly(x, [[A0, B0, Z1], [A0, B1, Z1], [A0, B1, ZH], [A0, B0, ZH]], n ? "#2f5f9a" : "#ffffff", n ? 0.20 : 0.26);
      Y.poly(x, [[A0, B1, Z0], [A1, B1, Z0], [A1, B1, Z1], [A0, B1, Z1]], n ? "#33475f" : "#eef3f9"); Y.poly(x, [[A1, B0, Z0], [A1, B1, Z0], [A1, B1, Z1], [A1, B0, Z1]], n ? "#2a3c52" : "#dbe5f0"); x.strokeStyle = n ? "#6f88a8" : "#aebfd4"; x.lineWidth = Math.max(1, Y.S * 0.013);
      function queue(a, b, ua, ub){ [-1, 1].forEach(function(g){ [[Z1 - 0.05, ZM + 0.014], [Z0 + 0.05, ZM - 0.014]].forEach(function(z){ var p = Y.I(a + ua * g * 0.019, b + ub * g * 0.019, z[0]), q = Y.I(a + ua * g * 0.03, b + ub * g * 0.03, z[1]); x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(q[0], q[1]); x.stroke(); }); }); }
      for (i = 0; i < na; i++) queue(A0 + da * (i + 0.5), B1, 1, 0); for (j = 0; j < nb; j++) queue(A1, B0 + db * (j + 0.5), 0, 1);
      Y.poly(x, [[A0, B0, Z1], [A1, B0, Z1], [A1, B1, Z1], [A0, B1, Z1]], n ? "#5d7596" : "#a9bcd5"); for (i = 0; i < na; i++){ tete(x, Y, A0 + da * (i + 0.5), B1, Z0 + 0.03, 0.063, n); for (j = 0; j < nb; j++) L.push([A0 + da * (i + 0.5), B0 + db * (j + 0.5)]); } for (j = 0; j < nb; j++) tete(x, Y, A1, B0 + db * (j + 0.5), Z0 + 0.03, 0.063, n);
      L.sort(function(p, q){ return Y.prof(p[0], p[1]) - Y.prof(q[0], q[1]); }).forEach(function(p){ tete(x, Y, p[0], p[1], Z1, 0.066, n); }); }
    function canal(x, Y, a, col){ [-1, 1].forEach(function(g){ prisme(x, Y, [[a + g * 0.078, Z1 + 0.09], [a + g * 0.16, Z1 + 0.10], [a + g * 0.19, Z1 + 0.03], [a + g * 0.17, ZM], [a + g * 0.19, Z0 - 0.03], [a + g * 0.16, Z0 - 0.10], [a + g * 0.078, Z0 - 0.09], [a + g * 0.066, ZM]], B1 - 0.03, BF, col); }); }
    /* pompe : deux lobes autour d'une poche ; s = 0 ouverte vers le cytoplasme, 1 vers le dehors */
    function pompe(x, Y, s, col){ var gt = 0.018 + 0.135 * s, gb = 0.018 + 0.135 * (1 - s), t = Z1 + 0.15, b = Z0 - 0.21; [-1, 1].forEach(function(g){ var tl = g * 0.03 * (s - 0.5); prisme(x, Y, [[XP + g * gt, t], [XP + g * 0.27 + tl, t + 0.01], [XP + g * 0.34 + tl, t - 0.08], [XP + g * 0.31, ZM + 0.06], [XP + g * 0.34, Z0 - 0.02], [XP + g * 0.38 - tl, b + 0.09], [XP + g * 0.30 - tl, b - 0.01], [XP + g * gb, b]], B1 - 0.03, BF, col); }); }
    function molATP(x, Y, a, b, z, nP, al2, lab){ x.save(); x.globalAlpha *= al2; var i; for (i = 2; i >= 0; i--) if (i < nP) Y.bille(x, a - 0.10 + i * 0.078, b, z, 0.043, JA); Y.boite(x, a - 0.26, b - 0.03, z - 0.045, 0.11, 0.06, 0.09, Y.n ? "#7d8fb0" : "#50658a"); if (lab){ var p = Y.I(a - 0.05, b, z); D.T(x, lab, p[0] - 15, p[1] + 17, {s:13.5, w:900, c:Y.n ? "#ffe08a" : "#6b4c00", halo:Y.n ? "#16243a" : "rgba(255,255,255,.95)", hw:4}); } x.restore(); }
    /* un tour de pompe : 3 Na⁺ entrent dans la poche, l'ATP se fixe, la poche se retourne, Na⁺ dehors, 2 K⁺ dedans, retour */
    function tour(x, Y, u, actif){ var s = D.ease(D.u(u, 0.34, 0.46)) * (1 - D.ease(D.u(u, 0.78, 0.88))), n = Y.n, col = actif > 0.02 ? D.mix(n ? "#6b7690" : "#9aa5b8", n ? "#8468e0" : VI, D.clamp(actif * 3, 0, 1)) : (n ? "#6b7690" : "#9aa5b8");
      var SN = [[0, -0.01], [-0.068, -0.13], [0.068, -0.13]], SK = [[0, -0.02], [0, 0.115]];
      pompe(x, Y, s, col);
      SN.forEach(function(q, j){ var e = D.ease(D.u(u, 0.02 + j * 0.05, 0.12 + j * 0.05)), o = D.ease(D.u(u, 0.47 + j * 0.035, 0.60 + j * 0.035)), zi = ZM + q[1], zo = ZM - q[1], z = D.lerp(zi, zo, D.ease(D.u(u, 0.34, 0.46))) - (1 - e) * 0.42 + o * 0.55, a = XP + q[0] + (1 - e) * (j - 1) * 0.10 + o * (j - 1) * 0.14; if (u > 0.68) return; x.save(); x.globalAlpha *= D.u(e, 0, 0.25) * (1 - D.u(o, 0.75, 1)); Y.bille(x, a, BF - 0.01, z, R, NA); x.restore(); });
      SK.forEach(function(q, j){ var e = D.ease(D.u(u, 0.62 + j * 0.04, 0.73 + j * 0.04)), o = D.ease(D.u(u, 0.88 + (1 - j) * 0.03, 0.97)), z = D.lerp(ZM + 0.02 + q[1], ZM + 0.02 - 0.115 + q[1], D.ease(D.u(u, 0.78, 0.88))) + (1 - e) * 0.5 - o * 0.42, a = XP + (1 - e) * (j ? 0.1 : -0.1) + o * (j ? 0.1 : -0.1); if (u < 0.6) return; x.save(); x.globalAlpha *= D.u(e, 0, 0.25) * (1 - D.u(o, 0.75, 1)); Y.bille(x, a, BF - 0.01, z, R, KA); x.restore(); });
      /* ATP : arrive par la droite, laisse son 3e phosphate sur la pompe, repart en ADP */
      if (actif > 0.02){ var d = D.ease(D.u(u, 0.10, 0.27)), pt = D.ease(D.u(u, 0.36, 0.60)), zA = Z0 - 0.30, aA = XP + 0.40; if (u > 0.08 && u < 0.6) molATP(x, Y, aA + (1 - d) * 0.42 + pt * 0.42, BF + 0.05, zA - 0.05 * (1 - d) - 0.1 * pt, u < 0.31 ? 3 : 2, D.u(u, 0.08, 0.14) * (1 - D.u(u, 0.46, 0.53)), u < 0.31 ? "ATP" : "ADP");
        if (u >= 0.31 && u < 0.86){ var f = D.ease(D.u(u, 0.78, 0.86)); x.save(); x.globalAlpha *= 1 - f; Y.bille(x, XP + 0.22 + 0.1 * f, BF + 0.02, Z0 - 0.10 - 0.2 * f, 0.046, JA); x.restore(); } if (u > 0.29 && u < 0.40){ var w = D.u(u, 0.29, 0.40), p = Y.I(XP + 0.22, BF + 0.02, Z0 - 0.10); x.strokeStyle = D.rgba(JA, 1 - w); x.lineWidth = 3; x.beginPath(); x.arc(p[0], p[1], 8 + 20 * w, 0, 6.2832); x.stroke(); } } }
    function avance(dt){ var p = pr(st.na, A), l = leak.value, v = 1 / 2.9, cy = v * p / 13.33; if (p > 0.05 || ph < 0.19 || ph > 0.3) ph += dt * Math.min(1 / 1.7, Math.max(cy, p > 0.05 ? 0.06 : v)); else ph = Math.max(ph, 0.19); if (ph >= 1) ph -= 1;
      var fN = LK * l * (NAO - st.na), fK = LKK * l * (st.k - KO), q = 3 * v / 13.33 * (demo.on && vit > 2 ? 1.35 : 1); aN += dt * Math.min(5, fN * q); aK += dt * Math.min(5, fK * q); if (aN > 1){ aN -= 1; evN.push({u:0, d:rnd() - 0.5}); } if (aK > 1){ aK -= 1; evK.push({u:0, d:rnd() - 0.5}); }
      [evN, evK].forEach(function(L){ L.forEach(function(e){ e.u += dt / 1.5; }); while (L.length && L[0].u >= 1) L.shift(); });
      function pres(c, L, n){ L.forEach(function(p, i){ var id = c + i, a = al[id] == null ? (i < n ? 1 : 0) : al[id]; al[id] = D.clamp(a + (i < n ? 1 : -1) * dt * 2.5, 0, 1); }); } pres("n", IN, Math.round(st.na / UN)); pres("k", IK, Math.round(st.k / UN)); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), p = pr(st.na, A), fl = LK * leak.value * (NAO - st.na), y; avance(dt || 0); Q.fond(ctx, c.W, c.H);
      if (on && !h[1]) titre2(ctx, W, ["Une cellule sans énergie :", "que lui arrive-t-il ?"], D.u(t, 0, 0.3)); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else Q.head(ctx, W, [["Sodium dedans : ", 0], [D.fx(st.na, 0) + " mmol/L", NT]], A < 1 ? ["sans ATP, la pompe est arrêtée : il entre", "sans ATP, la pompe est arrêtée"] : Math.abs(fl - p) < 0.35 ? ["la pompe en rejette autant qu'il en entre", "autant rejeté que reçu"] : fl > p ? ["il en entre plus que la pompe n'en rejette", "la pompe ne suffit pas"] : ["la pompe en rejette plus qu'il n'en entre", "la pompe reprend le dessus"]);
      var SS = Math.min((W - 14) / 3.74, 100), Y = Q.cadre(SS, W / 2 + SS * 0.11, 84 + 2.29 * SS, n, orb, [[A0, B0, ZH], [A1, B0, ZH], [A0, B1, ZH], [A1, BS, -0.2], [A0, BS, -0.2], [A1, B0, -0.2]], W, 82, Y0 - 8), fs = mob ? 14 : 15;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "f", function(x){ fond(x, Y, n); });
        var L = []; function pose(M, id, col){ M.forEach(function(q, i){ var o = al[id + i]; if (!(o > 0.01)) return; var a = q[0] + 0.03 * Math.sin(T0 * 0.9 + q[3]), b = q[1] + 0.03 * Math.cos(T0 * 0.7 + q[3] * 2), z = q[2] + 0.025 * Math.sin(T0 * 1.1 + q[3] * 3); L.push([a, b, function(){ ctx.save(); ctx.globalAlpha *= o; Y.disque(ctx, a + 0.02, b + 0.02, 0.003, 0.045, "#0b3a2c", 0.14); Y.bille(ctx, a, b, z, R, col); ctx.restore(); }]); }); } pose(IN, "n", NA); pose(IK, "k", KA);
        Y.trie(ctx, L); Q.calque(mem2, ctx, W, H, "m", function(x){ membrane(x, Y, n); });
        L = []; EX.forEach(function(q, i){ var a = q[0] + 0.03 * Math.sin(T0 * 0.8 + q[3]), b = q[1] + 0.03 * Math.cos(T0 * 0.6 + q[3]), z = q[2] + 0.03 * Math.sin(T0 + q[3] * 2); L.push([a, b, function(){ Y.disque(ctx, a, b, Z1 + 0.055, 0.042, "#1c3557", 0.16); Y.bille(ctx, a, b, z, R, i === 12 ? KA : NA); }]); }); Y.trie(ctx, L);
        /* protéines de la face coupée, avec ce qui les traverse */
        L = [[XN, BF, function(){ passe(XN, evN, NA, 1); }], [XK, BF, function(){ passe(XK, evK, KA, -1); }], [XP, BF, function(){ tour(ctx, Y, ph, p / 13.33); }]];
        function passe(a, E, col, sens){ canal(ctx, Y, a, D.mix(n ? "#5f7496" : "#8ea2bf", col, 0.42)); E.forEach(function(e){ var w = sens > 0 ? e.u : 1 - e.u, z = D.lerp(Z1 + 0.44, Z0 - 0.38, w), k2 = Math.abs(z - ZM) < 0.26 ? 0 : Math.min(1, (Math.abs(z - ZM) - 0.26) / 0.2); ctx.save(); ctx.globalAlpha *= D.u(e.u, 0, 0.14) * (1 - D.u(e.u, 0.86, 1)); Y.bille(ctx, a + e.d * 0.16 * k2, B1 + 0.07, z, R, col); ctx.restore(); }); }
        AT.forEach(function(q, i){ var o = D.clamp(A / 100 * AT.length - i, 0, 1); if (o > 0) L.push([q[0], q[1], function(){ molATP(ctx, Y, q[0] + 0.03 * Math.sin(T0 * 0.7 + i * 2), q[1], q[2] + 0.02 * Math.sin(T0 * 0.9 + i), 3, o, ""); }]); }); Y.trie(ctx, L); });
      /* étiquettes */
      var pp = Y.I(XP, BF, ZM), pt = Y.I(XP + 0.1, BF, Z1 + 0.17), p1 = Y.I(A0 + 0.32, BS - 0.05, 0.02), arr = A < 1; G.p = pp; if (!on) D.appel(ctx, pp[0], pp[1], 34, VI, T0);
      Q.tag(ctx, W - 74, 108, [["hors de la cellule", "#10305c", 14], ["Na⁺ : 145 mmol/L", NT, 14]], null, null, W); Q.tag(ctx, p1[0] - 90 * Math.max(0, orb.a), p1[1] + 60, [["dans la cellule", "#10305c", fs]], p1[0], p1[1], W); var pq = Y.I(XP + 0.34, BF, Z0 - 0.14), pc = Y.I(XN + 0.02, BF, Z1 + 0.10), can = on ? D.u(t, 9.4, 9.8) * (1 - D.u(t, 17.6, 18)) : 1;
      Q.tag(ctx, Math.min(W - 48, pq[0] + 104), pq[1] + (W < 480 ? 98 : 78), [["pompe", arr ? "#5f6b7a" : VI, fs]], pq[0] + 2, pq[1] + 2, W); if (can > 0){ ctx.save(); ctx.globalAlpha = can; Q.tag(ctx, pc[0] + 2, Math.max(94, pc[1] - 78), [["canal", NT, fs]], pc[0], pc[1] - 4, W); ctx.restore(); }
      if (!SFA.studio && !on) orb.conseil(ctx, 98, Y0 - 22, T0);
      /* carte : réglette d'ATP et concentrations dans la cellule */
      Q.carte(ctx, 14, Y0, W - 28, H - Y0 - 12); y = Y0 + 20; var gx = 142, gd = W - 92, xa = gx + (gd - gx) * A / 100; G.g = [gx, gd, y]; D.T(ctx, "énergie (ATP)", 26, y, {s:14, w:800, c:"#7a5a00", a:"left"}); D.raw(ctx, function(){ D.line(ctx, [[gx, y], [gd, y]], n ? "#34425a" : "#dfe5ee", 8); }); if (A > 0) D.line(ctx, [[gx, y], [xa, y]], "#e6ad00", 8); if (!on) D.appel(ctx, xa, y, 9, "#b88a00", T0); D.dot(ctx, xa, y, "#b88a00", 8.5); D.T(ctx, D.fx(A, 0) + " %", W - 26, y, {s:14, w:800, c:"#7a5a00", a:"right"});
      y = Y0 + 46; var x = 26; x += D.T(ctx, "dedans (mmol/L) :", x, y, {s:14, w:700, c:D.MUT, a:"left"}) + 10; x += D.T(ctx, "sodium Na⁺", x, y, {s:14, w:800, c:NT, a:"left"}) + 10; D.T(ctx, mob ? "K⁺" : "potassium K⁺", x, y, {s:14, w:800, c:KT, a:"left"});
      var F = 60, x0 = Math.max(0, st.t - F + 4), xt = [], q; for (q = Math.ceil(x0 / 20 - 1e-6) * 20; q <= x0 + F + 1e-6; q += 20) xt.push([q, q + " min"]); var P = D.plot(ctx, {L:60, R:W - 48, T:Y0 + 64, B:H - 38, x0:x0, x1:x0 + F, y0:0, y1:155, xt:xt, yt:[[0, "0"], [70, "70"], [140, "140"]]});
      if (on && st.t > 5){ D.raw(ctx, function(){ ctx.fillStyle = n ? "rgba(255,255,255,.07)" : "rgba(19,35,58,.07)"; ctx.fillRect(P.X(5), P.T, P.X(Math.min(25, st.t)) - P.X(5), P.B - P.T); }); if (st.t > 16) D.T(ctx, "sans ATP", P.X(15.5), P.B - 9, {s:13, w:800, c:D.MUT}); }
      [[2, KT], [1, NT]].forEach(function(z){ var C = [], pr2 = null; st.h.forEach(function(e){ if (e[0] >= x0 - 1e-6) C.push([P.X(e[0]), P.Y(e[z[0]])]); }); C.push([P.X(st.t), P.Y(z[0] === 1 ? st.na : st.k)]); if (C.length > 1) D.line(ctx, C, z[1], 3.2); D.dot(ctx, P.X(st.t), P.Y(z[0] === 1 ? st.na : st.k), z[1], 5.5); }); V.end();
      ro.set(0, D.fx(st.na, 0) + " mmol/L"); ro.set(1, D.fx(st.k, 0) + " mmol/L"); ro.set(2, D.fx(fl, 1) + " mmol/L/min"); ro.set(3, D.fx(p, 1) + " mmol/L/min");
      nt((A < 1 ? "Sans ATP, la pompe est arrêtée (grise). Le Na⁺ entre par son canal jusqu'à égaler le dehors, le K⁺ s'échappe : le gradient disparaît." : fl > p + 0.35 ? "La pompe rejette moins de Na⁺ qu'il n'en entre : sa concentration monte dans la cellule." : p > fl + 0.35 ? "L'ATP est là : la pompe rejette plus de Na⁺ qu'il n'en entre. Le gradient se rétablit." : "Équilibre : ce qui fuit par les canaux est remis en place par la pompe. Rien ne change, mais l'ATP se dépense sans arrêt.") + " Une bille ≈ 6 mmol/L ; valeurs d'exemple.", A < 1 || fl > p + 0.35 ? "warn" : "ok"); }
    k.draw(function(){ render(0); }); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; al = {}; evN = []; evK = []; } drive(demo.t); } else { A = +atp.value; pas(st, A, +leak.value, dt * 2); var z = st.h[st.h.length - 1]; if (st.t - z[0] >= 0.25) st.h.push([st.t, st.na, st.k]); if (st.h.length > 1200) st.h.splice(0, 400); } render(dt); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c03-pompe> */

/*B3D-LIB*/
window.B3D = window.B3D || (function(){
  var B = {}, BG = [244,246,251];
  B.hex = function(h){ h = h.replace("#",""); return [parseInt(h.substr(0,2),16), parseInt(h.substr(2,2),16), parseInt(h.substr(4,2),16)]; };
  B.mix = function(a,b,t){ return [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t]; };
  B.css = function(a,al){ return "rgba("+Math.round(a[0])+","+Math.round(a[1])+","+Math.round(a[2])+","+(al===undefined?1:al)+")"; };
  B.cam = function(yaw,pitch,dist){ return {yaw:yaw, pitch:pitch, dist:dist||7, auto:true, hold:false}; };
  B.rot = function(cam,x,y,z){
    var cy=Math.cos(cam.yaw), sy=Math.sin(cam.yaw), cp=Math.cos(cam.pitch), sp=Math.sin(cam.pitch);
    var x1=cy*x+sy*z, z1=-sy*x+cy*z, y1=cp*y+sp*z1, z2=-sp*y+cp*z1; return [x1,y1,z2];
  };
  /* glisser = tourner (souris et doigt) */
  B.drag = function(c, cam, redraw){
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    var lx=0, ly=0, dn=false;
    c.pointer(function(t,p){
      if (t==="down"){ dn=true; lx=p.x; ly=p.y; cam.hold=true; c.cv.style.cursor="grabbing"; }
      else if (t==="drag" && dn){ cam.yaw -= (p.x-lx)*0.012; cam.pitch += (p.y-ly)*0.01; cam.pitch = Math.max(-1.45, Math.min(1.45, cam.pitch)); lx=p.x; ly=p.y; if (redraw) redraw(); }
      else if (t==="up"){ dn=false; cam.hold=false; c.cv.style.cursor="grab"; }
    });
  };
  B.spin = function(cam, dt, speed){ if (cam.auto && !cam.hold) cam.yaw += dt*(speed||0.35); };
  B.background = function(c){
    var ctx=c.ctx, g=ctx.createLinearGradient(0,0,0,c.H); g.addColorStop(0,"#fbfcff"); g.addColorStop(1,"#e9eef7");
    ctx.fillStyle=g; ctx.fillRect(0,0,c.W,c.H);
  };
  B.hint = function(c, txt){
    var ctx=c.ctx; ctx.save(); ctx.font="600 11px Mulish,system-ui,sans-serif"; ctx.fillStyle="#8a95a3"; ctx.textAlign="left"; ctx.textBaseline="alphabetic";
    ctx.fillText(txt || "Glisse pour tourner la vue en 3D", 10, c.H-10); ctx.restore();
  };
  B.scene = function(c, cam, scale, fogD){
    var items=[], labels=[], ctx=c.ctx, fd=fogD||4;
    var S = {};
    S.P = function(p){ var r=B.rot(cam,p[0],p[1],p[2]); var k=cam.dist/(cam.dist+r[2]); return {x:c.W/2+r[0]*k*scale, y:c.H/2-r[1]*k*scale, z:r[2], k:k}; };
    function fog(z){ return Math.max(0, Math.min(1, (z+fd)/(2*fd)))*0.5; }
    S.sphere = function(p, r, col, al, ring){
      var q=S.P(p), rr=r*q.k*scale; if (rr<0.4) return;
      items.push({z:q.z, f:function(){
        var base=B.mix(col, BG, fog(q.z));
        var g=ctx.createRadialGradient(q.x-.35*rr,q.y-.4*rr,rr*.08,q.x,q.y,rr);
        g.addColorStop(0,B.css(B.mix(base,[255,255,255],.6))); g.addColorStop(.5,B.css(base)); g.addColorStop(1,B.css(B.mix(base,[0,0,20],.42)));
        ctx.globalAlpha = al===undefined?1:al; ctx.fillStyle=g; ctx.beginPath(); ctx.arc(q.x,q.y,rr,0,6.2832); ctx.fill();
        if (ring){ ctx.strokeStyle=ring; ctx.lineWidth=Math.max(1,rr*.12); ctx.stroke(); }
        ctx.globalAlpha=1; }});
      return q;
    };
    S.line = function(a, b, w, col, al, dash){
      var p=S.P(a), q=S.P(b), z=(p.z+q.z)/2, wd=w*(p.k+q.k)/2*scale;
      items.push({z:z, f:function(){
        ctx.globalAlpha = al===undefined?1:al; ctx.lineCap="round"; ctx.strokeStyle=B.css(B.mix(col,BG,fog(z)));
        if (dash) ctx.setLineDash(dash);
        ctx.lineWidth=Math.max(.6,wd); ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha=1; }});
    };
    /* cylindre ombré entre a et b (rayon r) */
    S.tube = function(a, b, r, col, al){
      var p=S.P(a), q=S.P(b), z=(p.z+q.z)/2, wd=2*r*(p.k+q.k)/2*scale;
      items.push({z:z, f:function(){
        var base=B.mix(col,BG,fog(z)); ctx.globalAlpha = al===undefined?1:al; ctx.lineCap="round";
        var ws=[1,.7,.4,.18], cs=[B.mix(base,[0,0,20],.4), B.mix(base,[0,0,20],.12), base, B.mix(base,[255,255,255],.5)];
        var dx=(q.x-p.x), dy=(q.y-p.y), L=Math.sqrt(dx*dx+dy*dy)||1, nx=-dy/L, ny=dx/L;
        for (var i=0;i<4;i++){ var off=(i>=2? -0.18:0)*wd/2; ctx.strokeStyle=B.css(cs[i]); ctx.lineWidth=Math.max(.6,wd*ws[i]);
          ctx.beginPath(); ctx.moveTo(p.x+nx*off,p.y+ny*off); ctx.lineTo(q.x+nx*off,q.y+ny*off); ctx.stroke(); }
        ctx.globalAlpha=1; }});
    };
    /* face plane (liste de points 3D), normale n (3D), ombrage de Lambert */
    S.poly = function(pts, col, n, al, stroke, back){
      var ps=pts.map(S.P), z=0; ps.forEach(function(p){ z+=p.z; }); z/=ps.length; if (back) z=99;
      var sh=0.75;
      if (n){ var r=B.rot(cam,n[0],n[1],n[2]), L=Math.sqrt(r[0]*r[0]+r[1]*r[1]+r[2]*r[2])||1; var d=(-0.35*r[0]+0.55*r[1]-0.75*r[2])/L; sh=0.55+0.45*Math.abs(d); }
      items.push({z:z, f:function(){
        var base=B.mix(col,BG,fog(z)); base=B.mix([0,0,20],base,Math.min(1,sh)); if (sh>1) base=B.mix(base,[255,255,255],sh-1);
        ctx.globalAlpha=al===undefined?1:al; ctx.fillStyle=B.css(base); ctx.beginPath(); ctx.moveTo(ps[0].x,ps[0].y);
        for (var i=1;i<ps.length;i++) ctx.lineTo(ps[i].x,ps[i].y); ctx.closePath(); ctx.fill();
        if (stroke){ ctx.strokeStyle=stroke; ctx.lineWidth=.8; ctx.stroke(); } ctx.globalAlpha=1; }});
    };
    S.label = function(p, txt, col, size, dx, dy, align){ labels.push({q:S.P(p), t:txt, c:col||"#0f1b2d", s:size||12, dx:dx||0, dy:dy||0, a:align||"center"}); };
    S.flush = function(){
      items.sort(function(a,b){ return b.z-a.z; });
      for (var i=0;i<items.length;i++) items[i].f();
      ctx.save(); ctx.textBaseline="middle";
      labels.forEach(function(l){ ctx.font="700 "+l.s+"px Mulish,system-ui,sans-serif"; ctx.textAlign=l.a;
        var w=ctx.measureText(l.t).width, x=l.q.x+l.dx, y=l.q.y+l.dy;
        ctx.fillStyle="rgba(255,255,255,.82)"; var bx = l.a==="center"? x-w/2 : (l.a==="left"? x : x-w); ctx.fillRect(bx-3,y-l.s*.62,w+6,l.s*1.25);
        ctx.fillStyle=l.c; ctx.fillText(l.t,x,y); });
      ctx.restore();
    };
    return S;
  };
  return B;
})();
/*B3D-LIB-END*/

/*B3D-ADD:b4-3d-membrane*/
SFA.sim({
  id:"b4-3d-membrane", ch:"c03", tag:"3D · membrane",
  titre:"Membrane plasmique en 3D : qui passe où ?",
  resume:"Une bicouche de phospholipides, des canaux et un transporteur : regarde O₂, eau, Na⁺ et glucose chercher leur passage.",
  but:"Choisis une substance et glisse pour tourner la membrane. Observe par où elle traverse (entre les lipides, par un canal, par un transporteur) et compare les entrées et les sorties. Retire les protéines pour voir ce qui se bloque.",
  aRetenir:"La membrane est une bicouche de phospholipides (têtes hydrophiles vers l'eau, queues hydrophobes au centre) parsemée de protéines (modèle de la mosaïque fluide). Les petites molécules non chargées (O₂, CO₂) traversent les lipides ; l'eau passe lentement, vite par les aquaporines ; les ions et le glucose ont besoin de protéines (canal, transporteur). La diffusion va toujours du plus concentré vers le moins concentré, sans énergie. À l'équilibre, les particules continuent de traverser dans les deux sens, en nombre égal.",
  piege:"Une membrane perméable à tout ne serait pas une membrane : elle est sélective. Et à l'équilibre, le passage ne s'arrête pas : il y a autant d'entrées que de sorties (équilibre dynamique). Le transporteur de glucose se sature : au-delà d'un débit maximal, ajouter du glucose ne va pas plus vite.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(440), cam = B.cam(0.6, 0.22, 8.5);
    var sub = k.select("Substance", [["o2","Dioxygène O₂ (petite, apolaire)"],["h2o","Eau H₂O"],["na","Ion Na⁺ (chargé)"],["glu","Glucose (grosse, polaire)"]], "o2", function(){ reset(); });
    var out0 = k.slider("Part de particules dehors au départ", 50, 100, 5, 90, "%", function(){ reset(); });
    var prot = k.toggle("Protéines membranaires présentes", true, function(){ reset(); });
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    var ro = k.readouts(["Dehors", "Dedans", "Entrées (cumul)", "Sorties (cumul)"]);
    var nt = k.note("", "");
    k.button("Relancer", function(){ reset(); }, true);
    cam.auto = false;
    var SP = 0.52, NG = 7, HH = 0.28;
    var TYPES = {o2:{c:B.hex("#e11d48"), r:0.09, n:"O₂"}, h2o:{c:B.hex("#38bdf8"), r:0.08, n:"H₂O"}, na:{c:B.hex("#8b5cf6"), r:0.1, n:"Na⁺"}, glu:{c:B.hex("#f59e0b"), r:0.13, n:"glucose"}};
    function cell(i){ return (i - (NG - 1) / 2) * SP; }
    var PROT = [ {t:"na", x:cell(1), z:cell(1)}, {t:"na", x:cell(5), z:cell(3)}, {t:"aq", x:cell(5), z:cell(5)}, {t:"aq", x:cell(2), z:cell(4)}, {t:"car", x:cell(5), z:cell(1)}, {t:"car", x:cell(1), z:cell(5)} ];
    PROT.forEach(function(p){ p.busy = 0; });
    var P = [], N = 44, ent = 0, sor = 0, T = 0, BOX = 1.75;
    function rnd(){ return (Math.random() + Math.random() + Math.random() - 1.5) * 1.15; }
    function reset(){
      P = []; ent = 0; sor = 0;
      var nOut = Math.round(N * out0.value / 100);
      for (var i = 0; i < N; i++){ var up = i < nOut; P.push({x:(Math.random() * 2 - 1) * BOX, z:(Math.random() * 2 - 1) * BOX, y:(up ? 1 : -1) * (0.3 + Math.random() * 1.4), vx:rnd(), vy:rnd(), vz:rnd()}); }
      PROT.forEach(function(p){ p.busy = 0; });
    }
    function passes(p, x, z){
      var t = sub.value, hit = null;
      if (prot.value) PROT.forEach(function(q){ var d = Math.hypot(q.x - x, q.z - z); if (d < 0.32) hit = q; });
      if (t === "o2") return Math.random() < 0.9;
      if (t === "h2o"){ if (hit && hit.t === "aq") return Math.random() < 0.9; return Math.random() < 0.1; }
      if (t === "na"){ if (hit && hit.t === "na") return Math.random() < 0.7; return false; }
      if (t === "glu"){ if (hit && hit.t === "car" && hit.busy <= 0){ if (Math.random() < 0.5){ hit.busy = 0.7; return true; } } return false; }
      return false;
    }
    function step(dt){
      T += dt;
      PROT.forEach(function(q){ q.busy = Math.max(0, q.busy - dt); });
      var tt = TYPES[sub.value], sp = sub.value === "glu" ? 0.7 : 1;
      P.forEach(function(p){
        p.vx = 0.93 * p.vx + 0.35 * rnd(); p.vy = 0.93 * p.vy + 0.35 * rnd(); p.vz = 0.93 * p.vz + 0.35 * rnd();
        var oy = p.y; p.x += p.vx * dt * sp; p.y += p.vy * dt * sp; p.z += p.vz * dt * sp;
        if (Math.abs(p.x) > BOX){ p.x = Math.sign(p.x) * BOX; p.vx *= -1; }
        if (Math.abs(p.z) > BOX){ p.z = Math.sign(p.z) * BOX; p.vz *= -1; }
        if (Math.abs(p.y) > 1.9){ p.y = Math.sign(p.y) * 1.9; p.vy *= -1; }
        if (oy * p.y < 0){
          if (passes(p, p.x, p.z)){ if (p.y < 0) ent++; else sor++; }
          else { p.y = oy; p.vy *= -1; }
        }
      });
    }
    B.drag(c, cam, function(){ render(); });
    function render(){
      B.background(c);
      var sc = B.scene(c, cam, Math.min(c.W, c.H) / 5.3, 4), tt = TYPES[sub.value];
      var HEAD = B.hex("#f2d98a"), TAIL = B.hex("#d9a441");
      for (var i = 0; i < NG; i++) for (var j = 0; j < NG; j++){
        var x = cell(i), z = cell(j), near = false;
        PROT.forEach(function(q){ if (prot.value && Math.hypot(q.x - x, q.z - z) < 0.4) near = true; });
        if (near) continue;
        [1, -1].forEach(function(s){
          sc.line([x - 0.05, s * 0.03, z], [x - 0.05, s * HH, z], 0.045, TAIL);
          sc.line([x + 0.05, s * 0.03, z], [x + 0.05, s * HH, z], 0.045, TAIL);
          sc.sphere([x, s * (HH + 0.06), z], 0.13, HEAD);
        });
      }
      if (prot.value) PROT.forEach(function(q){
        if (q.t === "car"){
          var col = q.busy > 0 ? B.hex("#b45309") : B.hex("#f97316");
          sc.sphere([q.x, 0.32, q.z], 0.26, col); sc.sphere([q.x, 0, q.z], 0.3, col); sc.sphere([q.x, -0.32, q.z], 0.26, col);
        } else {
          var col2 = q.t === "na" ? B.hex("#7c3aed") : B.hex("#0d9488");
          for (var a = 0; a < 6; a++){ var an = a * 1.047, rx = q.x + 0.2 * Math.cos(an), rz = q.z + 0.2 * Math.sin(an);
            sc.tube([rx, -0.38, rz], [rx, 0.38, rz], 0.075, col2); }
        }
      });
      P.forEach(function(p){ sc.sphere([p.x, p.y, p.z], tt.r, tt.c); });
      sc.label([0, 2.1, 0], "Milieu extracellulaire", "#0f1b2d", 11, 0, 0);
      sc.label([0, -2.1, 0], "Cytoplasme", "#0f1b2d", 11, 0, 0);
      sc.flush(); B.hint(c);
      var o = 0, d = 0; P.forEach(function(p){ if (p.y > 0) o++; else d++; });
      ro.set(0, o); ro.set(1, d); ro.set(2, ent); ro.set(3, sor);
      var t = sub.value, msg, kind = "";
      if (!prot.value && (t === "na" || t === "glu")){ msg = "Sans protéine, " + tt.n + " ne peut pas traverser la bicouche : aucune entrée possible, même avec un gradient."; kind = "warn"; }
      else if (t === "o2") msg = "O₂ glisse entre les phospholipides : diffusion simple, partout sur la membrane, jusqu'à égaliser les concentrations.";
      else if (t === "h2o") msg = "L'eau traverse un peu les lipides (lent) mais surtout par les aquaporines (vert-bleu) : diffusion facilitée.";
      else if (t === "na") msg = "Les ions chargés ne passent que par leurs canaux protéiques (violet). Compte les entrées : elles ne se font qu'à ces endroits.";
      else msg = "Le glucose passe par un transporteur (orange) qui se « repose » après chaque passage (couleur foncée) : le débit plafonne, c'est la saturation.";
      if (Math.abs(o - d) <= 4 && T > 4 && (prot.value || t === "o2")) msg += " L'équilibre est atteint : entrées et sorties continuent, en nombre à peu près égal.";
      nt.set(msg, kind);
    }
    k.draw(render);
    reset();
    var L = k.loop(function(dt){ B.spin(cam, dt, 0.25); step(dt); render(); });
    L.play();
  }
});
/*B3D-ADD-END:b4-3d-membrane*/
