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
/* Biologie 4e · chapitre 8 · ADN, chromosomes et réplication */
SFA.sim({
  id:"b4-c08-adn", ch:"c08", tag:"Classique · défi",
  titre:"Construis ton ADN : appariement des bases",
  resume:"Une double hélice qui tourne : écris une séquence, lis le brin complémentaire, ses liaisons hydrogène et son %GC ; chauffe-la pour voir les régions riches en A–T s'ouvrir d'abord ; ou complète toi-même le brin.",
  but:"Mode « Analyser » : écris une séquence (A, T, G, C) et monte la température : les paires s'ouvrent là où la courbe de stabilité passe sous la température. Mode « Jeu » : touche (ou glisse) la bonne base du plateau vers la case qui clignote.",
  aRetenir:"Dans l'ADN, A s'apparie avec T (2 liaisons hydrogène) et G avec C (3 liaisons). Les deux brins sont complémentaires et antiparallèles (5'→3' face à 3'→5'). Dans toute molécule d'ADN double brin : %A = %T et %G = %C (règle de Chargaff). Plus il y a de paires G–C, plus il faut chauffer pour séparer les brins.",
  piege:"A ne s'apparie jamais avec G ou C. L'ARN remplace T par U (uracile), mais pas l'ADN. Températures d'ouverture illustratives (règle simplifiée : une paire A–T s'ouvre vers 62 °C, une G–C vers 82 °C, moyennées avec les voisines).",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:1.0}); B4.adapt(c, 1.12, 0.78, 480);
    var mode = k.seg("Mode", [["a","Analyser"],["j","Jeu"]], "a", function(v){ if (v === "j" && !st.tpl.length) nouvelle(); });
    var inp = k.input("Séquence du brin 1 (5' → 3')", "ATGCCGTTAGCAATTA", function(){});
    var hel = k.toggle("Hélice en rotation (sinon échelle à plat)", true);
    var T = k.slider("Température", 20, 100, 1, 37, "°C");
    var ro = k.readouts(["Longueur", "%GC (et A = T, G = C)", "Liaisons hydrogène", "Brin complémentaire (3' → 5')"]);
    var nt = k.note("", ""), nd = k.note("", "");
    var COMP = {A:"T", T:"A", G:"C", C:"G"}, COL = {A:"#2e8b57", T:"#c0392b", G:"#1f4b9e", C:"#d18a1b"};
    var st = {tpl:[], idx:0, err:0, msg:"", done:false, t:0, tw:1, open:[], shake:0, drag:null, geo:{}, score:0, tot:0, fly:null};
    function nouvelle(){ st.tpl = []; for (var i = 0; i < 12; i++) st.tpl.push("ATGC"[Math.floor(Math.random() * 4)]); st.idx = 0; st.err = 0; st.msg = ""; st.done = false; st.tot++; }
    function choisir(b){ if (mode.value !== "j" || st.done) return; if (COMP[st.tpl[st.idx]] === b){ st.idx++; st.msg = ""; if (st.idx >= st.tpl.length){ st.done = true; if (st.err === 0) st.score++; } } else { st.err++; st.shake = 0.5; st.msg = b + " ne s'apparie pas avec " + st.tpl[st.idx] + " (" + st.tpl[st.idx] + " ↔ " + COMP[st.tpl[st.idx]] + ")."; } }
    ["A","T","G","C"].forEach(function(b){ k.button("Base " + b, function(){ choisir(b); }); });
    k.button("Nouvelle séquence (jeu)", function(){ nouvelle(); mode.set("j"); }, true);
    function seq(){ return mode.value === "j" ? st.tpl.slice() : inp.value.toUpperCase().replace(/[^ATGC]/g, "").slice(0, 20).split(""); }
    function thr(sq){ return sq.map(function(b, i){ var v = 0, n = 0; for (var j = i - 1; j <= i + 1; j++) if (sq[j]){ v += (sq[j] === "A" || sq[j] === "T") ? 62 : 82; n++; } return v / n; }); }
    var lp = k.loop(function(dt){
      st.t += dt; var target = (hel.value && mode.value === "a") ? 1 : 0; st.tw += (target - st.tw) * Math.min(1, dt * 3); st.shake = Math.max(0, st.shake - dt);
      var sq = seq(), th = thr(sq); while (st.open.length < sq.length) st.open.push(0); st.open.length = sq.length;
      for (var i = 0; i < sq.length; i++){ var o = mode.value === "a" && T.value >= th[i] ? 1 : 0; st.open[i] += (o - st.open[i]) * Math.min(1, dt * 4); }
      if (st.fly){ st.fly.t += dt; if (st.fly.t > 0.35){ var b = st.fly.b; st.fly = null; choisir(b); } }
      k.redraw();
    });
    lp.play();
    c.pointer(function(type, p){
      var g = st.geo;
      if (type === "down" && g.tray && mode.value === "j"){ g.tray.forEach(function(tb){ if (Math.hypot(p.x - tb[1], p.y - tb[2]) < tb[3] + 6) st.drag = {b:tb[0], x:p.x, y:p.y, x0:p.x, y0:p.y}; }); }
      if (type === "drag" && st.drag){ st.drag.x = p.x; st.drag.y = p.y; }
      if (type === "up" && st.drag){ var d = st.drag; st.drag = null;
        if (Math.hypot(d.x - d.x0, d.y - d.y0) < 8 || (g.slot && Math.hypot(d.x - g.slot[0], d.y - g.slot[1]) < 40)){ if (!st.done && st.tpl.length) st.fly = {b:d.b, t:0, x:d.x0, y:d.y0}; } }
      k.redraw();
    });
    c.cv.style.touchAction = "pan-y";
    function sugar(x, y, r, col){ var ctx = c.ctx; ctx.beginPath(); for (var i = 0; i < 5; i++){ var a = -Math.PI / 2 + i * 2 * Math.PI / 5; i ? ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)) : ctx.moveTo(x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1; ctx.stroke(); }
    function baseBar(x, y0, y1, w, b, alpha){ var ctx = c.ctx; ctx.save(); ctx.globalAlpha = alpha; S.draw.rrect(c, x - w / 2, Math.min(y0, y1), w, Math.abs(y1 - y0), Math.min(4, w / 3)); ctx.fillStyle = COL[b]; ctx.fill(); ctx.restore(); }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 480, fs = wide ? 11 : 9.5, game = mode.value === "j", sq = seq(), n = sq.length, th = thr(sq), tw = st.tw;
      var hy = H * (game ? 0.3 : 0.27), amp = Math.min(H * 0.15, 70), x0 = 30, x1 = W - 30, dx = n > 1 ? (x1 - x0) / (n - 1) : 0, w = Math.max(6, Math.min(18, dx * 0.5));
      if (n === 0){ S.draw.text(c, "Écris des bases A, T, G ou C", W / 2, hy, {size:13, color:P.grey}); }
      var pts = [];
      for (var i = 0; i < n; i++){
        var ph = i * 0.62832 + st.t * 0.9, cs = Math.cos(ph), sn = Math.sin(ph), op = st.open[i] || 0;
        var half = amp * (1 - tw + tw * Math.abs(cs)) * 0.62 + op * amp * 0.45, sgn = tw > 0.5 && cs < 0 ? -1 : 1;
        var ya = hy - half * (tw > 0.5 ? (cs >= 0 ? 1 : -1) : 1), yb = hy + half * (tw > 0.5 ? (cs >= 0 ? 1 : -1) : 1);
        var depth = tw * sn; pts.push({x:x0 + i * dx, ya:ya, yb:yb, d:depth, op:op});
      }
      /* squelettes (sucre–phosphate) : derrière d'abord */
      function backbone(key, col){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.lineJoin = "round"; ctx.beginPath(); pts.forEach(function(q, j){ var y = q[key]; j ? ctx.lineTo(q.x, y) : ctx.moveTo(q.x, y); }); ctx.stroke(); ctx.restore(); }
      backbone("ya", "rgba(98,54,196,.55)"); backbone("yb", "rgba(14,127,150,.55)");
      /* barreaux : paires de bases */
      var order = pts.map(function(q, j){ return j; }).sort(function(a, b){ return pts[a].d - pts[b].d; });
      order.forEach(function(j){
        var q = pts[j], b = sq[j], cb = COMP[b], filled = !game || j < st.idx, mid = (q.ya + q.yb) / 2, gap = 4 + q.op * 20, al = 0.55 + 0.45 * (1 - Math.max(0, -q.d));
        var top = Math.min(q.ya, q.yb), bot = Math.max(q.ya, q.yb), upper = q.ya <= q.yb ? b : cb, lower = q.ya <= q.yb ? cb : b, upFill = q.ya <= q.yb ? true : filled, loFill = q.ya <= q.yb ? filled : true;
        if (bot - top > gap + 4){
          if (upFill) baseBar(q.x, top + 6, mid - gap / 2, w, upper, al);
          if (loFill) baseBar(q.x, mid + gap / 2, bot - 6, w, lower, al);
          else { ctx.save(); ctx.setLineDash([3, 3]); S.draw.rrect(c, q.x - w / 2, mid + gap / 2, w, bot - 6 - mid - gap / 2, 4); ctx.strokeStyle = j === st.idx ? (st.shake > 0 ? P.red : "#13233a") : "#a3adba"; ctx.lineWidth = j === st.idx ? 2.2 : 1.2; ctx.stroke(); ctx.restore();
            if (j === st.idx){ st.geo.slot = [q.x, (mid + bot) / 2]; S.draw.glow(c, q.x, (mid + bot) / 2, 18 + 4 * Math.sin(st.t * 6), P.yellow, 0.6); } }
          if (filled && q.op < 0.5){ var hb = (b === "A" || b === "T") ? 2 : 3; for (var z = 0; z < hb; z++){ var xx = q.x + (z - (hb - 1) / 2) * Math.min(5, w / 3); S.draw.line(c, xx, mid - gap / 2 + 1, xx, mid + gap / 2 - 1, "rgba(15,27,45," + (0.7 * al) + ")", 1.4, [2, 1.5]); } }
          if (w >= 9 && bot - top > 36){ S.draw.text(c, upper, q.x, top + 14, {size:Math.min(13, w * 0.8), color:"#fff", weight:800}); if (loFill) S.draw.text(c, lower, q.x, bot - 14, {size:Math.min(13, w * 0.8), color:"#fff", weight:800}); }
        }
      });
      /* sucres et phosphates par-dessus */
      pts.forEach(function(q){ var al = 0.6 + 0.4 * (1 - Math.max(0, -q.d)); ctx.save(); ctx.globalAlpha = al; sugar(q.x, q.ya, 5.5, "#b9a3ea"); sugar(q.x, q.yb, 5.5, "#8fd0dc"); ctx.restore(); });
      for (i = 0; i < n - 1; i++){ var p1 = pts[i], p2 = pts[i + 1]; S.draw.dot(c, (p1.x + p2.x) / 2, (p1.ya + p2.ya) / 2, 3, "#e0a91b"); S.draw.dot(c, (p1.x + p2.x) / 2, (p1.yb + p2.yb) / 2, 3, "#e0a91b"); }
      if (n){ S.draw.text(c, "5'", x0 - 16, pts[0].ya, {size:12, color:P.violet}); S.draw.text(c, "3'", x1 + 16, pts[n - 1].ya, {size:12, color:P.violet}); S.draw.text(c, "3'", x0 - 16, pts[0].yb, {size:12, color:P.teal}); S.draw.text(c, "5'", x1 + 16, pts[n - 1].yb, {size:12, color:P.teal}); }
      S.draw.text(c, "● sucre (désoxyribose)  ● phosphate", 8, 10, {size:fs - 1, color:"#5f6b7a", align:"left", weight:600});
      /* plateau de bases (jeu) */
      st.geo.tray = [];
      if (game){
        var ty = H * 0.6, tw2 = Math.min(64, (W - 40) / 4);
        S.draw.text(c, st.done ? "Brin complété !" : "Plateau : touche ou glisse la base qui s'apparie avec " + st.tpl[st.idx], W / 2, ty - 26, {size:fs, color:P.ink});
        ["A", "T", "G", "C"].forEach(function(b, q2){ var x = W / 2 + (q2 - 1.5) * (tw2 + 10); S.draw.rrect(c, x - tw2 / 2, ty - 16, tw2, 32, 8); ctx.fillStyle = COL[b]; ctx.fill(); S.draw.text(c, b, x, ty, {size:16, color:"#fff", weight:800}); st.geo.tray.push([b, x, ty, tw2 / 2]); });
        if (st.drag){ S.draw.rrect(c, st.drag.x - 14, st.drag.y - 14, 28, 28, 6); ctx.fillStyle = COL[st.drag.b]; ctx.fill(); S.draw.text(c, st.drag.b, st.drag.x, st.drag.y, {size:14, color:"#fff", weight:800}); }
        if (st.fly && st.geo.slot){ var u = B4.ease(st.fly.t / 0.35), fx = st.fly.x + (st.geo.slot[0] - st.fly.x) * u, fy = st.fly.y + (st.geo.slot[1] - st.fly.y) * u; S.draw.rrect(c, fx - 12, fy - 12, 24, 24, 6); ctx.fillStyle = COL[st.fly.b]; ctx.fill(); }
      }
      /* profil : liaisons H et température d'ouverture */
      var gy0 = game ? H * 0.72 : H * 0.55;
      var ax = S.draw.axes(c, {x0:-0.5, x1:Math.max(n, 1) - 0.5, y0:20, y1:100, yl:"ouverture (°C)", stepX:Math.max(1, Math.ceil(n / 10)), stepY:20, t:gy0 + 14, l:40, b:24, grid:false});
      for (i = 0; i < n; i++){ var hb2 = (sq[i] === "A" || sq[i] === "T") ? 2 : 3, filled2 = !game || i < st.idx; ctx.fillStyle = S.draw.tint(COL[sq[i]], 0.35); var xb = ax.X(i), yt = ax.Y(filled2 ? (hb2 === 2 ? 62 : 82) : 20); ctx.fillRect(xb - Math.min(9, dx * 0.35), yt, Math.min(18, dx * 0.7), ax.B - yt); if (filled2) S.draw.text(c, hb2 + "", xb, ax.B - 8, {size:9, color:COL[sq[i]]}); }
      if (!game && n){ ctx.save(); ctx.strokeStyle = P.violet; ctx.lineWidth = 2.4; ctx.beginPath(); th.forEach(function(v, j){ var x = ax.X(j), y = ax.Y(v); j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke(); ctx.restore();
        S.draw.line(c, ax.L, ax.Y(T.value), ax.R, ax.Y(T.value), P.red, 1.6, [5, 4]); S.draw.label(c, S.fmt(T.value, 0) + " °C", ax.R - 4, ax.Y(T.value) - 10, {color:P.red, size:9.5, align:"right"});
        S.draw.text(c, "barres : paire seule (chiffre = liaisons H) · courbe : avec ses voisines", ax.L + 4, gy0 + 2, {size:fs - 1.5, color:"#5f6b7a", align:"left", weight:600}); }
      /* lectures */
      var cnt = {A:0, T:0, G:0, C:0}, hbt = 0, k2 = game ? st.idx : n; for (i = 0; i < k2; i++){ cnt[sq[i]]++; hbt += (sq[i] === "A" || sq[i] === "T") ? 2 : 3; }
      var gc = k2 ? (cnt.G + cnt.C) / k2 * 100 : 0, comp = sq.slice(0, k2).map(function(b){ return COMP[b]; }).join("");
      ro.set(0, n + " paires"); ro.set(1, k2 ? S.fmt(gc, 0) + " %" : "—"); ro.set(2, hbt + (game && !st.done ? " (partiel)" : "")); ro.set(3, comp ? "3'-" + comp + (game && !st.done ? "…" : "") + "-5'" : "—");
      var nOpen = st.open.filter(function(o){ return o > 0.5; }).length;
      if (game){ nt.set(st.done ? "Brin complété avec " + st.err + " erreur(s) : A↔T (2 liaisons), G↔C (3 liaisons), brins antiparallèles." : (st.msg ? "<b>Non.</b> " + st.msg + " " : "") + "Quelle base s'apparie avec " + st.tpl[st.idx] + " ? Erreurs : " + st.err + ".", st.done ? "ok" : st.msg ? "warn" : "");
        nd.set("<b>Défi.</b> Complète le brin de 12 bases sans erreur. " + (st.done ? (st.err === 0 ? "<b>Parfait !</b>" : "Recommence pour un sans-faute.") : "") + " Brins parfaits : " + st.score + " / " + st.tot + ".", st.done && st.err === 0 ? "ok" : "warn"); }
      else {
        var bad = /[^ATGC]/.test(inp.value.toUpperCase());
        nt.set(bad ? "Seules les lettres A, T, G, C existent dans l'ADN : les autres sont ignorées (U n'existe que dans l'ARN)." : n === 0 ? "Entre une séquence." : "Paires A–T : " + (cnt.A + cnt.T) + " (2 liaisons chacune), paires G–C : " + (cnt.G + cnt.C) + " (3 liaisons) → " + hbt + " liaisons H. Sur les deux brins : A = T = " + (cnt.A + cnt.T) + " et G = C = " + (cnt.G + cnt.C) + " (Chargaff). À " + S.fmt(T.value, 0) + " °C : " + nOpen + " paire(s) ouverte(s) sur " + n + (nOpen && nOpen < n ? ", d'abord là où il y a des A–T." : "."), bad ? "warn" : nOpen === n && n ? "warn" : "");
        nd.set("Essaie : une séquence riche en G–C (GCGCGGCC) et une riche en A–T (ATATTAAT) : laquelle faut-il chauffer le plus pour séparer les brins ?", "");
      }
    });
  }
});

