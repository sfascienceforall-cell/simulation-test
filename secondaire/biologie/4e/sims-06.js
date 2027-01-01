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
/* Biologie 4e · chapitre 6 · Respiration cellulaire et fermentation */
/* <v8 b4-c06-bilan> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : une cellule au trait, une arrivée de O₂ à glisser, l'équation du nombre d'ATP qui se complète et la barre qui suit */
var M = D.M, H = 620, TF = 25.2, YA = 166, CT = 192, CB = 428, YB = 454;
SFA.sim({
  id:"b4-c06-bilan", ch:"c06", tag:"Classique · bilan",
  titre:"Respiration ou fermentation : le bilan en ATP",
  resume:"Un glucose donne 30 ATP avec du dioxygène, et seulement 2 ATP sans : ferme l'arrivée de O₂ et regarde la barre.",
  but:"Glisse l'anneau bleu pour ouvrir ou fermer l'arrivée de O₂ : les moitiés de glucose vont dans la mitochondrie ou à la fermentation, et l'équation se recalcule. Change aussi le nombre de glucoses et le type de fermentation.",
  aRetenir:"Le glucose est d'abord coupé en deux dans le cytoplasme : 2 ATP nets, avec ou sans dioxygène. Avec dioxygène, la mitochondrie finit de dégrader les deux moitiés : ≈ 30 ATP au total, 6 CO₂ libérés et 6 O₂ consommés par glucose. Sans dioxygène, les moitiés sont fermentées (lactate, ou éthanol + CO₂) : 2 ATP seulement, l'énergie reste dans le lactate ou l'éthanol. Les moitiés de glucose s'appellent des pyruvates, et leur formation la glycolyse.",
  piege:"Les manuels comptent souvent 36 ou 38 ATP (anciens comptages) ; les mesures actuelles donnent ≈ 30 à 32 : on utilise 30, soit 2 + 2 × 14. Rendement = énergie des ATP (≈ 30,5 kJ/mol) ÷ énergie du glucose (≈ 2 870 kJ/mol). Ici, chaque moitié suit une seule voie : la part respirée est arrondie à la moitié près.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), T0 = 0, G = {}, tire = null, L = [], A = [], TT = 0, suiv = 0, acc = 0.5, lac = [], bv = null;
    var n = k.slider("Glucoses consommés", 1, 10, 1, 1, "molécules", stop), f = k.slider("Part des moitiés respirées (arrivée de O₂)", 0, 100, 5, 100, "%", stop), fe = k.seg("Fermentation de la part restante", [["l", "Lactique (muscle)"], ["a", "Alcoolique (levure)"]], "l", stop);
    var demo = D.demo(k, function(){ n.set(1); fe.set("l"); zero(); drive(0); }), ro = k.readouts(["ATP produits", "CO₂ libéré", "O₂ consommé", "Rendement énergétique"]), nt = D.note(k);
    function stop(){ demo.stop(); } function zero(){ L = []; A = []; lac = []; suiv = TT; acc = 0.5; bv = null; for (var i = 0; i < 2; i++) L.push({t:TT - 2.6 * (2 - i) + 1.2, r:[1, 1]}); suiv = TT + 1.2; }
    function drive(t){ f.set(t < 11.3 ? 100 : t < 17.8 ? 5 * Math.round(20 * (1 - D.ease(D.u(t, 11.3, 12.8)))) : 5 * Math.round(20 * D.ease(D.u(t, 17.8, 19.2)))); }
    function plan(){ var N = n.value, py = 2 * N, r = Math.round(py * f.value / 100); return {N:N, py:py, r:r, fp:py - r, atp:2 * N + 14 * r, co2:3 * r + (fe.value === "a" ? py - r : 0), o2:3 * r}; }
    var TI = [[0, "Pourquoi tes cellules ont-elles besoin de dioxygène ?"], [3.4, [["Le glucose "], ["est coupé en deux", "OR"]], ["la cellule gagne 2 ATP, son énergie utilisable", "la cellule gagne 2 ATP : de l'énergie"]], [7.2, [["Avec "], ["O_{2}", "BL"], [" : "], ["28 ATP de plus", "RO"]], ["la mitochondrie finit de dégrader les deux moitiés", "la mitochondrie dégrade les deux moitiés"]], [11.1, "On ferme l'arrivée de dioxygène"],
      [13.2, [["Sans "], ["O_{2}", "BL"], [" : "], ["2 ATP seulement", "RO"]], ["les moitiés deviennent du lactate : c'est la fermentation", "du lactate se forme : c'est la fermentation"]], [17.6, "On rouvre l'arrivée de dioxygène"], [19.8, [["Pour tirer "], ["15 fois plus", "RO"], [" d'énergie"]], ["30 ATP au lieu de 2 pour un même glucose"]]];
    c.pointer(function(type, q){ var p = V.pt(q), g = G.v; if (!g) return; var h = p.x > g[0] - 16 && p.x < g[1] + 16 && Math.abs(p.y - YA) < 24 ? "v" : Math.abs(p.y - YB - 10) < 20 && p.x > G.x0 - 10 && p.x < G.x1 + 10 ? "b" : null; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; } if (type === "down") tire = h;
      if (tire && (type === "down" || type === "drag")){ var u = tire === "v" ? (p.x - g[0]) / (g[1] - g[0]) : ((p.x - G.x0) / (G.x1 - G.x0) * 30 - 2) / 28; f.set(5 * Math.round(20 * D.clamp(u, 0, 1))); stop(); } if (type === "up") tire = null; }); c.cv.style.touchAction = "pan-y";
    /* ---- dessins au trait ---- */
    function forme(ctx, P, col, pale, w){ D.raw(ctx, function(){ ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = M.pale(ctx, col, pale).slice(1); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.stroke(); }); }
    function hex(ctx, x, y, r){ var P = [], i; for (i = 0; i < 6; i++) P.push([x + r * Math.cos(i * Math.PI / 3), y + r * Math.sin(i * Math.PI / 3)]); forme(ctx, P, "OR", 0.62); M.line(ctx, [[x, y - r * 0.6], [x, y + r * 0.6]], M.pale(ctx, "OR", 0.3), 1, [2, 3]); }
    function moitie(ctx, x, y, r, s, pale){ forme(ctx, [[x - s * r * 0.3, y - r * 0.87], [x + s * r * 0.2, y - r * 0.87], [x + s * r * 0.7, y], [x + s * r * 0.2, y + r * 0.87], [x - s * r * 0.3, y + r * 0.87]], "OR", pale == null ? 0.62 : pale, 1.8); }
    function o2(ctx, x, y, r){ [-1, 1].forEach(function(s){ M.cercle(ctx, x + s * r * 0.85, y, r, "BL", 1.7, M.pale(ctx, "BL", 0.62)); }); } function co2(ctx, x, y, r){ [-1, 1].forEach(function(s){ M.cercle(ctx, x + s * r * 1.45, y, r * 0.9, "VE", 1.6, M.pale(ctx, "VE", 0.62)); }); M.cercle(ctx, x, y, r * 0.9, "VE", 1.6, "VE"); }
    function atp(ctx, x, y, r){ M.cercle(ctx, x, y, r, "RO", 1.2, "RO"); }
    function mito(ctx, x, y, a, b, on){ var i, j, w = 1 + 0.012 * on * Math.sin(T0 * 5), nc = 7; D.raw(ctx, function(){ var tr = M.col(ctx, on > 0.5 ? "EN" : "GR"); ctx.save(); ctx.translate(x, y); ctx.scale(w, w); ctx.beginPath(); ctx.ellipse(0, 0, a, b, 0, 0, 6.2832); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.strokeStyle = tr; ctx.lineWidth = 2.2; ctx.stroke();
      /* membrane interne : une seule ligne, repliée en crêtes qui viennent du haut et du bas */
      var P = [], ai = a - 6, bi = b - 6, e = ai * 0.036; function yb(u){ return bi * Math.sqrt(Math.max(0, 1 - u * u / (ai * ai))); } function crete(cx, s){ var t = yb(cx), l = t * 0.42, k; P.push([cx - s * e, -s * yb(cx - s * e)], [cx - s * e, s * l * 0.8]); for (k = 1; k < 6; k++) P.push([cx - s * e * Math.cos(k / 6 * Math.PI), s * (l * 0.8 + e * 1.2 * Math.sin(k / 6 * Math.PI))]); P.push([cx + s * e, s * l * 0.8], [cx + s * e, -s * yb(cx + s * e)]); }
      var up = [-0.66, -0.20, 0.26, 0.68], dn = [0.47, 0.03, -0.43], q; function arc(u0, u1, s){ for (var k = 0; k <= 10; k++){ var u = D.lerp(u0, u1, k / 10); P.push([u * ai, -s * yb(u * ai)]); } } var pr = -0.995; up.forEach(function(u){ arc(pr, u - 0.06, 1); crete(u * ai, 1); pr = u + 0.06; }); arc(pr, 0.995, 1); pr = 0.995; dn.forEach(function(u){ arc(pr, u + 0.06, -1); crete(u * ai, -1); pr = u - 0.06; }); arc(pr, -0.995, -1);
      ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = M.pale(ctx, on > 0.5 ? "BL" : "GR", 0.90).slice(1); ctx.fill(); ctx.strokeStyle = tr; ctx.lineWidth = 1.5; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); }); }
    function bez(p, u){ var v = 1 - u; return [v * v * p[0] + 2 * v * u * p[2] + u * u * p[4], v * v * p[1] + 2 * v * u * p[3] + u * u * p[5]]; }
    function titre2(ctx, W, t, al){ var m = t.split(" "), s = W < 420 ? 23 : 27, K = [t], b = 1e9, j; if (M.w(ctx, t, s, "b") > W - 40) for (j = 1; j < m.length - 1; j++){ var u = m.slice(0, j).join(" "), v = m.slice(j).join(" "), w = Math.max(M.w(ctx, u, s, "b"), M.w(ctx, v, s, "b")); if (w < b){ b = w; K = [u, v]; } } while (s > 18 && Math.max.apply(null, K.map(function(z){ return M.w(ctx, z, s, "b"); })) > W - 40) s -= 0.5; ctx.save(); ctx.globalAlpha *= al; K.forEach(function(z, i){ M.T(ctx, z, 20, (K.length > 1 ? 30 : 40) + i * s * 1.18, {s:s, st:"b"}); }); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), p = plan(), N = p.N, i, ou = f.value / 100, alc = fe.value === "a", eff = p.atp * 30.5 / (N * 2870) * 100;
      var v1 = on ? D.u(t, 3.4, 4) : 1, v2 = on ? D.u(t, 7.2, 7.8) : 1, fixe = !on || (t >= 7.2 && t < 11.3) || (t >= 12.85 && t < 17.8) || t >= 19.25, s = p.N > 1 ? "s" : "";
      M.page(ctx, c.W, c.H); var al = on ? D.u(t, h[0], h[0] + 0.3) : 1;
      if (on) h[2] ? M.head(ctx, W, h[1], h[2], al) : titre2(ctx, W, h[1], al); else M.head(ctx, W, [[D.fx(p.atp, 0) + " ATP", "RO"], [" pour " + N + " glucose" + s]], [D.nz(p.atp / N, 1) + " par glucose, soit " + D.fx(eff, 0) + " % de son énergie" + (p.fp === p.py ? " ; le reste est dans " + (alc ? "l'éthanol" : "le lactate") : ""), D.nz(p.atp / N, 1) + " par glucose : " + D.fx(eff, 0) + " % de son énergie"]);
      /* équation : nombre de glucoses × 2 + moitiés respirées × 14 */
      var es = mob ? 29 : 36, ye = 108, K = [[N + " × 2", "OR", mob ? "coupure" : "glucose coupé"], ["+"], [v2 > 0 ? p.r + " × 14" : "?", v2 > 0 ? "BL" : "GR", mob ? "avec O_{2}" : "moitiés avec O_{2}"], ["="], [fixe && v2 > 0 ? D.fx(p.atp, 0) + " ATP" : "? ATP", "RO"]], ga = mob ? 9 : 14, w = K.map(function(q){ return M.w(ctx, q[0], es); }), tot = w.reduce(function(a, b){ return a + b; }, 0) + ga * 4; while (tot > W - 34){ es -= 0.5; w = K.map(function(q){ return M.w(ctx, q[0], es); }); tot = w.reduce(function(a, b){ return a + b; }, 0) + ga * 4; } var x = (W - tot) / 2; K.forEach(function(q, j){ M.T(ctx, j === 0 && v1 <= 0 ? "?" : q[0], j === 0 && v1 <= 0 ? x + w[0] / 2 : x, ye, {s:es, c:j === 0 && v1 <= 0 ? "GR" : q[1], a:j === 0 && v1 <= 0 ? "center" : "left"}); if (q[2] && (j ? v2 : v1) > 0) M.T(ctx, q[2], x + w[j] / 2, ye + es * 0.5 + 11, {s:15, st:"i", c:q[1], a:"center"}); x += w[j] + ga; });
      /* cellule */
      var x0 = mob ? 59 : 67, x1 = W - (mob ? 42 : 52), cw = x1 - x0, C = [x0 + 0.23 * cw, 262], mx = x0 + 0.685 * cw, my = 306, ma = 0.27 * cw, mb = mob ? 54 : 74, ac = Math.min(1, ou * 4); D.raw(ctx, function(){ D.rr(ctx, x0, CT, cw, CB - CT, 46); ctx.fillStyle = M.pale(ctx, "OR", 0.95).slice(1); ctx.fill(); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2.2; ctx.stroke(); D.rr(ctx, x0 + 4.5, CT + 4.5, cw - 9, CB - CT - 9, 42); ctx.lineWidth = 0.9; ctx.stroke(); });
      M.T(ctx, "cellule", x0 + cw * 0.23, CT + 23, {s:15, a:"center", st:"i", c:"GR"}); mito(ctx, mx, my, ma, mb, ac); M.T(ctx, "mitochondrie", mx - ma * (mob ? 0.70 : 0.42), my - mb - 13, {s:15, a:"center", c:ac > 0.5 ? "EN" : "GR"});
      /* arrivée de O₂ : réglette à glisser */
      var xa = mx - ma * 0.30, xb = x1 + 10; G.v = [xa, xb]; M.line(ctx, [[xa, YA], [xb, YA]], "CL", 5); if (ou > 0) M.line(ctx, [[xa, YA], [xa + (xb - xa) * ou, YA]], "BL", 5); M.T(ctx, (mob ? "O_{2} : " : "arrivée de O_{2} : ") + f.value + " %", xa - 21, YA, {s:16, c:"BL", a:"right"}); M.poi(ctx, xa + (xb - xa) * ou, YA, "BL", 8, on ? null : T0);
      /* glucoses en attente */
      for (i = 0; i < Math.min(10, N); i++) hex(ctx, (mob ? 20 : 24) + (i % 2) * (mob ? 18 : 22), 300 + Math.floor(i / 2) * 21, mob ? 7.5 : 9); M.T(ctx, "glucose", 14, 300 + Math.ceil(N / 2) * 21 + 2, {s:mob ? 12.5 : 14, c:"OR"});
      /* bouche de la barre */
      var bx0 = G.x0 = 22, bx1 = G.x1 = W - 22, bw = bx1 - bx0, cible = on && t < 3.4 ? 0 : on && t < 7.2 ? 2 * N : p.atp; if (bv == null) bv = cible; var fin = bx0 + bw * bv / (30 * N);
      /* molécules en route */
      var rr = mob ? 10.5 : 12.5, ro2 = mob ? 4.3 : 5; lac.forEach(function(z){ var a = TT - z.t, al = Math.min(1, (9 - a) / 1.2); if (al <= 0) return; ctx.save(); ctx.globalAlpha *= al; moitie(ctx, C[0] + (z.i % 3 - 1) * (mob ? 21 : 27), 356 + Math.floor(z.i / 3) * (mob ? 24 : 28), rr * 0.88, z.i % 2 ? 1 : -1, 0.92); ctx.restore(); });
      L.forEach(function(g){ var a = TT - g.t, e; if (a < 1){ e = D.ease(a); ctx.save(); ctx.globalAlpha *= Math.min(1, a * 5); hex(ctx, D.lerp(mob ? 20 : 24, C[0], e), D.lerp(300, C[1], e), rr * 1.15); ctx.restore(); } else if (a < 1.3) [-1, 1].forEach(function(z){ moitie(ctx, C[0] + z * (4 + 16 * (a - 1)), C[1], rr * 1.1, z); });
        else [0, 1].forEach(function(j){ var z = j ? 1 : -1, u = D.ease(D.u(a, 1.3, 2.3)), q; if (g.r[j]){ if (u >= 1) return; q = bez([C[0] + z * 9, C[1], mx - ma * 0.7, 272 + j * 14, mx - ma * 0.45 + j * ma * 0.5, my - 8], u); moitie(ctx, q[0], q[1], rr * (1.1 - 0.25 * u), z); } else if (u < 1 && g.p){ q = [D.lerp(C[0] + z * 9, C[0] + (g.p[j] % 3 - 1) * (mob ? 21 : 27), u), D.lerp(C[1], 356 + Math.floor(g.p[j] / 3) * (mob ? 24 : 28), u)]; moitie(ctx, q[0], q[1], rr * (1.1 - 0.22 * u), z); } }); });
      A.forEach(function(q){ var a = TT - q.t; if (a < 0 || a > q.d) return; var u = a / q.d, e = D.ease(u), X, Y; ctx.save(); ctx.globalAlpha *= Math.min(1, u * 8, (1 - u) * 8);
        if (q.k === "o"){ X = D.lerp(mx + ma * 0.62 + (q.i - 1) * 6, mx + (q.i - 0.2) * ma * 0.36, e); Y = D.lerp(YA + 20, my - mb * 0.35 + (q.i % 2) * 10, e); o2(ctx, X, Y, ro2); } else if (q.k === "c"){ X = bez([mx + ma * 0.6, my + 6, x1 + (mob ? 20 : 30), my + 10, W - (mob ? 24 : 30), 236], e); co2(ctx, X[0], X[1], ro2 * 0.95); } else if (q.k === "d"){ X = bez([C[0] - 20, 372, x0 - 10, 372, mob ? 26 : 30, 246], e); co2(ctx, X[0], X[1], ro2 * 0.95); }
        else if (q.k === "a"){ X = bez([C[0] - 6, C[1] + 16, x0 + 14, 330, bx0 + bw * (q.i ? 1.6 : 0.6) / (30 * N), YB + 4], e); atp(ctx, X[0], X[1], 4); } else if (!on || t >= 7.2){ var b0 = bx0 + bw * (2 * N + (q.i + 1) * N * 0.95) / (30 * N); X = bez([mx + (q.i % 5 - 2) * ma * 0.2, my + 10, mx + (q.i % 5 - 2) * ma * 0.3, 424, Math.min(b0, Math.max(fin - 3, bx0 + 4)), YB + 4], e); atp(ctx, X[0], X[1], 3.4); } ctx.restore(); });
      if (ou > 0) M.T(ctx, "CO_{2}", W - 15, 214, {s:15, c:"VE", a:"right"}); if (ou < 1 && (!on || t > 12.8)){ M.T(ctx, alc ? "éthanol" : "lactate", C[0], 410, {s:15, c:"OR", a:"center"}); if (alc) M.T(ctx, "CO_{2}", 15, 224, {s:15, c:"VE"}); }
      /* barre des ATP */
      M.zone(ctx, function(g){ g.rect(bx0, YB, bw, 20); }, "GR", 0.10); M.line(ctx, [[bx0, YB], [bx1, YB], [bx1, YB + 20], [bx0, YB + 20], [bx0, YB]], M.pale(ctx, "RO", 0.35), 1.2, [4, 4]); var f2 = bx0 + bw * Math.min(bv, 2 * N) / (30 * N); if (bv > 0.05){ M.zone(ctx, function(g){ g.rect(bx0, YB, f2 - bx0, 20); }, "RO", 0.85); M.zone(ctx, function(g){ g.rect(f2, YB, fin - f2, 20); }, "RO", 0.34); M.line(ctx, [[bx0, YB], [fin, YB], [fin, YB + 20], [bx0, YB + 20], [bx0, YB]], "RO", 1.5); } if (!on) M.poi(ctx, fin, YB + 10, "RO", 8, T0);
      var nb = on && t < 3.4 ? "?" : on && t < 7.2 ? String(2 * N) : fixe ? D.fx(p.atp, 0) : "?"; M.T(ctx, "ATP produits : " + nb, W / 2, YB + 66, {s:22, st:"b", c:"RO", a:"center"}); [[0, "0"], [2 * N, D.fx(2 * N, 0)], [10 * N, D.fx(10 * N, 0)], [20 * N, D.fx(20 * N, 0)], [30 * N, D.fx(30 * N, 0)]].forEach(function(z, j){ var X = bx0 + bw * z[0] / (30 * N); M.line(ctx, [[X, YB + 20], [X, YB + 25]], "GR", 1.2); if (!on || t >= 7.2 || j === 0) M.T(ctx, z[1], X + (j === 0 && N > 1 ? -2 : 0), YB + 36, {s:14.5, c:"GR", a:j === 4 ? "right" : j === 0 ? "center" : "center"}); });
      var bas = on && t < 13.2 ? "" : p.fp === p.py ? "il faut 15 fois plus de glucose pour la même énergie" : p.fp === 0 ? "1 glucose respiré donne autant que 15 glucoses fermentés" : p.r + " moitié" + (p.r > 1 ? "s" : "") + " respirée" + (p.r > 1 ? "s" : "") + ", " + p.fp + " fermentée" + (p.fp > 1 ? "s" : ""); if (bas && fixe) M.T(ctx, bas, W / 2, YB + 92, {s:16.5, st:"i", a:"center", mx:W - 36});
      M.leg(ctx, W, 584, mob ? [["glucose, lactate".replace("lactate", alc ? "éthanol" : "lactate"), "OR"], ["O_{2} : dioxygène", "BL"], ["CO_{2} rejeté", "VE"], ["ATP : énergie utilisable", "RO"]] : [["glucose, " + (alc ? "éthanol" : "lactate"), "OR"], ["O_{2} : dioxygène", "BL"], ["CO_{2} rejeté", "VE"], ["ATP : énergie utilisable", "RO"]], mob ? 14 : 15); V.end();
      var ca = on && !fixe || on && t < 7.2; ro.set(0, ca ? "?" : D.fx(p.atp, 0) + " ATP"); ro.set(1, ca ? "?" : p.co2 + " CO₂"); ro.set(2, ca ? "?" : p.o2 + " O₂"); ro.set(3, ca ? "?" : D.fx(eff, 0) + " %");
      nt(ca ? "Le glucose entre dans la cellule, où il est coupé en deux. La suite dépend du dioxygène." : "Pour " + N + " glucose" + s + " : " + 2 * N + " ATP à la coupure et " + p.py + " moitiés ; " + p.r + " respirée" + (p.r > 1 ? "s" : "") + " (" + 14 * p.r + " ATP de plus, " + p.o2 + " O₂ consommés, " + 3 * p.r + " CO₂) et " + p.fp + " fermentée" + (p.fp > 1 ? "s" : "") + " (" + (alc ? p.fp + " éthanol" + (p.fp > 1 ? "s" : "") + " + " + p.fp + " CO₂" : p.fp + " lactate" + (p.fp > 1 ? "s" : "")) + ", 0 ATP de plus). Total : " + D.fx(p.atp, 0) + " ATP, soit " + D.fx(eff, 0) + " % de l'énergie du glucose.", !ca && p.fp === 0 ? "ok" : ""); G.cible = cible; }
    /* un glucose toutes les 2,6 s ; sa route est choisie au moment de la coupure */
    function step(h){ TT += h; if (TT >= suiv){ L.push({t:TT}); suiv = TT + 2.6; } L.forEach(function(g){ var a = TT - g.t; if (!g.r && a >= 1){ g.r = [0, 1].map(function(){ acc += f.value / 100; if (acc >= 1 - 1e-9){ acc -= 1; return 1; } return 0; }); g.p = [0, 1].map(function(j){ return (2 * Math.round(g.t / 2.6) + j) % 6; }); [0, 1].forEach(function(i){ A.push({k:"a", t:TT + 0.1 + i * 0.12, d:1.1, i:i}); }); g.r.forEach(function(r, j){ var i; if (r) for (i = 0; i < 3; i++) A.push({k:"o", t:TT + 0.05 + i * 0.16 + j * 0.3, d:1.2, i:i}); }); }
        if (g.r && !g.s && a >= 2.3){ g.s = 1; g.r.forEach(function(r, j){ var i; if (r){ for (i = 0; i < 3; i++) A.push({k:"c", t:TT + 0.15 + (2 * i + j) * 0.36, d:1.9, i:i}); for (i = j; i < 28; i += 2) A.push({k:"b", t:TT + 0.1 + i * 0.03, d:1.15, i:i}); } else if (g.p){ lac = lac.filter(function(z){ return z.i !== g.p[j]; }); lac.push({i:g.p[j], t:TT}); if (fe.value === "a") A.push({k:"d", t:TT + 0.1 + j * 0.3, d:1.6, i:j}); } }); } });
      L = L.filter(function(g){ return TT - g.t < 2.7; }); A = A.filter(function(q){ return TT - q.t < q.d; }); lac = lac.filter(function(z){ return TT - z.t < 9 && f.value < 100 || TT - z.t < 2; }); if (G.cible != null && bv != null) bv += (G.cible - bv) * (1 - Math.exp(-5 * h)); }
    zero(); k.draw(render); k.loop(function(){ var dt = Math.min(tick(), 0.4), q; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; zero(); } drive(demo.t); } for (q = dt; q > 1e-6; q -= 0.05) step(Math.min(0.05, q)); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c06-bilan> */

