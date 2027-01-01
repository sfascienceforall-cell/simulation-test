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
/* Chapitre 2 · Synapse, réflexe et intégration nerveuse */
(function(){
var REST = -70, THR = -55;

function somRun(nE, nI, f){
  var T = 200, J = 2 * (nE - nI), per = 1000 / f, tau = 10, V = REST, vmax = REST, nap = 0, pts = [], spikes = [], pre = [], pi = 0;
  for (var t0 = 5; t0 <= T; t0 += per) pre.push(t0);
  for (var t = 0; t <= T; t += 0.1){
    V = REST + (V - REST) * Math.exp(-0.1 / tau);
    while (pi < pre.length && pre[pi] <= t + 1e-9){ V += J; pi++; }
    if (V < REST - 15) V = REST - 15;
    if (V >= THR - 1e-9){ nap++; spikes.push(t); vmax = Math.max(vmax, THR); V = REST; pts.push([t, 40]); pts.push([t + 0.1, REST]); continue; }
    if (V > vmax) vmax = V;
    pts.push([t, V]);
  }
  return {pts: pts, spikes: spikes, pre: pre, nap: nap, vmax: vmax, J: J};
}
SFA.sim({
  id: "b5-c02-sommation", ch: "c02", tag: "Classique",
  titre: "La synapse additionne : sommation spatiale et temporelle",
  resume: "Touche les synapses pour les activer, règle la fréquence : le neurone atteint-il le seuil au cône d'émergence ?",
  but: "Un neurone reçoit des messages de 10 synapses excitatrices (vertes, +2 mV chacune) et 6 inhibitrices (rouges, −2 mV), qui déchargent ensemble à la fréquence choisie. Touche une synapse pour l'activer ou la couper, et regarde les petits potentiels voyager jusqu'au cône d'émergence. Défi : avec 4 synapses excitatrices et aucune inhibitrice, trouve la plus petite fréquence qui déclenche un potentiel d'action.",
  aRetenir: "Un seul message est presque toujours insuffisant. Le neurone additionne les potentiels postsynaptiques : sommation spatiale (plusieurs synapses en même temps) et sommation temporelle (messages rapprochés, qui s'ajoutent avant de s'éteindre). Les synapses inhibitrices éloignent du seuil. Le neurone décharge si le total atteint −55 mV au cône d'émergence.",
  piege: "Les neurones ne se touchent pas : la fente synaptique (≈ 20 nm) est franchie par un neurotransmetteur, et le message arrivant n'est pas « tout ou rien » au niveau du neurone suivant : les petits potentiels postsynaptiques s'additionnent. Modèle simplifié (constante de temps 10 ms, synapses synchrones, position des synapses non prise en compte).",
  build: function(k, S){
    var c = k.canvas(530), pal = S.draw.palette, D = S.draw;
    var aE = [], aI = [], i;
    var nE = k.slider("Synapses excitatrices actives", 0, 10, 1, 4, "", function(v){ for (i = 0; i < 10; i++) aE[i] = i < v; });
    var nI = k.slider("Synapses inhibitrices actives", 0, 6, 1, 0, "", function(v){ for (i = 0; i < 6; i++) aI[i] = i < v; });
    var f = k.slider("Fréquence des PA présynaptiques", 5, 200, 5, 50, "Hz");
    for (i = 0; i < 10; i++) aE[i] = i < 4; for (i = 0; i < 6; i++) aI[i] = false;
    var ro = k.readouts(["Effet d'une salve", "PA postsynaptiques / 200 ms", "Potentiel max. au cône", "Sommation"]);
    var nt = k.note("", "");
    var tm = 0, an = 0, play = true, geo = {}, drag = false, syn = [];
    k.button("Lecture / pause", function(){ play = !play; }, true);
    var lp = k.loop(function(dt){ an += dt; if (play){ tm += dt * 40; if (tm > 200) tm = 0; } k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down"){
        drag = false;
        if (geo.ax && p.y > geo.gy){ drag = true; }
        else syn.forEach(function(s){ if (Math.hypot(p.x - s.x, p.y - s.y) < 15){ if (s.e){ aE[s.i] = !aE[s.i]; nE.set(aE.filter(Boolean).length); } else { aI[s.i] = !aI[s.i]; nI.set(aI.filter(Boolean).length); } } });
      }
      if (drag && (t === "down" || t === "drag")){ tm = B5.cl(geo.ax.ix(p.x), 0, 200); play = false; }
      if (t === "up") drag = false;
    });
    k.draw(function(){
      var r = somRun(nE.value, nI.value, f.value), idx = Math.min(r.pts.length - 1, Math.round(tm * 10)), V = REST, j;
      for (j = 0; j < r.pts.length && r.pts[j][0] <= tm; j++) V = r.pts[j][1];
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 236;
      D.rrect(c, 6, 6, W - 12, sh, 12); ctx.fillStyle = "#f4f2fa"; ctx.fill();
      /* neurone postsynaptique */
      var sx = Math.max(150, W * 0.5), sy = 120, sr = 30;
      var dends = [[24, 30], [16, 96], [24, 170], [70, 222], [80, 18]];
      ctx.strokeStyle = "#b6a4e0"; ctx.lineCap = "round";
      dends.forEach(function(e, n){ ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo((sx + e[0]) / 2 + 10, (sy + e[1]) / 2 + (n % 2 ? 12 : -12), e[0] + 14, e[1]); ctx.stroke(); });
      var ax0 = sx + sr + 18, axy = sy;
      ctx.fillStyle = "#b6a4e0"; ctx.beginPath(); ctx.moveTo(sx + sr - 6, sy - 16); ctx.lineTo(ax0, sy - 5); ctx.lineTo(ax0, sy + 5); ctx.lineTo(sx + sr - 6, sy + 16); ctx.fill();
      ctx.strokeStyle = "#b6a4e0"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(ax0, axy); ctx.lineTo(W - 20, axy); ctx.stroke();
      for (var mx = ax0 + 18; mx < W - 40; mx += 40){ D.rrect(c, mx, axy - 7, 30, 14, 7); ctx.fillStyle = "#f6e7b4"; ctx.fill(); ctx.strokeStyle = "#c9a43a"; ctx.lineWidth = 1; ctx.stroke(); }
      var vc = B5.cl((V - REST) / (THR - REST), -1, 1.3), sc = vc >= 0 ? "rgb(" + Math.round(200 + 50 * Math.min(1, vc)) + "," + Math.round(190 - 60 * Math.min(1, vc)) + "," + Math.round(230 - 150 * Math.min(1, vc)) + ")" : "rgb(" + Math.round(200 + 60 * vc) + "," + Math.round(190 + 20 * vc) + ",235)";
      B5.circ(c, sx, sy, sr, sc, "#6236c4", 2.5); B5.circ(c, sx - 6, sy - 4, 10, "#8a62c6");
      D.text(c, "corps cellulaire", sx, sy + sr + 12, {size: 9.5, color: pal.violet, weight: 800});
      /* jauge au cône d'émergence */
      var gx = ax0 - 4, gy0 = sy - 66, gh = 44;
      D.rrect(c, gx - 5, gy0, 10, gh, 5); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; ctx.stroke();
      var lv = gy0 + gh - B5.cl((V + 85) / 35, 0, 1) * gh; ctx.fillStyle = V >= THR ? pal.red : pal.violet; ctx.fillRect(gx - 3, lv, 6, gy0 + gh - lv);
      var ty = gy0 + gh - (THR + 85) / 35 * gh; D.line(c, gx - 9, ty, gx + 9, ty, pal.red, 1.6);
      D.text(c, "seuil", gx + 12, ty, {size: 9, color: pal.red, align: "left", weight: 800});
      D.text(c, "cône d'émergence", gx, gy0 - 10, {size: 9.5, color: pal.ink, weight: 800});
      D.line(c, gx, gy0 + gh, gx, sy - 8, "#8a95a3", 1, [2, 2]);
      /* PA postsynaptiques le long de l'axone */
      r.spikes.forEach(function(t0){ var s = tm - t0; if (s < 0 || s > 6) return; var x = ax0 + s / 6 * (W - 20 - ax0); D.glow(c, x, axy, 22, pal.red, 0.8); });
      if (r.spikes.some(function(t0){ return tm - t0 >= 0 && tm - t0 < 6; })) D.label(c, "potentiel d'action !", Math.min(W - 70, ax0 + 70), axy + 26, {size: 10, color: pal.red});
      /* synapses (boutons présynaptiques) */
      syn = [];
      var lastPre = null; r.pre.forEach(function(p){ if (p <= tm) lastPre = p; });
      var since = lastPre === null ? 99 : tm - lastPre;
      for (i = 0; i < 10; i++){ var e = dends[i % 5], n5 = i % 5, fr = i < 5 ? 0.9 : 0.55, cxq = (sx + e[0]) / 2 + 10, cyq = (sy + e[1]) / 2 + (n5 % 2 ? 12 : -12), ex = e[0] + 14, u = 1 - fr;
        var bx = u * u * sx + 2 * u * fr * cxq + fr * fr * ex, by = u * u * sy + 2 * u * fr * cyq + fr * fr * e[1]; syn.push({x: bx, y: by - 11, e: true, i: i}); }
      for (i = 0; i < 6; i++){ var aa = Math.PI * (0.62 + i * 0.15), bx2 = sx + Math.cos(aa) * (sr + 13), by2 = sy - Math.sin(aa) * (sr + 13) * (i % 2 ? -1 : 1); syn.push({x: bx2, y: by2, e: false, i: i, dx: sx + Math.cos(aa) * sr, dy: sy - Math.sin(aa) * sr * (i % 2 ? -1 : 1)}); }
      syn.forEach(function(s){
        var on = s.e ? aE[s.i] : aI[s.i], col = s.e ? pal.green : pal.red;
        if (on && since < 3) D.glow(c, s.x, s.y, 18, col, 0.7 * (1 - since / 3));
        B5.circ(c, s.x, s.y, 8.5, on ? (s.e ? "#9fd6bd" : "#f2a7a0") : "#eef0f4", on ? col : "#b5bdc8", 2);
        D.text(c, s.e ? "+" : "−", s.x, s.y + 0.5, {size: 11, color: on ? col : "#9aa3b0", weight: 900});
        if (on && since < 8){ var q = since / 8, px = s.x + (sx - s.x) * q, py = s.y + (sy - s.y) * q; B5.circ(c, px, py, 4 * (1 - q) + 2, s.e ? "rgba(36,119,90,.7)" : "rgba(192,50,29,.7)"); }
      });
      D.label(c, "touche une synapse : + excitatrice, − inhibitrice", 16, sh - 10, {align: "left", size: 10, color: pal.grey});
      D.label(c, "V = " + S.fmt(V, 1) + " mV", W - 18, 20, {align: "right", size: 10.5, color: V >= THR ? pal.red : pal.violet});
      /* ---------- courbe ---------- */
      var gy = sh + 14; geo.gy = gy - 4; D.panel(c, 6, gy - 2, W - 12, H - gy - 2, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 200, y0: -90, y1: 50, xl: "t (ms) · glisse", stepX: 20, stepY: 20, t: gy + 24, b: 34, l: 44, r: 16}); geo.ax = ax;
      D.text(c, "V au cône d'émergence (mV)", 14, gy + 12, {size: 11, color: pal.grey, align: "left"});
      D.line(c, ax.L, ax.Y(THR), ax.R, ax.Y(THR), pal.red, 1.5, [6, 4]); D.text(c, "seuil −55", ax.R - 4, ax.Y(THR) + 10, {size: 10.5, color: pal.red, align: "right"});
      r.pre.forEach(function(p){ D.line(c, ax.X(p), ax.B, ax.X(p), ax.B - 10, pal.amber, 1.5); });
      D.text(c, "PA présynaptiques", ax.L + 4, ax.B - 18, {align: "left", size: 10, color: pal.amber});
      B5.poly(c, ax, r.pts, "rgba(98,54,196,.22)", 1.6);
      B5.poly(c, ax, r.pts.slice(0, idx + 1), pal.violet, 2.2);
      D.line(c, ax.X(tm), ax.T, ax.X(tm), ax.B, pal.ink, 1.2, [4, 3]);
      var J = r.J, prev = f.value > 5 ? somRun(nE.value, nI.value, f.value - 5).nap : 0;
      ro.set(0, (J >= 0 ? "+" : "−") + S.fmt(Math.abs(J), 0) + " mV"); ro.set(1, String(r.nap)); ro.set(2, S.fmt(r.vmax, 1) + " mV");
      ro.set(3, nE.value + nI.value > 1 ? "spatiale" + (f.value >= 40 ? " + temporelle" : "") : f.value >= 40 ? "temporelle" : "faible");
      if (nE.value === 0 && nI.value === 0) nt.set("Aucune synapse active : rien ne perturbe le potentiel de repos. Touche une synapse verte.", "");
      else if (r.nap && nE.value === 4 && nI.value === 0 && prev === 0) nt.set("Défi réussi : avec 4 synapses, il faut au moins " + f.value + " Hz. Les messages arrivent alors toutes les " + S.fmt(1000 / f.value, 1) + " ms, avant que la dépolarisation précédente ne s'efface : sommation temporelle.", "ok");
      else if (r.nap) nt.set("Le total atteint le seuil : " + r.nap + " potentiels d'action postsynaptiques en 200 ms." + (nE.value === 4 && nI.value === 0 ? " Défi : baisse la fréquence au minimum qui marche encore." : ""), "ok");
      else if (J <= 0) nt.set("Les inhibiteurs compensent ou dépassent les excitateurs : le neurone ne peut pas atteindre le seuil.", "warn");
      else nt.set("Pas de PA : le potentiel maximal (" + S.fmt(r.vmax, 1) + " mV) reste sous −55 mV. Active d'autres synapses (sommation spatiale) ou augmente la fréquence (sommation temporelle).", "warn");
    });
  }
});

/* ---------- arc réflexe ---------- */
var SIT = {
  rot: {nom: "Réflexe rotulien (genou)", ref: true, d1: 0.5, d2: 0.5, ns: 1, ti: 0},
  main: {nom: "Retrait de la main (brûlure)", ref: true, d1: 0.7, d2: 0.7, ns: 2, ti: 0},
  pied: {nom: "Retrait du pied (clou)", ref: true, d1: 0.9, d2: 0.9, ns: 2, ti: 0},
  vol: {nom: "Action volontaire (lever la main au signal)", ref: false, d1: 0.7, d2: 0.7, ns: 5, ti: 100}
};
function tot(s, v){                  /* ms */
  var dist = 2 * s.d1 + (s.ref ? 0 : 1.0);        /* volontaire : 2 × 0,5 m en plus entre moelle et encéphale */
  return {dist: dist, cond: dist / v * 1000, syn: s.ns, integ: s.ti, total: dist / v * 1000 + s.ns * 1 + s.ti};
}
/* <v8 b5-c02-arc> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un corps assis, le message nerveux court du muscle à la moelle épinière et revient ; la loupe montre la synapse, le chronomètre compte les millisecondes */
var ZN = {
  genou: {nom: "Genou", d: 0.5, syn: 1, sti: "un choc sous la rotule", mus: "quadriceps", act: "la jambe part", vol: "tends la jambe au signal", qui: "Ta jambe"},
  main: {nom: "Main", d: 0.7, syn: 2, sti: "la main touche une plaque brûlante", mus: "biceps", act: "la main se retire", acv: "la main se lève", vol: "lève la main au signal", qui: "Ta main"},
  pied: {nom: "Pied", d: 0.9, syn: 2, sti: "une épingle pique la plante du pied", mus: "ischio-jambiers", act: "le pied se retire", vol: "retire le pied au signal", qui: "Ton pied"}
};
/* durées en ms : conduction = distance / vitesse ; 1 ms par synapse ; 100 ms de traitement dans le cerveau, et 2 × 0,5 m de plus, pour l'acte volontaire */
function duree(z, vol, v){ var a = (z.d + (vol ? 0.5 : 0)) / v * 1000, n = vol ? 5 : z.syn, tr = vol ? 100 : 0; return {dist: 2 * z.d + (vol ? 1 : 0), a: a, syn: n, tr: tr, c: n + tr, tot: 2 * a + n + tr}; }
/* courbe lisse passant par des points */
function lisse(P, ferme){ var O = [], n = P.length, i, j, m = 9; function g(q){ return ferme ? P[(q + n) % n] : P[Math.max(0, Math.min(n - 1, q))]; }
  for (i = 0; i < (ferme ? n : n - 1); i++){ var a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); for (j = 0; j < m; j++){ var t = j / m, t2 = t * t, t3 = t2 * t; O.push([0, 1].map(function(k){ return 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3); })); } }
  if (!ferme) O.push(P[n - 1]); return O; }