SFA.sim({
  id:"b4-c08-meselson", ch:"c08", tag:"Expérience · original",
  titre:"Meselson et Stahl : la réplication est semi-conservative",
  resume:"Compare les trois modèles de réplication aux bandes d'ADN observées après centrifugation.",
  but:"Choisis un modèle et une génération : compare les bandes prévues avec les bandes observées, et regarde les brins anciens (rouge) et nouveaux (bleu).",
  aRetenir:"Réplication semi-conservative : chaque molécule fille contient un brin ancien et un brin nouveau. Après n générations dans un milieu « léger » (¹⁴N), on obtient 2ⁿ molécules dont 2 seulement sont hybrides. Seul ce modèle prévoit : 1 bande hybride à la 1re génération, puis 2 bandes (hybride et légère) à la 2e.",
  piege:"Le modèle conservatif est éliminé dès la 1re génération (il prévoirait 2 bandes, lourde et légère) ; le modèle dispersif dès la 2e (il prévoirait une seule bande de plus en plus légère). Ne confonds pas « hybride » (¹⁵N et ¹⁴N) et « mutant ».",
  build:function(k, S){
    var c = k.canvas(0, {ratio:1.0});
    var mod = k.seg("Modèle testé", [["s","Semi-conservatif"],["c","Conservatif"],["d","Dispersif"]], "s");
    var g = k.slider("Génération (dans ¹⁴N) pour le détail", 0, 4, 1, 2, "");
    var ro = k.readouts(["Molécules d'ADN", "Brins anciens (¹⁵N)", "Bandes prévues", "Verdict"]);
    var nt = k.note("", "");
    function bands(model, n){
      /* renvoie une liste de {pos: 0 (léger) à 1 (lourd), frac} */
      if (n === 0) return [{pos:1, frac:1}];
      if (model === "s"){ var h = 2 / Math.pow(2, n); return n === 1 ? [{pos:0.5, frac:1}] : [{pos:0.5, frac:h}, {pos:0, frac:1 - h}]; }
      if (model === "c"){ var f = 1 / Math.pow(2, n); return [{pos:1, frac:f}, {pos:0, frac:1 - f}]; }
      return [{pos:1 / Math.pow(2, n), frac:1}];
    }
    function same(a, b){ if (a.length !== b.length) return false; for (var i = 0; i < a.length; i++){ if (Math.abs(a[i].pos - b[i].pos) > 0.02 || Math.abs(a[i].frac - b[i].frac) > 0.02) return false; } return true; }
    function sortb(a){ return a.slice().sort(function(x, y){ return y.pos - x.pos; }); }
    function tubes(y, hh, model, title, hl){
      var ctx = c.ctx, W = c.W, L = 16, R = 12, cw = (W - L - R) / 5;
      B4.txt(c, title, L, y - 14, B4.pal.ink, 12, "left");
      for (var n = 0; n <= 4; n++){
        var cx = L + (n + 0.5) * cw, bs = bands(model, n);
        B4.rr(c, cx - 13, y, 26, hh, 12, "#f8fafc", n === hl ? B4.pal.red : "#13233a", n === hl ? 3.5 : 1.6);
        bs.forEach(function(b){ var yy = y + hh * (0.18 + 0.7 * b.pos), th = 3 + 9 * b.frac; ctx.fillStyle = b.pos > 0.7 ? "#b42318" : b.pos > 0.3 ? "#5B21B6" : "#1e3f8f"; if (n === 0 || b.frac > 0) ctx.fillRect(cx - 12, yy - th / 2, 24, th); });
        B4.txt(c, "G" + n, cx, y + hh + 12, B4.pal.ink, 11);
      }
    }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, n = g.value, M = mod.value, hh = H * 0.15;
      tubes(32, hh, "s", "Observé (Meselson et Stahl)", n);
      tubes(32 + hh + 52, hh, M, "Prévu : modèle " + (M === "s" ? "semi-conservatif" : M === "c" ? "conservatif" : "dispersif"), n);
      /* molécules à la génération n */
      var my = 32 + 2 * hh + 100, mh = H * 0.14, cnt = Math.pow(2, n), cw = Math.min(34, (W - 24) / cnt);
      B4.txt(c, "Génération " + n + " : " + cnt + " molécule" + (cnt > 1 ? "s" : ""), 12, my - 14, B4.pal.ink, 12, "left"); B4.txt(c, "rouge = brin ancien (¹⁵N) · bleu = brin nouveau (¹⁴N)", 12, my + mh + 18, "#5f6b7a", 11, "left");
      var x0 = (W - cw * cnt) / 2;
      for (var i = 0; i < cnt; i++){
        var xa = x0 + i * cw + cw * 0.3, xb = x0 + i * cw + cw * 0.7;
        function strand(x, kind){
          if (kind === "r") S.draw.line(c, x, my, x, my + mh, "#b42318", 4);
          else if (kind === "b") S.draw.line(c, x, my, x, my + mh, "#1e3f8f", 4);
          else { var seg = 8, f = Math.round(seg / Math.pow(2, n)); for (var q = 0; q < seg; q++) S.draw.line(c, x, my + q * mh / seg, x, my + (q + 1) * mh / seg, (q * 7 % seg) < Math.max(f, n === 0 ? 8 : 0) ? "#b42318" : "#1e3f8f", 4); }
        }
        var ka, kb;
        if (n === 0){ ka = "r"; kb = "r"; }
        else if (M === "s"){ ka = i < 2 ? "r" : "b"; kb = "b"; }
        else if (M === "c"){ ka = i === 0 ? "r" : "b"; kb = i === 0 ? "r" : "b"; }
        else { ka = "m"; kb = "m"; }
        strand(xa, ka); strand(xb, kb);
      }
      var ob = sortb(bands("s", n)), pr = sortb(bands(M, n)), ok = same(ob, pr);
      var old = M === "s" ? (n === 0 ? 2 : 2) : M === "c" ? 2 : 2;
      ro.set(0, cnt); ro.set(1, n === 0 ? "2 (tous)" : (M === "d" ? "dispersés" : "2")); ro.set(2, pr.length + (pr.length > 1 ? " bandes" : " bande")); ro.set(3, ok ? "compatible" : "incompatible");
      nt.set(ok ? (M === "s" ? "Le modèle semi-conservatif prévoit exactement les bandes observées à toutes les générations. " : "À la génération " + n + ", ce modèle prévoit les mêmes bandes que l'observation : il faut regarder une autre génération pour le départager. ") + (n === 0 ? "Génération 0 : une molécule entièrement ancienne (¹⁵N). " : (M === "d" ? "Génération " + n + " : " + cnt + " molécules, toutes mêlant ancien et nouveau. " : "Génération " + n + " : " + cnt + " molécules, dont 2 contiennent un brin ancien. ")) + "(Tubes : bas = ADN lourd ¹⁵N, haut = léger ¹⁴N.)" : "Désaccord avec l'observation à la génération " + n + " : " + (M === "c" ? "ce modèle prévoit une bande lourde et une bande légère (pas de bande hybride)." : "ce modèle prévoit une seule bande de plus en plus légère, alors qu'on observe deux bandes.") + " Il est donc réfuté.", ok ? "ok" : "warn");
    });
  }
});

