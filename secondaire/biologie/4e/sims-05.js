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
if (!X || (X.M && X.M.v >= 2)) return;
var TAU = 6.283185307, M = {v:2}, Q = {v:2}, SE = '"SFA Math","STIX Two Text",Cambria,Georgia,serif';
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
/* flèche (vecteur, sens) ; M.vec ajoute le nom sous une flèche : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); return w + wi; };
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
/* Biologie 4e · chapitre 5 · Photosynthèse : phases et facteurs */
/* <v8 b4-c05-bilan> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un sixième de la réaction, en grand ; chaque atome va de sa molécule de départ à sa molécule d'arrivée, l'oxygène de l'eau en bleu, celui du CO₂ en orange, l'¹⁸O en rouge */
var M = D.M, H = 620;
SFA.sim({
  id:"b4-c05-bilan", ch:"c05", tag:"Marquage isotopique · original",
  titre:"Bilan de la photosynthèse et origine de l'oxygène",
  resume:"Marque l'oxygène de l'eau ou du CO₂, lance la réaction et suis chaque atome : le dioxygène vient de l'eau, pas du CO₂.",
  but:"Touche une molécule d'eau ou de CO₂ pour marquer son oxygène (¹⁸O, en rouge), puis lance la photosynthèse ou glisse le point d'avancement : chaque atome rejoint sa place dans le glucose, le dioxygène ou l'eau reformée. On dessine un sixième de la réaction : multiplie tout par 6 pour retrouver l'équation.",
  aRetenir:"6 CO₂ + 12 H₂O → C₆H₁₂O₆ + 6 O₂ + 6 H₂O (soit, en net, 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂), grâce à la lumière captée par la chlorophylle. Les atomes se conservent : 6 C, 24 H, 24 O de chaque côté. L'oxygène marqué de l'eau se retrouve dans O₂ : le dioxygène provient de la photolyse de l'eau. Celui du CO₂ se retrouve dans le glucose et dans l'eau reformée.",
  piege:"On lit souvent que l'O₂ vient du CO₂ : c'est faux. L'écriture détaillée, avec 12 H₂O consommées et 6 H₂O reformées, est la seule qui rende compte des expériences de marquage. Modèle d'atomes simplifié : les étapes intermédiaires (ATP, NADPH, cycle de Calvin) ne sont pas détaillées.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = false, wake = 5;
    var av = k.slider("Avancement de la réaction", 0, 100, 1, 0, "%", stop), light = k.toggle("Lumière allumée", true, stop), p = 0, mk = [0, 0, 0], run = false, lum = 1;      /* mk : CO₂, eau 1, eau 2 */
    k.button("▶ Lancer la photosynthèse", function(){ stop(); if (p > 0.99) p = 0; run = true; av.set(p * 100); }, true);
    k.button("Marquer l'eau", function(){ stop(); mk = [0, 1, 1]; p = 0; av.set(0); }); k.button("Marquer le CO₂", function(){ stop(); mk = [1, 0, 0]; p = 0; av.set(0); }); k.button("Effacer les marquages", function(){ stop(); mk = [0, 0, 0]; p = 0; av.set(0); });
    var demo = D.demo(k, function(){ light.set(true); drive(0); }), ro = k.readouts(["O₂ marqué", "O du glucose marqué", "O de l'eau reformée marqué", "Atomes C · H · O (avant = après)"]), nt = D.note(k);
    function stop(){ demo.stop(); run = false; p = av.value / 100; wake = 2; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ mk = t < 2.9 ? [0, 0, 0] : t < 12.8 ? [0, 1, 1] : t < 14.2 ? [0, 0, 0] : t < 22.4 ? [1, 0, 0] : [0, 0, 0]; p = t < 12.8 ? D.u(t, 4.9, 11.2) : D.u(t, 15.6, 20.4); if (t > 12.8 && t < 15.6) p = 0; lum = 1; av.set(Math.round(p * 100)); }
    var TI = [[0, "Le O_{2} vient-il du CO_{2} ?", ["la plante prend du CO_{2} et de l'eau, et rejette du O_{2}", "la plante rejette du O_{2} : d'où sort-il ?"]],
      [2.7, [["On marque l'"], ["eau", "BL"], [" : ^{18}O"]], ["un oxygène un peu plus lourd, qu'on sait suivre"]],
      [4.9, "La lumière casse l'eau", ["c'est la photolyse, dans le chloroplaste"]],
      [8, [["O_{2} marqué : il vient de l'"], ["eau", "BL"]], ["tout l'^{18}O de l'eau est dans le O_{2}"]],
      [12.8, [["Et si on marque le "], ["CO_{2}", "OR"], [" ?"]], ["on recommence, avec de l'eau ordinaire"]],
      [18.9, [["Dans le O_{2} : "], ["0 % d'^{18}O", "RO"]], ["celui du CO_{2} est dans le glucose et dans l'eau", "il est dans le glucose et dans l'eau"]],
      [22.4, "Rien ne se perd", ["6 C, 24 H et 24 O de chaque côté de la flèche"]]];
    /* ---- gestes : toucher une molécule la marque ; le point d'avancement se glisse ---- */
    c.cv.style.touchAction = "pan-y"; c.pointer(function(type, z){ var q = V.pt(z), J = G.J, hj = J && q.x > J[0] - 16 && q.x < J[1] + 16 && Math.abs(q.y - J[2]) < 18, best = -1, bd = 30; wake = 4; (G.at || []).forEach(function(a){ if (a[2] < 0) return; var d = Math.hypot(q.x - a[0], q.y - a[1]); if (d < bd){ bd = d; best = a[2]; } });
      if (type === "move"){ c.cv.style.cursor = hj ? "ew-resize" : best >= 0 ? "pointer" : "default"; return; } if (type === "down"){ if (hj){ stop(); drag = true; } else if (best >= 0){ stop(); mk[best] = mk[best] ? 0 : 1; } }
      if (drag && (type === "down" || type === "drag")){ p = D.clamp((q.x - J[0]) / (J[1] - J[0]), 0, 1); av.set(p * 100); } if (type === "up") drag = false; });
    /* position d'un atome : étapes [[p, x, y], …] */
    function chemin(L, q){ var i; if (q <= L[0][0]) return [L[0][1], L[0][2]]; for (i = 1; i < L.length; i++) if (q < L[i][0]){ var u = D.ease(D.u(q, L[i - 1][0], L[i][0])); return [D.lerp(L[i - 1][1], L[i][1], u), D.lerp(L[i - 1][2], L[i][2], u)]; } i = L.length - 1; return [L[i][1], L[i][2]]; }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, allume = light.value, q = allume ? p : 0, u = D.clamp(W / 410, 0.82, 1.15), yR = 196, yC = 314, yP = 444, eau2 = mk[1] + mk[2];
      M.page(ctx, W, H); var fO = q >= 0.5, fin = q >= 0.92, po = eau2 * 50, pg = mk[0] * 100;
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (!allume) M.head(ctx, W, "Dans le noir : rien ne se passe", ["pas de lumière, donc pas de photolyse de l'eau"]);
      else if (!eau2 && !mk[0]) M.head(ctx, W, fin ? [["6 O_{2}", "BL"], [" libérés pour 1 glucose"]] : q > 0 ? "Chaque atome change de place" : "Marque un oxygène", fin ? ["6 C, 24 H et 24 O de chaque côté : rien ne se perd"] : q > 0 ? ["l'eau est cassée d'abord, puis le CO_{2} est utilisé"] : ["touche une molécule d'eau ou de CO_{2}"]);
      else if (!fO || (!fin && !eau2)) M.head(ctx, W, [["Où ira l'"], ["^{18}O", "RO"], [" ?"]], [q > 0 ? "suis les atomes rouges" : "lance la photosynthèse ou glisse le point"]);
      else M.head(ctx, W, eau2 ? [["O_{2} marqué à "], [po + " %", "RO"]] : [["Dans le O_{2} : "], ["0 % d'^{18}O", "RO"]], eau2 ? [po === 50 ? "une molécule d'eau sur deux était marquée" : "tout l'oxygène du O_{2} vient de l'eau"] : ["celui du CO_{2} est dans le glucose et dans l'eau", "il est dans le glucose et dans l'eau"]);
      /* première ligne de l'équation */
      var se = mob ? 29 : 36, x0 = W * (mob ? 0.245 : 0.25), xa = W * (mob ? 0.60 : 0.62), xb = W * (mob ? 0.855 : 0.85), xe = (xa + xb) / 2, oe = ["EN", "OR"], cO = function(m, col){ return m ? "RO" : col; }, pre = function(m){ return m ? "^{18}" : ""; };
      M.eq(ctx, ["6 C", [pre(mk[0]) + "O_{2}", cO(mk[0], "OR")]], x0, 112, {s:se}); M.eq(ctx, ["+"], (x0 + xe) / 2 - (mob ? 2 : 6), 112, {s:se}); M.eq(ctx, ["12 H_{2}", [pre(eau2 === 2) + "O", cO(eau2 === 2, "BL")]], xe, 112, {s:se});
      M.T(ctx, "un sixième de la réaction, atome par atome", W / 2, 146, {s:mob ? 14.5 : 15.5, st:"i", c:"GR", a:"center"});
      /* le chloroplaste, traversé par les atomes */
      var vert = allume ? "VE" : "GR", ex = W * 0.5, ew = W * 0.43, eh = 50; D.raw(ctx, function(){ [[0, 0, 0.90], [6, 5, 0.90]].forEach(function(z, i){ ctx.beginPath(); ctx.ellipse(ex, yC, ew - z[0], eh - z[1], 0, 0, 6.2832); if (!i){ ctx.fillStyle = M.pale(ctx, vert, 0.92).slice(1); ctx.fill(); } ctx.strokeStyle = M.col(ctx, vert); ctx.lineWidth = i ? 1 : 2; ctx.stroke(); });
        for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++){ var gx = ex + ew * (-0.66 + i * 0.33), gy = yC - 15 + j * 9 + (i % 2 ? 4 : -2); D.rr(ctx, gx - 15 * u, gy, 30 * u, 7, 3.5); ctx.fillStyle = M.pale(ctx, vert, allume ? 0.70 : 0.85).slice(1); ctx.fill(); } });
      ctx.save(); if (mob) ctx.globalAlpha *= Math.max(1 - D.u(q, 0.05, 0.08), D.u(q, 0.15, 0.18)); M.T(ctx, "chloroplaste", mob ? W - 13 : W * 0.935, yC - eh - 4, {s:mob ? 14.5 : 15.5, st:"i", c:vert, a:"right"}); ctx.restore();
      if (allume) for (var i = 0; i < 3; i++){ var P = [], lx = W * 0.045 + i * 17 * u, ly = yC - 69 + i * 1, w; for (w = 0; w <= 24; w++){ var d = w / 24 * 38; P.push([lx + d * 0.52 + 3 * Math.sin(w * 0.9 - T0 * 6) * 0.86, ly + d * 0.86 - 3 * Math.sin(w * 0.9 - T0 * 6) * 0.52]); } M.line(ctx, P, "EN", 1.5); var z1 = [lx + 38 * 0.52, ly + 38 * 0.86]; M.fl(ctx, z1[0], z1[1], z1[0] + 5.2, z1[1] + 8.6, "EN", 1.5, 8); }
      if (allume) M.T(ctx, "lumière", W * 0.045 - 3, yC - 83, {s:mob ? 14.5 : 16, st:"i"});
      /* atomes : [élément, origine (0 CO₂, 1 et 2 eau), étapes] */
      var g1 = W * (mob ? 0.247 : 0.262), gt = W * (mob ? 0.20 : 0.21), g2 = W * (mob ? 0.535 : 0.53), g3 = W * (mob ? 0.84 : 0.83), dO = 50 * u, hx = 25 * u, hy = 23 * u, cx0 = W * 0.37, w1 = W * 0.50, w2 = W * 0.68, A = [];
      A.push(["C", 0, [[0.34, x0, yR], [0.43, cx0, yR], [0.54, cx0, yC], [0.63, cx0, yC], [0.81, g1, yP]]], ["O", 0, [[0.34, x0 - dO, yR], [0.43, cx0 - dO, yR], [0.54, cx0 - dO, yC], [0.63, cx0 - dO, yC], [0.81, g1 - 44 * u, yP]]], ["O", 0, [[0.34, x0 + dO, yR], [0.43, cx0 + dO, yR], [0.54, cx0 + dO, yC], [0.59, cx0 + dO, yC], [0.68, W * 0.56, yC + 48], [0.76, W * 0.68, yC + 74], [0.84, g3, yP - 6]]]);
      [[xa, w1, -1, 1], [xb, w2, 1, 2]].forEach(function(z){ A.push(["O", z[3], [[0, z[0], yR - 6], [0.08, z[1], yR - 6], [0.18, z[1], yC - 8], [0.25, z[1], yC - 8], [0.36, z[1], yC + 60], [0.48, g2 + z[2] * 25 * u, yP]]]); [-1, 1].forEach(function(s){ var j = (z[3] - 1) * 2 + (s + 1) / 2, st = [W * 0.60 + j * W * 0.082, yC + (j % 2 ? 14 : -14)], fi = j === 0 ? [g1 + 38 * u, yP] : j === 1 ? [g1 - 70 * u, yP - 19 * u] : [g3 + (j === 2 ? -hx : hx), yP - 6 + hy]; A.push(["H", -1, [[0, z[0] + s * hx, yR - 6 + hy], [0.08, z[1] + s * hx, yR - 6 + hy], [0.18, z[1] + s * hx, yC - 8 + hy], [0.35, z[1] + s * hx, yC - 8 + hy], [0.44, st[0], st[1]], [0.70, st[0], st[1]]].concat(j === 1 ? [[0.85, g1 - 20 * u, yP - 58 * u]] : j > 1 ? [[0.85, g3 + (j === 2 ? -46 : mob ? 34 : 46) * u, yP - 16]] : [], [[0.92, fi[0], fi[1]]])]); }); });
      var P0 = A.map(function(a){ return chemin(a[2], q); }); G.at = A.map(function(a, i){ return [P0[i][0], P0[i][1], a[0] === "O" ? a[1] : -1]; });
      /* ordre : 0 C, 1 Oa, 2 Ob, 3 O1, 4-5 H, 6 O2, 7-8 H */
      function lien(a, b, al, dbl){ if (al <= 0.01) return; var x1 = P0[a], x2 = P0[b], L = Math.hypot(x2[0] - x1[0], x2[1] - x1[1]) || 1, nx = -(x2[1] - x1[1]) / L * 3.6, ny = (x2[0] - x1[0]) / L * 3.6; ctx.save(); ctx.globalAlpha *= al; if (dbl) [-1, 1].forEach(function(s){ M.line(ctx, [[x1[0] + nx * s, x1[1] + ny * s], [x2[0] + nx * s, x2[1] + ny * s]], "EN", 1.9); }); else M.line(ctx, [x1, x2], "EN", 2.2); ctx.restore(); }
      D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.pale(ctx, "GR", 0.5).slice(1); ctx.lineWidth = 1.1; ctx.setLineDash([3, 4]); A.forEach(function(a, i){ var L = a[2], rr = (a[0] === "H" ? 13 : 20) * u - 1; [L[0], L[L.length - 1]].forEach(function(z){ if (Math.hypot(z[1] - P0[i][0], z[2] - P0[i][1]) < 6) return; ctx.beginPath(); ctx.arc(z[1], z[2], rr, 0, 6.2832); ctx.stroke(); }); }); ctx.restore(); });
      /* avancement : flèche et point */
      var jx0 = W * 0.34, jx1 = W * 0.66, jy = yC + 72; G.J = [jx0, jx1, jy]; M.fl(ctx, jx0, jy, jx1 + 16, jy, "GR", 1.6, 9); M.line(ctx, [[jx0, jy], [D.lerp(jx0, jx1, q), jy]], "EN", 3); if (on) M.pt(ctx, D.lerp(jx0, jx1, q), jy, "EN", 5); else M.poi(ctx, D.lerp(jx0, jx1, q), jy, "EN", 7.5, drag || !allume ? null : T0); ctx.save(); ctx.globalAlpha *= Math.max(1 - D.u(q, 0.62, 0.65), D.u(q, 0.86, 0.90)); M.T(ctx, "avancement", jx0 - (on ? 12 : 16), jy, {s:mob ? 14 : 15.5, st:"i", c:"GR", a:"right"}); ctx.restore();
      var b1 = 1 - D.u(q, 0.18, 0.25), b2 = 1 - D.u(q, 0.55, 0.64), b3 = D.u(q, 0.45, 0.5), b4 = D.u(q, 0.86, 0.93); lien(0, 1, b2, 1); lien(0, 2, b2, 1); lien(3, 4, b1); lien(3, 5, b1); lien(6, 7, b1); lien(6, 8, b1); lien(3, 6, b3, 1); lien(0, 1, b4); lien(0, 4, b4); lien(1, 5, b4); lien(2, 7, b4); lien(2, 8, b4);
      if (b4 > 0){ ctx.save(); ctx.globalAlpha *= b4; M.line(ctx, [[g1, yP - 21 * u], [g1, yP - 43 * u]], "EN", 2, [5, 4]); M.line(ctx, [[g1, yP + 21 * u], [g1, yP + 43 * u]], "EN", 2, [5, 4]); ctx.restore(); }
      A.forEach(function(a, i){ var z = P0[i], r = (a[0] === "H" ? 13 : 20) * u, m = a[0] === "O" && mk[a[1]], col = a[0] === "O" ? (m ? "RO" : a[1] ? "BL" : "OR") : "EN"; M.cercle(ctx, z[0], z[1], r, col, a[0] === "H" ? 1.6 : 2.4, m ? "RO" : true); M.T(ctx, (m ? "^{18}" : "") + a[0], z[0] - (m ? 1.5 : 0), z[1], {s:a[0] === "H" ? Math.max(14, 16 * u) : m ? 19 * u : 23 * u, c:m ? "FD" : col, a:"center", st:"b"}); if (!on && !eau2 && !mk[0] && q === 0 && a[0] === "O") D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, "RO"); var w = (T0 * 0.8) % 1; ctx.globalAlpha *= 0.5 * (1 - w); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(z[0], z[1], r + 2 + 8 * w, 0, 6.2832); ctx.stroke(); ctx.restore(); }); });
      /* deuxième ligne : elle prend ses couleurs quand les atomes arrivent */
      function terme(L, x, al, nom, pct, vu, mx){ var d; ctx.save(); ctx.globalAlpha *= 0.34 + 0.66 * al; d = M.eq(ctx, al > 0.5 ? L : L.map(function(z){ return Array.isArray(z) ? [z[0].replace("^{18}", ""), "EN"] : z; }), x, 536, {s:se * 0.94, mx:mx}); M.T(ctx, nom, x, 502, {s:mob ? 14.5 : 16, st:"i", c:"GR", a:"center"}); ctx.restore(); BO.push([x - d.w / 2, x + d.w / 2]); if (vu) M.T(ctx, pct + " % d'^{18}O", x, 567, {s:mob ? 14.5 : 16, c:pct ? "RO" : "GR", a:"center"}); }
      var vu = eau2 || mk[0], BO = []; terme(["C_{6}H_{12}", [pre(mk[0]) + "O_{6}", cO(mk[0], "OR")]], gt, b4, mob ? "1/6 de glucose" : "un sixième de glucose", pg, vu && fin, mob ? 106 : 150); terme(["6 ", [pre(eau2 === 2) + "O_{2}", cO(eau2 === 2, "BL")]], g2, b3, "dioxygène", po, vu && fO); terme(["6 H_{2}", [pre(mk[0]) + "O", cO(mk[0], "OR")]], g3, b4, "eau", pg, vu && fin, mob ? 80 : 150);
      [0, 1].forEach(function(i){ M.eq(ctx, ["+"], (BO[i][1] + BO[i + 1][0]) / 2, 536, {s:se * 0.8, c:b4 > 0.5 ? "EN" : "GR"}); });
      M.leg(ctx, W, H - 24, [["O de l'eau", "BL"], ["O du CO_{2}", "OR"], ["^{18}O : oxygène marqué", "RO"]], mob ? 14.5 : 16); V.end();
      ro.set(0, (fO ? po : 0) + " %"); ro.set(1, (fin ? pg : 0) + " %"); ro.set(2, (fin ? pg : 0) + " %"); ro.set(3, "6 · 24 · 24");
      nt(!allume ? "Sans lumière, pas de photolyse de l'eau ni de fabrication de glucose : les réactifs restent tels quels." : !fin ? "Avancement " + D.fx(q * 100, 0) + " % : l'eau est cassée d'abord et le O₂ part ; le CO₂ est ensuite transformé en glucose avec les H venus de l'eau." : "Bilan complet, six fois le dessin : 6 C, 24 H et 24 O de chaque côté." + (vu ? " L'¹⁸O de l'eau va dans O₂, celui du CO₂ dans le glucose et l'eau reformée." : " Marque une molécule pour suivre son oxygène."), !allume ? "warn" : fin ? "ok" : ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && light.value){ p = Math.min(1, p + dt / 5.5); av.set(p * 100); if (p >= 1) run = false; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c05-bilan> */

SFA.sim({
  id:"b4-c05-spectre", ch:"c05", tag:"Classique · Engelmann",
  titre:"Spectre d'absorption et expérience d'Engelmann",
  resume:"Quelles couleurs absorbent les pigments ? Les bactéries d'Engelmann se rassemblent là où l'O₂ est produit.",
  but:"Active ou retire des pigments et déplace la longueur d'onde : lis l'absorption et regarde où se concentrent les bactéries sous le spectre.",
  aRetenir:"Les chlorophylles absorbent surtout le bleu-violet (≈ 430-450 nm) et le rouge (≈ 640-680 nm) ; les caroténoïdes complètent dans le bleu-vert. Le vert est peu absorbé, il est réfléchi : c'est pourquoi les feuilles sont vertes. Le spectre d'action de la photosynthèse ressemble au spectre d'absorption.",
  piege:"Les courbes sont schématiques (valeurs arrondies d'après l'allure connue des pigments). Le vert est un peu absorbé quand même : une feuille ne réfléchit pas 100 % du vert.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.95});
    var lam = k.slider("Longueur d'onde λ", 400, 700, 5, 450, "nm");
    var pa = k.toggle("Chlorophylle a", true), pb = k.toggle("Chlorophylle b", true), pc = k.toggle("Caroténoïdes", true);
    var ro = k.readouts(["Couleur", "Absorbé à λ", "Pigment dominant", "Photosynthèse relative"]);
    var nt = k.note("", "");
    function g(x, mu, sg, a){ return a * Math.exp(-Math.pow((x - mu) / sg, 2) / 2); }
    function A(x){ return {a:g(x, 430, 12, 0.95) + g(x, 662, 13, 0.8) + g(x, 410, 10, 0.4), b:g(x, 453, 13, 0.75) + g(x, 642, 12, 0.6), c:g(x, 450, 18, 0.55) + g(x, 480, 16, 0.55)}; }
    function tot(x){ var p = A(x), s = (pa.value ? p.a : 0) + (pb.value ? p.b : 0) + (pc.value ? p.c : 0); return (pa.value || pb.value || pc.value) ? 1 - Math.exp(-1.6 * (s + 0.04)) : 0; }
    function rgb(l){
      var r = 0, g2 = 0, b = 0;
      if (l < 440){ r = -(l - 440) / 60; b = 1; } else if (l < 490){ g2 = (l - 440) / 50; b = 1; } else if (l < 510){ g2 = 1; b = -(l - 510) / 20; } else if (l < 580){ r = (l - 510) / 70; g2 = 1; } else if (l < 645){ r = 1; g2 = -(l - 645) / 65; } else r = 1;
      var f = l < 420 ? 0.4 + 0.6 * (l - 400) / 20 : l > 680 ? 0.4 + 0.6 * (700 - l) / 20 : 1;
      return "rgb(" + Math.round(255 * r * f) + "," + Math.round(255 * g2 * f) + "," + Math.round(255 * b * f) + ")";
    }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, L0 = 40, R0 = W - 14, sy = 24, sh = 56;
      function PX(l){ return L0 + (l - 400) / 300 * (R0 - L0); }
      for (var x = L0; x < R0; x += 2){ ctx.fillStyle = rgb(400 + (x - L0) / (R0 - L0) * 300); ctx.fillRect(x, sy, 2, sh); }
      var r = B4.rng(11), cnt = 0, tries = 0;
      ctx.fillStyle = "rgba(15,27,45,.8)";
      while (cnt < 260 && tries < 6000){ tries++; var l = 400 + r() * 300, y = sy + 4 + r() * (sh - 8); if (r() < tot(l) * tot(l)){ cnt++; ctx.beginPath(); ctx.arc(PX(l), y, 2.2, 0, 6.3); ctx.fill(); } }
      B4.txt(c, "Bactéries d'Engelmann : elles vont où l'O₂ se forme", L0, 12, B4.pal.ink, 11, "left");
      var ax = S.draw.axes(c, {x0:400, x1:700, y0:0, y1:1, xl:"λ (nm)", stepX:50, stepY:0.25, t:sy + sh + 24, l:L0, r:14});
      if (pa.value) S.draw.fn(c, ax, function(x){ return A(x).a; }, B4.pal.green, 2.4);
      if (pb.value) S.draw.fn(c, ax, function(x){ return A(x).b; }, B4.pal.teal, 2.4);
      if (pc.value) S.draw.fn(c, ax, function(x){ return A(x).c; }, B4.pal.amber, 2.4);
      S.draw.fn(c, ax, tot, B4.pal.ink, 2.2, [6, 4]);
      B4.txt(c, "chlorophylle a", ax.X(555), ax.Y(0.9), B4.pal.green, 12); B4.txt(c, "chlorophylle b", ax.X(555), ax.Y(0.75), B4.pal.teal, 12); B4.txt(c, "caroténoïdes", ax.X(555), ax.Y(0.6), B4.pal.amber, 12); B4.txt(c, "tirets : feuille", ax.X(555), ax.Y(0.45), B4.pal.ink, 12);
      var xm = ax.X(lam.value); S.draw.line(c, xm, ax.T, xm, ax.B, B4.pal.red, 2.4);
      var L1 = lam.value, p = A(L1), t = tot(L1);
      var best = [["chlorophylle a", pa.value ? p.a : 0], ["chlorophylle b", pb.value ? p.b : 0], ["caroténoïdes", pc.value ? p.c : 0]].sort(function(a, b){ return b[1] - a[1]; })[0];
      var names = L1 < 450 ? "violet" : L1 < 495 ? "bleu" : L1 < 570 ? "vert" : L1 < 590 ? "jaune" : L1 < 620 ? "orange" : "rouge";
      ro.set(0, names); ro.set(1, S.fmt(t * 100, 0) + " %"); ro.set(2, best[1] < 0.05 ? "aucun (lumière peu absorbée)" : best[0]);
      var mx = 0; for (var q = 400; q <= 700; q++) mx = Math.max(mx, tot(q)); ro.set(3, mx > 0 ? S.fmt(t / mx * 100, 0) + " %" : "0 %");
      nt.set(!(pa.value || pb.value || pc.value) ? "Sans pigment, la feuille n'absorbe presque rien : plus de photosynthèse, les bactéries se dispersent." : t < 0.3 ? "Lumière " + names + " peu absorbée : elle est surtout réfléchie ou transmise, la photosynthèse est faible. Les bactéries y sont rares." : "Lumière " + names + " bien absorbée : forte photosynthèse, beaucoup de bactéries attirées par l'O₂ dégagé.", t < 0.3 ? "warn" : "ok");
    });
  }
});

