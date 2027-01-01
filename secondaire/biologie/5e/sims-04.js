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
/* Chapitre 4 · Homéostasie et thermorégulation */
(function(){
var CORE_C = 245;       /* kJ/K : 70 kg × 3,5 kJ/(kg·K) */
function dTh(net){ return net * 3600 / (CORE_C * 1000); }     /* K/h pour un bilan net en W */
/* bilan thermique d'un adulte au repos (modèle simplifié) */
function thermo(Ta, iso){
  var K = 14, loss0 = K * (33 - Ta) / (1 + 0.8 * iso), P0 = 80, o = {loss0: loss0, vc: 0, vd: 0, shiv: 0, E: 0, net: 0, loss: loss0, regime: ""};
  if (loss0 <= 0){ o.E = P0 - loss0; o.vd = 1; o.loss = loss0; o.regime = "chaud"; }
  else {
    var lC = loss0 * 0.65, lD = loss0 * 1.6;
    if (lC > P0){ o.vc = 1; o.shiv = Math.min(240, lC - P0); o.loss = lC; o.net = P0 + o.shiv - lC; o.regime = "froid"; }
    else if (lD >= P0){ var f = P0 / loss0; o.loss = P0; if (f < 1) o.vc = (1 - f) / 0.35; else o.vd = (f - 1) / 0.6; o.regime = "neutre"; }
    else { o.vd = 1; o.loss = lD; o.E = P0 - lD; o.regime = "chaud"; }
  }
  if (o.E > 700){ o.net = o.E - 700; o.E = 700; }
  o.prod = P0 + o.shiv; o.sweat = o.E / 0.675;
  return o;
}
/* <v8 b5-c04-temperature> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un bloc de peau et de muscle vu en coupe, qui se tourne ; les vaisseaux se serrent ou s'ouvrent, le muscle frissonne, la peau transpire */
var Q = D.Q, H = 620, OR = "#d9480f", BL = "#1a5fa8", VE = "#0f7a5c", TU = "#0b7f8f", SA = "#c8372d", GR = "#66758a";
SFA.sim({
  id: "b5-c04-temperature", ch: "c04", tag: "Classique",
  titre: "De −10 à 40 °C : les réponses du corps",
  resume: "Un bloc de peau en coupe : change la température de l'air et les vêtements, et vois les vaisseaux, le muscle et la sueur tenir le corps à 37 °C.",
  but: "Glisse l'anneau bleu du graphique (ou le curseur) pour changer la température de l'air, et règle l'épaisseur des vêtements. Observe le bloc de peau : vaisseaux, frissons, sueur. Repère la zone où la peau suffit, celle des frissons, celle de la sueur, et la limite où la régulation est dépassée. Glisse la maquette pour la tourner.",
  aRetenir: "La température du corps (≈ 37 °C) dépend du bilan chaleur produite − chaleur perdue. Quand il fait froid : vasoconstriction (moins de chaleur perdue par la peau), puis frissons (plus de chaleur produite). Quand il fait chaud : vasodilatation, puis sudation (l'évaporation refroidit). Le centre de régulation est l'hypothalamus.",
  piege: "La température du corps ne suit pas celle de l'extérieur tant que la régulation fonctionne. Et le froid « ne donne pas » la grippe : les infections sont dues à des virus. Valeurs d'un adulte au repos, modèle simplifié (chaleur produite au repos : 80 W).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.6, T0 = 0, FL = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), z = {T: 22};
    var Ta = k.slider("Température de l'air", -10, 40, 1, 10, "°C", stop), iso = k.slider("Vêtements (0 = nu, 1 = habits légers, 2 = tenue chaude)", 0, 2, 0.25, 1, "", stop);
    var demo = D.demo(k, function(){ iso.set(1); orb.remet(); drive(0); }), ro = k.readouts(["Production de chaleur", "Chaleur perdue par la peau", "Sudation", "Température du corps après 1 h"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    /* ---- modèle : bilan thermique d'un adulte au repos (80 W) ---- */
    function bilan(T, v){ var P0 = 80, l0 = 14 * (33 - T) / (1 + 0.8 * v), o = {vc: 0, vd: 0, fr: 0, E: 0, net: 0, pe: l0, reg: "chaud"}; if (l0 <= 0){ o.E = P0 - l0; o.vd = 1; } else { var lC = l0 * 0.65, lD = l0 * 1.6; if (lC > P0){ o.vc = 1; o.fr = Math.min(240, lC - P0); o.pe = lC; o.net = P0 + o.fr - lC; o.reg = "froid"; } else if (lD >= P0){ var f = P0 / l0; o.pe = P0; if (f < 1) o.vc = (1 - f) / 0.35; else o.vd = (f - 1) / 0.6; o.reg = "peau"; } else { o.vd = 1; o.pe = lD; o.E = P0 - lD; } }
      if (o.E > 700){ o.net = o.E - 700; o.E = 700; } o.pr = P0 + o.fr; o.su = o.E / 0.675; o.Tc = 37 + o.net * 3600 / 245000; return o; }
    /* ---- démo ---- */
    function drive(t){ var T = t < 8.2 ? D.lerp(22, 18, D.ease(D.u(t, 1.6, 3.2))) : t < 14.8 ? D.lerp(18, 0, D.ease(D.u(t, 8.4, 10.2))) : D.lerp(0, 35, D.ease(D.u(t, 15, 17.4))); z = {T: T, q1: t < 3.4, q2: t < 10.4, q3: t < 17.6}; Ta.set(Math.round(T)); }
    var TI = [[0, ""],
      [3.4, [["À 18 °C : "], ["vaisseaux serrés", SA]], ["moins de sang sous la peau, moins de chaleur perdue", "moins de chaleur perdue"]],
      [8.2, "L'air descend encore"],
      [10.4, [["À 0 °C : "], ["le muscle frissonne", OR]], ["il chauffe : 167 W produits au lieu de 80 W", "167 W produits au lieu de 80 W"]],
      [14.8, "Et en plein été ?"],
      [17.6, [["À 35 °C : "], ["la peau transpire", TU]], ["142 g de sueur s'évaporent par heure et refroidissent", "142 g de sueur évaporés par heure"]],
      [22.4, [["Trois réponses : "], ["37 °C tenus", VE]], ["serrer ou ouvrir les vaisseaux, frissonner, transpirer", "vaisseaux, frissons, sueur"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, carte = p.y > G.yc; if (drag){ if (type === "up") drag = false; else if (A){ Ta.set(D.clamp(Math.round(A.ix(p.x)), -10, 40)); k.redraw(); } return; }
      if (type === "down" && carte){ stop(); drag = true; Ta.set(D.clamp(Math.round(A.ix(p.x)), -10, 40)); k.redraw(); return; } if (orb.geste(type, p, carte)) return; if (type === "move") c.cv.style.cursor = carte ? "ew-resize" : "grab"; });
    /* ---- bloc de peau : 1,8 × 1,1, hauteur 0,88 ; faces dessinées à plat, 100 unités = 1 ---- */
    var a0 = -0.9, a1 = 0.9, b0 = -0.55, b1 = 0.55, hb = 0.88, hm = 24;
    function face(ctx, Y, n, fn){ var L = n ? b1 - b0 : a1 - a0; Y.plan(ctx, n ? [a1, b1, hb] : [a0, b1, hb], n ? [0, -L, 0] : [L, 0, 0], [0, 0, -hb], function(x){ x.scale(0.01 / L, 0.01 / hb); x.beginPath(); x.rect(0, 0, 100 * L, 100 * hb); x.clip(); x.lineCap = x.lineJoin = "round"; fn(x, 100 * L, 100 * hb, n); }); }
    function couches(x, L, h, n){ var i, j; x.fillStyle = D.lin(x, 0, 0, 0, 50, [[0, "#f7c3b0"], [1, "#eda292"]]); x.fillRect(0, 0, L, h);
      /* épiderme, limite ondulée */
      x.fillStyle = "#d98b6a"; x.beginPath(); x.moveTo(0, 0); x.lineTo(L, 0); x.lineTo(L, 9); for (i = L; i >= 0; i -= 2) x.lineTo(i, 9 + 1.8 * Math.sin(i * 0.63)); x.closePath(); x.fill(); x.fillStyle = "#f3cfa8"; x.fillRect(0, 0, L, 3.2);
      /* graisse */
      x.fillStyle = "#f2c65a"; x.beginPath(); x.moveTo(0, 46); for (i = 0; i <= L; i += 4) x.lineTo(i, 46 + 1.4 * Math.sin(i * 0.21)); x.lineTo(L, h - hm); x.lineTo(0, h - hm); x.fill(); for (j = 0; j < 2; j++) for (i = 0; i < L / 9 + 1; i++){ var X = i * 10.4 + (j % 2) * 5.2 - 2, R = 4.7 + ((i * 7 + j * 3) % 5) * 0.18, Y0 = 51.2 + j * 7.6; x.fillStyle = D.rad(x, X - 1, Y0 - 1.2, 0.4, R, [[0, "#ffe9a8"], [1, "#f5d070"]]); x.beginPath(); x.arc(X, Y0, R, 0, 6.2832); x.fill(); }
      if (n){ x.fillStyle = "rgba(70,20,30,.13)"; x.fillRect(0, 0, L, h); } }
    /* vaisseaux : artère et veine profondes, montées, réseau superficiel de demi-largeur r */
    function tube(x, P, r, col){ x.strokeStyle = D.shade(col, -0.28); x.lineWidth = 2 * r + 1; P(); x.stroke(); x.strokeStyle = col; x.lineWidth = 2 * r; P(); x.stroke(); x.strokeStyle = D.rgba("#ffffff", 0.22); x.lineWidth = r * 0.5; x.save(); x.translate(0, -r * 0.45); P(); x.stroke(); x.restore(); }
    function vaisseaux(x, L, h, n, r){ var N = n ? 2 : 3, i, s = L / N, prof = h - hm - 3.5, ro0 = "#d8392f", bl = "#4a68b5", w = function(a){ return 24 + 1.6 * Math.sin(a * 0.09); };
      tube(x, function(){ x.beginPath(); x.moveTo(-5, prof - 1.5); x.lineTo(L + 5, prof - 1.5); }, 2.5, bl); for (i = 0; i < N; i++){ var xv = s * (i + 0.72); tube(x, function(){ x.beginPath(); x.moveTo(xv, prof - 1); x.bezierCurveTo(xv + 2, 48, xv - 3, 38, xv, w(xv)); }, 0.8 + r * 0.45, bl); }
      tube(x, function(){ x.beginPath(); x.moveTo(-5, prof - 9); x.lineTo(L + 5, prof - 9); }, 2.7, ro0); for (i = 0; i < N; i++){ var xa = s * (i + 0.28); tube(x, function(){ x.beginPath(); x.moveTo(xa, prof - 9); x.bezierCurveTo(xa - 2, 44, xa + 3, 34, xa, w(xa)); }, 0.8 + r * 0.45, ro0); }
      tube(x, function(){ x.beginPath(); for (var a = -4; a <= L + 4; a += 4) x[a > -4 ? "lineTo" : "moveTo"](a, w(a)); }, r, "#e04a3c"); for (i = 0; i < N * 4; i++){ var xc = s / 4 * (i + 0.5), e = 0.4 + r * 0.2; tube(x, function(){ x.beginPath(); x.moveTo(xc - 3, w(xc)); x.quadraticCurveTo(xc - 3, 13, xc, 13); x.quadraticCurveTo(xc + 3, 13, xc + 3, w(xc)); }, e, "#e04a3c"); }
      /* globules */
      var nb = Math.round(L / 13); for (i = 0; i < nb; i++){ var u = ((i + 0.3 * n) / nb + FL * 0.5) % 1, X = u * (L + 8) - 4; x.fillStyle = "#8f1712"; x.beginPath(); x.ellipse(X, w(X) + (r > 3 ? ((i % 3) - 1) * r * 0.48 : 0), Math.min(2.6, r * 0.62), Math.min(1.7, r * 0.45), 0, 0, 6.2832); x.fill(); x.beginPath(); X = ((i + 0.5) / nb + T0 * 0.09) % 1 * (L + 8) - 4; x.ellipse(X, prof - 9, 1.9, 1.2, 0, 0, 6.2832); x.fill(); } }
    /* glande sudoripare et son canal jusqu'au pore */
    function glande(x, X, su){ var i, j, P = function(){ x.beginPath(); x.moveTo(X, 0); for (i = 0; i <= 36; i++) x.lineTo(X + 1.3 * Math.sin(i * 0.8), i); x.bezierCurveTo(X + 9, 40, X + 8, 49, X, 48); x.bezierCurveTo(X - 10, 47, X - 9, 38, X - 1, 39); x.bezierCurveTo(X + 5, 40, X + 4, 45, X - 1, 44.4); }; tube(x, P, 1.6, su > 0 ? "#37a9bd" : "#a9c3c9"); if (su > 0) for (j = 0; j < 4; j++){ var v = (j / 4 + T0 * 0.45) % 1; D.disc(x, X + 1.3 * Math.sin((36 - 36 * v) * 0.8), 36 - 36 * v, 1.15, "#eafcff"); } }
    /* follicule du poil et petit muscle redresseur */
    function poil(x, X, dr){ var d = D.lerp(10, 2, dr); x.strokeStyle = "#cf8d70"; x.lineWidth = 4.6; x.beginPath(); x.moveTo(X, 0); x.quadraticCurveTo(X + d * 0.35, 18, X + d, 38); x.stroke(); x.strokeStyle = "#6b4230"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(X, 0); x.quadraticCurveTo(X + d * 0.35, 18, X + d, 38); x.stroke(); D.disc(x, X + d, 39, 3.2, "#a5664b"); x.strokeStyle = "#c2523f"; x.lineWidth = 1.7 + dr; x.beginPath(); x.moveTo(X + d * 0.7, 28); x.lineTo(X + D.lerp(20, 15, dr), 11); x.stroke(); }
    /* muscle : faisceaux de fibres striées ; ils tremblent */
    function muscle(x, L, h, n, am){ var i, j, y0 = h - hm; x.fillStyle = D.lin(x, 0, y0, 0, h, [[0, "#c2433c"], [1, "#93262a"]]); x.fillRect(0, y0, L, hm); var N = 3, e = hm / N; for (j = 0; j < N; j++){ var f = function(a){ return y0 + e * (j + 0.5) + am * 1.5 * Math.sin(a * 0.16 + T0 * 46 + j * 1.9) + am * 0.7 * Math.sin(T0 * 61 + j); }; x.strokeStyle = "#dd6a5d"; x.lineWidth = e - 2.2; x.beginPath(); for (i = -4; i <= L + 4; i += 4) x[i > -4 ? "lineTo" : "moveTo"](i, f(i)); x.stroke(); x.strokeStyle = "rgba(120,20,24,.45)"; x.lineWidth = 1; for (i = 2; i < L; i += 5){ x.beginPath(); x.moveTo(i, f(i) - e / 2 + 1.6); x.lineTo(i, f(i) + e / 2 - 1.6); x.stroke(); } x.strokeStyle = "rgba(255,220,210,.35)"; x.lineWidth = 1.2; x.beginPath(); for (i = -4; i <= L + 4; i += 4) x[i > -4 ? "lineTo" : "moveTo"](i, f(i) - e * 0.24); x.stroke(); } if (n){ x.fillStyle = "rgba(50,0,10,.20)"; x.fillRect(0, y0, L, hm); } }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), T = on ? z.T : +Ta.value, is = +iso.value, r = bilan(T, is), i, f0 = function(v){ return D.fx(v, 0); };
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, H + 2); ctx.restore();
      /* air : bleuté s'il fait froid, doré s'il fait chaud */
      var ca = T < 15 ? ["#4f93dc", 0.26 * D.clamp((15 - T) / 20, 0, 1)] : ["#ffb13d", 0.34 * D.clamp((T - 24) / 14, 0, 1)]; if (ca[1] > 0.01) Q.scene(ctx, function(){ ctx.fillStyle = D.rad(ctx, W / 2, 230, 30, 300, [[0, D.rgba(ca[0], ca[1])], [1, D.rgba(ca[0], 0)]]); ctx.fillRect(-V.ox - 20, 0, W + 2 * V.ox + 40, H); });
      var der = Math.abs(r.net) > 1; if (on && t < 3.4){ if (W < 590){ Q.head(ctx, W, "De −10 à 40 °C :", null); titre2(ctx, W, "comment rester à 37 °C ?"); } else Q.head(ctx, W, "De −10 à 40 °C : comment rester à 37 °C ?"); }
      else if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (der) Q.head(ctx, W, [["Régulation dépassée : "], [D.fx(r.Tc, 1) + " °C", SA]], r.net < 0 ? ["au bout d'une heure, malgré des frissons au maximum", "après 1 h, frissons au maximum"] : ["au bout d'une heure, malgré la sueur au maximum"]);
      else if (r.reg === "froid") Q.head(ctx, W, [["Froid : "], ["le muscle chauffe", OR]], [f0(r.pr) + " W produits au lieu de 80 W : 37 °C tenus", f0(r.pr) + " W au lieu de 80 W : 37 °C tenus"]);
      else if (r.reg === "peau") Q.head(ctx, W, [["Ni froid ni chaud : "], ["la peau suffit", SA]], ["les vaisseaux règlent seuls la chaleur perdue : 37 °C tenus", "les vaisseaux règlent seuls les 37 °C"]);
      else Q.head(ctx, W, [["Chaud : "], ["la peau transpire", TU]], [f0(r.su) + " g de sueur évaporés par heure : 37 °C tenus", f0(r.su) + " g de sueur par heure : 37 °C tenus"]);
      var yc = G.yc = 440, AB = (a1 - a0) + (b1 - b0) + 0.14, s = Math.min((W - 14) / (0.866 * AB), (yc - 20 - 130) / (0.5 * AB + hb + 0.1)), sh = r.fr > 0 ? Math.min(1, 0.35 + r.fr / 180) : 0, jx = Math.sin(T0 * 47) * 0.9 * sh, CY = yc - 20 - 0.25 * AB * s - 0.1 * s, Y = Q.cadre(s, W / 2 + jx, CY, dk, orb, [[a0 - 0.12, b0 - 0.12, hb + 0.2], [a1 + 0.12, b0 - 0.12, -0.1], [a0 - 0.12, b1 + 0.12, -0.1], [a1 + 0.12, b1 + 0.12, -0.1], [a1, b0, hb + 0.2], [a0, b1, hb + 0.2], [a1, b1, hb]], W, 104, yc - 12);
      var froid = D.clamp((20 - T) / 15, 0, 1), rv = r.vd > 0 ? 3 + 3.5 * r.vd : 3 - 2.1 * r.vc, fl = rv;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "s", function(x){ Y.socle(x, a0 - 0.05, a1 + 0.05, b0 - 0.05, b1 + 0.05, {sol: dk ? "#dfe8f1" : "#e9eff6", ep: 0.1}); });
        ctx.save(); [0, 1].forEach(function(n){ face(ctx, Y, n, function(x, L, hh){ couches(x, L, hh, n); muscle(x, L, hh, n, sh); vaisseaux(x, L, hh, n, rv); if (n){ glande(x, 33, r.su); poil(x, 84, froid); } else { poil(x, 30, froid); glande(x, 92, r.su); poil(x, 150, froid); } if (n){ x.fillStyle = "rgba(50,0,20,.10)"; x.fillRect(0, 0, L, hh); } }); }); ctx.restore();
        /* dessus de la peau : teinte selon le sang qui y passe */
        var pe = r.vd > 0.02 ? D.mix("#f0c3a2", "#ee9a82", r.vd) : D.mix("#f0c3a2", "#ecd9cf", r.vc); if (dk) pe = D.mix(pe, "#3a2a3a", 0.18); Y.poly(ctx, [[a0, b0, hb], [a1, b0, hb], [a1, b1, hb], [a0, b1, hb]], pe); ctx.strokeStyle = D.rgba("#9a5a40", 0.22); ctx.lineWidth = 1; for (i = 1; i < 9; i++){ var P = [], j; for (j = 0; j <= 16; j++){ var aj = a0 + (a1 - a0) * j / 16, q = Y.I(aj, b0 + (b1 - b0) * i / 9 + 0.022 * Math.sin(aj * 7 + i * 1.7), hb); P.push(q); } D.line(ctx, P, D.rgba("#9a5a40", 0.20), 1); } D.line(ctx, [[a0, b1], [a1, b1], [a1, b0]].map(function(q){ return Y.I(q[0], q[1], hb); }), D.rgba("#ffffff", 0.55), 1.4);
        /* ce qui est posé sur la peau : tissu, poils, gouttes, chaleur */
        var O = [], bt = b0 + 0.46; if (is > 0) O.push([0, b0 + 0.05, function(){ var e = 0.045 + 0.06 * is, cb = is > 1.1 ? "#3f6ea8" : "#6f98c9", z0 = hb + 0.045; if (dk) cb = D.mix(cb, "#101a2b", 0.25); Y.poly(ctx, [[a0, bt, hb], [a1, bt, hb], [a1, bt + 0.07, hb], [a0, bt + 0.07, hb]], "#5b2f20", 0.16); Y.boite(ctx, a0 - 0.03, b0 - 0.03, z0, a1 - a0 + 0.06, bt - b0, e, cb); for (i = 1; i < 60; i++){ var a = a0 - 0.03 + (a1 - a0 + 0.06) * i / 60; D.line(ctx, [Y.I(a, b0 - 0.03, z0 + e), Y.I(a, bt - 0.03, z0 + e), Y.I(a, bt - 0.03, z0)], "rgba(255,255,255,.13)", 1); } D.line(ctx, [Y.I(a0 - 0.03, bt - 0.075, z0 + e), Y.I(a1 + 0.03, bt - 0.075, z0 + e)], "rgba(255,255,255,.85)", 1.6, [6, 4]); Y.plan(ctx, [a0 + 0.1, b0 + 0.02, z0 + e], [1.6, 0, 0], [0, 0.34, 0], function(x){ x.scale(1 / 160, 1 / 34); x.font = "800 21px Mulish, system-ui, sans-serif"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = "rgba(255,255,255,.92)"; x.fillText("vêtement", 80, 17); }); }]);
        var ld = D.lerp(0.13, 0.02, froid); [[-0.80, 0.02], [-0.57, 0.42], [-0.42, 0.14], [-0.22, 0.38], [0.02, 0.06], [0.16, 0.44], [0.34, 0.22], [0.52, 0.02], [0.66, 0.42], [0.82, 0.14], [-0.74, 0.32], [0.6, 0.55], [-0.60, 0.55]].forEach(function(q, n0){ O.push([q[0], q[1], function(){ var A = Y.I(q[0], q[1], hb), B = Y.I(q[0] - ld, q[1] + ld * 0.3, hb + D.lerp(0.13, 0.21, froid)), M1 = Y.I(q[0] - ld * 0.3, q[1], hb + 0.1); if (froid > 0.1){ ctx.fillStyle = D.rgba("#c98a6c", 0.5 * froid); ctx.beginPath(); ctx.ellipse(A[0], A[1], Y.rx * 0.028, Y.ry * 0.03, 0, 0, 6.2832); ctx.fill(); } ctx.strokeStyle = "#4a2c1d"; ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.quadraticCurveTo(M1[0], M1[1], B[0], B[1]); ctx.stroke(); }]); });
        if (r.su > 0) [[-0.68, 0.16], [-0.30, 0.04], [-0.08, 0.26], [0.22, 0.10], [0.50, 0.34], [0.72, 0.28], [-0.48, 0.36], [0.06, 0.48], [0.36, 0.44], [-0.82, 0.44], [0.82, 0.46], [0.02, 0.54]].forEach(function(q, n0){ O.push([q[0], q[1] + 0.01, function(){ var u = (T0 * 0.16 + n0 * 0.37) % 1, g = Math.min(1, r.su / 160) * (u < 0.7 ? 0.45 + 0.55 * u / 0.7 : 1 - (u - 0.7) / 0.3 * 0.55), A = Y.I(q[0], q[1], hb), R = Y.S * 0.048 * g; ctx.fillStyle = D.rgba("#5b2f20", 0.22); ctx.beginPath(); ctx.ellipse(A[0] + 1.5, A[1] + 1.2, R * 1.15, R * 0.7, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = D.rad(ctx, A[0] - R * 0.3, A[1] - R * 0.7, R * 0.1, R * 1.5, [[0, "#f2fdff"], [0.5, "#8fdbe8"], [1, "#2f9fb8"]]); ctx.beginPath(); ctx.ellipse(A[0], A[1], R, R * 0.62, 0, 0, Math.PI); ctx.ellipse(A[0], A[1], R, R * 1.05, 0, Math.PI, 6.2832); ctx.fill(); var k0 = (T0 * 0.5 + n0 * 0.29) % 1; if (n0 % 2 === 0){ ctx.save(); ctx.globalAlpha *= 0.75 * Math.sin(Math.PI * k0); ctx.strokeStyle = TU; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); for (var j = 0; j <= 8; j++) ctx[j ? "lineTo" : "moveTo"](A[0] + 3 * Math.sin(j * 0.9 + T0 * 3 + n0), A[1] - R - 4 - 26 * k0 - j * 2.6); ctx.stroke(); ctx.restore(); } }]); });
        var la = 0.09 + 0.30 * Math.min(1, Math.abs(r.pe) / 200), pu = 0.03 * Math.sin(T0 * 4); if (Math.abs(r.pe) > 4) [[-0.62, 0.28], [0.1, 0.3], [0.68, 0.22]].forEach(function(q){ O.push([q[0], q[1] + 0.02, function(){ var z1 = hb + 0.06 + pu, z2 = z1 + la; Y.fleche(ctx, [q[0], q[1], r.pe > 0 ? z1 : z2], [q[0], q[1], r.pe > 0 ? z2 : z1], 3 + 5 * Math.min(1, Math.abs(r.pe) / 200), "#ff6a2a"); }]); });
        Y.trie(ctx, O);
        /* neige légère quand il gèle */
        if (T <= 2) for (i = 0; i < 22; i++){ var u = (T0 * 0.15 + i * 0.7549) % 1, x1 = W * ((i * 0.5698 + 0.03 * Math.sin(T0 + i)) % 1), y1 = 84 + u * 250; D.disc(ctx, x1, y1, 1.4 + (i % 3) * 0.5, "rgba(255,255,255," + 0.95 * Math.min(1, (1 - u) * 4, u * 8) * D.clamp((3 - T) / 2, 0, 1) + ")"); }
      });
      /* étiquettes */
      var fs = mob ? 14 : 15, yt = mob ? 112 : 116; Q.tag(ctx, 12, yt, [["air : " + f0(T) + " °C", BL, fs + 1]], null, null, W); Q.tag(ctx, W - 12, yt, [["corps : " + D.fx(r.Tc, 1) + " °C", der ? SA : VE, fs + 1]], null, null, W);
      var p1 = Y.I(a0 + 0.34, b1, hb - 0.25), p2 = r.su > 0 ? Y.I(a1, b1 - 0.33, hb - 0.42) : Y.I(a1, b1 - 0.5, 0.12), ve = r.vc > 0.35 ? "serrés" : r.vd > 0.8 ? "grand ouverts" : r.vd > 0.35 ? "ouverts" : "normaux"; Q.tag(ctx, 12, yc - 34, [["vaisseaux", 0, fs - 1], [ve, SA, fs]], p1[0], p1[1], W);
      Q.tag(ctx, W - 12, yc - 34, r.su > 0 ? [["sueur", 0, fs - 1], [f0(r.su) + " g/h", TU, fs]] : [["muscle", 0, fs - 1], [r.fr > 0 ? "+ " + f0(r.fr) + " W" : "au repos", r.fr > 0 ? OR : GR, fs]], p2[0], p2[1], W);
      if (!on && !SFA.studio) orb.conseil(ctx, W / 2, 86, T0);
      /* ---- carte : frissons et sueur en watts, vaisseaux en ruban ---- */
      Q.carte(ctx, 12, yc, W - 24, H - yc - 12); var ym = 0, TT, K = []; for (TT = -10; TT <= 40.01; TT += 0.5){ var q = bilan(TT, is); K.push([TT, q]); ym = Math.max(ym, q.fr, q.E); } var y1 = ym > 150 ? 250 : 150, o = {L: 54, R: W - 34, T: yc + 38, B: H - 70, x0: -10, x1: 40, y0: 0, y1: y1, xt: [-10, 0, 10, 20, 30, 40].map(function(v){ return [v, null]; }), yt: [0, y1 === 150 ? 50 : 100, y1 === 150 ? 100 : 200].map(function(v){ return [v, null]; })}, A = G.A = D.plot(ctx, o);
      o.yt.forEach(function(v){ D.T(ctx, "" + v[0], A.L - 8, A.Y(v[0]), {s: 13.5, w: 600, c: D.MUT, a: "right"}); }); o.xt.forEach(function(v){ D.T(ctx, D.fx(v[0], 0), A.X(v[0]), A.B + 29, {s: 13.5, w: 600, c: D.MUT}); }); D.T(ctx, "W", A.L - 8, A.T - 13, {s: 13.5, w: 700, c: D.MUT, a: "right"}); D.T(ctx, "température de l'air (°C)", A.R + 10, H - 24, {s: 13.5, w: 700, c: BL, a: "right"});
      var lx = [["frissons", OR], ["sueur", TU], ["vaisseaux", SA]], wl = lx.map(function(l){ return D.tw(ctx, l[0], 14, 800) + 24; }), xl = A.L + Math.max(0, (A.R - A.L - wl[0] - wl[1] - wl[2] - 24) / 2); lx.forEach(function(l, n){ D.line(ctx, [[xl, yc + 18], [xl + 15, yc + 18]], l[1], n === 2 ? 7 : 3.2); D.T(ctx, l[0], xl + 21, yc + 18.5, {s: 14, w: 800, c: l[1], a: "left"}); xl += wl[n] + 12; });
      /* ruban des vaisseaux, sous l'axe */
      var yr = A.B + 11; D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, SA); ctx.beginPath(); K.forEach(function(q, n){ var e = q[1].vd > 0 ? 3.2 + 2.6 * q[1].vd : 3.2 - 2.2 * q[1].vc; ctx[n ? "lineTo" : "moveTo"](A.X(q[0]), yr - e); }); K.slice().reverse().forEach(function(q){ var e = q[1].vd > 0 ? 3.2 + 2.6 * q[1].vd : 3.2 - 2.2 * q[1].vc; ctx.lineTo(A.X(q[0]), yr + e); }); ctx.fill(); });
      function trace(cle, a, b, col){ var P = K.filter(function(q, n){ return q[0] >= a - 0.01 && q[0] <= b + 0.01 && (q[1][cle] > 0 || n && K[n - 1][1][cle] > 0 || K[n + 1] && K[n + 1][1][cle] > 0); }).map(function(q){ return [A.X(q[0]), A.Y(q[1][cle])]; }); if (P.length > 1) D.line(ctx, P, col, 3.2); }
      var mn = on ? (t < 8.4 ? T : t < 15 ? T : 0) : -10, mx = on ? (t < 15 ? 22 : Math.max(22, T)) : 40; if (on && t > 22.4){ var ut = D.ease(D.u(t, 22.5, 23.6)); mn = -10 * ut; mx = 35 + 5 * ut; } trace("fr", mn, mx, OR); trace("E", mn, mx, TU);
      var xT = A.X(T); D.line(ctx, [[xT, A.T - 2], [xT, A.B + 17]], BL, 1.8, [5, 4]); if (r.fr > 0) D.dot(ctx, xT, A.Y(r.fr), OR, 5.5); if (r.su > 0) D.dot(ctx, xT, A.Y(r.E), TU, 5.5); if (!on) D.appel(ctx, xT, A.B, 9, BL, T0); D.dot(ctx, xT, A.B, BL, 7.5); V.end();
      /* cases et note */
      var qm = on && (z.q1 || t >= 8.2 && z.q2 || t >= 14.8 && z.q3); ro.set(0, qm ? "?" : f0(r.pr) + " W"); ro.set(1, qm ? "?" : f0(r.pe) + " W"); ro.set(2, qm ? "?" : f0(r.su) + " g/h"); ro.set(3, qm ? "?" : D.fx(r.Tc, 1) + " °C");
      if (on) nt("Adulte au repos en habits légers, modèle simplifié. Frissons et sueur sont donnés en watts : la chaleur que les uns ajoutent, celle que l'autre évacue.");
      else if (r.net < -1) nt("Régulation dépassée : malgré 4 fois la production de repos (frissons au maximum), le corps perd plus de chaleur qu'il n'en produit. C'est l'hypothermie (" + D.fx(r.Tc - 37, 1) + " °C par heure).", "warn");
      else if (r.reg === "froid") nt("Froid : vaisseaux serrés au maximum, puis frissons (" + f0(r.fr) + " W de plus). La température reste à 37 °C.");
      else if (r.reg === "peau") nt("Zone où la peau suffit : les vaisseaux sont " + (r.vc > 0 ? "serrés à " + f0(r.vc * 100) + " %" : "dilatés à " + f0(r.vd * 100) + " %") + " de leur maximum, sans frissons ni sueur.", "ok");
      else nt("Chaud : vaisseaux grand ouverts, puis sueur (" + f0(r.su) + " g d'eau évaporée par heure)." + (r.pe < 0 ? " L'air est plus chaud que la peau : il réchauffe le corps, et la sueur doit évacuer toute la chaleur." : " La température reste à 37 °C.")); }
    function titre2(ctx, W, t){ D.raw(ctx, function(){ ctx.save(); ctx.textAlign = "center"; ctx.textBaseline = "middle"; var s = 24; do { ctx.font = "900 " + s + "px Mulish, system-ui, sans-serif"; s -= 0.5; } while (ctx.measureText(t).width > W - 32 && s > 18); ctx.fillStyle = D.dk(ctx) ? "#ffffff" : "#10305c"; ctx.fillText(t, W / 2, 62); ctx.restore(); }); }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } var b = bilan(demo.on ? z.T : +Ta.value, +iso.value); FL += dt * (b.vd > 0 ? 0.20 + 0.16 * b.vd : 0.20 - 0.15 * b.vc); render(); }).play();
  }
});
})();
/* </v8 b5-c04-temperature> */