/* <v8 b4-c08-caryotype> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : les 46 chromosomes d'une cellule en division, vus au microscope, se rangent par paires ; on place le dernier, on lit le caryotype */
/* longueur et position du centromère, en millions de paires de bases (génome humain de référence GRCh38, arrondis) */
var MB = {1: [249, 123], 2: [242, 94], 3: [198, 91], 4: [190, 50], 5: [182, 49], 6: [171, 60], 7: [159, 60], 8: [145, 45], 9: [138, 43], 10: [134, 40], 11: [135, 53], 12: [133, 36], 13: [114, 18], 14: [107, 17], 15: [102, 19], 16: [90, 37], 17: [83, 25], 18: [80, 18], 19: [59, 26], 20: [64, 28], 21: [47, 12], 22: [51, 15], X: [156, 61], Y: [57, 10]};
var RG = [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22, "S"]];
var DEF = {xx: {sx: "XX", f: "46,XX"}, xy: {sx: "XY", f: "46,XY"}, t21: {sx: "XX", f: "47,XX,+21", ex: 21}, t21y: {sx: "XY", f: "47,XY,+21", ex: 21}, tur: {sx: "X", f: "45,X"}, kli: {sx: "XXY", f: "47,XXY"}, ov: {sx: "X", f: "23,X", hap: 1}, sp: {sx: "Y", f: "23,Y", hap: 1}};
function rng(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; }
/* une teinte par paire, comme avec un marquage fluorescent */
var TE = {}, BD = {};
Object.keys(MB).forEach(function(n, i){
  var h = (i * 137.5 + 205) % 360, sat = [0.42, 0.5, 0.36][i % 3], l = [0.52, 0.45, 0.58][(i + (i >> 2)) % 3], a = sat * Math.min(l, 1 - l);
  function q(z){ var k = (z + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }
  TE[n] = "rgb(" + q(0) + "," + q(8) + "," + q(4) + ")";
  var r = rng(300 + 17 * i), m = MB[n][0], x = 0, L = []; while (x < m){ var u = 5 + 11 * r(), b = 5 + 9 * r(); L.push([x + u, Math.min(m, x + u + b), 0.22 + 0.5 * r()]); x += u + b; } BD[n] = L;
});
SFA.sim({
  id: "b4-c08-caryotype", ch: "c08", tag: "Caryotype",
  titre: "Caryotype : range les chromosomes par paires",
  resume: "Les chromosomes d'une cellule en division, en vrac sous le microscope, se rangent par paires : place le dernier, puis lis le caryotype.",
  but: "Les chromosomes se rangent par paires, sauf le dernier : glisse-le à sa place à la souris ou au doigt, en comparant sa taille et ses bandes. Lis alors le nombre de chromosomes, de chromatides et de molécules d'ADN. Clique sur un chromosome pour l'agrandir, ou change de cellule.",
  aRetenir: "Une cellule humaine (hors gamètes) possède 46 chromosomes : 22 paires d'autosomes et 1 paire de chromosomes sexuels (XX ou XY). Les gamètes n'en ont que 23. Avant la réplication, chaque chromosome est formé d'une chromatide (1 molécule d'ADN) ; après, de deux chromatides sœurs : le nombre de chromosomes ne change pas, celui des chromatides double.",
  piege: "Ne confonds pas chromosome (une unité entière) et chromatide (une moitié de chromosome répliqué). 46 chromosomes à deux chromatides = 92 chromatides, pas 92 chromosomes.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 26.6, G = {}, SP = {}, SC = {};
    var st = {T: 0, cl: "xy", s: 0, p: 0, lo: 0, ln: 1, err: "", foc: "", drag: null, auto: 0, wake: 6, last: ""};
    var cell = k.select("Cellule", [["my", "Cellule mystère (au hasard)"], ["xx", "Cellule de femme"], ["xy", "Cellule d'homme"], ["t21", "Trisomie 21"], ["tur", "Syndrome de Turner"], ["kli", "Syndrome de Klinefelter"], ["ov", "Ovule"], ["sp", "Spermatozoïde"]], "my", function(){ stop(); neuf(); });
    var rep = k.seg("Chromatides par chromosome", [["2", "2 (après réplication)"], ["1", "1 (avant réplication)"]], "2", function(){ stop(); st.foc = "rep"; st.lo = 0; }), crep = k.ctrl.lastElementChild;
    k.button("Placer le dernier", function(){ stop(); if (st.s >= 1 && st.p <= 0){ st.auto = 1; st.err = ""; } }, true);
    k.button("Autre cellule", function(){ stop(); if (cell.value !== "my") cell.set("my"); neuf(); });
    var demo = D.demo(k, start), ro = k.readouts(["Chromosomes", "Chromatides", "Molécules d'ADN", "Caryotype"]), nt = D.note(k);
    function neuf(){ var L = ["xx", "xy", "t21", "tur", "kli", "ov", "sp"].filter(function(z){ return z !== st.cl; }); st.cl = cell.value === "my" ? L[Math.floor(Math.random() * L.length)] : cell.value; st.s = 0; st.p = 0; st.auto = 0; st.err = ""; st.foc = ""; st.lo = 0; st.drag = null; }
    function stop(){ if (demo.on){ st.p = st.p > 0.5 ? 1 : 0; st.lo = 0; st.auto = 0; } demo.stop(); st.wake = 6; }
    function start(){ cell.set("my"); rep.set("2"); st.err = ""; st.foc = ""; st.drag = null; st.auto = 0; drive(0); }
    /* ---- démo : tout se déduit du temps t ---- */
    function drive(t){ var b = t >= 17.4; st.cl = b ? "t21y" : "xy"; st.s = b ? 1 : D.u(t, 1.5, 6.3); st.p = b ? D.ease(D.u(t, 19.2, 20.2)) : D.ease(D.u(t, 7.4, 8.4)); st.ln = b ? 21 : 1; st.lo = b ? Math.min(D.ease(D.u(t, 21.8, 22.4)), 1 - D.ease(D.u(t, 26.2, 26.6))) : Math.min(D.ease(D.u(t, 11.8, 12.4)), 1 - D.ease(D.u(t, 16.8, 17.3))); }
    function titre(t){ return D.titre(t, [[0, "Combien de chromosomes ?", ["une cellule humaine en division, vue au microscope", "une cellule humaine, vue au microscope"]],
      [1.6, "On les range par paires", ["même taille, même centromère, mêmes bandes", "même taille, mêmes bandes"]],
      [6.5, "Il en reste un", ["il est petit : à quelle place va-t-il ?"]],
      [8.4, [["46 chromosomes : ", D.INK], ["46,XY", D.BLUE]], ["22 paires, plus X et Y : une cellule d'homme"]],
      [11.8, "Regarde le chromosome 1", ["il a doublé : deux chromatides sœurs", "deux chromatides sœurs"]],
      [13.9, [["46 chromosomes, ", D.INK], ["92 chromatides", D.BLUE]], ["deux chromatides chacun : 2 × 46 = 92 molécules d'ADN", "2 × 46 = 92 molécules d'ADN"]],
      [17.4, "Une autre personne", ["un chromosome de plus : à quelle place va-t-il ?", "un de plus : à quelle place va-t-il ?"]],
      [20.2, [["47,XY,+21", D.BLUE], [" : trisomie 21", D.INK]], ["trois chromosomes 21 au lieu de deux : 47 en tout", "trois chromosomes 21 : 47 en tout"]]]); }
    /* ---- contenu de la cellule : liste ordonnée, le dernier à placer porte der = 1 ---- */
    function liste(cl){ var d = DEF[cl], L = [], i, j; for (i = 1; i <= 22; i++) for (j = 0; j < (d.hap ? 1 : 2); j++) L.push({n: i, sl: i, j: j}); d.sx.split("").forEach(function(x, q){ L.push({n: x, sl: "S", j: q}); }); if (d.ex) L.push({n: d.ex, sl: d.ex, j: 2}); L.forEach(function(z, q){ z.o = q; z.nb = L.filter(function(y){ return y.sl === z.sl; }).length; }); L[L.length - 1].der = 1; return L; }
    /* ---- dessin d'un chromosome : image préparée une fois, réutilisée ---- */
    function image(ctx, n, two, s, w){ var dk = D.dk(ctx), key = [n, two, s.toFixed(3), w.toFixed(2), dk ? 1 : 0].join("|"); if (SP[key]) return SP[key];
      var m = MB[n], Lg = m[0] * s, R = Math.min(4, Math.max(3, 90 / Lg)), cw = w * 5, chh = Lg + w * 2, cv = document.createElement("canvas"), x = cv.getContext("2d"), yc = w + m[1] * s, base = TE[n], bs = dk ? D.shade(base, 0.2) : base; cv.width = Math.ceil(cw * R); cv.height = Math.ceil(chh * R); x.scale(R, R); x.lineJoin = "round";
      function un(sd){ function X(y){ var d = Math.abs(y - yc), arm = y < yc ? m[1] * s : (m[0] - m[1]) * s; return cw / 2 + (sd ? sd * w * (0.34 + 0.19 * Math.min(1, d / (w * 0.9)) + 0.12 * Math.pow(d / arm, 2)) : 0); }
        function tr(a, b, col, lw, dx, cap){ if (b - a < 0.05) return; x.strokeStyle = col; x.lineWidth = lw; x.lineCap = cap; x.beginPath(); for (var i = 0, N = Math.max(2, Math.ceil((b - a) / 1.5)); i <= N; i++){ var y = a + (b - a) * i / N; x.lineTo(X(y) + dx, y); } x.stroke(); }
        var g = Math.min(w * 0.42, m[1] * s * 0.35); tr(yc - g * 1.6, yc + g * 1.6, D.shade(bs, -0.5), w * 0.58, 0, "butt"); tr(yc - g * 1.6, yc + g * 1.6, D.shade(bs, -0.18), w * 0.32, 0, "butt");
        [[w, yc - g], [yc + g, w + Lg]].forEach(function(z){ var a = z[0] + w / 2, b = z[1] - w / 2; if (b < a) a = b = (z[0] + z[1]) / 2, b += 0.06; var hw = Math.min(w, z[1] - z[0] + w * 0.35);
          tr(a, b, D.shade(bs, -0.42), hw, 0, "round"); tr(a, b, bs, hw * 0.8, -w * 0.02, "round");
          x.save(); x.beginPath(); x.rect(0, z[0] + hw * 0.12, cw, z[1] - z[0] - hw * 0.24); x.clip(); BD[n].forEach(function(q){ tr(Math.max(z[0], w + q[0] * s), Math.min(z[1], w + q[1] * s), "rgba(14,20,38," + q[2] * (dk ? 0.85 : 0.8) + ")", hw * 0.8, 0, "butt"); }); x.restore();
          tr(a, b, "rgba(255,255,255," + (dk ? 0.2 : 0.3) + ")", hw * 0.2, -hw * 0.2, "round"); }); }
      if (two){ un(1); un(-1); } else un(0);
      return (SP[key] = {cv: cv, w: cw, h: chh}); }
    function chrom(ctx, n, x, y, a, s, w, o){ o = o || {}; var two = rep.value === "2" && !DEF[st.cl].hap, im = image(ctx, n, two, s, two || w > 12 ? w : w * 1.25); D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); if (a) ctx.rotate(a); if (o.om && !D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; } var z = o.z || 1; ctx.drawImage(im.cv, -im.w * z / 2, -im.h * z / 2, im.w * z, im.h * z); ctx.restore(); }); }
    /* ---- plan du caryotype : quatre rangées, à l'échelle ---- */
    function plan(W){ if (G.W === W) return; var y = 122, s = 0.552, i; G.W = W; G.s = s; G.w = D.clamp((W - 36) / 7 * 0.115, 5, 8.2); G.pas = G.w * 3.35; G.sl = {}; RG.forEach(function(r, q){ var mx = 0, tot = 0, x = 18; r.forEach(function(n){ mx = Math.max(mx, n === "S" ? 156 : MB[n][0]); tot += n === "S" ? 1.45 : 1; }); var u = (W - 36) / tot, yb = y + mx * s; r.forEach(function(n){ var l = u * (n === "S" ? 1.45 : 1); G.sl[n] = {x: x + l / 2, l: l, y0: y, yb: yb, q: q}; x += l; }); if (q === 3) G.pl = [22, y + 2, 22 + Math.min(x - u * 1.45 - 28, 210), y + (156 - 64) * s - 7]; y = yb + 26; }); }
    /* vrac : chaque chromosome est posé là où il gêne le moins les autres */
    function vrac(W, L, cl){ var key = Math.round(W) + cl; if (SC[key]) return SC[key]; var r = rng(4711), P = [], out = [], rx = W / 2 - 30, ry = 232, ex = W < 420 ? 6 : 2.2, ord = L.slice().sort(function(a, b){ return MB[b.n][0] - MB[a.n][0]; });
      ord.forEach(function(z){ var best = null, bd = -1e9, h = MB[z.n][0] * G.s / 2; for (var q = 0; q < 130; q++){ var x = rx * (2 * r() - 1), y = ry * (2 * r() - 1), th = r() * 3.1416, ux = -Math.sin(th), uy = Math.cos(th), d = 1e9, pt = []; for (var j = -2; j <= 2; j++){ var X = x + ux * h * j / 2, Y = y + uy * h * j / 2, e = Math.pow(Math.pow(Math.abs(X / rx), ex) + Math.pow(Math.abs(Y / ry), ex), 1 / ex); if (e > 1) d = Math.min(d, (1 - e) * 200); pt.push([X, Y]); } for (var i = 0; i < P.length && d > bd; i++) for (j = 0; j < 5; j++){ var dd = Math.hypot(P[i][0] - pt[j][0], P[i][1] - pt[j][1]); if (dd < d) d = dd; } if (d > bd){ bd = d; best = [x, y, th, pt]; } }
        best[3].forEach(function(p){ P.push(p); }); out[z.o] = best; }); return (SC[key] = out); }
    function place(z, W, pr){ var S0 = G.sl[z.sl], yy = S0.yb - MB[z.n][0] * G.s / 2; function X(m, j){ return S0.x + (j - (m - 1) / 2) * G.pas; } var pend = DEF[st.cl].ex ? 21 : "S"; return z.sl === pend && !z.der ? [D.lerp(X(z.nb - 1, z.j), X(z.nb, z.j), pr), yy] : [X(z.nb, z.j), yy]; }
    function slotDe(p){ for (var n in G.sl){ var q = G.sl[n]; if (Math.abs(p.x - q.x) < q.l / 2 && p.y > q.y0 - 10 && p.y < q.yb + 18 && !(q.q === 3 && n !== "S" && p.y < G.pl[3])) return n; } return null; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = null, i, L = G.pos || []; if (type !== "move") st.wake = 6;
      if (type === "move" || type === "down") for (i = L.length - 1; i >= 0 && !h; i--){ var z = L[i], dx = p.x - z.x, dy = p.y - z.y, a = -z.a, X = dx * Math.cos(a) - dy * Math.sin(a), Y = dx * Math.sin(a) + dy * Math.cos(a); if (Math.abs(X) < G.w * 1.5 + 2 && Math.abs(Y) < MB[z.z.n][0] * G.s / 2 + 5) h = z; }
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; }
      if (type === "down"){ var ouvert = st.lo > 0.5 && !demo.on; stop(); if (ouvert){ st.lo = 0; k.redraw(); return; } if (h){ st.err = ""; st.drag = {o: h.z.o, z: h.z, dx: p.x - h.x, dy: p.y - h.y, x: h.x, y: h.y, x0: p.x, y0: p.y, a: h.a, mv: 0, on: 1}; if (h.z.der) st.auto = 0; } }
      if (type === "drag" && st.drag && st.drag.on){ st.drag.x = p.x - st.drag.dx; st.drag.y = p.y - st.drag.dy; st.drag.mv = Math.max(st.drag.mv, Math.hypot(p.x - st.drag.x0, p.y - st.drag.y0)); }
      if (type === "up" && st.drag && st.drag.on){ var g = st.drag; g.on = 0; g.r = 0; if (st.s < 1){ st.drag = null; return; }
        if (g.mv < 5){ st.ln = g.z.n; st.lo = 0.01; st.foc = ""; }
        else if (g.z.der){ var n = slotDe({x: g.x, y: g.y}) || slotDe(p), bon = g.z.sl; if (n == null) st.p = 0; else if (String(n) === String(bon)){ st.p = 1; st.foc = ""; g.pose = 1; } else { var m = n === "S" ? null : MB[n][0] / MB[g.z.n][0]; st.p = 0; st.err = n === "S" ? "ses bandes ne sont pas celles d'un chromosome sexuel" : m > 1.13 ? "il est plus petit que le chromosome " + n : m < 0.88 ? "il est plus grand que le chromosome " + n : "presque la taille du " + n + ", mais pas ses bandes"; } } }
      k.redraw(); });
    function loupe(ctx, W, mob){ var u = st.lo, n = st.ln, two = rep.value === "2" && !DEF[st.cl].hap, w = Math.min(W - 44, 370), h = 250, x = (W - w) / 2, y = 212, Lg = Math.min(200, 120 + MB[n][0] * 0.32), s = Lg / MB[n][0], cx = x + (mob ? 62 : 82), cy = y + h / 2, yc = cy - Lg / 2 + MB[n][1] * s, xt = cx + (mob ? 50 : 66), tri = n === DEF[st.cl].ex && st.p >= 1;
      if (tri){ xt = x + (mob ? 142 : 176); Lg = 150; s = Lg / MB[n][0]; }
      ctx.save(); ctx.globalAlpha *= u; ctx.translate(W / 2, y + h / 2); ctx.scale(0.92 + 0.08 * u, 0.92 + 0.08 * u); ctx.translate(-W / 2, -y - h / 2); D.card(ctx, x, y, w, h, 16); D.raw(ctx, function(){ D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 15); ctx.strokeStyle = D.dk(ctx) ? "rgba(140,175,235,.55)" : "rgba(26,95,168,.45)"; ctx.lineWidth = 2; ctx.stroke(); });
      if (tri){ var pz = mob ? 40 : 49; [0, 1, 2].forEach(function(j){ chrom(ctx, n, x + (mob ? 30 : 38) + j * pz, cy, 0, s, mob ? 14 : 17); }); D.T(ctx, "3 chromosomes " + n, xt, y + 74, {s: mob ? 17 : 19, w: 800, a: "left", c: D.OTX}); D.T(ctx, "au lieu de 2", xt, y + 100, {s: mob ? 14.5 : 16, w: 800, a: "left"}); D.T(ctx, two ? "2 chromatides chacun" : "1 chromatide chacun", xt, y + 146, {s: mob ? 13.5 : 14.5, w: 700, a: "left"}); D.T(ctx, "47 chromosomes en tout", xt, y + 168, {s: mob ? 13.5 : 14.5, w: 700, a: "left"}); ctx.restore(); return; }
      chrom(ctx, n, cx, cy, 0, s, 24); D.line(ctx, [[cx + (two ? 23 : 13), yc], [xt - 6, yc]], D.MUT, 1.4);
      var yt = [y + 34, y + 72, y + 96], ce = D.clamp(yc, y + 122, y + 178); if (Math.abs(ce - yc) > 1) ce = yc < y + 122 ? y + 122 : ce;
      D.T(ctx, "Chromosome " + n, xt, yt[0], {s: mob ? 17 : 19, w: 800, a: "left"}); D.T(ctx, two ? "2 chromatides sœurs" : "1 chromatide", xt, yt[1], {s: mob ? 14.5 : 16, w: 800, a: "left", c: D.BLUE}); D.fit(ctx, [two ? "= 2 molécules d'ADN identiques" : "= 1 molécule d'ADN", "= 2 molécules d'ADN"], xt, yt[2], x + w - 12 - xt, {s: mob ? 13.5 : 15, w: 700, a: "left"});
      if (ce !== yc) D.line(ctx, [[xt - 6, yc], [xt - 6, ce]], D.MUT, 1.4); D.T(ctx, "centromère", xt, ce, {s: mob ? 13.5 : 14.5, w: 700, a: "left", c: D.MUT});
      D.T(ctx, "≈ " + MB[n][0] + " millions de paires", xt, y + h - 44, {s: 13.5, w: 700, a: "left"}); D.T(ctx, two ? "de bases par chromatide" : "de bases", xt, y + h - 25, {s: 13.5, w: 700, a: "left"}); ctx.restore(); }
    /* ---- image ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), t = demo.t, on = demo.on, d = DEF[st.cl], two = rep.value === "2" && !d.hap, L = liste(st.cl), N = L.length, tri = st.s >= 1, ok = st.p >= 1, big, sm; plan(W); var SCAT = vrac(W, L, st.cl), cx = W / 2, cy = 350, i;
      crep.style.display = d.hap ? "none" : "";
      var nch = N * (two ? 2 : 1), sexe = {XX: "une cellule de femme", XY: "une cellule d'homme"}[d.sx];
      if (on){ var h = titre(t); big = h[1]; sm = h[2]; }
      else if (!tri){ big = "On les range par paires"; sm = ["même taille, même centromère, mêmes bandes", "même taille, mêmes bandes"]; }
      else if (st.lo > 0.3){ var hm = L.filter(function(z){ return z.sl === (typeof st.ln === "number" ? st.ln : "S") && (!z.der || ok); }).length, der = L[N - 1]; big = "Chromosome " + st.ln + " : " + (two ? "2 chromatides" : "1 chromatide"); sm = typeof st.ln === "number" ? [hm > 1 ? "paire " + st.ln + " : deux chromosomes homologues" : "un seul chromosome " + st.ln + " : c'est un gamète", hm > 1 ? "paire " + st.ln + " : deux homologues" : "un seul chromosome " + st.ln] : ["un des chromosomes sexuels"]; if (d.ex && st.ln === 21){ if (ok){ big = [["3 chromosomes 21", D.BLUE]]; sm = ["au lieu de deux : trisomie 21"]; } else sm = ["deux chromosomes 21 déjà rangés"]; } }
      else if (!ok){ big = st.err ? "Ce n'est pas sa place" : "À toi : place le dernier"; sm = st.err ? [st.err] : ["glisse-le près de ceux qui lui ressemblent", "glisse-le à sa place"]; }
      else if (st.foc === "rep" && !d.hap){ big = [[N + " chromosomes, ", D.INK], [nch + " chromatides", D.BLUE]]; sm = two ? ["après réplication : deux chromatides chacun", "après réplication : deux chacun"] : ["avant réplication : une seule chromatide chacun", "avant réplication : une chacun"]; }
      else { var F = [d.f, D.BLUE]; big = {xx: [["46 chromosomes : "], F], xy: [["46 chromosomes : "], F], t21: [F, [" : trisomie 21"]], t21y: [F, [" : trisomie 21"]], tur: [F, [" : syndrome de Turner"]], kli: [F, [" : Klinefelter"]], ov: [["23 chromosomes : "], F], sp: [["23 chromosomes : "], F]}[st.cl]; sm = {xx: ["22 paires, plus X et X : " + sexe], xy: ["22 paires, plus X et Y : " + sexe], t21: ["trois chromosomes 21 au lieu de deux : 47 en tout", "trois chromosomes 21 : 47 en tout"], tur: ["un seul chromosome sexuel, un X : 45 en tout", "un seul X : 45 en tout"], kli: ["syndrome de Klinefelter : deux X et un Y", "deux X et un Y : 47 en tout"], ov: ["un ovule : un seul de chaque paire, et un X", "un ovule : un seul de chaque paire"], sp: ["un spermatozoïde : un de chaque paire, ici un Y", "un spermatozoïde, ici avec un Y"]}[st.cl === "t21y" ? "t21" : st.cl]; }
      D.head(ctx, W, big, sm); D.card(ctx, 10, 90, W - 20, 520);
      /* champ du microscope */
      var fm = 1 - D.ease(D.u(st.s, 0, 0.4)), fb = D.ease(D.u(st.s, 0.05, 0.4)); if (fm > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= fm; if (mob) D.rr(ctx, 18, cy - 250, W - 36, 500, 46); else { ctx.beginPath(); ctx.ellipse(cx, cy, W / 2 - 18, 248, 0, 0, 6.2832); } ctx.fillStyle = D.rad(ctx, cx, cy, 60, 280, dk ? [[0, "#22365a"], [1, "#101b30"]] : [[0, "#fdfcf8"], [0.7, "#f1f0ea"], [1, "#d9dce2"]]); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = dk ? "#4d678f" : "#aab6c6"; ctx.stroke(); ctx.restore(); });
      /* cases du caryotype */
      ctx.save(); ctx.globalAlpha *= fb; D.T(ctx, "Caryotype", 24, 108, {s: 14, w: 800, a: "left"}); D.T(ctx, ok ? N + " chromosomes" : tri ? N - 1 + " rangés, 1 à placer" : Math.min(N - 1, L.filter(function(z){ return st.s >= 0.78 * z.o / (N - 1) + 0.2; }).length) + " rangés", W - 24, 108, {s: 14, w: 800, a: "right", c: ok ? D.BLUE : D.MUT});
      var pend = d.ex ? 21 : "S", hot = ok || st.p > 0 ? pend : null; if (st.lo > 0 && !on && hot === null) hot = null;
      Object.keys(G.sl).forEach(function(n){ var q = G.sl[n], me = hot !== null && String(hot) === n; D.raw(ctx, function(){ D.line(ctx, [[q.x - q.l / 2 + 5, q.yb + 3.5], [q.x + q.l / 2 - 5, q.yb + 3.5]], dk ? "#3a4c6b" : "#c3cedb", me ? 0.01 : 1.4);
          if (me){ ctx.save(); ctx.globalAlpha *= D.u(st.p, 0.5, 1); var yh = q.yb - (n === "S" ? 156 : MB[n][0]) * G.s - 5, wh = Math.min(q.l - 4, Math.max(q.l * 0.72, G.pas * 3 + 6)); D.rr(ctx, q.x - wh / 2, yh, wh, q.yb + 21 - yh, 8); ctx.fillStyle = dk ? "rgba(244,197,66,.15)" : "rgba(224,138,30,.13)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(244,197,66,.7)" : "rgba(200,120,20,.6)"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); } });
        var lab = n === "S" ? (ok ? d.sx.split("").join(" ") : (d.ex ? d.sx.split("") : d.sx.split("").slice(0, -1).concat("?")).join(" ")) : n; D.T(ctx, lab, q.x, q.yb + 12.5, {s: 13, w: 800, c: me ? D.OTX : D.MUT}); });
      ctx.restore();
      /* plateau du dernier chromosome */
      var P = G.pl, der = L[N - 1], al = D.u(st.s, 0.9, 1) * (1 - D.u(st.p, 0.4, 1)), px = P[0] + (P[2] - P[0]) * 0.69, py = (P[1] + P[3]) / 2; if (al > 0){ ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ D.rr(ctx, P[0], P[1], P[2] - P[0], P[3] - P[1], 10); ctx.fillStyle = dk ? "#1d2f4e" : "#f0f4f9"; ctx.fill(); ctx.setLineDash([5, 4]); ctx.strokeStyle = dk ? "#5f7ba6" : "#9fb0c6"; ctx.lineWidth = 1.4; ctx.stroke(); }); D.T(ctx, "le dernier", P[0] + 13, py, {s: 14, w: 800, a: "left"}); ctx.restore(); }
      /* chromosomes */
      var pos = []; L.forEach(function(z){ var B = SCAT[z.o], x0 = cx + B[0] + 1.6 * Math.sin(st.T * 1.3 + z.o * 1.7), y0 = cy + B[1] + 1.6 * Math.cos(st.T * 1.1 + z.o * 2.3), a0 = B[2] > 1.5708 ? B[2] - 3.1416 : B[2], u = D.ease(D.u(st.s, 0.78 * z.o / (N - 1), 0.78 * z.o / (N - 1) + 0.22)), Q = place(z, W, st.p), x, y, a;
        if (st.cl === "t21y" && on && z.der){ u = 1; var en = D.ease(D.u(t, 17.4, 18.3)); }
        if (z.der){ var Q1 = Q; Q = [D.lerp(px, Q1[0], st.p), D.lerp(py, Q1[1], st.p) - (st.p < 1 ? 26 * Math.sin(3.1416 * st.p) : 0), 1.5708 * (1 - st.p)]; if (en != null) Q[0] = D.lerp(W + 60, px, en) + (st.p > 0 ? Q1[0] - px : 0) * st.p; } else Q[2] = 0;
        x = D.lerp(x0, Q[0], u); y = D.lerp(y0, Q[1], u) - 26 * Math.sin(3.1416 * u); a = D.lerp(a0, Q[2], u);
        var g = st.drag; if (g && g.o === z.o){ if (g.on){ x = g.x; y = g.y; a = g.a * (g.a ? Math.max(0, 1 - g.mv / 40) : 0); g.a1 = a; } else { var e = D.ease(g.r); x = D.lerp(g.x, x, e); y = D.lerp(g.y, y, e); a = D.lerp(g.a1 || 0, a, e); } }
        pos.push({z: z, x: x, y: y, a: a, u: u, h: g && g.o === z.o ? 2 : u > 0 && u < 1 ? 1 : 0}); }); pos.sort(function(a, b){ return a.h - b.h; }); G.pos = pos;
      ctx.save(); D.rr(ctx, 11, 91, W - 22, 518, 11); ctx.clip(); if (st.lo > 0) ctx.globalAlpha *= 1 - 0.72 * st.lo; pos.forEach(function(q){ chrom(ctx, q.z.n, q.x, q.y, q.a, G.s, G.w, {om: q.h > 0}); }); ctx.restore();
      if (!on && tri && !ok && !st.drag && !st.auto && st.lo <= 0) D.appel(ctx, px, py, Math.min(24, MB[der.n][0] * G.s / 2 + 3), D.ORANGE, st.T);
      if (st.lo > 0) loupe(ctx, W, mob);
      V.end();
      /* ---- cases et note ---- */
      var vu = on ? t >= 8.4 && t < 17.4 || t >= 20.2 : ok, vc = on ? t >= 13.9 && t < 17.4 || t >= 20.2 : ok; ro.set(0, vu ? N : "?"); ro.set(1, vc ? nch : "?"); ro.set(2, vc ? nch : "?"); ro.set(3, vu ? d.f : "?");
      var fin = " Les couleurs sont ajoutées, une par paire ; les longueurs sont à l'échelle, les bandes sont schématiques.", tx, kd = "";
      if (!vu) tx = "On photographie les chromosomes pendant la division, quand ils sont bien visibles, puis on les classe du plus grand au plus petit." + fin;
      else { tx = "<b>" + d.f + ".</b> " + (d.hap ? N + " chromosomes : un seul de chaque paire (22 autosomes et 1 chromosome sexuel). Un gamète n'a qu'une chromatide par chromosome ; on ne fait pas son caryotype en routine, il est dessiné ici condensé pour compter." : (N - d.sx.length) + " autosomes + " + d.sx.length + " chromosome" + (d.sx.length > 1 ? "s sexuels" : " sexuel") + " = " + N + ". " + (vc ? (two ? "Après réplication : " + N + " × 2 = " + nch + " chromatides." : "Avant réplication : " + N + " chromatides. En réalité, l'ADN est alors déroulé et les chromosomes ne se voient pas ; ils sont dessinés condensés pour compter.") : ""));
        if (d.ex) tx += " Une personne porteuse d'une trisomie 21 a un chromosome 21 de plus dès la conception ; son développement et sa santé varient beaucoup d'une personne à l'autre."; if (st.cl === "tur") tx += " Le syndrome de Turner concerne des filles et des femmes ; ses effets sont très variables."; if (st.cl === "kli") tx += " Le syndrome de Klinefelter concerne des garçons et des hommes ; beaucoup l'ignorent, car les signes sont souvent discrets."; tx += fin; kd = "ok"; }
      nt(tx, st.err && !on ? "warn" : kd);
    }
    start(); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.s < 1) st.s = Math.min(1, st.s + dt / 3); if (st.auto && st.p < 1){ st.p = Math.min(1, st.p + dt / 0.8); if (st.p >= 1) st.auto = 0; } if (st.lo > 0 && st.lo < 1) st.lo = Math.min(1, st.lo + dt * 4); var g = st.drag; if (g && !g.on){ g.r += dt * 3.2; if (g.r >= 1) st.drag = null; } }
      render(); }).play();
  }
});
})();
/* </v8 b4-c08-caryotype> */

