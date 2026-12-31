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
/* Biologie 4e · chapitre 9 · Du gène à la protéine */
(function(){
  var BASES = "UCAG", AAS = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
  var NAMES = {F:"Phe", L:"Leu", S:"Ser", Y:"Tyr", "*":"Stop", C:"Cys", W:"Trp", P:"Pro", H:"His", Q:"Gln", R:"Arg", I:"Ile", M:"Met", T:"Thr", N:"Asn", K:"Lys", V:"Val", A:"Ala", D:"Asp", E:"Glu", G:"Gly"};
  B4.aa = function(cod){ /* cod : 3 lettres ARN */
    var i = BASES.indexOf(cod[0]) * 16 + BASES.indexOf(cod[1]) * 4 + BASES.indexOf(cod[2]); return AAS[i];
  };
  B4.aaName = function(a){ return NAMES[a] || "?"; };
  B4.GENES = {
    hbb:{n:"β-globine (début du gène)", s:"ATGGTGCACCTGACTCCTGAGGAGAAGTCTGCCGTTTAA"},
    art:{n:"Gène court n° 1", s:"ATGAAATTTGGCTAA"},
    art2:{n:"Gène court n° 2", s:"ATGCCCTGGAGCGACTGA"}
  };
  /* traduit un brin codant (ADN) ; commence au 1er codon, qui doit être ATG ; renvoie {aa:[...], stop:bool, started:bool} */
  B4.translate = function(dna){
    var rna = dna.replace(/T/g, "U"), out = [], stop = false;
    if (rna.slice(0, 3) !== "AUG") return {aa:[], stop:false, started:false};
    for (var i = 0; i + 3 <= rna.length; i += 3){ var a = B4.aa(rna.slice(i, i + 3)); if (a === "*"){ stop = true; break; } out.push(a); }
    return {aa:out, stop:stop, started:true};
  };
  B4.comp = {A:"T", T:"A", G:"C", C:"G"};
})();