/* ---------- coup de chaleur ---------- */
function ps(T){ return 0.6112 * Math.exp(17.62 * T / (243.12 + T)); }    /* kPa */
SFA.sim({
  id: "b5-c04-chaleur", ch: "c04", tag: "Sécurité",
  titre: "Coup de chaleur : humidité, effort, température",
  resume: "Air chaud et humide + effort → la sueur s'évapore-t-elle assez, ou ruisselle-t-elle sans refroidir ?",
  but: "Règle la température, l'humidité et l'effort, puis regarde le coureur : la sueur qui s'évapore le refroidit, celle qui ruisselle ne sert à rien. Glisse le point sur le graphique du bas pour changer l'humidité. Défi : pour la température et l'effort choisis, trouve l'humidité la plus haute (à 5 % près) qui évite toute accumulation de chaleur.",
  aRetenir: "Pour rester à 37 °C quand il fait chaud, le corps doit évaporer de la sueur. Mais l'évaporation est limitée par l'humidité de l'air : à 100 % d'humidité, la sueur ne s'évapore plus et ruisselle sans refroidir. L'effort produit de la chaleur (plusieurs centaines de watts). Au-delà de 40 °C : coup de chaleur, urgence vitale.",
  piege: "Boire ne suffit pas : si l'air est saturé d'eau, la sueur ne refroidit plus. Et le thermomètre de l'air seul ne dit rien : c'est la combinaison température, humidité et effort qui compte. Valeurs d'un modèle simplifié, non utilisables pour juger un risque réel.",
  build: function(k, S){
    var c = k.canvas(610), pal = S.draw.palette, D = S.draw;
    var Ta = k.slider("Température de l'air", 20, 45, 1, 33, "°C");
    var RH = k.slider("Humidité relative", 10, 100, 5, 70, "%");
    var P = k.slider("Production de chaleur (effort)", 80, 800, 20, 400, "W");
    var ro = k.readouts(["Évaporation nécessaire", "Évaporation possible", "Chaleur stockée", "Temps avant 40 °C"]);
    var nt = k.note("", "");
    var tm = 0, an = 0, play = true, geo = {}, drag = 0, rnd = B5.rng(13), Q = [], i;
    for (i = 0; i < 80; i++) Q.push({o: rnd(), u: rnd(), v: rnd()});
    k.button("Lecture / pause (2 h d'effort)", function(){ play = !play; if (play && tm >= 120) tm = 0; }, true);
    var lp = k.loop(function(dt){ an += dt; if (play){ tm += dt * 8; if (tm >= 120){ tm = 120; play = false; } } k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = geo.ax2 && p.y > geo.y2 ? 2 : geo.ax1 && p.y > geo.y1 ? 1 : 0;
      if (drag === 2 && (t === "down" || t === "drag")) RH.set(B5.cl(Math.round(geo.ax2.ix(p.x) / 5) * 5, 10, 100));
      if (drag === 1 && (t === "down" || t === "drag")){ tm = B5.cl(geo.ax1.ix(p.x), 0, 120); play = false; }
      if (t === "up") drag = 0;
    });
    function emax(T, rh){ return Math.max(0, 74 * 1.8 * (ps(35) - rh / 100 * ps(T))); }
    k.draw(function(){
      var dry = 14 * (35 - Ta.value), Ereq = P.value - dry, Em = Math.min(emax(Ta.value, RH.value), 1000);
      var E = Math.max(0, Math.min(Ereq, Em)), stor = Ereq > 0 ? Math.max(0, Ereq - Em) : 0, rate = dTh(stor);
      var Tc = Math.min(42, 37 + rate * tm / 60), heat = B5.cl((Tc - 37) / 4, 0, 1);
      var rhLim = (ps(35) - Math.max(0, Ereq) / 133.2) / ps(Ta.value) * 100;
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 262;
      /* air : couleur selon la température, vapeur d'eau selon l'humidité */
      var hot = B5.cl((Ta.value - 20) / 25, 0, 1);
      D.rrect(c, 6, 6, W - 12, sh, 12); var bg = ctx.createLinearGradient(0, 0, 0, sh);
      bg.addColorStop(0, "rgb(" + Math.round(236 + 18 * hot) + "," + Math.round(240 - 40 * hot) + "," + Math.round(246 - 110 * hot) + ")"); bg.addColorStop(1, "#f6efe4"); ctx.fillStyle = bg; ctx.fill();
      ctx.save(); D.rrect(c, 6, 6, W - 12, sh, 12); ctx.clip();
      var nv = Math.round(RH.value / 100 * 70);
      for (i = 0; i < nv; i++){ var q = Q[i], vx = 10 + ((q.o * (W - 20) + an * 6 * (q.v + 0.3)) % (W - 20)), vy = 14 + q.u * (sh - 40); B5.circ(c, vx, vy, 2.2, "rgba(47,127,209,.35)"); }
      if (Ta.value >= 30){ D.glow(c, W - 34, 30, 50, pal.yellow, 0.4 + 0.4 * hot); B5.circ(c, W - 34, 30, 14, pal.yellow); }
      /* sol */
      ctx.fillStyle = "#d9c7a4"; ctx.fillRect(6, sh - 26, W - 12, 32);
      for (i = 0; i < 12; i++){ var gx = ((i * 47 - an * 60 * (P.value / 400)) % (W + 40) + W + 40) % (W + 40) - 20; D.line(c, gx, sh - 14, gx + 14, sh - 14, "#bba57c", 2); }
      ctx.restore();
      D.text(c, "air " + Ta.value + " °C · humidité " + RH.value + " %", 16, 22, {align: "left", size: 12, color: pal.ink, weight: 900});
      D.text(c, "• vapeur d'eau", 16, 40, {align: "left", size: 10, color: pal.blue, weight: 700});
      /* coureur */
      var fx = Math.max(84, W * 0.24), gyd = sh - 26, sp = 4 + P.value / 80, ph = an * sp;
      var skin = "rgb(" + Math.round(236 + 12 * heat) + "," + Math.round(186 - 70 * heat) + "," + Math.round(150 - 60 * heat) + ")", sk2 = "#a86a4a";
      var hip = [fx, gyd - 84], sho = [fx + 8, gyd - 150], head = [fx + 14, gyd - 172];
      function limb(a, l1, l2, a1, a2, w, col){ var kx = a[0] + Math.sin(a1) * l1, ky = a[1] + Math.cos(a1) * l1, fx2 = kx + Math.sin(a1 + a2) * l2, fy2 = ky + Math.cos(a1 + a2) * l2; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(kx, ky); ctx.lineTo(fx2, fy2); ctx.stroke(); }
      var s1 = Math.sin(ph);
      limb(hip, 42, 42, 0.6 * s1, -0.9 * Math.max(0, s1) - 0.2, 13, "#7d5a48"); limb(sho, 30, 28, -0.8 * s1, -1.3, 9, "#b07a5c");
      ctx.strokeStyle = "#2f7fd1"; ctx.lineWidth = 26; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(hip[0], hip[1]); ctx.lineTo(sho[0], sho[1]); ctx.stroke();
      limb(hip, 42, 42, -0.6 * s1, -0.9 * Math.max(0, -s1) - 0.2, 13, skin); limb(sho, 30, 28, 0.8 * s1, -1.3, 9, skin);
      ctx.strokeStyle = "#1f5fa8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(hip[0] - 12, hip[1] + 6); ctx.lineTo(hip[0] + 12, hip[1] + 6); ctx.stroke();
      B5.circ(c, head[0], head[1], 15, skin, sk2, 2);
      B5.circ(c, head[0] + 6, head[1] - 3, 1.8, "#3a2a22");
      /* chaleur produite par les muscles */
      D.glow(c, fx + 4, gyd - 110, 40 + 50 * P.value / 800, pal.red, 0.08 + 0.3 * P.value / 800);
      /* sueur : gouttes qui s'évaporent (vapeur) ou qui ruissellent */
      var nsw = Math.min(16, Math.round(Math.max(0, Ereq) / 45)), fev = Ereq > 0 ? E / Ereq : 0;
      for (i = 0; i < nsw; i++){
        var q2 = Q[i + 10], bx0 = fx - 12 + q2.u * 30, by0 = gyd - 160 + q2.v * 80, f = (q2.o + an * 0.5) % 1;
        if (i < Math.round(nsw * fev)){ ctx.globalAlpha = 1 - f; ctx.strokeStyle = "#7fb3e6"; ctx.lineWidth = 1.8; ctx.beginPath(); var wy = by0 - f * 50; ctx.moveTo(bx0, wy); ctx.quadraticCurveTo(bx0 + 5, wy - 5, bx0, wy - 10); ctx.quadraticCurveTo(bx0 - 5, wy - 15, bx0, wy - 20); ctx.stroke(); ctx.globalAlpha = 1; }
        else { var dy = by0 + f * (gyd - by0); ctx.fillStyle = "rgba(47,127,209,.85)"; ctx.beginPath(); ctx.moveTo(bx0, dy - 6); ctx.quadraticCurveTo(bx0 + 4, dy, bx0, dy + 2); ctx.quadraticCurveTo(bx0 - 4, dy, bx0, dy - 6); ctx.fill(); }
      }
      /* bilan : nécessaire / possible + température centrale */
      var bx = Math.max(fx + 70, W * 0.52), bw = W - bx - 18;
      D.panel(c, bx - 8, 52, bw + 16, 200, {shadow: false, fill: "rgba(255,255,255,.9)"});
      D.text(c, "Évaporation de sueur", bx + bw / 2, 67, {size: 11.5, color: pal.ink, weight: 900});
      function bar(y, lab, val, col){ D.text(c, lab + " " + S.fmt(Math.max(0, val), 0) + " W", bx, y, {align: "left", size: 10.5, color: col, weight: 800}); D.rrect(c, bx, y + 8, bw, 12, 6); ctx.fillStyle = "#e3e7ed"; ctx.fill(); var wv = bw * B5.cl(val / 1000, 0, 1); if (wv > 1){ D.rrect(c, bx, y + 8, Math.max(6, wv), 12, 6); ctx.fillStyle = col; ctx.fill(); } }
      bar(84, "nécessaire", Ereq, pal.red); bar(114, "possible (air)", Em, pal.teal);
      if (stor > 0){ var x1 = bx + bw * B5.cl(Em / 1000, 0, 1), x2 = bx + bw * B5.cl(Ereq / 1000, 0, 1); ctx.fillStyle = "rgba(192,50,29,.25)"; ctx.fillRect(x1, 92, Math.max(2, x2 - x1), 12); }
      D.text(c, "échelle 0–1000 W", bx + bw, 141, {align: "right", size: 9.5, color: pal.grey});
      ctx.strokeStyle = "#7fb3e6"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(bx + 4, 162); ctx.quadraticCurveTo(bx + 9, 157, bx + 4, 152); ctx.quadraticCurveTo(bx - 1, 147, bx + 4, 142 + 0); ctx.stroke();
      D.text(c, "s'évapore : refroidit", bx + 14, 155, {align: "left", size: 10, color: "#2f6fb0", weight: 800});
      ctx.fillStyle = "rgba(47,127,209,.85)"; ctx.beginPath(); ctx.moveTo(bx + 4, 168); ctx.quadraticCurveTo(bx + 9, 176, bx + 4, 179); ctx.quadraticCurveTo(bx - 1, 176, bx + 4, 168); ctx.fill();
      D.text(c, "ruisselle : inutile", bx + 14, 174, {align: "left", size: 10, color: pal.red, weight: 800});
      D.display(c, S.fmt(Tc, 1) + " °C", bx + bw / 2, 216, {w: Math.min(124, bw), h: 46, size: 18, caption: "T centrale à " + Math.round(tm) + " min", color: Tc >= 40 ? "#a31d0e" : "#13233a", screen: Tc >= 40 ? "#fbe0db" : "#e8f3ec"});
      /* ---------- courbe 1 : température centrale ---------- */
      var y1 = sh + 12; geo.y1 = y1; D.panel(c, 6, y1, W - 12, 150, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 120, y0: 36, y1: 42, xl: "t (min)", stepX: 20, stepY: 1, t: y1 + 22, b: H - (y1 + 122), l: 40, r: 16}); geo.ax1 = ax;
      D.text(c, "T centrale (°C)", 14, y1 + 11, {size: 11, color: pal.grey, align: "left"});
      ctx.fillStyle = "rgba(180,35,24,.10)"; ctx.fillRect(ax.L, ax.Y(42), ax.R - ax.L, ax.Y(40) - ax.Y(42));
      D.text(c, "coup de chaleur (≥ 40 °C)", ax.R - 6, ax.Y(41.2), {align: "right", size: 10.5, color: pal.red});
      var pts = []; for (var t = 0; t <= 120; t += 2) pts.push([t, Math.min(42, 37 + rate * t / 60)]);
      B5.poly(c, ax, pts, "rgba(98,54,196,.25)", 2); B5.poly(c, ax, pts.filter(function(p){ return p[0] <= tm; }).concat([[tm, Tc]]), pal.violet, 3);
      D.dot(c, ax.X(tm), ax.Y(Tc), 5, pal.violet);
      /* ---------- courbe 2 : évaporation possible selon l'humidité (point à glisser) ---------- */
      var y2 = y1 + 162; geo.y2 = y2; D.panel(c, 6, y2, W - 12, H - y2 - 4, {shadow: false, fill: "#fbfcfe"});
      var ax2 = D.axes(c, {x0: 10, x1: 100, y0: 0, y1: 1000, xl: "humidité (%) · glisse le point", stepX: 10, stepY: 250, t: y2 + 22, b: 34, l: 40, r: 16}); geo.ax2 = ax2;
      D.text(c, "évaporation (W)", 14, y2 + 11, {size: 11, color: pal.grey, align: "left"});
      var pe = []; for (var h = 10; h <= 100; h += 2) pe.push([h, Math.min(1000, emax(Ta.value, h))]);
      var ev = B5.cl(Ereq, 0, 1000);
      D.area(c, ax2, function(x){ return Math.min(1000, emax(Ta.value, x)); }, 10, 100, pal.teal, 0.1);
      B5.poly(c, ax2, pe, pal.teal, 2.6);
      D.line(c, ax2.L, ax2.Y(ev), ax2.R, ax2.Y(ev), pal.red, 2, [6, 4]);
      D.label(c, "nécessaire", ax2.R - 4, ax2.Y(ev) - 12, {align: "right", color: pal.red, size: 10});
      D.dot(c, ax2.X(RH.value), ax2.Y(Math.min(1000, emax(Ta.value, RH.value))), 7, stor > 0 ? pal.red : pal.green);
      var tmin = rate > 0.001 ? 3 / rate * 60 : Infinity;
      ro.set(0, S.fmt(Math.max(0, Ereq), 0) + " W"); ro.set(1, S.fmt(Em, 0) + " W"); ro.set(2, S.fmt(stor, 0) + " W"); ro.set(3, isFinite(tmin) ? S.fmt(tmin, 0) + " min" : "jamais (régulation efficace)");
      var defi = Ereq > 0 && stor === 0 && rhLim <= 100 && RH.value + 5 > rhLim;
      if (Ereq <= 0) nt.set("L'air est assez frais pour que la peau perde la chaleur sans sudation : aucun risque de surchauffe. Pour le défi, augmente l'effort ou la température.", "ok");
      else if (defi) nt.set("Défi réussi : à " + Ta.value + " °C et " + P.value + " W, la limite est vers " + S.fmt(rhLim, 0) + " % d'humidité. Au-delà, l'air ne peut plus absorber assez de vapeur et la chaleur s'accumule.", "ok");
      else if (stor > 0) nt.set("L'air ne peut absorber que " + S.fmt(Em, 0) + " W de sueur pour " + S.fmt(Ereq, 0) + " W nécessaires : " + S.fmt(stor, 0) + " W s'accumulent, soit + " + S.fmt(rate, 1) + " °C par heure. Arrêter l'effort et se mettre à l'ombre !", "warn");
      else nt.set("Sudation de " + S.fmt(Ereq / 0.675, 0) + " g/h (≈ " + S.fmt(Ereq / 0.675 / 1000, 2) + " L/h) : suffisante, mais il faut boire pour compenser." + (rhLim > 100 ? " Même à 100 % d'humidité, l'air absorberait assez : augmente l'effort pour le défi." : " Défi : monte l'humidité jusqu'à la limite."), "ok");
    });
  }
});