SFA.sim({
  id:"b4-c08-genome", ch:"c08", tag:"Échelles · original",
  titre:"L'ADN bout à bout : quelle longueur ?",
  resume:"L'ADN se déroule en 3D, du chromosome à la double hélice ; mets bout à bout l'ADN d'une ou de milliards de cellules et compare-le à des distances connues.",
  but:"Regarde l'ADN se dérouler : chromosome condensé, puis nucléosomes (l'ADN enroulé autour des histones), puis double hélice où chaque paire de bases occupe 0,34 nm. Glisse sur la molécule pour la tourner. Choisis un organisme et un nombre de cellules (curseur, ou glisse dans la bande du bas) : lis la longueur d'ADN, sa compaction et la distance connue qui s'en approche.",
  aRetenir:"Longueur d'ADN = nombre de paires de bases × 0,34 nm. Une cellule humaine contient ≈ 6,2·10⁹ paires de bases (2 jeux de 3,1·10⁹), soit ≈ 2 m d'ADN dans un noyau d'≈ 6 µm : l'ADN est compacté ≈ 350 000 fois, enroulé autour de protéines (histones) puis replié en chromosomes. Bout à bout, l'ADN de toutes les cellules à noyau d'un corps humain (≈ 3·10¹² cellules) ferait ≈ 6 milliards de km, soit ≈ 40 fois la distance Terre–Soleil.",
  piege:"Ordres de grandeur seulement (valeurs arrondies). Le corps compte ≈ 3·10¹³ cellules, mais ≈ 85 % d'entre elles (globules rouges, plaquettes) n'ont pas de noyau, donc pas d'ADN : il reste ≈ 3·10¹² cellules à noyau. Une bactérie n'a pas de noyau : son chromosome unique et circulaire est replié dans le cytoplasme, compacté par d'autres protéines que les histones. La taille du génome ne mesure pas la « complexité » d'un organisme. Sur le dessin, les trois niveaux d'enroulement ne sont pas à la même échelle.",
  build:function(k, S){
    var c = k.canvas(570), D = S.draw;
    try { Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return (w < 480 ? 520 : 570) / Math.max(260, w); }}); c.resize(); } catch (e){}
    var org = k.select("Organisme", [["ec","Bactérie E. coli (1 chromosome)"],["ye","Levure (cellule haploïde)"],["dm","Mouche drosophile (diploïde)"],["hu","Humain (diploïde)"]], "hu");
    var ne = k.slider("Nombre de cellules", 0, 14, 1, 0, "", function(){ body = false; });
    var body = false; k.button("Tout ton corps (cellules à noyau, ≈ 3·10¹²)", function(){ body = true; org.set("hu"); ne.set(12); });
    var neLab = ne.el.parentNode.querySelector("label span"), neOut = ne.el.parentNode.querySelector("output"); if (neOut) neOut.style.display = "none";
    var ro = k.readouts(["Paires de bases par cellule", "ADN par cellule", "Compaction (ADN ÷ taille du noyau ou de la cellule)", "Longueur d'ADN totale"]);
    var nt = k.note("", "");
    var DAT = {ec:{n:"E. coli", bp:4.6e6, d:2e-6, lab:"bactérie (2 µm)", cont:"une bactérie de 2 µm"}, ye:{n:"levure", bp:1.2e7, d:5e-6, lab:"cellule (5 µm)", cont:"une cellule de 5 µm"}, dm:{n:"drosophile", bp:2.8e8, d:5e-6, lab:"noyau (≈ 5 µm)", cont:"un noyau de 5 µm"}, hu:{n:"humain", bp:6.2e9, d:6e-6, lab:"noyau (6 µm)", cont:"un noyau de 6 µm"}};
    var BM = [["l'épaisseur d'un cheveu", 7e-5, "hair", "70 µm"], ["une fourmi", 5e-3, "ant", "5 mm"], ["une règle", 0.3, "ruler", "30 cm"], ["ta taille", 1.7, "person", "1,70 m"], ["la tour Eiffel", 330, "eiffel", "330 m"], ["la France du nord au sud", 1e6, "road", "≈ 1 000 km"], ["le tour de la Terre", 4.0e7, "earth", "40 000 km"], ["la distance Terre–Lune", 3.84e8, "moon", "384 000 km"], ["la distance Terre–Soleil", 1.5e11, "sun", "150 millions de km"]];
    var SEQ = "ATGCGTACCTAGGCATTCGAATGCCGTAACGGTTACAGCT", COMP = {A:"T", T:"A", G:"C", C:"G"};
    var BC = {A:[86,160,116], T:[200,104,100], G:[86,122,206], C:[214,170,70]};
    var cam = {yaw:-0.3, pitch:0.28, roll:0, hold:false}, tm = 0, grow = 1, lastKey = "", G = {};
    function sup(n){ return String(n).replace(/-/g, "⁻").replace(/\d/g, function(q){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[q]; }); }
    function sci(x, d){ var e = Math.floor(Math.log10(x) + 1e-9), m = x / Math.pow(10, e); if (m >= 9.995 && d === 0){ m = 1; e++; } return S.fmt(m, d === undefined ? 1 : d) + "·10" + sup(e); }
    function B5w(ctx, s, x, y, mw){ var w = s.split(" "), l = "", n = 0; w.forEach(function(m){ var t2 = l ? l + " " + m : m; if (ctx.measureText(t2).width > mw && l){ D.text(c, l, x, y + n * 14, {size: 11, color: "#2c3a4e", weight: 700, align: "left"}); n++; l = m; } else l = t2; }); if (l) D.text(c, l, x, y + n * 14, {size: 11, color: "#2c3a4e", weight: 700, align: "left"}); }
    function sig2(x){ var e = Math.floor(Math.log10(x)) - 1; return Math.round(x / Math.pow(10, e)) * Math.pow(10, e); }
    function grp(x){ return S.fmt(x, 0).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); }
    function len(m){
      if (m < 1e-6) return S.fmt(m * 1e9, 0) + " nm";
      if (m < 1e-3) return S.fmt(m * 1e6, m < 1e-5 ? 1 : 0) + " µm";
      if (m < 1e-2) return S.fmt(m * 1e3, 1) + " mm";
      if (m < 1) return S.fmt(m * 100, 1) + " cm";
      if (m < 1e3) return S.fmt(m, m < 10 ? 1 : 0) + " m";
      if (m < 1e6) return S.fmt(m / 1e3, m < 1e4 ? 1 : 0) + " km";
      var km = m / 1e3, dg = body ? 0 : 1;
      if (km < 1e6) return grp(sig2(km)) + " km";
      if (km < 1e9) return S.fmt(km / 1e6, km < 1e7 ? dg : 0) + " millions de km";
      if (km < 1e12) return S.fmt(km / 1e9, km < 1e10 ? dg : 0) + " milliards de km";
      return grp(sig2(km / 1e12)) + "000 milliards de km";
    }
    /* ---------- petite 3D faite main : roulis (rotation propre de la molécule), lacet, tangage ---------- */
    function P(x, y, z){
      var cr = Math.cos(cam.roll), sr = Math.sin(cam.roll), y1 = cr * y - sr * z, z1 = sr * y + cr * z;
      var cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), x2 = cy * x + sy * z1, z2 = -sy * x + cy * z1;
      var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch), y3 = cp * y1 - sp * z2, z3 = sp * y1 + cp * z2;
      var f = 14 / (14 + z3);
      return {x:G.cx + x2 * f * G.sc, y:G.cy - y3 * f * G.sc, z:z3, k:f};
    }
    function mix(a, b, t){ return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
    function css(a, al){ return "rgba(" + Math.round(a[0]) + "," + Math.round(a[1]) + "," + Math.round(a[2]) + "," + (al === undefined ? 1 : al) + ")"; }
    var IT = [];
    function fogc(col, z){ var f = Math.max(0, Math.min(1, (z + 3) / 6)); return mix(col, [236, 241, 248], f * 0.55); }
    function tube(a, b, r, col, al, hl){
      var p = P(a[0], a[1], a[2]), q = P(b[0], b[1], b[2]), z = (p.z + q.z) / 2, w = 2 * r * (p.k + q.k) / 2 * G.sc;
      IT.push({z:z, f:function(ctx){
        var base = fogc(col, z); ctx.globalAlpha = al === undefined ? 1 : al; ctx.lineCap = "round";
        var dx = q.x - p.x, dy = q.y - p.y, L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
        var ws = [1, .62, .26], cs = [mix(base, [10, 15, 40], .38), base, mix(base, [255, 255, 255], hl === undefined ? .55 : hl)], off = [0, -.12, -.3];
        for (var i = 0; i < 3; i++){ var o = off[i] * w; ctx.strokeStyle = css(cs[i]); ctx.lineWidth = Math.max(.7, w * ws[i]); ctx.beginPath(); ctx.moveTo(p.x + nx * o, p.y + ny * o); ctx.lineTo(q.x + nx * o, q.y + ny * o); ctx.stroke(); }
        ctx.globalAlpha = 1; }});
    }
    function ball(a, r, col){
      var p = P(a[0], a[1], a[2]), rr = r * p.k * G.sc;
      IT.push({z:p.z, f:function(ctx){
        var base = fogc(col, p.z), g = ctx.createRadialGradient(p.x - rr * .35, p.y - rr * .4, rr * .1, p.x, p.y, rr);
        g.addColorStop(0, css(mix(base, [255, 255, 255], .6))); g.addColorStop(.55, css(base)); g.addColorStop(1, css(mix(base, [10, 10, 30], .45)));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, rr, 0, 6.2832); ctx.fill(); }});
    }
    function flush(ctx){ IT.sort(function(a, b){ return b.z - a.z; }); for (var i = 0; i < IT.length; i++) IT[i].f(ctx); IT = []; }
    /* ---------- trajet de la molécule ---------- */
    var X0 = -3.3, XC = -1.55, XN = 0.3, X1 = 3.3, PITCH = 1.25, R = 0.42, BP = PITCH / 10;
    function scene3d(bact){
      var flow = (tm * 0.22) % (BP * 10), i, x;
      /* chromosome en X : deux chromatides sœurs, chacune faite de la fibre de chromatine très enroulée */
      var prev = null, XCh = -2.45, exitP = null, rl = cam.roll; cam.roll = 0;   /* le chromosome ne tourne pas sur lui-même */
      if (bact){
        /* chromosome unique et circulaire, replié en boucles (pas de centromère, pas d'histones) */
        var nB = 360, first = null;
        for (var q = 0; q <= nB; q++){
          var th = q / nB * 2 * Math.PI, rr0 = 0.78 + 0.24 * Math.sin(7 * th), a2 = th * 40;
          var pt = [XCh + rr0 * Math.cos(th) * 0.75 + 0.06 * Math.cos(a2), rr0 * Math.sin(th) * 1.1 + 0.06 * Math.sin(a2), 0.18 * Math.sin(3 * th) + 0.06 * Math.sin(a2 + 1)];
          if (prev) tube(prev, pt, 0.07, [118, 124, 156], 1, 0.18); else first = pt;
          prev = pt;
        }
        exitP = [XCh + 0.78 * 0.75, 0, 0];
      } else [-1, 1].forEach(function(s){
        prev = null; var nC = 220;
        for (var q = 0; q <= nC; q++){
          var u = q / nC, d = Math.abs(u - 0.5) * 2, ax = XCh + s * (0.14 + 0.46 * Math.pow(d, 1.5)), ay = 1.35 - 2.7 * u;
          var env = Math.min(1, Math.min(u, 1 - u) * 10), cr = 0.27 * Math.max(0.3, env) * (bact ? 0.9 : 1), a2 = u * 2 * Math.PI * 17 + s;
          var pt = [ax + cr * Math.cos(a2) * 0.9, ay + 0.04 * Math.sin(a2 * 3), cr * Math.sin(a2) + s * 0.05];
          if (prev) tube(prev, pt, 0.095, s < 0 ? [112, 118, 150] : [124, 128, 158], 1, 0.18);
          prev = pt;
        }
        if (s > 0) exitP = prev;
      });
      if (!bact) ball([XCh, 0, 0], 0.12, [244, 197, 66]);
      var axP = [XC + 0.05, 0, 0]; tube(exitP, axP, 0.04, [52, 86, 160]); cam.roll = rl;
      prev = axP;
      /* nucléosomes : collier de perles */
      var nN = 5, beads = [];
      for (i = 0; i < nN; i++){ var bx = XC + 0.38 + i * (XN - XC - 0.5) / (nN - 1); beads.push([bx, (i % 2 ? 0.2 : -0.2), (i % 2 ? -0.12 : 0.14)]); }
      var last = prev;
      beads.forEach(function(b, j){
        if (!bact) ball(b, 0.2, [226, 150, 64]);
        /* ADN enroulé (≈ 1,7 tour) autour de l'octamère d'histones */
        var pts = [], n = 28;
        for (var q = 0; q <= n; q++){ var t = q / n, ang = t * 2 * Math.PI * 1.7 + tm * 0.6, rr2 = 0.25; pts.push([b[0] - 0.12 + t * 0.24, b[1] + rr2 * Math.cos(ang), b[2] + rr2 * Math.sin(ang)]); }
        tube(last, pts[0], 0.04, [52, 86, 160]);
        for (q = 1; q <= n; q++) tube(pts[q - 1], pts[q], 0.04, [52, 86, 160]);
        last = pts[n];
      });
      /* double hélice : deux brins et les paires de bases, qui défilent */
      var start = [XN + 0.12, 0, 0];
      tube(last, start, 0.04, [52, 86, 160]);
      function strand(x, s){ var ang = 2 * Math.PI * (x - XN - flow) / PITCH + s; return [x, R * Math.cos(ang), R * Math.sin(ang)]; }
      var OFF = 2.3, st = XN + 0.12, n2 = Math.round((X1 - st) / 0.05);
      for (i = 0; i < n2; i++){
        var xa = st + i * 0.05, xb = xa + 0.05, ga = Math.min(1, (xa - st) / 0.35);
        var A1 = strand(xa, 0), B1 = strand(xb, 0), A2 = strand(xa, OFF), B2 = strand(xb, OFF);
        A1[1] *= ga; A1[2] *= ga; A2[1] *= ga; A2[2] *= ga; var gb = Math.min(1, (xb - st) / 0.35); B1[1] *= gb; B1[2] *= gb; B2[1] *= gb; B2[2] *= gb;
        tube(A1, B1, 0.075, [40, 70, 140]); tube(A2, B2, 0.075, [30, 120, 140]);
      }
      var k0 = Math.ceil((st + 0.3 - XN - flow) / BP);
      for (x = XN + flow + k0 * BP, i = 0; x < X1 - 0.04; x += BP, i++){
        var idx = ((k0 + i) % SEQ.length + SEQ.length) % SEQ.length, b1 = SEQ[idx], b2 = COMP[b1];
        var p1 = strand(x, 0), p2 = strand(x, OFF), mid = [x, (p1[1] + p2[1]) / 2, (p1[2] + p2[2]) / 2];
        tube(p1, mid, 0.05, BC[b1]); tube(mid, p2, 0.05, BC[b2]);
      }
      return {flow:flow, strand:strand};
    }
    /* texte ajusté : réduit jusqu'à 11 px, puis passe à la ligne */
    function fit(txt, x, y, maxW, size, o){
      var ctx = c.ctx, s = size, al = o.align || "center"; ctx.save();
      for (; s > 11; s -= 0.5){ ctx.font = (o.weight || 700) + " " + s + "px Mulish, system-ui, sans-serif"; if (ctx.measureText(txt).width <= maxW) break; }
      ctx.font = (o.weight || 700) + " " + s + "px Mulish, system-ui, sans-serif";
      var lines = [txt];
      if (ctx.measureText(txt).width > maxW){ var w = txt.split(" "), l = ""; lines = []; w.forEach(function(m){ var t2 = l ? l + " " + m : m; if (ctx.measureText(t2).width > maxW && l){ lines.push(l); l = m; } else l = t2; }); if (l) lines.push(l); }
      ctx.restore();
      var y0 = o.up ? y - (lines.length - 1) * (s + 3) : y;
      lines.forEach(function(L, i){ D.text(c, L, x, y0 + i * (s + 3), {size:s, color:o.color, weight:o.weight || 700, align:al}); });
      return lines.length;
    }
    function benchmark(L){ var b = BM[0]; for (var i = 0; i < BM.length; i++) if (BM[i][1] <= L) b = BM[i]; return b; }
    function icon(ctx, kind, x, y, s){
      ctx.save(); ctx.translate(x, y); ctx.lineCap = "round"; ctx.lineJoin = "round";
      var g;
      if (kind === "person"){ g = ctx.createLinearGradient(-s * .3, 0, s * .3, 0); g.addColorStop(0, "#5c6f86"); g.addColorStop(1, "#33445a"); ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(0, -s * .82, s * .12, 0, 7); ctx.fill(); D.rrect({ctx:ctx}, -s * .16, -s * .67, s * .32, s * .4, s * .1); ctx.fill();
        ctx.fillRect(-s * .14, -s * .3, s * .11, s * .3); ctx.fillRect(s * .03, -s * .3, s * .11, s * .3); }
      else if (kind === "eiffel"){ ctx.strokeStyle = "#6b5a45"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-s * .3, 0); ctx.quadraticCurveTo(-s * .08, -s * .4, 0, -s); ctx.quadraticCurveTo(s * .08, -s * .4, s * .3, 0); ctx.moveTo(-s * .2, -s * .3); ctx.lineTo(s * .2, -s * .3); ctx.moveTo(-s * .1, -s * .58); ctx.lineTo(s * .1, -s * .58); ctx.stroke(); }
      else if (kind === "earth" || kind === "moon" || kind === "sun"){ var col = kind === "earth" ? ["#9cd0ff", "#2f6fb7", "#173f73"] : kind === "moon" ? ["#f2f2f2", "#b8bcc4", "#6f7580"] : ["#fff6c2", "#f6b21b", "#d46a0a"];
        g = ctx.createRadialGradient(-s * .12, -s * .55, s * .04, 0, -s * .42, s * .42); g.addColorStop(0, col[0]); g.addColorStop(.6, col[1]); g.addColorStop(1, col[2]); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -s * .42, s * .4, 0, 7); ctx.fill();
        if (kind === "earth"){ ctx.fillStyle = "rgba(70,150,80,.85)"; ctx.beginPath(); ctx.ellipse(-s * .1, -s * .5, s * .14, s * .09, .5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(s * .12, -s * .3, s * .1, s * .07, -.3, 0, 7); ctx.fill(); } }
      else if (kind === "ruler"){ g = ctx.createLinearGradient(0, -s * .3, 0, 0); g.addColorStop(0, "#f7e2a6"); g.addColorStop(1, "#d8b45e"); ctx.fillStyle = g; ctx.fillRect(-s * .45, -s * .28, s * .9, s * .26); ctx.strokeStyle = "#7a5b1d"; ctx.lineWidth = 1; for (var q = 0; q < 9; q++){ ctx.beginPath(); ctx.moveTo(-s * .4 + q * s * .1, -s * .28); ctx.lineTo(-s * .4 + q * s * .1, -s * (q % 2 ? .2 : .14)); ctx.stroke(); } }
      else if (kind === "ant"){ ctx.fillStyle = "#3a2b20"; [[-.25, .1], [0, .09], [.24, .13]].forEach(function(e){ ctx.beginPath(); ctx.ellipse(e[0] * s, -s * .2, e[1] * s * 1.3, e[1] * s, 0, 0, 7); ctx.fill(); }); ctx.strokeStyle = "#3a2b20"; ctx.lineWidth = 1.2; for (q = -1; q <= 1; q++){ ctx.beginPath(); ctx.moveTo(q * s * .06, -s * .2); ctx.lineTo(q * s * .14, -s * .02); ctx.stroke(); } }
      else if (kind === "hair"){ ctx.strokeStyle = "#4a3426"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-s * .4, -s * .1); ctx.bezierCurveTo(-s * .1, -s * .6, s * .1, s * .1, s * .4, -s * .5); ctx.stroke(); }
      else if (kind === "road"){ ctx.strokeStyle = "#7b8694"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-s * .4, -s * .05); ctx.quadraticCurveTo(0, -s * .55, s * .4, -s * .25); ctx.stroke(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.setLineDash([]); }
      ctx.restore();
    }
    var lp = k.loop(function(dt){ tm += dt; if (!cam.hold) cam.roll += dt * 0.25; grow = Math.min(1, grow + dt * 0.7); k.redraw(); });
    lp.play();
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    var dr = null;
    c.pointer(function(t, p){
      if (t === "down"){ dr = p.y < G.split ? {m:"rot", x:p.x, y:p.y} : {m:"n"}; cam.hold = dr.m === "rot"; }
      if ((t === "down" || t === "drag") && dr && dr.m === "n"){ var v = Math.round((p.x - G.bx0) / (G.bx1 - G.bx0) * 14); v = Math.max(0, Math.min(14, v)); if (v !== ne.value || body){ ne.set(v); body = false; } k.redraw(); }
      else if (t === "drag" && dr && dr.m === "rot"){ cam.yaw = Math.max(-1.0, Math.min(0.5, cam.yaw - (p.x - dr.x) * 0.006)); cam.pitch = Math.max(-0.1, Math.min(0.45, cam.pitch + (p.y - dr.y) * 0.006)); dr.x = p.x; dr.y = p.y; }
      if (t === "up"){ dr = null; cam.hold = false; }
    });
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, d = DAT[org.value], Lc = d.bp * 0.34e-9, N = body ? 3e12 : Math.pow(10, ne.value), Lt = Lc * N, ph = W < 480;
      if (body && org.value !== "hu") body = false;
      if (neLab) neLab.textContent = "Nombre de cellules : " + (body ? "≈ 3·10¹² (tout ton corps)" : ne.value <= 3 ? grp(Math.pow(10, ne.value)) + " (10" + sup(ne.value) + ")" : "10" + sup(ne.value));
      var key = org.value + ne.value + body; if (key !== lastKey){ if (lastKey) grow = 0; lastKey = key; }
      c.clear();
      var split = Math.round(H * 0.56); G.split = split;
      /* ---------- fond de la scène 3D ---------- */
      var bg = ctx.createRadialGradient(W * .55, split * .45, 10, W * .5, split * .5, Math.max(W, split) * .8); bg.addColorStop(0, "#ffffff"); bg.addColorStop(1, "#e3eaf4");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, split);
      G.cx = W * 0.53; G.cy = split * 0.47; G.sc = ph ? (W - 12) / 7.4 : (W - 24) / 7.3;
      if (ph && !G.ph0){ G.ph0 = true; cam.yaw = -0.3; cam.pitch = 0.3; }
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.06)"; ctx.beginPath(); ctx.ellipse(W / 2, Math.min(split - 12, G.cy + G.sc * 1.25), W * 0.42, split * 0.035, 0, 0, 7); ctx.fill(); ctx.restore();
      var bact = org.value === "ec", h = scene3d(bact); flush(ctx);
      /* étiquettes dans l'espace vide, sur fond blanc, reliées par une ligne fine */
      /* étiquettes à des places fixes (coins du cadre), reliées à la molécule par une ligne fine : aucun recouvrement */
      function tag(x3, lines, x, ty, al, down){
        var p = P(x3, 0, 0), ey = down ? p.y + G.sc * 0.62 : p.y - G.sc * 0.62, dx = al === "left" ? 4 : -4;
        var ly = down ? ty - 10 : ty + 12 + 14 * (lines.length - 1);
        D.line(c, p.x, ey, x + dx + (al === "left" ? 30 : -30), ly, "rgba(61,75,94,.5)", 1);
        D.label(c, lines[0], x, ty, {size: 12, color: "#13233a", align: al, fill: "rgba(255,255,255,.95)"});
        for (var q = 1; q < lines.length; q++) D.text(c, lines[q], x + dx, ty + 2 + 14 * q, {size: 11, color: "#2c3a4e", weight: 700, align: al, halo: "#ffffff"});
      }
      tag(-1.9, bact ? ["chromosome bactérien", ph ? "circulaire, sans noyau" : "unique, circulaire, sans noyau"] : ["chromosome", ph ? "très condensé" : "2 chromatides très condensées"], 10, 16, "left", false);
      tag(X1 - 0.8, ["double hélice", ph ? "2 nm" : "2 nm de large"], W - 10, 16, "right", false);
      var yN = split - (bact ? 72 : 58);
      tag((XC + XN) / 2, bact ? ["ADN surenroulé", "pas d'histones :", ph ? "autres protéines" : "d'autres protéines le compactent"] : ["nucléosomes", ph ? "ADN + histones" : "ADN enroulé autour d'histones"], 10, yN, "left", true);
      /* repère : 10 paires de bases = 3,4 nm le long d'un tour ; texte en bas à droite */
      var rl = cam.roll; cam.roll = 0; var xa = XN + 1.1, pA = P(xa, -0.75, 0), pB = P(xa + PITCH, -0.75, 0); cam.roll = rl;
      var yR = Math.min(split - 52, Math.max(pA.y, pB.y) + 6);
      D.line(c, pA.x, yR, pB.x, yR, "#a8200f", 2); D.line(c, pA.x, yR - 5, pA.x, yR + 5, "#a8200f", 2); D.line(c, pB.x, yR - 5, pB.x, yR + 5, "#a8200f", 2);
      D.text(c, ph ? "1 tour = 10 paires" : "1 tour = 10 paires = 3,4 nm", W - 10, split - 40, {size: 12, color: "#a8200f", weight: 900, align: "right"});
      D.text(c, ph ? "= 3,4 nm" : "soit 0,34 nm par paire de bases", W - 10, split - 25, {size: 11, color: "#2c3a4e", weight: 700, align: "right"});
      if (ph) D.text(c, "0,34 nm par paire", W - 10, split - 11, {size: 11, color: "#2c3a4e", weight: 700, align: "right"});
      D.text(c, ph ? "glisse : tourner" : "glisse pour tourner · échelles différentes", 10, split - 10, {size: 11, color: "#4a5668", weight: 700, align: "left"});
      /* ---------- bande « bout à bout » ---------- */
      var y0 = split + 1, bh = H - y0;
      var bg2 = ctx.createLinearGradient(0, y0, 0, H); bg2.addColorStop(0, "#f8fafc"); bg2.addColorStop(1, "#edf1f6"); ctx.fillStyle = bg2; ctx.fillRect(0, y0, W, bh);
      ctx.fillStyle = "#d7dee8"; ctx.fillRect(0, y0, W, 1);
      var bm = benchmark(Lt), ratio = Lt / bm[1], comp = sig2(Lc / d.d);
      var title = body ? "ADN de tout ton corps mis bout à bout" : "ADN de " + (N === 1 ? "1 cellule" : "10" + sup(ne.value) + " cellules") + " (" + d.n + ") mis bout à bout";
      fit(title, 12, y0 + 18, W - 24, ph ? 12 : 13, {color: "#13233a", weight: 800, align: "left"});
      var bx0 = 14, bx1 = W - 14; G.bx0 = bx0; G.bx1 = bx1;
      var Lmax = Math.max(Lt, bm[1]) * 1.04, sx = (bx1 - bx0) / Lmax, yA = y0 + bh * 0.36, yB = y0 + bh * 0.72;
      var lw = Lt * sx * (0.15 + 0.85 * (1 - Math.pow(1 - grow, 3)));
      ctx.save(); ctx.lineCap = "round";
      var gr = ctx.createLinearGradient(0, yA - 4, 0, yA + 4); gr.addColorStop(0, "#e9a25f"); gr.addColorStop(1, "#a9541a");
      ctx.strokeStyle = gr; ctx.lineWidth = 6; ctx.beginPath();
      for (var x = 0; x <= lw; x += 3){ var yy = yA + Math.sin(x * 0.35 + tm * 4) * 2.2; if (x === 0) ctx.moveTo(bx0 + x, yy); else ctx.lineTo(bx0 + x, yy); }
      ctx.stroke(); ctx.restore();
      D.dot(c, bx0 + lw, yA, 4.5, "#a8200f");
      /* la longueur, en grand, au bout du fil */
      ctx.font = "900 " + (ph ? 20 : 24) + "px Mulish, system-ui, sans-serif"; var Ltxt = len(Lt), Lw = ctx.measureText(Ltxt).width;
      D.text(c, Ltxt, Math.max(bx0 + 34 + Lw / 2, Math.min(bx1 - Lw / 2, bx0 + lw)), yA - 22, {size: ph ? 20 : 24, color: "#a8200f", weight: 900});
      D.text(c, "ADN", bx0, yA - 14, {size: 11, color: "#8a4510", weight: 800, align: "left"});
      /* comparaison : une seule phrase, sous le fil */
      var rr1 = body ? Math.round(ratio / 10) * 10 : ratio;
      var rtxt = ratio >= 1 ? "≈ " + (ratio >= 1000 ? sci(ratio, 1) : S.fmt(rr1, ratio < 10 ? 1 : 0)) + " fois " + bm[0] : "≈ " + S.fmt(ratio, 2) + " fois " + bm[0];
      fit(rtxt, W / 2, yA + 24, W - 24, ph ? 14 : 16, {color: "#13233a", weight: 900});
      /* repère connu : reporté le long du fil autant de fois qu'il y entre (si c'est lisible) */
      var bw = bm[1] * sx, nT = Math.floor(Lt / bm[1] + 1e-9);
      if (nT >= 2 && nT <= 80 && bw >= 4){ ctx.strokeStyle = "rgba(63,79,99,.55)"; ctx.lineWidth = 1; for (var q = 1; q <= nT; q++){ var xq = bx0 + q * bw; if (xq > bx0 + lw) break; ctx.beginPath(); ctx.moveTo(xq, yA - 7); ctx.lineTo(xq, yA + 7); ctx.stroke(); } }
      var g3 = ctx.createLinearGradient(0, yB - 5, 0, yB + 5); g3.addColorStop(0, "#7d8ea3"); g3.addColorStop(1, "#3f4f63");
      if (bm[2] === "sun"){
        /* la Terre au début, le Soleil au bout : la distance Terre–Soleil à la même échelle que le fil */
        var xS = bx0 + Math.max(bw, 3);
        D.line(c, bx0, yB, xS, yB, "#3f4f63", 2);
        icon(ctx, "earth", bx0, yB + 5, 14); icon(ctx, "sun", xS + 6, yB + 9, 22);
        D.text(c, "Terre", bx0, yB + 20, {size: 11, color: "#2c3a4e", weight: 800, align: "left"});
        D.text(c, "Soleil", xS + 18, yB, {size: 11, color: "#2c3a4e", weight: 800, align: "left"});
        var mw = W - xS - 70; ctx.font = "700 11px Mulish, system-ui, sans-serif";
        B5w(ctx, "distance Terre–Soleil : 150 millions de km. Chaque trait sur le fil = une fois cette distance.", xS + 60, yB - 7, mw);
      } else {
        ctx.fillStyle = g3; D.rrect(c, bx0, yB - 4, Math.max(3, bw), 8, 4); ctx.fill();
        var ix = Math.min(bx1 - 16, Math.max(bx0 + 16, bx0 + bw));
        icon(ctx, bm[2], ix, yB - 7, ph ? 30 : 36);
        D.text(c, bm[0] + " : " + bm[3], Math.min(bx1, Math.max(bx0, ix)), yB + 17, {size: 11.5, color: "#2c3a4e", weight: 800, align: ix > W / 2 ? "right" : "left"});
      }
      fit("compacté ≈ " + grp(comp) + " fois dans " + d.cont, W / 2, H - (ph ? 26 : 12), W - 24, 11.5, {color: "#2c3a4e", weight: 700});
      if (ph) fit("glisse dans cette bande pour changer le nombre", W / 2, H - 10, W - 24, 11, {color: "#4a5668", weight: 700});
      else D.text(c, "glisse dans cette bande pour changer le nombre de cellules", W - 12, y0 + 38, {size: 11, color: "#4a5668", weight: 700, align: "right"});
      /* lectures */
      ro.set(0, S.sci(d.bp, 1)); ro.set(1, len(Lc)); ro.set(2, "≈ " + grp(comp) + " fois"); ro.set(3, len(Lt));
      var txt = "Chaque cellule (" + d.n + ") renferme " + len(Lc) + " d'ADN (" + S.sci(d.bp, 1) + " paires × 0,34 nm) dans " + d.cont + " : compaction ≈ " + grp(comp) + " fois. ";
      if (Lt > 1.5e11) txt += "Bout à bout, " + (body ? "l'ADN de tout ton corps (≈ 3·10¹² cellules à noyau) ferait ≈ " + len(Lt) + ", soit ≈ " + S.fmt(Math.round(Lt / 1.5e11 / 10) * 10, 0) : "10" + sup(ne.value) + " cellules donneraient ≈ " + len(Lt) + ", soit ≈ " + grp(sig2(Lt / 1.5e11))) + " fois la distance Terre–Soleil.";
      else txt += "Bout à bout : " + len(Lt) + ", " + rtxt + ".";
      nt.set(txt, "");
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