SFA.sim({
  id:"b4-c09-transcription", ch:"c09", tag:"Classique · animation",
  titre:"Transcription : de l'ADN à l'ARN messager",
  resume:"Fais avancer l'ARN polymérase : le brin matrice est copié en ARNm, où T devient U.",
  but:"Choisis un gène et déplace la position de l'ARN polymérase. Lis les trois brins : codant, matrice et ARNm.",
  aRetenir:"L'ARN polymérase lit le brin matrice de l'ADN (3' → 5') et fabrique un ARN messager complémentaire (5' → 3'), avec U à la place de T. L'ARNm a donc la même séquence que le brin codant (non transcrit), U au lieu de T. L'ARNm quitte ensuite le noyau par les pores.",
  piege:"L'ARN contient de l'uracile (U), jamais de thymine (T). La transcription copie un seul des deux brins (le brin matrice), sur la région du gène seulement, pas tout l'ADN.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.7});
    var gene = k.select("Gène", [["hbb","β-globine (début du gène)"],["art","Gène court n° 1"],["art2","Gène court n° 2"]], "hbb");
    var pos = k.slider("Position de l'ARN polymérase", 0, 39, 1, 8, "bases");
    var showT = k.toggle("Afficher le brin matrice", true);
    var ro = k.readouts(["Bases transcrites", "ARNm déjà formé", "Brin lu par l'enzyme"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ var n = B4.GENES[gene.value].s.length; var v = Math.min(n, pos.value + dt * 4); pos.set(Math.round(v * 10) / 10); if (v >= n) lp.pause(); k.redraw(); });
    k.button("▶ Animer", function(){ if (pos.value >= B4.GENES[gene.value].s.length) pos.set(0); lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    var COL = {A:"#2e6b55", T:"#b42318", G:"#1e3f8f", C:"#B45309", U:"#5B21B6"};
    k.draw(function(){
      c.clear(); var W = c.W, H = c.H, cs = B4.GENES[gene.value].s, n = cs.length, p = Math.min(n, Math.floor(pos.value + 1e-6)), vis = 13, cw = Math.min(30, (W - 30) / vis);
      var off = Math.max(0, Math.min(n - vis, p - 8)), x0 = (W - cw * vis) / 2;
      var y1 = H * 0.14, y2 = y1 + cw + 10, y3 = H * 0.62;
      function cell(x, y, b, fill){ B4.rr(c, x + 1, y, cw - 2, cw - 2, 4, fill ? COL[b] : "#f1f5f9", fill ? null : "#cbd5e1", 1); if (fill) B4.txt(c, b, x + cw / 2, y + (cw - 2) / 2, "#fff", Math.min(15, cw * 0.55)); }
      B4.txt(c, "Brin codant (non transcrit) 5' → 3'", x0, y1 - 12, "#5f6b7a", 12, "left");
      if (showT.value) B4.txt(c, "Brin matrice (transcrit) 3' → 5'", x0, y2 + cw + 12, "#5f6b7a", 12, "left");
      B4.txt(c, "ARNm en cours de formation 5' → 3'", x0, y3 - 14, B4.pal.violet, 12, "left");
      for (var i = 0; i < vis; i++){
        var j = off + i; if (j >= n) break; var b = cs[j], x = x0 + i * cw;
        cell(x, y1, b, true); if (showT.value) cell(x, y2, B4.comp[b], true);
        if (showT.value) S.draw.line(c, x + cw / 2, y1 + cw - 2, x + cw / 2, y2, "#cbd5e1", 1.5);
        cell(x, y3, b === "T" ? "U" : b, j < p);
      }
      var rx = x0 + (Math.min(Math.max(p - off, 0), vis)) * cw;
      B4.ell(c, rx, y1 + cw + 4, cw * 1.1, cw * 1.5, "rgba(244,197,66,.3)", B4.pal.amber, 2.5);
      B4.txt(c, "ARN polymérase ↑", Math.max(60, Math.min(W - 60, rx)), y3 + cw + 12, B4.pal.amber, 12);
      var m = cs.slice(0, p).replace(/T/g, "U");
      ro.set(0, p + " / " + n); ro.set(1, p ? (m.length > 16 ? "…" + m.slice(-16) : m) : "—"); ro.set(2, "matrice (3' → 5')");
      nt.set(p === 0 ? "L'ARN polymérase est au début du gène. Elle va lire le brin matrice." : p >= n ? "Fin de la transcription : l'ARNm " + m + " est identique au brin codant, avec U à la place de T. Il quitte le noyau." : "Chaque base du brin matrice est lue : A→U, T→A, G→C, C→G. L'ARNm formé : " + m + ". Compare-le au brin codant (même séquence, U au lieu de T).", p >= n ? "ok" : "");
    });
    gene.el.addEventListener("change", function(){ pos.el.max = B4.GENES[gene.value].s.length; pos.set(Math.min(pos.value, pos.el.max)); k.redraw(); });
  }
});

SFA.sim({
  id:"b4-c09-traduction", ch:"c09", tag:"Animation · code génétique",
  titre:"Traduction : le ribosome lit l'ARNm codon par codon",
  resume:"Avance le ribosome sur l'ARNm : à chaque codon, un ARNt apporte l'acide aminé correspondant et la chaîne s'allonge.",
  but:"Choisis un gène, fais avancer le ribosome (curseur, bouton ou animation). Touche une case du tableau : tous les codons du même acide aminé s'allument (le code est redondant).",
  aRetenir:"Le ribosome lit l'ARNm par groupes de 3 bases (codons). Chaque codon correspond à un acide aminé (code génétique), amené par un ARNt dont l'anticodon est complémentaire. La traduction commence au codon AUG (Met) et s'arrête à un codon stop (UAA, UAG, UGA). Le code est redondant : plusieurs codons pour un même acide aminé, mais jamais un codon pour deux acides aminés.",
  piege:"Un codon = 3 bases d'ARNm ; un anticodon = 3 bases de l'ARNt, complémentaires du codon. Les codons stop ne codent aucun acide aminé.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:.98}), tb = k.canvas(258);
    var gene = k.select("Gène", [["hbb","β-globine (début du gène)"],["art","Gène court n° 1"],["art2","Gène court n° 2"]], "hbb");
    var pos = k.slider("Codon lu (site A)", 0, 12, 1, 3, "");
    var ro = k.readouts(["Codon", "Anticodon de l'ARNt", "Acide aminé", "Chaîne en cours"]);
    var nt = k.note("", "");
    var disp = 3, probe = null, tgt = 3;
    var COL = {A:P.green, U:P.violet, G:P.acc, C:P.amber};
    var anim = k.loop(function(dt){ var d = tgt - disp; if (Math.abs(d) < 0.01){ disp = tgt; anim.pause(); } else disp += d * Math.min(1, dt * 7); k.redraw(); });
    var auto = k.loop(function(dt, t){ if (!auto._a) auto._a = 0; auto._a += dt; if (auto._a > 1.1){ auto._a = 0; var n = B4.GENES[gene.value].s.length / 3 - 1; if (pos.value >= n){ auto.pause(); return; } pos.set(pos.value + 1); go(); } });
    function go(){ tgt = pos.value; anim.play(); }
    pos.el.addEventListener("input", go);
    gene.el.addEventListener("change", function(){ pos.el.max = B4.GENES[gene.value].s.length / 3 - 1; pos.set(Math.min(pos.value, pos.el.max)); disp = tgt = pos.value; k.redraw(); });
    k.button("▶ Lecture automatique", function(){ if (pos.value >= pos.el.max) pos.set(0); go(); auto.play(); }, true);
    k.button("Codon suivant", function(){ auto.pause(); pos.set(Math.min(+pos.el.max, pos.value + 1)); go(); });
    k.button("❚❚ Pause", function(){ auto.pause(); });
    var HYD = "AVLIMFWPGC", POS = "KRH", NEG = "DE";
    function aaCol(a){ return POS.indexOf(a) >= 0 ? P.blue : NEG.indexOf(a) >= 0 ? P.red : HYD.indexOf(a) >= 0 ? P.amber : P.teal; }
    function tRNA(x, y, anti, aa, col, ghost){
      var ctx = c.ctx; ctx.save(); if (ghost) ctx.globalAlpha = 0.55;
      ctx.strokeStyle = "#5b6f94"; ctx.lineWidth = 3.4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(x - 9, y); ctx.lineTo(x - 9, y - 22); ctx.moveTo(x + 9, y); ctx.lineTo(x + 9, y - 22); ctx.stroke();
      ctx.fillStyle = "#dbe4f5"; ctx.beginPath(); ctx.moveTo(x - 9, y - 22); ctx.lineTo(x + 9, y - 22); ctx.lineTo(x + 9, y - 36); ctx.lineTo(x - 9, y - 36); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x - 9, y - 30); ctx.lineTo(x - 22, y - 30); ctx.moveTo(x + 9, y - 30); ctx.lineTo(x + 22, y - 30); ctx.stroke();
      S.draw.dot(c, x, y - 44, 11, col); ctx.fillStyle = "#fff"; ctx.font = "800 9px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(aa, x, y - 44);
      ctx.restore();
      for (var i = 0; i < 3; i++) S.draw.text(c, anti[i], x + (i - 1) * 14, y + 8, {size:12, color:COL[anti[i]]});
    }
    k.draw(function(){
      var rna = B4.GENES[gene.value].s.replace(/T/g, "U"), nc = rna.length / 3, p = Math.min(nc - 1, pos.value);
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, cw = Math.min(54, (W - 20) / 5.5), cx = W / 2 - cw * 0.15, ym = H * 0.58, bh = 30;
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#f7f4fc"); bg.addColorStop(1, "#efeaf8"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      /* ribosome : grande sous-unité (haut) et petite (bas) */
      var rl = cx - cw * 1.8, rr = cx + cw * 1.8;
      ctx.save(); var lg = ctx.createLinearGradient(0, ym - 118, 0, ym - 20); lg.addColorStop(0, "#c9bde8"); lg.addColorStop(1, "#ddd5f2");
      ctx.beginPath(); ctx.moveTo(rl, ym - 20); ctx.bezierCurveTo(rl - 6, ym - 130, rr + 6, ym - 130, rr, ym - 20); ctx.closePath(); ctx.fillStyle = lg; ctx.shadowColor = "rgba(98,54,196,.2)"; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = "#8f7bd0"; ctx.lineWidth = 2; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(rl + 10, ym + 22); ctx.bezierCurveTo(rl + 14, ym + 66, rr - 14, ym + 66, rr - 10, ym + 22); ctx.closePath(); ctx.fillStyle = "#b6a6e2"; ctx.fill(); ctx.strokeStyle = "#8f7bd0"; ctx.stroke(); ctx.restore();
      S.draw.text(c, "grande sous-unité", cx + cw * 0.7, ym - 96, {size:10, color:"#6a58a8", align:"left"}); S.draw.text(c, "petite sous-unité", cx, ym + 52, {size:10, color:"#5a4896"});
      /* sites E P A */
      [["E", -1], ["P", 0], ["A", 1]].forEach(function(s){ var sx = cx + s[1] * cw; ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = "rgba(98,54,196,.35)"; ctx.strokeRect(sx - cw / 2 + 2, ym - 52, cw - 4, 90); ctx.restore(); S.draw.text(c, s[0], sx, ym + 36, {size:11, color:"#6236c4", weight:800}); });
      /* ARNm : codons qui défilent */
      ctx.strokeStyle = "#cbd2de"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(8, ym + bh / 2); ctx.lineTo(W - 8, ym + bh / 2); ctx.stroke();
      S.draw.text(c, "ARNm 5'", 8, ym + bh + 12, {size:10, color:"#5f6b7a", align:"left"}); S.draw.text(c, "3'", W - 8, ym + bh + 12, {size:10, color:"#5f6b7a", align:"right"});
      for (var j = 0; j < nc; j++){
        var x = cx + (j - disp + 1) * cw; if (x < -cw || x > W + cw) continue;
        var cod = rna.slice(3 * j, 3 * j + 3), onA = j === p, hit = probe && B4.aa(cod) === probe;
        B4.rr(c, x - cw / 2 + 2, ym, cw - 4, bh, 7, onA ? "#fde9a8" : hit ? "#d8f0e4" : "#ffffff", onA ? P.amber : hit ? P.green : "#cfd6e2", onA ? 2.4 : 1.2);
        for (var q = 0; q < 3; q++) S.draw.text(c, cod[q], x + (q - 1) * cw * 0.27, ym + bh / 2, {size:Math.min(15, cw * 0.3), color:COL[cod[q]]});
      }
      var cod0 = rna.slice(3 * p, 3 * p + 3), a0 = B4.aa(cod0), ant = cod0.split("").map(function(b){ return {A:"U", U:"A", G:"C", C:"G"}[b]; }).join("");
      /* tRNA en P (codon précédent) et en A */
      if (p >= 1){ var cp = rna.slice(3 * (p - 1), 3 * p), ap = B4.aa(cp), antp = cp.split("").map(function(b){ return {A:"U", U:"A", G:"C", C:"G"}[b]; }).join(""); tRNA(cx, ym - 16, antp, B4.aaName(ap), aaCol(ap)); }
      if (a0 === "*"){ B4.rr(c, cx + cw - 20, ym - 52, 40, 34, 7, "#fbe1dd", P.red, 2); S.draw.text(c, "facteur de", cx + cw, ym - 42, {size:9, color:P.red}); S.draw.text(c, "libération", cx + cw, ym - 31, {size:9, color:P.red}); }
      else tRNA(cx + cw, ym - 16, ant, B4.aaName(a0), aaCol(a0));
      /* chaîne polypeptidique */
      var chain = []; for (var i = 0; i < p + (a0 === "*" ? 0 : 1); i++){ var a = B4.aa(rna.slice(3 * i, 3 * i + 3)); if (a === "*") break; chain.push(a); }
      var inRib = a0 === "*" ? chain.length : chain.length - 1, bx0 = cx, by0 = ym - 60;
      var shown = chain.slice(Math.max(0, inRib - 9), inRib);
      /* beads : de la tRNA P vers le haut-gauche */
      for (i = shown.length - 1; i >= 0; i--){ var idx = shown.length - 1 - i, bx = bx0 - 14 - idx * 17 - (idx > 3 ? 3 : 0), by = ym - 100 - (idx % 2 ? 7 : 0) - Math.min(idx, 5) * 3 + 8; if (idx === 0){ bx = bx0; by = ym - 60; }
        if (idx > 0){ var pbx = idx === 1 ? bx0 : bx0 - 14 - (idx - 1) * 17 - (idx - 1 > 3 ? 3 : 0), pby = idx === 1 ? ym - 60 : ym - 100 - ((idx - 1) % 2 ? 7 : 0) - Math.min(idx - 1, 5) * 3 + 8; S.draw.line(c, pbx, pby, bx, by, "#8a95a3", 2); }
        if (idx > 0){ S.draw.dot(c, bx, by, 8.5, aaCol(shown[i])); S.draw.text(c, B4.aaName(shown[i]), bx, by, {size:7.5, color:"#fff"}); } }
      if (inRib > 9) S.draw.label(c, "+ " + (inRib - 9) + " aa", 12, ym - 118, {color:P.ink, size:10, align:"left"});
      if (a0 === "*") S.draw.label(c, "chaîne libérée : " + chain.length + " aa", W / 2, 14, {color:P.green, size:12});
      else S.draw.label(c, "chaîne qui s'allonge : " + chain.length + " aa", W / 2, 14, {color:P.violet, size:12});
      S.draw.legend(c, [[P.amber, "hydrophobe"], [P.teal, "polaire"], [P.blue, "basique (+)"], [P.red, "acide (−)"]], 6, H - 82, {box:true});
      /* tableau du code génétique */
      tb.clear(); var tx = tb.ctx, TW = tb.W, cwd = (TW - 40) / 4, ch = 56, bases = "UCAG";
      B4.txt(tb, "2e base →", 28 + 2 * cwd, 9, "#5f6b7a", 11);
      for (var b2 = 0; b2 < 4; b2++) B4.txt(tb, bases[b2], 28 + (b2 + 0.5) * cwd, 22, COL[bases[b2]], 13);
      for (var b1 = 0; b1 < 4; b1++){
        B4.txt(tb, bases[b1], 12, 30 + (b1 + 0.5) * (ch - 2), COL[bases[b1]], 13);
        for (b2 = 0; b2 < 4; b2++){
          var qx = 28 + b2 * cwd, qy = 30 + b1 * (ch - 2);
          tx.strokeStyle = "#cbd5e1"; tx.strokeRect(qx, qy, cwd - 2, ch - 4);
          for (var b3 = 0; b3 < 4; b3++){
            var code = bases[b1] + bases[b2] + bases[b3], aa = B4.aa(code), hl = code === cod0, pr = probe && aa === probe;
            if (hl || pr){ tx.fillStyle = hl ? "rgba(244,197,66,.7)" : "rgba(36,119,90,.22)"; tx.fillRect(qx + 1, qy + 1 + b3 * 12.6, cwd - 4, 12.6); }
            B4.txt(tb, bases[b3] + " " + (aa === "*" ? "stop" : B4.aaName(aa)), qx + 6, qy + 8 + b3 * 12.6, hl ? P.red : B4.pal.ink, 11, "left");
          }
        }
      }
      B4.txt(tb, "1re base ↓ · 3e base = lettre dans chaque case · touche une case", TW / 2, 250, "#5f6b7a", 10.5);
      var syn = 0; if (probe) for (i = 0; i < 64; i++) if (B4.AAS_ALL(i) === probe) syn++;
      ro.set(0, cod0); ro.set(1, ant); ro.set(2, a0 === "*" ? "aucun (stop)" : B4.aaName(a0)); ro.set(3, chain.length + " aa");
      nt.set(a0 === "*" ? "Codon stop " + cod0 + " : aucun ARNt ne le reconnaît, un facteur de libération détache la chaîne (" + chain.length + " acides aminés)." : probe ? B4.aaName(probe === "*" ? "*" : probe) + " est codé par " + syn + " codon" + (syn > 1 ? "s" : "") + " différent" + (syn > 1 ? "s" : "") + " (en vert dans le tableau) : le code est redondant, mais chaque codon n'a qu'un seul sens." : p === 0 ? "AUG est le codon d'initiation : il code la méthionine (Met), premier acide aminé." : "Codon " + cod0 + " lu par l'ARNt d'anticodon " + ant + " : acide aminé " + B4.aaName(a0) + ".", a0 === "*" ? "ok" : "");
    });
    B4.AAS_ALL = function(i){ return "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG"[i]; };
    tb.pointer(function(type, e){
      if (type !== "down") return; var cwd = (tb.W - 40) / 4, ch = 56, b2 = Math.floor((e.x - 28) / cwd), b1 = Math.floor((e.y - 30) / (ch - 2));
      if (b2 < 0 || b2 > 3 || b1 < 0 || b1 > 3) { probe = null; k.redraw(); return; }
      var b3 = Math.max(0, Math.min(3, Math.floor((e.y - 30 - b1 * (ch - 2) - 1) / 12.6))); probe = B4.AAS_ALL(b1 * 16 + b2 * 4 + b3); k.redraw();
    });
    go();
  }
});

