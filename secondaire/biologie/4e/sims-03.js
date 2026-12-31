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
/* Biologie 4e · chapitre 3 · Membrane cellulaire, diffusion et osmose */
SFA.sim({
  id:"b4-c03-diffusion", ch:"c03", tag:"Classique · particules",
  titre:"Diffusion : les particules s'égalisent toutes seules",
  resume:"Des particules agitées traversent des pores : la concentration s'égalise sans aucune énergie fournie.",
  but:"Règle le nombre de particules de chaque côté, la température et la surface de membrane perméable, puis lance. Observe la courbe et le temps pour atteindre l'égalité.",
  aRetenir:"La diffusion est le déplacement net des particules du milieu où elles sont les plus concentrées vers celui où elles le sont le moins, à cause de l'agitation moléculaire. Elle ne demande pas d'énergie, s'arrête quand les concentrations sont égales (les particules continuent pourtant à bouger) et est plus rapide quand la température monte.",
  piege:"À l'équilibre les particules ne s'arrêtent pas : il en passe autant dans un sens que dans l'autre. Les particules ne « veulent » pas s'égaliser : c'est un effet du hasard sur un grand nombre.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.95});
    var st = {p:[], t:0, acc:0, hist:[], eq:null, N:0};
    var nl = k.slider("Particules à gauche", 0, 200, 10, 120, "", function(){ init(); });
    var nr = k.slider("Particules à droite", 0, 200, 10, 20, "", function(){ init(); });
    var T = k.slider("Température", 0, 80, 1, 37, "°C");
    var gap = k.slider("Surface de membrane perméable", 0, 100, 5, 40, "%");
    var ro = k.readouts(["À gauche", "À droite", "Écart", "Égalité (±10 %) atteinte à"]);
    var nt = k.note("", "");
    function init(){
      st.p = []; st.t = 0; st.acc = 0; st.hist = []; st.eq = null; st.N = nl.value + nr.value;
      for (var i = 0; i < nl.value; i++) st.p.push({x:Math.random() * 0.5, y:Math.random(), a:Math.random() * 6.283, o:0});
      for (i = 0; i < nr.value; i++) st.p.push({x:0.5 + Math.random() * 0.5, y:Math.random(), a:Math.random() * 6.283, o:1});
      st.hist.push([0, st.N ? nl.value / st.N * 100 : 50]);
    }
    init();
    var lp = k.loop(function(dt){
      var v = 0.35 * Math.sqrt((T.value + 273.15) / 310.15), g = gap.value / 100, lo = 0.5 - g / 2, hi = 0.5 + g / 2;
      for (var s = 0; s < 2; s++){
        var h = dt / 2;
        st.p.forEach(function(q){
          q.a += (Math.random() - 0.5) * 1.6;
          var px = q.x, nx = q.x + Math.cos(q.a) * v * h, ny = q.y + Math.sin(q.a) * v * h;
          if (ny < 0){ ny = -ny; q.a = -q.a; } if (ny > 1){ ny = 2 - ny; q.a = -q.a; }
          if (nx < 0){ nx = -nx; q.a = Math.PI - q.a; } if (nx > 1){ nx = 2 - nx; q.a = Math.PI - q.a; }
          if ((px - 0.5) * (nx - 0.5) < 0 && !(ny >= lo && ny <= hi)){ nx = px; q.a = Math.PI - q.a; }
          q.x = nx; q.y = ny;
        });
      }
      st.t += dt; st.acc += dt;
      var L = st.p.filter(function(q){ return q.x < 0.5; }).length;
      if (st.acc >= 0.25){ st.acc = 0; st.hist.push([st.t, st.N ? L / st.N * 100 : 50]); if (st.hist.length > 900) st.hist.shift(); }
      if (st.eq === null && st.N > 0 && Math.abs(nl.value - nr.value) > 0.1 * st.N && Math.abs(2 * L - st.N) <= 0.1 * st.N) st.eq = st.t;
      k.redraw();
    });
    lp.play();
    k.button("❚❚ Pause / ▶ Reprendre", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    k.button("↺ Recommencer", function(){ init(); });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, bh = H * 0.52, bx = 8, bw = W - 16;
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(bx, 8, bw, bh); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 2; ctx.strokeRect(bx, 8, bw, bh);
      var g = gap.value / 100, mx = bx + bw / 2, y0 = 8, y1 = 8 + bh, lo = y0 + (0.5 - g / 2) * bh, hi = y0 + (0.5 + g / 2) * bh;
      ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx, y0); ctx.lineTo(mx, lo); ctx.moveTo(mx, hi); ctx.lineTo(mx, y1); ctx.stroke();
      ctx.setLineDash([4, 4]); ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx, lo); ctx.lineTo(mx, hi); ctx.stroke(); ctx.setLineDash([]);
      var L = 0;
      st.p.forEach(function(q){ if (q.x < 0.5) L++; S.draw.dot(c, bx + q.x * bw, y0 + q.y * bh, 3.6, q.o ? "#B45309" : "#1e3f8f"); });
      var R = st.N - L;
      B4.txt(c, "Gauche : " + L, bx + bw * 0.25, y1 + 14, "#1e3f8f", 13); B4.txt(c, "Droite : " + R, bx + bw * 0.75, y1 + 14, "#B45309", 13);
      var gy0 = y1 + 36, ax = S.draw.axes(c, {x0:0, x1:Math.max(60, st.t), y0:0, y1:100, xl:"t (s)", yl:"% des particules à gauche", stepY:25, t:gy0, l:40});
      S.draw.line(c, ax.L, ax.Y(50), ax.R, ax.Y(50), "#2e6b55", 1.5, [5, 4]);
      var ctx2 = c.ctx; ctx2.save(); ctx2.beginPath(); ctx2.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx2.clip(); ctx2.strokeStyle = B4.pal.acc; ctx2.lineWidth = 2.4; ctx2.beginPath();
      st.hist.forEach(function(h, i){ var x = ax.X(h[0]), y = ax.Y(h[1]); if (i === 0) ctx2.moveTo(x, y); else ctx2.lineTo(x, y); }); ctx2.stroke(); ctx2.restore();
      ro.set(0, L); ro.set(1, R); ro.set(2, Math.abs(L - R)); ro.set(3, st.eq !== null ? S.fmt(st.eq, 0) + " s" : (st.N === 0 ? "—" : "pas encore"));
      if (st.N === 0) nt.set("Ajoute des particules pour observer la diffusion.", "warn");
      else if (gap.value === 0) nt.set("Membrane totalement imperméable : aucune particule ne passe, l'écart reste constant.", "warn");
      else nt.set("Le sens du déplacement net va du côté le plus concentré vers le moins concentré : " + (L > R ? "gauche → droite" : L < R ? "droite → gauche" : "aucun (concentrations égales)") + ". Les particules continuent de traverser dans les deux sens.", "");
    });
  }
});