/* ---------- lézard et mammifère ---------- */
/* <v8 b5-c04-ectotherme> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une image de caméra thermique ; le lézard a la couleur de l'air, la souris brille ; dessous, les courbes */
var H = 620, OR = "#d9480f", VE = "#0f7a5c", BL = "#1a5fa8";
SFA.sim({
  id: "b5-c04-ectotherme", ch: "c04", tag: "Comparaison",
  titre: "Lézard (ectotherme) contre mammifère (endotherme)",
  resume: "Une souris et un lézard devant une caméra thermique : qui suit la température de l'air, et combien coûte une température constante ?",
  but: "Glisse l'anneau blanc de l'échelle de couleurs (ou un point du graphique) pour changer la température de l'air. La caméra colore chaque corps selon sa température : repère qui suit l'air et qui reste à 37 °C. Passe ensuite à l'énergie dépensée, puis mets le lézard au soleil pour voir comment il se réchauffe par son comportement.",
  aRetenir: "Un endotherme produit sa chaleur : température constante, mais forte dépense d'énergie (surtout au froid). Un ectotherme dépend de la température extérieure : très économe, mais son activité dépend du milieu. Il règle sa température par son comportement (soleil, ombre).",
  piege: "Ectotherme ne veut pas dire « sang froid » : un lézard au soleil peut avoir un corps à 35 °C. Et endotherme ne veut pas dire « plus évolué » : chaque stratégie a des coûts et des avantages. Modèle simplifié, valeurs d'exemple : la dépense de la souris au repos, sans froid ni chaud, vaut 100.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, pas = 0, G = {}, drag = "", z = {};
    var Ta = k.slider("Température de l'air", 0, 45, 1, 20, "°C", stop), sun = k.toggle("Le lézard prend un bain de soleil (+ 10 °C, 36 °C au plus)", false, stop), vue = k.seg("Courbes", [["t", "Température du corps"], ["e", "Énergie dépensée"]], "t", stop);
    var demo = D.demo(k, function(){ Ta.set(20); drive(0); }), ro = k.readouts(["Corps du lézard", "Activité du lézard", "Énergie de la souris", "Énergie du lézard"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); sun0(); } z = {libre: 1, T: +Ta.value}; }
    function sun0(){ Ta.set(Math.round(+Ta.value)); }
    /* ---- modèle ---- */
    function tbL(T, s){ return s && T < 36 ? Math.min(T + 10, 36) : T; }
    function mrM(T){ return T < 28 ? 100 * (1 + 0.07 * (28 - T)) : (T > 35 ? 100 + 10 * (T - 35) : 100); }
    function mrL(Tb){ return 15 * Math.pow(2, (Tb - 37) / 10); }
    function perf(Tb){ return Tb < 8 || Tb > 42 ? 0 : Math.exp(-Math.pow((Tb - 35) / 8, 2)); }
    function rap(v){ return v >= 9.95 ? D.fx(v, 0) : D.nz(v, 1); }
    /* ---- démo ---- */
    function drive(t){ sun.set(false); vue.set(t >= 11.2 && t < 15.4 ? "e" : "t"); z = {T: D.lerp(5, 30, D.ease(D.u(t, 15.7, 18.5))), con: D.ease(D.u(t, 3.4, 4.3)), q1: t < 3.4, q2: t < 11.2, lt: D.u(t, 11.3, 13), bal: t >= 15.6}; Ta.set(Math.round(z.T)); }
    var TI = [[0, "Caméra thermique : où est le lézard ?"],
      [3.4, [["Il est à "], ["5 °C", VE], [", comme l'air"]], ["sa chaleur vient du dehors : il est ectotherme", "chaleur venue du dehors : ectotherme"]],
      [7.3, [["La souris reste à "], ["37 °C", OR]], ["elle fabrique sa chaleur : elle est endotherme", "elle fabrique sa chaleur : endotherme"]],
      [11.2, [["Elle dépense "], ["160 fois plus", OR]], ["d'énergie que le lézard, pour rester chaude", "d'énergie, pour rester chaude"]],
      [15.4, "On réchauffe l'air"],
      [18.7, [["À 30 °C, "], ["le lézard court", VE]], ["son corps a suivi l'air : il est actif à 68 %", "son corps a suivi l'air"]],
      [23, [["Le lézard suit l'air", VE], [", pas la souris"]], ["il en prend la couleur : la caméra le perd", "il en a la couleur : on le perd"]]];
    /* ---- couleurs de la caméra, de 0 à 45 °C ---- */
    var PL = [[0, "#0a1140"], [8, "#2c1a74"], [15, "#5e1f8c"], [22, "#a02a7c"], [28, "#d8484a"], [33, "#f27c2b"], [38, "#ffc340"], [45, "#fff6cf"]];
    function pal(T){ T = D.clamp(T, 0, 45); for (var i = 1; i < PL.length; i++) if (T <= PL[i][0]) return D.mix(PL[i - 1][1], PL[i][1], (T - PL[i - 1][0]) / (PL[i][0] - PL[i - 1][0])); return PL[7][1]; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), e = G.e, A = G.A; if (!e) return; var he = Math.abs(p.x - e.x) < 30 && p.y > e.T - 16 && p.y < e.B + 16, hg = A && p.x > A.L - 12 && p.x < A.R + 14 && p.y > A.T - 12 && p.y < A.B + 20, hl = D.inBox(G.lz, p, 4);
      if (type === "move"){ c.cv.style.cursor = he ? "ns-resize" : hg ? "ew-resize" : hl ? "pointer" : "default"; return; } if (type === "up"){ drag = ""; return; }
      if (type === "down"){ drag = he ? "e" : hg ? "g" : ""; if (!drag && hl){ sun.set(!sun.value); stop(); k.redraw(); return; } } if (!drag) return;
      Ta.set(D.clamp(Math.round(drag === "e" ? e.iv(p.y) : A.ix(p.x)), 0, 45)); stop(); k.redraw(); });
    /* ---- animaux, vus de profil, tournés vers la droite ; l'origine est au sol ---- */
    function corps(x, pts, n){ var i, a = []; pts.forEach(function(q, j){ var p = pts[Math.max(0, j - 1)], r = pts[Math.min(pts.length - 1, j + 1)], L = Math.hypot(r[0] - p[0], r[1] - p[1]) || 1, nx = -(r[1] - p[1]) / L, ny = (r[0] - p[0]) / L; a[j] = [q[0] + nx * q[2] * n, q[1] + ny * q[2] * n]; a[2 * pts.length - 1 - j] = [q[0] - nx * q[2] * n, q[1] - ny * q[2] * n]; });
      x.beginPath(); var m = a.length; x.moveTo((a[m - 1][0] + a[0][0]) / 2, (a[m - 1][1] + a[0][1]) / 2); for (i = 0; i < m; i++){ var b = a[(i + 1) % m]; x.quadraticCurveTo(a[i][0], a[i][1], (a[i][0] + b[0]) / 2, (a[i][1] + b[1]) / 2); } x.closePath(); }
    function souris(x, X, Y, s, T, ext, fr){ var bord = pal(D.lerp(37, T, 0.30)), fin = pal(D.lerp(37, T, 0.62)), mi = pal(D.lerp(37, T, 0.12)), co = pal(37.5), tr = D.rgba("#1a0b2e", 0.30), i, r = 1 + 0.008 * Math.sin(T0 * 5);
      x.save(); x.translate(X + (fr ? Math.sin(T0 * 46) * 1.1 : 0), Y); x.scale(s, s); x.lineCap = "round"; x.lineJoin = "round";
      /* queue, mince et presque froide */
      var P = []; for (i = 0; i <= 24; i++){ var u = i / 24; P.push([-54 - 104 * u, -15 + 9 * u - 15 * Math.sin(u * 4.1) * u + 3 * Math.sin(T0 * 1.4 + u * 4) * u, 4.2 * (1 - u) + 0.9]); } corps(x, P, 1); x.fillStyle = D.lin(x, -54, 0, -158, 0, [[0, bord], [0.25, fin], [1, pal(D.lerp(37, T, 0.85))]]); x.fill();
      /* pattes du fond, oreille du fond */
      x.fillStyle = fin; x.beginPath(); x.ellipse(-22, -3, 15, 4, 0, 0, 6.2832); x.fill(); x.beginPath(); x.ellipse(62, -3, 9, 3.4, 0, 0, 6.2832); x.fill(); x.beginPath(); x.ellipse(74, -62, 9, 13, 0.25, 0, 6.2832); x.fill();
      /* corps d'un seul tenant */
      x.save(); x.scale(1, r); x.beginPath(); x.moveTo(108, -27); x.bezierCurveTo(104, -34, 92, -46, 76, -52); x.bezierCurveTo(60, -58, 52, -56, 40, -60); x.bezierCurveTo(14, -76, -22, -78, -44, -60); x.bezierCurveTo(-66, -42, -68, -14, -48, -5); x.bezierCurveTo(-30, 0, 20, -2, 48, -6); x.bezierCurveTo(62, -8, 78, -14, 90, -17); x.bezierCurveTo(100, -19, 108, -21, 108, -27); x.closePath();
      x.fillStyle = D.rad(x, 6, -38, 8, 92, [[0, co], [0.45, mi], [0.78, bord], [1, D.mix(bord, fin, 0.5)]]); x.fill(); x.clip(); x.fillStyle = D.rad(x, 78, -36, 2, 30, [[0, D.rgba(co, 1)], [1, D.rgba(co, 0)]]); x.fillRect(40, -70, 80, 70); x.fillStyle = D.rad(x, -30, -30, 4, 34, [[0, D.rgba(co, 0.95)], [1, D.rgba(co, 0)]]); x.fillRect(-80, -80, 90, 80);
      /* ombre du ventre, cuisse, poils */
      x.fillStyle = D.lin(x, 0, -26, 0, 0, [[0, "rgba(40,8,50,0)"], [1, "rgba(40,8,50,.34)"]]); x.fillRect(-80, -26, 200, 30); x.strokeStyle = tr; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-16, -8); x.bezierCurveTo(-8, -30, -24, -46, -44, -42); x.stroke(); x.strokeStyle = "rgba(255,255,255,.20)"; x.lineWidth = 1; for (i = 0; i < 26; i++){ var a = -56 + (i * 37) % 104, b = -64 + (i * 23) % 50; x.beginPath(); x.moveTo(a, b); x.lineTo(a - 7, b + 2.4); x.stroke(); } x.restore();
      /* pattes de devant, oreille, œil, museau, moustaches */
      x.fillStyle = D.lin(x, 0, -14, 0, 0, [[0, bord], [1, fin]]); x.beginPath(); x.moveTo(40, -14); x.quadraticCurveTo(44, -2, 40, -1); x.lineTo(60, -1); x.quadraticCurveTo(62, -5, 54, -6); x.quadraticCurveTo(54, -12, 56, -14); x.closePath(); x.fill(); x.beginPath(); x.moveTo(-44, -12); x.quadraticCurveTo(-50, -1, -40, 0); x.lineTo(-10, 0); x.quadraticCurveTo(-6, -4, -14, -6); x.quadraticCurveTo(-26, -7, -24, -14); x.closePath(); x.fill();
      x.beginPath(); x.ellipse(60, -60, 13.5, 16.5, -0.22, 0, 6.2832); x.fillStyle = D.rad(x, 61, -54, 2, 19, [[0, pal(D.lerp(37, T, 0.2))], [1, fin]]); x.fill(); x.strokeStyle = tr; x.lineWidth = 1.4; x.stroke(); x.beginPath(); x.ellipse(61, -57, 7.5, 10.5, -0.22, 0, 6.2832); x.stroke();
      D.disc(x, 87, -36, 3.4, "#240d33"); D.disc(x, 88.2, -37.2, 1.1, "#ffffff"); D.disc(x, 108, -26.5, 2.6, fin); x.strokeStyle = "rgba(255,255,255,.55)"; x.lineWidth = 0.9; [[-14, -7], [-20, 1], [-15, 9]].forEach(function(w){ x.beginPath(); x.moveTo(100, -24); x.quadraticCurveTo(100 + w[0] * 0.5, -24 + w[1] * 0.4 - 3, 100 + w[0], -22 + w[1]); x.stroke(); });
      x.restore(); }
    function lezard(x, X, Y, s, Tb, T, con, vif){ var w = pas * 6.2832, fd = pal(Tb), cl = D.shade(fd, 0.09), fo = D.shade(fd, -0.13), am = Math.min(1, vif * 1.6), i;
      function patte(hx, hy, ph, sg, col){ var a = Math.sin(w + ph), lv = Math.max(0, Math.cos(w + ph)) * 8 * am, fx = hx + sg * 9 + a * 15 * am, fy = -1.5 - lv, kx = (hx + fx) / 2 - sg * 9, ky = (hy + fy) / 2 - 3; x.strokeStyle = col; x.lineWidth = 8.4; x.beginPath(); x.moveTo(hx, hy); x.quadraticCurveTo(kx, hy + 2, kx, ky); x.stroke(); x.lineWidth = 5.6; x.beginPath(); x.moveTo(kx, ky); x.lineTo(fx, fy); x.stroke(); x.lineWidth = 2; for (i = -1; i < 3; i++){ x.beginPath(); x.moveTo(fx, fy); x.lineTo(fx + 10 - Math.abs(i) * 1.5, fy + (i - 0.6) * 2 - lv * 0.1); x.stroke(); } }
      var P = [[120, -25, 2.2], [113, -26, 7], [101, -28, 11], [88, -29, 12.2], [76, -28, 9], [60, -27, 12], [36, -26, 15.5], [8, -25, 16], [-18, -23.5, 13], [-38, -21.5, 9.6], [-64, -17.5, 7.2], [-94, -12.5, 5.2], [-124, -8.5, 3.6], [-150, -6.2, 2.3], [-172, -5, 1]].map(function(q){ var u = Math.max(0, (-18 - q[0]) / 154); return [q[0], q[1] + Math.sin(w - u * 5) * 5 * u * (0.25 + am), q[2]]; });
      x.save(); x.translate(X, Y); x.scale(s, s); x.lineCap = "round"; x.lineJoin = "round"; patte(64, -22, Math.PI, 1, fo); patte(-20, -20, 0, -1, fo); corps(x, P, 1); x.fillStyle = D.lin(x, 0, -42, 0, -8, [[0, cl], [0.55, fd], [1, fo]]); x.fill();
      x.save(); x.clip(); x.fillStyle = fo; for (i = 0; i < 30; i++) D.disc(x, 70 - i * 6.6, P[6][1] - 9 + (i % 3) * 3.4 + Math.max(0, i - 11) * 0.62, 1.9, D.rgba(D.shade(fd, -0.3), 0.55)); x.strokeStyle = D.rgba(D.shade(fd, -0.4), 0.7); x.lineWidth = 1.3; x.beginPath(); x.moveTo(121, -22.5); x.quadraticCurveTo(104, -18, 92, -20.5); x.stroke(); x.restore(); D.disc(x, 84, -27, 2.3, D.shade(fd, -0.3)); D.disc(x, 103, -32, 2.9, "#120a24"); D.disc(x, 104, -33, 0.9, "#ffffff"); patte(54, -20, 0, 1, fd); patte(-28, -19, Math.PI, -1, fd);
      if (con > 0.01){ corps(x, P.map(function(q){ return [q[0], q[1], q[2] + 2.5]; }), 1); x.globalAlpha *= con; x.strokeStyle = "#ffffff"; x.lineWidth = 1.9 / s; x.setLineDash([7 / s, 5 / s]); x.lineDashOffset = -T0 * 12; x.stroke(); }
      x.restore(); }
    /* étiquette de la caméra : croix de mesure sur le corps, lecture dans une pastille sombre */
    function lecture(x, px, py, tx, ty, nom, v, col, al){ x.save(); x.globalAlpha *= al; var t = nom + " " + v, w = D.tw(x, t, 15, 800) + 20, h = 27; x.strokeStyle = "#ffffff"; x.lineWidth = 1.6; x.beginPath(); x.moveTo(tx + w, ty); x.lineTo(px - 11, py); x.moveTo(px - 11, py); x.lineTo(px - 4, py); x.moveTo(px + 4, py); x.lineTo(px + 11, py); x.moveTo(px, py - 11); x.lineTo(px, py - 4); x.moveTo(px, py + 4); x.lineTo(px, py + 11); x.stroke(); D.rr(x, tx, ty - h / 2, w, h, 7); x.fillStyle = "rgba(8,12,30,.86)"; x.fill(); x.strokeStyle = col; x.lineWidth = 1.6; x.stroke(); D.T(x, t, tx + 10, ty + 0.5, {s: 15, w: 800, a: "left", c: "#ffffff"}); x.restore(); }
    /* question de départ : une ligne en grand, ou deux sur téléphone */
    function question(x, W, L, al){ D.card(x, 10, 10, W - 20, 72); x.save(); x.globalAlpha *= al; var s1 = 27, u = L.join(" "); if (D.tw(x, u, 24, 800) <= W - 48){ while (D.tw(x, u, s1, 800) > W - 48) s1 -= 0.5; D.T(x, u, 24, 46.5, {s: s1, w: 800, a: "left"}); } else { D.T(x, L[0], 24, 32, {s: 22, w: 800, a: "left"}); D.T(x, L[1], 24, 60, {s: 22, w: 800, a: "left"}); } x.restore(); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), T = z.libre ? +Ta.value : z.T, s0 = sun.value, tb = tbL(T, s0), pf = perf(tb), em = mrM(T), el = mrL(tb), en = vue.value === "e", i;
      if (on && t < 3.4) question(ctx, W, ["Caméra thermique :", "où est le lézard ?"], D.u(t, 0, 0.3)); else if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, en ? [["Souris "], [rap(em / el) + " fois", OR], [" plus dépensière"]] : [["Lézard "], [D.fx(tb, 0) + " °C", VE], [", souris "], ["37 °C", OR]], en ? "énergie dépensée quand l'air est à " + D.fx(T, 0) + " °C" : s0 && T < 36 ? "air à " + D.fx(T, 0) + " °C, lézard au soleil" : "air à " + D.fx(T, 0) + " °C : " + (pf < 0.2 ? tb > 42 ? "le lézard est en danger" : "le lézard est engourdi" : "le lézard est actif"));
      /* écran de la caméra */
      var y0 = 92, y1 = 378, x0 = 10, x1 = W - 10, xe = x1 - 46, gs = y0 + 146, gl = y1 - 18, aw = xe - 14 - (x0 + 8), ss = Math.min(1.34, aw / 272), sl = Math.min(1.45, aw / 298), xs = x0 + 10 + aw / 2 + 24 * ss, xl = x0 + 10 + aw / 2 + 24 * sl;
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; } D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 14); ctx.fillStyle = "#0b1020"; ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, x0 + 4, y0 + 4, x1 - x0 - 8, y1 - y0 - 8, 11); ctx.clip();
        var f = pal(T), so = D.shade(f, -0.16), sc = D.shade(f, 0.07); ctx.fillStyle = f; ctx.fillRect(x0, y0, W, y1 - y0); ctx.fillStyle = D.rad(ctx, W * 0.42, (y0 + y1) / 2, 60, W * 0.75, [[0, "rgba(255,255,255,.05)"], [1, "rgba(0,0,0,.16)"]]); ctx.fillRect(x0, y0, W, y1 - y0);
        /* soleil sur la pierre du lézard */
        if (s0 && T < 36){ ctx.fillStyle = D.lin(ctx, xe, gs + 10, xl, gl, [[0, "rgba(255,226,140,.55)"], [1, "rgba(255,226,140,.10)"]]); ctx.beginPath(); ctx.moveTo(xe - 30, gs + 10); ctx.lineTo(xe + 4, gs + 10); ctx.lineTo(xl + 120 * sl, gl); ctx.lineTo(xl - 90 * sl, gl); ctx.fill(); }
        /* deux pierres plates */
        [[gs, 0], [gl, 1]].forEach(function(q){ var g = q[0], ch = q[1] && s0 && T < 36, e0 = x0 + 4, e1 = xe - 6; ctx.beginPath(); ctx.moveTo(e0, g - 2); ctx.lineTo(e1 - 8, g - 2); ctx.quadraticCurveTo(e1, g, e1 - 3, g + 9); ctx.lineTo(e1 - 14, g + 15); ctx.lineTo(e0, g + 15); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, g - 2, 0, g + 15, [[0, ch ? pal(Math.min(45, T + 14)) : sc], [0.35, so], [1, D.shade(f, -0.34)]]); ctx.fill(); ctx.save(); ctx.clip(); ctx.strokeStyle = "rgba(0,0,0,.22)"; ctx.lineWidth = 1.5; for (i = 0; i < 12; i++){ var a = e0 + ((i * 53 - (q[1] ? pas * 62 * sl : 0)) % 636 + 636) % 636 - 20; ctx.beginPath(); ctx.moveTo(a, g + 3 + (i * 7) % 9); ctx.lineTo(a + 14 + (i * 5) % 12, g + 2.4 + (i * 7) % 9); ctx.stroke(); } ctx.restore(); });
        souris(ctx, xs, gs, ss, T, 0, T < 14); lezard(ctx, xl, gl, sl, tb, T, on ? z.con || 0 : 0.55, pf); G.lz = [xl - 172 * sl, gl - 50 * sl, xl + 122 * sl, gl + 6];
        /* lectures */
        var ql = on && z.q1; lecture(ctx, xs - 4 * ss, gs - 40 * ss, x0 + 14, gs - 62 * ss - (mob ? 14 : 4), "souris", "37 °C", "#ff9a5c", 1); lecture(ctx, xl + 8 * sl, gl - 25 * sl, x0 + 14, gl - 62 * sl - (mob ? 8 : 0), "lézard", ql ? "?" : D.fx(tb, 0) + " °C", "#5fe0ac", on && ql ? 0 : on ? z.con : 1); if (ql) lecture2(ctx, x0 + 14, gl - 62 * sl - (mob ? 8 : 0));
        D.T(ctx, "air " + D.fx(T, 0) + " °C", x0 + 16, y0 + 22, {s: 16, w: 800, a: "left", c: "#ffffff", halo: "rgba(8,12,30,.55)", hw: 3});
        ctx.restore();
        /* échelle de couleurs, à la fois thermomètre et poignée */
        var eT = y0 + 36, eB = y1 - 20, yv = function(v){ return eB - v / 45 * (eB - eT); }, st = PL.map(function(q){ return [q[0] / 45, q[1]]; }); G.e = {x: xe + 8, T: eT, B: eB, iv: function(y){ return (eB - y) / (eB - eT) * 45; }}; ctx.fillStyle = "#0b1020"; ctx.fillRect(xe - 6, y0 + 4, x1 - xe + 2, y1 - y0 - 8); D.rr(ctx, xe, eT - 4, 15, eB - eT + 8, 7); ctx.fillStyle = D.lin(ctx, 0, eB, 0, eT, st); ctx.fill(); [0, 15, 30, 45].forEach(function(v){ D.T(ctx, "" + v, xe + 21, yv(v), {s: 13, w: 700, a: "left", c: "#d5deee"}); }); D.T(ctx, "°C", xe + 21, eT - 18, {s: 12.5, w: 700, a: "left", c: "#9fb0c6"});
        /* repères des deux corps */
        function rep(v, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(xe - 1, yv(v)); ctx.lineTo(xe - 11, yv(v) - 6); ctx.lineTo(xe - 11, yv(v) + 6); ctx.fill(); } rep(37, "#ff9a5c"); if (!ql) rep(tb, "#5fe0ac"); if (!on) D.appel(ctx, xe + 7.5, yv(T), 10, "#ffffff", T0); ctx.beginPath(); ctx.arc(xe + 7.5, yv(T), 9.5, 0, 6.2832); ctx.fillStyle = f; ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.2; ctx.stroke(); });
      /* ---- courbes ---- */
      var yc = 390; D.card(ctx, 10, yc, W - 20, H - yc - 12); var P = {L: 56, R: W - 30, T: yc + 40, B: H - 62, x0: 0, x1: 45, y0: 0, y1: en ? 300 : 45, xt: [0, 15, 30, 45].map(function(v){ return [v, null]; }), yt: (en ? [0, 100, 200, 300] : [0, 15, 30, 45]).map(function(v){ return [v, null]; })}, A = G.A = D.plot(ctx, P);
      P.xt.forEach(function(q){ D.T(ctx, "" + q[0], A.X(q[0]), A.B + 13, {s: 13.5, w: 600, c: D.MUT}); }); P.yt.forEach(function(q){ D.T(ctx, "" + q[0], A.L - 9, A.Y(q[0]), {s: 13.5, w: 600, c: D.MUT, a: "right"}); });
      D.T(ctx, en ? "énergie dépensée" : "température du corps (°C)", 24, yc + 19, {s: 14, w: 800, c: D.INK, a: "left"}); D.T(ctx, "température de l'air (°C)", A.R + 6, A.B + 33, {s: 14, w: 700, c: BL, a: "right"});
      function trace(fn, a, b, col){ if (b - a < 0.05) return; var L = [], v; for (v = a; v < b; v += 0.5) L.push([A.X(v), A.Y(fn(v))]); L.push([A.X(b), A.Y(fn(b))]); D.line(ctx, L, col, 3.2); }
      var fS = en ? mrM : function(){ return 37; }, fL = en ? function(v){ return mrL(tbL(v, s0)); } : function(v){ return tbL(v, s0); }, a0 = on && !en ? 5 : 0, b0 = on ? en ? 45 * z.lt : T : 45; if (on && en) b0 = Math.max(b0, 0); trace(fS, a0, b0, OR); trace(fL, a0, b0, VE);
      D.line(ctx, [[A.X(T), A.T], [A.X(T), A.B]], BL, 1.6, [5, 4]); var ys = A.Y(fS(T)), yl = A.Y(fL(T)), xa = A.X(T);
      if (!on || en && z.lt > 0.95 || !en && T > 29.9){ if (en){ D.T(ctx, "souris", A.X(20) + 6, A.Y(mrM(20)) - 13, {s: 14, w: 800, c: OR, a: "left", halo: true}); D.T(ctx, "lézard", A.X(30), A.Y(mrL(30)) - 14, {s: 14, w: 800, c: VE, halo: true}); } else { D.T(ctx, "souris", A.X(9), A.Y(37) - 12, {s: 14, w: 800, c: OR, halo: true}); var vl = Math.abs(T - 20) < 8 ? 30 : 17; if (s0) vl = Math.abs(T - 31) < 9 ? 10 : 29; D.T(ctx, "lézard", A.X(vl) + 10, A.Y(tbL(vl, s0)) + 15, {s: 14, w: 800, c: VE, a: "left", halo: true}); } }
      else if (!en){ D.T(ctx, "souris", xa + 12, ys, {s: 14, w: 800, c: OR, a: "left", halo: true}); if (!z.q1 && T < 6) D.T(ctx, "lézard", xa + 12, yl - 4, {s: 14, w: 800, c: VE, a: "left", halo: true}); }
      if (en && (!on || z.lt > 0.5) && ys < yl - 50){ var xb = xa + (T > 36 ? -12 : 13); D.arrow(ctx, xb, yl - 7, xb, ys + 8, D.INK, 2, 8); D.T(ctx, "× " + rap(em / el), xb + (T > 36 ? -8 : 8), T > 36 ? A.Y(64) : yl - 34, {s: 15, w: 800, c: D.INK, a: T > 36 ? "right" : "left", halo: true}); }
      D.dot(ctx, xa, ys, OR, 6.5); if (!(on && z.q1)) D.dot(ctx, xa, yl, VE, 6.5); V.end();
      /* cases et note */
      ro.set(0, on && z.q1 ? "?" : D.fx(tb, 0) + " °C"); ro.set(1, on && z.q1 ? "?" : D.fx(pf * 100, 0) + " %"); ro.set(2, on && z.q2 ? "?" : D.fx(em, 0)); ro.set(3, on && z.q2 ? "?" : D.fx(el, 1));
      if (on) nt("Chaque couleur donne une température. Les deux animaux sont devant la même caméra, dans le même air. Énergie : 100 = souris au repos, ni chaud ni froid (valeurs d'exemple).");
      else if (tb > 42) nt("Au-dessus de 42 °C, le lézard est en danger (température critique) : il doit chercher l'ombre.", "warn");
      else if (pf < 0.2) nt("Trop froid pour être actif (" + D.fx(pf * 100, 0) + " % de ses performances) : le lézard est engourdi. La souris reste active mais dépense " + rap(em / el) + " fois plus d'énergie." + (s0 ? "" : " Touche le lézard pour le mettre au soleil."), "warn");
      else nt("Le lézard est actif à " + D.fx(pf * 100, 0) + " % de ses performances, et la souris dépense " + rap(em / el) + " fois plus d'énergie que lui.", "ok"); }
    function lecture2(x, tx, ty){ var t = "lézard ?", w = D.tw(x, t, 15, 800) + 20; D.rr(x, tx, ty - 13.5, w, 27, 7); x.fillStyle = "rgba(8,12,30,.86)"; x.fill(); x.strokeStyle = "#5fe0ac"; x.lineWidth = 1.6; x.stroke(); D.T(x, t, tx + 10, ty + 0.5, {s: 15, w: 800, a: "left", c: "#ffffff"}); }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } pas += dt * 1.7 * perf(tbL(z.libre ? +Ta.value : z.T || 5, sun.value)); render(); }).play();
  }
});
})();
/* </v8 b5-c04-ectotherme> */