/* <v8 b4-c06-levures> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : une pâte à pain lève dans un bocal gradué posé sur une plaque réglable ; la loupe montre les levures au travail, les courbes suivent dessous */
var H = 620, OR = "#a85a00", OV = "#f0a13a", VE = "#0f7a5c", VI = "#6236c4", RG = "#c8372d", BE = "#1a5fa8", KT = 4;
SFA.sim({
  id:"b4-c06-levures", ch:"c06", tag:"Pain et bière · animation",
  titre:"Levures : sucre, température et bulles de CO₂",
  resume:"À 30 °C, les levures transforment 20 g de sucre en 5,5 L de CO₂ : la pâte fait plus que doubler. À 60 °C, elle reste plate.",
  but:"Glisse le bouton de la plaque pour changer la température, puis prépare une nouvelle pâte. Change aussi la quantité de sucre, et compare avec et sans dioxygène : combien de CO₂, combien d'alcool ?",
  aRetenir:"En l'absence de dioxygène, les levures font une fermentation alcoolique : glucose → 2 éthanol + 2 CO₂ (+ 2 ATP). Les bulles de CO₂ font lever la pâte ; l'éthanol fait la bière. Par gramme de glucose : 0,51 g d'éthanol et 0,49 g de CO₂. La vitesse dépend de la température, avec un optimum vers 35 °C ; au-delà de ≈ 55 °C les levures meurent.",
  piege:"Avec du dioxygène, les levures respirent : plus de CO₂ par sucre (6 par glucose), mais pas d'éthanol. Modèle simplifié, valeurs d'exemple : même vitesse de consommation du sucre dans les deux cas, temps accéléré, et la pâte ne garde qu'une partie du gaz.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.6, T0 = 0, tire = false, Gk = null, j, ph = 0, run = 0;
    var gs = k.slider("Sucre au départ", 2, 40, 2, 20, "g", function(){ stop(); neuf(); }), Ts = k.slider("Température", 0, 60, 1, 30, "°C", stop), ox = k.toggle("Avec dioxygène (mélange agité à l'air)", false, function(){ stop(); neuf(); });
    k.button("Nouvelle pâte", function(){ stop(); neuf(); }); var demo = D.demo(k, function(){ gs.set(20); ox.set(false); drive(0); neuf(); run = 1; fan = 0; }), ro = k.readouts(["Sucre restant", "Éthanol formé", "CO₂ dégagé", "Temps écoulé"]), nt = D.note(k), st = {}, fan = 0;
    function stop(){ if (demo.on && (demo.t > 11.5 && demo.t < 13.4 || demo.t > 18.4 && demo.t < 19.7)) neuf(); demo.stop(); marche = true; }
    /* ---- modèle : vitesse en g/min ; 180 g de glucose donnent 92 g d'éthanol et 88 g de CO₂ (ou 264 g de CO₂ avec O₂) ---- */
    var marche = true; function neuf(){ st = {t:0, G:+gs.value, u:0, h:[[0, +gs.value, 0, 0]]}; } function fT(t){ return t > 55 ? 0 : t < 35 ? Math.exp(-Math.pow((t - 35) / 15, 2)) : Math.exp(-Math.pow((t - 35) / 8, 2)); }
    function bil(u){ return {e:ox.value ? 0 : u * 92 / 180, c:u * (ox.value ? 264 : 88) / 180}; } function litres(g, t){ return g / 44 * 0.082057 * (273.15 + t); } function pate(l){ return 400 + 800 * (1 - Math.exp(-0.15 * l * 1000 / 800)); }
    function step(h){ if (!marche || st.t >= 180) return; if (+Ts.value > 55) st.mort = true; var vi = st.mort ? 0 : fT(+Ts.value), m = h * (demo && demo.on ? 2.6 : KT), i, d; for (i = 0; i < 4; i++){ d = Math.min(st.G, 1.2 * vi * st.G / (st.G + 3) * m / 4); st.G -= d; st.u += d; } if (st.G < 0.02){ st.u += st.G; st.G = 0; } st.t = Math.min(180, st.t + m); ph += h * Math.min(1, vi * st.G / (st.G + 3) * 1.15); var b = bil(st.u); if (st.t - st.h[st.h.length - 1][0] > 0.5) st.h.push([st.t, st.G, b.e, b.c]); }
    function drive(t){ var v = t < 11.7 ? 30 : t < 18.5 ? D.lerp(30, 60, D.ease(D.u(t, 11.7, 13))) : D.lerp(60, 30, D.ease(D.u(t, 18.5, 19.6))); Ts.set(Math.round(v)); var r = t < 11.7 ? 1 : t < 18.5 ? 2 : 3; marche = t < 11.7 || (t >= 13.4 && t < 18.5) || t >= 19.7; if (r !== run){ if (r === 2) fan = pate(litres(bil(st.u).c, 30)); if (r === 1) fan = 0; run = r; neuf(); } }
    var TI = [[0, "Pourquoi la pâte à pain gonfle-t-elle ?"], [3.3, [["Des levures y mangent "], ["le sucre", OR]], ["ce sont des champignons d'une seule cellule", "des champignons d'une seule cellule"]], [7.3, [["Elles rejettent "], ["du CO₂", VE], [" : ça gonfle"]], ["la pâte en garde une partie, en bulles"]], [11.5, "On recommence à 60 °C"], [13.6, [["Trop chaud : "], ["la pâte reste plate", RG]], ["au-delà de 55 °C, les levures meurent"]], [18.4, "Nouvelle pâte, à 30 °C"], [20.9, [["Grâce au "], ["CO₂ des levures", VE]], ["il leur faut du sucre et une douce chaleur", "avec du sucre et une douce chaleur"]]];
    c.pointer(function(type, q){ var p = V.pt(q); if (!Gk) return; var ok = p.x > Gk[0] - 16 && p.x < Gk[1] + 16 && Math.abs(p.y - Gk[2]) < 22; if (type === "move"){ c.cv.style.cursor = ok ? "ew-resize" : "default"; return; } if (type === "down") tire = ok; if (tire && (type === "down" || type === "drag")){ stop(); Ts.set(Math.round(60 * D.clamp((p.x - Gk[0]) / (Gk[1] - Gk[0]), 0, 1))); } if (type === "up") tire = false; }); c.cv.style.touchAction = "pan-y";
    function h1(i, s){ var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    function tete(ctx, W, h, al){ if (h[2]) return D.head(ctx, W, h[1], h[2], null, al); var t = h[1], m = t.split(" "), s0 = W < 420 ? 22 : 25, s = s0, L = [t], i, b = 1e9; D.card(ctx, 10, 10, W - 20, 72); if (D.tw(ctx, t, s, 800) > W - 50){ for (i = 1; i < m.length - 1; i++){ var a = m.slice(0, i).join(" "), z = m.slice(i).join(" "), w = Math.max(D.tw(ctx, a, s, 800), D.tw(ctx, z, s, 800)); if (/(^| )\S{1,2}$/.test(a)) w += 60; if (w < b){ b = w; L = [a, z]; } } while (s > 18 && Math.max.apply(null, L.map(function(z){ return D.tw(ctx, z, s, 800); })) > W - 50) s -= 0.5; } ctx.save(); ctx.globalAlpha = al; L.forEach(function(z, i){ D.T(ctx, z, 24, 46.5 + (i - (L.length - 1) / 2) * s * 1.2, {s:s, w:800, a:"left"}); }); ctx.restore(); }
    /* ---- géométrie : 1 200 mL = 232 px ---- */
    var YB = 364; function yv(v){ return YB - v / 1200 * 232; }
    function plaque(x, x0, x1, T, dk){ var w = x1 - x0, ch = D.clamp((T - 30) / 30, 0, 1), fr = D.clamp((20 - T) / 20, 0, 1), i; x.save(); x.shadowColor = "rgba(20,40,70,.30)"; x.shadowBlur = 12; x.shadowOffsetY = 5; D.rr(x, x0, YB + 7, w, 40, 9); x.fillStyle = D.lin(x, 0, YB + 7, 0, YB + 47, dk ? [[0, "#4b5f80"], [1, "#2a3a56"]] : [[0, "#fbfcfe"], [0.5, "#e3e9f1"], [1, "#c3cedb"]]); x.fill(); x.restore(); D.rr(x, x0, YB + 7, w, 40, 9); x.strokeStyle = dk ? "#7f97bd" : "#93a4ba"; x.lineWidth = 1.2; x.stroke();
      D.rr(x, x0 + 8, YB + 1, w - 16, 8, 3); x.fillStyle = ch > 0 ? D.mix("#5b6b82", "#e5533a", ch) : D.mix("#5b6b82", "#5cb2ea", fr); x.fill(); if (ch > 0.05 || fr > 0.05){ x.save(); x.globalAlpha = Math.max(ch, fr) * 0.55; x.shadowColor = ch > 0 ? "#ff5a36" : "#5cc0ff"; x.shadowBlur = 16; x.fillStyle = ch > 0 ? "#ff6a45" : "#7cd0ff"; D.rr(x, x0 + 14, YB + 2, w - 28, 4, 2); x.fill(); x.restore(); } }
    function bocal(x, cx, w, v, al, gr, dk, mob){ var x0 = cx - w / 2, x1 = cx + w / 2, yt = 124, i, bo = 13 * Math.min(1, 0.35 + (v - 400) / 600), y = yv(v) + bo * 0.95;
      /* fond du verre */
      function cuve(){ x.beginPath(); x.moveTo(x0, yt); x.lineTo(x0, YB - 16); x.quadraticCurveTo(x0, YB, x0 + 16, YB); x.lineTo(x1 - 16, YB); x.quadraticCurveTo(x1, YB, x1, YB - 16); x.lineTo(x1, yt); } cuve(); x.fillStyle = dk ? "rgba(140,180,230,.10)" : "rgba(210,228,243,.45)"; x.fill();
      /* pâte : dessus bombé, mie, alvéoles qui grandissent avec le gaz gardé */
      x.save(); cuve(); x.clip(); x.globalAlpha *= al; var c0 = dk ? "#dcc08a" : "#f4deb0"; x.beginPath(); x.moveTo(x0, YB); x.lineTo(x0, y + 7); x.bezierCurveTo(x0 + w * 0.10, y - bo, cx - w * 0.2, y - bo * 1.25, cx, y - bo * 1.25); x.bezierCurveTo(cx + w * 0.2, y - bo * 1.25, x1 - w * 0.10, y - bo, x1, y + 7); x.lineTo(x1, YB); x.closePath(); x.fillStyle = D.lin(x, x0, 0, x1, 0, [[0, D.shade(c0, -0.10)], [0.25, D.shade(c0, 0.22)], [0.7, c0], [1, D.shade(c0, -0.20)]]); x.fill(); x.strokeStyle = D.shade(c0, -0.30); x.lineWidth = 1.6; x.stroke(); x.save(); x.clip();
      x.fillStyle = D.lin(x, 0, y - 14, 0, y + 20, [[0, "rgba(255,255,255,.55)"], [1, "rgba(255,255,255,0)"]]); x.fillRect(x0, y - 20, w, 40); for (i = 0; i < 90; i++){ var u = h1(i, 1), q = h1(i, 2), r = (1.1 + 5.6 * h1(i, 3) * gr) * (0.5 + 0.7 * gr), X = x0 + 7 + u * (w - 14), Y = YB - 7 - q * (YB - y - 4) + 1.1 * Math.sin(T0 * 1.2 + i) * gr; x.fillStyle = D.rgba(dk ? "#8a6a34" : "#c79a52", 0.62); x.beginPath(); x.ellipse(X, Y, r * 1.18, r, 0.4 * h1(i, 4), 0, 6.2832); x.fill(); x.fillStyle = "rgba(255,250,235,.55)"; x.beginPath(); x.ellipse(X + r * 0.15, Y + r * 0.42, r * 0.8, r * 0.34, 0, 0, 6.2832); x.fill(); } x.restore(); x.restore();
      /* verre et graduations */
      cuve(); x.strokeStyle = dk ? "#b9cdea" : "#5f7d9c"; x.lineWidth = 2.6; x.stroke(); x.lineCap = "round"; x.beginPath(); x.moveTo(x0 - 5, yt); x.lineTo(x0, yt); x.moveTo(x1, yt); x.lineTo(x1 + 5, yt); x.stroke(); x.fillStyle = "rgba(255,255,255,.55)"; D.rr(x, x0 + 7, yt + 8, 6, YB - yt - 34, 3); x.fill(); for (i = 200; i <= 1200; i += 100){ x.strokeStyle = dk ? "#dbe6f5" : "#3d5875"; x.lineWidth = i % 200 ? 1 : 1.7; x.beginPath(); x.moveTo(x1 - 2, yv(i)); x.lineTo(x1 - (i % 200 ? 9 : 16), yv(i)); x.stroke(); } }
    /* levure : ovale en volume, noyau, bourgeon ; morte : grise et ratatinée */
    function levure(x, X, Y, r, a, viv, i){ var b = viv ? 1 + 0.03 * Math.sin(ph * 9 + i * 1.7) : 0.86, col = viv ? "#e8c070" : "#b4b0a6", bu = viv ? 0.30 + 0.26 * ((ph * 0.16 + i * 0.37) % 1) : 0.25; x.save(); x.translate(X, Y); x.rotate(a); x.scale(b, viv ? b : b * 0.9); function ov(px, py, rx, ry){ x.beginPath(); x.ellipse(px, py, rx, ry, 0, 0, 6.2832); x.fillStyle = D.rad(x, px - rx * 0.35, py - ry * 0.4, rx * 0.05, rx * 1.25, [[0, D.shade(col, 0.62)], [0.55, col], [1, D.shade(col, -0.22)]]); x.fill(); x.strokeStyle = D.shade(col, -0.45); x.lineWidth = 1.5; x.stroke(); } if (i % 3 !== 1) ov(r * (1.02 + bu * 0.55), -r * 0.30, r * bu, r * bu * 0.9); ov(0, 0, r * 1.12, r * 0.86); x.fillStyle = D.rgba(viv ? "#a46a1c" : "#77736a", 0.75); x.beginPath(); x.arc(r * 0.28, -r * 0.06, r * 0.20, 0, 6.2832); x.fill(); x.fillStyle = "rgba(255,255,255,.55)"; x.beginPath(); x.ellipse(-r * 0.36, r * 0.12, r * 0.32, r * 0.25, 0.3, 0, 6.2832); x.fill(); if (!viv){ x.strokeStyle = "rgba(90,85,75,.6)"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-r * 0.8, -r * 0.3); x.quadraticCurveTo(-r * 0.2, 0, r * 0.1, r * 0.55); x.stroke(); } x.restore(); }
    function hexa(x, X, Y, r){ x.beginPath(); for (var i = 0; i < 6; i++) x[i ? "lineTo" : "moveTo"](X + r * Math.cos(i * 1.0472), Y + r * Math.sin(i * 1.0472)); x.closePath(); x.fillStyle = OV; x.fill(); x.strokeStyle = "#8a4d06"; x.lineWidth = 1.2; x.stroke(); } function bulle(x, X, Y, r, dk){ x.beginPath(); x.arc(X, Y, r, 0, 6.2832); x.fillStyle = "rgba(255,255,255,.80)"; x.fill(); x.strokeStyle = dk ? "#3fae86" : VE; x.lineWidth = 2; x.stroke(); x.strokeStyle = "rgba(15,122,92,.45)"; x.lineWidth = 1.2; x.beginPath(); x.arc(X, Y, r * 0.58, 3.5, 4.6); x.stroke(); }
    function loupe(x, X, Y, R, viv, dk, act, su){ var C = [[-0.42, -0.34, 0.25], [0.36, -0.46, 0.22], [-0.02, 0.10, 0.27], [-0.58, 0.30, 0.20], [0.56, 0.22, 0.24], [0.10, 0.66, 0.21]], i; x.save(); x.shadowColor = "rgba(20,40,70,.32)"; x.shadowBlur = 14; x.shadowOffsetY = 5; x.beginPath(); x.arc(X, Y, R + 6, 0, 6.2832); x.fillStyle = dk ? "#8ea6ca" : "#dfe7f0"; x.fill(); x.restore(); x.beginPath(); x.arc(X, Y, R + 6, 0, 6.2832); x.strokeStyle = dk ? "#c5d5ec" : "#8da0b8"; x.lineWidth = 1.4; x.stroke(); x.save(); x.beginPath(); x.arc(X, Y, R, 0, 6.2832); x.clip(); x.fillStyle = D.rad(x, X - R * 0.3, Y - R * 0.3, 0, R * 1.5, [[0, "#fdf6e4"], [1, "#efd9ab"]]); x.fillRect(X - R, Y - R, 2 * R, 2 * R);
      /* sucre qui va vers une levure, bulles et alcool qui en sortent */
      var ns = Math.round(18 * su); for (i = 0; i < ns; i++){ var g = h1(i, 5) * 6.28, d0 = 0.25 + 0.68 * h1(i, 6), m = C[i % 6], u = (ph * 0.55 + h1(i, 7)) % 1, e = D.ease(D.u(u, 0.25, 1)), px = D.lerp(d0 * Math.cos(g), m[0], e * 0.86), py = D.lerp(d0 * Math.sin(g), m[1], e * 0.86); x.save(); x.globalAlpha *= Math.min(1, u * 6, (1 - u) * 6) * 0.95; hexa(x, X + px * R + 2 * Math.sin(T0 + i), Y + py * R, R * 0.055); x.restore(); }
      C.forEach(function(m, i){ levure(x, X + m[0] * R + (viv ? 1.5 * Math.sin(T0 * 0.8 + i) : 0), Y + m[1] * R, m[2] * R * 0.86, i * 1.1, viv, i); });
      if (act > 0.02) for (i = 0; i < 12; i++){ m = C[i % 6]; u = (ph * 0.42 + i * 0.083 + h1(i, 8) * 0.2) % 1; x.save(); x.globalAlpha *= Math.min(1, u * 7, (1 - u) * 6) * Math.min(1, act * 3); bulle(x, X + (m[0] + 0.12 * Math.sin(i * 2 + u * 5)) * R, Y + (m[1] - 0.15 - u * 0.95) * R, R * (0.045 + 0.055 * u), dk); x.restore(); if (!ox.value && i % 2){ var w = (ph * 0.4 + i * 0.13) % 1; x.save(); x.globalAlpha *= Math.min(1, w * 7, (1 - w) * 5) * Math.min(1, act * 3); D.disc(x, X + (m[0] + w * 0.55 * Math.cos(i * 2.2)) * R, Y + (m[1] + 0.1 + w * 0.55 * Math.abs(Math.sin(i * 2.2))) * R, R * 0.042, VI); x.restore(); } if (ox.value && i % 2){ w = (ph * 0.5 + i * 0.17) % 1; var q = i * 1.3, qx = X + D.lerp(Math.cos(q), m[0], w) * R, qy = Y + D.lerp(Math.sin(q), m[1], w) * R; x.save(); x.globalAlpha *= Math.min(1, w * 6, (1 - w) * 6); [-1, 1].forEach(function(s){ D.disc(x, qx + s * R * 0.032, qy, R * 0.045, BE); }); x.restore(); } }
      x.restore(); x.save(); x.globalAlpha *= 0.5; x.strokeStyle = "#ffffff"; x.lineWidth = 5; x.lineCap = "round"; x.beginPath(); x.arc(X, Y, R - 7, 3.6, 4.4); x.stroke(); x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), T = +Ts.value, b = bil(st.u), L = litres(b.c, T), v = pate(L), viv = T <= 55 && !st.mort, act = viv ? fT(T) * st.G / (st.G + 3) : 0, al = on ? D.u(t, h[0], h[0] + 0.3) : 1, gr = (v - 400) / 800, i;
      if (on) tete(ctx, W, h, al); else if (!viv) D.head(ctx, W, T > 55 ? [["Plus de 55 °C : "], ["levures mortes", RG]] : [["Levures mortes", RG], [" : rien ne repart"]], T > 55 ? ["elles ne produisent plus de CO₂"] : ["refroidir ne suffit pas : prépare une nouvelle pâte", "prépare une nouvelle pâte"]); else D.head(ctx, W, [["Pâte : "], [D.fx(v, 0) + " mL", VE], [" après " + D.fx(st.t, 0) + " min"]], T < 8 ? ["trop froid : les levures travaillent très lentement", "trop froid : travail très lent"] : ox.value ? ["avec O₂, elles respirent : pas d'alcool formé", "avec O₂ : pas d'alcool formé"] : st.G < 0.05 ? "tout le sucre est transformé : " + D.fx(L, 1) + " L de CO₂" : D.fx(L, 1) + " L de CO₂, " + D.fx(b.e, 1) + " g d'alcool");
      var cx = mob ? 105 : 142, w = mob ? 104 : 158, px0 = mob ? 12 : 24, px1 = mob ? 180 : 262, R = mob ? 65 : 92, lx = W - R - (mob ? 20 : 26), ly = mob ? 186 : 212;
      D.raw(ctx, function(){ plaque(ctx, px0, px1, T, dk); var ne = on ? Math.min(1, D.u(t, 11.7, 12.1) * (t > 11.7 ? 1 : 0) + (t <= 11.7 ? 1 : 0), t > 18.5 ? D.u(t, 18.5, 18.9) : 1) : 1; bocal(ctx, cx, w, v, ne, gr, dk, mob);
        /* cône de la loupe */
        var ax = cx + w * 0.22, ay = YB - 34; ctx.fillStyle = dk ? "rgba(190,210,240,.16)" : "rgba(110,135,165,.20)"; ctx.beginPath(); ctx.moveTo(ax, ay - 7); ctx.lineTo(lx - R * 0.55, ly - R * 0.84); ctx.lineTo(lx - R * 0.10, ly + R); ctx.lineTo(ax, ay + 7); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dk ? "#dbe6f5" : "#3d5875"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ax, ay, 8, 0, 6.2832); ctx.stroke(); loupe(ctx, lx, ly, R, viv, dk, act, D.clamp(st.G / +gs.value, 0, 1)); });
      for (i = 200; i <= 1200; i += 200) D.T(ctx, D.fx(i, 0), cx - w / 2 - 7, yv(i), {s:12.5, w:700, c:D.MUT, a:"right"}); D.T(ctx, "mL", cx - w / 2 - 7, yv(1200) - 17, {s:12.5, w:700, c:D.MUT, a:"right"});
      if (on && fan && t > 12 && t < 18.5){ var yf = yv(fan); D.line(ctx, [[cx - w / 2 + 3, yf], [cx + w / 2 - 3, yf]], VE, 2, [5, 4]); D.T(ctx, "à 30 °C", cx - (mob ? 6 : 0), yf - 12, {s:14, w:800, c:VE, halo:true}); }
      D.T(ctx, viv ? "levures, à la loupe" : "levures mortes", lx, ly + R + 21, {s:mob ? 13.5 : 15, w:800, c:viv ? D.MUT : RG});
      /* plaque : affichage et bouton */
      var a0 = px0 + (mob ? 72 : 84), a1 = px1 - 20, yk = YB + 27, xk = a0 + (a1 - a0) * T / 60; Gk = [a0, a1, yk]; D.T(ctx, D.fx(T, 0) + " °C", px0 + 11, yk, {s:mob ? 17 : 19, w:800, c:T > 55 ? RG : D.INK, a:"left"}); D.raw(ctx, function(){ D.rr(ctx, a0, yk - 3, a1 - a0, 6, 3); ctx.fillStyle = D.lin(ctx, a0, 0, a1, 0, [[0, "#5cb2ea"], [0.35, "#8fc9a0"], [0.6, "#f0c04a"], [0.9, "#e5533a"], [1, "#b02a1c"]]); ctx.fill(); }); if (!on) D.appel(ctx, xk, yk, 9, BE, T0); D.dot(ctx, xk, yk, D.INK, 7.5);
      /* valeurs, aux couleurs des courbes */
      var xl = mob ? 192 : 284, xr = W - (mob ? 16 : 28), y0 = mob ? 304 : 352, pas = mob ? 27 : 21; if (mob) y0 = 318; [["sucre", D.fx(st.G, 1) + " g", OR], ["CO₂", D.fx(b.c, 1) + " g", VE], ["alcool", D.fx(b.e, 1) + " g", VI]].forEach(function(z, i){ var y = y0 + i * pas; D.line(ctx, [[xl, y], [xl + 14, y]], z[2], 4); D.T(ctx, z[0], xl + 21, y, {s:15, w:800, c:z[2], a:"left"}); D.T(ctx, z[1], xr, y, {s:15.5, w:800, c:z[2], a:"right"}); });
      /* graphe */
      var yc = 420, x1 = st.t <= 60 ? 60 : st.t <= 120 ? 120 : 180, mx = Math.max(+gs.value, ox.value ? +gs.value * 264 / 180 : 0), pa = mx <= 5 ? 1 : mx <= 10 ? 2 : mx <= 20 ? 5 : mx <= 40 ? 10 : 20, hy = Math.ceil(mx / pa) * pa, xt = [], yt = [], z; for (z = 0; z <= x1; z += x1 / 6) xt.push([z, D.fx(z, 0)]); for (z = 0; z <= hy; z += pa) yt.push([z, D.fx(z, 0)]); D.card(ctx, 10, yc, W - 20, H - yc - 10); var A = D.plot(ctx, {L:54, R:W - 30, T:yc + 32, B:H - 48, x0:0, x1:x1, y0:0, y1:hy, xt:xt, yt:yt}); D.T(ctx, "masse (g)", 24, yc + 15, {s:13.5, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps (min)", A.R + 6, A.B + 27, {s:13.5, w:700, c:D.MUT, a:"right"});
      [[1, OR], [2, VI], [3, VE]].forEach(function(q){ var K = st.h.map(function(p){ return [A.X(p[0]), A.Y(p[q[0]])]; }), f = [A.X(st.t), A.Y([0, st.G, b.e, b.c][q[0]])]; K.push(f); D.line(ctx, K, q[1], 3.4); D.dot(ctx, f[0], f[1], q[1], 5); }); V.end();
      ro.set(0, D.fx(st.G, 1) + " g"); ro.set(1, D.fx(b.e, 1) + " g"); ro.set(2, L < 1 ? D.fx(L * 1000, 0) + " mL" : D.fx(L, 2) + " L"); ro.set(3, D.fx(st.t, 0) + " min");
      nt(!viv ? "Au-dessus de 55 °C, les levures sont tuées : plus de fermentation, la pâte ne lève plus, même si on la refroidit ensuite." : T < 8 ? "Très froid : les enzymes des levures sont presque inactives, la fermentation est très lente." : ox.value ? "Avec dioxygène, les levures respirent : beaucoup de CO₂ (264 g pour 180 g de glucose), pas d'éthanol." : "Fermentation alcoolique : 180 g de glucose donnent 92 g d'éthanol et 88 g de CO₂. Volume de CO₂ calculé à " + D.fx(T, 0) + " °C sous 1 atm ; la pâte n'en garde qu'une partie.", !viv ? "warn" : ""); }
    neuf(); run = 1; k.draw(render); k.loop(function(){ var dt = Math.min(tick(), 0.4), q; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; run = 0; } drive(demo.t); } for (q = dt; q > 1e-6; q -= 0.05) step(Math.min(0.05, q)); render(); }).play(); drive(0);
  }
});
})();
/* </v8 b4-c06-levures> */