/* morceau de ligne de 0 à la fraction u, et point au bout */
function bout(P, u){ var S = [0], i, L; for (i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); L = S[S.length - 1] * D.clamp(u, 0, 1); var Q = [P[0]]; for (i = 1; i < P.length; i++){ if (S[i] < L) Q.push(P[i]); else { var f = (L - S[i - 1]) / ((S[i] - S[i - 1]) || 1); Q.push([D.lerp(P[i - 1][0], P[i][0], f), D.lerp(P[i - 1][1], P[i][1], f)]); break; } } return Q; }
SFA.sim({
  id: "b5-c02-arc", ch: "c02", tag: "Animation",
  titre: "Arc réflexe : la moelle épinière répond avant le cerveau",
  resume: "Un choc sous la rotule : suis le message nerveux jusqu'à la moelle épinière et retour, puis compare avec un acte volontaire.",
  but: "Touche le genou, la main ou le pied du personnage pour déclencher un réflexe, et suis le message nerveux. Glisse le curseur du chronomètre pour l'arrêter où tu veux. Compare ensuite avec un acte volontaire, puis ralentis les nerfs.",
  aRetenir: "Arc réflexe : récepteur → neurone sensitif → centre nerveux (moelle épinière) → neurone moteur → muscle. La réponse est involontaire, rapide et stéréotypée. Le réflexe rotulien (myotatique) n'a qu'une synapse ; un réflexe de retrait en a au moins deux. Un acte volontaire passe par le cerveau : trajet plus long, plus de synapses et surtout un temps de traitement.",
  piege: "« Le réflexe passe par le cerveau » est faux : le cerveau est informé, mais la réponse ne l'attend pas. Autre erreur : croire qu'un seul neurone suffit, il faut au moins un neurone sensitif et un neurone moteur. Durées : modèle simplifié, valeurs d'exemple (1 ms par synapse, 100 ms de traitement dans le cerveau) ; le temps de contraction du muscle n'est pas compté, et les fibres de la douleur (main, pied) sont plus lentes, 10 à 30 m/s.",
  build: function(k, S){
    var H = 600, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 25.5;
    var st = {ms: 0, run: 0, p: 1, kick: 0, coup: 0, T: 0, wake: 5, drag: false, vu: false, post: 9, lig: 1, info: 0};
    var zo = k.seg("Où agit-on ?", [["genou", "Genou"], ["main", "Main"], ["pied", "Pied"]], "genou", function(){ stop(); lance(); });
    var ty = k.seg("Réponse", [["ref", "Réflexe"], ["vol", "Acte volontaire"]], "ref", function(){ stop(); lance(); });
    var v = k.slider("Vitesse du message nerveux", 20, 100, 5, 60, "m/s", function(){ stop(); if (!st.run) st.ms = dur().tot; });
    k.button("Déclencher", function(){ stop(); lance(); }, true);
    var demo = D.demo(k, function(){ zo.set("genou"); ty.set("ref"); v.set(60); st.run = 0; drive(0); });
    var ro = k.readouts(["Trajet du message", "Conduction", "Synapses + traitement", "Durée totale"]), nt = D.note(k);
    function dur(){ return duree(ZN[zo.value], ty.value === "vol", v.value); }
    function stop(){ if (!demo.on) return; demo.stop(); st.run = 0; st.ms = dur().tot; st.post = 9; st.kick = 0; st.coup = 0; }
    function lance(){ st.run = 1; st.p = -0.16; st.ms = 0; st.post = 0; st.kick = 0; }
    /* temps du message (ms) selon l'avancement p de 0 à 1 : la synapse est montrée plus au ralenti que le reste */
    function msDe(p, T, vol){ var a = vol ? 0.32 : 0.4, b = vol ? 0.72 : 0.6; return p <= 0 ? 0 : p < a ? T.a * p / a : p < b ? T.a + T.c * (p - a) / (b - a) : p < 1 ? T.a + T.c + T.a * (p - b) / (1 - b) : T.tot; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var R0 = duree(ZN.genou, false, 60), V0 = duree(ZN.genou, true, 60);
    function drive(t){ var b = t >= 12.6, T = b ? V0 : R0; if (ty.value !== (b ? "vol" : "ref")) ty.set(b ? "vol" : "ref");
      st.coup = b ? 0 : D.ease(D.u(t, 0.35, 1.15)) * (1 - D.ease(D.u(t, 1.3, 1.9))); st.sig = b ? D.u(t, 13.6, 13.8) * (1 - D.u(t, 14.6, 14.9)) : 0;
      st.ms = b ? pw(t, [[14, 0], [16.3, T.a], [19.4, T.a + T.c], [21, T.tot]]) : pw(t, [[1.2, 0], [4.7, T.a], [6.6, T.a + T.c], [9.1, T.tot]]);
      st.kick = b ? D.ease(D.u(t, 21, 21.7)) * (1 - D.ease(D.u(t, 23.6, 24.6))) : saut(t - 9.1); st.info = b ? 0 : D.u(t, 9.8, 11.4); st.lig = b ? D.u(t, 12.7, 13.3) : 0; }
    function pw(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
    function saut(s){ return s <= 0 ? 0 : s < 0.42 ? D.ease(s / 0.42) : s < 0.9 ? 1 : Math.exp(-(s - 0.9) * 1.5) * Math.cos(Math.min((s - 0.9) * 3.4, 60)) * (1 - D.u(s, 3, 3.6)); }
    function titre(t){ return D.titre(t, [[0, "Qui fait partir ta jambe ?", ["ton cerveau, ou ta moelle épinière ?"]],
      [1.6, [["Message vers la moelle", D.BLUE]], ["étiré, le muscle envoie un message nerveux à 60 m/s", "étiré, le muscle envoie un message"]],
      [4.7, [["Une seule synapse", D.VI]], ["dans la moelle, il passe au neurone moteur en ≈ 1 ms", "il passe au neurone moteur en ≈ 1 ms"]],
      [6.6, [["Le neurone moteur commande", D.RED]], ["le message repart aussitôt vers le muscle de la cuisse", "le message repart vers le muscle"]],
      [9.1, [["Ordre au muscle : 17,7 ms", D.GREEN]], ["la moelle épinière a répondu, sans attendre le cerveau", "la moelle a répondu, pas le cerveau"]],
      [12.6, "Et si c'est toi qui décides ?", ["tends la jambe dès que tu sens le doigt sur ton genou", "tends la jambe dès qu'on te touche"]],
      [14.2, [["Le message monte au cerveau", D.BLUE]], ["0,5 m de plus à l'aller, et autant au retour", "0,5 m de plus, à l'aller et au retour"]],
      [16.3, [["Le cerveau traite : ≈ 100 ms", D.VI]], ["sentir, décider, commander : l'essentiel de l'attente", "sentir, décider : l'essentiel du temps"]],
      [19.4, [["L'ordre redescend", D.RED]], ["moelle épinière, neurone moteur, muscle", "moelle, neurone moteur, muscle"]],
      [21, [["Volontaire : 138 ms", D.INK], [", 7,8 fois plus", D.VI]], ["réflexe : 17,7 ms, sans passer par le cerveau", "réflexe : 17,7 ms, sans le cerveau"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), z = null, tl = G.ax && p.y > G.ax.T - 22 && p.y < G.ax.B + 22 && p.x > G.ax.L - 16; if (type !== "move") st.wake = 6;
      if (G.cib) for (var i in G.cib) if (Math.hypot(p.x - G.cib[i][0], p.y - G.cib[i][1]) < 26) z = i;
      if (type === "move"){ c.cv.style.cursor = tl ? "ew-resize" : z ? "pointer" : "default"; return; }
      if (type === "down"){ if (tl){ stop(); st.drag = true; st.vu = true; st.run = 0; } else if (z){ stop(); zo.set(z); ty.set(ty.value); lance(); } }
      if ((type === "down" || type === "drag") && st.drag){ var T = dur(); st.ms = D.clamp(G.ax.ix(p.x), 0, T.tot); st.kick = st.ms >= T.tot - 1e-6 ? 1 : 0; st.post = 9; st.coup = 0; }
      if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    var K = 0.95, X0 = 0, Y0 = 104; function B(x, y){ return [X0 + x * K, Y0 + y * K]; }
    function C(ctx, a, b){ return D.dk(ctx) ? b : a; }
    function trace(ctx, F){ ctx.beginPath(); F.forEach(function(q){ if (q[0] === "M") ctx.moveTo(q[1], q[2]); else if (q[0] === "L") ctx.lineTo(q[1], q[2]); else ctx.bezierCurveTo(q[1], q[2], q[3], q[4], q[5], q[6]); }); ctx.closePath(); }
    function capsule(ctx, x0, y0, r0, x1, y1, r1){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), b = Math.acos(D.clamp((r0 - r1) / L, -1, 1)); ctx.beginPath(); ctx.arc(x0, y0, r0, a + b, a - b + 6.2832); ctx.arc(x1, y1, r1, a - b, a + b); ctx.closePath(); }
    var TETE = [["M", 82, 86], ["C", 80, 74, 66, 66, 65, 46], ["C", 64, 24, 80, 10, 99, 10], ["C", 117, 10, 127, 22, 127, 36], ["C", 127, 40, 126, 42, 128, 45], ["L", 133, 54], ["C", 134, 57, 132, 58, 128, 58], ["L", 128, 62], ["C", 131, 64, 130, 66, 127, 67], ["C", 129, 70, 127, 71, 126, 73], ["C", 126, 80, 122, 83, 114, 81], ["C", 109, 80, 106, 82, 106, 88], ["L", 108, 104], ["L", 78, 104]];
    var TORSE = [["M", 82, 88], ["C", 76, 98, 64, 102, 59, 118], ["C", 54, 138, 60, 160, 62, 180], ["C", 63, 200, 54, 210, 55, 228], ["C", 57, 243, 68, 245, 84, 245], ["L", 116, 245], ["C", 124, 232, 122, 210, 121, 190], ["C", 122, 168, 130, 150, 126, 128], ["C", 123, 111, 112, 104, 106, 92]];
    var JAMBE = [["M", -13.5, 0], ["C", -20, 24, -17, 46, -8, 78], ["L", -9.5, 91], ["C", -10, 98, -6, 99, 0, 99], ["L", 34, 99], ["C", 41, 99, 41, 93, 34, 90], ["C", 22, 86, 11, 83, 9, 74], ["C", 11, 50, 15, 25, 14.5, 0]];
    var PV = [[87, 84], [80, 100], [74, 122], [72, 146], [75, 170], [77, 192], [72, 212], [66, 232]], GEN = [206, 221];   /* colonne vertébrale, genou */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, zi = zo.value, z = ZN[zi], vol = ty.value === "vol", T = dur(), Tr = duree(z, false, v.value), Tv = duree(z, true, v.value), ms = st.ms, i, fini = ms >= T.tot - 1e-6, act = vol && z.acv || z.act;
      var fa = D.clamp(ms / T.a, 0, 1), fb = D.clamp((ms - T.a) / T.c, 0, 1), fc = D.clamp((ms - T.a - T.c) / T.a, 0, 1), f1 = function(q){ return D.fx(q, 1); }, dv = function(q){ return q >= 100 ? D.fx(q, 0) : f1(q); };
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else { var ph = fini && st.run ? [act] : !st.run && fini ? (vol ? [z.vol + " : " + f1(Tv.tot / Tr.tot) + " fois plus long que le réflexe", f1(Tv.tot / Tr.tot) + " fois plus long que le réflexe"] : [z.sti + " : la moelle épinière répond", "la moelle épinière répond, pas le cerveau"]) : fa < 1 ? [vol ? "le message monte jusqu'au cerveau" : "le message va vers la moelle épinière"] : fb < 1 ? [vol ? "le cerveau traite l'information" : z.syn > 1 ? "deux synapses, avec un interneurone" : "une seule synapse"] : fc < 1 ? ["le message repart vers le muscle : " + z.mus, "le message repart vers le muscle"] : [act]; D.head(ctx, W, vol ? [["Acte volontaire : ", D.INK], [dv(T.tot) + " ms", D.VI]] : [["Réflexe : ", D.INK], [dv(T.tot) + " ms", D.GREEN]], ph); }
      /* ======== scène ======== */
      var yS = 90, hS = 342, RL = mob ? 65 : Math.min(98, 65 + (W - 420) * 0.28), lx = W - 22 - RL, ly = yS + 30 + RL; D.card(ctx, 10, yS, W - 20, hS); X0 = mob ? -5 : -2 + (W - 420) * 0.1;
      var phi = zi === "genou" ? -st.kick * 0.62 : zi === "pied" ? st.kick * 0.5 : 0, bra = zi === "main" ? st.kick : 0, cg = C(ctx, "#c9d5e4", "#34496b"), ce = C(ctx, "#8fa3bd", "#7f9cc6");
      function gl(x, y){ var a = Math.cos(phi), s = Math.sin(phi); return [GEN[0] + x * a - y * s, GEN[1] + x * s + y * a]; }   /* point de la jambe, autour du genou */
      ctx.save(); D.rr(ctx, 10, yS, W - 20, hS, 12); ctx.clip();
      /* bras : appuyé derrière, ou tendu vers la plaque chaude */
      var av = zi === "main", ep = [93, 116], co = av ? [112, 184] : [50, 172], a0 = av ? -0.05 - bra * 0.95 : 1.76, ma = [co[0] + 66 * Math.cos(a0), co[1] + 66 * Math.sin(a0)], a1 = av ? a0 + 0.12 - bra * 0.1 : 3.05, lm = av ? 25 : 15, dg = [ma[0] + lm * Math.cos(a1), ma[1] + lm * Math.sin(a1)];
      function plaque(){ D.raw(ctx, function(){ ctx.save(); ctx.translate(X0, Y0); ctx.scale(K, K); D.rr(ctx, 158, 190, 74, 8, 3); ctx.fillStyle = D.lin(ctx, 0, 190, 0, 198, vol ? (dk ? [[0, "#51678c"], [1, "#3a4c6b"]] : [[0, "#c9d3e0"], [1, "#9aa9bd"]]) : dk ? [[0, "#e2705f"], [1, "#7d3a36"]] : [[0, "#f0705c"], [1, "#a83a2e"]]); ctx.fill(); ctx.strokeStyle = C(ctx, "#e9a79a", "#c78478"); ctx.lineWidth = 1.7; if (!vol) for (i = 0; i < 4; i++){ var xx = 172 + i * 16, d = 2.4 * Math.sin(st.T * 3 + i); ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.moveTo(xx, 187); ctx.bezierCurveTo(xx - 5 + d, 181, xx + 5 + d, 176, xx + d, 169); ctx.stroke(); } ctx.restore(); }); }
      function bras(){ D.raw(ctx, function(){ ctx.save(); ctx.translate(X0, Y0); ctx.scale(K, K); var FB = D.lin(ctx, co[0] - 20, 0, co[0] + 60, 0, dk ? [[0, "#30466a"], [1, "#384f74"]] : [[0, "#d3deea"], [1, "#eaf0f6"]]);
        var br = [function(){ capsule(ctx, ep[0], ep[1], 12, co[0], co[1], 8.6); }, function(){ capsule(ctx, co[0], co[1], 8.4, ma[0], ma[1], 5.6); }, function(){ capsule(ctx, ma[0], ma[1], 5.8, dg[0], dg[1], 3.6); }]; br.forEach(function(f){ f(); ctx.strokeStyle = ce; ctx.lineWidth = 3; ctx.stroke(); }); br.forEach(function(f){ f(); ctx.fillStyle = FB; ctx.fill(); });
        if (av){ var ux = co[0] - ep[0], uy = co[1] - ep[1], ul = Math.hypot(ux, uy), q0 = [ep[0] + ux * 0.2 + 3, ep[1] + uy * 0.2], an = Math.atan2(uy, ux); ctx.save(); ctx.translate(q0[0], q0[1]); ctx.rotate(an); trace(ctx, [["M", 0, 0], ["C", 12, -9 - bra * 4, 32, -9 - bra * 4, ul * 0.68, 0], ["C", 32, 4, 12, 4, 0, 0]]); ctx.fillStyle = C(ctx, "#d2685a", "#c9695e"); ctx.fill(); ctx.strokeStyle = C(ctx, "#94463b", "#8c4039"); ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); } ctx.restore(); }); }
      if (!av) bras();
      D.raw(ctx, function(){ ctx.save(); ctx.translate(X0, Y0); ctx.scale(K, K); ctx.lineJoin = "round";
        /* table d'examen */
        var tb = C(ctx, "#b8c4d4", "#3a4c6b"), tb2 = C(ctx, "#9aa9bd", "#51678c"); ctx.fillStyle = tb2; ctx.fillRect(46, 254, 7, 120); ctx.fillRect(173, 254, 7, 120); D.rr(ctx, 26, 244, 166, 11, 5); ctx.fillStyle = D.lin(ctx, 0, 244, 0, 255, [[0, D.shade(tb, 0.35)], [1, tb]]); ctx.fill();
        /* corps : contour puis remplissage, d'un seul tenant */
        var F = D.lin(ctx, 50, 0, 235, 0, dk ? [[0, "#24364f"], [0.35, "#2f4564"], [1, "#2a3e5c"]] : [[0, "#ccd8e6"], [0.3, "#e4ebf3"], [1, "#d9e2ee"]]);
        var parts = [function(){ trace(ctx, TETE); }, function(){ trace(ctx, TORSE); }, function(){ capsule(ctx, 82, 221, 23.5, GEN[0], GEN[1], 14.5); }, function(){ ctx.save(); ctx.translate(GEN[0], GEN[1]); ctx.rotate(phi); trace(ctx, JAMBE); ctx.restore(); }];
        parts.forEach(function(f){ f(); ctx.strokeStyle = ce; ctx.lineWidth = 3.4; ctx.stroke(); }); parts.forEach(function(f){ f(); ctx.fillStyle = F; ctx.fill(); });
        /* os de la jambe, rotule */
        var os = C(ctx, "#f7f3e8", "#5d6f8c"), oe = C(ctx, "#cfc6ae", "#8ea3c4"); function bone(a, b, w){ D.line(ctx, [a, b], oe, w + 1.6); D.line(ctx, [a, b], os, w); } bone([94, 226], [199, 224], 6); bone(gl(-1, 8), gl(-2, 76), 5); D.disc(ctx, GEN[0] - 1, GEN[1] + 1, 6.6, oe); D.disc(ctx, GEN[0] - 1, GEN[1] + 1, 5.6, os);
        /* colonne vertébrale */
        var CV = lisse(PV); for (i = 1; i < CV.length - 1; i += 4){ var a = Math.atan2(CV[i + 1][1] - CV[i - 1][1], CV[i + 1][0] - CV[i - 1][0]); ctx.save(); ctx.translate(CV[i][0], CV[i][1]); ctx.rotate(a - Math.PI / 2); D.rr(ctx, -2.5, -3.6, 11, 7.2, 2.4); ctx.fillStyle = os; ctx.fill(); ctx.strokeStyle = oe; ctx.lineWidth = 0.9; ctx.stroke(); ctx.restore(); }
        /* cerveau, tronc cérébral, moelle épinière */
        var MO = lisse([[92, 56], [88, 74]].concat(PV.slice(0, 6).map(function(q){ return [q[0] - 4, q[1]]; }))), jm = C(ctx, "#eec868", "#c9a23e"); D.line(ctx, MO, D.shade(jm, -0.28), 7.4); D.line(ctx, MO, jm, 5.4);
        D.disc(ctx, 80, 57, 8.4, C(ctx, "#cf9fb4", "#8a5f86")); trace(ctx, [["M", 72, 44], ["C", 68, 26, 82, 15, 99, 15], ["C", 114, 15, 122, 26, 120, 37], ["C", 119, 46, 109, 47, 103, 49], ["C", 97, 56, 87, 54, 83, 50], ["C", 78, 51, 74, 50, 72, 44]]); ctx.fillStyle = D.rad(ctx, 92, 25, 2, 34, dk ? [[0, "#c79bc4"], [1, "#8a5f92"]] : [[0, "#f9dbe5"], [1, "#d9a3b8"]]); ctx.fill(); ctx.strokeStyle = C(ctx, "#ad6f89", "#e2bfe2"); ctx.lineWidth = 1.2; ctx.stroke();
        [[[79, 40], [83, 33], [80, 26], [87, 21]], [[88, 47], [92, 39], [88, 32], [96, 26], [94, 19]], [[99, 47], [103, 40], [99, 33], [106, 28], [103, 20]], [[110, 44], [112, 37], [109, 32], [115, 27]]].forEach(function(q){ D.line(ctx, lisse(q), C(ctx, "#b97d96", "#dcb6dc"), 1.1); });
        /* muscles : quadriceps et ischio-jambiers, tendon, rotule */
        var bm = function(){ return D.clamp(st.kick, 0, 1); }, mq = zi === "genou" ? bm() : 0, mi = zi === "pied" ? bm() : 0, et = zi === "genou" ? st.coup * 2.5 : 0;
        function muscle(x0, x1, y, e0, e1, m, act){ var xm = (x0 + x1) / 2, cm = act ? C(ctx, "#d2685a", "#c9695e") : C(ctx, "#dcaea6", "#7d5866"); x0 += m * 5; trace(ctx, [["M", x0, y], ["C", D.lerp(x0, xm, 0.4), y - e0 - m * 5, D.lerp(xm, x1, 0.6), y - e0 - m * 5, x1, y], ["C", D.lerp(xm, x1, 0.6), y + e1 + m * 1.5, D.lerp(x0, xm, 0.4), y + e1 + m * 1.5, x0, y]]); ctx.fillStyle = D.lin(ctx, 0, y - e0, 0, y + e1, [[0, D.shade(cm, 0.22)], [1, D.shade(cm, -0.12)]]); ctx.fill(); ctx.strokeStyle = D.shade(cm, -0.3); ctx.lineWidth = 1; ctx.stroke();
          for (var q = -1; q <= 1; q++) D.line(ctx, lisse([[x0 + 12, y + q * 1.5 - 1], [xm, y - (e0 - e1) * 0.35 + q * (3.4 + m * 1.6)], [x1 - 12, y + q * 1.5 - 1]]), D.rgba(D.dk(ctx) ? "#ffffff" : "#7c2d22", 0.22), 0.9); }
        muscle(98, 190, 235, 3, 8, mi, zi === "pied"); var te = C(ctx, "#f3ead2", "#b9b194"); D.line(ctx, lisse([[186, 210], [204, 206], [218, 213 - 1], gl(12.5, 16 + et * 0)]), D.shade(te, -0.25), 5.4); D.line(ctx, lisse([[186, 210], [204, 206], [218, 212], gl(12.5, 16)]), te, 3.8); muscle(96, 192 + et, 211, 15, 6, mq, zi === "genou"); ctx.beginPath(); ctx.ellipse(217, 212, 4.6, 7, 0.35, 0, 6.2832); ctx.fillStyle = os; ctx.fill(); ctx.strokeStyle = oe; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.restore(); });
      if (av){ plaque(); bras(); }
      /* ---- trajets nerveux (coordonnées du corps) ---- */
      var haut = av ? [77, 112] : [71, 174], P1, P4, HB = [[97, 26], [93, 44], [88, 66], [79, 92], [70, 120], [68, 146], [71, 174]];
      if (zi === "genou"){ P1 = (vol ? [[207, 208], [196, 222], [170, 230]] : [[158 + st.coup * 2, 206], [160, 222]]).concat([ [146, 233], [108, 236], [84, 222], [73, 200], haut]); P4 = [[haut[0] + 4, haut[1] + 2], [80, 194], [92, 211], [112, 212], [130, 206]]; }
      else if (av){ var g2 = [D.lerp(co[0], ma[0], 0.5), D.lerp(co[1], ma[1], 0.5) + 2]; P1 = [dg, ma, g2, [co[0] + 3, co[1] + 1], [103, 152], [93, 122], haut]; P4 = [[haut[0] + 2, haut[1] - 4], [92, 112], [104, 128], [111, 146]]; }
      else { P1 = [gl(30, 97), gl(4, 88), gl(-3, 60), gl(-3, 24), [198, 230], [160, 236], [108, 238], [84, 224], [73, 200], haut]; P4 = [[haut[0] + 4, haut[1] + 2], [80, 194], [92, 216], [118, 226], [140, 234]]; }
      var iz = av ? 4 : 6, mont = HB.slice(0, iz).reverse(), P2 = [haut].concat(mont.map(function(q){ return [q[0] - 1.6, q[1]]; })), P3 = HB.slice(0, iz).map(function(q){ return [q[0] + 2.6, q[1]]; }).concat([P4[0]]);
      function tr(P){ return lisse(P).map(function(q){ return B(q[0], q[1]); }); }
      function nerf(P, u, col, al, w){ var Q = tr(P); D.line(ctx, Q, D.rgba(col, 0.28 * al), w || 3); if (u > 0) D.line(ctx, bout(Q, u), col, w || 3); return Q; }
      function eclat(P, u, col){ if (u <= 0 || u >= 1) return; for (var j = 3; j >= 0; j--){ var q = bout(P, u - j * 0.035 * 120 / Math.max(60, long(P))), e = q[q.length - 1]; if (j) D.raw(ctx, function(){ D.disc(ctx, e[0], e[1], 3.6 - j * 0.7, D.nt(ctx, col)); }); else D.raw(ctx, function(){ D.disc(ctx, e[0], e[1], 14, D.rad(ctx, e[0], e[1], 1, 14, [[0, D.rgba(D.nt(ctx, col), 0.75)], [1, D.rgba(D.nt(ctx, col), 0)]])); D.disc(ctx, e[0], e[1], 5.4, D.nt(ctx, col)); D.disc(ctx, e[0], e[1], 2.6, "#ffffff"); }); } }
      function long(P){ var s = 0; for (var j = 1; j < P.length; j++) s += Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]); return s; }
      var pc = vol ? z.d / (z.d + 0.5) : 1, u1 = D.clamp(fa / pc, 0, 1), u2 = vol ? D.clamp((fa - pc) / (1 - pc), 0, 1) : 0, u3 = vol ? D.clamp(fc / (1 - pc), 0, 1) : 0, u4 = vol ? D.clamp((fc - (1 - pc)) / pc, 0, 1) : fc, Q;
      if (vol){ Q = nerf(P2, u2, D.BLUE, 1); eclat(Q, u2, D.BLUE); Q = nerf(P3, u3, D.RED, 1); eclat(Q, u3, D.RED); if (fb > 0 && fb < 1) D.raw(ctx, function(){ var e = B(96, 34), r = 26 + 3 * Math.sin(st.T * 7); D.disc(ctx, e[0], e[1], r, D.rad(ctx, e[0], e[1], 2, r, [[0, D.rgba(D.nt(ctx, D.VI), 0.6)], [1, D.rgba(D.nt(ctx, D.VI), 0)]])); }); }
      else { var inf = on ? st.info : fini ? 1 : 0; if (inf > 0) D.line(ctx, bout(tr(P2), inf), D.MUT, 2.2, [4, 4]); }
      Q = nerf(P1, u1, D.BLUE, 1); eclat(Q, u1, D.BLUE); D.raw(ctx, function(){ D.disc(ctx, Q[0][0], Q[0][1], 4.6, D.nt(ctx, D.BLUE)); D.disc(ctx, Q[0][0], Q[0][1], 2, "#ffffff"); }); Q = nerf(P4, u4, D.RED, 1); eclat(Q, u4, D.RED); var fm = Q[Q.length - 1]; D.raw(ctx, function(){ D.disc(ctx, fm[0], fm[1], 4.2, D.nt(ctx, D.RED)); });
      /* ---- marteau, épingle, doigt qui donne le signal ---- */
      var cp = st.coup, ha = on ? 1 - D.u(t, 1.7, 2.3) : st.run ? 1 - D.u(st.p, 0.08, 0.2) + D.u(st.post, 3, 3.6) : st.drag || ms > 0 && !fini ? 0 : 1; if (!vol && zi === "genou" && ha > 0) D.raw(ctx, function(){ var q = B(D.lerp(266, 231, cp), D.lerp(228, 230, cp)); ctx.save(); ctx.globalAlpha = Math.min(1, ha); ctx.translate(q[0], q[1]); ctx.rotate(-0.55 + 0.2 * (1 - cp)); ctx.scale(K, K); D.line(ctx, [[4, 0], [56, 0]], C(ctx, "#6d7d93", "#9fb2cf"), 4.4); D.line(ctx, [[6, -1], [54, -1]], C(ctx, "#c3cedb", "#dbe6f6"), 1.4); trace(ctx, [["M", -7, -5], ["L", 9, -13], ["C", 13, -13, 13, 13, 9, 13], ["L", -7, 5], ["C", -9, 3, -9, -3, -7, -5]]); ctx.fillStyle = D.lin(ctx, 0, -13, 0, 13, dk ? [[0, "#8d9bb2"], [1, "#566681"]] : [[0, "#5b6a80"], [1, "#2c3a50"]]); ctx.fill(); ctx.restore(); });
      if (!vol && zi === "pied") D.raw(ctx, function(){ var a = B(238, 321), b = B(262, 333), e = (1 - D.clamp(cp, 0, 1)) * 7; D.line(ctx, [[a[0] + e, a[1] + e / 2], [b[0] + e, b[1] + e / 2]], C(ctx, "#6d7d93", "#c3cedb"), 2.4); D.disc(ctx, b[0] + e, b[1] + e / 2, 5, C(ctx, "#2f8f63", "#5fc79a")); });
      var cib = {genou: zi === "genou" ? B(219, 230) : B(212, 218), main: B(dg[0], dg[1]), pied: B.apply(null, gl(30, 97))}; G.cib = cib;
      if (vol && st.sig > 0){ var sg = cib[zi]; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = st.sig; ctx.strokeStyle = D.nt(ctx, D.ORANGE); ctx.lineWidth = 3; [9, 15].forEach(function(r){ ctx.beginPath(); ctx.arc(sg[0], sg[1], r + 3 * Math.sin(st.T * 9), 0, 6.2832); ctx.stroke(); }); ctx.restore(); }); }
      if (!on && !st.run && st.ms >= T.tot) for (i in cib) D.appel(ctx, cib[i][0], cib[i][1], 9, D.ORANGE, st.T);
      ctx.restore();
      /* ---- étiquettes de la scène ---- */
      D.T(ctx, "cerveau", 24, yS + 16, {s: 13, w: 800, a: "left", c: vol ? D.VI : D.MUT});
      legende(ctx, W, yS + hS, z);
      /* ======== loupe : coupe de la moelle épinière ======== */
      var pm = B(haut[0] + 1, haut[1]); D.raw(ctx, function(){ var cl = C(ctx, "rgba(95,107,122,.55)", "rgba(170,190,225,.5)"), a = Math.atan2(ly - pm[1], lx - pm[0]), b = 1.25; D.line(ctx, [[pm[0], pm[1]], [lx - RL * Math.cos(a - b), ly - RL * Math.sin(a - b)]], cl, 1.2, [3, 3]); D.line(ctx, [[pm[0], pm[1]], [lx - RL * Math.cos(a + b), ly - RL * Math.sin(a + b)]], cl, 1.2, [3, 3]); ctx.strokeStyle = cl; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(pm[0], pm[1], 8.5, 0, 6.2832); ctx.stroke(); });
      loupe(ctx, lx, ly, RL, z, vol, vol ? D.u(fa, pc - 0.2, pc) : D.u(fa, 0.7, 1), vol ? (fc > 1 - pc ? 1 : 0) : fb, vol ? D.u(fc, 1 - pc, 1 - pc + 0.25) : D.u(fc, 0, 0.3), dk);
      D.fit(ctx, ["moelle épinière (coupe)"], lx, yS + 16, RL * 2 + 20, {s: 13, w: 800, c: vol ? D.MUT : D.VI});
      var sy = vol ? "relais vers le cerveau" : z.syn > 1 ? z.syn + " synapses" : "1 synapse"; D.tag(ctx, sy, lx, ly + RL + 1, {s: 13, c: vol ? D.MUT : D.VI});
      /* ======== chronomètre ======== */
      var yC = 440, hC = 150, L = 24 + D.tw(ctx, "volontaire", 13.5, 800) + 10, Rx = W - 26, but = on ? (t < 12.6 ? R0.tot : D.lerp(R0.tot, V0.tot, D.ease(D.u(t, 12.7, 13.7)))) : T.tot, xm; D.card(ctx, 10, yC, W - 20, hC);
      xm = but * 1.36;
      var pas = D.nice(xm / (mob ? 5 : 8)), xt = []; for (i = 0; i <= xm * 0.95; i += pas) xt.push([i, i + pas > xm * 0.95 ? D.nz(i, 0) + " ms" : D.nz(i, 0)]); var ax = G.ax = D.plot(ctx, {L: L, R: Rx, T: yC + 49, B: yC + 122, x0: 0, x1: xm, y0: 0, y1: 1, xt: xt, yt: []});
      /* cadran et temps écoulé */
      D.raw(ctx, function(){ var x = 36, y = yC + 21, q = ms / 60 * 6.2832 - 1.5708; ctx.fillStyle = C(ctx, "#5f6b7a", "#a9b8d0"); ctx.fillRect(x - 2.4, y - 15.5, 4.8, 4); D.disc(ctx, x, y, 12.5, C(ctx, "#5f6b7a", "#a9b8d0")); D.disc(ctx, x, y, 10, C(ctx, "#ffffff", "#0f1b2e")); D.line(ctx, [[x, y], [x + 7.6 * Math.cos(q), y + 7.6 * Math.sin(q)]], C(ctx, D.RED, "#ff8f84"), 2.2); });
      D.T(ctx, dv(ms) + " ms", 56, yC + 20.5, {s: 21, w: 800, a: "left"}); var ec = fini ? (on || st.run || st.kick > 0 ? [act, D.GREEN] : ["message arrivé au muscle", D.GREEN]) : ms <= 0 ? ["prêt", D.MUT] : fa < 1 ? [vol && fa > pc ? "vers le cerveau" : "neurone sensitif", D.BLUE] : fb < 1 ? [vol ? "le cerveau traite" : z.syn > 1 ? "synapses" : "synapse", D.VI] : ["neurone moteur", D.RED]; D.fit(ctx, [ec[0], ec[0] === "message arrivé au muscle" ? "arrivé au muscle" : ec[0]], W - 24, yC + 20.5, W - 210, {s: 14, w: 800, c: ec[1], a: "right"});
      function barre(TT, y, m, plan, nom, col){ D.T(ctx, nom, 24, y, {s: 13.5, w: 800, a: "left", c: col}); var x = 0; [[TT.a, D.BLUE], [TT.c, D.VI], [TT.a, D.RED]].forEach(function(s){ var a = ax.X(x), b = ax.X(x + s[0]); if (plan){ ctx.fillStyle = D.rgba(s[1], 0.2); ctx.fillRect(a, y - 11, b - a, 22); } var e = ax.X(D.clamp(m, x, x + s[0])); if (e > a) D.raw(ctx, function(){ var q = D.nt(ctx, s[1]); ctx.fillStyle = D.lin(ctx, 0, y - 11, 0, y + 11, [[0, D.shade(q, 0.2)], [1, q]]); ctx.fillRect(a, y - 11, e - a, 22); if (e - a >= b - a - 0.01 && b - a > 34) D.T(ctx, D.nz(s[0], 1), (a + b) / 2, y + 0.5, {s: 13, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); }); x += s[0]; });
        if (m >= TT.tot - 1e-6 || plan) D.T(ctx, dv(TT.tot) + " ms", ax.X(TT.tot) + 8, y + 0.5, {s: 14, w: 800, a: "left", halo: true}); }
      var y1 = yC + 67, y2 = yC + 100; var xc = ax.X(ms); D.line(ctx, [[xc, ax.T - 6], [xc, vol || on ? ax.B : y1 + 13]], D.INK, 1.8); if (vol){ barre(Tr, y1, 1e9, 0, "réflexe", D.MUT); if (!on || st.lig > 0){ ctx.save(); ctx.globalAlpha = on ? st.lig : 1; barre(Tv, y2, ms, !on, "volontaire", D.INK); ctx.restore(); } }
      else { barre(Tr, y1, ms, !on, "réflexe", D.INK); if (!on){ D.T(ctx, "volontaire", 24, y2, {s: 13.5, w: 800, a: "left", c: D.MUT}); ctx.fillStyle = D.rgba(D.VI, 0.12); ctx.fillRect(ax.L + 1, y2 - 11, ax.R - ax.L - 1, 22); D.fit(ctx, ["même zone : " + dv(Tv.tot) + " ms, hors de l'échelle", dv(Tv.tot) + " ms, hors de l'échelle"], ax.L + 10, y2 + 0.5, ax.R - ax.L - 40, {s: 13, w: 800, a: "left", c: D.VI}); D.arrow(ctx, ax.R - 22, y2, ax.R - 3, y2, D.VI, 2.4, 9); } else { D.T(ctx, "volontaire", 24, y2, {s: 13.5, w: 800, a: "left", c: D.MUT}); D.T(ctx, "?", ax.L + 14, y2 + 0.5, {s: 16, w: 800, a: "left", c: D.MUT}); } }
      D.dot(ctx, xc, ax.T - 6, D.INK, 6); if (!on && !st.run && !st.vu) D.appel(ctx, xc, ax.T - 6, 8, D.ORANGE, st.T);
      V.end();
      /* ---- cases et note ---- */
      var su = !on || t >= 9.1 && t < 12.6 || t >= 21; ro.set(0, D.fx(T.dist, 1) + " m"); ro.set(1, on && !su && ms < T.tot ? "?" : dv(2 * T.a) + " ms"); ro.set(2, on && fb < 1 ? "?" : vol ? "5 + 100 ms" : T.syn + " ms"); ro.set(3, su ? dv(T.tot) + " ms" : "?");
      if (on) nt(t < 9.1 ? "Un petit coup de marteau étire le muscle de la cuisse. Suis le message nerveux : en bleu l'aller, en rouge le retour." : t < 12.6 ? "Trajet 1,0 m à 60 m/s : 16,7 ms, plus 1 ms pour la synapse. Le cerveau est informé (tirets), mais la réponse ne l'attend pas." : t < 21 ? "Le même geste, mais volontaire : le doigt touche ton genou, et c'est toi qui décides de tendre la jambe." : "Trajet 2,0 m : 33,3 ms ; 5 synapses : 5 ms ; traitement dans le cerveau : 100 ms. Total 138 ms. Modèle simplifié, valeurs d'exemple.");
      else nt(vol ? "Conduction : " + D.fx(T.dist, 1) + " m à " + v.value + " m/s, soit " + dv(2 * T.a) + " ms ; 5 synapses : 5 ms ; traitement dans le cerveau : 100 ms, soit " + D.fx(100 * T.tr / T.tot, 0) + " % de la durée. Modèle simplifié, valeurs d'exemple." : "Conduction : " + D.fx(T.dist, 1) + " m à " + v.value + " m/s, soit " + dv(2 * T.a) + " ms, plus " + T.syn + " ms pour " + (T.syn > 1 ? "les " + T.syn + " synapses" : "la synapse") + ". Le même geste volontaire prendrait " + dv(Tv.tot) + " ms, environ " + f1(Tv.tot / Tr.tot) + " fois plus. Modèle simplifié, valeurs d'exemple.", vol ? "" : "ok");
    }
    /* légende : à droite de la jambe, ou sous la table sur téléphone */
    function legende(ctx, W, yb, z){ var et = W < 470, x = et ? B(56, 0)[0] : W - 162, y = yb - (et ? 52 : 60); [[et ? "n. sensitif" : "neurone sensitif", D.BLUE], [et ? "n. moteur" : "neurone moteur", D.RED], [z.mus, "#b8574a"]].slice(0, et ? 2 : 3).forEach(function(q, i){ var yy = y + i * 20;
        if (i < 2) D.line(ctx, [[x, yy], [x + 18, yy]], q[1], 3.4); else D.raw(ctx, function(){ ctx.beginPath(); ctx.ellipse(x + 9, yy, 9, 4.4, 0, 0, 6.2832); ctx.fillStyle = D.nt(ctx, q[1]); ctx.fill(); }); D.T(ctx, q[0], x + 25, yy, {s: 13, w: 800, a: "left", c: q[1]}); }); }
    var CG = lisse([[-0.12, 0], [-0.25, 0.10], [-0.50, 0.24], [-0.54, 0.31], [-0.46, 0.35], [-0.2, 0.25], [0.02, 0.21], [0.13, 0.35], [0.31, 0.38], [0.41, 0.25], [0.29, 0.10], [0.14, 0], [0.29, -0.10], [0.41, -0.25], [0.31, -0.38], [0.13, -0.35], [0.02, -0.21], [-0.2, -0.25], [-0.46, -0.35], [-0.54, -0.31], [-0.50, -0.24], [-0.25, -0.10]], true);
    /* coupe de la moelle : face dorsale à gauche (le dos), face ventrale à droite */
    function loupe(ctx, x0, y0, R, z, vol, us, ur, um, dk){ var cy = -0.16; function L(p){ return [x0 + p[0] * R, y0 + p[1] * R]; } function LL(P){ return lisse(P).map(L); }
      var W1 = Math.max(3, R * 0.042), vi = D.nt(ctx, D.VI), bl = D.nt(ctx, D.BLUE), rg = D.nt(ctx, D.RED);
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; } D.disc(ctx, x0, y0, R, dk ? "#101d31" : "#f6f9fc"); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(x0, y0, R, 0, 6.2832); ctx.clip();
        /* nerf mixte et racines */
        var rc = dk ? "#4b4636" : "#efe3bd"; [[[-0.60, 0.10], [-0.64, 0.36], [-0.42, 0.64], [-0.10, 0.82], [0.12, 1.06]], [[0.50, 0.12], [0.52, 0.45], [0.36, 0.78], [0.16, 1.06]]].forEach(function(P){ D.line(ctx, LL(P), dk ? "#75694a" : "#d2be85", R * 0.17); D.line(ctx, LL(P), rc, R * 0.14); }); ctx.beginPath(); ctx.ellipse(x0 - 0.44 * R, y0 + 0.62 * R, R * 0.17, R * 0.125, 0.6, 0, 6.2832); ctx.fillStyle = rc; ctx.fill(); ctx.strokeStyle = dk ? "#75694a" : "#d2be85"; ctx.lineWidth = 1.4; ctx.stroke();
        /* substance blanche, substance grise */
        ctx.beginPath(); ctx.ellipse(x0, y0 + cy * R, R * 0.7, R * 0.58, 0, 0, 6.2832); ctx.fillStyle = D.rad(ctx, x0 - R * 0.2, y0 - R * 0.4, R * 0.1, R * 0.95, dk ? [[0, "#5a5444"], [1, "#38352c"]] : [[0, "#fffaf0"], [1, "#f0e1bf"]]); ctx.fill(); ctx.strokeStyle = dk ? "#b5a474" : "#c9b27a"; ctx.lineWidth = 1.8; ctx.stroke(); D.line(ctx, [L([0.7, cy]), L([0.24, cy])], dk ? "#b5a474" : "#c9b27a", 1.6);
        ctx.beginPath(); CG.forEach(function(p, i){ var q = L([p[0], p[1] + cy]); if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "#6f6a8a" : "#d3cfdd"; ctx.fill(); ctx.strokeStyle = dk ? "#a49fc0" : "#a9a3bb"; ctx.lineWidth = 1.2; ctx.stroke();
        /* neurones */
        var inter = !vol && z.syn > 1, Ps = [[0.10, 1.06], [-0.12, 0.82], [-0.44, 0.63], [-0.62, 0.38], [-0.58, 0.14], [-0.42, 0.08]].concat(vol ? [[-0.40, -0.02], [-0.36, -0.16]] : inter ? [[-0.30, 0.055]] : [[-0.18, 0.04], [0.04, 0.07]]), Pm = [[0.25, 0.09], [0.46, 0.16], [0.53, 0.42], [0.38, 0.76], [0.18, 1.06]];
        function fil(P, u, col){ var Q = LL(P); D.line(ctx, Q, D.rgba(col, 0.32), W1); if (u > 0) D.line(ctx, bout(Q, u), col, W1); if (u > 0 && u < 1){ var e = bout(Q, u); e = e[e.length - 1]; D.disc(ctx, e[0], e[1], W1 * 2.6, D.rgba(col, 0.3)); D.disc(ctx, e[0], e[1], W1 * 1.25, col); D.disc(ctx, e[0], e[1], W1 * 0.6, "#ffffff"); } return Q; }
        function corps(p, r, col, act){ var q = L(p), n = 7; ctx.fillStyle = act ? col : D.shade(col, dk ? -0.35 : 0.5); ctx.beginPath(); for (var i = 0; i <= n * 2; i++){ var a = i / (n * 2) * 6.2832 + 0.2, rr = r * R * (i % 2 ? 0.72 : 1.28); if (i) ctx.lineTo(q[0] + rr * Math.cos(a), q[1] + rr * Math.sin(a)); else ctx.moveTo(q[0] + rr * Math.cos(a), q[1] + rr * Math.sin(a)); } ctx.closePath(); ctx.lineJoin = "round"; ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.fill(); ctx.stroke(); D.disc(ctx, q[0], q[1], r * R * 0.36, act ? "#ffffff" : col); }
        function bouton(p, col){ var q = L(p); D.disc(ctx, q[0], q[1], W1 * 1.35, col); }
        function synapse(a, b, u){ if (u <= 0 || u >= 1) return; for (var i = 0; i < 7; i++){ var e = D.clamp(u * 1.5 - i * 0.07, 0, 1), q = L([D.lerp(a[0], b[0], e), D.lerp(a[1], b[1], e) + 0.05 * Math.sin(i * 2.1) * Math.sin(e * 3.14)]); D.disc(ctx, q[0], q[1], 2, D.nt(ctx, D.ORANGE)); } var m = L([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]); ctx.strokeStyle = D.nt(ctx, D.ORANGE); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(m[0], m[1], R * 0.17, 0, 6.2832); ctx.stroke(); }
        fil(Pm, um, rg); fil(Ps, us, bl); var gq = L([-0.44, 0.63]); D.disc(ctx, gq[0], gq[1], R * 0.075, us > 0.35 ? bl : D.shade(bl, dk ? -0.35 : 0.5)); D.disc(ctx, gq[0], gq[1], R * 0.03, "#ffffff");
        if (vol){ [[[-0.36, -0.16], us >= 1, bl], [[-0.05, 0.2], ur > 0, rg]].forEach(function(q){ var e = L(q[0]); D.disc(ctx, e[0], e[1], R * 0.07, dk ? "#101d31" : "#ffffff"); ctx.strokeStyle = q[2]; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(e[0], e[1], R * 0.07, 0, 6.2832); ctx.stroke(); if (q[1]) D.disc(ctx, e[0], e[1], R * 0.045, q[2]); }); fil([[0.02, 0.19], [0.13, 0.14]], ur, rg); }
        else if (inter){ bouton([-0.29, 0.055], bl); fil([[-0.10, 0.05], [0.07, 0.075]], D.u(ur, 0.42, 0.6), vi); corps([-0.12, 0.05], 0.07, vi, ur > 0.4); bouton([0.08, 0.075], vi); synapse([-0.27, 0.055], [-0.17, 0.05], D.u(ur, 0, 0.42)); synapse([0.1, 0.08], [0.18, 0.09], D.u(ur, 0.58, 1)); }
        else { bouton([0.05, 0.07], bl); synapse([0.08, 0.075], [0.17, 0.09], ur); }
        corps([0.25, 0.09], 0.095, rg, ur >= 1); ctx.restore(); ctx.strokeStyle = dk ? "#8b9dbd" : "#7f8fa6"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x0, y0, R, 0, 6.2832); ctx.stroke(); }); }
    drive(0); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (st.run){ var T = dur(), vol = ty.value === "vol"; st.wake = 6; st.p += dt / (vol ? 6 : 5); st.coup = vol ? 0 : D.ease(D.u(st.p, -0.15, -0.01)) * (1 - D.ease(D.u(st.p, 0.02, 0.12))); st.sig = vol ? D.u(st.p, -0.15, -0.1) * (1 - D.u(st.p, 0.04, 0.09)) : 0; st.ms = msDe(st.p, T, vol); if (st.p >= 1){ st.post += dt; st.kick = saut(st.post); if (st.post > 3.7){ st.run = 0; st.kick = 0; } } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 b5-c02-arc> */

/* ---------- drogues ---------- */
/* <v8 b5-c02-drogues> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : une synapse en coupe, en volume ; une pipette graduée dose la substance ; la courbe des récepteurs actifs se trace dessous */
var H = 620, BL = "#1f6fc4", OR = "#d9650f", VE = "#14865f", VI = "#6a55b8", RO = "#c8372d";
SFA.sim({
  id: "b5-c02-drogues", ch: "c02", tag: "Substances",
  titre: "Que font les drogues à la synapse ?",
  resume: "Cocaïne, curare, nicotine : chacune dérègle la synapse à sa façon. Règle la dose et regarde le message s'allonger ou s'éteindre.",
  but: "Regarde la synapse en coupe : le neurone libère son neurotransmetteur, qui active les récepteurs, puis est éliminé. Choisis une substance et fais descendre le niveau de la pipette pour changer la dose. Compare l'aire sous la courbe (le message reçu) à celle de la synapse normale, en pointillés. Glisse sur la courbe pour revoir un instant.",
  aRetenir: "Une substance peut agir à plusieurs niveaux : en bloquant l'élimination du neurotransmetteur (cocaïne : la dopamine reste plus longtemps), en bloquant les récepteurs (curare : le message n'est plus reçu, d'où la paralysie), ou en imitant le neurotransmetteur (nicotine : elle active les récepteurs de l'acétylcholine).",
  piege: "Toutes les substances n'augmentent pas l'activité : le curare la diminue. Et « stimulant » ne veut pas dire « sans risque ». Modèle de principe : doses et valeurs d'exemple, aucune donnée de dosage réel. La dopamine est recaptée par le neurone ; l'acétylcholine, elle, est détruite dans la fente par une enzyme.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25.8, T0 = 0, G = {}, TM = 12, NR = 8, NP = 18, ORD = [3, 5, 1, 6, 2, 4, 0, 7], prise = "";
    var dr = k.select("Substance", [["a", "Aucune (témoin)"], ["c", "Cocaïne (bloque la recapture)"], ["u", "Curare (bloque les récepteurs)"], ["n", "Nicotine (imite le neurotransmetteur)"]], "c", jeu), dose = k.slider("Dose", 0, 100, 5, 60, "%", jeu);
    var ro = k.readouts(["Demi-vie du neurotransmetteur", "Récepteurs actifs (pic)", "Message total (témoin = 100 %)"]), nt = D.note(k), z = {d: "a", p: 1, t: -1, fin: false}, joue = true, tm = -1;
    k.button("Rejouer la libération", function(){ jeu(); }, true);
    var demo = D.demo(k, function(){ dose.set(60); drive(0); });
    function jeu(){ demo.stop(); joue = true; tm = -1; }
    /* ---- modèle : N = e^(−k·t), part de récepteurs occupés = N / (N + 0,5) ; cocaïne : k baisse ; curare : récepteurs bouchés ; nicotine : récepteurs actifs en permanence ---- */
    var memo = {};
    function calc(d, q){ var key = d + q; if (memo[key]) return memo[key]; q /= 100; var kk = d === "c" ? 1 - 0.8 * q : 1, blk = d === "u" ? q : 0, ag = d === "n" ? 0.6 * q : 0, A = 0, i;
      function f(t){ var N = t < 0 ? 0 : Math.exp(-kk * t); return 1 - (1 - N / (N + 0.5) * (1 - blk)) * (1 - ag * (1 - blk)); } for (i = 0; i <= 120; i++) A += f(i * 0.1) * 0.1;
      var nag = Math.round(ag * NR), R = [], t; for (i = 0; i < NR; i++){ t = 0; while (t < 14 && Math.round(f(t) * NR) - nag > i) t += 0.05; R.push(t); }
      return (memo[key] = {f: f, A: A, kk: kk, blk: blk, ag: ag, nag: nag, nbl: Math.round(blk * NR), lib: R, pic: f(0), dv: Math.LN2 / kk}); }
    var REF = calc("a", 0);
    function rel(m){ return m.A / REF.A; } function dit(r){ return r >= 0.995 ? "× " + D.nz(r, 1) : r < 0.005 ? "nul ou presque" : "÷ " + D.nz(1 / r, 1); }
    function h1(i, s){ var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    /* ---- démonstration : témoin sous la question, puis les trois substances, puis le bilan ---- */
    var PH = [[3.6, "c"], [9.4, "u"], [15.2, "n"], [21, "c"]];
    function drive(t){ var p = null; PH.forEach(function(q){ if (t >= q[0]) p = q; }); if (!p) z = {d: "a", p: 0, t: -1 + D.clamp((t - 0.05) * 4, 0, 13), fin: false}; else z = {d: p[1], p: D.ease(D.u(t, p[0], p[0] + 1)), t: -1 + D.clamp((t - p[0] - 0.9) * 4, 0, 13), fin: t >= p[0] + 4.15, b: t >= 21}; if (z.fin) z.t2 = D.clamp(-0.6 + (t - p[0] - 4.2) * 4, -0.6, TM); if (dr.value !== (p ? p[1] : "c")) dr.set(p ? p[1] : "c"); }
    var TI = [[0, "Drogue, poison : quel effet sur un neurone ?"], [3.6, "c", ["la reprise est freinée : le neurotransmetteur reste", "le neurotransmetteur est moins repris"]], [9.4, "u", ["il bouche les récepteurs : le muscle répond moins", "il bouche les récepteurs du muscle"]], [15.2, "n", ["elle imite le neurotransmetteur, même au repos", "elle imite le neurotransmetteur"]], [21, "Bloquer, boucher, imiter", ["trois façons de dérégler le message d'un neurone", "trois façons de dérégler le message"]]];
    var NOM = {a: "sans substance", c: "cocaïne", u: "curare", n: "nicotine"};
    /* ---- gestes : niveau de la pipette, lecture de la courbe ---- */
    c.pointer(function(type, q){ var p = V.pt(q), P = G.P, A = G.A, hp = P && Math.abs(p.x - P.x) < 28 && p.y > P.y0 - 22 && p.y < P.y1 + 22, ha = A && p.y > A.T - 14 && p.y < A.B + 20 && p.x > A.L - 12 && p.x < A.R + 12;
      if (type === "down"){ prise = hp ? "p" : ha ? "a" : ""; if (prise){ demo.stop(); if (prise === "p" && dr.value === "a") dr.set("c"); if (prise === "p"){ joue = true; tm = -1; } } } if (type === "up") prise = "";
      if (prise === "p") dose.set(D.clamp(Math.round((p.y - P.y0) / (P.y1 - P.y0) * 20) * 5, 0, 100)); if (prise === "a"){ joue = false; tm = D.clamp(A.ix(p.x), -1, TM); } if (type === "move") c.cv.style.cursor = hp ? "ns-resize" : ha ? "ew-resize" : "default"; });
    /* ---- objets ---- */
    function bille(x, a, b, r, col){ D.disc(x, a, b, r, D.shade(col, -0.25)); D.disc(x, a - r * 0.06, b - r * 0.06, r * 0.9, col); D.disc(x, a - r * 0.32, b - r * 0.34, r * 0.3, "rgba(255,255,255,.75)"); }
    function hexa(x, a, b, r, rot){ var i; x.beginPath(); for (i = 0; i < 6; i++) x[i ? "lineTo" : "moveTo"](a + Math.cos(rot + i * 1.0472) * r, b + Math.sin(rot + i * 1.0472) * r); x.closePath(); x.fillStyle = D.lin(x, a - r, b - r, a + r, b + r, [[0, "#ffb26b"], [1, "#cf5a0a"]]); x.fill(); x.strokeStyle = "#8f3c04"; x.lineWidth = 1.2; x.stroke(); }
    function membrane(x, P, n, c0, c1, dk){ var i, e; D.line(x, P.map(function(q){ return [q[0], q[1] + 4.5 * n]; }), D.rgba(c0, 0.55), 9); [0, 9].forEach(function(o, j){ for (i = 0; i < P.length; i++){ e = P[i]; D.disc(x, e[0], e[1] + o * n, 2.7, j ? c1 : c0); } }); }
    function recep(x, a, b, rot, etat, glow){ var i, c0 = etat === "on" ? "#1fa574" : etat === "bl" ? "#8a8f9a" : "#7f93b2"; x.save(); x.translate(a, b); x.rotate(rot);
      if (etat === "on"){ x.fillStyle = D.rad(x, 0, 4, 2, 24, [[0, "rgba(40,200,140," + 0.55 * glow + ")"], [1, "rgba(40,200,140,0)"]]); x.beginPath(); x.arc(0, 4, 24, 0, 6.2832); x.fill(); }
      [-1, 1].forEach(function(s){ x.save(); x.scale(s, 1); x.beginPath(); x.moveTo(1.6, 22); x.lineTo(1.6, 6); x.quadraticCurveTo(2, 2.5, 4.6, 1); x.lineTo(5.6, -7); x.quadraticCurveTo(8, -10, 10.4, -7); x.lineTo(10.6, 18); x.quadraticCurveTo(10, 23, 6, 23); x.closePath(); x.fillStyle = D.lin(x, 1, 0, 11, 0, [[0, D.shade(c0, s > 0 ? 0.3 : 0.45)], [1, D.shade(c0, s > 0 ? -0.22 : 0)]]); x.fill(); x.strokeStyle = D.shade(c0, -0.42); x.lineWidth = 1; x.stroke(); x.restore(); }); x.restore(); }
    function transp(x, a, b, rot, bl){ x.save(); x.translate(a, b); x.rotate(rot); [-1, 1].forEach(function(s){ x.save(); x.scale(s, 1); x.beginPath(); x.moveTo(3, -17); x.quadraticCurveTo(7, -20, 11, -15); x.lineTo(12, 7); x.quadraticCurveTo(11, 13, 6.4, 11); x.quadraticCurveTo(2.5, 4, 3, -17); x.closePath(); x.fillStyle = D.lin(x, 2, 0, 12, 0, [[0, D.shade(VI, 0.4)], [1, D.shade(VI, s > 0 ? -0.12 : 0.12)]]); x.fill(); x.strokeStyle = D.shade(VI, -0.35); x.lineWidth = 1; x.stroke(); x.restore(); }); x.restore(); }
    function enzyme(x, a, b){ x.save(); x.translate(a, b); var cl = "#3f8fa0"; D.line(x, [[0, 8], [0, 22]], D.shade(cl, -0.2), 4); x.beginPath(); x.moveTo(2, -3); x.lineTo(9.6, -10.5); x.arc(0, 0, 14, -0.84, -2.3, false); x.lineTo(-3, -3.4); x.closePath(); x.fillStyle = D.rad(x, -4, 2, 2, 17, [[0, D.shade(cl, 0.42)], [1, D.shade(cl, -0.12)]]); x.fill(); x.strokeStyle = D.shade(cl, -0.4); x.lineWidth = 1.1; x.stroke(); x.restore(); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), d = on ? z.d : dr.value, q = on ? 60 : +dose.value, pr = on ? z.p : 1, ts = on ? (z.t2 != null ? z.t2 : z.t) : tm, tg = on ? z.t : tm, m = calc(d, d === "a" ? 0 : q), r = rel(m), res = on ? z.fin : true, ach = d === "u" || d === "n", h = D.titre(t, TI);
      /* titre */
      function nom(x, ok){ var w = x === "c" ? "Cocaïne : " : x === "u" ? "Curare : " : x === "n" ? "Nicotine : " : "Synapse normale : "; return [[w], [ok ? (x === "a" ? "message bref" : r < 0.005 ? "aucun message" : q === 0 ? "message normal" : "message " + dit(r)) : "quel message ?", ok ? (Math.abs(r - 1) < 0.005 ? VE : RO) : D.MUT]]; }
      if (on && h[0] === 0){ D.card(ctx, 10, 10, W - 20, 72); D.seg(ctx, [["Drogue, poison :"]], W / 2, 33, mob ? 22 : 24, "center", 800); D.T(ctx, "quel effet sur un neurone ?", W / 2, 61, {s: mob ? 19.5 : 21, w: 800, c: D.INK}); }
      else if (on && h[1].length > 1) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else if (on) D.head(ctx, W, nom(h[1], z.fin), h[2], null, D.u(t, h[0], h[0] + 0.3));
      else D.head(ctx, W, nom(d, true), d === "a" ? ["le neurone reprend vite son neurotransmetteur", "le neurotransmetteur est vite repris"] : q === 0 ? "dose zéro : la synapse travaille normalement" : r < 0.005 ? ["tous les récepteurs du muscle sont bouchés : il est paralysé", "tous les récepteurs sont bouchés"] : TI[d === "c" ? 1 : d === "u" ? 2 : 3][2]);
      /* géométrie : bouton convexe, cellule suivante en creux */
      var xc = (W - 62) / 2 + 6, hw = Math.min(200, (W - 88) / 2), yb = 268, gap = 62, yE = 414, i, j, KK = 17 / (hw * hw); function yB(x){ return yb - KK * (x - xc) * (x - xc); } function yP(x){ return yB(x) + gap; } function pente(x){ return Math.atan(-2 * KK * (x - xc)); }
      var corps = dk ? ["#5b5089", "#453b70"] : ["#efeafb", "#cfc4ee"], suiv = d === "u" ? (dk ? ["#7a4a4c", "#4c2c30"] : ["#f6cfc8", "#eab0a6"]) : (dk ? ["#4f5f86", "#333f61"] : ["#dde7f6", "#bccde8"]), f0 = ts < 0 ? m.f(-1) : m.f(ts), act = Math.round(f0 * NR), nNT = Math.max(0, act - m.nag), px = W - 36, p0 = 128, p1 = 236, ya1 = p0 + (p1 - p0) * (d === "a" ? 0 : q / 100) * (on && t < 21 ? pr : 1); G.P = {x: px, y0: p0, y1: p1};
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, 90, W - 20, yE - 90, 14); ctx.fillStyle = dk ? "#101d33" : D.lin(ctx, 0, 90, 0, yE, [[0, "#ffffff"], [1, "#f3f7fc"]]); ctx.fill(); ctx.strokeStyle = dk ? D.N.edge : "rgba(120,140,170,.28)"; ctx.lineWidth = 1; ctx.stroke(); ctx.clip();
        /* cellule suivante */
        ctx.beginPath(); ctx.moveTo(-10, yE + 10); ctx.lineTo(-10, yP(0) + 4); var P2 = [], x; for (x = 0; x <= W; x += 6.3) P2.push([x, x > xc + hw + 20 ? yP(xc + hw + 20) + 0 : x < xc - hw - 20 ? yP(xc - hw - 20) : yP(x)]); P2.forEach(function(p){ ctx.lineTo(p[0], p[1] + 4); }); ctx.lineTo(W + 10, yE + 10); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, yb + gap - 10, 0, yE, [[0, suiv[0]], [1, suiv[1]]]); ctx.fill();
        if (f0 > 0.02){ ctx.fillStyle = D.rad(ctx, xc, yb + gap + 12, 10, hw * 1.1, [[0, "rgba(40,190,130," + (0.42 * f0) + ")"], [1, "rgba(40,190,130,0)"]]); ctx.fillRect(10, yb + gap, W - 20, yE - yb - gap); }
        /* message : ondes qui partent des récepteurs actifs */
        for (i = 0; i < 3; i++){ var w0 = (T0 * 0.9 + i / 3) % 1; ctx.strokeStyle = "rgba(20,134,95," + (0.55 * Math.sin(Math.PI * w0) * Math.min(1, f0 * 1.6)) + ")"; ctx.lineWidth = 2.4; ctx.beginPath(); for (x = xc - hw * 0.7; x <= xc + hw * 0.7; x += 8){ var yy = yP(x) + 30 + w0 * 34; ctx[x === xc - hw * 0.7 ? "moveTo" : "lineTo"](x, yy); } ctx.stroke(); }
        membrane(ctx, P2, 1, d === "u" ? (dk ? "#b06a66" : "#cf7d72") : (dk ? "#7d93c4" : "#7f9ccb"), d === "u" ? (dk ? "#d08d86" : "#e2a097") : (dk ? "#a5b6dc" : "#a9bee0"), dk);
        /* bouton synaptique : axone puis renflement */
        var aw = 30, ya = 88, P1 = [], n; function contour(){ ctx.beginPath(); ctx.moveTo(xc - aw, ya); ctx.lineTo(xc - aw, ya + 22); ctx.bezierCurveTo(xc - aw, ya + 52, xc - hw, ya + 46, xc - hw - 2, yb - 62); ctx.bezierCurveTo(xc - hw - 2, yb - 34, xc - hw * 1.0, yb - 20, xc - hw * 0.93, yB(xc - hw * 0.93)); for (x = xc - hw * 0.93; x <= xc + hw * 0.93; x += 6) ctx.lineTo(x, yB(x)); ctx.lineTo(xc + hw * 0.93, yB(xc + hw * 0.93)); ctx.bezierCurveTo(xc + hw, yb - 20, xc + hw + 2, yb - 34, xc + hw + 2, yb - 62); ctx.bezierCurveTo(xc + hw, ya + 46, xc + aw, ya + 52, xc + aw, ya + 22); ctx.lineTo(xc + aw, ya); }
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(60,45,120,.25)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; } contour(); ctx.fillStyle = D.lin(ctx, 0, ya, 0, yb, [[0, corps[0]], [1, corps[1]]]); ctx.fill(); ctx.restore(); contour(); ctx.strokeStyle = dk ? "#9a8bd6" : "#8d7bcb"; ctx.lineWidth = 3; ctx.stroke(); ctx.save(); contour(); ctx.clip(); ctx.strokeStyle = "rgba(255,255,255," + (dk ? 0.10 : 0.65) + ")"; ctx.lineWidth = 9; ctx.stroke(); ctx.restore();
        for (x = xc - hw * 0.93; x <= xc + hw * 0.93; x += 6.3) P1.push([x, yB(x)]); membrane(ctx, P1, -1, dk ? "#8f7fd0" : "#8d7bcb", dk ? "#b3a7e4" : "#b7abe2", dk);
        /* mitochondrie */
        var mx = xc + hw * 0.58, my = yb - 78, ml = Math.min(34, hw * 0.24); ctx.save(); ctx.translate(mx, my); ctx.rotate(-0.35); D.rr(ctx, -ml, -13, 2 * ml, 26, 13); ctx.fillStyle = D.lin(ctx, 0, -13, 0, 13, [[0, dk ? "#a9788a" : "#f3c6cf"], [1, dk ? "#7c4f62" : "#d995a5"]]); ctx.fill(); ctx.strokeStyle = dk ? "#d09cb0" : "#b46a7d"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.lineWidth = 1.5; for (i = -2; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(i * ml * 0.32, i % 2 ? -11 : 11); ctx.lineTo(i * ml * 0.32, i % 2 ? 4 : -4); ctx.stroke(); } ctx.restore();
        /* vésicules : deux s'ouvrent à chaque libération */
        function ves(a, b, r0, pl){ D.disc(ctx, a + 1, b + 2, r0, "rgba(60,45,120,.18)"); ctx.fillStyle = D.rad(ctx, a - r0 * 0.35, b - r0 * 0.4, 1, r0 * 1.25, [[0, "#ffffff"], [1, dk ? "#9db5dc" : "#c3d6f1"]]); ctx.beginPath(); ctx.arc(a, b, r0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#5f86bd"; ctx.lineWidth = 1.5; ctx.stroke(); if (pl) [[-0.42, -0.1], [0.38, -0.32], [0.05, 0.44], [-0.05, -0.5], [0.48, 0.28]].forEach(function(e){ D.disc(ctx, a + e[0] * r0, b + e[1] * r0, r0 * 0.24, BL); }); }
        var rv = mob ? 12.5 : 14.5; [[-0.60, -82], [-0.34, -93], [-0.36, -54], [-0.07, -74], [0.20, -90], [0.38, -46]].forEach(function(e, n){ ves(xc + e[0] * hw + Math.sin(T0 * 0.7 + n * 2) * 1.6, yb + e[1] + Math.cos(T0 * 0.6 + n) * 1.6, rv, true); });
        [-0.13, 0.13].forEach(function(e){ var a = xc + e * hw, y0 = yB(a), o = D.u(ts, -0.15, 1.1); if (ts < -0.15) ves(a, D.lerp(y0 - 40, y0 - rv - 6, D.ease(D.u(ts, -1, -0.35))), rv, true); else if (o < 1){ var R = rv * (1 - o * 0.75), b = y0 - R * (0.55 - o * 0.5); ctx.fillStyle = dk ? "#101d33" : "#fbfdff"; ctx.beginPath(); ctx.arc(a, b, R, 0, 6.2832); ctx.fill(); ctx.fillRect(a - R * 0.8, y0 - 11, R * 1.6, 14); ctx.strokeStyle = "#5f86bd"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(a, b, R, 2.4, 0.74); ctx.stroke(); } });
        /* élimination : transporteurs (dopamine) ou enzymes (acétylcholine) */
        var nb = d === "c" ? Math.round(0.8 * q / 100 * 4) : 0, SX = ach ? [-0.94, 0.94] : [-0.80, 0.80, -0.50, 0.50], sx = SX.map(function(e){ return xc + e * hw; }); if (ach) sx.forEach(function(a){ enzyme(ctx, a, yP(a) - 14); }); else sx.forEach(function(a, n){ transp(ctx, a, yB(a) - 1, pente(a), n < nb); });
        /* récepteurs */
        var rx = []; for (i = 0; i < NR; i++) rx.push(xc + (i - 3.5) * hw * 0.215);
        var occ = {}; for (i = 0; i < m.nag; i++) occ[ORD[i]] = pr > 0.95 ? "n" : ""; for (i = 0; i < m.nbl; i++) occ[ORD[NR - 1 - i]] = pr > 0.95 ? "b" : ""; for (i = 0; i < NR - m.nag - m.nbl; i++) if (ts > 0.55 && ts < m.lib[i] && i < nNT) occ[ORD[m.nag + i]] = "t"; 
        for (i = 0; i < NR; i++) recep(ctx, rx[i], yP(rx[i]) - 3, pente(rx[i]), occ[i] === "n" || occ[i] === "t" ? "on" : occ[i] === "b" ? "bl" : "off", 0.8 + 0.2 * Math.sin(T0 * 5 + i));
        /* pipette graduée : le niveau descend quand la dose monte */
        function tube(){ ctx.beginPath(); ctx.moveTo(px - 12, 108); ctx.lineTo(px - 12, p1 + 4); ctx.quadraticCurveTo(px - 11, p1 + 20, px - 3.5, p1 + 28); ctx.lineTo(px - 3, yB(xc + hw) + 32); ctx.lineTo(px + 3, yB(xc + hw) + 32); ctx.lineTo(px + 3.5, p1 + 28); ctx.quadraticCurveTo(px + 11, p1 + 20, px + 12, p1 + 4); ctx.lineTo(px + 12, 108); ctx.closePath(); }
        tube(); ctx.fillStyle = dk ? "rgba(190,215,245,.10)" : "rgba(225,235,247,.75)"; ctx.fill(); if (d !== "a"){ ctx.save(); tube(); ctx.clip(); ctx.fillStyle = D.lin(ctx, px - 12, 0, px + 12, 0, [[0, "#e57a22"], [0.35, "#ffc38a"], [1, "#d2600f"]]); ctx.fillRect(px - 14, ya1, 28, 200); ctx.restore(); } tube(); ctx.strokeStyle = dk ? "#9fb6d6" : "#7f93ad"; ctx.lineWidth = 1.8; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(px - 8.5, 112, 3, p1 - 112); ctx.fillStyle = dk ? "#9fb6d6" : "#7f93ad"; D.rr(ctx, px - 16, 103, 32, 7, 3.5); ctx.fill();
        for (i = 0; i <= 10; i++) D.line(ctx, [[px + 12, p0 + (p1 - p0) * i / 10], [px + (i % 5 ? 7 : 3), p0 + (p1 - p0) * i / 10]], dk ? "#c9d9ee" : "#5b6b80", 1.1);
        /* molécules de la substance */
        var T1 = [], yo = yB(xc + hw) + 36; if (d === "c") for (i = 0; i < nb; i++) T1.push([sx[i], yB(sx[i]) + 11]); if (d === "u") for (i = 0; i < m.nbl; i++){ j = ORD[NR - 1 - i]; T1.push([rx[j], yP(rx[j]) - 11]); } if (d === "n") for (i = 0; i < m.nag; i++){ j = ORD[i]; T1.push([rx[j], yP(rx[j]) - 11]); }
        if (d !== "a"){ var nl = q ? 1 + Math.round(q / 100 * 4) : 0; for (i = 0; i < nl; i++) T1.push([xc + (h1(i, 3) * 1.5 - 0.75) * hw + Math.sin(T0 * 0.9 + i * 2.2) * 9, yb + 26 + h1(i, 8) * 14 - KK * Math.pow((h1(i, 3) * 1.5 - 0.75) * hw, 2) + Math.cos(T0 * 1.1 + i) * 4, 1]); T1.forEach(function(e, n){ var u = D.ease(D.clamp(pr * 1.5 - n * 0.06, 0, 1)); ctx.save(); ctx.globalAlpha *= D.clamp(pr * 6, 0, 1) * (e[2] ? 0.85 : 1); hexa(ctx, D.lerp(px, e[0], u), D.lerp(yo, e[1], u), e[2] ? 5 : 6.4, e[2] ? T0 * 0.5 + n : 0.52); ctx.restore(); }); }
        /* neurotransmetteur : il se répand, active les récepteurs, puis il est éliminé */
        if (ts > -0.15) for (i = 0; i < NP; i++){ var a0 = xc + (i % 2 ? 0.13 : -0.13) * hw, b0 = yB(a0) - 2, li = i < NR && i < Math.round(m.f(0) * NR) - m.nag, td = li ? m.lib[i] : -Math.log(1 - (i - 4) / 14.6) / m.kk, tb = ts - (i % 5) * 0.05; if (tb < 0 || ts > td + 1) continue;
          var e1 = D.ease(D.u(tb, 0, 0.75)), gx = li ? rx[ORD[m.nag + i]] : xc + (h1(i, 1) * 1.7 - 0.85) * hw, gy = li ? yP(gx) - 11 : yB(gx) + 17 + h1(i, 2) * 24, jit = li ? 0 : 1, X1 = D.lerp(a0, gx, e1) + jit * Math.sin(T0 * 2.1 + i * 1.7) * 6 * e1, Y1 = D.lerp(b0, gy, e1) + jit * Math.cos(T0 * 2.6 + i) * 4 * e1, al = 1;
          if (ts > td){ var u1 = D.u(ts, td, td + 1), best = null; sx.forEach(function(s, n){ if (!ach && n < nb) return; if (best === null || Math.abs(s - X1) < Math.abs(best - X1)) best = s; }); if (best === null) best = sx[3]; var ty = ach ? yP(best) - 20 : yB(best) + 8, u2 = D.ease(D.u(u1, 0, 0.65)), u3 = D.u(u1, 0.65, 1); X1 = D.lerp(X1, best, u2); Y1 = D.lerp(Y1, ty, u2); if (ach){ if (u3 > 0){ ctx.save(); ctx.globalAlpha = 1 - u3; [-1, 1].forEach(function(s){ ctx.fillStyle = BL; ctx.beginPath(); ctx.arc(X1 + s * (3 + 9 * u3), Y1 - 8 * u3, 4, s > 0 ? -1.57 : 1.57, s > 0 ? 1.57 : 4.71); ctx.fill(); }); ctx.restore(); continue; } } else { Y1 -= u3 * 34; al = 1 - 0.9 * D.u(u3, 0.5, 1); } }
          ctx.save(); ctx.globalAlpha *= al; bille(ctx, X1, Y1, 5, BL); ctx.restore(); }
        ctx.restore(); });
      /* poignée de la pipette et étiquettes */
      if (d !== "a"){ if (!on) D.appel(ctx, px, ya1, 11, OR, T0); D.raw(ctx, function(){ D.disc(ctx, px, ya1, 10, "#ffffff"); D.line(ctx, [[px - 4, ya1 - 1.6], [px, ya1 - 5.4], [px + 4, ya1 - 1.6]], OR, 1.8); D.line(ctx, [[px - 4, ya1 + 1.6], [px, ya1 + 5.4], [px + 4, ya1 + 1.6]], OR, 1.8); }); ctx.strokeStyle = OR; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(px, ya1, 10, 0, 6.2832); ctx.stroke(); }
      var fs = mob ? 13 : 14; if (d !== "a"){ D.T(ctx, NOM[d], W - 46 - (mob ? 8 : 12), 106, {s: fs + 1, w: 800, c: OR, a: "right", halo: true}); D.T(ctx, "dose " + q + " %", W - 46 - (mob ? 8 : 12), 124, {s: fs, w: 700, c: OR, a: "right", halo: true}); }
      D.raw(ctx, function(){ var wn = D.tw(ctx, "neurotransmetteur", fs, 800); bille(ctx, xc - wn / 2 - 4, yb - 121, 5, BL); D.T(ctx, "neurotransmetteur", xc + 7, yb - 121, {s: fs, w: 800, c: dk ? "#a9d0ff" : "#1b5fae"}); if (!ach) D.T(ctx, "reprise", xc - hw * 0.68, yb - 46, {s: fs, w: 800, c: dk ? "#d8cffa" : "#54409f"}); });
      if (ach) D.T(ctx, "enzyme", Math.max(48, xc - hw * 0.94), yP(xc - hw) + 42, {s: fs, w: 800, c: "#2f7686"}); D.T(ctx, "neurone", 22, 108, {s: fs + 1, w: 800, c: VI, a: "left"}); D.T(ctx, d === "u" ? "muscle" : "neurone suivant", 22, yE - 16, {s: fs + 1, w: 800, c: d === "u" ? "#a4473a" : "#2f5590", a: "left"}); D.T(ctx, act > 0 ? "message reçu" : "au repos", W - 24, yE - 16, {s: fs + 1, w: 800, c: act > 0 ? VE : D.MUT, a: "right"});
      /* ---- courbe ---- */
      var yc = 424; D.card(ctx, 10, yc, W - 20, H - yc - 12);
      if (on && z.b){ var L = [["cocaïne", "c"], ["curare", "u"], ["nicotine", "n"]], x0 = mob ? 92 : 112, x1 = W - 74; function bx(v){ return x0 + (x1 - x0) * v / 4.6; } D.T(ctx, "message reçu, dose 60 %", 24, yc + 20, {s: 13.5, w: 700, c: D.MUT, a: "left"}); L.forEach(function(e, n){ var v = rel(calc(e[1], 60)), y = yc + 56 + n * 38, u = D.ease(D.u(t, 21.2 + n * 0.3, 22.2 + n * 0.3)); D.T(ctx, e[0], x0 - 10, y, {s: 14.5, w: 800, c: OR, a: "right"}); D.raw(ctx, function(){ D.rr(ctx, x0, y - 10, Math.max(2, (bx(v) - x0) * u), 20, 4); ctx.fillStyle = D.nt(ctx, VE); ctx.fill(); }); if (u > 0.95) D.T(ctx, dit(v), Math.max(bx(v), bx(1)) + 10, y, {s: 16.5, w: 800, c: RO, a: "left"}); }); D.line(ctx, [[bx(1), yc + 38], [bx(1), yc + 148]], D.INK, 1.8, [5, 4]); D.T(ctx, "normal", bx(1), yc + 158, {s: 13, w: 700, c: D.INK}); }
      else { var A = G.A = D.plot(ctx, {L: 52, R: W - 28, T: yc + 34, B: H - 44, x0: -1, x1: TM, y0: 0, y1: 100, xt: [0, 3, 6, 9, 12].map(function(v){ return [v, "" + v]; }), yt: [0, 50, 100].map(function(v){ return [v, "" + v]; })});
        D.T(ctx, "récepteurs actifs (%)", 22, yc + 17, {s: 13.5, w: 800, c: VE, a: "left"}); D.T(ctx, "temps (ms)", A.R, H - 22, {s: 12.5, w: 700, c: D.MUT, a: "right"});
        function pts(mm, a, b){ var P = [], x; for (x = a; x < b; x += 0.1){ if (x >= 0 && x - 0.1 < 0) P.push([A.X(0), A.Y(100 * mm.f(-1))], [A.X(0), A.Y(100 * mm.f(0))]); P.push([A.X(x), A.Y(100 * mm.f(x))]); } P.push([A.X(b), A.Y(100 * mm.f(b))]); return P; }
        var Q1 = pts(m, -1, tg), full = on ? [] : pts(m, -1, TM); if (full.length){ D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(A.X(-1), A.B); full.forEach(function(e){ ctx.lineTo(e[0], e[1]); }); ctx.lineTo(A.X(TM), A.B); ctx.fillStyle = dk ? "rgba(63,207,154,.10)" : "rgba(20,134,95,.07)"; ctx.fill(); }); D.line(ctx, full, dk ? "#2b6b58" : "#a9d6c5", 2); }
        D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(A.X(-1), A.B); Q1.forEach(function(e){ ctx.lineTo(e[0], e[1]); }); ctx.lineTo(A.X(tg), A.B); ctx.fillStyle = dk ? "rgba(63,207,154,.28)" : "rgba(20,134,95,.20)"; ctx.fill(); }); if (d !== "a"){ D.line(ctx, pts(REF, -1, TM), D.INK, 1.8, [5, 4]); }
        D.line(ctx, Q1, VE, 3.2); D.dot(ctx, A.X(ts), A.Y(100 * (ts < 0 ? m.f(-1) : m.f(ts))), VE, 4.8);
        if (d !== "a") D.T(ctx, "- - normale", A.R, yc + 17, {s: 13, w: 800, c: D.INK, a: "right"});
        if (d !== "a" && res && (on ? true : q > 0)) D.T(ctx, r < 0.005 ? "aucun message" : "message " + dit(r), A.R - 6, A.T + (d === "n" ? 12 : 24), {s: mob ? 18 : 20, w: 800, c: RO, a: "right", halo: true}); }
      V.end();
      /* cases et note */
      var cach = on && !z.b && (!z.fin || d === "a"); if (on && d === "a"){ ro.set(0, "?"); ro.set(1, "?"); ro.set(2, "?"); } else { ro.set(0, cach ? "?" : D.fx(m.dv, 1) + " ms"); ro.set(1, cach ? "?" : D.fx(m.pic * 100, 0) + " %"); ro.set(2, cach ? "?" : D.fx(r * 100, 0) + " %"); }
      if (on && d === "a") nt("Le neurone libère son neurotransmetteur : il active les récepteurs de la cellule suivante, puis il est repris en quelques millisecondes.");
      else if (on && z.b) nt("Même neurone, trois cibles : la reprise (cocaïne), les récepteurs bouchés (curare), les récepteurs activés à la place du neurotransmetteur (nicotine). Valeurs d'exemple, à dose 60 %."); else if (d === "a") nt("Synapse normale : le neurotransmetteur est éliminé en quelques millisecondes, le message est bref. C'est la référence (100 %).", "ok");
      else if (q === 0) nt("Dose zéro : la synapse travaille comme le témoin (message à 100 %).", "");
      else if (d === "c") nt(cach ? "La cocaïne se loge dans les transporteurs qui reprennent la dopamine." : "La recapture est freinée : la dopamine reste dans la fente, les récepteurs sont stimulés plus longtemps. Le pic ne change pas, c'est la durée qui augmente (message " + dit(r) + ").", "warn");
      else if (d === "u") nt(cach ? "Le curare se fixe sur les récepteurs du muscle sans les activer : la place est prise." : "Le curare occupe " + D.fx(m.blk * 100, 0) + " % des récepteurs sans les activer : même avec autant d'acétylcholine, le message tombe à " + D.fx(r * 100, 0) + " %. Le muscle répond de moins en moins : c'est la paralysie.", "warn");
      else nt(cach ? "La nicotine se fixe sur les récepteurs de l'acétylcholine et les active, même sans message du neurone." : "La nicotine active des récepteurs même quand le neurone n'a rien libéré (" + D.fx(m.ag * 100, 0) + " % au repos) : le message ne s'arrête plus (" + dit(r) + " sur 12 ms).", "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (joue){ tm += dt * 3.2; if (tm >= TM){ tm = TM; G.fin = (G.fin || 0) + dt; if (G.fin > 1.6){ tm = -1; G.fin = 0; } } else G.fin = 0; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c02-drogues> */

/* ---------- temps de réaction ---------- */
/* <v8 b5-c02-regle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la règle tombe à côté de sa courbe ; l'axe du temps part des doigts, la distance se lit vers le bas */
var M = D.M, H = 620, g = 9.81, tr = function(d){ return Math.sqrt(2 * d / 100 / g); }, ch = function(t){ return 50 * g * t * t; }, fm = function(d){ var s = D.nz(d / 100, 3); return s.length < 4 ? D.fx(d / 100, 2) : s; };
SFA.sim({
  id: "b5-c02-regle", ch: "c02", tag: "Expérience",
  titre: "Test de la règle qui tombe : ton temps de réaction",
  resume: "La distance de chute de la règle donne le temps de réaction : œil, cerveau, nerfs, muscles de la main.",
  but: "Mode « Jouer » : touche la page pour lâcher la règle, puis retouche-la dès qu'elle tombe ; recommence plusieurs fois et regarde ta moyenne. Mode « Calculer » : glisse le point de la courbe pour choisir la distance de chute et lis le temps.",
  aRetenir: "La règle tombe d'une hauteur d = ½·g·t², donc t = √(2d/g). Le temps de réaction comprend : détection par la rétine, trajet vers le cortex visuel, décision, trajet vers les muscles de la main, contraction. C'est une action volontaire : bien plus longue qu'un réflexe (≈ 20–40 ms).",
  piege: "Plus la règle tombe bas, plus la réaction est lente, mais ce n'est pas proportionnel : d augmente comme t². Une réaction deux fois plus lente fait tomber la règle quatre fois plus loin.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.8, T0 = 0, G = {}, wake = 3, drag = false;
    var mode = k.seg("Mode", [["j", "Jouer"], ["c", "Calculer"]], "j", function(v){ demo.stop(); st = v === "c" ? "calc" : "idle"; wake = 1; });
    var dd = k.slider("Distance de chute (mode Calculer)", 1, 40, 1, 20, "cm", function(){ demo.stop(); mode.set("c"); st = "calc"; wake = 1; });
    var st = "idle", res = [], z = {d: 0, t: 0, m: 0}, t0 = 0, fin = 0;
    k.button("Lâcher la règle", lacher, true); k.button("Attraper !", attraper); k.button("Effacer les essais", function(){ res = []; demo.stop(); mode.set("j"); st = "idle"; wake = 1; });
    var demo = D.demo(k, function(){ st = "idle"; mode.set("j"); drive(0); }), ro = k.readouts(["Distance", "Temps de réaction", "Moyenne"]), nt = D.note(k);
    /* ---- jeu, en temps réel ---- */
    function now(){ return performance.now() / 1000; }
    function lacher(){ if (!demo.on && (st === "wait" || st === "fall")) return; demo.stop(); mode.set("j"); st = "wait"; t0 = now() + 1 + Math.random() * 2; }
    function attraper(){ if (demo.on) return; if (st === "wait"){ st = "early"; wake = 1; } else if (st === "fall"){ fin = now() - t0; res.push(fin); if (res.length > 8) res.shift(); st = ch(fin) > 40 ? "late" : "done"; wake = 1; } }
    function etat(){ if (st === "wait" && now() >= t0) st = "fall"; if (st === "fall" && now() - t0 > 0.9) st = "miss"; var q = {wait: [0, 0], fall: [Math.max(0, now() - t0), 0], done: [fin, 1], late: [fin, 1], miss: [0.9, 0], calc: [tr(+dd.value), 1]}[st] || [0, 0]; return {t: q[0], d: st === "calc" ? +dd.value : ch(q[0]), m: q[1]}; }
    /* ---- démo : tout l'état vient du temps ---- */
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* horloge des scènes : la chute dure un peu plus longtemps, pour laisser lire la consigne */
    function hor(t){ return t < 1.4 ? t : t < 5.4 ? 1.4 + (t - 1.4) * 0.85 : t - 0.6; }
    function drive(t){ t = hor(t); var d = t < 4.8 ? ch(tr(20) * D.u(t, 1.4, 4.8)) : va(t, [[12.2, 20], [13.2, 10], [14.4, 10], [15.9, 40], [17.6, 40], [18.6, ch(0.15)], [19.3, ch(0.15)], [20.9, ch(0.25)], [22.4, ch(0.25)], [23.4, 0]]);
      z = {d: d, t: tr(d), m: t < 4.6 ? 0 : t < 12 ? D.ease(D.u(t, 4.6, 4.8)) : t < 22.4 ? 1 : 1 - D.ease(D.u(t, 22.4, 22.9))}; dd.set(D.clamp(Math.round(d), 1, 40)); }
    var TI = [[0, "Rattrape-la dès qu'elle bouge"],
      [2.8, [["Elle tombe de "], ["*d*", "OR"], [" pendant "], ["*t*", "BL"]]],
      [4.8, [["Rattrapée à "], ["*d* = 20 cm", "OR"]], "la distance se lit au-dessus du pouce"],
      [7.8, [["Temps de réaction : "], ["0,20 s", "BL"]], "voir, décider, bouger la main"],
      [12.2, [["Temps × 2", "BL"], [" : "], ["distance × 4", "OR"]], ["0,14 s pour 10 cm, 0,29 s pour 40 cm"]],
      [17.8, [["D'habitude : "], ["0,15 à 0,25 s", "VE"]], ["la règle tombe alors de 11 à 31 cm"]],
      [22.5, "À toi de la rattraper", "touche la page pour la lâcher"]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (type === "move"){ c.cv.style.cursor = !demo.on && st === "calc" ? "ns-resize" : "pointer"; return; } if (type === "up"){ drag = false; return; }
      if (type === "down"){ if (demo.on || st !== "calc"){ if (!demo.on && st === "fall" || !demo.on && st === "wait") attraper(); else lacher(); } else drag = !!A && p.y > A.y0 - 24; }
      if (drag && A){ dd.set(D.clamp(Math.round((p.y - A.y0) / A.s), 1, 40)); wake = 1; } render(); });
    /* main en traits : membres épais en encre, puis en blanc par-dessus, pour un seul contour */
    function membres(ctx, L, e, x, y, s){ [["EN", 3.4], ["FD", 0]].forEach(function(p){ L.forEach(function(q){ D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, p[0]); ctx.lineWidth = q[0] * s + p[1]; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x + q[1] * s, y + q[2] * s); if (q.length > 5) ctx.quadraticCurveTo(x + q[3] * s, y + q[4] * s, x + q[5] * s, y + q[6] * s); else ctx.lineTo(x + q[3] * s, y + q[4] * s); ctx.stroke(); ctx.restore(); }); }); }); }
    function mainDos(ctx, x, y, s, m){ var o = 1 - m; membres(ctx, [[40, -84, 40, -190, 74], [50, -82, 32, -74, 26], [17, -62, 10, -20, 8 - 5 * o, 21 + 3 * o, 9 - 3 * o]], 0, x, y, s); M.line(ctx, [[x + 17 * s, y + 3 * s], [x + 25 * s, y + 3 * s]], "GR", 1); }
    function mainFace(ctx, x, y, s, m){ var o = 1 - m, r = -0.62 * o, f = function(a, b){ var u = a + 64, v = b - 4; return [-64 + u * Math.cos(r) - v * Math.sin(r), 4 + u * Math.sin(r) + v * Math.cos(r)]; };
      [[14, 55], [15, 41], [16, 26]].forEach(function(q, i){ membres(ctx, [[q[0], -66, q[1], -36 + i * 3, q[1] + 1]], 0, x, y, s); });
      var a = f(-64, 6), b = f(-34, -6), e = f(7, 9), n = f(4, 5), n2 = f(12, 6); membres(ctx, [[40, -84, 40, -190, 74], [50, -82, 32, -74, 26], [19, a[0], a[1], b[0], b[1], e[0], e[1]]], 0, x, y, s);
      M.line(ctx, [[x + n[0] * s, y + n[1] * s], [x + n2[0] * s, y + n2[1] * s]], "GR", 1); }
    /* ---- dessin ---- */
    function render(){ if (!demo.on) z = etat(); var ctx = c.ctx, W = V.begin(), on = demo.on, t = hor(demo.t), h = D.titre(t, TI), mob = W < 420, d = z.d, tt = z.t, hab = tt >= 0.15 && tt <= 0.25, val = on ? t >= 1.5 && t < 22.5 : d > 0;
      ctx.save(); ctx.translate(-V.ox, 0); M.page(ctx, c.W / V.sc, H + 2); ctx.restore();
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else { var ve = hab ? "dans la fourchette habituelle (0,15 à 0,25 s)" : tt < 0.15 ? "plus rapide que d'habitude (0,15 à 0,25 s)" : "plus lent que d'habitude (0,15 à 0,25 s)", vc = hab ? "fourchette habituelle" : tt < 0.15 ? "plus rapide que d'habitude" : "plus lent que d'habitude";
        var E = {idle: ["Prêt ? Touche la page", ["la règle tombera au bout de 1 à 3 secondes", "elle tombera dans 1 à 3 secondes"]], wait: ["Attention…", ["ne bouge pas avant elle"]], fall: [[["Attrape !", "RO"]], ["touche la page"]], early: [[["Trop tôt", "RO"]], ["tu as bougé avant la règle : recommence"]], miss: [[["Elle est par terre", "RO"]], ["touche la page dès qu'elle bouge : recommence", "recommence"]],
          done: [[["Attrapée en "], [D.fx(tt, 2) + " s", "BL"]], [(tt < 0.1 ? "tu l'as sans doute anticipée" : ve), tt < 0.1 ? "tu l'as sans doute anticipée" : vc]], late: [[[D.fx(tt, 2) + " s", "BL"], [" : trop tard"]], ["la règle de 40 cm est passée", "la règle est passée"]], calc: [[["*d* = " + D.nz(d, 0) + " cm", "OR"], [" : "], ["*t* ≈ " + D.fx(tt, 2) + " s", "BL"]], [ve, vc]]}[st]; M.head(ctx, W, E[0], E[1]); }
      /* géométrie : la ligne des doigts est l'origine, la distance va vers le bas */
      var rw = 34, xr = mob ? 84 : 118, rx = xr - rw / 2, s = 5.02, y0 = 362, L = xr + rw / 2 + (mob ? 56 : 72), R = W - (mob ? 30 : 44), X = function(v){ return L + v / 0.3 * (R - L); }, Y = function(v){ return y0 + v * s; }, ks = mob ? 0.80 : 0.98, yb = Y(d); G.A = {y0: y0, s: s};
      /* formules : la chute, puis le temps */
      var xe = L - (mob ? 30 : 34), me = W - xe - 14, al = function(a){ return on ? D.u(t, a, a + 0.5) : 1; }, vu = function(o, f){ if (o > 0.01){ ctx.save(); ctx.globalAlpha *= o; f(); ctx.restore(); } };
      M.eq(ctx, [["*d*", "OR"], " = ", {f: ["1", "2"]}, " *g* ", ["*t*^{2}", "BL"]], xe, 124, {s: mob ? 31 : 36, a: "left", mx: me});
      if (on) vu(D.u(t, 1.5, 1.9) * (1 - D.u(t, 5.2, 5.6)), function(){ M.eq(ctx, [[fm(Math.round(d)), "OR"], " ≈ ", {f: ["1", "2"]}, " × 9,81 × ", [D.fx(tt, 2) + "^{2}", "BL"]], xe, 200, {s: mob ? 23 : 28, a: "left", mx: me}); });
      vu(al(5.7), function(){ M.eq(ctx, [["*t*", "BL"], " = ", {q: [{f: ["2 " + "*d*", "*g*"], c: "EN"}]}], xe, 200, {s: mob ? 33 : 38, a: "left", mx: me}); });
      if (on ? t < 22.5 : d > 0 && (d <= 41 || st === "late")) vu(al(7.8), function(){ M.eq(ctx, [["*t*", "BL"], " = ", {q: [{f: [["2 × ", [fm(on ? Math.round(d) : Math.round(d * 10) / 10), "OR"]], "9,81"]}]}, " ≈ ", [D.fx(tt, 2) + " s", "BL"]], xe, 285, {s: mob ? 25 : 31, a: "left", mx: me}); });
      /* graphe : temps vers la droite, distance vers le bas */
      var gr = M.pale(ctx, "CL", 0.35), i; for (i = 10; i <= 40; i += 10) M.line(ctx, [[L, Y(i)], [R, Y(i)]], gr, 1); [0.1, 0.2, 0.3].forEach(function(v){ M.line(ctx, [[X(v), y0], [X(v), Y(40)]], gr, 1); });
      vu(on ? D.u(t, 17.8, 18.3) * (1 - D.u(t, 26.4, 27)) : 1, function(){ M.zone(ctx, function(x){ x.rect(X(0.15), y0, X(0.25) - X(0.15), 40 * s); }, "VE", 0.15); M.T(ctx, "habituel", X(0.2), Y(37), {s: mob ? 13.2 : 16, st: "i", c: "VE", a: "center"}); });
      M.fl(ctx, L, y0, R + 14, y0, "EN", 1.3, 9); M.fl(ctx, L, y0, L, Y(40) + 10, "EN", 1.3, 9); if (!(val && d <= 41 && X(tt) > R - 34)) M.T(ctx, "*t* (s)", R + 14, y0 + 19, {s: 16, a: "right"});
      var A = {X: X, Y: Y, L: L, R: R, T: y0, B: Y(40)}, tm = on ? (t < 4.8 ? tt : 0.2857) : 0.2857; M.courbe(ctx, ch, A, 0, 0.2857, M.pale(ctx, "EN", 0.72), 1.6, [3, 4]); if (on && t < 4.8 ? t > 1.4 : 1) M.courbe(ctx, ch, A, 0, on && t < 12.2 ? Math.min(tm, tr(20)) : tm, "EN", 2.8);
      [0.1, 0.2, 0.3].forEach(function(v){ M.line(ctx, [[X(v), y0 - 3.5], [X(v), y0 + 3.5]], "EN", 1.2); if (!val || d > 41 || Math.abs(X(v) - X(tt)) > 42) M.T(ctx, D.fx(v, 1), X(v), y0 - 14, {s: 14.5, c: "GR", a: "center"}); });
      [10, 20, 30, 40].forEach(function(v){ M.line(ctx, [[L - 3.5, Y(v)], [L + 3.5, Y(v)]], "EN", 1.2); if (!val || d > 41 || Math.abs(v * s - d * s / 2) > 17 && Math.abs(v - d) * s > 9) M.T(ctx, "" + v, L - 8, Y(v), {s: 14.5, c: "GR", a: "right"}); });
      /* règle : position de départ en pointillés, partie passée entre les doigts teintée */
      mainDos(ctx, xr, y0 + 14 * ks, ks, z.m);
      if (d > 0.3) M.line(ctx, [[rx, y0 + 4], [rx, y0 - 41 * s], [rx + rw, y0 - 41 * s], [rx + rw, y0 + 4]], "CL", 1.3, [4, 4]);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 84, W, Y(41) - 82); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "FD"); ctx.fillRect(rx, yb - 41 * s, rw, 41.6 * s); }); if (d > 0) M.zone(ctx, function(x){ x.rect(rx, Math.max(y0, yb - 41 * s), rw, yb - Math.max(y0, yb - 41 * s)); }, "OR", 0.24);
      for (i = 0; i <= 40; i++){ var yy = yb - i * s; if (yy > Y(41)) continue; var lg = i % 10 === 0 ? 13 : i % 5 === 0 ? 9.5 : 5.5; M.line(ctx, [[rx + rw, yy], [rx + rw - lg, yy]], "EN", i % 10 === 0 ? 1.5 : 0.9); if (i % 10 === 0 && i > 0 && i < 40 && !(yy > y0 - 40 * (1 - z.m) + 3 && yy < y0 + 44 * ks)) M.T(ctx, "" + i, rx + 10.5, yy, {s: 13.5, a: "center"}); }
      M.line(ctx, [[rx, yb - 41 * s], [rx + rw, yb - 41 * s], [rx + rw, yb + 0.6 * s], [rx, yb + 0.6 * s], [rx, yb - 41 * s]], "EN", 1.9); ctx.restore();
      mainFace(ctx, xr, y0 + 14 * ks, ks, z.m);
      /* ligne des doigts et report sur la courbe */
      M.line(ctx, [[rx + rw + 3, y0], [L, y0]], "GR", 1.1, [4, 4]);
      if (val && d > 0.4 && d <= 40.5){ M.line(ctx, [[rx + rw + 3, yb], [X(tt), yb]], "OR", 1.5, [5, 4]); M.line(ctx, [[X(tt), yb], [X(tt), y0]], "BL", 1.5, [5, 4]);
        M.line(ctx, [[L, y0], [X(tt), y0]], "BL", 4); M.fl(ctx, L, y0, L, yb, "OR", 3, Math.min(11, d * s)); if (d > 3) M.T(ctx, D.nz(d, 0) + " cm", L - 7, Y(d / 2), {s: mob ? 15 : 18, c: "OR", a: "right"}); if (X(tt) - L > 20) M.T(ctx, D.fx(tt, 2) + " s", X(tt), y0 - (d < 2.5 ? 20 : 14), {s: mob ? 16 : 18, c: "BL", a: "center"});
        if (on || st !== "calc") M.pt(ctx, X(tt), yb, "EN", 6.5); else M.poi(ctx, X(tt), yb, "EN", 8, T0); }
      /* temps × 2, distance × 4 */
      if (on) vu(D.u(t, 15.9, 16.3) * (1 - D.u(t, 17.4, 17.8)), function(){ var a = tr(10), b = tr(40); M.line(ctx, [[L, Y(10)], [X(a), Y(10)], [X(a), y0]], "GR", 1.2, [4, 4]); M.pt(ctx, X(a), Y(10), "GR", 5.5); M.fl(ctx, X(a), y0 + 15, X(b), y0 + 15, "BL", 2, 9); M.T(ctx, "× 2", (X(a) + X(b)) / 2, y0 + 33, {s: 21, c: "BL", a: "center"}); M.fl(ctx, L + 16, Y(10), L + 16, Y(40), "OR", 2, 9); M.T(ctx, "× 4", L + 24, Y(26), {s: 21, c: "OR"}); });
      /* essais de l'élève */
      if (!on) res.forEach(function(v){ if (ch(v) <= 40) M.cercle(ctx, X(v), Y(ch(v)), 4.5, "BL", 1.6); });
      M.leg(ctx, W, H - 24, [["*d* : distance de chute", "OR"], ["*t* : temps de réaction", "BL"]], mob ? 14.5 : 16); V.end();
      var cache = on ? t < 1.5 || t >= 22.5 : !(d > 0); ro.set(0, cache ? "?" : st === "miss" && !on ? "plus de 40 cm" : D.nz(d, on || st === "calc" ? 0 : 1) + " cm"); ro.set(1, cache ? "?" : st === "miss" && !on ? "plus de 900 ms" : D.fx(tt * 1000, 0) + " ms");
      var mo = res.length ? res.reduce(function(a, b){ return a + b; }, 0) / res.length : 0; ro.set(2, res.length ? D.fx(mo * 1000, 0) + " ms (" + res.length + (res.length > 1 ? " essais)" : " essai)") : "—");
      if (on) nt("Démonstration au ralenti (une vraie chute de 20 cm dure 0,2 s). La règle est lâchée sans vitesse, g = 9,81 m/s².");
      else if (st === "calc") nt("t = √(2 × " + fm(d) + " / 9,81) ≈ " + D.fx(tt, 3) + " s, soit " + D.fx(tt * 1000, 0) + " ms. Un réflexe (20 à 40 ms) arrêterait la règle en moins de 1 cm.", hab ? "ok" : "");
      else if (st === "done") nt("Attrapée à " + D.nz(d, 1) + " cm : " + D.fx(tt * 1000, 0) + " ms. " + (tt < 0.1 ? "Aussi vite, tu l'as sans doute anticipée : recommence." : hab ? "C'est dans la fourchette habituelle." : tt < 0.15 ? "Très rapide." : "Un écran et une souris ajoutent souvent quelques centièmes de seconde : recommence plusieurs fois."), tt < 0.1 ? "warn" : "ok");
      else if (st === "late") nt("En " + D.fx(tt * 1000, 0) + " ms, une règle tombe de " + D.nz(d, 0) + " cm : celle-ci, longue de 40 cm, est déjà passée. Recommence.", "warn");
      else if (st === "early" || st === "miss") nt(st === "early" ? "Trop tôt : tu as touché la page avant la chute. Attends que la règle bouge." : "La règle est tombée sans être attrapée.", "warn"); else nt(st === "idle" ? "Touche la page (ou « Lâcher la règle »), puis retouche-la dès que la règle tombe. Fais plusieurs essais : la moyenne compte plus qu'un seul." : "La règle tombe sans prévenir, en temps réel."); }
    k.draw(function(){ wake = 1; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag || st === "wait" || st === "fall" || st === "calc") render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c02-regle> */
})();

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

