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
/* Chapitre 1 · Neurone, influx nerveux et système nerveux */
/* Légende en pastilles (remplace B5.leg : lisible sur fond de courbe, retour à la ligne sur téléphone) */
B5.leg = function(c, items, x, y){
  var ctx = c.ctx, px = x, py = y, lh = 20;
  ctx.save(); ctx.font = "700 11.5px Mulish, system-ui, sans-serif";
  items.forEach(function(it){
    var wd = 34 + ctx.measureText(it[0]).width;
    if (px + wd > c.W - 6 && px > x){ px = x; py += lh; }
    ctx.fillStyle = "rgba(255,255,255,.92)"; SFA.draw.rrect(c, px - 4, py - 10, wd, 18, 9); ctx.fill();
    ctx.strokeStyle = it[1]; ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(px + 3, py - 1); ctx.lineTo(px + 17, py - 1); ctx.stroke();
    ctx.fillStyle = "#2c3a4e"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(it[0], px + 23, py - 1); px += wd + 4;
  });
  ctx.restore();
};
(function(){
var REST = -70, THR = -55;
/* forme du potentiel d'action (modèle simplifié), t en ms depuis le franchissement du seuil */
function ap(t){
  if (t < 0) return null;
  if (t < 0.7) return THR + 95 * Math.sin(Math.PI / 2 * t / 0.7);
  if (t < 2.0) return 40 - 120 * (1 - Math.cos(Math.PI * (t - 0.7) / 1.3)) / 2;
  return REST - 10 * Math.exp(-(t - 2.0) / 1.0);
}
function trace(I, t){            /* réponse à un stimulus bref d'intensité I (mV de dépolarisation) à t = 0 */
  if (t < 0) return REST;
  if (I < 15) return REST + I * (t < 0.4 ? t / 0.4 : Math.exp(-(t - 0.4) / 2));
  var tc = 15 * 0.4 / I;
  if (t < tc) return REST + I * t / 0.4;
  return ap(t - tc);
}

/* <v8 b5-c01-seuil> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : un axone ouvert en long dans sa cuve, deux électrodes, l'oscilloscope dessous et le curseur orange du stimulus */
var H = 620, OR = "#d9650f", RO = "#d93a34", BL = "#1a6fc4", VE = "#1c8a5a";
SFA.sim({
  id: "b5-c01-seuil", ch: "c01", tag: "Classique",
  titre: "Seuil et loi du tout-ou-rien",
  resume: "Règle la force du stimulus : sous le seuil, le signal s'éteint ; au-dessus, un potentiel d'action toujours de même hauteur, mais répété plus souvent.",
  but: "Glisse le curseur orange de l'appareil pour changer la force du stimulus, et regarde l'axone et l'écran réagir. Cherche le plus petit stimulus qui déclenche un potentiel d'action, puis compare la hauteur du signal pour 16 mV et 40 mV. En mode « soutenu », compte les signaux.",
  aRetenir: "Sous le seuil (−55 mV ici), la réponse est locale et s'éteint. Au-dessus, le potentiel d'action a toujours la même amplitude (tout-ou-rien). Une stimulation plus forte se traduit par une plus grande fréquence de potentiels d'action, pas par un potentiel plus grand.",
  piege: "« Un stimulus plus fort donne un potentiel plus grand » est faux : l'amplitude est fixe, c'est la fréquence qui code l'intensité. Modèle simplifié, valeurs d'exemple.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.4, T0 = 0, G = {}, drag = false, tt = 8, ph = 0, chg = -9;
    var mode = k.seg("Stimulus", [["b", "Bref"], ["s", "Soutenu (60 ms)"]], "b", stop), I = k.slider("Force du stimulus (dépolarisation)", 0, 40, 1, 8, "mV", stop);
    k.button("Stimuler", function(){ demo.stop(); ph = 0; chg = -9; }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Potentiel atteint", "Potentiel d'action ?", "Hauteur du signal", "Fréquence"]), nt = D.note(k);
    function stop(){ demo.stop(); chg = T0; }
    function fq(i){ return i >= 15 ? Math.min(400, 20 + 8 * (i - 15)) : 0; }
    function nb(i){ var f = fq(i); return f ? Math.floor(60 * f / 1000 + 1e-9) + 1 : 0; }
    function bal(u, s){ u = D.clamp(u, 0, 1); return s ? 60 * u : u < 0.5 ? u / 0.5 * 2.4 : 2.4 + (u - 0.5) / 0.5 * 5.6; }      /* balayage : le début est ralenti */
    function pose(m, i){ if (mode.value !== m) mode.set(m); if (+I.value !== i) I.set(i); }
    function drive(t){ var g = D.lerp(8, 16, D.ease(D.u(t, 5.9, 6.7))) + 24 * D.ease(D.u(t, 11.9, 12.7)); pose(t < 17.9 ? "b" : "s", Math.round(g));
      tt = t < 5.9 ? bal((t - 0.3) / 3.8) : t < 11.9 ? bal((t - 6.9) / 3.8) : t < 17.9 ? bal((t - 12.9) / 3.8) : bal((t - 18.0) / 2.6, 1); }
    var TI = [[0, ["Stimulus plus fort :", "signal nerveux plus grand ?"]], [3.1, [["Trop faible : ", 0], ["il s'éteint", RO]], ["8 mV : on reste sous le seuil"]], [5.9, "On monte à 16 mV"], [8.7, [["Il part : ", 0], ["110 mV de haut", RO]], ["seuil franchi : c'est un potentiel d'action", "c'est un potentiel d'action"]],
      [11.9, "On monte à 40 mV"], [14.7, [["Même hauteur : ", 0], ["110 mV", RO]], ["un signal part en entier, ou pas du tout"]], [17.9, [["Non : ", 0], ["plus souvent", RO]], ["14 signaux en 60 ms, au lieu de 2"], 20.6]];
    c.pointer(function(type, q){ var p = V.pt(q), F = G.F, h = F && p.y > F.y - 30 && p.y < F.y + 26; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y > 92 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h) drag = true; else if (p.y > 92){ demo.stop(); ph = 0; chg = -9; } } if (drag && (type === "down" || type === "drag")){ demo.stop(); I.set(Math.round(D.clamp((p.x - F.x0) / (F.x1 - F.x0) * 40, 0, 40))); chg = T0; } if (type === "up") drag = false; });
    var rnd = B5.rng(7), ION = [], z; for (z = 0; z < 60; z++) ION.push([rnd(), rnd(), rnd() * 6.28]);
    /* potentiel de la membrane à d pixels de l'électrode, au temps t (ms) ; L = distance jusqu'au bout */
    function local(d, t, i, sou, L){ var tc = 6 / Math.max(i, 1e-6), a, s; if (i < 15) return [REST + (sou ? i * (t > 0 ? 1 - Math.exp(-t / 1.5) : 0) : trace(i, t) - REST) * Math.exp(-d / 46), -1];
      if (sou){ var per = 1000 / fq(i); s = t - d / L * 9; if (s < 0) return [REST, -1]; s = s % per; a = ap(s); return [a, s]; } s = t - tc - d / L * 4.4; if (s < 0) return [d < 30 ? trace(i, Math.min(t, tc)) * (1 - d / 30) + REST * d / 30 : REST, -1]; return [ap(s), s]; }
    function titre(ctx, W, h, t){ var al = D.u(t, h[0], h[0] + 0.25); if (Array.isArray(h[1]) && typeof h[1][0] === "string"){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; h[1].forEach(function(l, j){ D.fit(ctx, l, 24, 32 + j * 29, W - 48, {s: W < 420 ? 23 : 25, w: 800, a: "left"}); }); ctx.restore(); } else if (!h[2] || h[3] && t < h[3]){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= al; var P = typeof h[1] === "string" ? [[h[1]]] : h[1], s = W < 420 ? 25 : 30; while (s > 16 && D.segW(ctx, P, s) > W - 46) s -= 0.5; D.seg(ctx, P, 24, h[2] ? 37.5 : 47, h[2] ? Math.min(s, W < 420 ? 23 : 27) : s, "left"); ctx.restore(); } else D.head(ctx, W, h[1], h[2], null, al); }
    /* ---- cuve et axone ---- */
    function cuve(ctx, W, t, i, sou){ var n = D.dk(ctx), x0 = 12, x1 = W - 12, y0 = 92, y1 = 292, ya = 212, R = 40, a0 = 34, a1 = W - 50, xs = a0 + (W < 420 ? 60 : 66), xr = xs + (W < 420 ? 60 : 84), L = a1 - xs, j, x, mob = W < 420;
      D.card(ctx, x0, y0, x1 - x0, y1 - y0); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0 + 7, y0 + 32, x1 - x0 - 14, y1 - y0 - 39, 9); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y0 + 32, 0, y1, n ? [[0, "#17385a"], [1, "#0f2742"]] : [[0, "#e2f1fb"], [1, "#bfdff3"]]); ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        ctx.fillStyle = n ? "rgba(190,225,255,.25)" : "rgba(255,255,255,.85)"; ctx.fillRect(x0, y0 + 32, x1 - x0, 2.5);
        for (j = 0; j < 60; j++){ x = x0 + 14 + ION[j][0] * (x1 - x0 - 28); var bas = j % 2, yy = bas ? ya + R + 15 + ION[j][1] * 20 : ya - R - 14 - ION[j][1] * 20; if (bas && (x < 104 || x > W - 96)) continue; if (!mob || j < 44) D.disc(ctx, x + Math.sin(T0 * 1.1 + ION[j][2]) * 3, yy + Math.cos(T0 * 1.4 + ION[j][2] * 2) * 2.5, 3.1, n ? "#5fa8ee" : BL); } ctx.restore(); });
      D.raw(ctx, function(){ /* ombre, gouttière du fond, intérieur coloré par le potentiel */
        ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = "#12304f"; ctx.beginPath(); ctx.ellipse((a0 + a1) / 2, ya + R + 13, (a1 - a0) / 2, 8, 0, 0, 6.2832); ctx.fill(); ctx.restore();
        function corps(){ ctx.beginPath(); ctx.moveTo(a0, ya - R); ctx.lineTo(a1, ya - R); ctx.ellipse(a1, ya, 13, R, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(a0, ya + R); ctx.ellipse(a0, ya, 13, R, 0, Math.PI / 2, Math.PI * 1.5); ctx.closePath(); }
        ctx.save(); corps(); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, ya - R, 0, ya + R, n ? [[0, "#3b2f6b"], [0.45, "#6a5aa8"], [1, "#9a8bd6"]] : [[0, "#a594d8"], [0.4, "#d6ccf2"], [1, "#f6f2fe"]]); ctx.fillRect(a0 - 20, ya - R, a1 - a0 + 40, 2 * R);
        for (x = a0 - 14; x < a1 + 14; x += 3){ var v = local(Math.abs(x - xs), t, i, sou, L)[0], al = D.clamp((v - REST) / 110, 0, 1); if (al > 0.01){ ctx.fillStyle = "rgba(226,58,48," + (0.86 * Math.pow(al, 0.8)).toFixed(3) + ")"; ctx.fillRect(x, ya - R, 3.2, 2 * R); } }
        ctx.fillStyle = D.lin(ctx, 0, ya - R, 0, ya + R, [[0, "rgba(30,10,60,.34)"], [0.28, "rgba(30,10,60,.04)"], [0.72, "rgba(255,255,255,.05)"], [1, "rgba(255,255,255,.42)"]]); ctx.fillRect(a0 - 20, ya - R, a1 - a0 + 40, 2 * R); ctx.restore();
        /* bord coupé de la membrane : deux lèvres en volume, et la tranche ronde à droite */
        [ya - R, ya + R].forEach(function(y){ ctx.fillStyle = D.lin(ctx, 0, y - 6, 0, y + 6, n ? [[0, "#c9bcf2"], [1, "#7b69bb"]] : [[0, "#f3eefe"], [0.5, "#c3b4ea"], [1, "#8a76c8"]]); D.rr(ctx, a0 - 2, y - 6, a1 - a0 + 4, 12, 5); ctx.fill(); ctx.strokeStyle = n ? "#4a3b82" : "#7d69bd"; ctx.lineWidth = 1; ctx.stroke(); });
        ctx.strokeStyle = n ? "#a899dd" : "#a593d8"; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(a1, ya, 13, R, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.strokeStyle = n ? "#cfc4f4" : "#e9e2fb"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(a1 + 1.5, ya, 13, R, 0, -Math.PI / 2, Math.PI / 2); ctx.stroke(); ctx.strokeStyle = n ? "#8877c4" : "#9683cd"; ctx.lineWidth = 9; ctx.beginPath(); ctx.ellipse(a0, ya, 13, R, 0, Math.PI / 2, Math.PI * 1.5); ctx.stroke();
        /* canaux sodium : fermés, ou ouverts au passage du signal */
        var nc = mob ? 6 : 9; for (j = 0; j < nc; j++){ x = a0 + 18 + (j + 0.5) * (a1 - a0 - 30) / nc; var q = local(Math.abs(x - xs), t, i, sou, L), s = q[1], o = s >= 0 && s < 0.85 ? Math.sin(Math.PI * Math.min(1, s / 0.85)) : 0; o = Math.min(1, o * 1.8); [-1, 1].forEach(function(sg){ var y = ya + sg * R, g = 1.5 + 5 * o, m; [-1, 1].forEach(function(e){ ctx.fillStyle = D.lin(ctx, x + e * g, 0, x + e * (g + 9), 0, [[0, D.shade("#1f6fb5", 0.35)], [1, "#174f86"]]); D.rr(ctx, e > 0 ? x + g : x - g - 9, y - 10, 9, 20, 4); ctx.fill(); });
            if (o > 0.15) for (m = 0; m < 3; m++){ var f = (s * 1.5 + m / 3 + j * 0.17) % 1; D.disc(ctx, x + Math.sin(m * 2 + j) * 2, y + sg * 22 - sg * f * 44, 3.6, "#ffffff"); D.disc(ctx, x + Math.sin(m * 2 + j) * 2, y + sg * 22 - sg * f * 44, 2.9, n ? "#4b97e6" : BL); } }); }
        /* électrode de stimulation (orange) : pointe contre la membrane */
        var on = t > 0 && (sou ? t < 60 : t < 0.5) && i > 0; if (on) D.disc(ctx, xs, ya - R - 4, 24, D.rad(ctx, xs, ya - R - 4, 2, 24, [[0, "rgba(255,170,60,.95)"], [1, "rgba(255,170,60,0)"]]));
        ctx.strokeStyle = "#8d4a10"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xs, ya - R - 7); ctx.lineTo(xs, y0 + 46); ctx.stroke(); ctx.fillStyle = D.lin(ctx, xs - 7, 0, xs + 7, 0, [[0, "#f09a4a"], [0.4, "#ffc48c"], [1, "#b9540c"]]); D.rr(ctx, xs - 7, y0 + 6, 14, 44, 5); ctx.fill();
        /* micropipette de verre : sa pointe entre dans l'axone */
        var px = xr + 34, py = y0 + 8, qx = xr, qy = ya - R + 15, dx = px - qx, dy = py - qy, l = Math.hypot(dx, dy), ux = -dy / l, uy = dx / l; ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(px + ux * 9, py + uy * 9); ctx.lineTo(px - ux * 9, py - uy * 9); ctx.closePath(); ctx.fillStyle = n ? "rgba(200,225,250,.45)" : "rgba(255,255,255,.72)"; ctx.fill(); ctx.strokeStyle = n ? "#cfe2f7" : "#54708f"; ctx.lineWidth = 1.5; ctx.lineJoin = "round"; ctx.stroke(); D.line(ctx, [[px, py], [qx + dx * 0.28, qy + dy * 0.28]], n ? "#dfeafa" : "#3c5573", 1.6); });
      D.T(ctx, "stimulus", xs - 12, y0 + 17, {s: 14, w: 800, c: OR, a: "right"}); D.T(ctx, "mesure", xr + 48, y0 + 17, {s: 14, w: 800, c: D.INK, a: "left"}); D.T(ctx, "axone", 24, y1 - 17, {s: 14, w: 800, c: "#6a4fb5", a: "left"}); D.T(ctx, "ions Na⁺", W - 24, y1 - 17, {s: 14, w: 800, c: BL, a: "right"}); }
    /* ---- oscilloscope et stimulateur ---- */
    function appareil(ctx, W, t, i, sou, hi, fant, mont){ var n = D.dk(ctx), x0 = 12, y0 = 302, w = W - 24, h = H - y0 - 12, sx = x0 + 10, sy = y0 + 10, sw = w - 20, sh = 222, mob = W < 420, C = "#ff7468", CO = "#ffab63", GR = "#9fb6cf", A = {L: sx + (sou ? 58 : 46), R: sx + sw - 16, T: sy + 34, B: sy + sh - 36}, j;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; D.rr(ctx, x0, y0, w, h, 16); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + h, n ? [[0, "#33455f"], [1, "#22324a"]] : [[0, "#fbfcfd"], [1, "#d3dae3"]]); ctx.fill(); ctx.restore(); D.rr(ctx, sx, sy, sw, sh, 10); ctx.fillStyle = D.lin(ctx, 0, sy, 0, sy + sh, [[0, "#14283f"], [1, "#0c1b2d"]]); ctx.fill(); ctx.strokeStyle = n ? "#56708f" : "#8d9bad"; ctx.lineWidth = 1.5; ctx.stroke();
        var T = sou ? 60 : 8; function X(v){ return A.L + v / T * (A.R - A.L); } function piste(y1, y2){ return function(v){ return y2 - (v + 90) / 140 * (y2 - y1); }; }
        for (j = 0; j <= 8; j++){ var vx = sou ? j * 10 : j; if (vx <= T){ D.line(ctx, [[X(vx), A.T - 4], [X(vx), A.B]], "rgba(150,185,220,.15)", 1); D.T(ctx, String(vx), X(vx), A.B + 12, {s: 12.5, w: 700, c: GR}); } }
        D.T(ctx, "potentiel (mV)", sx + 12, sy + 15, {s: 13, w: 700, c: GR, a: "left"}); D.T(ctx, "temps (ms)", A.R + 4, A.B + 27, {s: 13, w: 700, c: GR, a: "right"});
        function bout(x, y){ D.disc(ctx, x, y, 9, "rgba(255,116,104,.28)"); D.disc(ctx, x, y, 4.6, "#ffffff"); }
        if (!sou){ var Y = piste(A.T, A.B), P = [], q, tc = 6 / Math.max(i, 1e-6); [[40, "+40"], [0, "0"], [-70, "−70"]].forEach(function(g){ D.line(ctx, [[A.L, Y(g[0])], [A.R, Y(g[0])]], "rgba(150,185,220,.18)", 1); D.T(ctx, g[1], A.L - 11, Y(g[0]), {s: 13, w: 700, c: GR, a: "right"}); });
          D.line(ctx, [[A.L, Y(THR)], [A.R, Y(THR)]], "#5fd39a", 1.8, [6, 5]); D.T(ctx, "seuil : −55 mV", A.R, Y(THR) - 11, {s: 13.5, w: 800, c: "#5fd39a", a: "right"});
          if (fant){ P = []; for (q = 0; q <= 8.001; q += 0.04) P.push([X(q), Y(trace(16, q))]); D.line(ctx, P, "rgba(255,255,255,.55)", 1.8, [4, 4]); }
          if (t > 0){ P = []; for (q = 0; q <= Math.min(t, 8) + 1e-6; q += 0.02) P.push([X(q), Y(trace(i, q))]); D.line(ctx, P, "rgba(255,116,104,.22)", 9); D.line(ctx, P, C, 3.4); } bout(X(D.clamp(t, 0, 8)), Y(trace(i, D.clamp(t, 0, 8))));
          if (i > 0 && !mont) D.line(ctx, [[A.L, Y(REST)], [A.L, Y(REST + i)]], CO, 5); if (hi && i >= 15){ var xh = X(3.1); D.arrow(ctx, xh, Y(-15), xh, Y(40), "#ffffff", 2, 9); D.arrow(ctx, xh, Y(-15), xh, Y(-70), "#ffffff", 2, 9); D.T(ctx, "110 mV", xh + 12, Y(6), {s: 21, w: 800, c: "#ffffff", a: "left"}); if (fant) D.T(ctx, D.pick(ctx, ["à 16 mV comme à " + i + " mV", "à 16 et à " + i + " mV"], 13.5, 700, A.R - xh - 10), xh + 12, Y(6) + 23, {s: 13.5, w: 700, c: GR, a: "left"}); }
          if (hi && i > 0 && i < 15) D.T(ctx, "+" + i + " mV, puis retour au repos", X(1.5), Y(-22), {s: 14.5, w: 800, c: "#ffffff", a: "left"}); }
        else { var m = (A.T + A.B) / 2, dt2 = D.clamp(t, 0, 60); [[16, A.T - 2, m - 9], [i, m + 9, A.B]].forEach(function(g, e){ var Y2 = piste(g[1], g[2]), f = fq(g[0]), per = f ? 1000 / f : 1e9, P = [], q, v; D.line(ctx, [[A.L, Y2(THR)], [A.R, Y2(THR)]], "rgba(95,211,154,.75)", 1.3, [6, 5]); for (q = 0; q <= dt2 + 1e-6; q += 0.1){ v = f ? ap(q % per) : REST + g[0] * (1 - Math.exp(-q / 1.5)); P.push([X(q), Y2(v)]); } var col = e ? C : "#dfe9f5"; D.line(ctx, P, col, e ? 2.4 : 2); D.disc(ctx, P[P.length - 1][0], P[P.length - 1][1], 4, "#ffffff"); D.T(ctx, g[0] + " mV", A.L - 6, (g[1] + g[2]) / 2 - 2, {s: 13.5, w: 800, c: col, a: "right"}); }); }
      });
      /* curseur orange du stimulateur */
      var fy = y0 + h - 31, fx0 = x0 + 26, fx1 = x0 + w - (mob ? 112 : 122), fx = fx0 + (fx1 - fx0) * i / 40; G.F = {x0: fx0, x1: fx1, y: fy}; D.raw(ctx, function(){ D.rr(ctx, fx0 - 5, fy - 4, fx1 - fx0 + 10, 8, 4); ctx.fillStyle = n ? "#14233a" : "#b9c3cf"; ctx.fill(); D.rr(ctx, fx0 - 5, fy - 4, fx - fx0 + 5, 8, 4); ctx.fillStyle = n ? "#ff9a4d" : "#e87a22"; ctx.fill(); for (j = 0; j <= 8; j++) D.line(ctx, [[fx0 + (fx1 - fx0) * j / 8, fy + 11], [fx0 + (fx1 - fx0) * j / 8, fy + (j % 2 ? 15 : 18)]], n ? "#8fa5c4" : "#6c7a8c", 1.4);
        ctx.save(); ctx.shadowColor = "rgba(0,0,0,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, fx - 11, fy - 16, 22, 32, 6); ctx.fillStyle = D.lin(ctx, fx - 11, 0, fx + 11, 0, [[0, "#f7a45c"], [0.5, "#e87a22"], [1, "#b9540c"]]); ctx.fill(); ctx.restore(); D.line(ctx, [[fx, fy - 9], [fx, fy + 9]], "#ffffff", 2.4); });
      if (!demo.on && !drag) D.appel(ctx, fx, fy, 18, OR, T0); D.T(ctx, i + " mV", x0 + w - 16, fy - 3, {s: 21, w: 800, c: OR, a: "right"}); D.T(ctx, "stimulus", x0 + w - 16, fy + 15, {s: 12.5, w: 700, c: D.MUT, a: "right"}); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), i = +I.value, sou = mode.value === "s", ok = i >= 15, f = fq(i), n = nb(i), mont = on && (t < 6.7 && t >= 5.9 || t >= 11.9 && t < 12.7), hi = on ? (t >= 3.1 && t < 5.9 || t >= 8.7 && t < 11.9 || t >= 14.7 && t < 17.9) : true;
      var A = ok ? [["Seuil franchi : ", 0], ["110 mV", RO]] : i ? [[i + " mV : ", 0], ["le signal s'éteint", RO]] : [["Aucun stimulus : ", 0], ["repos", RO]];
      if (on) titre(ctx, W, h, t); else D.head(ctx, W, sou && ok ? [[i + " mV : ", 0], [D.fx(f, 0) + " signaux/s", RO]] : A, sou && ok ? [n + " signaux en 60 ms, tous de 110 mV"] : ok ? ["un potentiel d'action, de −70 à +40 mV"] : i ? ["il manque " + (15 - i) + " mV pour atteindre le seuil"] : ["la membrane reste à −70 mV"]);
      cuve(ctx, W, tt, i, sou); appareil(ctx, W, tt, i, sou, hi && (on || tt >= 3.4 || drag), on ? t >= 12.7 && t < 17.9 : ok && i !== 16, mont); V.end();
      var vu = !on || hi || t >= 20.6; ro.set(0, !vu ? "?" : ok ? "+40 mV" : D.fx(REST + i, 0) + " mV"); ro.set(1, !vu ? "?" : ok ? "oui" : "non"); ro.set(2, !vu ? "?" : ok ? "110 mV" : i ? i + " mV, locale" : "0 mV"); ro.set(3, !vu ? "?" : sou ? (ok ? D.fx(f, 0) + " par seconde" : "0") : ok ? "1 seul signal" : "aucun signal");
      if (!vu) nt("Regarde la membrane : le stimulus la rapproche du seuil, −55 mV."); else if (!ok) nt(i ? "−70 + " + i + " = " + D.fx(REST + i, 0) + " mV : sous −55 mV, les canaux Na⁺ restent fermés et la réponse s'éteint sur place." : "Aucun stimulus : l'axone reste au repos, à −70 mV.", i ? "warn" : ""); else nt(sou ? "Chaque signal monte à +40 mV. À " + i + " mV : " + D.fx(f, 0) + " potentiels d'action par seconde, contre 28 à 16 mV : seule la fréquence change." : "Seuil franchi : les canaux Na⁺ s'ouvrent, le potentiel passe de −70 à +40 mV, soit 110 mV. Essaie 16 puis 40 mV : même hauteur.", "ok"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (T0 - chg < 0.4){ tt = mode.value === "s" ? 60 : 8; ph = 0; } else { ph += dt; var du = mode.value === "s" ? 4 : 2.6; if (ph > du + 2.6) ph = 0; tt = bal(ph / du, mode.value === "s"); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c01-seuil> */

/* ---------- vitesse de conduction ---------- */
function vUnmy(d){ return 1.1 * Math.sqrt(d); }      /* m/s, d en µm (ordre de grandeur) */
function vMy(d){ return 6 * d; }                      /* m/s, d = diamètre total de la fibre en µm */
SFA.sim({
  id: "b5-c01-myeline", ch: "c01", tag: "Course",
  titre: "Course d'influx : fibre myélinisée ou non",
  resume: "Diamètre, longueur, myéline → vitesse et temps de trajet de l'influx.",
  but: "Deux fibres de même diamètre et de même longueur : l'une est nue, l'autre myélinisée. Lance la course (au ralenti) : l'influx de la fibre myélinisée saute de nœud en nœud. Compare les temps réels, puis modifie le diamètre et la longueur.",
  aRetenir: "La myéline isole l'axone : le potentiel d'action « saute » de nœud de Ranvier en nœud de Ranvier (conduction saltatoire). Pour un même diamètre, c'est bien plus rapide : v ≈ 6 m/s par µm de diamètre (fibre myélinisée) contre v ≈ 1,1·√d (fibre nue). Une fibre plus grosse conduit plus vite.",
  piege: "L'influx n'est pas un courant électrique dans un fil (qui irait à plus de 10⁸ m/s) : c'est une onde de potentiel d'action qui se régénère le long de la membrane. Valeurs : ordres de grandeur d'un modèle simplifié.",
  build: function(k, S){
    var c = k.canvas(400), pal = S.draw.palette, D = S.draw;
    var d = k.slider("Diamètre de la fibre", 1, 20, 0.5, 10, "µm");
    var L = k.slider("Longueur du trajet", 0.1, 1.5, 0.1, 1, "m");
    var ro = k.readouts(["v fibre nue", "v fibre myélinisée", "Temps (nue)", "Temps (myélinisée)"]);
    var nt = k.note("", "");
    var tt = 0, run = false, slow = 1, NODES = 12;
    function tims(){ return {a: L.value / vUnmy(d.value), b: L.value / vMy(d.value)}; }
    function fmtT(s){ return s >= 1 ? S.fmt(s, 2) + " s" : (s * 1000 < 10 ? S.fmt(s * 1000, 1) : S.fmt(s * 1000, 0)) + " ms"; }
    var lp = k.loop(function(dt){ tt += dt; var T = tims(); if (tt > Math.max(T.a, T.b) * slow + 1.2){ lp.pause(); run = false; } k.redraw(); });
    k.button("Lancer la course (au ralenti)", function(){ var T = tims(); slow = 5 / Math.max(T.a, T.b); tt = 0; run = true; lp.play(); }, true);
    k.button("Remettre à zéro", function(){ lp.pause(); run = false; tt = 0; });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, T = tims();
      var x0 = 78, x1 = W - 52, Wd = x1 - x0, th = Math.max(5, Math.min(13, d.value * 0.8));   /* épaisseur selon le diamètre */
      var ta = Math.min(tt / slow, T.a), tb = Math.min(tt / slow, T.b), started = run || tt > 0;
      function lane(y, my, tcur, ttot, col, name){
        D.panel(c, 8, y - 62, W - 16, 124, {shadow: false, fill: "#fbfcfe"});
        D.text(c, name, 20, y - 46, {align: "left", size: 12.5, color: pal.ink, weight: 800});
        /* corps cellulaire */
        D.glow(c, 46, y + 6, 30, "#c9b8ea", .5); B5.circ(c, 46, y + 6, 20, "#d9ccf3", "#8d77cf", 2); B5.circ(c, 46, y + 6, 7, "#8d77cf");
        /* axone */
        ctx.fillStyle = "#b9a5e6"; ctx.fillRect(x0 - 8, y + 6 - th / 2, Wd + 8, th);
        var frac = ttot > 0 ? tcur / ttot : 0, px;
        if (my){
          var seg = Wd / NODES;
          for (var i = 0; i < NODES; i++){
            var a = x0 + i * seg + 5, w = seg - 10, hh = th + 12;
            var gr = ctx.createLinearGradient(0, y + 6 - hh / 2, 0, y + 6 + hh / 2); gr.addColorStop(0, "#fbe7a0"); gr.addColorStop(.5, "#f4c542"); gr.addColorStop(1, "#d9a21b");
            D.rrect(c, a, y + 6 - hh / 2, w, hh, hh / 2.6); ctx.fillStyle = gr; ctx.fill(); ctx.strokeStyle = "#b8860b"; ctx.lineWidth = 1; ctx.stroke();
          }
          var ib = Math.min(NODES, Math.floor(frac * NODES + 1e-9)), fr = frac * NODES - ib; px = x0 + ib * seg;
          if (started && frac < 1){
            D.glow(c, px, y + 6, 32, pal.red, .7); D.dot(c, px, y + 6, 8, pal.red);
            if (ib < NODES){ ctx.strokeStyle = "rgba(192,50,29,.5)"; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(px, y + 6 - 8); ctx.quadraticCurveTo(px + seg / 2, y + 6 - 38, px + seg, y + 6 - 8); ctx.stroke(); ctx.setLineDash([]); }
          }
          D.label(c, "nœud de Ranvier", x0 + seg * 3, y + 54, {size: 10.5, color: pal.amber, weight: 700});
          D.line(c, x0 + seg * 3, y + 42, x0 + seg * 3, y + 24, pal.amber, 1.2);
          D.label(c, "myéline", x0 + seg * 6.5, y + 54, {size: 10.5, color: "#8a6508", weight: 700});
        } else {
          px = x0 + Wd * frac;
          if (started && frac < 1){ D.glow(c, px, y + 6, 32, pal.red, .7); D.dot(c, px, y + 6, 8, pal.red); }
          ctx.strokeStyle = "rgba(192,50,29,.35)"; ctx.lineWidth = th;
          if (started){ ctx.beginPath(); ctx.moveTo(x0, y + 6); ctx.lineTo(Math.min(px, x1), y + 6); ctx.stroke(); }
        }
        /* cible (muscle) */
        D.rrect(c, x1 + 8, y - 14, 30, 40, 8); ctx.fillStyle = frac >= 1 ? "#f5b3a6" : "#efe3e0"; ctx.fill(); ctx.strokeStyle = pal.red; ctx.lineWidth = 1.5; ctx.stroke();
        D.text(c, "muscle", x1 + 23, y + 34, {size: 10, color: pal.red, weight: 700});
        if (frac >= 1) { D.glow(c, x1 + 23, y + 6, 30, pal.red, .6); D.label(c, fmtT(ttot), x1 - 6, y - 24, {color: pal.green, align: "right", size: 12}); }
      }
      lane(78, false, ta, T.a, pal.red, "Fibre nue (sans myéline)");
      lane(222, true, tb, T.b, pal.red, "Fibre myélinisée : conduction saltatoire");
      /* chronomètre */
      var tm = Math.min(tt / slow, Math.max(T.a, T.b));
      D.display(c, started ? fmtT(tm) : "0 ms", c.W / 2, 346, {w: 130, h: 44, caption: "temps réel écoulé"});
      D.text(c, "départ : corps cellulaire", 12, 388, {align: "left", size: 10.5, color: pal.grey});
      D.text(c, "arrivée à " + S.fmt(L.value, 1) + " m", c.W - 12, 388, {align: "right", size: 10.5, color: pal.grey});
      ro.set(0, S.fmt(vUnmy(d.value), 1) + " m/s"); ro.set(1, S.fmt(vMy(d.value), 0) + " m/s");
      ro.set(2, fmtT(T.a)); ro.set(3, fmtT(T.b));
      nt.set("Fibre myélinisée ≈ " + S.fmt(vMy(d.value) / vUnmy(d.value), 0) + " × plus rapide. Animation ralentie ×" + S.fmt(slow, 0) + " (les temps réels sont dans les cases).", "ok");
    });
  }
});

/* ---------- période réfractaire ---------- */
function thr2(dt){ return dt < 2 ? Infinity : 15 + 60 * Math.exp(-(dt - 2) / 2); }   /* seuil du 2e stimulus (mV) */
SFA.sim({
  id: "b5-c01-refractaire", ch: "c01", tag: "Oscilloscope",
  titre: "Deux stimuli : période réfractaire",
  resume: "Écart entre deux stimuli → les canaux Na⁺ sont-ils prêts pour un deuxième potentiel d'action ?",
  but: "Deux stimuli sont appliqués au même point de l'axone. Regarde les canaux Na⁺ de la membrane pendant le balayage de l'oscilloscope : ouverts, puis inactivés, puis de nouveau prêts. Glisse le point sur le graphique du seuil (écart Δt et intensité du 2e stimulus). Défi : pour l'intensité choisie, trouve le plus petit écart qui donne un second PA.",
  aRetenir: "Juste après un potentiel d'action, les canaux Na⁺ sont inactivés : période réfractaire absolue (≈ 2 ms ici), aucun stimulus ne déclenche de PA. Ensuite vient la période réfractaire relative : il faut un stimulus plus fort que d'habitude. Cela impose une fréquence maximale (≈ 1/2 ms = 500 Hz) et force l'influx à avancer dans un seul sens.",
  piege: "La période réfractaire n'est pas de la fatigue du neurone : c'est l'état des canaux ioniques juste après le PA. Valeurs d'un modèle simplifié.",
  build: function(k, S){
    var c = k.canvas(600), pal = S.draw.palette, D = S.draw;
    var dt = k.slider("Écart Δt entre les deux stimuli", 0.5, 12, 0.5, 3, "ms");
    var I2 = k.slider("Intensité du 2e stimulus", 10, 60, 1, 30, "mV");
    var ro = k.readouts(["Seuil du 2e stimulus", "2e PA ?", "Canaux Na⁺ prêts au 2e stimulus", "Fréquence max."]);
    var nt = k.note("", "");
    var tt = -1, an = 0, play = true, geo = {}, drag = 0, rnd = B5.rng(2), Q = [], i;
    for (i = 0; i < 40; i++) Q.push({o: rnd(), u: rnd(), v: rnd()});
    k.button("Lecture / pause du balayage", function(){ play = !play; }, true);
    var lp = k.loop(function(t){ an += t; if (play){ tt += t * 4; if (tt > 16) tt = -1; } k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down"){ drag = 0; if (geo.axT && p.y > geo.yT) drag = 2; else if (geo.axO && p.y > geo.yO) drag = 1; }
      if (drag === 2 && (t === "down" || t === "drag")){ dt.set(B5.cl(Math.round(geo.axT.ix(p.x) * 2) / 2, 0.5, 12)); I2.set(B5.cl(Math.round(geo.axT.iy(p.y)), 10, 60)); }
      if (drag === 1 && (t === "down" || t === "drag")){ tt = B5.cl(geo.axO.ix(p.x), -1, 16); play = false; }
      if (t === "up") drag = 0;
    });
    function ready(s){ return s < 0.7 ? 0 : s < 2 ? 0 : 1 - Math.exp(-(s - 2) / 2); }
    k.draw(function(){
      var d = dt.value, i2 = I2.value, th = thr2(d), ok = i2 >= th, tc1 = 15 * 0.4 / 40, tcc = 15 * 0.4 / i2, t2 = d + tcc;
      var p2 = [], vNow = REST, t;
      for (t = -1; t <= 16.001; t += 0.05){
        var v = t < 0 ? REST : t < tc1 ? REST + 40 * t / 0.4 : ap(t - tc1);
        if (t >= d){ var s2 = t - d; if (ok) v = s2 < tcc ? v + i2 * s2 / 0.4 : ap(s2 - tcc); else v = v + Math.min(i2, 14) * (s2 < 0.4 ? s2 / 0.4 : Math.exp(-(s2 - 0.4) / 2)); }
        p2.push([t, v]); if (t <= tt) vNow = v;
      }
      /* état des canaux au point stimulé à l'instant tt */
      var st, frac;
      var last = ok && tt >= t2 ? t2 : tt >= tc1 ? tc1 : null;
      if (last === null){ st = "fermés, prêts"; frac = 1; }
      else { var s = tt - last; if (s < 0.7){ st = "ouverts : Na⁺ entre"; frac = -1; } else if (s < 2){ st = "inactivés (réfractaire absolue)"; frac = 0; } else { frac = ready(s); st = frac > 0.97 ? "fermés, prêts" : "en récupération (réfractaire relative)"; } }
      var atS2 = ready(d - tc1);
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 214;
      D.rrect(c, 6, 6, W - 12, sh, 12); ctx.fillStyle = "#f3f5fa"; ctx.fill();
      /* axone + électrodes */
      var ay = 44, ah = 26, x0 = 20, x1 = W - 20;
      D.rrect(c, x0, ay, x1 - x0, ah, 13); ctx.fillStyle = "#f6e7b4"; ctx.fill(); ctx.strokeStyle = "#b58a10"; ctx.lineWidth = 2; ctx.stroke();
      var sx = x0 + 50, rx = sx + 26;
      D.line(c, sx, 12, sx, ay + 2, pal.red, 2.5); D.text(c, "S", sx - 9, 16, {size: 11, color: pal.red, weight: 900});
      D.line(c, rx, 12, rx, ay + 2, pal.teal, 2.5); D.text(c, "R → oscilloscope", rx + 6, 16, {size: 10, color: pal.teal, weight: 800, align: "left"});
      [tc1, ok ? t2 : null].forEach(function(t0){ if (t0 === null || tt < t0) return; var xx = sx + (tt - t0) * (x1 - sx) / 12; if (xx > x1 - 10) return; D.glow(c, xx, ay + ah / 2, 26, pal.red, 0.6); D.text(c, "PA", xx, ay + ah + 12, {size: 10, color: pal.red, weight: 900}); });
      if (tt >= 0 && tt < 0.5) D.glow(c, sx, ay, 18, pal.yellow, 0.9);
      if (tt >= d && tt < d + 0.5) D.glow(c, sx, ay, 18, pal.yellow, 0.9);
      D.text(c, "axone", x1 - 26, ay + ah / 2, {size: 10, color: "#8a6508", weight: 800});
      /* zoom sur la membrane au point stimulé */
      var my = 132, mh = 22, n = 7, zx0 = 20, zx1 = W - 20;
      D.line(c, sx, ay + ah, zx0 + 30, my - 34, "#aeb8c5", 1, [3, 3]); D.line(c, sx, ay + ah, zx1 - 30, my - 34, "#aeb8c5", 1, [3, 3]);
      D.text(c, "membrane au point S (zoom)", W / 2, my - 40, {size: 10, color: pal.grey, weight: 800});
      D.text(c, "extérieur", zx0 + 2, my - 24, {size: 9.5, color: pal.grey, align: "left"}); D.text(c, "cytoplasme", zx0 + 2, my + mh + 22, {size: 9.5, color: pal.grey, align: "left"});
      for (var hx = zx0; hx <= zx1; hx += 7){ B5.circ(c, hx, my, 3, "#e9b4a6"); B5.circ(c, hx, my + mh, 3, "#e9b4a6"); D.line(c, hx, my + 3, hx, my + mh - 3, "#efd9c9", 1.2); }
      var gap = (zx1 - zx0) / (n + 1), nReady = frac < 0 ? 0 : Math.round(frac * n);
      for (i = 0; i < n; i++){
        var cx = zx0 + gap * (i + 1), open = frac < 0, rdy = i < nReady, inact = !open && !rdy;
        ctx.fillStyle = open ? "#7fc4a4" : rdy ? "#9fd0b6" : "#e7a69b"; ctx.strokeStyle = open ? "#24775a" : rdy ? "#24775a" : "#a83a2b"; ctx.lineWidth = 1.5;
        var gw = open ? 9 : 4; D.rrect(c, cx - gw - 9, my - 6, 9, mh + 12, 3); ctx.fill(); ctx.stroke(); D.rrect(c, cx + gw, my - 6, 9, mh + 12, 3); ctx.fill(); ctx.stroke();
        if (inact){ D.line(c, cx + gw + 4, my + mh + 6, cx + 2, my + mh + 14, "#a83a2b", 1.4); B5.circ(c, cx, my + mh + 4, 5, "#c0321d", "#7a1d10", 1.2); }
        if (open){ for (var q = 0; q < 2; q++){ var f = (Q[i * 2 + q].o + an * 1.6) % 1; B5.circ(c, cx, my - 12 + f * (mh + 34), 3, "#2f7fd1", "#fff", 0.8); } }
      }
      for (i = 0; i < 16; i++){ var qx = zx0 + 10 + Q[i + 16].u * (zx1 - zx0 - 20), qy = my - 18 + Math.sin(an * 2 + i) * 2; B5.circ(c, qx, qy, 2.6, "#2f7fd1"); }
      D.text(c, "Na⁺", zx1 - 4, my - 24, {size: 10, color: "#2f7fd1", weight: 900, align: "right"});
      D.label(c, "canaux Na⁺ : " + st, W / 2, my + mh + 44, {size: 10.5, color: frac < 0 ? pal.green : frac === 0 ? pal.red : frac > 0.97 ? pal.green : pal.amber});
      D.label(c, "t = " + S.fmt(Math.max(0, tt), 1) + " ms", W - 18, 24, {align: "right", size: 10, color: pal.ink});
      /* ---------- oscilloscope ---------- */
      var yO = sh + 10; geo.yO = yO;
      D.rrect(c, 6, yO, W - 12, 168, 10); ctx.fillStyle = "#0f2a24"; ctx.fill();
      var axO = {x0: -1, x1: 16, y0: -90, y1: 50}, L = 44, R = W - 20, T = yO + 22, B = yO + 140;
      axO.X = function(x){ return L + (x + 1) / 17 * (R - L); }; axO.Y = function(y){ return B - (y + 90) / 140 * (B - T); }; axO.ix = function(px){ return -1 + (px - L) / (R - L) * 17; }; geo.axO = axO;
      ctx.strokeStyle = "rgba(120,220,170,.15)"; ctx.lineWidth = 1; for (var gx = 0; gx <= 16; gx += 2){ ctx.beginPath(); ctx.moveTo(axO.X(gx), T); ctx.lineTo(axO.X(gx), B); ctx.stroke(); D.text(c, gx, axO.X(gx), B + 10, {size: 9.5, color: "#8fd9b6", weight: 600}); }
      [-70, -55, 0, 40].forEach(function(v){ ctx.beginPath(); ctx.moveTo(L, axO.Y(v)); ctx.lineTo(R, axO.Y(v)); ctx.stroke(); D.text(c, v, L - 6, axO.Y(v), {size: 9.5, color: "#8fd9b6", weight: 600, align: "right"}); });
      D.line(c, L, axO.Y(THR), R, axO.Y(THR), "rgba(255,120,100,.7)", 1.2, [5, 4]);
      D.text(c, "V (mV) · t (ms) · glisse", L + 4, yO + 11, {size: 10, color: "#8fd9b6", align: "left"});
      ctx.save(); ctx.strokeStyle = "rgba(127,255,190,.25)"; ctx.lineWidth = 2; ctx.beginPath(); p2.forEach(function(p, j){ if (j) ctx.lineTo(axO.X(p[0]), axO.Y(p[1])); else ctx.moveTo(axO.X(p[0]), axO.Y(p[1])); }); ctx.stroke();
      ctx.strokeStyle = "#7fffbe"; ctx.lineWidth = 2.4; ctx.shadowColor = "#7fffbe"; ctx.shadowBlur = 6; ctx.beginPath(); p2.filter(function(p){ return p[0] <= tt; }).forEach(function(p, j){ if (j) ctx.lineTo(axO.X(p[0]), axO.Y(p[1])); else ctx.moveTo(axO.X(p[0]), axO.Y(p[1])); }); ctx.stroke(); ctx.restore();
      [[0, "S1"], [d, "S2"]].forEach(function(q){ ctx.fillStyle = "#ffd36e"; ctx.beginPath(); ctx.moveTo(axO.X(q[0]), B + 18); ctx.lineTo(axO.X(q[0]) - 5, B + 26); ctx.lineTo(axO.X(q[0]) + 5, B + 26); ctx.fill(); D.text(c, q[1], axO.X(q[0]) + 8, B + 22, {size: 9.5, color: "#ffd36e", align: "left"}); });
      ctx.fillStyle = "rgba(255,90,70,.12)"; ctx.fillRect(axO.X(tc1), T, axO.X(2) - axO.X(tc1), B - T);
      /* ---------- seuil du 2e stimulus ---------- */
      var yT = yO + 178; geo.yT = yT; D.panel(c, 6, yT, W - 12, H - yT - 4, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 12, y0: 0, y1: 80, xl: "Δt (ms) · glisse le point", stepX: 1, stepY: 20, t: yT + 24, b: 34, l: 44, r: 16}); geo.axT = ax;
      D.text(c, "seuil du 2e stimulus (mV)", 14, yT + 12, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(192,50,29,.12)"; ctx.fillRect(ax.X(0), ax.T, ax.X(2) - ax.X(0), ax.B - ax.T);
      D.area(c, ax, function(x){ return Math.min(80, thr2(x)); }, 2, 12, pal.green, 0.08, function(){ return 80; });
      var pts = []; for (var x = 2; x <= 12; x += 0.1) pts.push([x, Math.min(80, thr2(x))]);
      B5.poly(c, ax, pts, pal.violet, 2.6);
      D.text(c, "absolue", ax.X(1), ax.T + 12, {size: 10.5, color: pal.red}); D.text(c, "relative", ax.X(4.5), ax.T + 12, {size: 10.5, color: pal.amber});
      D.text(c, "2e PA", ax.X(9), ax.Y(55), {size: 10.5, color: pal.green});
      D.dot(c, ax.X(d), ax.Y(i2), 8, ok ? pal.green : pal.red);
      ro.set(0, isFinite(th) ? S.fmt(th, 0) + " mV" : "impossible"); ro.set(1, ok ? "oui" : "non"); ro.set(2, d - tc1 < 2 ? "0 % (inactivés)" : S.fmt(100 * atS2, 0) + " %"); ro.set(3, "≈ 500 Hz");
      var best = ok && !(i2 >= thr2(d - 0.5));
      if (d < 2) nt.set("Période réfractaire absolue (Δt < 2 ms) : les canaux Na⁺ sont inactivés ; quelle que soit l'intensité, pas de second PA.", "warn");
      else if (best) nt.set("Défi réussi : avec " + i2 + " mV, Δt = " + S.fmt(d, 1) + " ms est le plus petit écart qui marche (" + S.fmt(100 * atS2, 0) + " % des canaux prêts). À " + S.fmt(d - 0.5, 1) + " ms, le seuil vaudrait " + S.fmt(thr2(d - 0.5), 0) + " mV.", "ok");
      else if (ok) nt.set("Période réfractaire relative : le seuil vaut " + S.fmt(th, 0) + " mV et ton stimulus (" + i2 + " mV) le dépasse : second PA. Défi : rapproche les stimuli autant que possible.", "ok");
      else nt.set("Seuil encore relevé à " + S.fmt(th, 0) + " mV : seuls " + S.fmt(100 * atS2, 0) + " % des canaux sont prêts, ton stimulus de " + i2 + " mV est insuffisant. Augmente l'intensité ou l'écart.", "warn");
    });
  }
});

/* ---------- anesthésique local / sclérose en plaques ---------- */
SFA.sim({
  id: "b5-c01-blocage", ch: "c01", tag: "Santé",
  titre: "Quand l'influx est bloqué : anesthésique et sclérose en plaques",
  resume: "Canaux Na⁺ bloqués ou myéline abîmée → influx affaibli, ralenti ou arrêté.",
  but: "Choisis la cause. Augmente l'atteinte et observe l'amplitude du potentiel d'action dans la zone touchée, le temps de trajet vers l'encéphale et le moment où le signal n'arrive plus (douleur supprimée ou perte de fonction).",
  aRetenir: "Un anesthésique local bloque les canaux Na⁺ : sans entrée de Na⁺, pas de dépolarisation, donc pas de PA, donc pas de message de douleur. Dans la sclérose en plaques, la myéline est détruite par plaques : l'influx ralentit puis se bloque.",
  piege: "L'anesthésique ne « supprime pas la douleur » : il empêche le message de partir. Le récepteur de douleur est stimulé, mais aucun PA n'arrive à l'encéphale. Modèle très simplifié, valeurs indicatives.",
  build: function(k, S){
    var c = k.canvas(280), pal = S.draw.palette;
    var cause = k.seg("Cause", [["an", "Anesthésique local"], ["ms", "Sclérose en plaques"]], "an");
    var a = k.slider("Atteinte (dose d'anesthésique ou fibre démyélinisée)", 0, 100, 5, 0, "%");
    var ro = k.readouts(["Atteinte", "Amplitude du PA", "Temps de trajet", "Message arrivé ?"]);
    var nt = k.note("", "");
    k.draw(function(){
      c.clear();
      var ctx = c.ctx, an = cause.value === "an", v = a.value;
      var x0 = 30, x1 = c.W - 30, W = x1 - x0;
      var b, amp, time, ok, lab;
      var vm = vMy(10), Ltot = 1;                 /* fibre de 10 µm, trajet de 1 m */
      if (an){
        var C = v / 100 * 12; b = C / (C + 1.5); amp = 110 * (1 - b); ok = amp >= 15;
        time = ok ? Ltot / vm * (1 + 0.1 * b / (1 - b + 0.05)) : Infinity; lab = S.fmt(100 * b, 0) + " % des canaux Na⁺ bloqués";
      } else {
        var x = v / 100; b = x; amp = 110; ok = x < 0.8;
        time = ok ? Ltot / vm * (1 + x * (1 / 0.35 - 1)) : Infinity; lab = S.fmt(100 * x, 0) + " % de la fibre démyélinisée";
      }
      S.draw.text(c, "Nocicepteur (peau)  →  fibre sensitive  →  moelle / encéphale", c.W / 2, 22, {size: 13});
      var y = 100;
      ctx.fillStyle = "#c9b8ea"; ctx.fillRect(x0, y - 4, W, 8);
      var n = 12;
      for (var i = 0; i < n; i++){
        var xa = x0 + W * i / n + 3, w = W / n - 8, seg = (i + 0.5) / n, hit = an ? (v > 0 && seg > 0.4 && seg < 0.6) : (seg < b);
        ctx.fillStyle = hit ? (an ? "#e8b4ac" : "#d9dde3") : "#f4c542"; ctx.fillRect(xa, y - 9, w, 18);
        ctx.strokeStyle = hit ? pal.red : "#B45309"; ctx.strokeRect(xa, y - 9, w, 18);
      }
      if (an){ if (v > 0) S.draw.text(c, "zone injectée", x0 + W * 0.5, y + 34, {size: 12, color: pal.red}); }
      else { S.draw.text(c, "manchons de myéline détruits (gris)", x0 + W * 0.3, y + 34, {size: 12, color: pal.grey}); }
      B5.circ(c, x0 - 4, y, 7, pal.red); S.draw.text(c, "stimulus", x0 + 4, y - 26, {align: "left", size: 12, color: pal.red});
      B5.circ(c, x1 + 2, y, 7, ok ? pal.green : pal.grey); S.draw.text(c, ok ? "reçu" : "rien", x1 - 2, y - 26, {align: "right", size: 12, color: ok ? pal.green : pal.grey});
      /* jauge d'amplitude */
      S.draw.text(c, "Amplitude du potentiel d'action dans la zone touchée", x0, 170, {align: "left", size: 12});
      B5.bar(c, x0, 182, W, 16, amp / 110, ok ? pal.violet : pal.red);
      var tx = x0 + W * 15 / 110; S.draw.line(c, tx, 176, tx, 204, pal.red, 1.5, [4, 3]); S.draw.text(c, "minimum pour se propager (15 mV)", tx + 4, 216, {align: "left", size: 12, color: pal.red});
      S.draw.text(c, "temps : " + (isFinite(time) ? S.fmt(time * 1000, 0) + " ms" : "∞"), x0, 250, {align: "left", size: 13, color: pal.ink});
      ro.set(0, lab); ro.set(1, S.fmt(amp, 0) + " mV"); ro.set(2, isFinite(time) ? S.fmt(time * 1000, 0) + " ms" : "pas d'arrivée"); ro.set(3, ok ? "oui" : "non");
      nt.set(ok ? (v === 0 ? "Fibre saine : 17 ms pour 1 m (fibre myélinisée de 10 µm)." : "Le signal passe encore, " + (an ? "avec une marge de sécurité réduite." : "mais il est ralenti.")) : (an ? "Trop de canaux bloqués : l'amplitude (" + S.fmt(amp, 0) + " mV) est sous le minimum, le PA ne se propage plus : pas de douleur ressentie." : "Au moins 80 % de la fibre est démyélinisée : bloc de conduction, perte de la fonction commandée par cette fibre."), ok ? "ok" : "warn");
    });
  }
});
})();