/* <v8 b4-c09-mutation> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une base change dans l'ADN, on suit la conséquence de haut en bas : ARNm, protéine, globules rouges dans le vaisseau */
var CB = {A: "#2e8b57", T: "#c4473b", G: "#2b5fae", C: "#c07f12", U: "#7d55b8"}, CP = {A: "T", T: "A", G: "C", C: "G"}, NOR = "#4a7bb0";
SFA.sim({
  id: "b4-c09-mutation", ch: "c09", tag: "Mutations",
  titre: "Une base change : que devient la protéine ?",
  resume: "Change une base du gène de la β-globine et suis la conséquence : ARNm, acide aminé, globules rouges. Silencieuse, faux-sens, non-sens ou décalage ?",
  but: "Clique sur une base de l'ADN pour la remplacer (clique encore pour essayer la suivante) et suis la conséquence de haut en bas : ARNm, protéine, globules rouges. Fais glisser le gène à la souris ou au doigt pour voir les autres codons. Essaie aussi une insertion et une délétion.",
  aRetenir: "Substitution silencieuse : même acide aminé (code redondant). Faux-sens : un autre acide aminé. Non-sens : apparition d'un codon stop, protéine tronquée. Insertion ou délétion d'une base : décalage du cadre de lecture, tous les codons suivants changent. Toutes les mutations ne sont pas nocives ; la drépanocytose vient d'un seul acide aminé changé (Glu → Val).",
  piege: "Une mutation de l'ADN n'a pas toujours d'effet sur la protéine (silencieuse), et n'est pas toujours nocive. Une mutation qui supprime le codon d'initiation ATG empêche le démarrage de la traduction.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 29, G = {}, OR = B4.GENES.hbb.s;
    var st = {T: 0, k: 9, nul: 1, u: [0, 0, 0, 0], vw: 4, vt: 4, fl: 0, dr: null};
    var ty = k.seg("Mutation", [["s", "Substitution"], ["i", "Insertion"], ["d", "Délétion"]], "s", libre);
    var pos = k.slider("Position de la base", 1, 39, 1, 20, "", libre);
    var nb = k.seg("Nouvelle base", [["A", "A"], ["T", "T"], ["G", "G"], ["C", "C"]], "T", libre), cnb = k.ctrl.lastElementChild;
    k.button("Drépanocytose", function(){ pre("s", 20, "T"); }, true);
    k.button("Silencieuse", function(){ pre("s", 18, "C"); });
    k.button("Non-sens", function(){ pre("s", 19, "T"); });
    k.button("Décalage", function(){ pre("d", 20, "T"); });
    var demo = D.demo(k, start), ro = k.readouts(["Type de mutation", "Acides aminés changés ou perdus", "Taille de la protéine", "Globules rouges"]), nt = D.note(k);
    function regle(t, p, b){ ty.set(t); if (pos.value !== p) pos.set(p); nb.set(b); }
    function pre(t, p, b){ regle(t, p, b); libre(); }
    function libre(){ demo.stop(); st.nul = 0; st.k = 0; st.u = [0, 0, 0, 0]; var q = Math.floor((pos.value - 1) / 3); if (q < st.vt + 0.5 || q > st.vt + 3.5) st.vt = D.clamp(q - 2, 0, 8); }
    function stop(){ if (demo.on){ demo.stop(); if (st.nul) st.u = [0, 0, 0, 0]; else st.k = st.u[3] > 0 ? 2.3 + st.u[3] : st.u[2] > 0 ? 1.5 + st.u[2] * 0.5 : st.u[1] > 0 ? 0.7 + st.u[1] * 0.4 : st.u[0] * 0.5; } }
    function start(){ st.vw = st.vt = 4; drive(0); }
    /* ---- démo : tout se déduit du temps t ---- */
    function drive(t){ var s = t < 12.5 ? ["s", 20, "T", 1.7, 3.7, 5.7, 7.7] : t < 17.5 ? ["s", 18, "C", 12.6, 13.4, 14.2, 15] : t < 23 ? ["s", 19, "T", 17.6, 18.5, 19.3, 20.2] : ["d", 20, "T", 23.1, 24.1, 25, 26]; if (ty.value !== s[0] || pos.value !== s[1] || nb.value !== s[2]) regle(s[0], s[1], s[2]); st.nul = t < 1.7; st.u = [D.u(t, s[3], s[3] + 0.6), D.u(t, s[4], s[4] + 0.5), D.u(t, s[5], s[5] + 0.6), D.u(t, s[6], s[6] + 1.2)]; }
    function titre(t){ return D.titre(t, [[0, "Et si une seule lettre change ?", ["un gène du sang : celui de la β-globine"]],
      [1.7, [["A → T", D.OTX], [" dans le codon 6", D.INK]], ["une base de l'ADN est remplacée par une autre", "une base de l'ADN est remplacée"]],
      [3.7, "L'ARNm copie l'erreur", ["le codon GAG devient GUG"]],
      [5.7, [["Glu → Val", D.RED], [" : 1 acide aminé", D.INK]], ["mutation faux-sens : 1 acide aminé en remplace un autre", "faux-sens : 1 acide aminé remplacé"]],
      [8.4, [["Drépanocytose", D.RED]], ["les globules rouges se déforment en faucille", "globules rouges en faucille"]],
      [12.5, [["T → C", D.OTX], [" dans le codon 5", D.INK]], ["une autre mutation, juste à côté"]],
      [14.4, [["Pro → Pro : silencieuse", D.GREEN]], ["CCU et CCC codent le même acide aminé", "CCU et CCC codent tous deux Pro"]],
      [17.5, [["G → T", D.OTX], [" dans le codon 6", D.INK]], ["et si le nouveau codon est un stop ?"]],
      [19.5, [["Non-sens", D.RED], [" : 6 au lieu de 12", D.INK]], ["UAG est un codon stop : la protéine est coupée", "UAG est un stop : protéine coupée"]],
      [23, [["Une base en moins", D.OTX]], ["le A du codon 6 disparaît : délétion"]],
      [25.2, [["Tout se décale", D.RED], [" : 6 changés", D.INK]], ["les 6 derniers acides aminés sont différents", "6 acides aminés sur 12 sont différents"]]]); }
    /* ---- modèle : lecture du gène, à partir du premier ATG ---- */
    function lire(dna){ var o = dna.indexOf("ATG"), r = o === 0 || o === 1 ? B4.translate(dna.slice(o)) : {aa: [], stop: false, started: false}; r.off = o === 1 ? 1 : 0; return r; }
    function mute(){ var p = pos.value - 1, b = nb.value, t = ty.value; return t === "s" ? OR.slice(0, p) + b + OR.slice(p + 1) : t === "i" ? OR.slice(0, p + 1) + b + OR.slice(p + 1) : OR.slice(0, p) + OR.slice(p + 1); }
    var AN = lire(OR);
    function bilan(m){ var B = lire(m), p = pos.value - 1, t = ty.value, r = {B: B, n: 0}, i; for (i = 0; i < 12; i++) if (B.aa[i] !== AN.aa[i]) r.n++;
      var q0 = Math.floor((t === "i" ? p + 1 : p) / 3), a = AN.aa[q0], z = B.aa[q0]; r.a = a ? B4.aaName(a) : "stop"; r.z = z ? B4.aaName(z) : "stop"; r.q0 = q0;
      if (t === "s" && nb.value === OR[p]) r.t = "nul"; else if (!B.started) r.t = "init"; else if (r.n === 0 && B.stop) r.t = "sil"; else if (r.n === 0) r.t = "stp"; else if (t !== "s") r.t = "dec"; else if (B.aa.length < 12) r.t = "non"; else r.t = "faux";
      r.c = r.t === "nul" || r.t === "sil" ? "n" : r.t === "faux" ? (q0 === 6 && z === "V" ? "f" : "v") : r.t === "stp" ? "v" : "a"; return r; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), i, h = -1, film = p.y > G.y0 && p.y < G.y1, carte = G.mi && D.inBox(G.mi, p, 6); if (G.bases && p.y > G.yb[0] && p.y < G.yb[1]) G.bases.forEach(function(b){ if (p.x >= b[0] && p.x < b[1]) h = b[2]; });
      if (type === "move"){ c.cv.style.cursor = h >= 0 ? "pointer" : film || carte ? "grab" : "default"; return; }
      if (type === "down"){ stop(); st.dr = carte ? {m: 1} : film ? {x: p.x, v: st.vw, h: h, mv: 0} : null; }
      if (st.dr && (type === "drag" || type === "down")){ if (st.dr.m) st.vw = st.vt = D.clamp((p.x - G.mi[0]) / G.mp - 2.5, 0, 8); else { st.dr.mv = Math.max(st.dr.mv, Math.abs(p.x - st.dr.x)); if (st.dr.mv > 6) st.vw = st.vt = D.clamp(st.dr.v - (p.x - st.dr.x) / G.cw, 0, 8); } }
      if (type === "up" && st.dr){ var d = st.dr; st.dr = null; if (!d.m && d.mv <= 6 && d.h >= 0){ var o = OR[d.h], L = "ATGC".split("").filter(function(z){ return z !== o; }), me = pos.value === d.h + 1 && !st.nul, j = L.indexOf(nb.value); if (pos.value !== d.h + 1) pos.set(d.h + 1); if (ty.value === "s") nb.set(me ? L[(j + 1) % 3] : j >= 0 ? nb.value : L[0]); libre(); } else st.vt = Math.round(st.vw); }
      k.redraw(); });
    /* ---- dessins ---- */
    function dalle(ctx, ch, x, y, w, h, o){ o = o || {}; var dk = D.dk(ctx), co = dk ? D.shade(CB[ch], 0.12) : CB[ch], z = o.z || 1, cx = x + w / 2, cy = y + h / 2; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(cx, cy); ctx.scale(z, z); if (o.sel && !dk){ ctx.shadowColor = "rgba(15,27,45,.4)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; } D.rr(ctx, -w / 2 + 0.7, -h / 2, w - 1.4, h, 4); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, D.shade(co, 0.16)], [1, D.shade(co, -0.12)]]); ctx.fill(); ctx.shadowColor = "rgba(0,0,0,0)"; if (x > 14 && x + w < G.W - 14) D.T(ctx, ch, 0, 0.8, {s: Math.min(o.s || 18, w * 0.8), w: 800, c: "#ffffff"}); ctx.restore(); });
      if (o.sel){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.strokeStyle = D.INK; ctx.lineWidth = 2.6; D.rr(ctx, cx - w * z / 2 - 0.6, cy - h * z / 2 - 1.2, w * z + 1.2, h * z + 2.4, 5); ctx.stroke(); ctx.restore(); } }
    function perle(ctx, x, y, r, co, tx, o){ o = o || {}; var dk = D.dk(ctx), sx = o.sx == null ? 1 : Math.max(0.04, o.sx), cc = dk ? D.shade(co, 0.14) : co; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); ctx.scale(sx, 1); if (!dk && r > 14){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } D.disc(ctx, 0, 0, r, D.rad(ctx, -r * 0.35, -r * 0.4, r * 0.05, r * 1.25, [[0, D.shade(cc, 0.42)], [0.45, D.shade(cc, 0.04)], [1, D.shade(cc, -0.3)]])); ctx.shadowColor = "rgba(0,0,0,0)"; if (tx && x - r > 12 && x + r < G.W - 12) D.T(ctx, tx, 0, 0.8, {s: tx.length > 3 ? r * 0.62 : r * 0.72, w: 800, c: "#ffffff"}); ctx.restore(); }); }
    function vide(ctx, x, y, r){ ctx.save(); ctx.setLineDash([3.5, 3.5]); ctx.strokeStyle = D.MUT; ctx.globalAlpha *= 0.55; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, r - 1, 0, 6.2832); ctx.stroke(); ctx.restore(); }
    /* globule rouge : disque biconcave (f = 0) qui devient une faucille (f = 1) ; p = pâleur */
    function globule(ctx, x, y, r, a, f, p, al, ti){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(a); ctx.beginPath(); for (var i = 0; i <= 36; i++){ var th = i / 36 * 6.2832, s = Math.sin(th), co = Math.cos(th), X = r * D.lerp(1, 1.34, f) * co, Y = s < 0 ? r * D.lerp(ti, 0.98, f) * s : r * D.lerp(ti, -0.2, f) * s; ctx.lineTo(X, Y + r * 0.4 * f); } ctx.closePath();
        ctx.shadowColor = "rgba(90,10,20,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; var c1 = D.mix("#d53a43", "#e79a98", p), c2 = D.mix("#a81c28", "#cf7a78", p), c0 = D.mix("#ec7f7c", "#f7d4d1", p); ctx.fillStyle = f < 0.5 ? D.rad(ctx, 0, 0, r * 0.08, r * 1.02, [[0, D.mix(c0, c1, f * 2)], [0.34, D.mix(c0, c1, 0.2 + f * 1.6)], [0.62, c1], [0.86, c1], [1, c2]]) : D.lin(ctx, 0, -r * 0.7, 0, r * 0.35, [[0, c1], [1, c2]]); ctx.fill(); ctx.shadowColor = "rgba(0,0,0,0)"; ctx.lineWidth = 1.1; ctx.strokeStyle = D.shade(c2, -0.12); ctx.stroke(); ctx.restore(); }); }
    function vaisseau(ctx, W, y, h, r){ var dk = D.dk(ctx), uC = D.ease(st.u[3]), f = !st.nul && r.c === "f" ? uC : 0, an = !st.nul && r.c === "a" ? uC : 0, x0 = 11, x1 = W - 11, w = x1 - x0; ctx.save(); D.rr(ctx, x0, y, w, h + 10, 11); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#5b2733"], [0.12, "#3a1c29"], [0.88, "#3a1c29"], [1, "#5b2733"]] : [[0, "#e9a9a4"], [0.1, "#fbe6e1"], [0.5, "#fff4ef"], [0.9, "#fbe6e1"], [1, "#e9a9a4"]]); ctx.fillRect(x0, y, w, h);
          [[y, 1], [y + h, -1]].forEach(function(z){ ctx.fillStyle = dk ? "#8a3d4a" : "#d98a86"; ctx.fillRect(x0, z[1] > 0 ? z[0] : z[0] - 6, w, 6); for (var x = x0 - 20; x < x1; x += 46){ ctx.beginPath(); ctx.ellipse(x + (z[1] > 0 ? 0 : 22), z[0] - z[1] * -3, 9, 2, 0, 0, 6.2832); ctx.fillStyle = dk ? "#5b2733" : "#b9605f"; ctx.fill(); } }); });
        var nl = 3, R = Math.min(18, h / 7.4), pas = R * 2.75, per = Math.ceil((w + 2 * pas) / pas) * pas, n = Math.round(per / pas); for (var l = 0; l < nl; l++) for (var i = 0; i < n; i++){ var s = l * 37 + i * 13, a1 = (s * 0.618) % 1, a2 = (s * 0.414 + 0.3) % 1, v = l === 1 ? 1 : 0.8, X = x0 - pas + (((i + a1 * 0.22 + l * 0.33) * pas + st.fl * v) % per + per) % per, fi = (s * 7) % 10 < 7 ? f : 0, garde = (i + l) % 2 === 0, al = garde ? 1 : 1 - an, rr = R * (0.9 + 0.14 * a2) * (1 - 0.2 * an), Y = y + 6 + (h - 12) * (l + 0.5) / nl + 4 * Math.sin(st.T * 1.6 + s) + (a2 - 0.5) * 6; if (al > 0.02) globule(ctx, X, Y, rr, (a1 - 0.5) * D.lerp(2.4, 1.5, fi) + (fi && s % 3 === 0 ? 2.9 * fi : 0) + 0.12 * Math.sin(st.T + s), fi, 0.75 * an, al, 0.78 + 0.2 * a1); } ctx.restore(); }
    /* ---- image ---- */
    function render(){
      var ctx = c.ctx, W = G.W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, m = mute(), r = bilan(m), B = r.B, tt = ty.value, p = pos.value - 1, o = OR[p], b = nb.value, nul = st.nul || r.t === "nul", u = nul ? [0, 0, 0, 0] : st.u, big, sm, i, q, fin = u[2] >= 0.6; cnb.style.display = tt === "d" ? "none" : "";
      var cod = r.q0 === 0 ? "le codon de départ" : r.q0 === 12 ? "le codon stop" : "le codon " + r.q0, rn = function(z){ return z.replace(/T/g, "U"); }, mc = m.slice(3 * r.q0 + B.off, 3 * r.q0 + 3 + B.off), oc = OR.slice(3 * r.q0, 3 * r.q0 + 3);
      if (on){ var h = titre(t); big = h[1]; sm = h[2]; }
      else if (st.nul){ big = "Clique sur une base"; sm = ["et suis la conséquence jusqu'aux globules rouges", "et suis la conséquence"]; }
      else if (r.t === "nul"){ big = "Même base : pas de mutation"; sm = [o + " est remplacé par " + b + " : choisis une autre base", "choisis une autre base"]; }
      else if (u[1] < 0.5){ big = [[tt === "s" ? o + " → " + b : tt === "i" ? "+ " + b : "− " + o, D.OTX], [r.q0 > 12 ? " après le codon stop" : " dans " + cod, D.INK]]; sm = [tt === "s" ? "substitution : une base est remplacée par une autre" : tt === "i" ? "insertion : une base s'ajoute après la base " + (p + 1) : "délétion : une base disparaît", tt === "s" ? "substitution : une base est remplacée" : "insertion : une base s'ajoute"]; }
      else if (u[2] < 0.6){ big = "L'ARNm copie l'erreur"; sm = mc.length === 3 ? ["le codon " + rn(oc) + " devient " + rn(mc)] : ["la fin du message a changé"]; if (rn(mc) === rn(oc)) sm = [B.off ? "le message est toujours lu à partir de AUG" : "les codons suivants sont décalés"]; }
      else if (r.t === "init"){ big = [["Démarrage perdu", D.RED]]; sm = ["plus de codon AUG : aucune protéine n'est fabriquée", "plus de codon AUG : pas de protéine"]; }
      else if (r.t === "sil"){ big = [[tt === "s" ? r.a + " → " + r.z + " : silencieuse" : "Protéine inchangée", D.GREEN]]; sm = tt === "s" ? [rn(oc) + " et " + rn(mc) + (r.a === "stop" ? " sont deux codons stop" : " codent le même acide aminé"), rn(oc) + " et " + rn(mc) + (r.a === "stop" ? " : deux codons stop" : " codent tous deux " + r.a)] : ["la base ajoutée ne change pas la partie lue", "la partie lue est la même"]; }
      else if (r.t === "stp"){ big = [["Codon stop perdu", D.RED]]; sm = ["la lecture continue : protéine trop longue"]; }
      else if (r.t === "non"){ big = [["Non-sens", D.RED], [" : " + B.aa.length + " au lieu de 12", D.INK]]; sm = [rn(mc) + " est un codon stop : la protéine est coupée", rn(mc) + " est un stop : protéine coupée"]; }
      else if (r.t === "dec"){ big = [["Décalage", D.RED], [" : " + r.n + " sur 12 " + (B.aa.length < 12 ? "touchés" : r.n > 1 ? "changés" : "changé"), D.INK]]; sm = r.n < 2 ? ["seul le dernier acide aminé a changé", "seul le dernier a changé"] : B.stop ? ["les codons suivants changent, puis un stop apparaît", "tout change, puis un stop apparaît"] : ["tous les codons suivants sont lus autrement", "les codons suivants sont lus autrement"]; }
      else if (r.c === "f" && u[3] > 0.5){ big = [["Drépanocytose", D.RED]]; sm = ["Glu → Val : les globules se déforment en faucille", "Glu → Val : globules en faucille"]; }
      else { big = [[r.a + " → " + r.z, D.RED], [" : faux-sens", D.INK]]; sm = r.c === "f" ? ["1 acide aminé changé : quel effet dans le sang ?", "quel effet dans le sang ?"] : ["1 acide aminé changé : l'effet dépend de sa place", "l'effet dépend de sa place"]; }
      D.head(ctx, W, big, sm);
      /* ---- le gène, l'ARNm et la protéine : un film de 5 codons qu'on fait glisser ---- */
      var y1 = 90, h1 = 344, cw = (W - 40) / 5, bw = (cw - 6) / 3, x0 = 20, vw = st.vw, yA = y1 + 50, ht = 29, yR = y1 + 145, hr = 25, yP = y1 + 226, rp = Math.min(27, cw * 0.41); G.cw = cw; G.y0 = y1 + 30; G.y1 = yP + rp + 14;
      function bx(j){ var z = Math.floor(j / 3); return x0 + (z - vw) * cw + 3 + (j - 3 * z) * bw; } function cx(z){ return x0 + (z - vw + 0.5) * cw; }
      D.card(ctx, 10, y1, W - 20, h1); D.fit(ctx, ["ADN : début du gène de la β-globine", "ADN : gène de la β-globine"], 22, y1 + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      ctx.save(); D.rr(ctx, 14, y1 + 26, W - 28, h1 - 34, 8); ctx.clip();
      /* faisceau : la colonne touchée, de l'ADN à la protéine */
      if (!nul){ var qa = r.q0, qb = r.t === "dec" || r.t === "non" || r.t === "init" ? 13 : r.q0, yf = u[2] > 0 ? yP + rp + 24 : u[1] > 0 ? yR + hr + 8 : yA + 2 * ht + 8, xe = D.lerp(cx(qa) + cw / 2, cx(qb) + cw / 2, D.ease(u[1])); ctx.save(); D.raw(ctx, function(){ D.rr(ctx, cx(qa) - cw / 2, y1 + 28, xe - cx(qa) + cw / 2, yf - y1 - 28, 8); ctx.globalAlpha *= D.ease(u[0]); ctx.fillStyle = dk ? "rgba(244,197,66,.13)" : "rgba(246,196,60,.2)"; ctx.fill(); }); ctx.restore(); }
      for (q = 0; q < 13; q++) if (cx(q) > 40 && cx(q) < W - 40) D.T(ctx, q === 0 ? "départ" : q === 12 ? "stop" : "" + q, cx(q), y1 + 37, {s: 13, w: 800, c: !nul && q === r.q0 ? D.OTX : D.MUT});
      /* ADN double brin */
      D.raw(ctx, function(){ [yA - 3, yA + 2 * ht + 4].forEach(function(y){ D.line(ctx, [[bx(0) - (vw > 0.2 ? 60 : 0), y], [bx(38) + bw + (vw < 7.8 ? 60 : 0), y]], dk ? "#5f7597" : "#9aabc1", 4); }); }); G.bases = []; G.yb = [yA - 6, yA + 2 * ht + 8];
      function paire(ch, x, o){ if (x < -bw || x > W + bw) return; var dy = (o && o.dy) || 0; dalle(ctx, ch, x, yA + dy, bw, ht, o); dalle(ctx, CP[ch], x, yA + ht + 1 + dy, bw, ht, o); }
      var e0 = D.ease(u[0]), z0 = 1 + 0.22 * Math.sin(3.1416 * u[0]), late = []; for (i = 0; i < 39; i++){ var x = bx(i); if (nul){ G.bases.push([x, x + bw, i]); paire(OR[i], x, {s: 18}); continue; }
        var ni = tt === "i" && i > p ? i + 1 : tt === "d" && i > p ? i - 1 : i, xx = D.lerp(x, bx(ni - B.off), e0); G.bases.push([xx, xx + bw, i]); if (i === p && tt !== "i"){ (function(xx){ late.push(function(){ if (e0 < 1) paire(o, xx, {al: 1 - e0, dy: -14 * e0, s: 18}); if (tt === "s") paire(b, xx, {al: e0, z: z0, sel: e0 > 0.3, s: 18}); }); })(xx); if (tt === "d") G.bases.pop(); } else paire(OR[i], xx, {s: 18}); }
      if (!nul && tt === "i"){ var xi = bx(p + 1 - B.off); late.push(function(){ paire(b, xi, {al: e0, z: z0, dy: -16 * (1 - e0), sel: e0 > 0.3, s: 18}); }); } late.forEach(function(f){ f(); });
      if (!nul && tt === "d" && e0 > 0.5){ var xd = bx(p); D.line(ctx, [[xd, yA - 3], [xd, yA + 2 * ht + 9]], D.INK, 2.6); }
      /* flèches */
      var fx = cx(r.q0), gl = fx < W * 0.36, y2 = yA + 2 * ht + 10; if (nul){ fx = cx(6); gl = 0; }
      [["ARNm", "transcription", y2, yR - 6, u[1]], ["protéine", "traduction", yR + hr + 9, yP - rp - 5, u[2]]].forEach(function(z){ var ym = (z[2] + z[3]) / 2 + 1; D.T(ctx, z[0], gl ? W - 24 : 22, ym, {s: 13.5, w: 800, a: gl ? "right" : "left"}); if (fx > 0 && fx < W){ D.arrow(ctx, fx, z[2], fx, z[3], nul || z[4] <= 0 ? D.MUT : D.OTX, 2.6, 9); var lw = D.tw(ctx, z[1], 13, 700), sd = fx + 10 + lw > W - 22 ? -1 : 1; if (sd < 0 ? fx - 10 - lw > 22 + D.tw(ctx, z[0], 13.5, 800) + 8 : !gl || fx + 10 + lw < W - 24 - D.tw(ctx, z[0], 13.5, 800) - 8) D.T(ctx, z[1], fx + 10 * sd, ym, {s: 13, w: 700, c: D.MUT, a: sd < 0 ? "right" : "left"}); } });
      /* ARNm simple brin */
      D.raw(ctx, function(){ D.line(ctx, [[bx(0) - (vw > 0.2 ? 60 : 0), yR + hr + 4], [bx(38) + bw + (vw < 7.8 ? 60 : 0), yR + hr + 4]], dk ? "#9d7fd6" : "#a48bd0", 4); });
      function arn(s, al, off, lu, sel){ for (var j = 0; j < s.length; j++){ var jj = j - off, x = bx(jj); if (x < -bw || x > W + bw) continue; var zq = Math.floor(jj / 3); dalle(ctx, s[j] === "T" ? "U" : s[j], x, yR, bw, hr, {al: al * (lu >= 0 && zq > lu ? 0.3 : 1), s: 16, sel: sel && al > 0.5 && sel(jj)}); } }
      var a1 = D.ease(u[1]), lu = !B.started ? -2 : B.stop ? B.aa.length : 99; if (a1 < 1) arn(OR, 1 - a1, 0, -1); if (a1 > 0) arn(m, a1, B.off, u[2] > 0.5 ? (lu === -2 ? 0 - 1e-9 : lu) : -1, function(j){ return tt === "s" ? j === p : tt === "i" ? j === p + 1 - B.off : false; });
      /* protéine : une perle par acide aminé */
      var f2 = u[2], apres = f2 >= 0.5; function etat(z, ap){ var R0 = ap ? B : AN; if (!R0.started) return null; if (z < R0.aa.length) return {t: B4.aaName(R0.aa[z]), d: ap && R0.aa[z] !== AN.aa[z]}; if (R0.stop && z === R0.aa.length) return {t: "stop", s: 1, d: ap && z !== 12}; return null; }
      for (q = 0; q < 12; q++){ var ea = etat(q, apres), eb = etat(q + 1, apres); if (ea && eb && !ea.s && !eb.s) D.raw(ctx, function(){ D.line(ctx, [[cx(q), yP], [cx(q + 1), yP]], dk ? "#6b84a8" : "#9db0c8", 6); }); }
      for (q = 0; q < 13; q++){ if (q < vw - 1 || q > vw + 5) continue; var E = etat(q, apres), E0 = etat(q, false), ch = JSON.stringify(etat(q, true)) !== JSON.stringify(E0), sx = ch ? Math.abs(Math.cos(3.1416 * f2)) : 1, X = cx(q); if (!E){ vide(ctx, X, yP, rp); } else if (E.s){ D.raw(ctx, function(){ ctx.save(); ctx.translate(X, yP); ctx.scale(Math.max(0.04, sx), 1); ctx.beginPath(); for (var z = 0; z < 8; z++) ctx.lineTo(rp * 0.98 * Math.cos(0.3927 + z * 0.7854), rp * 0.98 * Math.sin(0.3927 + z * 0.7854)); ctx.closePath(); ctx.fillStyle = E.d ? (dk ? "#e2685d" : "#b92f26") : dk ? "#62738f" : "#6d7b8e"; ctx.fill(); if (X - rp > 12 && X + rp < W - 12) D.T(ctx, "stop", 0, 0.6, {s: rp * 0.62, w: 800, c: "#ffffff"}); ctx.restore(); }); } else perle(ctx, X, yP, rp, E.d ? D.RED : NOR, E.t, {sx: sx});
        if (apres && ch && E0 && f2 > 0.9 && X > 34 && X < W - 34){ var wt = D.tw(ctx, E0.t, 13.5, 700); D.T(ctx, E0.t, X, yP + rp + 14, {s: 13.5, w: 700, c: D.MUT}); D.line(ctx, [[X - wt / 2 - 2, yP + rp + 14], [X + wt / 2 + 2, yP + rp + 14]], D.MUT, 1.6); } }
      ctx.restore();
      /* protéine entière en petit : on y déplace la fenêtre */
      var ym = y1 + h1 - 22, mp = (W - 60) / 13, rm = Math.min(10.5, mp * 0.38); G.mi = [30, ym - 17, W - 30, ym + 17]; G.mp = mp; D.raw(ctx, function(){ D.rr(ctx, 30 + vw * mp, ym - 15, 5 * mp, 30, 9); ctx.fillStyle = dk ? "rgba(120,165,235,.16)" : "rgba(26,95,168,.09)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(140,180,240,.7)" : "rgba(26,95,168,.55)"; ctx.lineWidth = 1.6; ctx.stroke(); });
      for (q = 0; q < 13; q++){ var F = etat(q, apres), xm = 30 + (q + 0.5) * mp; if (q < 12 && F && etat(q + 1, apres) && !F.s && !etat(q + 1, apres).s) D.raw(ctx, function(){ D.line(ctx, [[xm, ym], [xm + mp, ym]], dk ? "#6b84a8" : "#9db0c8", 3); }); }
      for (q = 0; q < 13; q++){ F = etat(q, apres); xm = 30 + (q + 0.5) * mp; if (!F) vide(ctx, xm, ym, rm); else if (F.s) D.raw(ctx, function(){ D.rr(ctx, xm - rm * 0.8, ym - rm * 0.8, rm * 1.6, rm * 1.6, 3); ctx.fillStyle = F.d ? (dk ? "#e2685d" : "#b92f26") : dk ? "#62738f" : "#6d7b8e"; ctx.fill(); }); else perle(ctx, xm, ym, rm, F.d ? D.RED : NOR, ""); }
      var pe = !apres || nul ? ["protéine entière : 12 acides aminés"] : r.t === "init" ? ["protéine entière : absente"] : B.stop ? ["protéine entière : " + B.aa.length + " acides aminés"] : ["protéine entière : pas de stop, la lecture continue", "protéine : pas de stop, elle continue", "pas de codon stop"]; D.fit(ctx, pe, 22, ym - 29, W - 44, {s: 13.5, w: 800, a: "left"});
      /* ---- dans le sang ---- */
      var y3 = 442, h3 = 168, cc = nul ? "n" : r.c, eff = u[3] > 0.5, etq = cc === "n" ? ["globules rouges normaux", D.GREEN] : cc === "f" ? ["globules en faucille", D.RED] : cc === "a" ? [mob ? "moins nombreux et pâles" : "globules moins nombreux, petits et pâles", D.RED] : ["effet variable, à étudier", D.OTX]; var su = nul || (cc === "n" ? fin : eff); if (!su) etq = ["effet ?", D.MUT];
      D.card(ctx, 10, y3, W - 20, h3); var we = D.T(ctx, etq[0], W - 24, y3 + 17, {s: 13.5, w: 800, c: etq[1], a: "right"}); D.fit(ctx, ["dans le sang"], 22, y3 + 17, W - 56 - we, {s: 13.5, w: 800, a: "left"}); vaisseau(ctx, W, y3 + 32, h3 - 33, r);
      if (!on && st.nul) D.appel(ctx, bx(19) + bw / 2, yA + ht, 14, D.ORANGE, st.T);
      V.end();
      /* ---- cases et note ---- */
      var NMS = {nul: "aucune", init: "démarrage perdu", sil: tt === "s" ? "silencieuse" : "sans effet", stp: "stop perdu", dec: "décalage", non: "non-sens", faux: "faux-sens"}, att = !st.nul && r.t !== "nul" && !fin;
      ro.set(0, st.nul ? "aucune" : att ? "?" : NMS[r.t]); ro.set(1, nul ? "0" : att ? "?" : String(r.n)); ro.set(2, nul ? "12 acides aminés" : att ? "?" : r.t === "init" ? "aucune protéine" : B.stop ? B.aa.length + " acides aminés" : "pas de stop"); ro.set(3, !su ? "?" : cc === "n" ? "normaux" : cc === "f" ? "en faucille" : cc === "a" ? "peu nombreux, pâles" : "effet variable");
      var mod = " Modèle : début réel du gène, avec un codon stop ajouté après 12 codons (la β-globine compte 146 acides aminés). Le premier, Met, n'est pas compté dans les numéros.", tx = "", kd = "";
      if (nul) tx = "Lis le gène par groupes de trois bases : un codon donne un acide aminé."; else if (!su) tx = "Suis la colonne jaune : l'ADN est copié en ARNm (U remplace T), puis chaque codon est traduit en un acide aminé.";
      else { kd = r.c === "n" ? "ok" : "warn"; tx = {sil: tt === "s" ? "Le code génétique est redondant : plusieurs codons donnent le même acide aminé. La protéine est identique." : "Le ribosome lit le même message, du codon AUG au codon stop : la protéine est identique.", stp: "Sans codon stop, le ribosome continue sa lecture : la protéine est trop longue. L'effet dépend de ce qui suit.", init: "Sans codon AUG, la traduction ne démarre pas : la β-globine manque, l'hémoglobine aussi. C'est une anémie grave, la β-thalassémie.", dec: "Tous les codons sont lus autrement à partir de la mutation : la β-globine est inutilisable. L'hémoglobine manque : c'est une anémie, la β-thalassémie.", non: "La protéine coupée est inutilisable : l'hémoglobine manque. C'est une anémie, la β-thalassémie.", faux: r.c === "f" ? "Avec Val à la place de Glu, les molécules d'hémoglobine s'assemblent en fibres quand le dioxygène manque : le globule se déforme et circule mal." : "L'effet d'un faux-sens dépend de l'acide aminé et de sa place dans la protéine : parfois aucun, parfois une maladie. Le modèle ne le prédit pas."}[r.t]; if (r.c === "f" || r.c === "a") tx += " Le dessin suppose que les deux exemplaires du gène sont mutés."; }
      nt(tx + mod, kd);
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; var r = bilan(mute());
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (!st.nul){ st.k = Math.min(9, st.k + dt); st.u = [D.u(st.k, 0, 0.5), D.u(st.k, 0.7, 1.1), D.u(st.k, 1.5, 2), D.u(st.k, 2.3, 3.3)]; } if (!st.dr) st.vw += (st.vt - st.vw) * Math.min(1, dt * 7); }
      st.fl += dt * 46 * (!st.nul && r.c === "f" ? 1 - 0.68 * D.ease(st.u[3]) : 1); render(); }).play();
  }
});
})();
/* </v8 b4-c09-mutation> */