SFA.sim({
  id:"b4-c05-facteurs", ch:"c05", tag:"Classique · facteur limitant",
  titre:"Lumière, CO₂, température : qui limite la photosynthèse ?",
  resume:"L'expérience de l'élodée : rapproche la lampe, ajoute du CO₂, chauffe l'eau et compte les bulles d'O₂. La courbe montre compensation, saturation et facteur limitant.",
  but:"Glisse la lampe le long du banc (ou règle la distance), le CO₂ dissous et la température. Compte les bulles qui montent dans le tube : le point rouge suit sur la courbe échange net d'O₂ / lumière. Relève les défis.",
  aRetenir:"Le bilan net d'O₂ = photosynthèse − respiration. Au point de compensation, ils s'équilibrent (aucune bulle) ; au-dessus la plante dégage de l'O₂. La lumière reçue baisse vite avec la distance (÷ 4 quand la distance double). À forte lumière, la courbe sature : un autre facteur (CO₂, température) devient limitant. Dans l'obscurité, la plante respire : elle consomme de l'O₂.",
  piege:"Une plante respire aussi le jour ; le jour, la photosynthèse la masque. Modèle simplifié : valeurs en µmol d'O₂ par m² et par seconde, d'allure réaliste mais illustratives ; on suppose que toutes les bulles sont de l'O₂ de même taille.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.2}); B4.adapt(c, 1.25, 0.95, 480);
    var dist = k.slider("Distance lampe – élodée", 10, 60, 1, 15, "cm");
    var CO = k.slider("CO₂ disponible (hydrogénocarbonate ajouté)", 0.01, 0.15, 0.01, 0.04, "% équiv. air");
    var T = k.slider("Température de l'eau", 0, 45, 1, 25, "°C");
    var on = k.toggle("Lampe allumée", true);
    var ro = k.readouts(["Lumière reçue", "Photosynthèse − respiration", "Bulles d'O₂ par minute", "Facteur le plus limitant"]);
    var nt = k.note("", ""), nd = k.note("", "");
    var IK = 25;
    function fT(t){ return t < 28 ? Math.exp(-Math.pow((t - 28) / 14, 2)) : Math.exp(-Math.pow((t - 28) / 9, 2)); }
    function Pm(co, t){ return 30 * co / (co + 0.04) * fT(t); }
    function Ph(i, co, t){ return Pm(co, t) * i / (i + IK); }
    function R(t){ return 2 * Math.pow(2, (t - 20) / 10); }
    function net(i, co, t){ return Ph(i, co, t) - R(t); }
    function I(){ return on.value ? Math.min(100, 100 * Math.pow(10 / dist.value, 2)) : 0; }
    var st = {bub:[], gas:0, acc:0, t:0, drag:null, geo:{}, defi:null, score:0, tot:0}, rr = B4.rng(3);
    var DEF = [
      function(){ return {txt:"Fais dégager au moins 30 bulles par minute.", ok:function(n){ return n.bpm >= 30; }}; },
      function(){ CO.set(0.04); T.set(20); return {txt:"À 0,04 % de CO₂ et 20 °C, place la lampe au point de compensation (plus aucune bulle, échange net entre −0,3 et +0,3).", ok:function(n){ return Math.abs(n.net) <= 0.3 && Math.abs(CO.value - 0.04) < 1e-6 && T.value === 20; }}; },
      function(){ return {txt:"Calcule puis règle : à quelle distance la plante reçoit-elle 25 % de la lumière reçue à 10 cm ?", ok:function(n){ return dist.value === 20; }, sol:"20 cm : distance × 2 → lumière ÷ 4"}; },
      function(){ dist.set(10); T.set(25); CO.set(0.01); return {txt:"Lampe à 10 cm, 25 °C, CO₂ très bas : trouve le facteur limitant et double le nombre de bulles sans bouger la lampe.", base:null, ok:function(n){ if (this.base === null) this.base = n.bpm; return dist.value === 10 && n.bpm >= 2 * this.base && this.base > 0; }}; }
    ];
    k.button("Défi suivant", function(){ st.defi = DEF[Math.floor(Math.random() * DEF.length)](); st.defi.done = false; st.tot++; }, true);
    k.button("Vider le tube", function(){ st.gas = 0; });
    var lp = k.loop(function(dt){
      st.t += dt; var n = net(I(), CO.value, T.value), bpm = Math.max(0, n) * 3;
      st.acc += bpm / 60 * dt * 6;           /* 1 s affichée = 6 s d'expérience */
      while (st.acc >= 1){ st.acc -= 1; st.bub.push({x:(rr() - 0.5) * 6, y:0, v:0.55 + rr() * 0.25, r:2.4 + rr() * 1.2}); }
      st.bub.forEach(function(b){ b.y += b.v * dt; }); st.bub = st.bub.filter(function(b){ if (b.y >= 1){ st.gas = Math.min(1, st.gas + 0.004); return false; } return true; });
      k.redraw();
    });
    lp.play();
    c.pointer(function(type, p){
      var g = st.geo;
      if (type === "down") st.drag = g.lamp && Math.abs(p.y - g.lamp.y) < 40 && p.x < g.bx ? "lamp" : null;
      if ((type === "down" || type === "drag") && st.drag === "lamp"){ var d = Math.round((g.bx - p.x) / g.ppc); dist.set(Math.max(10, Math.min(60, d))); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    c.cv.style.touchAction = "pan-y";
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 480, sh = H * 0.52, fs = wide ? 10.5 : 9.5;
      var i = I(), ph = Ph(i, CO.value, T.value), r = R(T.value), n = ph - r, bpm = Math.max(0, n) * 3;
      /* banc d'optique */
      var bw = Math.min(150, W * 0.3), bx = W - bw - 16, by0 = sh * 0.12, by1 = sh * 0.92, ppc = (bx - 40) / 60;
      st.geo = {bx:bx, ppc:ppc};
      var rail = sh * 0.55; S.draw.line(c, 10, rail + 26, bx, rail + 26, "#8a95a3", 3);
      for (var q = 0; q <= 60; q += 10){ var xq = bx - q * ppc; S.draw.line(c, xq, rail + 22, xq, rail + 30, "#8a95a3", 1.5); if (q >= 10) S.draw.text(c, q + "", xq, rail + 39, {size:9, color:"#5f6b7a"}); }
      S.draw.text(c, "cm", 14, rail + 39, {size:9, color:"#5f6b7a", align:"left"});
      /* lampe */
      var lx = bx - dist.value * ppc, ly = rail; st.geo.lamp = {x:lx, y:ly};
      if (on.value){ var gr = ctx.createLinearGradient(lx, 0, bx, 0); gr.addColorStop(0, "rgba(255,226,120,.55)"); gr.addColorStop(1, "rgba(255,226,120," + (0.08 + 0.4 * i / 100) + ")"); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(lx + 8, ly - 10); ctx.lineTo(bx + 10, ly - 46); ctx.lineTo(bx + 10, ly + 30); ctx.lineTo(lx + 8, ly + 10); ctx.closePath(); ctx.fill(); S.draw.glow(c, lx + 10, ly, 30, P.yellow, 0.8); }
      S.draw.line(c, lx - 6, ly + 6, lx - 6, rail + 24, "#3d4f6b", 3);
      ctx.beginPath(); ctx.moveTo(lx - 14, ly - 14); ctx.lineTo(lx + 6, ly - 10); ctx.lineTo(lx + 6, ly + 10); ctx.lineTo(lx - 14, ly + 14); ctx.closePath(); ctx.fillStyle = st.drag === "lamp" ? P.red : "#3d4f6b"; ctx.fill();
      ctx.beginPath(); ctx.arc(lx + 8, ly, 7, -1.5708, 1.5708); ctx.fillStyle = on.value ? "#ffe08a" : "#c9ced6"; ctx.fill();
      S.draw.label(c, "lampe ↔ glisse", lx, ly - 26, {color:st.drag === "lamp" ? P.red : P.ink, size:fs - 0.5});
      /* bécher */
      var top = by0 + 6, wy = top + (by1 - top) * 0.12;
      var tint = Math.min(1, (CO.value - 0.01) / 0.14);
      ctx.fillStyle = "rgba(" + Math.round(205 - 30 * tint) + "," + Math.round(232 - 10 * tint) + ",245,.75)"; ctx.fillRect(bx, wy, bw, by1 - wy);
      ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(bx, top); ctx.lineTo(bx, by1); ctx.lineTo(bx + bw, by1); ctx.lineTo(bx + bw, top); ctx.stroke();
      /* entonnoir + tube à essai */
      var fx = bx + bw * 0.5, fy = by1 - (by1 - wy) * 0.42, tw = 16, ty0 = by0 - 4, ty1 = fy - 22;
      ctx.beginPath(); ctx.moveTo(fx - bw * 0.38, by1 - 6); ctx.lineTo(fx - tw / 2 + 2, fy); ctx.lineTo(fx - tw / 2 + 2, ty1 + 6); ctx.moveTo(fx + bw * 0.38, by1 - 6); ctx.lineTo(fx + tw / 2 - 2, fy); ctx.lineTo(fx + tw / 2 - 2, ty1 + 6); ctx.strokeStyle = "rgba(90,105,125,.7)"; ctx.lineWidth = 2; ctx.stroke();
      S.draw.rrect(c, fx - tw / 2, ty0, tw, ty1 - ty0 + 10, 7); ctx.fillStyle = "rgba(205,232,245,.85)"; ctx.fill(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.5; ctx.stroke();
      var gh = (ty1 - ty0) * st.gas; if (gh > 0){ S.draw.rrect(c, fx - tw / 2 + 2, ty0 + 2, tw - 4, gh, 5); ctx.fillStyle = "#ffffff"; ctx.fill(); }
      S.draw.label(c, "O₂", fx + tw / 2 + 12, ty0 + 8, {color:P.blue, size:fs});
      /* élodée */
      var ex = fx, ey = by1 - 6;
      ctx.save(); ctx.strokeStyle = "#2f7a3b"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.quadraticCurveTo(ex + 6, (ey + fy) / 2 + 10, ex, fy + 6); ctx.stroke(); ctx.restore();
      for (q = 0; q < 9; q++){ var sy = ey - 6 - q * (ey - fy - 10) / 9, side = q % 2 ? 1 : -1; ctx.save(); ctx.translate(ex + Math.sin(q) * 2, sy); ctx.rotate(side * 0.9); ctx.beginPath(); ctx.ellipse(side * 7, 0, 8, 2.8, 0, 0, 6.2832); ctx.fillStyle = on.value ? "#4caf5a" : "#6b8f6e"; ctx.fill(); ctx.restore(); }
      /* bulles */
      st.bub.forEach(function(b){ var y = fy + 4 - b.y * (fy + 4 - ty0 - (ty1 - ty0) * st.gas - 4), x = fx + b.x * (1 - b.y * 0.6); B4.ell(c, x, y, b.r, b.r, "rgba(255,255,255,.9)", "#5a87b5", 1); });
      /* thermomètre */
      var thx = bx + bw - 12, th0 = wy + 4, th1 = by1 - 10, tf = T.value / 45, tc = T.value > 35 ? P.red : T.value < 10 ? P.blue : P.green;
      S.draw.rrect(c, thx - 4, th0, 8, th1 - th0, 4); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1; ctx.stroke();
      S.draw.rrect(c, thx - 2, th1 - (th1 - th0) * tf, 4, (th1 - th0) * tf, 2); ctx.fillStyle = tc; ctx.fill(); S.draw.dot(c, thx, th1 + 3, 5, tc);
      S.draw.label(c, S.fmt(T.value, 0) + " °C", thx - 4, th0 - 10, {color:tc, size:fs - 0.5});
      /* compteur */
      S.draw.display(c, S.fmt(bpm, 0), 56, 30, {w:84, h:44, caption:"bulles / min", size:18});
      S.draw.label(c, "lumière " + S.fmt(i, 0) + " %", 56, 66, {color:"#8a6d1a", size:fs});
      /* courbe */
      var yl1 = Math.ceil((Math.max(net(100, CO.value, T.value), net(100, 0.04, 20), 4) + 2) / 4) * 4, yl0 = -Math.max(4, Math.ceil(r + 1));
      var ax = S.draw.axes(c, {x0:0, x1:100, y0:yl0, y1:yl1, yl:"échange net d'O₂", stepX:20, t:sh + 26, l:40, b:30});
      S.draw.text(c, "lumière reçue (%) →", ax.R, ax.B + 22, {size:10, color:"#2c3a4e", align:"right"});
      S.draw.fn(c, ax, function(x){ return net(x, 0.04, 20); }, "#b8c0cc", 2, [5, 4]);
      S.draw.area(c, ax, function(x){ return net(x, CO.value, T.value); }, 0, 100, P.green, 0.08);
      S.draw.fn(c, ax, function(x){ return net(x, CO.value, T.value); }, P.green, 3);
      S.draw.text(c, "tirets : 0,04 % CO₂, 20 °C", ax.R - 4, ax.B - 10, {size:9, color:"#8a95a3", align:"right"});
      var pm = Pm(CO.value, T.value);
      if (pm > r){ var ic = r * IK / (pm - r); if (ic <= 100){ S.draw.dot(c, ax.X(ic), ax.Y(0), 5.5, P.amber); S.draw.label(c, "compensation " + S.fmt(ic, 0) + " %", ax.X(ic) + 8, ax.Y(0) - 12, {color:P.amber, size:9.5, align:"left"}); } }
      S.draw.line(c, ax.X(i), ax.Y(0), ax.X(i), ax.Y(n), P.red, 1.5, [3, 3]); S.draw.dot(c, ax.X(i), ax.Y(n), 7.5, P.red);
      var sat = pm - r; S.draw.line(c, ax.L, ax.Y(sat), ax.R, ax.Y(sat), "rgba(36,119,90,.45)", 1.2, [2, 4]); S.draw.text(c, "plafond " + S.fmt(sat, 1), ax.R - 4, ax.Y(sat) - 8, {size:9, color:P.green, align:"right"});
      /* facteur limitant : plus grand gain en améliorant un seul facteur */
      var g1 = net(Math.min(100, i * 2 + 5), CO.value, T.value) - n, g2 = net(i, Math.min(0.15, CO.value * 2), T.value) - n, g3 = net(i, CO.value, 28) - n;
      var best = [["la lumière", g1], ["le CO₂", g2], ["la température", g3]].sort(function(a, b){ return b[1] - a[1]; })[0];
      ro.set(0, S.fmt(i, 0) + " %" + (on.value ? "" : " (éteinte)")); ro.set(1, (n >= 0 ? "+" : "") + S.fmt(n, 1)); ro.set(2, S.fmt(bpm, 0)); ro.set(3, best[1] < 0.4 ? "aucun net" : best[0].replace("la ", "").replace("le ", ""));
      var msg = n < -0.3 ? "Bilan négatif : la respiration (" + S.fmt(r, 1) + ") l'emporte sur la photosynthèse (" + S.fmt(ph, 1) + ") ; aucune bulle, la plante consomme de l'O₂." : n <= 0.3 ? "Point de compensation : photosynthèse = respiration, plus de bulles." : "La plante dégage de l'O₂ : " + S.fmt(bpm, 0) + " bulles par minute.";
      msg += " À " + dist.value + " cm, la plante reçoit (10 ÷ " + dist.value + ")² = " + S.fmt(i, 0) + " % de la lumière reçue à 10 cm.";
      if (best[1] >= 0.4) msg += " Facteur le plus limitant : <b>" + best[0] + "</b>.";
      nt.set(msg, n > 0.3 ? "ok" : "warn");
      if (st.defi){ if (!st.defi.done && st.defi.ok({bpm:bpm, net:n})){ st.defi.done = true; st.score++; }
        nd.set("<b>Défi " + st.tot + ".</b> " + st.defi.txt + (st.defi.done ? " <b>Réussi !</b>" + (st.defi.sol ? " (" + st.defi.sol + ")" : "") : "") + " Score : " + st.score + " / " + st.tot + ".", st.defi.done ? "ok" : "warn"); }
      else nd.set("Clique « Défi suivant » pour un objectif chiffré.", "");
    });
  }
});

SFA.sim({
  id:"b4-c05-phases", ch:"c05", tag:"Chloroplaste animé · modèle",
  titre:"Phase lumineuse et cycle de Calvin : qui travaille quand ?",
  resume:"Dans un chloroplaste vivant, la lumière charge une réserve d'ATP et de NADPH que le cycle de Calvin consomme. Coupe la lumière ou le CO₂.",
  but:"Pendant que la simulation tourne, règle la lumière et le CO₂ : suis les jetons d'énergie, la réserve, l'O₂ dégagé et le sucre fabriqué.",
  aRetenir:"Phase lumineuse (thylacoïdes) : lumière → photolyse de l'eau, libération d'O₂, production d'ATP et de NADPH. Cycle de Calvin (stroma) : le CO₂ est fixé puis transformé en sucre en utilisant cet ATP et ce NADPH. Les deux phases s'enchaînent : sans lumière, le cycle s'arrête quand les réserves sont épuisées ; sans CO₂, les réserves se remplissent et la phase lumineuse se bloque.",
  piege:"La « phase sombre » n'a pas lieu dans le noir : elle ne demande pas la lumière directement, mais dépend de ce qu'elle produit. Modèle qualitatif en unités arbitraires.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.16});
    var L = k.slider("Lumière", 0, 100, 5, 100, "%");
    var CO = k.slider("CO₂ disponible", 0, 100, 5, 100, "%");
    var ro = k.readouts(["Réserve ATP + NADPH", "Débit d'O₂", "Débit de fixation du CO₂", "Sucre fabriqué"]);
    var nt = k.note("", "");
    var st = {t:0, P:60, sug:0, h:[], parts:[], acc:0, sa:0}, W0 = 150, rr = B4.rng(5);
    function rates(){ var Lg = L.value / 100, C = CO.value / 100, prod = 8 * Lg * (1 - st.P / 100), cons = 4 * C * st.P / (st.P + 15); return {prod:prod, cons:cons}; }
    function add(k2, a, b, life, extra){ var o = {k:k2, a:a, b:b, t:0, life:life}; if (extra) for (var q in extra) o[q] = extra[q]; st.parts.push(o); }
    var lp = k.loop(function(dt){
      var r = rates();
      for (var s = 0; s < 5; s++){ r = rates(); var h = dt / 5; st.P = Math.max(0, Math.min(100, st.P + (r.prod - r.cons) * h)); st.sug += r.cons * h / 10; }
      st.t += dt; st.acc += dt; if (st.acc >= 0.5){ st.acc = 0; var r2 = rates(); st.h.push([st.t, st.P, r2.prod * 0.6 * 10, r2.cons * 10]); if (st.h.length > 2 * W0) st.h.shift(); }
      /* génération de particules (positions relatives à la scène) */
      function chance(rate){ return rr() < rate * dt; }
      if (chance(L.value / 100 * 4)) add("ph", [0.06 + rr() * 0.05, 0.08], [0.1 + rr() * 0.24, 0.5], 0.9);
      if (chance(r.prod * 0.9)){ add("o2", [0.1 + rr() * 0.24, 0.45], [0.02 + rr() * 0.3, -0.12], 1.6); add("tok", [0.3, 0.55 + rr() * 0.1], [0.47, 0.8 - rr() * 0.3], 1.0); }
      if (chance(r.cons * 1.6)){ add("tok2", [0.47, 0.7 - rr() * 0.3], [0.7, 0.58], 0.9); add("adp", [0.7, 0.58], [0.25, 0.9], 1.6); }
      if (chance(CO.value / 100 * (r.cons / 4) * 5)) add("co2", [0.92, -0.05], [0.76, 0.5], 1.1);
      if (st.sa >= 1){ st.sa -= 1; add("sug", [0.8, 0.66], [0.96, 1.05], 1.4); }
      st.sa += r.cons * dt * 0.35;
      st.parts.forEach(function(p){ p.t += dt; }); st.parts = st.parts.filter(function(p){ return p.t < p.life; });
      k.redraw();
    });
    lp.play();
    k.button("Éteindre la lumière", function(){ L.set(0); }, true);
    k.button("Rallumer", function(){ L.set(100); });
    k.button("Retirer le CO₂", function(){ CO.set(0); });
    k.button("Remettre le CO₂", function(){ CO.set(100); });
    k.button("↺ Recommencer", function(){ st.t = 0; st.P = 60; st.sug = 0; st.h = []; st.parts = []; });
    function ease(x){ return x * x * (3 - 2 * x); }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, r = rates(), hs = H * 0.52;
      function X(u){ return u * W; } function Y(v){ return v * hs; }
      /* chloroplaste */
      S.draw.rrect(c, 6, Y(0.16), W - 12, hs * 0.82, 30); var eg = ctx.createLinearGradient(0, 0, W, hs); eg.addColorStop(0, "#e2f5e6"); eg.addColorStop(1, "#cfeed9"); ctx.fillStyle = eg; ctx.fill(); ctx.strokeStyle = "#2f8a5e"; ctx.lineWidth = 3; ctx.stroke();
      S.draw.rrect(c, 12, Y(0.16) + 6, W - 24, hs * 0.82 - 12, 24); ctx.strokeStyle = "rgba(47,138,94,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
      /* soleil */
      var sl = L.value / 100; S.draw.glow(c, 26, 20, 34, P.yellow, 0.25 + 0.6 * sl); ctx.beginPath(); ctx.arc(26, 20, 11, 0, 6.2832); ctx.fillStyle = sl > 0 ? "#f4c542" : "#c9ced6"; ctx.fill();
      /* grana */
      for (var s = 0; s < 3; s++){ for (var j = 0; j < 4; j++){ S.draw.rrect(c, X(0.1 + s * 0.11) - 15, Y(0.5) + j * 9, 30, 6.5, 3); ctx.fillStyle = "#3f9d62"; ctx.fill(); ctx.strokeStyle = "#1f6b43"; ctx.lineWidth = 1; ctx.stroke(); } }
      S.draw.label(c, "Thylacoïdes", X(0.22), Y(0.4), {color:"#1f6b43", size:10});
      /* réserve */
      var tx = X(0.455), tw = 20, ty0 = Y(0.34), th = Y(0.5);
      S.draw.rrect(c, tx, ty0, tw, th, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = P.violet; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); S.draw.rrect(c, tx, ty0, tw, th, 7); ctx.clip(); var lvl = th * st.P / 100; var tg = ctx.createLinearGradient(0, ty0 + th - lvl, 0, ty0 + th); tg.addColorStop(0, "#ffd45e"); tg.addColorStop(1, "#c8a2ec"); ctx.fillStyle = tg; ctx.fillRect(tx, ty0 + th - lvl, tw, lvl); ctx.restore();
      S.draw.label(c, "réserve", tx + tw / 2, ty0 - 9, {color:P.violet, size:10}); S.draw.text(c, "ATP + NADPH", tx + tw / 2, ty0 + th + 11, {size:9, color:P.violet});
      /* Calvin */
      var ccx = X(0.74), ccy = Y(0.62), cr = Math.min(W * 0.1, hs * 0.2); ctx.save(); ctx.lineWidth = 6; ctx.strokeStyle = "rgba(36,119,90,.25)"; ctx.beginPath(); ctx.arc(ccx, ccy, cr, 0, 6.2832); ctx.stroke(); ctx.setLineDash([10, 8]); ctx.lineDashOffset = -st.t * r.cons * 14; ctx.strokeStyle = P.green; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ccx, ccy, cr, 0, 6.2832); ctx.stroke(); ctx.restore();
      S.draw.text(c, "cycle de", ccx, ccy - 6, {size:10, color:P.green}); S.draw.text(c, "Calvin", ccx, ccy + 6, {size:10, color:P.green}); S.draw.label(c, "Stroma", ccx, Y(0.34), {color:P.green, size:10});
      /* particules */
      st.parts.forEach(function(p){
        var u = ease(Math.min(1, p.t / p.life)), x = X(p.a[0] + (p.b[0] - p.a[0]) * u), y = Y(p.a[1] + (p.b[1] - p.a[1]) * u), al = p.t > p.life - 0.25 ? (p.life - p.t) / 0.25 : 1; ctx.save(); ctx.globalAlpha = Math.max(0, al);
        if (p.k === "ph"){ ctx.strokeStyle = "#f4c542"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x - 3, y - 4); ctx.lineTo(x + 3, y + 4); ctx.stroke(); }
        else if (p.k === "o2"){ ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 6.2832); ctx.fillStyle = "#5aa0e8"; ctx.fill(); S.draw.text(c, "O₂", x + 9, y - 3, {size:8, color:P.blue}); }
        else if (p.k === "tok" || p.k === "tok2"){ S.draw.glow(c, x, y, 9, P.yellow, 0.5); ctx.beginPath(); ctx.arc(x, y, 3.6, 0, 6.2832); ctx.fillStyle = p.k === "tok" ? "#f4c542" : "#d9a521"; ctx.fill(); }
        else if (p.k === "adp"){ ctx.beginPath(); ctx.arc(x, y, 2.8, 0, 6.2832); ctx.fillStyle = "#b9a0cf"; ctx.fill(); }
        else if (p.k === "co2"){ ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 6.2832); ctx.fillStyle = "#9aa4b2"; ctx.fill(); S.draw.text(c, "CO₂", x - 11, y - 2, {size:8, color:"#5f6b7a"}); }
        else if (p.k === "sug"){ ctx.beginPath(); for (var q = 0; q < 6; q++){ var a = q * Math.PI / 3; q ? ctx.lineTo(x + 6 * Math.cos(a), y + 6 * Math.sin(a)) : ctx.moveTo(x + 6 * Math.cos(a), y + 6 * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = "#f7dc7a"; ctx.fill(); ctx.strokeStyle = "#7a5b12"; ctx.lineWidth = 1; ctx.stroke(); }
        ctx.restore();
      });
      S.draw.text(c, "sucre →", W - 12, hs - 2, {size:10, color:"#8a6d1a", align:"right"});
      /* graphe */
      var ax = S.draw.axes(c, {x0:0, x1:W0, y0:0, y1:100, xl:"t (s, fenêtre glissante)", stepX:30, stepY:25, t:hs + 24, l:40});
      var t0 = Math.max(0, st.t - W0);
      var cols = [P.violet, P.green, P.acc], names = ["réserve ATP+NADPH", "débit d'O₂", "fixation du CO₂"];
      for (s = 0; s < 3; s++){
        ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); ctx.strokeStyle = cols[s]; ctx.lineWidth = 2.4; ctx.beginPath(); var first = true;
        st.h.forEach(function(p){ var x = ax.X(p[0] - t0), y = ax.Y(p[1 + s]); if (first){ ctx.moveTo(x, y); first = false; } else ctx.lineTo(x, y); }); ctx.stroke(); ctx.restore();
        S.draw.text(c, names[s], ax.L + 6, ax.T + 10 + s * 14, {size:11, color:cols[s], align:"left"});
      }
      ro.set(0, S.fmt(st.P, 0)); ro.set(1, S.fmt(r.prod * 6, 1)); ro.set(2, S.fmt(r.cons * 10, 1)); ro.set(3, S.fmt(st.sug, 1) + " u.a.");
      var msg;
      if (L.value === 0 && st.P > 5) msg = "Plus de lumière : plus d'O₂ ni de nouvel ATP/NADPH, mais le cycle de Calvin continue en puisant dans la réserve (" + S.fmt(st.P, 0) + ").";
      else if (L.value === 0) msg = "Réserve épuisée : le cycle de Calvin s'arrête. Il dépend des produits de la phase lumineuse.";
      else if (CO.value === 0) msg = "Sans CO₂, le cycle ne consomme plus ATP/NADPH : la réserve se remplit, la phase lumineuse se bloque (débit d'O₂ qui tombe).";
      else msg = "Régime établi : la phase lumineuse alimente le cycle de Calvin, qui fabrique du sucre.";
      nt.set(msg, L.value === 0 || CO.value === 0 ? "warn" : "ok");
    });
  }
});