/* ---------- fièvre ---------- */
/* <v8 b5-c04-fievre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : consigne − corps = écart ; la tête en coupe (hypothalamus), la peau et le muscle qui répondent, la courbe de la journée */
var M = D.M, H = 620;
SFA.sim({
  id: "b5-c04-fievre", ch: "c04", tag: "Original",
  titre: "La fièvre : l'hypothalamus remonte la consigne",
  resume: "38,5 °C et tu grelottes : l'infection a remonté la consigne de l'hypothalamus. Suis l'écart consigne − corps heure par heure.",
  but: "Une infection libère des pyrogènes de la 2e à la 14e heure. Glisse le point bleu de la courbe pour changer d'heure : l'écart entre la consigne et le corps décide des frissons ou de la sueur. Glisse aussi le comprimé (antipyrétique) sous le graphique et compare à la journée sans comprimé.",
  aRetenir: "Dans la fièvre, la consigne de l'hypothalamus est relevée : le corps se comporte comme s'il avait froid (frissons, vasoconstriction) jusqu'à atteindre la nouvelle consigne. Quand la consigne revient à 37 °C, il se comporte comme s'il avait chaud (sueurs, vasodilatation). La thermorégulation fonctionne toujours : c'est la consigne qui change.",
  piege: "La fièvre n'est pas un dérèglement de la thermorégulation (contrairement au coup de chaleur) et n'est pas « la maladie » : c'est une réponse. Un antipyrétique abaisse la consigne, il ne soigne pas l'infection. Modèle simplifié, valeurs d'exemple (effet de l'antipyrétique : 4 h).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.4, T0 = 0, G = {}, drag = 0, tm = 3, play = false, z = {};
    var lev = k.slider("Quantité de pyrogènes", 0, 100, 5, 80, "%", stop), anti = k.toggle("Comprimé antipyrétique (effet 4 h)", true, stop), ta = k.slider("Heure de prise du comprimé", 0, 20, 0.5, 8, "h", stop);
    k.button("Lecture / pause de la journée", function(){ var d = demo.on; stop(); play = d ? true : !play; if (play && (d || tm >= 24)) tm = 0; }, true);
    var demo = D.demo(k, function(){ lev.set(80); anti.set(true); ta.set(8); play = false; drive(0); }), ro = k.readouts(["Consigne à cet instant", "Température du corps", "Ce que fait le corps", "Maximum · temps au-dessus de 39 °C"]), nt = D.note(k);
    function stop(){ demo.stop(); play = false; z = {c: 1}; }
    /* ---- modèle : le corps rejoint la consigne, au plus + 1,5 et − 1 °C par heure ---- */
    var memo = {};
    function run(an){ var q = [an, lev.value, ta.value].join(); if (memo[q]) return memo[q]; var T = 37, dt = 1 / 600, P = [], C = [], mx = 37, ab = 0, i, t, s; for (i = 0; i <= 14400; i++){ t = i * dt; s = 37 + (t >= 2 - 1e-9 && t < 14 - 1e-9 ? 3.5 * lev.value / 100 : 0); if (an && t >= ta.value - 1e-9 && t < ta.value + 4 - 1e-9) s = 37; if (i % 10 === 0){ P.push(T); C.push(s); } T += D.clamp(0.9 * (s - T), -1, 1.5) * dt; if (T > mx) mx = T; if (T > 39) ab += dt; } if (Object.keys(memo).length > 30) memo = {}; return (memo[q] = {T: P, C: C, mx: mx, ab: ab}); }
    function pyro(t){ return t >= 2 && t < 14 ? lev.value / 100 : 0; }
    /* ---- démo ---- */
    function drive(t){ tm = t < 11.4 ? 3 : t < 17.3 ? D.lerp(3, 7.9, D.ease(D.u(t, 11.6, 13.9))) : t < 21.6 ? D.lerp(8.1, 11.95, D.u(t, 18.6, 21.5)) : D.lerp(12.05, 12.7, D.ease(D.u(t, 21.7, 22.4))); z = {c: D.ease(D.u(t, 3.5, 4.5)), q: t < 3.4, e: t >= 7.4, pi: t >= 17.3}; }
    var TI = [[0, "Tu brûles et tu grelottes : pourquoi ?"],
      [3.4, [["Ton thermostat est monté à "], ["39,8 °C", "VE"]], ["l'infection libère des pyrogènes, qui agissent sur l'hypothalamus", "l'infection agit sur l'hypothalamus"]],
      [7.4, [["Il manque "], ["1,3 °C", "OR"], [" : tu as froid"]], ["les frissons produisent de la chaleur, la peau pâle en garde", "les frissons chauffent le corps"]],
      [11.4, "Quelques heures passent"],
      [14, [["Écart nul", "OR"], [" : plus de frissons"]], ["le corps est à 39,8 °C, comme la consigne", "le corps est à 39,8 °C"]],
      [17.3, "Un comprimé baisse la consigne", ["le corps est trop chaud pour elle : tu transpires", "trop chaud pour elle : tu transpires"]],
      [22, [["Grelotter, c'est rejoindre la "], ["consigne", "VE"]], ["le thermostat marche toujours, mais réglé plus haut", "le thermostat est réglé plus haut"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var hp = anti.value && Math.abs(p.x - A.X(+ta.value)) < 30 && Math.abs(p.y - G.yp) < 17, hg = p.x > A.L - 14 && p.x < A.R + 16 && p.y > A.T - 12 && p.y < A.B + 12;
      if (type === "move"){ c.cv.style.cursor = hp || hg ? "ew-resize" : "default"; return; } if (type === "up"){ drag = 0; return; } if (type === "down"){ drag = hp ? 2 : hg ? 1 : 0; if (drag) stop(); } if (!drag) return;
      if (drag === 2) ta.set(D.clamp(Math.round(A.ix(p.x) * 2) / 2, 0, 20)); else tm = D.clamp(A.ix(p.x), 0, 24); k.redraw(); });
    /* ---- tête en coupe, de profil ; 1 unité = s pixels, hauteur 122 ---- */
    function trait(ctx, fn, col, w, fond){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); fn(ctx); if (fond){ ctx.fillStyle = M.col(ctx, fond); ctx.fill(); } if (col){ ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = w; ctx.lineJoin = ctx.lineCap = "round"; ctx.stroke(); } ctx.restore(); }); }
    function tete(ctx, X, Y, s, al){ ctx.save(); ctx.translate(X, Y); ctx.scale(s, s); var e = 1 / s, i;
      trait(ctx, function(x){ x.moveTo(16, 122); x.bezierCurveTo(20, 104, 14, 94, 7, 80); x.bezierCurveTo(-6, 52, 2, 13, 42, 4); x.bezierCurveTo(66, 0, 84, 13, 86, 33); x.bezierCurveTo(87, 42, 84, 45, 86, 50); x.bezierCurveTo(89, 58, 97, 65, 97, 69); x.bezierCurveTo(97, 73, 90, 72, 89, 75); x.bezierCurveTo(90, 78, 93, 79, 90, 82); x.lineTo(85, 83); x.bezierCurveTo(91, 84, 91, 88, 88, 90); x.bezierCurveTo(86, 93, 90, 96, 87, 101); x.bezierCurveTo(83, 107, 72, 106, 62, 103); x.bezierCurveTo(58, 108, 58, 114, 61, 122); }, "EN", 2.1 * e);
      /* œil, oreille */
      trait(ctx, function(x){ x.moveTo(72, 49); x.quadraticCurveTo(76, 45, 82, 48); x.moveTo(74, 50.5); x.quadraticCurveTo(78, 52, 81, 50); x.moveTo(70, 42); x.quadraticCurveTo(76, 38, 83, 42); }, "EN", 1.5 * e);
      /* cerveau : hémisphère et ses sillons, cervelet, tronc cérébral et moelle */
      trait(ctx, function(x){ x.moveTo(20, 56); x.bezierCurveTo(6, 52, 6, 28, 20, 20); x.bezierCurveTo(28, 9, 50, 6, 62, 14); x.bezierCurveTo(76, 17, 82, 32, 74, 41); x.bezierCurveTo(70, 48, 60, 46, 56, 51); x.bezierCurveTo(48, 54, 40, 50, 34, 55); x.bezierCurveTo(30, 58, 24, 58, 20, 56); x.closePath(); }, "EN", 1.5 * e, M.pale(ctx, "GR", 0.86));
      trait(ctx, function(x){ x.moveTo(24, 20); x.bezierCurveTo(30, 24, 26, 30, 32, 33); x.moveTo(38, 11); x.bezierCurveTo(36, 18, 44, 20, 41, 28); x.moveTo(52, 10); x.bezierCurveTo(50, 17, 58, 19, 55, 26); x.moveTo(66, 17); x.bezierCurveTo(62, 22, 69, 26, 66, 32); x.moveTo(11, 38); x.bezierCurveTo(18, 36, 20, 42, 26, 40); x.moveTo(28, 46); x.bezierCurveTo(36, 40, 46, 44, 58, 38); x.moveTo(16, 50); x.quadraticCurveTo(21, 47, 24, 51); }, "GR", 1.1 * e);
      trait(ctx, function(x){ x.ellipse(24, 66, 12.5, 9, 0.2, 0, 6.2832); }, "EN", 1.4 * e, M.pale(ctx, "GR", 0.86)); trait(ctx, function(x){ for (i = 0; i < 4; i++){ x.moveTo(14 + i * 1.2, 62 + i * 3); x.quadraticCurveTo(24, 62.5 + i * 3.4, 33 - i, 65 + i * 2.6); } }, "GR", 0.9 * e);
      trait(ctx, function(x){ x.moveTo(40, 54); x.bezierCurveTo(40, 66, 36, 74, 35, 86); x.lineTo(35, 122); x.moveTo(43, 122); x.lineTo(43, 88); x.bezierCurveTo(44, 78, 50, 70, 49, 60); }, "EN", 1.4 * e);
      ctx.restore(); }
    /* goutte de sueur */
    function goutte(ctx, x, y, r, col){ trait(ctx, function(u){ u.moveTo(x, y - r * 1.7); u.quadraticCurveTo(x + r * 1.25, y + r * 0.2, x, y + r); u.quadraticCurveTo(x - r * 1.25, y + r * 0.2, x, y - r * 1.7); }, col, 1.3, M.pale(ctx, col, 0.7)); }
    /* point d'une ligne brisée, u de 0 à 1 */
    function sur(L, u){ var i, t = 0, d = []; for (i = 1; i < L.length; i++){ d[i] = Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); t += d[i]; } u *= t; for (i = 1; i < L.length; i++){ if (u <= d[i] || i === L.length - 1) return [D.lerp(L[i - 1][0], L[i][0], Math.min(1, u / d[i])), D.lerp(L[i - 1][1], L[i][1], Math.min(1, u / d[i]))]; u -= d[i]; } }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, R = run(anti.value), R1 = run(false), id = D.clamp(Math.round(tm * 60), 0, 1440), Tn = R.T[id], cv = R.C[id], Sn = on ? D.lerp(37, cv, t < 11 ? z.c : 1) : cv, ec = cv - Tn, froid = ec > 0.3, chaud = ec < -0.3, act = D.clamp(Math.abs(ec) / 1.5, 0, 1), py = pyro(tm), i, f1 = function(v){ return D.fx(Math.abs(v) < 0.05 ? 0 : v, 1); };
      ctx.save(); ctx.translate(-V.ox, 0); M.page(ctx, c.W / V.sc, H + 2); ctx.restore();
      if (on && t < 3.4){ var q1 = TI[0][1], sq = 29; if (M.w(ctx, q1, 24, "b") <= W - 40){ while (M.w(ctx, q1, sq, "b") > W - 40) sq -= 0.5; M.T(ctx, q1, 20, 40, {s: sq, st: "b"}); } else { M.T(ctx, "Tu brûles et tu grelottes :", 20, 30, {s: 24, st: "b", mx: W - 40}); M.T(ctx, "pourquoi ?", 20, 60, {s: 24, st: "b"}); } }
      else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else if (froid) M.head(ctx, W, [["Il manque "], [f1(ec) + " °C", "OR"], [" : tu as froid"]], ["les frissons et la peau pâle font monter la température", "frissons et peau pâle : ça monte"]);
      else if (chaud) M.head(ctx, W, [["Trop chaud de "], [f1(-ec) + " °C", "OR"]], ["la sueur et les vaisseaux ouverts font baisser la température", "sueur et vaisseaux ouverts : ça baisse"]);
      else M.head(ctx, W, [["Écart nul", "OR"], [" : ni frissons ni sueur"]], ["le corps est à " + f1(Tn) + " °C, comme la consigne", "le corps est à " + f1(Tn) + " °C"]);
      /* équation : consigne − corps = écart, les noms dessous */
      var s = mob ? 31 : 39, tot, xx, E = [[on && z.q ? "?" : f1(Sn), "VE", "consigne"], ["−", "EN"], [f1(Tn), "BL", "corps"], ["=", "EN"], [on && !z.e ? "?" : f1(ec) + " °C", "OR", "écart"]], g = s * 0.36, ws = E.map(function(e){ return Math.max(M.w(ctx, e[0], s), e[2] ? M.w(ctx, e[2], 16, "i") : 0, e[2] ? s * 1.7 : 0); }); tot = ws.reduce(function(a, b){ return a + b; }, 0); if (tot + g * 4 > W - 34) g = Math.max(3, (W - 34 - tot) / 4); xx = (W - tot - g * 4) / 2;
      E.forEach(function(e, j){ var m = xx + ws[j] / 2; M.T(ctx, e[0], m, 112, {s: s, c: e[1], a: "center"}); if (e[2]) M.T(ctx, e[2], m, 142, {s: 16, st: "i", c: e[1], a: "center"}); xx += ws[j] + g; });
      /* tête : elle tremble quand le corps a froid */
      var u = mob ? 1.42 : 1.5, X0 = mob ? 18 : Math.max(30, W * 0.5 - 250), Y0 = 166, tr = froid ? act : 0, jx = Math.sin(T0 * 44) * 1.3 * tr, jy = Math.cos(T0 * 37) * 0.7 * tr, hx = X0 + jx + 50 * u, hy = Y0 + jy + 53 * u; ctx.save(); ctx.beginPath(); ctx.rect(0, 150, W, Y0 + 121 * u - 150); ctx.clip(); tete(ctx, X0 + jx, Y0 + jy, u);
      /* pyrogènes : ils montent par le sang jusqu'à l'hypothalamus */
      var np = Math.round(py * 9); for (i = 0; i < np; i++){ var w = (i / np + T0 * 0.17) % 1, xp = X0 + (53 + 1.6 * Math.sin(w * 9 + i)) * u, yp = D.lerp(Y0 + 121 * u, hy + 6 * u, w); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= Math.min(1, (1 - w) * 6); ctx.fillStyle = M.col(ctx, "EN"); ctx.translate(xp, yp); ctx.rotate(T0 + i); ctx.beginPath(); ctx.moveTo(0, -4.4); ctx.lineTo(4, 2.8); ctx.lineTo(-4, 2.8); ctx.closePath(); ctx.fill(); ctx.restore(); }); }
      ctx.restore();
      /* ordres nerveux : de l'hypothalamus à la moelle, puis à la peau et au muscle */
      var xe = mob ? X0 + 97 * u + 22 : X0 + 97 * u + 70, xf = W - (mob ? 18 : Math.max(30, W * 0.5 - 250)), ye = Y0 + 117 * u, ys = 222, ym = 306, xn = xe - (mob ? 12 : 30), my = X0 + jx + 39 * u, N1 = [[hx, hy], [X0 + 43 * u, Y0 + 70 * u], [my, Y0 + 86 * u], [my, ye], [xn, ye], [xn, ym], [xe - 1, ym]], N2 = N1.slice(0, 5).concat([[xn, ys + 2], [xe - 1, ys + 2]]), ac = act > 0.2 && (!on || z.e || t >= 11.4 || t < 3.4);
      M.line(ctx, N1, ac ? "OR" : "CL", 1.6); M.line(ctx, N2.slice(5), ac ? "OR" : "CL", 1.6); M.line(ctx, [[xn, ym], [xn, ys + 2]], ac ? "OR" : "CL", 1.6); M.fl(ctx, xe - 9, ym, xe - 1, ym, ac ? "OR" : "CL", 1.6, 8); M.fl(ctx, xe - 9, ys + 2, xe - 1, ys + 2, ac ? "OR" : "CL", 1.6, 8);
      if (ac) [N1, N2].forEach(function(L, j){ for (i = 0; i < 4; i++){ var p = sur(L, (i / 4 + j / 8 + T0 * 0.28) % 1); M.pt(ctx, p[0], p[1], "OR", 2.6); } });
      M.pt(ctx, hx, hy, "VE", 6.5); M.cercle(ctx, hx, hy, 10.5 + Math.sin(T0 * 3), "VE", 1.3);
      var lx = mob ? X0 + 66 * u : X0 + 88 * u; M.line(ctx, [[hx + 9, hy - 8], [X0 + 90 * u, 172], [X0 + 95 * u, 172]], "VE", 1.3); M.T(ctx, mob ? "hypothalamus" : "hypothalamus (thermostat)", X0 + 97 * u + 2, 172, {s: 16, st: "i", c: "VE", mx: W - X0 - 97 * u - 16});
      /* la peau en coupe : surface, vaisseau qui se serre ou s'ouvre, gouttes */
      var lw = xf - xe, rv = D.lerp(6, chaud ? 11 : 2.2, froid || chaud ? act : 0), yv = ys + 16, es = ac ? "OR" : "GR";
      M.line(ctx, [[xe, ys], [xf, ys]], "EN", 2); trait(ctx, function(x){ x.moveTo(xe, yv - 7); for (i = 0; i <= 30; i++){ var a = i / 30; x[i ? "lineTo" : "moveTo"](xe + a * lw, yv + 3 * Math.sin(a * 7) - (a < 0.14 || a > 0.86 ? Math.max(rv, 6) : rv)); } for (i = 30; i >= 0; i--){ a = i / 30; x.lineTo(xe + a * lw, yv + 3 * Math.sin(a * 7) + (a < 0.14 || a > 0.86 ? Math.max(rv, 6) : rv)); } x.closePath(); }, "EN", 1.5, M.pale(ctx, "OR", 0.72));
      for (i = 0; i < 9; i++){ var b = (i / 9 + T0 * (0.06 + 0.014 * rv)) % 1; M.pt(ctx, xe + 5 + b * (lw - 10), yv + 3 * Math.sin(b * 7) + (rv > 6 ? (i % 3 - 1) * 4 : 0), "OR", rv < 4 ? 1.2 : 2.4); }
      if (chaud) for (i = 0; i < 6; i++) goutte(ctx, xe + lw * (0.1 + 0.16 * i), ys - 8 - 3 * Math.sin(T0 * 2 + i * 1.7) * 0.6, 4 + 1.4 * ((i * 0.618) % 1) * act, "OR");
      M.T(ctx, chaud ? (mob ? "la peau transpire" : "vaisseaux ouverts, sueur") : froid ? (mob ? "la peau pâlit" : "vaisseaux serrés, peau pâle") : "vaisseaux de la peau", (xe + xf) / 2, yv + 26, {s: 15, st: "i", a: "center", mx: lw + 14});
      /* le muscle : il tremble */
      var jm = froid ? Math.sin(T0 * 50) * 1.8 * act : 0, am = 15 + (froid ? 2.5 * Math.abs(Math.sin(T0 * 25)) * act : 0); trait(ctx, function(x){ x.moveTo(xe + 3, ym + jm - 2.5); x.bezierCurveTo(xe + lw * 0.22, ym + jm - 4, xe + lw * 0.24, ym + jm - am, xe + lw * 0.5, ym + jm - am); x.bezierCurveTo(xe + lw * 0.76, ym + jm - am, xe + lw * 0.78, ym + jm - 4, xf - 2, ym + jm - 2.5); x.lineTo(xf - 2, ym + jm + 2.5); x.bezierCurveTo(xe + lw * 0.78, ym + jm + 4, xe + lw * 0.76, ym + jm + am, xe + lw * 0.5, ym + jm + am); x.bezierCurveTo(xe + lw * 0.24, ym + jm + am, xe + lw * 0.22, ym + jm + 4, xe + 3, ym + jm + 2.5); x.closePath(); }, "EN", 1.5, froid ? M.pale(ctx, "OR", 0.72) : M.pale(ctx, "GR", 0.86));
      [-0.55, -0.2, 0.2, 0.55].forEach(function(v){ trait(ctx, function(x){ x.moveTo(xe + lw * 0.27, ym + jm + v * am * 0.62); x.quadraticCurveTo(xe + lw * 0.5, ym + jm + v * am * 1.35, xe + lw * 0.73, ym + jm + v * am * 0.62); }, "GR", 1); });
      if (froid) [-1, 1].forEach(function(sg){ trait(ctx, function(x){ for (i = 0; i < 7; i++) x[i ? "lineTo" : "moveTo"](xe + lw * (0.32 + 0.06 * i), ym + sg * 24 + (i % 2 ? 3 : -3)); }, "OR", 1.5); });
      M.T(ctx, froid ? "le muscle frissonne" : "muscle au repos", (xe + xf) / 2, ym + 38, {s: 15, st: "i", a: "center", mx: lw + 14});
      /* ---- courbe de la journée ---- */
      var A = G.A = M.axes(ctx, {L: 46, R: W - 34, T: 384, B: 554, x0: 0, x1: 24, y0: 36.5, y1: 41.5, quad: true, xt: (mob ? [0, 4, 8, 12, 16] : [0, 4, 8, 12, 16, 20]).map(function(v){ return [v, "" + v]; }), yt: [37, 38, 39, 40].map(function(v){ return [v, "" + v]; }), nx: "heures", nxb: true, s: 14.5}), lim = on ? id : 1440;
      M.T(ctx, mob ? "température (°C)" : "température (°C) au fil de la journée", 20, 364, {s: 15, c: "GR"});
      var yb = A.T + 2; if (lev.value > 0){ M.line(ctx, [[A.X(2), yb], [A.X(14), yb]], "EN", 1.3); M.line(ctx, [[A.X(2), yb - 4], [A.X(2), yb + 4]], "EN", 1.3); M.line(ctx, [[A.X(14), yb - 4], [A.X(14), yb + 4]], "EN", 1.3); var xy = A.X(14) + 13; D.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, "EN"); ctx.beginPath(); ctx.moveTo(xy, yb - 4.5); ctx.lineTo(xy + 4.2, yb + 3); ctx.lineTo(xy - 4.2, yb + 3); ctx.fill(); }); M.T(ctx, "pyrogènes", xy + 8, yb, {s: 14.5, st: "i"}); }
      function courbe(P, a, b, col, w, dash){ var L = [], j, pv = null; for (j = a; j <= b; j++){ if (pv !== null && Math.abs(P[j] - pv) > 0.1) L.push([A.X(j / 60), A.Y(pv)], [A.X(j / 60), A.Y(P[j])]); else if (j % 6 === 0 || j === a || j === b) L.push([A.X(j / 60), A.Y(P[j])]); pv = P[j]; } if (L.length > 1) M.line(ctx, L, col, w, dash); }
      if (!on && anti.value && lev.value > 0) { courbe(R1.T, 0, 1440, "GR", 1.5, [3, 4]); if (lev.value >= 50 && +ta.value < 14) M.T(ctx, "sans comprimé", A.X(15.8), A.Y(37 + 3.5 * lev.value / 100 * 0.66), {s: 14.5, st: "i", c: "GR", mx: A.X(24) + 14 - A.X(15.8)}); }
      /* consigne : elle saute d'une valeur à l'autre ; en démo elle se révèle à 3,4 s */
      if (on && t < 11.4){ if (!z.q){ var yc0 = A.Y(Sn), xa = A.X(2); M.line(ctx, [[A.X(0), A.Y(37)], [xa, A.Y(37)], [xa, yc0], [A.X(3), yc0]], "VE", 2.2); } } else courbe(R.C, 0, lim, "VE", 2.2);
      if (!on) courbe(R.T, id, 1440, M.pale(ctx, "BL", 0.55), 2.6); courbe(R.T, 0, id, "BL", 3);
      if (on ? t >= 3.4 : 1){ var yC = A.Y(on && t < 11 ? Sn : cv); if (on) M.T(ctx, "consigne", A.X(tm) + 11, yC + (ec < -0.3 || ec > 0.9 ? 0 : -14), {s: 15.5, st: "i", c: "VE"}); else if (lev.value >= 20 && !(anti.value && ta.value < 1.5)) { var xc = A.X(Math.min(anti.value && ta.value > 2 ? ta.value : 14, 14)), xl = Math.max(A.X(2) + 30, (A.X(2) + xc) / 2); if (Math.abs(A.X(tm) - xl) > 44 || Math.abs(A.Y(Tn) - A.Y(37 + 3.5 * lev.value / 100)) > 18) M.T(ctx, "consigne", xl, A.Y(37 + 3.5 * lev.value / 100) - 12, {s: 15, st: "i", c: "VE", a: "center"}); } }
      if (on) M.T(ctx, "corps", A.X(tm) + 11, A.Y(Tn) + (ec < -0.9 ? 6 : ec < -0.3 ? -12 : ec < 0.3 ? 15 : 6), {s: 15.5, st: "i", c: "BL"}); else if (lev.value >= 20) M.T(ctx, "corps", A.X(21), A.Y(37) - 14, {s: 15, st: "i", c: "BL", a: "center"});
      if (Math.abs(ec) > 0.12 && (!on || z.e)){ M.fl(ctx, A.X(tm), A.Y(Tn), A.X(tm), A.Y(cv), "OR", 3, 9); }
      if (on) M.pt(ctx, A.X(tm), A.Y(Tn), "BL", 6.5); else M.poi(ctx, A.X(tm), A.Y(Tn), "BL", 7.5, T0);
      /* comprimé à glisser sous l'axe */
      var yp = G.yp = A.B + 36; if (anti.value && (!on || z.pi)){ var xp = A.X(+ta.value); M.line(ctx, [[xp, A.B + (ta.value % 4 ? 2 : 23)], [xp, yp - 10]], "VE", 1.3, [3, 3]); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, xp - 17, yp - 8, 34, 16, 8); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.clip(); ctx.fillStyle = M.col(ctx, "VE"); ctx.globalAlpha *= 0.85; ctx.fillRect(xp, yp - 9, 18, 18); ctx.restore(); D.rr(ctx, xp - 17, yp - 8, 34, 16, 8); ctx.strokeStyle = M.col(ctx, "VE"); ctx.lineWidth = 2; ctx.stroke(); }); var dr = xp + 130 < A.R; if (!on){ M.fl(ctx, xp - 22, yp, xp - 31, yp, "VE", 1.6, 7); M.fl(ctx, xp + 22, yp, xp + 31, yp, "VE", 1.6, 7); } M.T(ctx, "comprimé", xp + (dr ? 1 : -1) * (on ? 24 : 38), yp, {s: 15, st: "i", c: "VE", a: dr ? "left" : "right"}); }
      V.end();
      /* cases et note */
      var ph = froid ? "frissons, peau pâle" : chaud ? "sueur, peau rouge" : Tn > 37.5 ? "fièvre stable" : "température normale"; ro.set(0, on && z.q ? "?" : f1(cv) + " °C"); ro.set(1, f1(Tn) + " °C"); ro.set(2, ph); ro.set(3, on && t < 22 ? "?" : D.fx(R.mx, 1) + " °C · " + D.fx(R.ab, 1) + " h");
      var ga = R1.ab - R.ab; if (on) nt("Modèle simplifié, valeurs d'exemple : pyrogènes de 2 h à 14 h, comprimé à 8 h avec un effet de 4 h. Ce n'est pas un conseil médical.");
      else if (!lev.value) nt("Sans pyrogène, la consigne reste à 37 °C et la température aussi.");
      else if (R1.ab < 0.05) nt("Fièvre modérée (maximum " + D.fx(R.mx, 1) + " °C) : la température ne dépasse jamais 39 °C.");
      else if (!anti.value) nt("Sans comprimé, la température passe " + D.fx(R1.ab, 1) + " h au-dessus de 39 °C. Quand les pyrogènes disparaissent, la consigne revient à 37 °C et le corps transpire.");
      else if (ga > 0.05) nt("Le comprimé pris à " + D.nz(+ta.value, 1) + " h épargne " + D.fx(ga, 1) + " h au-dessus de 39 °C (" + D.fx(R.ab, 1) + " h au lieu de " + D.fx(R1.ab, 1) + " h)." + (ta.value + 4 < 14 && ta.value + 4 > 2 ? " Son effet cesse avant la fin de l'infection : la consigne remonte, et les frissons reviennent." : ""));
      else nt("Pris à " + D.nz(+ta.value, 1) + " h, le comprimé ne change presque rien au temps passé au-dessus de 39 °C (" + D.fx(R.ab, 1) + " h)."); }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (play){ tm += dt * 1.2; if (tm >= 24){ tm = 24; play = false; } } render(); }).play();
  }
});
})();
/* </v8 b5-c04-fievre> */
})();