SFA.sim({
  id:"b4-c06-effort", ch:"c06", tag:"Muscle · modèle",
  titre:"Effort : quand le muscle passe à l'anaérobie",
  resume:"Fais varier la puissance demandée et l'entraînement : le lactate s'accumule dès que la respiration ne suffit plus.",
  but:"Règle la puissance et la capacité aérobie. Lance l'effort et surveille le lactate : jusqu'à quand peux-tu tenir ?",
  aRetenir:"Tant que la demande reste sous la capacité aérobie, le muscle couvre ses besoins par la respiration (≈ 30 ATP par glucose) et le lactate reste bas. Au-delà, il complète par la fermentation lactique (2 ATP par glucose), le lactate s'accumule et l'effort devient insoutenable. L'entraînement augmente la capacité aérobie.",
  piege:"Le lactate n'est pas un « poison » à l'origine des courbatures du lendemain. Modèle simplifié en unités arbitraires : l'allure des courbes compte plus que les valeurs.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.85});
    var P = k.slider("Puissance demandée", 50, 400, 10, 220, "W");
    var A = k.slider("Capacité aérobie (entraînement)", 100, 300, 10, 160, "W");
    var ro = k.readouts(["Apport aérobie", "Apport par fermentation", "Glucose consommé / s (relatif)", "Tenue de l'effort"]);
    var nt = k.note("", "");
    var st = {t:0, L:1, h:[[0, 1]], run:false};
    function stepL(L, dt){ var prod = 0.06 * Math.max(0, P.value - A.value); return L + (prod - 0.4 * (L - 1)) * dt; }
    var lp = k.loop(function(dt){
      var h = dt * 1;      /* 1 s réelle = 1 min */
      for (var s = 0; s < 5; s++) st.L = stepL(st.L, h / 5);
      st.t += h; st.h.push([st.t, st.L]); if (st.t >= 10 || st.L >= 12) lp.pause(); k.redraw();
    });
    lp.play();
    k.button("▶ Lancer l'effort", function(){ st.t = 0; st.L = 1; st.h = [[0, 1]]; lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    k.button("↺ Repos", function(){ lp.pause(); st.t = 0; st.L = 1; st.h = [[0, 1]]; });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, aer = Math.min(P.value, A.value), fer = Math.max(0, P.value - A.value), gl = aer / 30 + fer / 2, gl0 = P.value / 30;
      var hh = H * 0.28, bx = 10, bw = W - 20, tot = 400;
      var Pl = S.draw.palette, gcx = W / 2, gcy = 88, gr = Math.min(70, W * 0.24), a0 = Math.PI, fa = function(w){ return a0 + Math.PI * w / tot; };
      ctx.save(); ctx.lineCap = "butt"; ctx.lineWidth = 16; ctx.strokeStyle = "#e3e7ed"; ctx.beginPath(); ctx.arc(gcx, gcy, gr, a0, 2 * Math.PI); ctx.stroke();
      ctx.strokeStyle = Pl.green; ctx.beginPath(); ctx.arc(gcx, gcy, gr, a0, fa(aer)); ctx.stroke(); ctx.strokeStyle = Pl.red; ctx.beginPath(); ctx.arc(gcx, gcy, gr, fa(aer), fa(aer + fer)); ctx.stroke(); ctx.restore();
      var na = fa(P.value); ctx.save(); ctx.strokeStyle = Pl.ink; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(gcx, gcy); ctx.lineTo(gcx + Math.cos(na) * (gr - 6), gcy + Math.sin(na) * (gr - 6)); ctx.stroke(); ctx.restore(); S.draw.dot(c, gcx, gcy, 6, Pl.ink);
      S.draw.text(c, S.fmt(P.value, 0) + " W", gcx, gcy + 18, {size:15, color:Pl.ink, weight:800}); S.draw.text(c, "0", gcx - gr, gcy + 14, {size:10, color:"#5f6b7a"}); S.draw.text(c, "400", gcx + gr, gcy + 14, {size:10, color:"#5f6b7a"});
      S.draw.legend(c, [[Pl.green, "aérobie"], [Pl.red, "lactique"]], 8, 8, {box:true});
      var ax = S.draw.axes(c, {x0:0, x1:10, y0:0, y1:16, xl:"t (min)", yl:"lactate (mmol/L)", stepX:2, stepY:4, t:132, l:46});
      S.draw.line(c, ax.L, ax.Y(12), ax.R, ax.Y(12), B4.pal.red, 1.5, [5, 4]); B4.txt(c, "épuisement (≈ 12)", ax.R - 4, ax.Y(12) - 9, B4.pal.red, 12, "right");
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); ctx.strokeStyle = B4.pal.violet; ctx.lineWidth = 2.8; ctx.beginPath(); st.h.forEach(function(p, i){ var x = ax.X(p[0]), y = ax.Y(p[1]); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }); ctx.stroke(); ctx.restore();
      /* lactate d'équilibre */
      var Leq = 1 + 0.06 * fer / 0.4; if (Leq < 16) S.draw.line(c, ax.L, ax.Y(Leq), ax.R, ax.Y(Leq), "rgba(98,54,196,.45)", 1.5, [3, 4]);
      ro.set(0, S.fmt(aer, 0) + " W"); ro.set(1, S.fmt(fer, 0) + " W"); ro.set(2, "× " + S.fmt(gl / gl0, 1) + " (vs tout aérobie)");
      var held = fer === 0 ? "durable" : Leq < 12 ? "stabilisée (lactate ≈ " + S.fmt(Leq, 1) + ")" : "limitée (épuisement)";
      ro.set(3, held);
      var m = st.L >= 12 ? "Épuisement atteint à t ≈ " + S.fmt(st.t, 1) + " min : le lactate dépasse 12 mmol/L." : fer === 0 ? "Puissance sous la capacité aérobie : le lactate reste proche de 1 mmol/L, l'effort peut durer longtemps." : Leq < 12 ? "Au-dessus de la capacité aérobie, le lactate monte puis se stabilise vers " + S.fmt(Leq, 1) + " mmol/L : effort difficile mais tenable." : "Le lactate monte sans se stabiliser avant l'épuisement (équilibre prévu ≈ " + S.fmt(Leq, 0) + " mmol/L) : l'effort ne peut pas durer. À la même puissance, la fermentation consomme " + S.fmt(15, 0) + " fois plus de glucose par ATP.";
      nt.set(m, st.L >= 12 ? "warn" : fer === 0 ? "ok" : "");
    });
  }
});