SFA.sim({
  id:"b4-c03-osmose", ch:"c03", tag:"Classique · modèle",
  titre:"Osmose : l'eau va vers le plus concentré",
  resume:"Deux compartiments séparés par une membrane perméable à l'eau seulement : suis le niveau de chaque côté.",
  but:"Choisis la concentration en saccharose de chaque côté et lance. Compare le niveau final à la valeur prévue, puis rends la membrane perméable au sucre.",
  aRetenir:"L'osmose est le passage de l'eau, à travers une membrane perméable à l'eau mais pas au soluté, du compartiment le moins concentré (hypotonique) vers le plus concentré (hypertonique). Elle s'arrête quand les concentrations sont égales (isotoniques).",
  piege:"L'eau n'est pas « attirée par le sel » et elle ne va pas du plus concentré vers le moins concentré en soluté : c'est l'inverse. Modèle simplifié : pression hydrostatique négligée, volume limité entre 10 et 190 mL par compartiment.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.8});
    var st = {VL:100, nL:0, nR:0, t:0, seed:7};
    var cl = k.slider("Concentration à gauche", 0, 1, 0.05, 0.6, "mol/L", function(){ rst(); });
    var cr = k.slider("Concentration à droite", 0, 1, 0.05, 0.2, "mol/L", function(){ rst(); });
    var sol = k.toggle("Membrane perméable aussi au sucre (diffusion)", false, function(){ rst(); });
    var ro = k.readouts(["Volume gauche", "Volume droite", "Conc. gauche", "Conc. droite"]);
    var nt = k.note("", "");
    function rst(){ st.VL = 100; st.nL = cl.value * 100; st.nR = cr.value * 100; st.cL = cl.value; st.cR = cr.value; st.t = 0; lp.pause(); }
    var lp = k.loop(function(dt){
      for (var s = 0; s < 5; s++){
        var h = dt / 5;
        if (sol.value){ var d = st.cL - st.cR; st.cL -= 0.5 * d * h; st.cR += 0.5 * d * h; }
        else {
          var VR = 200 - st.VL, cL = st.nL / st.VL, cR = st.nR / VR, flux = 40 * (cL - cR) * h;
          var nv = Math.max(10, Math.min(190, st.VL + flux)); st.VL = nv;
        }
      }
      st.t += dt; k.redraw();
    });
    rst();
    k.button("▶ Lancer", function(){ lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    k.button("↺ Remettre à zéro", function(){ rst(); });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, VR = 200 - st.VL;
      var cL = sol.value ? st.cL : (st.nL / st.VL), cR = sol.value ? st.cR : (st.nR / VR);
      var vL = sol.value ? 100 : st.VL, vR = sol.value ? 100 : VR;
      var top = 20, bot = H - 36, hh = bot - top, wi = (W - 60) / 2, xL = 20, xR = 40 + wi;
      function hgt(v){ return v / 200 * hh * 1.0; }
      function dots(x0, vol, conc, seed){
        var r = B4.rng(seed), n = Math.round(conc * vol * 0.5), hw = hgt(vol), y0 = bot - hw;
        for (var i = 0; i < n; i++) S.draw.dot(c, x0 + 6 + r() * (wi - 12), y0 + 6 + r() * Math.max(1, hw - 12), 3, "#B45309");
      }
      [[xL, vL, cL, 3], [xR, vR, cR, 5]].forEach(function(a){
        ctx.fillStyle = "rgba(147,197,253,.5)"; ctx.fillRect(a[0], bot - hgt(a[1]), wi, hgt(a[1]));
        dots(a[0], a[1], a[2], a[3]);
        ctx.strokeStyle = "#13233a"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(a[0], top); ctx.lineTo(a[0], bot); ctx.lineTo(a[0] + wi, bot); ctx.lineTo(a[0] + wi, top); ctx.stroke();
      });
      ctx.save(); ctx.setLineDash([6, 5]); ctx.strokeStyle = "#2e6b55"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(W / 2, top); ctx.lineTo(W / 2, bot); ctx.stroke(); ctx.restore();
      B4.txt(c, "membrane", W / 2, top - 8, "#2e6b55", 12);
      B4.txt(c, S.fmt(vL, 0) + " mL", xL + wi / 2, bot - hgt(vL) - 10, B4.pal.ink, 13); B4.txt(c, S.fmt(vR, 0) + " mL", xR + wi / 2, bot - hgt(vR) - 10, B4.pal.ink, 13);
      /* niveau final prévu */
      var tot = cl.value + cr.value, eq = sol.value ? 100 : (tot === 0 ? 100 : Math.max(10, Math.min(190, 200 * cl.value / tot)));
      S.draw.line(c, xL - 6, bot - hgt(eq), xL + 16, bot - hgt(eq), B4.pal.red, 2, [4, 3]); S.draw.line(c, xR + wi - 16, bot - hgt(200 - eq), xR + wi + 6, bot - hgt(200 - eq), B4.pal.red, 2, [4, 3]);
      B4.txt(c, "tirets rouges : niveau final prévu", W / 2, H - 12, B4.pal.red, 12);
      if (!sol.value && Math.abs(cL - cR) > 0.01 && st.t > 0.1) { var dir = cL > cR ? 1 : -1; S.draw.arrow(c, W / 2 - dir * 22, (top + bot) / 2, W / 2 + dir * 22, (top + bot) / 2, B4.pal.acc, 4); B4.txt(c, "eau", W / 2, (top + bot) / 2 - 14, B4.pal.acc, 12); }
      ro.set(0, S.fmt(vL, 0) + " mL"); ro.set(1, S.fmt(vR, 0) + " mL"); ro.set(2, S.fmt(cL, 2) + " mol/L"); ro.set(3, S.fmt(cR, 2) + " mol/L");
      var eqp = Math.abs(cL - cR) < 0.01;
      if (cl.value === cr.value && !sol.value) nt.set("Concentrations égales : milieux isotoniques, aucun mouvement net d'eau.", "ok");
      else if (sol.value) nt.set("Si le sucre peut passer, il diffuse du côté concentré vers le côté dilué jusqu'à égaliser les concentrations : le volume d'eau de chaque côté ne change pas (pas d'osmose).", "");
      else if (cl.value === 0 && cr.value > 0 || cr.value === 0 && cl.value > 0) nt.set("Un côté sans soluté : l'eau passe vers le côté sucré jusqu'à la limite du dispositif (10 mL).", "warn");
      else nt.set((cl.value > cr.value ? "Gauche hypertonique, droite hypotonique" : "Droite hypertonique, gauche hypotonique") + " : l'eau passe du côté le moins concentré vers le plus concentré. Niveau final prévu à gauche : " + S.fmt(eq, 0) + " mL (volume total 200 mL, concentrations égales). " + (eqp ? "Équilibre atteint." : ""), "");
    });
  }
});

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