/*B3D-ADD:b4-3d-adn*/
SFA.sim({
  id:"b4-3d-adn", ch:"c08", tag:"3D · réplication",
  titre:"La double hélice en 3D et sa réplication semi-conservative",
  resume:"Tourne la double hélice, puis fais avancer la fourche de réplication : une molécule devient deux molécules identiques.",
  but:"Glisse pour tourner la molécule. Avance la fourche (curseur ou lecture) : l'hélicase ouvre la double hélice, l'ADN polymérase construit un brin neuf (orange) en face de chaque brin ancien (bleu).",
  aRetenir:"L'ADN est une double hélice de deux brins antiparallèles unis par des paires de bases : A–T (2 liaisons) et G–C (3 liaisons). La réplication est semi-conservative : chaque molécule fille garde un brin ancien et reçoit un brin neuf. Les deux molécules filles sont identiques à la molécule mère, car chaque base ancienne impose sa base complémentaire.",
  piege:"« Semi-conservative » ne veut pas dire que la moitié de l'ADN est perdue : chaque molécule fille est complète (deux brins), mais un seul des deux est neuf. Et A ne s'apparie jamais avec C ni G avec T.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(440), cam = B.cam(0.5, 0.18, 8);
    var N = 30, DH = 0.2, R = 0.5, TW = 0.628, SEQ = "ATGCGTACCTAGGCATTCGAATGCCGTAAC";
    var COMP = {A:"T", T:"A", G:"C", C:"G"};
    var BASE = {A:B.hex("#2e9e5b"), T:B.hex("#d64545"), G:B.hex("#2563eb"), C:B.hex("#e0a100")};
    var OLD = B.hex("#1e3f8f"), NEW = B.hex("#ea7a1a"), NEU = B.hex("#64748b");
    var prog = k.slider("Avancement de la fourche", 0, 100, 1, 0, "%");
    var colo = k.toggle("Colorer brins anciens / neufs", true);
    var rot = k.toggle("Rotation automatique", true, function(v){ cam.auto = v; });
    var ro = k.readouts(["Paires de bases copiées", "Molécules filles", "Brins anciens par molécule"]);
    var nt = k.note("", "");
    var playing = false, free = [];
    for (var i = 0; i < 7; i++) free.push({ph:Math.random()*6.3, b:"ATGC"[i % 4]});
    k.button("Lecture / pause", function(){ playing = !playing; if (playing && prog.value >= 100) prog.set(0); }, true);
    k.button("Recommencer", function(){ prog.set(0); playing = false; });
    B.drag(c, cam, function(){ render(); });
    function yy(i){ return (N / 2 - i) * DH; }
    function pos(i, ang, shift){ return [R * Math.sin(ang) + shift, yy(i), -R * Math.cos(ang)]; }
    var tclock = 0;
    function render(){
      B.background(c);
      var sc = B.scene(c, cam, c.H * 0.115, 4);
      var f = N - (prog.value / 100) * N;      /* indice de la fourche : i < f = ADN parent */
      var fi = Math.floor(f);
      var useCol = colo.value;
      var cOld1 = useCol ? OLD : NEU, cOld2 = useCol ? OLD : NEU, cNew = useCol ? NEW : NEU;
      function sep(i){ return i < f ? 0 : 1.15 * Math.min(1, (i - f) / 7); }
      var prev = {};
      for (var i = 0; i < N; i++){
        var a1 = -i * TW, a2 = a1 + Math.PI, s = sep(i), b1 = SEQ[i], b2 = COMP[b1];
        var p1 = pos(i, a1, -s), p2 = pos(i, a2, s);
        var par = i < f, open = (i >= f - 2 && i < f);
        /* brin ancien 1 et brin ancien 2 */
        var q1 = pos(i, a1, -s), q2 = pos(i, a2, par ? 0 : s);
        if (par){ q1 = pos(i, a1, 0); }
        var cur = {o1:q1, o2:q2};
        if (i > 0){
          sc.tube(prev.o1, cur.o1, 0.075, cOld1);
          sc.tube(prev.o2, cur.o2, 0.075, cOld2);
        }
        sc.sphere(cur.o1, 0.11, cOld1); sc.sphere(cur.o2, 0.11, cOld2);
        /* barreaux */
        if (par){
          var mid = [(q1[0] + q2[0]) / 2, q1[1], (q1[2] + q2[2]) / 2], g = open ? 0.28 : 0;
          var m1 = [q1[0] + (mid[0] - q1[0]) * (1 - g), q1[1], q1[2] + (mid[2] - q1[2]) * (1 - g)];
          var m2 = [q2[0] + (mid[0] - q2[0]) * (1 - g), q2[1], q2[2] + (mid[2] - q2[2]) * (1 - g)];
          if (g){ m1 = [q1[0] + (mid[0] - q1[0]) * 0.55, q1[1], q1[2] + (mid[2] - q1[2]) * 0.55]; m2 = [q2[0] + (mid[0] - q2[0]) * 0.55, q2[1], q2[2] + (mid[2] - q2[2]) * 0.55]; }
          sc.tube(q1, m1, 0.05, BASE[b1]); sc.tube(q2, m2, 0.05, BASE[b2]);
          if (!g){ sc.sphere(mid, 0.05, B.hex("#f8fafc")); }
        } else if (i >= f + 1){
          /* brins neufs : en face de chaque brin ancien */
          var n1 = pos(i, a2, -s), n2 = pos(i, a1, s);
          var pn = prev.n1 ? prev : null;
          if (prev.n1 && prev.ok){ sc.tube(prev.n1, n1, 0.075, cNew); sc.tube(prev.n2, n2, 0.075, cNew); }
          sc.sphere(n1, 0.11, cNew); sc.sphere(n2, 0.11, cNew);
          sc.tube(q1, [(q1[0] + n1[0]) / 2, q1[1], (q1[2] + n1[2]) / 2], 0.05, BASE[b1]);
          sc.tube(n1, [(q1[0] + n1[0]) / 2, q1[1], (q1[2] + n1[2]) / 2], 0.05, BASE[b2]);
          sc.tube(q2, [(q2[0] + n2[0]) / 2, q2[1], (q2[2] + n2[2]) / 2], 0.05, BASE[b2]);
          sc.tube(n2, [(q2[0] + n2[0]) / 2, q2[1], (q2[2] + n2[2]) / 2], 0.05, BASE[b1]);
          cur.n1 = n1; cur.n2 = n2; cur.ok = true;
        } else if (i >= f){
          /* juste derrière la fourche : bases exposées, nucléotides libres attendus */
          sc.tube(q1, [q1[0] + (-q1[0] * 0 + 0.0), q1[1], q1[2]], 0.01, BASE[b1]);
          var e1 = [q1[0] * 0.55 + (-s * 0.45), q1[1], q1[2] * 0.55], e2 = [q2[0] * 0.55 + (s * 0.45), q2[1], q2[2] * 0.55];
          sc.tube(q1, e1, 0.05, BASE[b1]); sc.tube(q2, e2, 0.05, BASE[b2]);
        }
        prev = cur;
      }
      /* nucléotides libres autour de la fourche + enzymes */
      if (prog.value > 0 && prog.value < 100){
        var fy = yy(f), fs = 0.0;
        for (var j = 0; j < free.length; j++){
          var fr = free[j], ang = fr.ph + tclock * 1.3, side = j % 2 ? 1 : -1;
          var P = [side * (1.25 + 0.35 * Math.sin(ang * 0.7)) + side * 0.2, fy - 0.45 - 0.25 * j % 1.2 - 0.2 * Math.sin(ang), 0.8 * Math.cos(ang)];
          sc.sphere(P, 0.1, BASE[fr.b], 0.9);
        }
        sc.sphere([0, fy + 0.18, 0], 0.34, B.hex("#8b5cf6"), 0.9);
        sc.label([0, fy + 0.18, 0], "hélicase", "#5b21b6", 12, 0, -26);
        sc.label([-1.25, fy - 0.9, 0], "ADN polymérase", "#b45309", 11, -4, 0, "right");
      }
      if (prog.value === 0) sc.label([0, yy(0) + 0.6, 0], "ADN parent", "#0f1b2d", 12, 0, 0);
      if (prog.value > 50){ sc.label([-1.6, yy(N - 1) - 0.4, 0], "molécule fille 1", "#1e3f8f", 12, 0, 0); sc.label([1.6, yy(N - 1) - 0.4, 0], "molécule fille 2", "#1e3f8f", 12, 0, 0); }
      sc.flush();
      /* légende */
      var ctx = c.ctx, lx = 12, ly = c.H - 64; ctx.save(); ctx.font = "700 11px Mulish,system-ui,sans-serif"; ctx.textBaseline = "middle";
      [["A", "#2e9e5b"], ["T", "#d64545"], ["G", "#2563eb"], ["C", "#e0a100"]].forEach(function(q, n){ ctx.fillStyle = q[1]; ctx.beginPath(); ctx.arc(lx + 8 + n * 34, ly, 7, 0, 6.3); ctx.fill(); ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.fillText(q[0], lx + 8 + n * 34, ly + 1); });
      ctx.textAlign = "left"; ctx.fillStyle = "#1e3f8f"; ctx.fillText("■ brin ancien", lx, ly + 24); ctx.fillStyle = "#ea7a1a"; ctx.fillText("■ brin neuf", lx + 86, ly + 24);
      ctx.restore();
      B.hint(c);
      var done = Math.round(prog.value / 100 * N);
      ro.set(0, done + " / " + N); ro.set(1, prog.value >= 100 ? "2 (terminée)" : (prog.value === 0 ? "1 (mère)" : "en cours")); ro.set(2, "1 ancien + 1 neuf");
      if (prog.value === 0) nt.set("Avant la réplication : une seule molécule, deux brins complémentaires. Avance la fourche.", "");
      else if (prog.value < 100) nt.set("L'hélicase ouvre la double hélice. Face à chaque base ancienne, l'ADN polymérase place la base complémentaire (A–T, G–C). Regarde : les deux nouvelles molécules sont déjà identiques entre elles.", "");
      else nt.set("Réplication terminée : deux molécules identiques, chacune formée d'un brin ancien (bleu) et d'un brin neuf (orange). C'est le principe semi-conservatif (expérience de Meselson et Stahl).", "ok");
    }
    k.draw(render);
    var L = k.loop(function(dt){
      tclock += dt; B.spin(cam, dt);
      if (playing){ var v = prog.value + dt * 6; if (v >= 100){ v = 100; playing = false; } prog.set(v); }
      render();
    });
    L.play();
  }
});
/*B3D-ADD-END:b4-3d-adn*/