/*B3D-ADD:b5-3d-synapse*/
/* <v8 b5-3d-synapse> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un bouton synaptique et la dendrite d'en face, coupés en deux dans la longueur ; le message y passe étape par étape, le potentiel se trace dessous */
var Q = D.Q, H = 620, DL = 0.21, UA = Math.cos(DL - Math.PI / 4), UB = Math.sin(DL - Math.PI / 4), VI = "#7a5cc8", VT = "#5f43ae", RZ = "#d8607a", RT = "#b03455", OR = "#f08a1c", OT = "#b85a00", CA = "#25a06a", CT = "#0f7a4c", NA = "#1f78d1", RO = "#e0382f";
SFA.sim({
  id:"b5-3d-synapse", ch:"c02", tag:"3D · synapse chimique",
  titre:"La synapse en 3D : du potentiel d'action au potentiel postsynaptique",
  resume:"Un potentiel d'action arrive : calcium, vésicules, neurotransmetteur, récepteurs, ions Na⁺. Teste le curare, la toxine botulique et la cocaïne.",
  but:"Suis le message dans le bouton coupé en deux, puis dans le neurone d'en face, et lis son potentiel sur la courbe. Glisse la maquette pour la tourner, glisse le point de la courbe pour revenir sur une étape. Change le nombre de vésicules ou choisis une substance : quelle étape se bloque ?",
  aRetenir:"À la synapse chimique, le potentiel d'action ouvre des canaux Ca²⁺ ; le calcium fait fusionner les vésicules avec la membrane présynaptique (exocytose) ; le neurotransmetteur diffuse dans la fente et se fixe sur des récepteurs de la membrane postsynaptique ; les canaux s'ouvrent (entrée de Na⁺) et un potentiel postsynaptique naît. Le neurotransmetteur est ensuite détruit ou recapté. La transmission est unidirectionnelle : seule la membrane présynaptique libère le neurotransmetteur.",
  piege:"Le potentiel d'action ne « traverse » pas la fente : il est converti en signal chimique, puis reconverti en signal électrique. Un seul potentiel postsynaptique ne suffit pas toujours à atteindre le seuil (−55 mV) : les effets s'additionnent (sommation). Un neurotransmetteur n'est pas bon ou mauvais en soi : l'effet dépend du récepteur. Modèle simplifié, valeurs d'exemple ; la fente (20 nm) est très agrandie.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, m1 = {}, drag = false, orb = Q.orbite(c), s = 0, ph = 0, jeu = true, Y0 = 450;
    var drug = k.select("Substance", [["none", "Aucune (synapse normale)"], ["coc", "Cocaïne : bloque la recapture"], ["cur", "Curare : bloque les récepteurs"], ["bot", "Toxine botulique : bloque l'exocytose"]], "none", stop), nv = k.slider("Vésicules vidées par le message", 1, 4, 1, 4, "", stop), spd = k.slider("Vitesse du film", 0.2, 1, 0.1, 0.5, "×");
    k.button("Envoyer un potentiel d'action", stop, true); var demo = D.demo(k, function(){ drug.set("none"); nv.set(4); orb.remet(); drive(0); }), ro = k.readouts(["Vésicules vidées", "Récepteurs ouverts", "Potentiel atteint (neurone 2)", "Le message repart ?"]), nt = D.note(k);
    var sm = 0; function stop(){ demo.stop(); ph = 0; jeu = true; sm = 0; s = 0; }
    /* ---- modèle d'exemple : chaque vésicule ouvre 2 récepteurs sur 8 et ajoute 5 mV ; seuil à +15 mV ; sans recapture, l'effet est multiplié par 1,5 ---- */
    function PA(t){ return t < 0.7 ? -55 + 95 * Math.sin(Math.PI / 2 * t / 0.7) : t < 2 ? 40 - 60 * (1 - Math.cos(Math.PI * (t - 0.7) / 1.3)) : -70 - 10 * Math.exp(-(t - 2)); }
    function mod(d, n){ var g = d === "cur" || d === "bot" ? 0 : d === "coc" ? 1.5 : 1, P = 5 * n * g, ok = P >= 15, tp = ok ? 1.1 + 1.4 * 2 / Math.PI * Math.asin(15 / P) : 2.5, fin = d === "coc" ? 5.5 : 2.9; return {P:P, ok:ok, tp:tp, n2:P >= 25 ? 2 : ok ? 1 : 0, fin:fin, tau:d === "coc" ? 1.8 : 1.2, K:[0, 0.5, 0.8, 1.0, 1.1, tp, ok ? tp + 2.3 : 3.6, 8]}; }
    function pot(t, m){ if (m.ok && t >= m.tp){ if (m.n2 > 1 && t >= m.tp + 3) return PA(t - m.tp - 3); if (m.n2 > 1 && t > m.tp + 2.1) return D.lerp(PA(2.1), -55, D.ease((t - m.tp - 2.1) / 0.9)); return PA(t - m.tp); } if (t < 1.1 || !m.P) return -70; return -70 + m.P * (t < m.fin ? Math.sin(Math.PI / 2 * Math.min(1, (t - 1.1) / 1.4)) : Math.exp(-(t - m.fin) / m.tau)); }
    function aMs(q, m){ var i = Math.min(6, Math.floor(q)); return D.lerp(m.K[i], m.K[i + 1], q - i); } function dMs(t, m){ var i = 0; while (i < 6 && t > m.K[i + 1]) i++; return i + D.u(t, m.K[i], m.K[i + 1]); }
    /* étapes : 0-1 le message descend, 1-2 calcium, 2-3 vésicules, 3-4 diffusion, 4-5 récepteurs, 5-6 le message repart, 6-7 recapture */
    var TS = [[1, 0], [3.1, 1], [3.4, 1], [5.7, 2], [6.1, 2], [8.6, 3], [9.1, 3], [11.8, 4], [12.3, 4], [15.2, 5], [15.5, 5], [17.9, 6], [18.7, 6], [20.3, 7]];
    function drive(t){ var i, r = 0; if (t >= 20.5) r = 7 * D.u(t, 20.7, 25.7); else for (i = 1; i < TS.length; i++) if (t > TS[i - 1][0]) r = D.lerp(TS[i - 1][1], TS[i][1], D.u(t, TS[i - 1][0], TS[i][0])); s = r; }
    var TI = [[0, null], [3.2, [["Du calcium ", CT], ["entre", 0]], ["le message ouvre des canaux dans la membrane", "le message ouvre des canaux"]], [5.9, [["Les vésicules ", OT], ["s'ouvrent", 0]], ["elles libèrent le neurotransmetteur"]], [8.9, [["Il traverse ", OT], ["le vide", 0]], ["le neurotransmetteur diffuse jusqu'en face"]], [12.1, [["Il ouvre ", OT], ["des récepteurs", 0]], ["des ions Na⁺ entrent : le potentiel monte"]], [15.5, [["Le message ", 0], ["repart", RO]], ["le seuil est atteint dans le neurone 2"]],
      [18.6, [["Il passe ", 0], ["sous forme chimique", OT]], ["électrique, puis chimique, puis de nouveau électrique", "électrique, chimique, électrique"]]];
    function titre2(ctx, W, M, al){ var n = D.dk(ctx), z = W < 420 ? 24 : 29; while (M.some(function(q){ ctx.font = "900 " + z + "px Mulish, system-ui, sans-serif"; return ctx.measureText(q).width > W - 30; })) z -= 0.5; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = n ? "#ffffff" : "#10305c"; ctx.font = "900 " + z + "px Mulish, system-ui, sans-serif"; M.forEach(function(q, i){ ctx.fillText(q, W / 2, 29 + i * 33); }); ctx.restore(); }); }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.y > Y0 && p.x > A.L - 16 && p.x < A.R + 16; if (type === "down") G.d = {x:p.x, y:p.y}; if (type === "up" && G.d && G.b && p.y < Y0 && Math.hypot(p.x - G.d.x, p.y - G.d.y) < 5 && Math.hypot(p.x - G.b[0], p.y - G.b[1]) < G.b[2]) stop();
      if (orb.geste(type, p, p.y > Y0)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < Y0 ? "grab" : "default"; return; } if (type === "down" && h) drag = true; if (drag && (type === "down" || type === "drag")){ demo.stop(); jeu = false; s = dMs(D.clamp(A.ix(p.x), 0, 8), mod(drug.value, +nv.value)); } if (type === "up") drag = false; });
    /* ---- géométrie : u le long de la coupe, w vers l'élève, z vers le haut ; la coupe est le plan w = 0 ---- */
    function ab(u, w){ return [u * UA - w * UB, u * UB + w * UA]; } function P3(Y, u, w, z){ return Y.I(u * UA - w * UB, u * UB + w * UA, z); } function pl(x, Y, L, col, al){ Y.poly(x, L.map(function(p){ var q = ab(p[0], p[1]); return [q[0], q[1], p[2]]; }), col, al); }
    function bi(x, Y, u, w, z, r, col){ var q = ab(u, w); Y.bille(x, q[0], q[1], z, r, col); } function face(x, Y, fn){ Y.plan(x, [0, 0, 0], [UA, UB, 0], [0, 0, 1], fn); }
    function vue(){ var al = Math.PI / 4 + orb.a, ep = 0.6154797 + orb.e; return [(Math.sin(al) * UA + Math.cos(al) * UB) * Math.cos(ep), (-Math.sin(al) * UB + Math.cos(al) * UA) * Math.cos(ep), Math.sin(ep)]; }
    var ZD = 0.34, RD = 0.29, UM = 1.26, ZS = ZD + RD, ZB = 0.89, BO = [[0.80, ZB], [0.91, ZB + 0.025], [0.99, ZB + 0.11], [1.02, ZB + 0.24], [1.00, ZB + 0.38], [0.90, ZB + 0.53], [0.72, ZB + 0.66], [0.50, ZB + 0.76], [0.31, ZB + 0.86], [0.21, ZB + 0.97], [0.185, ZB + 1.08], [0.18, ZB + 1.34]];
    function lum(n){ return D.clamp((-0.42 * n[0] + 0.56 * n[1] + 0.71 * n[2]), -1, 1); }
    /* surface de révolution derrière la coupe ; seules les facettes tournées vers l'élève sont dessinées */
    function arriere(x, Y, P, col){ var v = vue(), i, j, N = 18, L = []; for (i = 0; i < P.length - 1; i++){ var dr = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1], l = Math.hypot(dr, dz); for (j = 0; j < N; j++){ var f0 = Math.PI * j / N, f1 = Math.PI * (j + 1) / N, fm = (f0 + f1) / 2, n = [Math.cos(fm) * dz / l, -Math.sin(fm) * dz / l, -dr / l]; if (n[0] * v[0] + n[1] * v[1] + n[2] * v[2] <= 0) continue; var rm = (P[i][0] + P[i + 1][0]) / 2; L.push([-rm * Math.sin(fm) + P[i][1] * 0.3, [[P[i][0] * Math.cos(f0), -P[i][0] * Math.sin(f0), P[i][1]], [P[i][0] * Math.cos(f1), -P[i][0] * Math.sin(f1), P[i][1]], [P[i + 1][0] * Math.cos(f1), -P[i + 1][0] * Math.sin(f1), P[i + 1][1]], [P[i + 1][0] * Math.cos(f0), -P[i + 1][0] * Math.sin(f0), P[i + 1][1]]], lum(n)]); } }
      L.sort(function(a, b){ return a[0] - b[0]; }).forEach(function(q){ pl(x, Y, q[1], D.shade(col, q[2] * 0.42 - 0.06)); }); }
    function contour(x){ var i; x.beginPath(); BO.forEach(function(p, j){ x[j ? "lineTo" : "moveTo"](p[0], p[1]); }); for (i = BO.length - 1; i >= 0; i--) x.lineTo(-BO[i][0], BO[i][1]); x.closePath(); }
    function flanc(x, sg){ x.beginPath(); BO.forEach(function(p, j){ x[j ? "lineTo" : "moveTo"](sg * p[0], p[1]); }); }
    var rnd = B5.rng(4), RN = [], z; for (z = 0; z < 160; z++) RN.push([rnd(), rnd(), rnd() * 6.28]);
    var VE0 = [-0.66, -0.22, 0.22, 0.66], ORD = [1, 2, 0, 3], RE = [-0.77, -0.55, -0.33, -0.11, 0.11, 0.33, 0.55, 0.77], CC = [-0.44, 0.00, 0.44], TR = [-0.87, 0.87], RES = [[-0.74, 1.16], [-0.46, 1.27], [0.42, 1.26], [0.72, 1.15], [0.16, 1.36], [-0.14, 1.29], [0.66, 1.38]];
    function decor(x, Y, n){ var i, j, N = 12, v = vue();
      /* socle bleu et son ombre */
      x.save(); x.filter = "blur(" + Math.max(4, Y.S * 0.12).toFixed(1) + "px)"; pl(x, Y, [[-1.25, -0.5, -0.36], [1.5, -0.5, -0.36], [1.5, 0.5, -0.36], [-1.25, 0.5, -0.36]], n ? "#000814" : "#1c426e", n ? 0.6 : 0.36); x.restore(); var C = n ? ["#4d6a93", "#264a78", "#1b3558"] : ["#f4f8fc", "#3f79b8", "#2c5d96"], U = 1.33, A = -0.56, B = 0.24, sd = v[0] > 0 ? 1 : -1; pl(x, Y, [[sd * U, A, -0.15], [sd * U, B, -0.15], [sd * U, B, 0], [sd * U, A, 0]], C[2]); pl(x, Y, [[-U, B, -0.15], [U, B, -0.15], [U, B, 0], [-U, B, 0]], C[1]); pl(x, Y, [[-U, A, 0], [U, A, 0], [U, B, 0], [-U, B, 0]], C[0]); pl(x, Y, [[-U + 0.05, A + 0.05, 0.001], [U - 0.05, A + 0.05, 0.001], [U - 0.05, B - 0.05, 0.001], [-U + 0.05, B - 0.05, 0.001]], n ? "#33445f" : "#e7edf5"); x.save(); x.filter = "blur(3px)"; pl(x, Y, [[-UM, -0.34, 0.002], [UM, -0.34, 0.002], [UM, 0.10, 0.002], [-UM, 0.10, 0.002]], "#3a1c30", 0.26); x.restore();
      /* dendrite du neurone 2 : demi-tube couché, sa tranche au premier plan */
      for (j = N - 1; j >= 0; j--){ var f0 = Math.PI * j / N, f1 = Math.PI * (j + 1) / N, fm = (f0 + f1) / 2, nn = [0, -Math.sin(fm), Math.cos(fm)]; if (nn[1] * v[1] + nn[2] * v[2] > 0) pl(x, Y, [[-UM, -RD * Math.sin(f0), ZD + RD * Math.cos(f0)], [UM, -RD * Math.sin(f0), ZD + RD * Math.cos(f0)], [UM, -RD * Math.sin(f1), ZD + RD * Math.cos(f1)], [-UM, -RD * Math.sin(f1), ZD + RD * Math.cos(f1)]], D.shade(n ? "#a8435c" : RZ, lum(nn) * 0.42 - 0.02)); }
      var bo = []; for (j = 0; j <= 16; j++) bo.push([sd * UM, -RD * Math.sin(Math.PI * j / 16), ZD + RD * Math.cos(Math.PI * j / 16)]); pl(x, Y, bo, n ? "#8a3a50" : "#f0b4c0"); D.line(x, bo.map(function(p){ return P3(Y, p[0], p[1], p[2]); }), n ? "#c45f78" : RT, 2);
      face(x, Y, function(w){ w.fillStyle = D.lin(w, 0, ZD - RD, 0, ZS, n ? [[0, "#4a2636"], [1, "#6d3a4c"]] : [[0, "#fbdde2"], [1, "#fff1f3"]]); w.fillRect(-UM, ZD - RD, 2 * UM, 2 * RD); w.lineWidth = 0.035; w.strokeStyle = n ? "#d0738a" : RZ; w.beginPath(); w.moveTo(-UM, ZS); w.lineTo(UM, ZS); w.moveTo(-UM, ZD - RD); w.lineTo(UM, ZD - RD); w.stroke(); w.lineWidth = 0.008; w.strokeStyle = n ? "rgba(255,255,255,.25)" : "rgba(176,52,85,.25)"; [0.16, 0.24, 0.32].forEach(function(h){ w.beginPath(); w.moveTo(-UM, h); w.lineTo(UM, h); w.stroke(); }); });
      /* bouton du neurone 1 : dos arrondi, puis tranche avec son cytoplasme et une mitochondrie */
      arriere(x, Y, BO, n ? "#6f56b8" : "#9378d8"); var top = []; for (j = 0; j <= 16; j++) top.push([0.18 * Math.cos(Math.PI * j / 16), -0.18 * Math.sin(Math.PI * j / 16), ZB + 1.34]); pl(x, Y, top, n ? "#54419a" : "#d9cef6");
      face(x, Y, function(w){ contour(w); w.fillStyle = D.rad(w, -0.2, ZB + 0.55, 0.1, 1.25, n ? [[0, "#4b3f7c"], [1, "#332a5c"]] : [[0, "#ffffff"], [0.5, "#f3eefd"], [1, "#dccff6"]]); w.fill(); w.lineWidth = 0.04; w.lineJoin = "round"; w.strokeStyle = n ? "#a48fe6" : VI; [-1, 1].forEach(function(g){ flanc(w, g); w.stroke(); });
        w.save(); w.translate(0.02, ZB + 0.66); w.rotate(-0.12); w.beginPath(); w.ellipse(0, 0, 0.27, 0.105, 0, 0, 6.2832); w.fillStyle = D.lin(w, 0, 0.1, 0, -0.1, n ? [[0, "#b9714a"], [1, "#7a4426"]] : [[0, "#f6c79b"], [1, "#d98b4f"]]); w.fill(); w.lineWidth = 0.014; w.strokeStyle = n ? "#e2a67c" : "#a85d28"; w.stroke(); w.lineWidth = 0.016; w.lineCap = "round"; for (i = -3; i <= 3; i++){ var h = 0.075 * Math.sqrt(1 - Math.pow(i / 3.7, 2)); w.beginPath(); w.moveTo(i * 0.066, (i % 2 ? 1 : -1) * h); w.lineTo(i * 0.066, (i % 2 ? -1 : 1) * h * 0.35); w.stroke(); } w.restore(); }); }
    function eclat(x, p, r, al){ if (al > 0.01) D.disc(x, p[0], p[1], r, D.rad(x, p[0], p[1], 1, r, [[0, "rgba(255,60,40," + 0.85 * al + ")"], [0.45, "rgba(255,75,50," + 0.36 * al + ")"], [1, "rgba(255,80,50,0)"]])); }
    function porte(w, u, zb, h0, h1, o, col, n){ var g = 0.006 + 0.019 * o; [-1, 1].forEach(function(e){ w.fillStyle = D.lin(w, u + e * g, 0, u + e * (g + 0.045), 0, [[0, D.shade(col, 0.45)], [1, D.shade(col, -0.18)]]); D.rr(w, e > 0 ? u + g : u - g - 0.045, zb + h0, 0.045, h1 - h0, 0.018); w.fill(); }); }
    function scene(ctx, Y, n, d, nb, m){ var i, j, e, x = ctx, E = function(a, b){ return D.ease(D.u(s, a, b)); }, bot = d === "bot", cur = d === "cur", coc = d === "coc", sort = coc ? 0 : E(6.05, 6.9), fer = coc ? E(6.5, 6.95) : E(6.05, 6.5), fin = s > 6.9 ? 1 - D.u(s, 6.9, 7) : 1;
      /* le message électrique descend dans l'axone et gagne le bouton */
      if (s > 0 && s < 2.2){ var zz = D.lerp(ZB + 1.3, ZB + 0.45, E(0, 0.95)); x.save(); x.beginPath(); BO.forEach(function(p, q){ var t = P3(Y, p[0], 0, p[1]); x[q ? "lineTo" : "moveTo"](t[0], t[1]); }); for (i = BO.length - 1; i >= 0; i--){ var t = P3(Y, -BO[i][0], 0, BO[i][1]); x.lineTo(t[0], t[1]); } x.closePath(); x.clip(); eclat(x, P3(Y, 0, 0, zz), Y.S * D.lerp(0.34, 1.25, E(0.75, 1.3)), (1 - E(1.2, 2.2)) * 0.95); x.restore(); }
      /* vésicules en réserve, puis celles du premier rang */
      function ves(u, z, r, al){ x.save(); x.globalAlpha *= al; bi(x, Y, u, 0.02, z, r, n ? "#c98a4a" : "#ffc98d"); var p = P3(Y, u, 0.05, z); for (var a = 0; a < 5; a++) D.disc(x, p[0] + Math.cos(a * 1.26 + u * 7) * r * Y.S * 0.52, p[1] + Math.sin(a * 1.26 + u * 7) * r * Y.S * 0.52, r * Y.S * 0.24, n ? "#ff9f3f" : "#e07712"); x.restore(); }
      RES.forEach(function(q, a){ ves(q[0] + 0.012 * Math.sin(T0 * 0.9 + a * 2), q[1] + 0.012 * Math.cos(T0 * 1.1 + a), 0.098, 1); });
      var NT = []; for (j = 0; j < 4; j++){ var rk = ORD.indexOf(j), part = rk < nb && !bot, dl = rk * 0.10, a1 = E(2 + dl, 2.38 + dl), ou = part ? E(2.34 + dl, 2.75 + dl) : 0, rf = E(5.9, 6.8), u0 = VE0[j], r = 0.112; if (!part){ ves(u0, 1.085 + 0.008 * Math.sin(T0 * 1.3 + j), r, 1); }
        else if (ou <= 0) ves(u0, D.lerp(1.085, ZB + r + 0.005, a1), r, 1); else if (s < 6.8){ e = D.lerp(0.18, 1.35, ou); var ro2 = D.lerp(r, r * 1.05, ou), am = 1 - rf; if (am > 0.02) face(x, Y, function(w){ var ce = ZB + ro2 * Math.cos(e) * am - ro2 * (1 - am); w.beginPath(); w.arc(u0, ce, ro2, -Math.PI / 2 + e, Math.PI * 1.5 - e); w.fillStyle = n ? "#22385a" : "#cfe2f5"; w.fill(); w.lineWidth = 0.034; w.strokeStyle = n ? "#e0a05c" : "#e89a4a"; w.stroke(); w.fillRect(u0 - ro2 * Math.sin(e), ZB - 0.022, 2 * ro2 * Math.sin(e), 0.044); }); } else ves(u0, 1.085, r, D.u(s, 6.8, 6.98));
        if (part && s > 2.34 + dl) for (i = 0; i < 5; i++) NT.push({j:j, i:i, dl:dl, u:u0}); }
      /* membrane du bouton : canaux calcium et transporteurs de recapture */
      face(x, Y, function(w){ w.lineWidth = 0.04; w.strokeStyle = n ? "#a48fe6" : VI; var z0 = -0.80; w.beginPath(); VE0.forEach(function(u, j){ var rk = ORD.indexOf(j), ou = rk < nb && !bot ? E(2.34 + rk * 0.1, 2.75 + rk * 0.1) * (1 - E(5.9, 6.8)) : 0, g = ou * 0.112; w.moveTo(z0, ZB); w.lineTo(u - g, ZB); z0 = u + g; }); w.moveTo(z0, ZB); w.lineTo(0.80, ZB); w.stroke(); var oc = E(1, 1.15) * (1 - E(1.85, 2.05)); CC.forEach(function(u){ porte(w, u, ZB, -0.06, 0.09, oc, n ? "#2c9f6c" : "#3aa876", n); }); TR.forEach(function(u){ porte(w, u, ZB + 0.01, -0.05, 0.11, coc ? 0 : 0.7 * E(6, 6.2), coc ? "#c22f2f" : "#8f8fa8", n); }); });
      if (coc) TR.forEach(function(u){ bi(x, Y, u, 0.04, ZB - 0.08, 0.042, "#d23c33"); });
      /* ions calcium */
      for (i = 0; i < 12; i++){ var cu = CC[i % 3], q = RN[i + 20], a2 = D.ease(D.u(s, 1.1 + q[0] * 0.35, 1.5 + q[0] * 0.35)), u = D.lerp(cu + (q[1] - 0.5) * 0.24, cu + (q[1] - 0.5) * 0.30, a2), z = D.lerp(ZB - 0.11 + 0.02 * Math.sin(T0 * 1.5 + q[2]), ZB + 0.12 + q[0] * 0.20, a2); if (a2 > 0 && a2 < 1) u = D.lerp(u, cu, Math.sin(Math.PI * a2)); var av = s < 3.1 ? 1 : 1 - D.u(s, 3.1, 3.9); if (s > 6.6) { av = D.u(s, 6.6, 6.95); u = cu + (q[1] - 0.5) * 0.24; z = ZB - 0.11; } if (av > 0.02){ x.save(); x.globalAlpha *= av; bi(x, Y, u, 0.05, z, 0.030, CA); x.restore(); } }
      /* récepteurs de la dendrite */
      var nr = bot ? 0 : nb * 2, or = []; for (i = 0; i < 4; i++) if (ORD.indexOf(i) < nb && !bot) or.push(i * 2, i * 2 + 1); var op = cur ? 0 : E(4.05, 4.35) * (1 - fer); face(x, Y, function(w){ RE.forEach(function(u, i){ porte(w, u, ZS, -0.13, 0.055, or.indexOf(i) >= 0 ? op : 0, n ? "#3d8f9c" : "#2f8a99", n); }); });
      if (cur) RE.forEach(function(u){ bi(x, Y, u, 0.05, ZS + 0.075, 0.046, "#d23c33"); });
      /* neurotransmetteur : de la vésicule aux récepteurs, puis recapté */
      NT.forEach(function(p){ var q = RN[40 + p.j * 5 + p.i], lie = p.i < 2, a3 = D.ease(D.u(s, 2.45 + p.dl + q[0] * 0.3, 2.95 + p.dl + q[0] * 0.3)), a4 = D.ease(D.u(s, 3.05 + q[1] * 0.25, 3.95)), v0 = [p.u + Math.cos(p.i * 1.26) * 0.05, ZB + 0.11 + Math.sin(p.i * 1.26) * 0.05], v1 = [p.u + (p.i - 2) * 0.045, ZB - 0.055 - 0.03 * q[0]], ri = RE[p.j * 2 + (p.i % 2)], v2 = lie && !cur ? [ri, ZS + 0.068] : [D.clamp(p.u + (q[0] - 0.5) * 0.62, -0.84, 0.84), ZS + (cur ? 0.14 : 0.11) + q[1] * 0.08], lb = a4 < 1 ? 1 : lie && !cur ? 1 - E(4, 4.1) + fer : 1, br = Math.sin(Math.PI * a4) * 0.07, u = D.lerp(D.lerp(v0[0], v1[0], a3), v2[0], a4) + br * Math.sin(a4 * 9 + q[2]) + 0.018 * lb * a3 * Math.sin(T0 * 2.3 + q[2]), z = D.lerp(D.lerp(v0[1], v1[1], a3), v2[1], a4) + 0.012 * lb * a3 * Math.cos(T0 * 2.9 + q[2] * 2), al = 1;
        if (!coc && s > 6.05){ var a5 = D.ease(D.u(s, 6.05 + q[0] * 0.3, 6.5 + q[0] * 0.35)), tu = TR[u > 0 ? 1 : 0]; u = D.lerp(u, tu, D.u(a5, 0, 0.75)); z = D.lerp(z, ZB + 0.16, D.u(a5, 0.6, 1)); al = 1 - D.u(a5, 0.85, 1); } if (coc) al = fin; if (al > 0.02){ x.save(); x.globalAlpha *= al; bi(x, Y, u, 0.06, z, 0.036, OR); x.restore(); } });
      /* ions sodium : dans la fente, puis à travers les récepteurs ouverts */
      for (i = 0; i < 10; i++){ q = RN[90 + i]; u = -1.16 + i * 0.258; if (Math.abs(u) < 0.9) continue; bi(x, Y, u + 0.02 * Math.sin(T0 + q[2]), 0.04, ZS + 0.12 + 0.05 * q[0] + 0.015 * Math.cos(T0 * 1.4 + q[2]), 0.032, NA); }
      if (!cur && or.length && s > 4.1) or.forEach(function(r, k0){ for (var a = 0; a < 3; a++){ var v = coc ? (T0 * 0.55 + a / 3 + k0 * 0.19) % 1 : D.u(s, 4.12 + a * 0.28 + (k0 % 3) * 0.06, 4.55 + a * 0.28 + (k0 % 3) * 0.06); if (coc && s > 6.9 || v <= 0) continue; var zf = D.lerp(ZS + 0.10, ZS - 0.17 - 0.20 * RN[(r * 3 + a) % 160][0], D.ease(v)), uf = RE[r] + (RN[(r * 3 + a + 9) % 160][1] - 0.5) * 0.14 * D.u(v, 0.5, 1); x.save(); x.globalAlpha *= coc ? Math.sin(Math.PI * v) : Math.min(1, v * 6) * (1 - D.u(s, 6.3, 6.9)); bi(x, Y, uf, 0.05, zf, 0.030, NA); x.restore(); } });
      /* le message repart dans le neurone 2 */
      if (m.ok && s > 4.95){ var g0 = E(4.95, 5.25) * (1 - E(6.0, 6.35)), t2 = aMs(Math.min(s, 6.9999), m) - m.tp - 3; x.save(); x.beginPath(); [[-UM, ZD - RD], [UM, ZD - RD], [UM, ZS], [-UM, ZS]].forEach(function(p, q){ var t = P3(Y, p[0], 0, p[1]); x[q ? "lineTo" : "moveTo"](t[0], t[1]); }); x.clip(); var av2 = E(5.1, 5.95); if (m.n2 > 1 && t2 > 0){ g0 = D.ease(D.u(t2, 0, 0.3)) * (1 - D.ease(D.u(t2, 1.5, 2.3))); av2 = D.ease(D.u(t2, 0.2, 1.6)); } eclat(x, P3(Y, 1.5 * av2, 0, ZD + 0.1), Y.S * 0.85, g0); eclat(x, P3(Y, -1.5 * av2, 0, ZD + 0.1), Y.S * 0.85, g0 * (av2 > 0.05 ? 1 : 0)); x.restore(); } }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), n = D.dk(ctx), d = drug.value, nb = +nv.value, m = mod(d, nb), ms = aMs(D.clamp(s, 0, 6.9999), m), P;
      Q.fond(ctx, c.W, c.H); if (on && !h[1]) titre2(ctx, W, ["Un vide entre deux neurones :", "comment passe le message ?"], D.u(t, 0, 0.3)); else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (jeu && sm < (d === "bot" ? 2.2 : d === "cur" ? 4 : 5)) Q.head(ctx, W, s < 1 ? [["Le message ", 0], ["arrive", RO]] : s < 2 ? TI[1][1] : s < 3 ? TI[2][1] : s < 4 ? TI[3][1] : TI[4][1], s < 1 ? ["un potentiel d'action descend dans le neurone 1", "il descend dans le neurone 1"] : s < 2 ? TI[1][2] : s < 3 ? TI[2][2] : s < 4 ? TI[3][2] : TI[4][2]); else Q.head(ctx, W, d === "bot" ? [["Toxine : ", 0], ["rien ne sort", RO]] : d === "cur" ? [["Curare : ", 0], ["récepteurs bouchés", RO]] : !m.ok ? [["Trop peu : ", 0], ["il ne repart pas", RO]] : d === "coc" ? [["Cocaïne : ", 0], [m.n2 > 1 && (!jeu || sm >= 6.45) ? "deux messages" : "il repart", RO]] : [["Le message ", 0], ["repart", RO]], d === "bot" ? ["le calcium entre, mais les vésicules restent fermées", "les vésicules restent fermées"] : d === "cur" ? ["le neurotransmetteur ne peut plus se fixer"] : !m.ok ? [D.nz(-70 + m.P, 1) + " mV : sous le seuil de −55 mV"] : d === "coc" ? ["le neurotransmetteur reste dans la fente : effet prolongé", "le neurotransmetteur reste dans la fente"] : ["+" + D.nz(m.P, 1) + " mV attendus : le seuil est à +15 mV", "le seuil de −55 mV est atteint"]);
      Y0 = mob ? 412 : 450; var SS = Math.min((W - 12) / 3.30, (Y0 - 96) / 2.84), CY = mob ? 98 + 2.34 * SS : 92 + 2.25 * SS, co = [[-1.33, -0.56, 0], [1.33, -0.56, 0], [1.33, 0.24, -0.15], [-1.33, 0.24, -0.15], [0.18, 0, 2.25], [-0.18, 0, 2.25], [-0.9, -0.5, 1.5], [0.9, -0.5, 1.5]].map(function(q){ var e = ab(q[0], q[1]); return [e[0], e[1], q[2]]; }), Y = Q.cadre(SS, W / 2, CY, n, orb, co, W, 86, Y0 - 6);
      Q.scene(ctx, function(){ Q.calque(m1, ctx, W, H, "s", function(x){ decor(x, Y, n); }); scene(ctx, Y, n, d, nb, m); }); P = P3(Y, 0, 0, ZB + 0.4); G.b = [P[0], P[1], Y.S * 0.9];
      /* étiquettes : les deux neurones, et l'acteur du moment */
      var fs = mob ? 14 : 15.5, p1 = P3(Y, -0.62, -0.1, ZB + 0.72), p2 = P3(Y, -1.0, 0, ZD - 0.06), yb = P3(Y, -0.9, 0.24, -0.15)[1]; Q.tag(ctx, mob ? 58 : 78, Math.max(mob ? 104 : 112, p1[1] - Y.S * 0.42), [["neurone 1", VT, fs]], p1[0], p1[1], W); Q.tag(ctx, mob ? 58 : 76, Math.min(Y0 - 24, yb + (mob ? 24 : 18)), [["neurone 2", RT, fs]], p2[0], p2[1], W);
      var act = s < 1 && s > 0.02 ? ["message", RO, P3(Y, 0.1, 0, D.lerp(ZB + 1.2, ZB + 0.7, D.u(s, 0, 0.9)))] : s < 1 ? null : s < 2.02 ? ["ions Ca²⁺", CT, P3(Y, 0.46, 0, ZB + 0.16)] : s < 3.02 ? ["vésicule", OT, P3(Y, 0.66, 0, ZB + 0.16)] : s < 4.02 ? ["fente : 20 nm", OT, P3(Y, 0.86, 0, (ZB + ZS) / 2)] : s < 5.02 ? (d === "bot" ? ["fente vide", OT, P3(Y, 0.5, 0, (ZB + ZS) / 2)] : d === "cur" ? ["curare", "#c8372d", P3(Y, 0.72, 0, ZS + 0.08)] : ["ions Na⁺", "#1a5fa8", P3(Y, 0.72, 0, ZS - 0.1)]) : s < 6.02 ? (m.ok ? ["message", RO, P3(Y, 1.05, 0, ZD + 0.12)] : ["pas de message", "#5f6b7a", P3(Y, 1.0, 0, ZD)]) : s < 6.95 ? (d === "coc" ? ["recapture bloquée", "#c8372d", P3(Y, 0.86, 0, ZB - 0.05)] : d === "bot" ? null : ["recapture", OT, P3(Y, 0.86, 0, ZB + 0.06)]) : null;
      if (act) Q.tag(ctx, W - 60, Math.max(mob ? 104 : 112, P3(Y, 0, 0, ZB + 1.0)[1]), [[act[0], act[1], fs]], act[2][0], act[2][1], W); if (!SFA.studio && !on) orb.conseil(ctx, W - 92, Y0 - 18, T0);
      /* carte : potentiel du neurone 2 */
      Q.carte(ctx, 12, Y0, W - 24, H - Y0 - 12); var A = G.A = D.plot(ctx, {L:66, R:W - 32, T:Y0 + 36, B:H - 48, x0:0, x1:8, y0:-88, y1:48, xt:[[0, null], [2, "2"], [4, "4"], [6, "6"], [8, "8"]], yt:[[-70, "−70"], [0, "0"], [40, "+40"]]}), L = [], a; D.T(ctx, "potentiel du neurone 2 (mV)", 26, Y0 + 16, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, "temps (ms)", A.R + 6, A.B + 25, {s:13, w:700, c:D.MUT, a:"right"});
      D.raw(ctx, function(){ D.line(ctx, [[A.L, A.Y(-55)], [A.R, A.Y(-55)]], n ? "#5fd39a" : D.GREEN, 1.7, [6, 5]); }); D.T(ctx, "seuil : −55 mV", A.R, A.Y(-55) - 10, {s:13, w:800, c:D.GREEN, a:"right", halo:n ? "#16243a" : "#ffffff"}); var fm = drag || !on && !jeu ? 8 : ms; if (fm > ms) { for (a = 0; a <= 8; a += 0.04) L.push([A.X(a), A.Y(pot(a, m))]); D.line(ctx, L, D.rgba(RO, 0.28), 2.4); L = []; } for (a = 0; a <= ms + 1e-6; a += 0.03) L.push([A.X(a), A.Y(pot(a, m))]); L.push([A.X(ms), A.Y(pot(ms, m))]); D.line(ctx, L, RO, 3.4); var ex = A.X(ms), ey = A.Y(pot(ms, m)); if (!on && !drag && ex > A.L + 18) D.appel(ctx, ex, ey, 8, RO, T0); D.dot(ctx, ex, ey, RO, 6.5);
      V.end(); if (!on) sm = jeu ? Math.max(sm, s) : 7; var v2 = on ? t > 8.6 : sm >= 2.6, v4 = on ? t > 12.4 : sm >= 4.3, v5 = on ? t > 15.5 : sm >= 5.1, nr = d === "bot" || d === "cur" ? 0 : nb * 2;
      ro.set(0, !v2 ? "?" : d === "bot" ? "0" : String(nb)); ro.set(1, !v4 ? "?" : nr + " sur 8"); ro.set(2, !v5 ? "?" : m.ok ? "+40 mV" : D.nz(-70 + m.P, 1) + " mV"); ro.set(3, !v5 ? "?" : m.ok ? (m.n2 > 1 && (!jeu || sm >= 6.45) ? "oui, 2 fois" : "oui") : "non");
      var ST = ["Le potentiel d'action arrive par l'axone du neurone 1 jusqu'au bouton synaptique.", "Il ouvre des canaux Ca²⁺ : le calcium entre dans le bouton.", "Le calcium fait fusionner les vésicules avec la membrane (exocytose) : le neurotransmetteur est libéré.", "Le neurotransmetteur diffuse dans la fente synaptique, large d'environ 20 nm.", "Il se fixe sur les récepteurs : leurs canaux s'ouvrent, Na⁺ entre, le potentiel monte vers le seuil.", "Le seuil est franchi : un nouveau potentiel d'action part dans le neurone 2.", "Le neurotransmetteur est recapté par le neurone 1 ou détruit : la synapse est prête pour le message suivant."];
      if (d === "bot") nt("Toxine botulique : le calcium entre mais les vésicules ne fusionnent pas. Aucun neurotransmetteur libéré, aucun potentiel postsynaptique : le muscle est paralysé.", "bad"); else if (d === "cur") nt("Curare : le neurotransmetteur est libéré, mais le curare occupe les récepteurs. Les canaux ne s'ouvrent pas : pas de contraction possible (paralysie).", "bad"); else if (d === "coc") nt("Cocaïne : la recapture est bloquée, le neurotransmetteur reste longtemps dans la fente. La réponse est plus forte et plus longue, le seuil est atteint plus facilement.", "warn"); else if (!on && !m.ok) nt(nb + (nb > 1 ? " vésicules : +" : " vésicule : +") + m.P + " mV seulement, il en faut 15. Le potentiel postsynaptique s'éteint ; il faudrait d'autres messages pour s'additionner.", "warn"); else nt(ST[D.clamp(Math.floor(s + 1e-6), 0, 6)], "");
    }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (jeu){ ph += dt * spd.value / 0.5; var DU = [1.1, 1.3, 1.4, 1.5, 1.7, 1.7, 1.8], x = ph - 0.3, i = 0; while (i < 7 && x > DU[i]){ x -= DU[i]; i++; } s = i >= 7 ? 7 : i + Math.max(0, x) / DU[i]; if (i >= 7 && x > 0.8) ph = 0; if (s > 6.999) s = ph === 0 ? 0 : 6.999; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-3d-synapse> */
/*B3D-ADD-END:b5-3d-synapse*/