SFA.sim({
  id:"b4-c03-pompe", ch:"c03", tag:"Transport actif · animation",
  titre:"Pompe Na⁺/K⁺ : l'ATP maintient le gradient",
  resume:"Coupe l'ATP d'une cellule et regarde le sodium envahir l'intérieur par les canaux, puis rends-lui l'énergie.",
  but:"Règle l'ATP disponible et la fuite passive, puis lance : observe chaque ion traverser (canal = diffusion, pompe = transport actif) et suis [Na⁺] et [K⁺] à l'intérieur.",
  aRetenir:"Les ions fuient en permanence par diffusion, selon leurs gradients. La pompe Na⁺/K⁺ utilise l'ATP pour renvoyer 3 Na⁺ vers l'extérieur et faire entrer 2 K⁺ : c'est un transport actif, contre le gradient. Sans ATP (cyanure, manque d'oxygène) le gradient s'effondre.",
  piege:"Modèle très simplifié (concentrations en mmol/L, temps en minutes, cinétique de saturation). Ne retiens pas les valeurs exactes, mais le principe : fuite passive vs pompage actif.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.12});
    var atp = k.slider("ATP disponible", 0, 100, 5, 100, "%");
    var leak = k.slider("Fuite passive (canaux)", 0.5, 3, 0.1, 1, "×");
    var ro = k.readouts(["[Na⁺] intérieur", "[K⁺] intérieur", "Na⁺ pompés", "Équilibre visé [Na⁺]"]);
    var nt = k.note("", "");
    var NAO = 145, KO = 5, LK = 0.1, LKK = 0.0659, KM = 15, PM = 30, UNIT = 6;
    var st = {na:12, k:140, t:0, h:[[0, 12, 140]], acc:0, tt:0, ev:[], fl:0, car:{na:0, k:0, pn:0, pk:0}}, rr = B4.rng(11), seeds = [];
    for (var i = 0; i < 90; i++) seeds.push([rr(), rr(), rr() * 6.28, 0.6 + rr()]);
    function pumpRate(na){ return PM * atp.value / 100 * na / (na + KM); }
    function steady(){
      var lo = 0, hi = NAO, f = function(n){ return LK * leak.value * (NAO - n) - pumpRate(n); };
      for (var i = 0; i < 60; i++){ var m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return (lo + hi) / 2;
    }
    var lp = k.loop(function(dt){
      var min = dt * 2;
      for (var s = 0; s < 10; s++){
        var h = min / 10, p = pumpRate(st.na);
        st.na += (LK * leak.value * (NAO - st.na) - p) * h;
        st.k += (p * 2 / 3 - LKK * leak.value * (st.k - KO)) * h;
        st.na = Math.max(0, Math.min(NAO, st.na)); st.k = Math.max(KO, st.k);
      }
      /* événements visibles : flux (mmol/L/min) × 2 min/s ÷ UNIT = ions par seconde réelle */
      var pr = pumpRate(st.na), fl = [LK * leak.value * (NAO - st.na), LKK * leak.value * (st.k - KO), pr, pr * 2 / 3], keys = ["na", "k", "pn", "pk"];
      keys.forEach(function(kk, q){ st.car[kk] += fl[q] * 2 / UNIT * dt; while (st.car[kk] >= 1){ st.car[kk] -= 1; st.ev.push({k:kk, t:0, dur:kk[0] === "p" ? 1.4 : 1.1, x:rr()}); if (kk === "pn") st.fl = 1; } });
      st.ev.forEach(function(e){ e.t += dt; }); st.ev = st.ev.filter(function(e){ return e.t < e.dur; }); st.fl = Math.max(0, st.fl - dt * 2.5); st.tt += dt;
      st.t += min; st.acc += min; if (st.acc >= 1){ st.acc = 0; st.h.push([st.t, st.na, st.k]); if (st.h.length > 400) st.h.shift(); }
      if (st.t >= 120) lp.pause(); k.redraw();
    });
    k.button("▶ Lancer", function(){ if (st.t >= 120){ st.na = 12; st.k = 140; st.t = 0; st.h = [[0, 12, 140]]; st.ev = []; } lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    k.button("↺ Cellule saine", function(){ lp.pause(); st.na = 12; st.k = 140; st.t = 0; st.h = [[0, 12, 140]]; st.ev = []; });
    function ion(x, y, col, txt, r){ var ctx = c.ctx; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); var g = ctx.createRadialGradient(x - r * .3, y - r * .35, 1, x, y, r); g.addColorStop(0, "#fff"); g.addColorStop(0.35, col); g.addColorStop(1, col); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.stroke(); if (txt) S.draw.text(c, txt, x, y, {size:r * 0.95, color:"#fff", weight:800}); }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, hs = H * 0.5, my0 = hs * 0.4, my1 = hs * 0.6, p = pumpRate(st.na), t = st.tt;
      ctx.fillStyle = "#fdf3d8"; ctx.fillRect(0, 0, W, my0); ctx.fillStyle = "#dff3e6"; ctx.fillRect(0, my1, W, hs - my1);
      var xc = W * 0.28, xp = W * 0.7;
      /* membrane : bicouche */
      for (var x = 4; x < W; x += 11){ var gap = Math.abs(x - xc) < 15 || Math.abs(x - xp) < 24; if (gap) continue;
        for (var side = 0; side < 2; side++){ var yh = side ? my1 - 5 : my0 + 5, yt = side ? my1 - 18 : my0 + 18; ctx.strokeStyle = "#c9a45c"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 2, yh); ctx.lineTo(x - 2, (yh + yt) / 2 + (side ? 2 : -2)); ctx.moveTo(x + 2, yh); ctx.lineTo(x + 2, (yh + yt) / 2 + (side ? 2 : -2)); ctx.stroke(); S.draw.dot(c, x, yh + (side ? 1 : -1), 4, "#e8b04a"); } }
      /* canal */
      S.draw.rrect(c, xc - 14, my0, 9, my1 - my0, 3); ctx.fillStyle = "#b8c3d8"; ctx.fill(); S.draw.rrect(c, xc + 5, my0, 9, my1 - my0, 3); ctx.fill(); S.draw.text(c, "canal", xc, my0 - 8, {size:10, color:"#5f6b7a"});
      /* pompe */
      var open = Math.sin(t * Math.max(0.5, p * 0.5)) > 0 && p > 0.05; ctx.save(); var pg = ctx.createLinearGradient(xp - 24, 0, xp + 24, 0); pg.addColorStop(0, "#8d62d9"); pg.addColorStop(1, "#5b2fb3");
      ctx.beginPath(); ctx.moveTo(xp - 24, my0 - 4); ctx.lineTo(xp + 24, my0 - 4); ctx.lineTo(xp + (open ? 18 : 6), (my0 + my1) / 2); ctx.lineTo(xp + 24, my1 + 4); ctx.lineTo(xp - 24, my1 + 4); ctx.lineTo(xp - (open ? 6 : 18), (my0 + my1) / 2); ctx.closePath(); ctx.fillStyle = pg; ctx.fill(); ctx.strokeStyle = "#3f1f87"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore();
      S.draw.text(c, "pompe", xp, (my0 + my1) / 2, {size:10, color:"#fff"});
      if (st.fl > 0){ S.draw.glow(c, xp, my1 + 14, 22, P.yellow, 0.9 * st.fl); S.draw.text(c, "ATP → ADP + Pi", xp, hs + 4, {size:10, color:P.amber, weight:800}); }
      /* ions en solution (agitation) */
      function bro(sd, y0, y1){ return [sd[0] * (W - 20) + 10 + Math.sin(t * sd[3] + sd[2]) * 6, y0 + sd[1] * (y1 - y0) + Math.cos(t * sd[3] * 0.8 + sd[2]) * 4]; }
      var nOutNa = Math.round(NAO / UNIT), nInNa = Math.round(st.na / UNIT), nInK = Math.round(st.k / UNIT), nOutK = Math.max(1, Math.round(KO / UNIT)), q, pp;
      for (q = 0; q < nOutNa; q++){ pp = bro(seeds[q], 6, my0 - 16); ion(pp[0], pp[1], "#e8a317", "", 5.2); }
      for (q = 0; q < nInNa; q++){ pp = bro(seeds[q + 30], my1 + 14, hs - 14); ion(pp[0], pp[1], "#e8a317", "", 5.2); }
      for (q = 0; q < nInK; q++){ pp = bro(seeds[q + 50 > 89 ? q : q + 50], my1 + 14, hs - 14); ion(pp[0], pp[1], "#2fa36b", "", 5.2); }
      for (q = 0; q < nOutK; q++){ pp = bro(seeds[80 + q % 9], 6, my0 - 16); ion(pp[0], pp[1], "#2fa36b", "", 5.2); }
      /* ions en transit */
      st.ev.forEach(function(e){
        var u = e.t / e.dur, ease = u * u * (3 - 2 * u), xx, y0 = 10, y1 = hs - 12, col = e.k === "na" || e.k === "pn" ? "#e8a317" : "#2fa36b";
        var inn = e.k === "na" || e.k === "pk";   /* vers l'intérieur : de haut en bas */
        var xs = e.k[0] === "p" ? xp - 10 + e.x * 20 : xc - 2 + (e.x - 0.5) * 6; var yy = inn ? y0 + (y1 - y0) * ease : y1 - (y1 - y0) * ease;
        if (e.k[0] !== "p") xx = xc + (e.x - .5) * 6; else xx = xp + (e.x - 0.5) * 18;
        ion(xx, yy, col, "", 5.8);
      });
      S.draw.label(c, "Extérieur : Na⁺ 145 · K⁺ 5 mmol/L", 8, 12, {color:"#8a5a05", align:"left", size:10.5}); S.draw.label(c, "Intérieur : Na⁺ " + S.fmt(st.na, 0) + " · K⁺ " + S.fmt(st.k, 0), 8, hs - 12, {color:"#1f6b43", align:"left", size:10.5});
      ion(W - 80, hs - 12, "#e8a317", "", 4.5); S.draw.text(c, "Na⁺", W - 72, hs - 12, {size:10, color:"#5f6b7a", align:"left"}); ion(W - 40, hs - 12, "#2fa36b", "", 4.5); S.draw.text(c, "K⁺", W - 32, hs - 12, {size:10, color:"#5f6b7a", align:"left"});
      S.draw.text(c, "1 ion dessiné ≈ " + UNIT + " mmol/L", W - 8, 12, {size:9, color:"#5f6b7a", align:"right"});
      /* graphe */
      var ax = S.draw.axes(c, {x0:0, x1:120, y0:0, y1:160, xl:"t (min)", yl:"mmol/L (intérieur)", stepX:20, stepY:40, t:hs + 22, l:40});
      var series = [[1, P.amber, "[Na⁺]"], [2, P.green, "[K⁺]"]];
      series.forEach(function(s){ ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); ctx.strokeStyle = s[1]; ctx.lineWidth = 2.6; ctx.beginPath(); st.h.forEach(function(h, i){ var x = ax.X(h[0]), y = ax.Y(h[s[0]]); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.stroke(); ctx.restore(); });
      S.draw.label(c, "[Na⁺]", ax.R - 34, ax.Y(st.na) - 12, {color:P.amber, size:10}); S.draw.label(c, "[K⁺]", ax.R - 34, ax.Y(st.k) - 12, {color:P.green, size:10});
      var sNa = steady();
      ro.set(0, S.fmt(st.na, 0) + " mmol/L"); ro.set(1, S.fmt(st.k, 0) + " mmol/L"); ro.set(2, S.fmt(p, 1) + " mmol/L/min"); ro.set(3, S.fmt(sNa, 0) + " mmol/L");
      nt.set(atp.value === 0 ? "Sans ATP : plus de pompage. Le Na⁺ entre par fuite jusqu'à égaliser avec l'extérieur (≈ 145) et le K⁺ s'échappe : le gradient disparaît." : st.na > 40 ? "Le gradient s'effondre : la pompe n'arrive plus à compenser la fuite." : "La pompe compense la fuite : le gradient se maintient (équilibre dynamique, avec dépense d'ATP).", atp.value === 0 || st.na > 40 ? "bad" : "ok");
    });
  }
});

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