SFA.sim({
  id:"b4-c09-polysome", ch:"c09", tag:"Polysome · animation",
  titre:"Polysome : plusieurs ribosomes sur un même ARNm",
  resume:"Charge plusieurs ribosomes sur un ARNm et calcule le nombre de protéines produites.",
  but:"Règle la longueur du gène, la vitesse des ribosomes, leur nombre et la durée de vie de l'ARNm. Touche l'ARNm pour y poser un ribosome de plus. Regarde les chaînes s'allonger et le compteur de protéines.",
  aRetenir:"Plusieurs ribosomes lisent le même ARNm en même temps (polysome). Une protéine de L acides aminés demande un temps L ÷ v. Avec N ribosomes, il sort une protéine toutes les (L ÷ v) ÷ N secondes : débit = N·v ÷ L. Plus l'ARNm vit longtemps, plus il donne de protéines.",
  piege:"Les ribosomes ne peuvent pas se chevaucher : environ un ribosome par 10 codons au maximum. Vitesses d'ordre de grandeur : ≈ 20 aa/s chez les bactéries, ≈ 5 aa/s chez les eucaryotes. Régime établi supposé.",
  build:function(k, S){
    var P = S.draw.palette, c = k.canvas(0, {ratio:.92});
    var L = k.slider("Longueur de la protéine", 50, 500, 10, 200, "acides aminés");
    var v = k.slider("Vitesse du ribosome", 2, 20, 1, 5, "aa/s");
    var N = k.slider("Ribosomes sur l'ARNm", 1, 50, 1, 5, "");
    var T = k.slider("Durée de vie de l'ARNm", 30, 1800, 30, 300, "s");
    var ro = k.readouts(["Temps pour 1 protéine", "Débit", "Protéines produites", "Ribosomes maximum"]);
    var nt = k.note("", "");
    var st = {t:0, done:0, ph:0, out:[]}, geo = {};
    var lp = k.loop(function(dt){
      var Nn = Math.min(N.value, Math.floor(L.value / 10)), before = st.t * Nn * v.value / L.value;
      st.ph += dt * v.value / L.value; if (st.ph >= 1) st.ph -= 1; st.t += dt; st.done = Math.floor(st.t * Nn * v.value / L.value);
      var nb = Math.floor(st.t * Nn * v.value / L.value) - Math.floor(before); for (var q = 0; q < nb; q++) st.out.push({t:0, dx:(Math.random() - .5) * 20});
      st.out.forEach(function(o){ o.t += dt; }); st.out = st.out.filter(function(o){ return o.t < 1.6; });
      k.redraw();
    });
    lp.play();
    k.button("↺ Remettre à zéro", function(){ st.t = 0; st.ph = 0; st.done = 0; st.out = []; }, true);
    c.pointer(function(type, p){ if (type === "down" && geo.y && Math.abs(p.y - geo.y) < 30){ N.set(Math.min(50, N.value + 1)); k.redraw(); } });
    function ribo(x, y, s){ var ctx = c.ctx; ctx.beginPath(); ctx.ellipse(x, y - s * 0.55, s * 0.95, s * 0.7, 0, 0, 6.2832); var g = ctx.createLinearGradient(0, y - 2 * s, 0, y); g.addColorStop(0, "#d6cbf2"); g.addColorStop(1, "#a692dc"); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "#6a58a8"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.beginPath(); ctx.ellipse(x, y + s * 0.05, s * 0.8, s * 0.42, 0, 0, 6.2832); ctx.fillStyle = "#8f7bd0"; ctx.fill(); ctx.stroke(); }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, Lc = L.value, vv = v.value, Nmax = Math.floor(Lc / 10), Nn = Math.min(N.value, Nmax);
      var x0 = 26, x1 = W - 26, y0 = H * 0.78, chH = H * 0.5;
      geo = {y:y0};
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#f8f5fd"); bg.addColorStop(1, "#efeaf8"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      /* ARNm */
      ctx.strokeStyle = P.violet; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0 - 12, y0 + 8); ctx.lineTo(x1 + 12, y0 + 8); ctx.stroke();
      S.draw.text(c, "5'", x0 - 18, y0 + 24, {size:11, color:P.violet}); S.draw.text(c, "3'", x1 + 18, y0 + 24, {size:11, color:P.violet}); S.draw.text(c, "ARNm (" + Lc * 3 + " nucléotides) · touche-le pour ajouter un ribosome", W / 2, y0 + 28, {size:10, color:P.violet});
      for (var i = 0; i < Nn; i++){
        var f = (st.ph + i / Nn) % 1, x = x0 + f * (x1 - x0), hh = f * chH, nb = Math.max(1, Math.round(f * 14));
        ctx.strokeStyle = "#5cae82"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x, y0 - 18);
        for (var q = 1; q <= 20; q++){ var u = q / 20; ctx.lineTo(x - 14 * f * u + Math.sin(u * 14 + i) * 3 * f, y0 - 18 - hh * u); } ctx.stroke();
        for (q = 1; q <= nb; q++){ var uu = q / nb; S.draw.dot(c, x - 14 * f * uu + Math.sin(uu * 14 + i) * 3 * f, y0 - 18 - hh * uu, 3, q % 2 ? "#2f8a5e" : "#e8a317"); }
        ribo(x, y0 + 4, 11);
      }
      /* protéines libérées */
      st.out.forEach(function(o){ var u = o.t / 1.6, xx = x1 + 6 + o.dx * 0.5, yy = y0 - 20 - u * H * 0.35; ctx.save(); ctx.globalAlpha = 1 - u * u; S.draw.glow(c, xx, yy, 14, P.green, 0.5); ctx.beginPath(); ctx.arc(xx, yy, 7, 0, 6.2832); ctx.fillStyle = "#4aa877"; ctx.fill(); ctx.strokeStyle = "#1f6b43"; ctx.stroke(); ctx.restore(); });
      S.draw.label(c, "chaînes d'acides aminés de plus en plus longues →", W / 2, 14, {color:P.green, size:10.5});
      var t1 = Lc / vv, rate = Nn * vv / Lc, lifeT = T.value, n1 = Math.floor(Math.max(0, lifeT - t1) * rate);
      S.draw.label(c, "Protéines terminées : " + st.done, W - 10, H * 0.14, {color:P.ink, size:13, align:"right"});
      ro.set(0, S.fmt(t1, 0) + " s"); ro.set(1, S.fmt(rate * 60, 1) + " / min"); ro.set(2, "≈ " + S.fmt(n1, 0) + " pendant " + S.fmt(lifeT, 0) + " s"); ro.set(3, Nmax);
      nt.set((N.value > Nmax ? "Trop de ribosomes pour cette longueur : un ribosome occupe ≈ 10 codons, seuls " + Nmax + " tiennent. " : "") + "Un ribosome met " + S.fmt(t1, 0) + " s (= " + Lc + " ÷ " + vv + "). Avec " + Nn + " ribosomes, une protéine est libérée toutes les " + S.fmt(t1 / Nn, 1) + " s. Sur la durée de vie de l'ARNm : ≈ " + S.fmt(n1, 0) + " protéines" + (lifeT <= t1 ? " : aucune, l'ARNm est dégradé avant la fin de la 1re protéine." : "."), lifeT <= t1 ? "warn" : "");
    });
  }
});