SFA.sim({
  id:"b4-c06-etapes", ch:"c06", tag:"Cellule animée · défi",
  titre:"Où le CO₂ est-il libéré ? Où le dioxygène est-il consommé ?",
  resume:"Suis un glucose dans la cellule : glycolyse, matrice, chaîne respiratoire. Bloque le dioxygène ou la chaîne avec du cyanure.",
  but:"Regarde les molécules circuler (glucose, ATP, CO₂, O₂). Touche une zone de la cellule pour lire son bilan. Active ou non le dioxygène et le cyanure et observe ce qui s'arrête.",
  aRetenir:"Glycolyse (cytoplasme) : 2 ATP, pas de CO₂, pas d'O₂. Décarboxylation du pyruvate et cycle de Krebs (matrice) : 6 CO₂ en tout, 2 ATP. Chaîne respiratoire (membrane interne) : c'est là que O₂ est consommé (il devient H₂O) et que ≈ 26 ATP sont produits. Total : ≈ 30 ATP, 6 CO₂, 6 O₂ par glucose.",
  piege:"L'O₂ n'est pas utilisé dans la glycolyse : il est consommé à la toute fin, dans la chaîne respiratoire. Si cette chaîne est bloquée (cyanure, absence d'O₂), tout l'aval s'arrête et la cellule se rabat sur la fermentation (2 ATP).",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.02});
    var n = k.slider("Glucose consommé", 1, 10, 1, 2, "molécules", function(){ reset(); });
    var ox = k.toggle("Dioxygène disponible", true, function(){ reset(); });
    var cn = k.toggle("Cyanure présent (bloque la chaîne respiratoire)", false, function(){ reset(); });
    var ro = k.readouts(["ATP total", "CO₂ libéré", "O₂ consommé", "Lactate formé"]);
    var nt = k.note("", "");
    var st = {sel:0, tt:0, ev:[], parts:[], cnt:[0, 0, 0], done:false}, zones = {};
    var STG = [
      {n:"Glycolyse", lieu:"cytoplasme", atp:2, co2:0, o2:0, txt:"Un glucose (6 C) est coupé en 2 pyruvates (3 C). Bilan : 2 ATP nets, 2 NADH. Aucun CO₂, aucun O₂ : elle fonctionne aussi sans dioxygène."},
      {n:"Pyruvate + Krebs", lieu:"matrice", atp:2, co2:6, o2:0, txt:"Les pyruvates perdent chacun un CO₂, puis le cycle de Krebs en libère 4 de plus : 6 CO₂ par glucose, 2 ATP et beaucoup de NADH et FADH₂. Le cycle a besoin que la chaîne respiratoire régénère NAD⁺ : sans elle, il s'arrête."},
      {n:"Chaîne respiratoire", lieu:"membrane interne", atp:26, co2:0, o2:6, txt:"NADH et FADH₂ cèdent leurs électrons à une chaîne de protéines ; l'accepteur final est O₂, qui devient H₂O (6 O₂ → 12 H₂O). L'énergie libérée sert à fabriquer ≈ 26 ATP."}
    ];
    function run(){ return ox.value && !cn.value; }
    function spawn(path, o){ o.path = path; o.t0 = st.tt; st.parts.push(o); }
    function reset(){
      st.tt = 0; st.parts = []; st.cnt = [0, 0, 0]; st.ev = []; st.done = false;
      var gap = 1.5;
      for (var i = 0; i < n.value; i++){ (function(t0){
        st.ev.push([t0, function(){ spawn([[0, 0.05, 0.16], [1.2, 0.2, 0.3]], {k:"glc", life:1.2}); }]);
        st.ev.push([t0 + 1.2, function(){
          st.cnt[0] += 2;
          for (var q = 0; q < 2; q++){ spawn([[0, 0.2 + q * .03, 0.3], [1.8, 0.1 + q * 0.2, 0.12 - q * .02]], {k:"atp", life:1.8}); }
          if (run()){ for (q = 0; q < 2; q++) spawn([[0, 0.2, 0.3 + q * .03], [1.0, 0.36, 0.5 + q * .04]], {k:"pyr", life:1.0}); }
          else for (q = 0; q < 2; q++) spawn([[0, 0.2, 0.3 + q * .03], [1.0, 0.18 + q * .06, 0.46]], {k:"lac", life:6});
        }]);
        if (run()){
          st.ev.push([t0 + 2.2, function(){ st.cnt[1] += 2;
            for (var q = 0; q < 6; q++){ spawn([[0, 0.48 + (q % 3) * 0.05, 0.5 + (q % 2) * 0.05], [2.0, 0.95, 0.08 + q * 0.03]], {k:"co2", life:2.0}); }
            for (q = 0; q < 2; q++) spawn([[0, 0.5 + q * .08, 0.52], [1.6, 0.6 + q * 0.1, 0.14]], {k:"atp", life:1.6});
          }]);
          st.ev.push([t0 + 1.2, function(){ for (var q = 0; q < 6; q++) spawn([[0, 0.02, 0.88 - q * .02], [2.4, 0.56 + q * 0.04, 0.72]], {k:"o2", life:2.4}); }]);
          st.ev.push([t0 + 3.6, function(){ st.cnt[2] += 26; for (var q = 0; q < 13; q++) spawn([[0, 0.46 + q * 0.03, 0.72], [2.0, 0.55 + (q % 5) * 0.07, 0.95]], {k:"atp", life:2.0}); }]);
        }
      })(i * gap); }
      st.ev.sort(function(a, b){ return a[0] - b[0]; }); st.end = (n.value - 1) * gap + 6.5;
      if (typeof lp !== "undefined") lp.play();
    }
    var lp = k.loop(function(dt){
      st.tt += dt; while (st.ev.length && st.ev[0][0] <= st.tt){ st.ev.shift()[1](); }
      st.parts = st.parts.filter(function(p){ return st.tt - p.t0 < p.life + 0.4; });
      if (st.tt > st.end) lp.pause();
      k.redraw();
    });
    reset(); lp.play();
    k.button("↺ Relancer", function(){ reset(); lp.play(); }, true);
    c.pointer(function(type, p){ if (type !== "down") return; Object.keys(zones).forEach(function(z){ var b = zones[z]; if (p.x >= b[0] && p.x <= b[2] && p.y >= b[1] && p.y <= b[3]) st.sel = +z; }); k.redraw(); });
    function ease(x){ return x * x * (3 - 2 * x); }
    function hex(x, y, r, col){ var ctx = c.ctx; ctx.beginPath(); for (var i = 0; i < 6; i++){ var a = i * Math.PI / 3; i ? ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) : ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = "#7a5b12"; ctx.lineWidth = 1.4; ctx.stroke(); }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, N = n.value, rn = run();
      function X(u){ return u * W; } function Y(v){ return v * H; }
      /* cellule */
      S.draw.rrect(c, 6, 6, W - 12, H - 12, 46); var cg = ctx.createLinearGradient(0, 0, W, H); cg.addColorStop(0, "#fff6ee"); cg.addColorStop(1, "#fde9e0"); ctx.fillStyle = cg; ctx.fill(); ctx.strokeStyle = "#c97b63"; ctx.lineWidth = 3; ctx.stroke();
      S.draw.label(c, "CYTOPLASME", 22, Y(0.46), {color:"#a35a44", size:10, align:"left"});
      /* mitochondrie */
      var mx = X(0.34), my = Y(0.38), mw = W * 0.6, mh = H * 0.5;
      S.draw.rrect(c, mx, my, mw, mh, mh / 2); var og = ctx.createLinearGradient(mx, my, mx, my + mh); og.addColorStop(0, rn ? "#8fd0a8" : "#c9cfd8"); og.addColorStop(1, rn ? "#5eb584" : "#a8b0bc"); ctx.fillStyle = og; ctx.fill(); ctx.strokeStyle = rn ? "#2a7a55" : "#7b8594"; ctx.lineWidth = 3; ctx.stroke();
      S.draw.rrect(c, mx + 9, my + 9, mw - 18, mh - 18, (mh - 18) / 2); ctx.fillStyle = rn ? "#e4f6ea" : "#eceff3"; ctx.fill(); ctx.strokeStyle = rn ? "#2a7a55" : "#7b8594"; ctx.lineWidth = 2; ctx.stroke();
      ctx.save(); ctx.strokeStyle = rn ? "#2a7a55" : "#7b8594"; ctx.lineWidth = 2; ctx.lineCap = "round";
      for (var i = 0; i < 4; i++){ var cxx = mx + mw * (0.34 + i * 0.12); ctx.beginPath(); ctx.moveTo(cxx, my + mh - 9); ctx.lineTo(cxx, my + mh * 0.52); ctx.quadraticCurveTo(cxx + 3, my + mh * 0.46, cxx + 6, my + mh * 0.52); ctx.lineTo(cxx + 6, my + mh - 9); ctx.stroke(); } ctx.restore();
      S.draw.label(c, "MITOCHONDRIE", mx + mw / 2, my - 10, {color:rn ? P.green : P.grey, size:10});
      S.draw.text(c, "matrice", mx + mw * 0.3, my + mh * 0.3, {size:10, color:rn ? "#2a7a55" : "#7b8594"}); S.draw.text(c, "membrane interne (crêtes)", mx + mw * 0.55, my + mh * 0.86 - 2, {size:9.5, color:rn ? "#2a7a55" : "#7b8594"});
      zones = {0:[6, 6, mx - 4, H - 6], 1:[mx + 9, my + 9, mx + mw - 9, my + mh * 0.5], 2:[mx + 9, my + mh * 0.5, mx + mw - 9, my + mh - 9]};
      var zc = [[X(0.2), Y(0.3), P.acc], [X(0.58), Y(0.5), P.green], [X(0.62), Y(0.78), P.amber]][st.sel];
      S.draw.glow(c, zc[0], zc[1], 46, zc[2], 0.35);
      /* particules */
      st.parts.forEach(function(p){
        var a = st.tt - p.t0, pa = p.path, x, y; if (a < 0) return;
        if (a >= pa[pa.length - 1][0]){ x = pa[pa.length - 1][1]; y = pa[pa.length - 1][2]; }
        else for (var j = 0; j < pa.length - 1; j++) if (a >= pa[j][0] && a < pa[j + 1][0]){ var u = ease((a - pa[j][0]) / (pa[j + 1][0] - pa[j][0])); x = pa[j][1] + (pa[j + 1][1] - pa[j][1]) * u; y = pa[j][2] + (pa[j + 1][2] - pa[j][2]) * u; break; }
        var al = Math.max(0, Math.min(1, (p.life + 0.4 - a) / 0.4)); ctx.save(); ctx.globalAlpha = al;
        if (p.k === "glc") hex(X(x), Y(y), 9, "#f7dc7a");
        else if (p.k === "pyr"){ S.draw.dot(c, X(x), Y(y), 5, P.orange); }
        else if (p.k === "lac"){ S.draw.dot(c, X(x), Y(y), 5, P.pink); }
        else if (p.k === "atp"){ S.draw.glow(c, X(x), Y(y), 9, P.yellow, 0.6); ctx.beginPath(); ctx.arc(X(x), Y(y), 4, 0, 6.2832); ctx.fillStyle = "#f4c542"; ctx.fill(); ctx.strokeStyle = "#a9780a"; ctx.lineWidth = 1; ctx.stroke(); }
        else if (p.k === "co2"){ ctx.beginPath(); ctx.arc(X(x), Y(y), 5, 0, 6.2832); ctx.fillStyle = "#9aa4b2"; ctx.fill(); S.draw.text(c, "CO₂", X(x), Y(y) - 9, {size:8, color:"#5f6b7a"}); }
        else if (p.k === "o2"){ ctx.beginPath(); ctx.arc(X(x), Y(y), 5, 0, 6.2832); ctx.fillStyle = "#5aa0e8"; ctx.fill(); S.draw.text(c, "O₂", X(x), Y(y) - 9, {size:8, color:P.blue}); }
        ctx.restore();
      });
      /* compteurs */
      S.draw.label(c, "ATP : " + st.cnt[0], X(0.2), Y(0.12) - 6, {color:P.acc, size:11}); S.draw.label(c, "ATP : " + st.cnt[1], X(0.66), Y(0.26), {color:P.green, size:11}); S.draw.label(c, "ATP : " + st.cnt[2], X(0.72), Y(0.97) - 7, {color:P.amber, size:11});
      S.draw.text(c, "glucose →", 14, Y(0.22), {size:10, color:"#8a6d1a", align:"left"}); S.draw.text(c, "O₂ →", 14, Y(0.8), {size:10, color:P.blue, align:"left"}); S.draw.text(c, "→ CO₂", W - 14, Y(0.04) + 12, {size:10, color:"#5f6b7a", align:"right"});
      if (!rn){ S.draw.label(c, cn.value ? "chaîne bloquée (cyanure) : ARRÊT" : "sans O₂ : chaîne à l'arrêt", mx + mw / 2, my + mh / 2 - 4, {color:P.red, size:11}); }
      var atp = 2 * N + (rn ? (2 + 26) * N : 0), co2 = rn ? 6 * N : 0, o2 = rn ? 6 * N : 0, lac = rn ? 0 : 2 * N;
      ro.set(0, S.fmt(atp, 0) + " ATP"); ro.set(1, S.fmt(co2, 0)); ro.set(2, S.fmt(o2, 0)); ro.set(3, lac ? S.fmt(lac, 0) : "0");
      var s2 = STG[st.sel];
      nt.set("<b>" + s2.n + " (" + s2.lieu + ").</b> " + s2.txt + (rn ? "" : (cn.value ? " <b>Cyanure :</b> la chaîne respiratoire est bloquée, NADH ne se régénère plus : Krebs s'arrête. La cellule fait de la fermentation lactique : seulement 2 ATP par glucose, " : " <b>Sans dioxygène :</b> la chaîne n'a plus d'accepteur final : mêmes conséquences, ") + "ici " + S.fmt(2 * N, 0) + " ATP pour " + S.fmt(N, 0) + " glucose(s) au lieu de " + S.fmt(30 * N, 0) + "."), rn ? "" : "warn");
    });
  }
});
