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
/* Chapitre 5 · Défenses de l'organisme et immunité */
(function(){
var LN2 = Math.LN2;

/* ---------- infection : courbes de charge et d'anticorps (modèle phénoménologique en log10) ---------- */
function infection(o){
  var g = o.r * (1 - o.eps), ta = Math.max(5, 11 - o.lp0), lp = o.lp0, dt = 0.05, T = 40, load = [], ab = [], an = 0, cleared = -1, i;
  for (var t = 0; t <= T + 1e-9; t += dt){
    an = o.ad ? 1 / (1 + Math.exp(-(t - ta) / 1.2)) : 0;
    load.push([t, lp]);
    var d = g * (1 - lp / 9) - 1.2 * an;
    if (lp > 0) lp = Math.min(9, lp + d * dt);
    if (lp <= 0){ lp = 0; if (cleared < 0 && t > 1) cleared = t; }
  }
  for (i = 0; i < load.length; i++){
    var tt = load[i][0], a = o.ad ? 3 / (1 + Math.exp(-(tt - ta - 2) / 2.5)) : 0;
    if (cleared >= 0 && tt > cleared + 7) a *= Math.exp(-(tt - cleared - 7) * LN2 / 25);
    ab.push([tt, a]);
  }
  return {load: load, ab: ab, ta: ta, cleared: cleared};
}
SFA.sim({
  id: "b5-c05-infection", ch: "c05", tag: "Classique",
  titre: "Une infection : innée d'abord, adaptative ensuite",
  resume: "Dose, vitesse de multiplication, efficacité innée → charge en pathogènes et anticorps.",
  but: "Regarde l'infection se dérouler dans le tissu (lecture automatique, ou glisse le repère de temps sur le graphique). Règle la dose de départ, la vitesse de multiplication du pathogène et l'efficacité de la défense innée. Observe quand l'immunité adaptative démarre, jusqu'où monte le pathogène, et ce qui se passe sans immunité adaptative (immunodéficience).",
  aRetenir: "La réponse innée (barrières, phagocytes, inflammation) est immédiate mais non spécifique : elle ralentit le pathogène sans l'éliminer. La réponse adaptative est lente (≈ 1 semaine) car il faut sélectionner et multiplier les lymphocytes B et T spécifiques de l'antigène ; elle élimine le pathogène et laisse des cellules mémoire.",
  piege: "Les antibiotiques n'agissent pas sur les virus. Et la fièvre n'est pas « la maladie » : c'est une réponse de défense. Modèle simplifié : charge en log10 (unités arbitraires).",
  build: function(k, S){
    var c = k.canvas(520), pal = S.draw.palette, D = S.draw;
    var lp = k.slider("Dose de départ (log10)", 1, 6, 0.5, 3, "");
    var r = k.slider("Vitesse de multiplication du pathogène (log10 par jour)", 0.3, 1.2, 0.1, 0.8, "");
    var eps = k.slider("Efficacité de la défense innée", 0, 80, 10, 40, "%");
    var ad = k.toggle("Immunité adaptative fonctionnelle", true);
    var ro = k.readouts(["Pic de charge (log10)", "Début adaptative", "Élimination", "Jours symptomatiques"]);
    var nt = k.note("", "");
    var tm = 0, play = true, geo = {}, drag = false, rnd = B5.rng(3), PP = [], PH = [], AB = [], i;
    for (i = 0; i < 80; i++) PP.push({x: rnd(), y: rnd(), ph: rnd() * 6.3, s: .5 + rnd()});
    for (i = 0; i < 9; i++) PH.push({x: rnd(), y: rnd(), ph: rnd() * 6.3});
    for (i = 0; i < 80; i++) AB.push({a: rnd() * 6.3, ph: rnd() * 6.3});
    var lpp = k.loop(function(dt){ if (play){ tm += dt * 2.6; if (tm > 44) tm = 0; } k.redraw(); }); lpp.play();
    k.button("Lecture / pause", function(){ play = !play; }, true);
    k.button("Revenir au jour 0", function(){ tm = 0; });
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){ if (t === "down") drag = p.y > geo.gy; if (drag && (t === "down" || t === "drag") && geo.ax){ tm = Math.max(0, Math.min(40, geo.ax.ix(p.x))); play = false; k.redraw(); } if (t === "up") drag = false; });
    function Y(ctx, x, y, s, col, a){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -s); ctx.lineTo(-s * .55, -s * 1.6); ctx.moveTo(0, -s); ctx.lineTo(s * .55, -s * 1.6); ctx.stroke(); ctx.restore(); }
    k.draw(function(){
      var m = infection({lp0: lp.value, r: r.value, eps: eps.value / 100, ad: ad.value});
      var pk = 0, sym = 0;
      m.load.forEach(function(p){ if (p[1] > pk) pk = p[1]; if (p[1] >= 4) sym += 0.05; });
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, sh = 238;
      var ii = Math.min(m.load.length - 1, Math.round(Math.min(tm, 40) / (40 / (m.load.length - 1)))), ld = m.load[ii][1], abv = m.ab[Math.min(m.ab.length - 1, ii)][1];
      /* ---------- tissu ---------- */
      D.rrect(c, 8, 8, W - 16, sh, 12); var bg = ctx.createLinearGradient(0, 0, 0, sh); bg.addColorStop(0, "#fdeef0"); bg.addColorStop(1, "#f9dfe2"); ctx.fillStyle = bg; ctx.fill();
      ctx.save(); D.rrect(c, 8, 8, W - 16, sh, 12); ctx.clip();
      /* cellules du tissu */
      for (i = 0; i < 28; i++){ var cx = 8 + ((i * 97) % 100) / 100 * (W - 16), cy = 40 + ((i * 53) % 100) / 100 * (sh - 74); B5.circ(c, cx, cy, 15 + (i % 4) * 3, "rgba(255,255,255,.35)", "rgba(190,120,130,.35)", 1); }
      /* vaisseau sanguin */
      ctx.fillStyle = "#f2a7a0"; ctx.fillRect(8, sh - 22, W - 16, 30); D.text(c, "vaisseau sanguin", 22, sh - 2, {size: 10.5, color: "#8a2a1a", weight: 800, align: "left"});
      for (i = 0; i < 12; i++){ var rx = 8 + ((i * 61 + tm * 22) % (W - 16)); ctx.fillStyle = "#c0321d"; ctx.beginPath(); ctx.ellipse(rx, sh - 8 + (i % 3) * 2, 6, 3.5, 0, 0, 7); ctx.fill(); }
      var nP = Math.min(80, Math.round(ld * 9)), nPh = ld > 0.8 ? Math.round(1 + eps.value / 100 * 8) : 0, nAb = ad.value && abv > 0.05 ? Math.min(80, Math.round(abv * 26)) : 0;
      var t = tm;
      /* phagocytes */
      for (i = 0; i < nPh && i < 9; i++){ var q = PH[i], px = 8 + 30 + (q.x * (W - 76)) + Math.sin(t * .6 + q.ph) * 16, py = 50 + q.y * (sh - 110) + Math.cos(t * .5 + q.ph) * 12;
        ctx.fillStyle = "rgba(110,140,200,.75)"; ctx.strokeStyle = "#3f5fa8"; ctx.lineWidth = 2; ctx.beginPath(); for (var a = 0; a < 7; a++){ var an = a / 7 * 6.28, rr = 16 + (a % 2 ? 6 : 0) + Math.sin(t * 2 + a + q.ph) * 2; ctx.lineTo(px + Math.cos(an) * rr, py + Math.sin(an) * rr); } ctx.closePath(); ctx.fill(); ctx.stroke();
        B5.circ(c, px, py, 5.5, "#2f4f98"); B5.circ(c, px + 7, py - 5, 3, "#c0321d"); }
      /* pathogènes */
      for (i = 0; i < nP; i++){ var p = PP[i], x = 8 + 14 + p.x * (W - 44) + Math.sin(t * 1.5 + p.ph) * 4, y = 34 + p.y * (sh - 84) + Math.cos(t * 1.3 + p.ph) * 4;
        B5.circ(c, x, y, 4 * p.s + 1.5, "#4a8a1c", "#2a5a0c", 1.2);
        if (i < nAb){ var ax2 = AB[i]; Y(ctx, x + Math.cos(ax2.a) * 7, y + Math.sin(ax2.a) * 7, 5, pal.violet, ax2.a + 1.57); } }
      /* anticorps libres */
      if (nAb > 14){ for (i = 0; i < Math.min(24, nAb - 14); i++){ var b = AB[i]; Y(ctx, 40 + ((i * 83 + b.ph * 40) % (W - 80)), sh - 40 + Math.sin(t + b.ph) * 6, 5, pal.violet, b.a); } }
      ctx.restore();
      D.legend(c, [["#4a8a1c", "pathogène"], ["#3f5fa8", "phagocyte (inné)"], [pal.violet, "anticorps (adaptatif)"]], W - 16, 14, {align: "right"});
      D.display(c, "J" + S.fmt(Math.min(tm, 40), 0), 56, 38, {w: 76, h: 40, size: 18, caption: ld >= 4 ? "symptômes" : "jour"});
      /* ---------- courbes ---------- */
      var gy = sh + 22; geo.gy = gy - 6;
      D.panel(c, 8, gy - 4, W - 16, H - gy - 4, {shadow: false, fill: "#fbfcfe"});
      var ax = D.axes(c, {x0: 0, x1: 40, y0: 0, y1: 9, xl: "jours  ·  glisse le repère", stepX: 5, stepY: 3, t: gy + 12, b: 36, l: 40, r: 38});
      geo.ax = ax; D.text(c, "pathogènes (log10)", 14, gy + 4, {size: 11, color: pal.red, align: "left"}); D.text(c, "anticorps", W - 14, gy + 4, {size: 11, color: pal.violet, align: "right"});
      ctx.fillStyle = "rgba(192,50,29,.08)"; ctx.fillRect(ax.X(0), ax.Y(9), ax.X(40) - ax.X(0), ax.Y(4) - ax.Y(9));
      D.text(c, "symptômes (≥ 4)", ax.L + 8, ax.Y(8.2), {align: "left", size: 11, color: pal.red});
      for (var q2 = 0; q2 <= 3; q2++) D.text(c, q2, ax.R + 12, ax.Y(q2 * 3), {size: 10.5, color: pal.violet, weight: 800});
      if (ad.value){ D.line(c, ax.X(m.ta), ax.T, ax.X(m.ta), ax.B, pal.green, 1.5, [5, 4]); D.label(c, "adaptative", ax.X(m.ta) + 4, ax.B - 12, {align: "left", size: 10.5, color: pal.green}); }
      B5.poly(c, ax, m.ab.map(function(p){ return [p[0], p[1] * 3]; }), pal.violet, 2.6);
      B5.poly(c, ax, m.load, pal.red, 3);
      D.line(c, ax.X(Math.min(tm, 40)), ax.T, ax.X(Math.min(tm, 40)), ax.B, pal.ink, 1.3, [4, 3]); D.dot(c, ax.X(Math.min(tm, 40)), ax.Y(ld), 5.5, pal.red);
      ro.set(0, S.fmt(pk, 1)); ro.set(1, ad.value ? "jour " + S.fmt(m.ta, 0) : "jamais"); ro.set(2, m.cleared >= 0 ? "jour " + S.fmt(m.cleared, 0) : "pas éliminé");
      ro.set(3, S.fmt(sym, 0) + " j");
      var last = m.load[m.load.length - 1][1];
      if (!ad.value) nt.set("Sans immunité adaptative, la défense innée seule ne suffit pas : le pathogène atteint " + S.fmt(last, 1) + " (log10) à 40 jours et ne régresse pas. C'est l'immunodéficience (VIH : voir la dernière simulation du chapitre).", "warn");
      else if (pk >= 7) nt.set("Pic très élevé : l'infection est grave. Une dose forte ou une multiplication rapide laissent peu de temps à l'immunité adaptative.", "warn");
      else if (sym > 0) nt.set("Symptômes pendant " + S.fmt(sym, 0) + " jours : le pathogène dépasse le seuil avant que les anticorps (apparus le jour " + S.fmt(m.ta, 0) + ") ne le maîtrisent.", "warn");
      else nt.set("La défense innée suffit à tenir la charge sous le seuil de symptômes jusqu'à l'arrivée des anticorps.", "ok");
    });
  }
});

/* ---------- vaccin ou sérum ---------- */
function titre(t, dose2, mode, serumHL){       /* log10 du titre d'anticorps spécifique (0 = non détectable) */
  if (mode === "s"){ return t < 0 ? 0 : Math.max(0, 2.0 - t * Math.log10(2) / serumHL); }
  var L1 = 0.5, L2 = 1.3, v = 0;
  function dose(t0, peak, lag, rise, floor){
    var s = t - t0; if (s < 0) return 0;
    if (s < lag) return 0; if (s < lag + rise) return peak * (s - lag) / rise;
    return floor + (peak - floor) * Math.pow(2, -(s - lag - rise) / 25);
  }
  v = dose(0, 2.0, 5, 10, L1);
  if (t >= dose2) v = Math.max(dose(dose2, 3.5, 2, 5, L2), t < dose2 + 7 ? v : 0);
  return v;
}
/* <v8 b5-c05-vaccin> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : deux seringues, deux organismes, deux compteurs de jours protégés ; les courbes d'anticorps se tracent dessous */
var M = D.M, H = 620;
SFA.sim({
  id: "b5-c05-vaccin", ch: "c05", tag: "Comparaison",
  titre: "Vaccin ou sérum : deux protections différentes",
  resume: "Le sérum protège tout de suite mais s'épuise ; le vaccin met dix jours à agir et laisse des cellules mémoire.",
  but: "Une personne reçoit un vaccin, une autre un sérum. Glisse sur la courbe pour changer de jour, le point rouge pour choisir le jour où le microbe arrive, le point bleu pour déplacer la 2e dose. Compare le nombre de jours où chacune est protégée.",
  aRetenir: "Vaccin : protection retardée (une dizaine de jours) mais durable, grâce aux cellules mémoire : le 2e contact déclenche une réponse secondaire plus rapide et plus forte. Sérum : protection immédiate mais brève (les anticorps injectés disparaissent en quelques semaines ou mois), sans mémoire. Le sérum soigne, le vaccin prévient.",
  piege: "Confondre vaccin et sérum est l'erreur classique. Autre piège : croire qu'un taux d'anticorps bas signifie « pas protégé » : les cellules mémoire peuvent produire une réponse secondaire rapide. Modèle simplifié, valeurs d'exemple.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 28.4, T0 = 0, G = {}, drag = 0, day = 0, inj = 1, inj2 = 1, XM = 365, run = true;
    var d2 = k.slider("Jour de la 2e dose de vaccin", 14, 180, 7, 28, "", function(){ stop(); day = +d2.value + 8; run = false; }), te = k.slider("Jour où le microbe arrive", 1, 365, 1, 100, "", function(){ stop(); day = Math.min(365, +te.value + 5); run = false; }), hl = k.slider("Demi-vie des anticorps du sérum", 7, 28, 7, 21, "j", function(){ stop(); day = Math.floor(+hl.value * Math.log2(10)); run = false; });
    k.button("▶ Dérouler l'année", function(){ stop(); day = 0; run = true; }, true);
    var demo = D.demo(k, function(){ d2.set(28); te.set(100); hl.set(21); drive(0); }), ro = k.readouts(["Protégé par le vaccin", "Protégé par le sérum", "Microbe : avec le vaccin", "Microbe : avec le sérum"]), nt = D.note(k);
    function stop(){ if (demo.on) run = false; demo.stop(); inj = inj2 = 1; XM = 365; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ inj = D.ease(D.u(t, 0.5, 2.3)); inj2 = D.ease(D.u(t, 11.1, 12.1)); day = va(t, [[2.3, 0], [3.4, 1], [7, 10], [10.2, 20], [11.1, 28], [12.1, 28], [13.6, 36], [15.5, 69.9], [19, 76], [19.9, 100], [23, 107], [24.4, 365]]); if (t < 2.3) day = 0; XM = va(t, [[12.4, 45], [14, 90], [19, 90], [19.8, 120], [23, 120], [24.3, 365]]); if (t < 12.4) XM = 45; }
    var TI = [[0, null], [3.4, [["Sérum : "], ["protégé tout de suite", "OR"]], "ses anticorps sont déjà faits"], [7, [["Vaccin : "], ["protégé après 10 jours", "BL"]], ["le temps de fabriquer ses anticorps"]], [10.2, "On donne la deuxième dose", ["des cellules mémoire attendaient"]],
      [15.5, [["Sérum : "], ["fini après 70 jours", "OR"]], ["la moitié des anticorps part tous les 21 jours", "la moitié part tous les 21 jours"]], [19, [["Jour 100 : "], ["un microbe arrive", "RO"]], ["qui peut encore l'arrêter ?"]], [23, [["Le vaccin", "BL"], [" protège plus longtemps"]], ["ses cellules mémoire restent, le sérum n'en laisse pas", "il laisse des cellules mémoire"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var z = p.y > A.T - 16, nT = z && Math.abs(p.x - A.X(+te.value)) < 15, n2 = z && p.y > A.B - 26 && Math.abs(p.x - A.X(+d2.value)) < 15; if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; }
      if (type === "down" && z){ var on = demo.on; stop(); A = on ? G.A = axe(V.W) : A; nT = Math.abs(p.x - A.X(+te.value)) < 15; n2 = p.y > A.B - 26 && Math.abs(p.x - A.X(+d2.value)) < 15; drag = n2 ? 3 : nT ? 2 : 1; run = false; }
      if (drag && (type === "down" || type === "drag")){ var v = A.ix(p.x); if (drag === 1) day = D.clamp(v, 0, 365); if (drag === 2){ te.set(D.clamp(Math.round(v), 1, 365)); day = Math.min(365, +te.value + 5); } if (drag === 3){ d2.set(D.clamp(Math.round(v / 7) * 7, 14, 180)); day = +d2.value + 8; } } if (type === "up") drag = 0; });
    /* ---- dessins au trait ---- */
    function ig(ctx, x, y, s, rot, col, w){ var C = Math.cos(rot), N = Math.sin(rot), f = function(a, b){ return [x + a * C - b * N, y + a * N + b * C]; }; M.line(ctx, [f(0, s), f(0, 0), f(-s * 0.72, -s * 0.78)], col, w || 1.9); M.line(ctx, [f(0, 0), f(s * 0.72, -s * 0.78)], col, w || 1.9); }
    function microbe(ctx, x, y, r, col, al){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; for (var j = 0; j < 9; j++){ var a = j / 9 * 6.2832 + x; M.line(ctx, [[x + Math.cos(a) * r, y + Math.sin(a) * r], [x + Math.cos(a) * (r + 3.5), y + Math.sin(a) * (r + 3.5)]], col, 1.6); } M.cercle(ctx, x, y, r, col, 1.7, M.pale(ctx, col, 0.78)); ctx.restore(); }
    function cellule(ctx, x, y, r, type, T){ var j; if (type !== "P") for (j = 0; j < 6; j++){ var a = j / 6 * 6.2832 + 0.3; ig(ctx, x + Math.cos(a) * (r + 5), y + Math.sin(a) * (r + 5), 4.4, a + Math.PI / 2, "BL", 1.5); }
      M.cercle(ctx, x, y, r, "BL", 1.8, M.pale(ctx, "BL", 0.86)); if (type === "P"){ for (j = 0; j < 3; j++) D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x + r * 0.34, y, r * (0.52 + j * 0.16), 2.0, 4.3); ctx.strokeStyle = M.col(ctx, M.pale(ctx, "BL", 0.35)); ctx.lineWidth = 1.2; ctx.stroke(); }); M.cercle(ctx, x + r * 0.34, y, r * 0.42, "BL", 1.5, M.pale(ctx, "BL", 0.55)); } else M.cercle(ctx, x, y, r * 0.66, "BL", 1.3, M.pale(ctx, "BL", 0.6)); }
    /* seringue verticale, aiguille vers le bas ; u = 0 pleine, 1 vide */
    function seringue(ctx, x, y, u, type){ var w = 15, h = 42, pl = y + 4 + (h - 8) * u, j; M.line(ctx, [[x - 8, pl - 24], [x + 8, pl - 24]], "EN", 2.6); M.line(ctx, [[x, pl - 24], [x, pl]], "EN", 2);
      if (u < 0.98) M.zone(ctx, function(z){ z.rect(x - w, pl, 2 * w, y + h - pl); }, type === "v" ? "GR" : "OR", 0.14);
      ctx.save(); ctx.beginPath(); ctx.rect(x - w, pl + 2, 2 * w, y + h - pl - 2); ctx.clip(); [[-7, 32], [6, 24], [-5, 14], [7, 9], [1, 35]].forEach(function(q, i){ if (type === "v"){ if (i < 4) microbe(ctx, x + q[0], y + q[1], 3.4, "GR"); } else ig(ctx, x + q[0], y + q[1], 5, i * 1.1, "OR", 1.7); }); ctx.restore(); ctx.save(); if (u > 0.98) ctx.globalAlpha *= 0.4;
      M.line(ctx, [[x - w - 5, y], [x - w, y], [x - w, y + h], [x - 4, y + h + 6], [x + 4, y + h + 6], [x + w, y + h], [x + w, y], [x + w + 5, y]], "EN", 1.8); M.line(ctx, [[x - w + 1, pl], [x + w - 1, pl]], "EN", 3.4); for (j = 1; j < 5; j++) M.line(ctx, [[x + w, y + j * 8.4], [x + w - 5, y + j * 8.4]], "EN", 1); M.line(ctx, [[x, y + h + 6], [x, y + h + 31]], "EN", 1.5); if (u > 0.02 && u < 0.98) for (j = 0; j < 3; j++) M.pt(ctx, x, y + h + 34 + ((T0 * 2 + j / 3) % 1) * 16, type === "v" ? "GR" : "OR", 1.8); ctx.restore(); }
    var PT = [], i; for (i = 0; i < 30; i++) PT.push([0.86 * Math.sqrt((i + 0.6) / 30) * Math.cos(i * 2.39996), 0.86 * Math.sqrt((i + 0.6) / 30) * Math.sin(i * 2.39996)]);
    var PM = [[0.1, -0.42], [0.5, 0.05], [-0.1, 0.5], [0.42, 0.52], [-0.5, 0.38], [-0.56, -0.2], [0.55, -0.4], [0.12, 0.08], [-0.28, -0.56], [0.1, 0.78], [-0.3, 0.06], [0.76, 0.2]];
    var PV = [[-0.44, -0.32], [0.12, -0.56], [0.52, -0.16], [0.0, 0.04]], MA = [126, 54, 90, 162, 18].map(function(a){ return [0.72 * Math.cos(a * Math.PI / 180), 0.70 * Math.sin(a * Math.PI / 180)]; });
    function axe(W){ var A = {L: 54, R: W - 32, T: 426, B: 556}; A.X = function(v){ return A.L + v / XM * (A.R - A.L); }; A.Y = function(v){ return A.B - v / 3.8 * (A.B - A.T); }; A.ix = function(p){ return (p - A.L) / (A.R - A.L) * XM; }; return A; }
    function corps(ctx, cx, cy, R, type, mx){ var v = type === "v", tt = titre(day, +d2.value, type, +hl.value), T = +te.value, D2 = +d2.value, s = day - T, mem = v && day >= 10 ? (day >= D2 + 5 ? 5 : 2) : 0, con = s >= 0 && s < 12 && (!demo.on || demo.t >= 19), prot = tt >= 1, j, n, x, y, cap;
      if (!v && day < 1) tt *= inj; M.cercle(ctx, cx, cy, R, "EN", 1.8);
      n = Math.round(D.clamp(tt, 0, 3.6) / 3.6 * 30); if (n === 0 && tt > 0.15) n = 1;
      var OB = []; if (v){ if (con) PV.forEach(function(q){ OB.push([cx + q[0] * R, cy + q[1] * R, 27]); }); for (j = 0; j < mem; j++) OB.push([cx + MA[j][0] * R, cy + MA[j][1] * R, 21]); }
      for (j = 0; j < n; j++){ x = cx + PT[j][0] * R + 3 * Math.sin(T0 * 0.9 + j * 1.7); y = cy + PT[j][1] * R + 3 * Math.cos(T0 * 0.8 + j * 2.3); if (OB.some(function(q){ return Math.hypot(x - q[0], y - q[1]) < q[2]; })) continue; ig(ctx, x, y, 6.2, j * 1.9 + T0 * 0.25 * (j % 2 ? 1 : -1), v ? "BL" : "OR"); }
      if (v){ var g = [day, day - D2], pl = day >= 5 && day < 15 ? 1 : day >= D2 + 2 && day < D2 + 9 ? 2 : 0;
        [inj, D2 <= day ? inj2 : 0].forEach(function(u, q){ var z = g[q], al = q === 0 ? 1 - D.u(z, 6, 10) : z < 0 ? 0 : 1 - D.u(z, 1.5, 4); if (al > 0) for (j = 0; j < 4; j++) if (u > 0.2 + j * 0.2) microbe(ctx, cx + PM[[0, 6, 8, 7][j]][0] * R + 3 * Math.sin(T0 + j), cy + PM[[0, 6, 8, 7][j]][1] * R + 3 * Math.cos(T0 * 0.9 + j), 4.6, "GR", al); });
        if (day < 5) cellule(ctx, cx - R * 0.18, cy + R * 0.34, R * 0.2, "B"); if (pl) for (j = 0; j < pl; j++){ x = cx + (pl === 1 ? -0.1 : j ? 0.40 : -0.42) * R; y = cy + (pl === 1 ? 0.3 : j ? 0.08 : -0.06) * R; cellule(ctx, x, y, R * 0.26, "P"); for (i = 0; i < 4; i++){ var f = (T0 * 0.7 + i / 4) % 1, a = i * 1.57 + j + 0.5; ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * f); ig(ctx, x + Math.cos(a) * R * (0.28 + 0.3 * f), y + Math.sin(a) * R * (0.28 + 0.3 * f), 6.2, a + 1.57, "BL"); ctx.restore(); } }
        for (j = 0; j < mem; j++) cellule(ctx, cx + MA[j][0] * R, cy + MA[j][1] * R + 1.5 * Math.sin(T0 * 0.9 + j), R * 0.105, "M"); }
      if (con){ var me = !prot && mem > 0, nb = prot ? 4 : me ? (s < 2 ? 4 : Math.max(0, 7 - Math.round((s - 2) * 1.6))) : Math.min(12, 3 + Math.round(s * 1.5)); for (j = 0; j < nb; j++){ var pq = v && j < 4 ? PV[j] : PM[j]; x = cx + pq[0] * R + 2 * Math.sin(T0 + j * 2); y = cy + pq[1] * R * 0.9 + 2 * Math.cos(T0 * 1.1 + j); var al = prot ? 1 - D.u(s, 4.5 + j, 6.5 + j) : 1, col = v ? "BL" : "OR"; if (al <= 0) continue; microbe(ctx, x, y, 7.5, "RO", al); if (prot || me && s > 2){ var u = prot ? D.ease(D.u(s, 0.6, 2.2)) : 1; ctx.save(); ctx.globalAlpha *= al; for (i = 0; i < 4; i++){ var b = i * 1.5708 + 0.5 + j, rr = 17 + 22 * (1 - u); ig(ctx, x + Math.cos(b) * rr, y + Math.sin(b) * rr, 6, b + Math.PI / 2 + Math.PI * 0, col); } ctx.restore(); } }
        cap = prot ? (s < 2.2 ? "les anticorps l'attrapent" : "microbe neutralisé") : me ? (s < 2 ? "la mémoire se réveille" : "réponse rapide") : "le microbe se multiplie"; }
      else if (v) cap = day < 5 ? (inj < 1 && day < 1 ? "microbe inactivé" : "un lymphocyte B réagit") : pl ? "plasmocytes au travail" : day < D2 && day >= 10 ? "2 cellules mémoire" : mem ? "5 cellules mémoire" : "le corps se prépare";
      else cap = prot ? "anticorps injectés" : tt > 0.15 ? "presque plus d'anticorps" : "ni anticorps ni mémoire";
      M.T(ctx, cap, cx, cy + R + 17, {s: 16, st: "i", a: "center", mx: mx, c: con && !prot && !(v && mem) ? "RO" : "EN"}); return tt; }
    function jours(type, j1){ var n = 0, t; for (t = 0; t <= j1; t++) if (titre(t, +d2.value, type, +hl.value) >= 1) n++; return n; }
    function titre2(ctx, W, L, al){ var s = W < 420 ? 23.5 : 29; ctx.save(); ctx.globalAlpha *= al; L.forEach(function(z, i){ M.T(ctx, z, 20, 31 + i * 32, {s: s, st: "b"}); }); ctx.restore(); }
    function uni(v){ var q = Math.pow(10, v); return v <= 0 ? "0" : q < 9.95 ? D.nz(q, 1) : D.fx(q, 0); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), D2 = +d2.value, T = +te.value, HL = +hl.value, dj = Math.floor(day + 1e-6), tv = titre(day, D2, "v"), ts = titre(day, D2, "s", HL), pv = tv >= 1, ps = ts >= 1, x, j;
      M.page(ctx, c.W, H); var nv = jours("v", dj), ns = inj < 1 && day < 1 ? 0 : jours("s", dj), mem = day >= 10;
      if (on && !h[1]) titre2(ctx, W, ["Vaccin ou sérum : lequel", "protège le plus longtemps ?"], D.u(t, 0, 0.3)); else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else M.head(ctx, W, [["Jour " + dj + " : "], pv && ps ? ["les deux protègent"] : pv ? ["seul le vaccin protège", "BL"] : ps ? ["seul le sérum protège", "OR"] : ["pas assez d'anticorps", "RO"]], !pv && !ps && mem ? ["mais les cellules mémoire du vaccin répondent vite", "mais la mémoire du vaccin répond"] : ["anticorps : " + uni(tv) + " (vaccin), " + uni(ts) + " (sérum)"]);
      /* compteurs : jours protégés */
      var xa = W / 4, xb = 3 * W / 4, s = mob ? 32 : 36; M.T(ctx, "Vaccin", xa, 99, {s: 19, st: "b", c: "BL", a: "center"}); M.T(ctx, "Sérum", xb, 99, {s: 19, st: "b", c: "OR", a: "center"}); M.T(ctx, "jours protégés", W / 2, 100, {s: 15, st: "i", c: "GR", a: "center"});
      M.eq(ctx, [[String(nv), "BL"]], xa, 130, {s: s}); M.eq(ctx, [[String(ns), "OR"]], xb, 130, {s: s}); M.eq(ctx, nv < ns ? "<" : nv > ns ? ">" : "=", W / 2, 130, {s: s, c: "GR"});
      /* seringues et organismes */
      var R = Math.min(78, W / 4 - 11), cy = 302; corps(ctx, xa, cy, R, "v", W / 2 - 26); corps(ctx, xb, cy, R, "s", W / 2 - 26);
      var dn = day >= D2 && on && inj2 < 1 || on && t > 10.2 && t < 11.1; seringue(ctx, xa, 166, dn ? inj2 : day < 0.5 ? inj : 1, "v"); seringue(ctx, xb, 166, inj, "s");
      /* ---- courbes ---- */
      var A = G.A = axe(W), st = XM <= 60 ? 10 : XM <= 150 ? 30 : 60, trait = function(type, j0, j1, col, w){ var P = [], z, pas = Math.max(0.1, XM / 500); for (z = j0; z < j1 + pas; z += pas){ var q = Math.min(z, j1); P.push([A.X(q), A.Y(titre(q, D2, type, HL))]); } if (P.length > 1) M.line(ctx, P, col, w); };
      M.zone(ctx, function(z){ z.rect(A.L, A.T, A.R - A.L, A.Y(1) - A.T); }, "VE", 0.07); M.fl(ctx, A.L, A.B, A.R + 14, A.B, "EN", 1.3, 9); M.fl(ctx, A.L, A.B, A.L, A.T - 14, "EN", 1.3, 9); M.T(ctx, "anticorps", A.L + 10, A.T - 7, {s: 16, st: "i"}); M.T(ctx, "jours", A.R + 14, A.B + 37, {s: 16, st: "i", a: "right"});
      for (j = 0; j <= XM + 0.01; j += st){ x = A.X(j); M.line(ctx, [[x, A.B - 3.5], [x, A.B + 3.5]], "EN", 1.2); if (x < A.R - 2 || j === 360) M.T(ctx, String(j), x, A.B + 18, {s: 15, c: "GR", a: "center"}); } [[0, "1"], [1, "10"], [2, "100"], [3, "1 000"]].forEach(function(q){ M.line(ctx, [[A.L - 3.5, A.Y(q[0])], [A.L + 3.5, A.Y(q[0])]], "EN", 1.2); M.T(ctx, q[1], A.L - 8, A.Y(q[0]), {s: 15, c: q[0] === 1 ? "VE" : "GR", a: "right"}); });
      M.line(ctx, [[A.L, A.Y(1)], [A.R, A.Y(1)]], "VE", 1.6, [6, 5]); M.T(ctx, "assez pour protéger", XM < 240 ? A.X(12) + 6 : A.R, A.Y(1) + 12, {s: 15, st: "i", c: "VE", a: XM < 240 ? "left" : "right"});
      if (!on){ trait("v", 0, 365, M.pale(ctx, "BL", 0.68), 1.8); trait("s", 0, 365, M.pale(ctx, "OR", 0.68), 1.8); }
      var vu = !on || t > 19; if (vu){ M.line(ctx, [[A.X(T), A.T], [A.X(T), A.B]], "RO", 1.5, [4, 4]); }
      if (inj >= 1){ trait("s", 0, day, "OR", 2.8); trait("v", 0, day, "BL", 2.8); M.pt(ctx, A.X(day), A.Y(ts), "OR", 5.5); M.pt(ctx, A.X(day), A.Y(tv), "BL", 5.5); }
      if (on && t > 13.6 && t < 19){ var xx = A.X(38.5); ctx.save(); ctx.globalAlpha *= Math.min(D.u(t, 13.6, 14), 1 - D.u(t, 18.7, 19)); M.line(ctx, [[A.X(15), A.Y(2)], [xx + 4, A.Y(2)]], "GR", 1.1, [3, 3]); M.fl(ctx, xx, A.Y(2), xx, A.Y(3.5) + 1, "BL", 1.6, 8); M.T(ctx, "environ 30 fois plus", xx + 9, A.Y(3.5) - 9, {s: 16, c: "BL", st: "i"}); ctx.restore(); }
      var xd = A.X(D2), xt = A.X(T), yl = A.B + 37; if (!on || t > 10.2){ if (on) M.pt(ctx, xd, A.B, "BL", 5); else M.poi(ctx, xd, A.B, "BL", 6.5); if (!(vu && Math.abs(xd - xt) < 62)) M.T(ctx, "2^{e} dose", Math.max(A.L - 10, xd - 22), yl, {s: 15, c: "BL"}); }
      if (vu){ if (on) M.pt(ctx, xt, A.B, "RO", 5); else M.poi(ctx, xt, A.B, "RO", 6.5, drag ? null : T0); M.T(ctx, "microbe", D.clamp(xt, A.L + 16, A.R - 56), yl, {s: 15, c: "RO", a: "center"}); }
      V.end();
      /* cases et note */
      var tvC = titre(T, D2, "v"), tsC = titre(T, D2, "s", HL), mC = T >= 10, a0 = null; for (j = 0; j <= 365; j++) if (titre(j, D2, "v") >= 1){ a0 = j; break; } var Nv = jours("v", 365), Ns = jours("s", 365);
      ro.set(0, on && t < 24.4 ? "?" : "dès le jour " + a0 + " : " + Nv + " j sur 365"); ro.set(1, on && t < 15.5 ? "?" : "dès le jour 0 : " + Ns + " j"); ro.set(2, on && t < 21 ? "?" : tvC >= 1 ? "neutralisé" : mC ? "réponse rapide" : "se multiplie"); ro.set(3, on && t < 21 ? "?" : tsC >= 1 ? "neutralisé" : "se multiplie");
      if (on && t < 21) nt("À gauche, le corps fabrique ses anticorps. À droite, on les lui donne. L'échelle des anticorps va de 10 en 10 fois plus."); else if (tvC >= 1 && tsC >= 1) nt("Microbe au jour " + T + " : les deux personnes ont assez d'anticorps (" + uni(tvC) + " et " + uni(tsC) + " ; il en faut 10)."); else if (tvC >= 1) nt("Microbe au jour " + T + " : le vacciné a " + uni(tvC) + " unités d'anticorps, il en faut 10. L'autre n'en a plus que " + uni(tsC) + " : le sérum s'est éliminé, sans laisser de mémoire.", "ok"); else if (tsC >= 1) nt("Microbe au jour " + T + " : le sérum protège seul, le vaccin n'a pas encore assez d'anticorps (" + uni(tvC) + "). En cas d'urgence, on injecte donc un sérum.", "warn"); else nt(mC ? "Microbe au jour " + T + " : trop peu d'anticorps des deux côtés. Mais le vacciné a des cellules mémoire : elles répondent en 2 jours environ." : "Microbe au jour " + T + " : ni l'un ni l'autre n'a assez d'anticorps.", "warn"); }
    k.draw(render); k.loop(function(){ var e = tick(); T0 += e; if (demo.on){ demo.t += e; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && !drag){ day += e * 24; if (day >= 365){ day = 365; run = false; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c05-vaccin> */

/* ---------- immunité collective (SIR) ---------- */
function sir(R0, cov, ve, days){
  var gam = 0.2, bet = R0 * gam, s0 = 1 - cov * ve, S = s0 - 1e-4, I = 1e-4, R = 0, dt = 0.1, out = [], Im = 0, tm = 0;
  for (var t = 0; t <= days + 1e-9; t += dt){
    out.push([t, S, I, R]);
    if (I > Im){ Im = I; tm = t; }
    var nI = bet * S * I * dt, nR = gam * I * dt;
    S -= nI; I += nI - nR; R += nR;
  }
  return {out: out, Im: Im, tm: tm, s0: s0, fin: 1 - cov * ve - S};
}
/* <v8 b5-c05-collective> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : R = R₀ × (1 − p) ; l'arbre des contagions coupé par les immunisés, et la courbe de l'épidémie */
var M = D.M, H = 620;
SFA.sim({
  id: "b5-c05-collective", ch: "c05", tag: "Épidémie",
  titre: "Immunité collective : combien faut-il vacciner ?",
  resume: "Un malade en contamine 3, puis 9, puis 27. Combien d'immunisés faut-il pour couper toutes les chaînes de contagion ?",
  but: "Glisse l'anneau vert pour vacciner plus ou moins de monde, et change la contagiosité R₀ : chaque branche orange est une contagion, chaque anneau vert une personne immunisée qui l'arrête. Cherche la part d'immunisés à partir de laquelle R passe sous 1, et compare la courbe de l'épidémie à celle sans vaccin.",
  aRetenir: "Une épidémie ne démarre que si chaque cas en infecte plus d'un autre : R₀ × (part de personnes sensibles) > 1. Il suffit donc que la proportion de personnes immunisées dépasse 1 − 1/R₀ pour protéger aussi les non-vaccinés (immunité collective). Pour une maladie très contagieuse (R₀ = 12–18, comme la rougeole), il faut environ 92–95 % de la population immunisée.",
  piege: "L'immunité collective protège ceux qui ne peuvent pas être vaccinés seulement si la couverture est suffisante. Et elle dépend de R₀ : le seuil n'est pas le même pour toutes les maladies. Modèle SIR simplifié (période infectieuse 5 jours, population homogène).",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.6, T0 = 0, G = {}, drag = "", z = {p: 0, n: 0, j: 0}, lec = false;
    var R0 = k.slider("R₀ (nombre moyen de personnes infectées par un cas)", 1, 18, 0.5, 3, "", stop), cov = k.slider("Couverture vaccinale", 0, 100, 1, 40, "%", stop), ve = k.slider("Efficacité du vaccin", 50, 100, 5, 95, "%", stop), day = k.slider("Jour", 0, 200, 1, 40, "j", function(){ stop(); lec = false; });
    k.button("Lecture / pause des jours", function(){ var d = demo.on; stop(); lec = d || !lec; if (lec && (d || day.value >= 200)) day.set(0); }, true);
    var demo = D.demo(k, function(){ R0.set(3); ve.set(95); lec = false; drive(0); }), ro = k.readouts(["Seuil d'immunité collective", "Part immunisée", "Pic de malades", "Total des malades"]), nt = D.note(k);
    function stop(){ if (!demo.on) return; demo.stop(); cov.set(Math.round(cov.value)); day.set(Math.round(day.value)); }
    /* ---- modèle SIR : 5 jours de contagion, un malade sur 10 000 au départ ---- */
    var memo = {}, nm = 0;
    function sir(r, im){ var q = r + "/" + im.toFixed(5); if (memo[q]) return memo[q]; var g = 0.2, b = r * g, s = 1 - im - 1e-4, I = 1e-4, R = 0, dt = 0.02, P = [], mx = 0, i, a, e; for (i = 0; i <= 10000; i++){ if (i % 50 === 0) P.push(I * 100); if (I > mx) mx = I; a = b * s * I * dt; e = g * I * dt; s -= a; I += a - e; R += e; } if (++nm > 60){ memo = {}; nm = 0; } return (memo[q] = {P: P, mx: mx * 100, fin: (1 - im - s) * 100}); }
    /* ---- arbre : rangs 0 à n ; chaque malade a R₀ contacts ; les immunisés sont répartis au plus juste parmi les contacts ---- */
    function arbre(r, p){ var n = r <= 2 ? 4 : r <= 3.25 ? 3 : r <= 5 ? 2 : 1, L = [[{i: 2, m: -1}]], d, acc = 0.5, e1 = 0.5, e2 = 0.5, N = [1]; for (d = 1; d <= n; d++){ var W0 = [], nc = 0; L[d - 1].forEach(function(o, j){ acc += r; while (acc >= 1 - 1e-9){ acc -= 1; var exp = o.i === 2, im; if (exp){ e1 += p; im = e1 >= 1 - 1e-9; if (im) e1 -= 1; } else { e2 += p; im = e2 >= 1 - 1e-9; if (im) e2 -= 1; } W0.push({m: j, i: exp ? im ? 1 : 2 : im ? -1 : 0}); if (exp && !im) nc++; } }); L.push(W0); N.push(nc); } return {n: n, L: L, N: N}; }
    /* ---- démo ---- */
    function drive(t){ var cv = t < 14 ? 40 * D.ease(D.u(t, 7.8, 9.4)) : D.lerp(40, 71, D.ease(D.u(t, 14.2, 15.9))); z = {p: cv * 0.95 / 100, n: D.u(t, 0.2, 3.1) * 3.2, j: 200 * D.u(t, 0.3, 5.2), eq: t >= 3.4, s: t >= 16.2}; cov.set(cv); day.set(40); }
    var TI = [[0, "Faut-il vacciner tout le monde ?"],
      [3.4, [["Un malade en contamine "], ["3", "OR"]], "puis 9, puis 27 : l'épidémie s'emballe"],
      [7.7, "On vaccine 40 % des gens"],
      [9.8, [["R = 1,86", "BL"], [" : ça grandit encore"]], ["chaque malade en contamine presque deux", "presque deux cas par malade"]],
      [14, "On monte à 71 % de vaccinés"],
      [16.2, [["R = 0,98", "BL"], [" : elle ne s'emballe plus"]], ["moins d'un nouveau cas par malade, l'épidémie s'éteint", "moins d'un nouveau cas par malade"]],
      [21.6, [["Non : "], ["2 immunisés sur 3", "VE"], [" suffisent"]], ["pour cette maladie, et ils protègent les autres (en gris)", "ils protègent les autres (en gris)"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), J = G.J, A = G.A; if (!J) return; var hj = Math.abs(p.y - J.y) < 20 && p.x > J.x0 - 16 && p.x < J.x1 + 16, ha = p.x > A.L - 12 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 20; if (type === "move"){ c.cv.style.cursor = hj || ha ? "ew-resize" : "default"; return; } if (type === "up"){ drag = ""; return; } if (type === "down"){ drag = hj ? "j" : ha ? "a" : ""; if (drag){ stop(); lec = false; } } if (!drag) return;
      if (drag === "j") cov.set(D.clamp(Math.round((p.x - J.x0) / (J.x1 - J.x0) / ve.value * 1e4), 0, 100)); else day.set(D.clamp(Math.round(A.ix(p.x)), 0, 200)); k.redraw(); });
    /* personne au trait : buste, ou simple rond quand la place manque ; i : 2 malade, 1 immunisé, 0 et − 1 jamais exposés */
    function pers(ctx, x, y, r, i, a){ D.raw(ctx, function(){ ctx.save(); var col = i === 2 ? "OR" : i === 1 ? "VE" : i === -1 ? M.pale(ctx, "VE", 0.45) : "CL", f = i === 2 ? M.col(ctx, "OR") : i === 1 ? M.col(ctx, M.pale(ctx, "VE", 0.80)) : M.col(ctx, "FD"); ctx.globalAlpha *= a; ctx.strokeStyle = M.col(ctx, col); ctx.fillStyle = f; ctx.lineWidth = i === 2 ? 1.2 : i === 1 ? Math.max(1.6, r * 0.2) : 1.3; ctx.lineJoin = "round";
      if (r < 5.6){ ctx.beginPath(); ctx.arc(x, y, r * 0.86, 0, 6.2832); ctx.fill(); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(x - r * 0.92, y + r); ctx.bezierCurveTo(x - r * 0.92, y + r * 0.2, x - r * 0.5, y + r * 0.08, x, y + r * 0.08); ctx.bezierCurveTo(x + r * 0.5, y + r * 0.08, x + r * 0.92, y + r * 0.2, x + r * 0.92, y + r); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(x, y - r * 0.46, r * 0.52, 0, 6.2832); ctx.fill(); ctx.stroke(); } ctx.restore(); }); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, r0 = +R0.value, p = on ? z.p : cov.value * ve.value / 1e4, pc = Math.round(p * 100 + 1e-6), r = r0 * (1 - p), se = 1 - 1 / r0, pv = se / (ve.value / 100), K = sir(r0, p), K0 = sir(r0, 0), i, d, q1 = on && !z.eq, q3 = on && t >= 7.7 && t < 9.7 || on && t >= 14 && t < 16.1, q2 = on && !z.s, ok = r <= 1;
      ctx.save(); ctx.translate(-V.ox, 0); M.page(ctx, c.W / V.sc, H + 2); ctx.restore();
      if (on && t < 3.4){ var tq = h[1], sq = 29; if (M.w(ctx, tq, 23, "b") <= W - 40){ while (M.w(ctx, tq, sq, "b") > W - 40) sq -= 0.5; M.T(ctx, tq, 20, 42, {s: sq, st: "b"}); } else { M.T(ctx, "Faut-il vacciner", 20, 30, {s: 25, st: "b"}); M.T(ctx, "tout le monde ?", 20, 61, {s: 25, st: "b"}); } }
      else if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else M.head(ctx, W, [["R = " + D.fx(r, 2), "BL"], [ok ? " : pas d'épidémie" : " : l'épidémie grandit"]], r0 === 1 ? ["un malade n'en contamine qu'un : rien ne s'emballe", "elle ne peut pas s'emballer"] : pv > 1 ? ["seuil : " + D.fx(se * 100, 0) + " % d'immunisés, hors de portée de ce vaccin", "seuil hors de portée de ce vaccin"] : ["seuil : " + D.fx(se * 100, 0) + " % d'immunisés, soit " + D.fx(Math.ceil(pv * 100 - 1e-9), 0) + " % de vaccinés", "seuil : " + D.fx(se * 100, 0) + " % d'immunisés"]);
      /* formule, puis les nombres */
      M.eq(ctx, [["*R*", "BL"], " = ", ["*R*_{0}", "OR"], " × (1 − ", ["*p*", "VE"], ")"], W / 2, 104, {s: mob ? 29 : 32}); M.eq(ctx, [[D.fx(r, 2), "BL"], " = ", [D.nz(r0, 1), "OR"], " × (1 − ", [D.fx(pc / 100, 2), "VE"], ")"].map(function(e, n){ return n === 0 && (q1 || q3) ? ["?", "BL"] : e; }), W / 2, 142, {s: mob ? 25 : 28});
      /* jauge des immunisés, à glisser ; seuil */
      var J = G.J = {y: 180, x0: mob ? 118 : 146, x1: W - 66}, xj = D.lerp(J.x0, J.x1, p), xs = D.lerp(J.x0, J.x1, se); M.T(ctx, mob ? "immunisés" : "immunisés (*p*)", 20, J.y, {s: 16, st: "i", c: "VE"}); M.line(ctx, [[J.x0, J.y], [J.x1, J.y]], "CL", 5); M.line(ctx, [[J.x0, J.y], [xj, J.y]], "VE", 5); M.T(ctx, pc + " %", W - 16, J.y, {s: 16.5, c: "VE", a: "right"});
      if (!q2 && r0 > 1){ M.line(ctx, [[xs, J.y - 11], [xs, J.y + 11]], "EN", 1.8); M.T(ctx, "seuil " + D.fx(se * 100, 0) + " %", D.clamp(xs, J.x0 + 30, J.x1 - 20), J.y + 21, {s: 14.5, st: "i", a: "center"}); } if (on) M.pt(ctx, xj, J.y, "VE", 7); else M.poi(ctx, xj, J.y, "VE", 8, T0);
      /* arbre des contagions */
      var A0 = arbre(r0, p), n = A0.n, ya = 226, yz = 386, dy = (yz - ya) / n, x0 = mob ? 58 : 74, x1 = W - 16, X = function(d, j){ return x0 + (j + 0.5) / A0.L[d].length * (x1 - x0); }, rr = A0.L.map(function(l){ return Math.min(mob ? 13 : 14, (x1 - x0) / l.length * 0.43); }), av = on ? z.n : 99;
      for (d = 1; d <= n; d++) A0.L[d].forEach(function(o, j){ var xa = X(d - 1, o.m), ya1 = ya + dy * (d - 1) + Math.max(rr[d - 1], 5) + 2, xb = X(d, j), yb = ya + dy * d - Math.max(rr[d], 5) - 3, u = D.clamp(av - (d - 1), 0, 1); if (o.i <= 0){ M.line(ctx, [[xa, ya1], [xb, yb]], M.pale(ctx, "CL", 0.35), 1); return; } M.line(ctx, [[xa, ya1], [xb, yb]], M.pale(ctx, "CL", 0.2), 1); var xe = D.lerp(xa, xb, u), ye = D.lerp(ya1, yb, u); if (o.i === 2){ if (u > 0) M.line(ctx, [[xa, ya1], [xe, ye]], "OR", 1.8); if (u >= 1){ var f = (T0 * 0.55 + d * 0.3 + o.m * 0.13) % 1; M.pt(ctx, D.lerp(xa, xb, f), D.lerp(ya1, yb, f), "OR", 2.2); } } else if (u > 0){ var ua = Math.min(u, 0.80); M.line(ctx, [[xa, ya1], [D.lerp(xa, xb, ua), D.lerp(ya1, yb, ua)]], M.pale(ctx, "OR", 0.35), 1.4, [3, 3]); if (u >= 0.8){ var aa = Math.atan2(yb - ya1, xb - xa), bx = D.lerp(xa, xb, 0.84), by = D.lerp(ya1, yb, 0.84), l = Math.min(7, rr[d] * 0.8 + 1.5); M.line(ctx, [[bx - Math.sin(aa) * l, by + Math.cos(aa) * l], [bx + Math.sin(aa) * l, by - Math.cos(aa) * l]], "VE", 2.6); } } });
      for (d = 0; d <= n; d++){ A0.L[d].forEach(function(o, j){ var vu = av >= d - 0.05, et = vu ? o.i : o.i === 1 || o.i === -1 ? -1 : 0; pers(ctx, X(d, j), ya + dy * d, rr[d], et, 1); }); if (av >= d - 0.05) M.T(ctx, A0.N[d] + " cas", 16, ya + dy * d, {s: mob ? 14.5 : 16.5, st: "i", c: "OR"}); }
      /* courbe de l'épidémie */
      var my = K0.mx, pas = my > 40 ? 20 : my > 18 ? 10 : my > 8 ? 5 : my > 3 ? 2 : 1, y1 = Math.max(pas * 2, Math.ceil(my * 1.06 / pas) * pas), A = G.A = M.axes(ctx, {L: 50, R: W - 32, T: 434, B: 540, x0: 0, x1: 200, y0: 0, y1: y1, quad: true, xt: [0, 50, 100, 150].map(function(v){ return [v, "" + v]; }), yt: (function(){ var a = [], v; for (v = 0; v <= y1 + 1e-9; v += pas * (y1 / pas > 4 ? 2 : 1)) a.push([v, v ? v + " %" : "0"]); return a; })(), nx: "jours", nxb: true, s: 14}), jm = on && t < 7.7 ? z.j : 200;
      function courbe(P, b, col, w, ds){ var L = []; for (i = 0; i <= Math.min(200, b); i++) L.push([A.X(i), A.Y(P[i])]); if (L.length > 1) M.line(ctx, L, col, w, ds); }
      M.T(ctx, mob ? "malades (%)" : "part de malades dans la population", 20, 412, {s: 15, c: "GR"}); if (p > 0.005){ courbe(K0.P, 200, "GR", 1.5, [4, 4]); var ip = K0.P.indexOf(Math.max.apply(0, K0.P)); if (r0 > 1.9) M.T(ctx, "sans vaccin", Math.min(A.X(ip) + 20, A.R - 76), A.Y(K0.mx * 0.9), {s: 14.5, st: "i", c: "GR"}); } courbe(K.P, jm, "OR", 3);
      if (on && p > 0.3 || !on && p > 0.005) { if (!q3){ var ik = K.P.indexOf(Math.max.apply(0, K.P)), pl = K.mx < 0.02 * y1; M.T(ctx, pl ? K.mx < 0.05 ? "pas d'épidémie" : "pic à " + D.nz(K.mx, 1) + " %" : "pic à " + D.nz(K.mx, K.mx < 9.95 ? 1 : 0) + " %", pl ? A.R + 6 : Math.min(A.X(ik) + 20, A.R - 74), pl ? A.Y(0) - 16 : A.Y(K.mx) + (K0.mx - K.mx < 0.25 * y1 && r0 > 1.9 ? 30 : K.mx < 0.3 * y1 ? -17 : -6), {s: 15.5, st: "i", c: "OR", a: pl ? "right" : "left"}); } }
      if (on && t < 7.7){ if (jm > 1 && jm < 200) M.pt(ctx, A.X(jm), A.Y(K.P[Math.round(jm)]), "OR", 5); } else if (!on){ i = Math.round(day.value); M.line(ctx, [[A.X(i), A.Y(K.P[i])], [A.X(i), A.B]], "GR", 1, [3, 3]); M.poi(ctx, A.X(i), A.Y(K.P[i]), "OR", 7, T0); }
      M.leg(ctx, W, H - 24, [["*R* : cas par malade", "BL"], ["*R*_{0} : sans immunité", "OR"], ["*p* : part immunisée", "VE"]], mob ? 14 : 15); V.end();
      /* cases et note */
      ro.set(0, q2 ? "?" : r0 <= 1 ? "aucun (R₀ = 1)" : D.fx(se * 100, 0) + " % d'immunisés"); ro.set(1, pc + " %"); ro.set(2, q1 || q3 ? "?" : D.fx(K.mx, 1) + " %"); ro.set(3, q1 || q3 ? "?" : D.fx(K.fin, 1) + " %");
      if (on) nt("Exemple : R₀ = 3, vaccin efficace à 95 %. Anneau vert : immunisé, il arrête la contagion. Silhouette grise : ni vaccinée ni contaminée, protégée par les autres.");
      else { i = Math.round(day.value); var jr = " Jour " + i + " : " + D.fx(K.P[i], 1) + " % de malades."; if (r0 <= 1) nt("R₀ = 1 : chaque malade n'en contamine qu'un, l'épidémie ne peut pas s'emballer." + jr, "ok"); else if (ok) nt("R = " + D.fx(r, 2) + " : chaque malade contamine " + (r > 0.995 ? "au plus une personne" : "moins d'une personne") + " en moyenne. L'immunité collective est atteinte." + jr, "ok"); else nt("R = " + D.fx(r, 2) + ", plus grand que 1 : l'épidémie démarre. " + (pv > 1 ? "Avec ce vaccin efficace à " + ve.value + " %, le seuil de " + D.fx(se * 100, 0) + " % d'immunisés ne peut pas être atteint." : "Il faudrait vacciner " + D.fx(Math.ceil(pv * 100 - 1e-9), 0) + " % des gens (vaccin efficace à " + ve.value + " %) pour la bloquer.") + jr, "warn"); } }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (lec){ day.set(Math.min(200, day.value + dt * 25)); if (day.value >= 200) lec = false; } render(); }).play();
  }
});
})();
/* </v8 b5-c05-collective> */

/* ---------- VIH ---------- */
/* <v8 b5-c05-vih> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré clair » : un vaisseau en coupe et en volume, les lymphocytes T CD4 emportés par le sang, le virus qui les détruit ; la gélule se glisse sur la courbe */
var H = 620, BL = "#1a5fa8", RO = "#c8372d", VE = "#0f7a5c", VI = "#7a4fb8";
SFA.sim({
  id: "b5-c05-vih", ch: "c05", tag: "Santé",
  titre: "VIH : les lymphocytes CD4 et le traitement",
  resume: "Le virus détruit les lymphocytes T CD4 ; le traitement bloque sa multiplication. Quand commencer ?",
  but: "Regarde le sang au fil des années : les virus infectent les lymphocytes T CD4, s'y multiplient et les détruisent. Glisse la gélule sur la courbe pour choisir l'année où le traitement commence, ou glisse le point pour changer d'année. Cherche jusqu'à quand on peut commencer sans passer sous 200 lymphocytes par µL.",
  aRetenir: "Le VIH infecte les lymphocytes T CD4 : leur nombre baisse lentement (en moyenne, sur des années) puis l'organisme n'est plus protégé : infections opportunistes (SIDA). Un traitement antirétroviral bloque la multiplication du virus : la charge virale devient indétectable, les CD4 remontent, et la personne ne transmet plus le virus par voie sexuelle.",
  piege: "Être séropositif n'est pas être au stade SIDA : sans traitement, il se passe des années, souvent sans symptômes. Et il n'existe ni vaccin ni guérison courante pour le VIH : le traitement est à vie. Modèle simplifié, valeurs d'exemple ; l'évolution varie beaucoup d'une personne à l'autre. En pratique, on traite dès le diagnostic.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.6, T0 = 0, G = {}, drag = 0, yr = 0, run = false, tsv = 9, rnd = B5.rng(31), i, C = [], VP = [], RB = [], BA = [], N = 20;
    var vl = k.slider("Charge virale sans traitement : 10 puissance", 3, 5.5, 0.5, 5, "", stop), art = k.toggle("Traitement antirétroviral", true, stop), ts = k.slider("Début du traitement (année)", 1, 15, 1, 9, "", function(){ stop(); yr = Math.min(20, +ts.value + 3); run = false; });
    k.button("▶ Dérouler 20 ans", function(){ stop(); yr = 0; run = true; }, true);
    var demo = D.demo(k, function(){ vl.set(5); ts.set(9); if (!art.value) art.set(true); drive(0); }), ro = k.readouts(["T CD4 cette année-là", "Virus dans le sang", "Stade", "Stade SIDA sans traitement"]), nt = D.note(k);
    function stop(){ demo.stop(); tsv = +ts.value; run = false; }
    function va(t, L){ var j, r = L[0][1]; for (j = 1; j < L.length; j++) if (t > L[j - 1][0]) r = D.lerp(L[j - 1][1], L[j][1], D.u(t, L[j - 1][0], L[j][0])); return r; }
    function drive(t){ yr = t < 17.2 ? va(t, [[1, 0], [3.2, 0.4], [9.2, 6.68], [12.5, 8.98], [16.4, 20]]) : va(t, [[18.8, 0], [21.5, 20]]); tsv = D.lerp(9, 1, D.ease(D.u(t, 17.5, 18.6))); ts.set(Math.round(tsv)); }
    var TI = [[0, null], [3.2, [["Il détruit des "], ["globules blancs", BL]], ["les lymphocytes T CD4, qui dirigent nos défenses", "les T CD4, qui dirigent nos défenses"]], [9.2, [["Moins de 200 : "], ["stade SIDA", RO]], ["après 6,7 ans, le corps ne se défend plus assez", "après 6,7 ans, défenses trop faibles"]], [12.6, [["On traite "], ["à l'année 9", VE]], ["le virus ne se multiplie plus, les T CD4 remontent", "virus bloqué : les T CD4 remontent"]], [17.2, "Et si on commence plus tôt ?", ["on glisse la gélule de l'année 9 à l'année 1", "de l'année 9 à l'année 1"]], [21.6, [["Le plus tôt possible", VE]], ["dès l'année 1 : jamais moins de 880 T CD4 par µL", "dès l'année 1 : jamais moins de 880 par µL"]]];
    function base(t){ return Math.max(0, 1000 - 40 * (+vl.value - 2) * t); }
    function cd4(t){ if (!art.value || t <= tsv) return base(t); var c0 = base(tsv); return c0 < 900 ? 900 + (c0 - 900) * Math.exp(-0.2 * (t - tsv)) : c0; }
    function vload(t){ var v = +vl.value; return !art.value || t <= tsv ? v : 1.7 + (v - 1.7) * Math.exp(-(t - tsv) / 0.2); }
    function vtx(v){ return v < 1.75 ? "moins de 50" : D.fx(Math.round(Math.pow(10, v - Math.floor(v)) * 10) / 10 * Math.pow(10, Math.floor(v)), 0); }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A; if (!A) return; var z = p.y > A.T - 30, g = z && art.value && Math.abs(p.x - A.X(tsv)) < 24 && (p.y > A.B + 4 || p.y < A.T); if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; } if (type === "down"){ drag = g ? 2 : z ? 1 : 0; if (drag) stop(); }
      if (drag && (type === "down" || type === "drag")){ run = false; if (drag === 2){ ts.set(D.clamp(Math.round(A.ix(p.x)), 1, 15)); tsv = +ts.value; yr = Math.min(20, tsv + 3); } else yr = D.clamp(A.ix(p.x), 0, 20); } if (type === "up") drag = 0; });
    /* ---- positions ---- */
    for (i = 0; i < 21; i++) if (i !== 10) C.push([(i % 7 + 0.5 * (Math.floor(i / 7) % 2)) / 7 + 0.03 * (rnd() - 0.5), (Math.floor(i / 7) + 0.5) / 3 + 0.09 * (rnd() - 0.5), rnd()]); var ORD = [3, 12, 16, 6, 9, 0, 14, 19, 5, 8, 17, 2, 11, 13, 4, 18, 7, 1, 15, 10]; C = ORD.map(function(q){ return C[q]; });
    for (i = 0; i < 40; i++) VP.push([rnd(), rnd(), 0.6 + 0.8 * rnd(), rnd() * 6.28]); for (i = 0; i < 15; i++) RB.push([rnd(), (i % 5 + 0.5) / 5 + 0.1 * (rnd() - 0.5), rnd(), 0.5 + 0.5 * rnd()]); for (i = 0; i < 7; i++) BA.push([rnd(), (i + 0.5) / 7, rnd() * 3]);
    function rouge(ctx, x, y, r, a, e, dk){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.scale(1, e); D.disc(ctx, 0, 0, r, D.rad(ctx, -r * 0.3, -r * 0.3, r * 0.2, r * 1.1, dk ? [[0, "#a8474a"], [1, "#6d2529"]] : [[0, "#f2a29c"], [1, "#d96a65"]])); D.disc(ctx, 0, r * 0.05, r * 0.5, D.rad(ctx, 0, r * 0.15, 0, r * 0.52, dk ? [[0, "#6a2428"], [1, "rgba(106,36,40,0)"]] : [[0, "rgba(193,79,76,.75)"], [1, "rgba(193,79,76,0)"]])); ctx.restore(); }
    /* lymphocyte : cytoplasme mince, gros noyau, récepteurs CD4 en surface */
    function lympho(ctx, x, y, r, inf, T, ph){ var j, a, a0 = ph * 6.28 + T * 0.15, f = inf ? ["#e9dcf8", "#a884d8", "#6a3fae"] : ["#dcebfb", "#7fb0e6", "#2f6fb8"], n = inf ? ["#a988d8", "#5b2f9a"] : ["#6f9fdc", "#1f4f95"]; for (j = 0; j < 11; j++){ a = a0 + j / 11 * 6.2832; D.line(ctx, [[x + Math.cos(a) * r * 0.95, y + Math.sin(a) * r * 0.95], [x + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4)]], f[2], 1.8); D.disc(ctx, x + Math.cos(a) * (r + 4.4), y + Math.sin(a) * (r + 4.4), 1.9, f[2]); }
      ctx.save(); ctx.shadowColor = "rgba(40,20,30,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.1, [[0, f[0]], [0.7, f[1]], [1, f[2]]])); ctx.restore(); D.disc(ctx, x + r * 0.08, y + r * 0.06, r * 0.66, D.rad(ctx, x - r * 0.2, y - r * 0.22, r * 0.05, r * 0.8, [[0, n[0]], [1, n[1]]])); D.disc(ctx, x - r * 0.36, y - r * 0.42, r * 0.17, "rgba(255,255,255,.55)"); }
    function virus(ctx, x, y, r, T){ var j, a; for (j = 0; j < 8; j++){ a = j / 8 * 6.2832 + T; D.line(ctx, [[x, y], [x + Math.cos(a) * (r + 2.6), y + Math.sin(a) * (r + 2.6)]], "#a32619", 1.5); } D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.3, y - r * 0.4, 0, r * 1.1, [[0, "#ffb3a4"], [0.6, "#e5523e"], [1, "#a92a1c"]])); }
    function bacille(ctx, x, y, a, dk){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.shadowColor = "rgba(40,20,30,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.rr(ctx, -13, -5.5, 26, 11, 5.5); ctx.fillStyle = D.lin(ctx, 0, -6, 0, 6, [[0, "#c5d68a"], [1, "#7d9440"]]); ctx.fill(); ctx.restore(); }
    function gelule(ctx, x, y, s){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,40,30,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, x - 17 * s, y - 8.5 * s, 34 * s, 17 * s, 8.5 * s); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.restore(); ctx.save(); D.rr(ctx, x - 17 * s, y - 8.5 * s, 34 * s, 17 * s, 8.5 * s); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, y - 8 * s, 0, y + 8 * s, [[0, "#3fc295"], [1, "#0f7a5c"]]); ctx.fillRect(x, y - 9 * s, 18 * s, 18 * s); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(x - 12 * s, y - 5.5 * s, 24 * s, 2.6 * s); ctx.restore(); D.rr(ctx, x - 17 * s, y - 8.5 * s, 34 * s, 17 * s, 8.5 * s); ctx.strokeStyle = "#0b5f47"; ctx.lineWidth = 1.5; ctx.stroke(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), vb = +vl.value, Cn = cd4(yr), Vn = vload(yr), onT = art.value && yr > tsv, tsi = 20 / (vb - 2), vir = D.clamp((Vn - 1.7) / 3.8, 0, 1), cr = Math.round(Cn / 10) * 10, j, x, y, a;
      if (on && !h[1]){ D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha *= D.u(t, 0, 0.3); D.T(ctx, "VIH : quand faut-il", 24, 33, {s: mob ? 22 : 24, w: 800, a: "left"}); D.T(ctx, "commencer le traitement ?", 24, 61, {s: mob ? 22 : 24, w: 800, a: "left"}); ctx.restore(); }
      else if (on) D.head(ctx, W, h[1], D.pick(ctx, h[2], mob ? 13.5 : 15, 700, W - 46), null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [["Année " + D.nz(Math.floor(yr + 1e-6), 0) + " : "], [D.fx(cr, 0) + " T CD4 par µL", Cn < 200 ? RO : BL]], Cn < 200 ? ["moins de 200 : stade SIDA, infections graves possibles", "moins de 200 : stade SIDA"] : onT ? ["sous traitement, le virus ne se multiplie plus"] : Cn < 500 ? ["les défenses faiblissent, souvent sans symptômes"] : ["les défenses tiennent encore"]);
      /* ---- vaisseau ---- */
      var X0 = 10, X1 = W - 10, Y0 = 92, Y1 = 316, e = 17, L = X1 - X0, ya = Y0 + e, yb = Y1 - e, hh = yb - ya, rc = mob ? 14 : 17, pas = (T0 * 13) / (L + 80), px = function(u, v){ return X0 - 40 + ((u + pas * v) % 1) * (L + 80); };
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, X0, Y0, L, Y1 - Y0, 14); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, ya, 0, yb, dk ? [[0, "#2a131a"], [0.5, "#43222b"], [1, "#250f16"]] : [[0, "#f3cfc8"], [0.22, "#fdeeea"], [0.55, "#fff7f4"], [1, "#efc4bd"]]); ctx.fillRect(X0, Y0, L, Y1 - Y0);
        ctx.globalAlpha = dk ? 0.45 : 0.5; RB.forEach(function(q){ rouge(ctx, px(q[0], 1.7), ya + q[1] * hh, mob ? 15 : 18, q[2] * 3 + T0 * 0.12 * (q[3] - 0.7), 0.45 + 0.5 * Math.abs(Math.sin(q[2] * 6 + T0 * 0.25)), dk); }); ctx.globalAlpha = 1;
        /* paroi : cellules aplaties */
        [[Y0, e], [Y1 - e, e]].forEach(function(z, s){ ctx.fillStyle = D.lin(ctx, 0, z[0], 0, z[0] + e, s ? (dk ? [[0, "#a5545a"], [1, "#5b262c"]] : [[0, "#f0a79f"], [1, "#c9655f"]]) : (dk ? [[0, "#5b262c"], [1, "#a5545a"]] : [[0, "#c9655f"], [1, "#f0a79f"]])); ctx.fillRect(X0, z[0], L, e); for (j = -1; j < L / 74 + 1; j++){ x = X0 + j * 74 + (s ? 30 : 0); D.line(ctx, [[x, z[0]], [x + 8, z[0] + e]], dk ? "rgba(40,10,16,.6)" : "rgba(150,58,54,.45)", 1.4); ctx.fillStyle = dk ? "#5a2027" : "#b3504b"; ctx.beginPath(); ctx.ellipse(x + 40, z[0] + e / 2, 12, 4.4, 0, 0, 6.2832); ctx.fill(); } });
        /* bactéries profitant de la faiblesse */
        var ba = D.clamp((215 - Cn) / 60, 0, 1); if (ba > 0){ ctx.globalAlpha = ba; BA.forEach(function(q, n){ bacille(ctx, px(q[0], 0.8), ya + 14 + q[1] * (hh - 28), q[2] + 0.3 * Math.sin(T0 * 0.6 + n), dk); }); ctx.globalAlpha = 1; }
        /* lymphocytes : les derniers de la liste sont infectés puis éclatent */
        var nf = Cn * N / 1000, nin = onT ? 0 : vir > 0.03 ? 1 + Math.round(4 * vir) : 0, top = Math.ceil(nf - 1e-6); C.forEach(function(q, n){ var al = D.clamp(nf - n, 0, 1); if (al <= 0) return; x = px(q[0], 1); y = ya + rc + 7 + q[1] * (hh - 2 * rc - 14) + 2.5 * Math.sin(T0 * 0.8 + n); var inf = n >= top - nin, r = rc * (0.94 + 0.12 * q[2]); if (al < 1 && !onT){ var u = 1 - al; ctx.save(); ctx.globalAlpha = al; lympho(ctx, x, y, r * (1 + 0.12 * u), true, T0, q[2]); ctx.restore(); for (j = 0; j < 7; j++){ a = j * 0.9 + q[2] * 6; virus(ctx, x + Math.cos(a) * r * (0.9 + 1.1 * u), y + Math.sin(a) * r * (0.9 + 1.1 * u), 3.6, a); } } else { ctx.save(); ctx.globalAlpha = Math.max(0.15, al); lympho(ctx, x, y, r, inf, T0, q[2]); ctx.restore(); if (inf) for (j = 0; j < 4; j++){ var f = (T0 * 0.35 + j / 4 + q[2]) % 1; a = j * 1.7 + q[2] * 9; ctx.save(); ctx.globalAlpha *= Math.min(1, 3 * (1 - f)); virus(ctx, x + Math.cos(a) * (r + 1 + 12 * f), y + Math.sin(a) * (r + 1 + 12 * f), 3.4, a); ctx.restore(); } } });
        /* virus libres */
        var nv = vir * (mob ? 24 : 36); VP.forEach(function(q, n){ var al = D.clamp(nv - n, 0, 1); if (al <= 0) return; ctx.save(); ctx.globalAlpha = al; virus(ctx, px(q[0], 1.25 * q[2]), ya + 8 + (0.5 + 0.48 * Math.sin(q[3] + q[1] * 5 + T0 * 0.35 * q[2])) * (hh - 16), 4.1, q[3] + T0 * 0.5); ctx.restore(); });
        ctx.restore(); D.rr(ctx, X0 + 0.5, Y0 + 0.5, L - 1, Y1 - Y0 - 1, 14); ctx.strokeStyle = dk ? "rgba(255,170,160,.25)" : "rgba(120,40,40,.18)"; ctx.lineWidth = 1; ctx.stroke(); });
      if (onT) D.tag(ctx, "sous traitement", X1 - 10, Y0 + 20, {a: "right", bg: VE, s: 13.5}); if (Cn < 200) D.tag(ctx, "des microbes en profitent", X0 + 10, Y1 - 21, {a: "left", bg: "#66751f", s: 13.5});
      /* légende */
      var Lg = [["lymphocyte T CD4", "#3f7cc4"], ["infecté", VI], ["virus", "#d8432f"]], s0 = mob ? 13 : 14, tw = Lg.reduce(function(z, q){ return z + D.tw(ctx, q[0], s0, 700) + 17; }, 0), g = Math.min(26, (W - 40 - tw) / 2), xx = (W - tw - 2 * g) / 2; Lg.forEach(function(q){ D.raw(ctx, function(){ D.disc(ctx, xx + 5, 332, 5, q[1]); }); D.T(ctx, q[0], xx + 15, 332, {s: s0, w: 700, c: D.INK, a: "left"}); xx += 17 + D.tw(ctx, q[0], s0, 700) + g; });
      /* deux mesures */
      D.card(ctx, 10, 346, W - 20, H - 356); var s1 = mob ? 21 : 25, xm = W * 0.47; D.T(ctx, D.fx(cr, 0), 24, 368, {s: s1, w: 800, c: Cn < 200 ? RO : BL, a: "left"}); D.T(ctx, mob ? "T CD4 par µL" : "T CD4 par µL de sang", 24, 388, {s: 13.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, mob && Vn < 1.75 ? "< 50" : vtx(Vn), xm, 368, {s: s1, w: 800, c: Vn < 1.75 ? VE : RO, a: "left"}); D.T(ctx, mob ? "virus par mL" : "virus par mL de sang", xm, 388, {s: 13.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "année " + D.fx(Math.floor(yr + 1e-6), 0), W - 24, 368, {s: 15, w: 800, c: D.INK, a: "right"});
      /* ---- courbe ---- */
      var A = G.A = D.plot(ctx, {L: 58, R: W - 26, T: 430, B: 552, x0: 0, x1: 20, y0: 0, y1: 1000, xt: [[0, "0"], [5, "5"], [10, "10"], [15, "15"], [20, "20"]], yt: [[0, "0"], [200, "200"], [500, "500"], [1000, "1 000"]]}); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,120,110,.16)" : "rgba(200,55,45,.10)"; ctx.fillRect(A.L, A.Y(200), A.R - A.L, A.B - A.Y(200)); }); D.T(ctx, "T CD4", 24, 412, {s: 13, w: 700, c: BL, a: "left"});
      D.line(ctx, [[A.L, A.Y(200)], [A.R, A.Y(200)]], RO, 1.5, [6, 4]);
      var K = function(f, a0, a1){ var P = [], z; for (z = a0; z < a1 + 0.05; z += 0.05){ var q = Math.min(z, a1); P.push([A.X(q), A.Y(f(q))]); } return P; }, tr = art.value && (!on || t > 12.6); if (!on) D.line(ctx, K(cd4, 0, 20), D.rgba(BL, 0.28), 2.4); if (tr && yr > tsv) D.line(ctx, K(base, tsv, on ? Math.max(tsv, yr) : 20), dk ? "#9aa7ba" : "#8793a3", 1.8, [3, 4]); if (yr > 0.05) D.line(ctx, K(cd4, 0, yr), BL, 3.4);
      D.T(ctx, "stade SIDA", A.R - 6, A.Y(100), {s: 13.5, w: 800, c: RO, a: "right", halo: true});
      if (art.value && (!on || t > 12)){ x = A.X(tsv); D.line(ctx, [[x, A.T - 24], [x, A.B + 2]], VE, 1.8, [5, 4]); var tx = "traitement", dr = x + 10 + D.tw(ctx, tx, 13.5, 800) < A.R; D.T(ctx, tx, x + (dr ? 7 : -7), A.T - 17, {s: 13.5, w: 800, c: VE, a: dr ? "left" : "right", halo: true}); }
      D.dot(ctx, A.X(yr), A.Y(Cn), Cn < 200 ? RO : BL, 6.5);
      /* ruban du virus */
      var y1 = 575, y2 = 591, xs = art.value ? A.X(tsv) : A.R, xn = A.X(yr); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, A.L, y1, A.R - A.L, y2 - y1, 5); ctx.clip(); ctx.fillStyle = dk ? "#26364f" : "#e6eaf0"; ctx.fillRect(A.L, y1, A.R - A.L, y2 - y1); ctx.fillStyle = D.rgba("#d8432f", 0.45 + 0.5 * D.clamp((vb - 3) / 2.5, 0, 1)); ctx.fillRect(A.L, y1, Math.min(xn, xs) - A.L, y2 - y1); if (xn > xs){ ctx.fillStyle = "#3fae86"; ctx.fillRect(xs, y1, xn - xs, y2 - y1); } ctx.restore(); if (xn - xs > 122) D.T(ctx, "indétectable", (xs + 17 + xn) / 2, (y1 + y2) / 2 + 0.5, {s: 13, w: 800, c: "#ffffff"}); }); if (art.value && (!on || t > 12)){ if (!on) D.appel(ctx, xs, 583, 12, VE, T0); gelule(ctx, xs, 583, 1.05); } D.T(ctx, "virus", A.L - 9, (y1 + y2) / 2, {s: 13, w: 700, c: RO, a: "right"}); D.T(ctx, "années", A.R, 601, {s: 13, w: 700, c: D.MUT, a: "right"});
      V.end();
      /* cases et note */
      var mn = 1e9, z; for (z = 0; z <= 20.001; z += 0.01) mn = Math.min(mn, cd4(z)); ro.set(0, D.fx(Cn, 0) + " par µL"); ro.set(1, vtx(Vn) + " par mL"); ro.set(2, Cn < 200 ? "SIDA (moins de 200)" : Cn < 500 ? "défenses affaiblies" : "plus de 500"); ro.set(3, on && t < 9.2 ? "?" : tsi <= 20 ? "après " + D.nz(tsi, 1) + " ans" : "après plus de 20 ans");
      if (on && t < 9.2) nt("Chaque lymphocyte dessiné compte pour 50 par µL de sang. Les violets sont infectés : ils fabriquent des virus, puis éclatent."); else if (!art.value) nt("Sans traitement, les T CD4 passent sous 200 par µL après " + (tsi <= 20 ? D.nz(tsi, 1) + " ans" : "plus de 20 ans") + " dans ce modèle. Plus il y a de virus, plus c'est rapide.", "warn"); else if (mn >= 200) nt("Traitement commencé l'année " + Math.round(tsv) + " : les T CD4 ne descendent jamais sous " + D.fx(Math.floor(mn + 1e-6), 0) + " par µL. En quelques mois, le virus devient indétectable. En réalité, on traite dès le diagnostic.", "ok"); else nt("Traitement commencé l'année " + Math.round(tsv) + " : les T CD4 sont déjà passés sous 200 par µL (année " + D.nz(tsi, 1) + "). Ils remontent, mais lentement. Glisse la gélule plus tôt.", "warn"); }
    k.draw(render); k.loop(function(){ var d = tick(); T0 += d; if (demo.on){ demo.t += d; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (run && !drag){ yr += d * 2; if (yr >= 20){ yr = 20; run = false; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b5-c05-vih> */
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

/*B3D-ADD:b5-3d-anticorps*/
SFA.sim({
  id:"b5-3d-anticorps", ch:"c05", tag:"3D · immunité adaptative",
  titre:"Sélection clonale : un seul lymphocyte B reconnaît l'antigène",
  resume:"Parmi quatre lymphocytes B de spécificités différentes, celui qui reconnaît l'antigène se multiplie et fabrique des anticorps. Teste ensuite la 2e rencontre.",
  but:"Choisis l'antigène du pathogène et avance étape par étape (ou en lecture automatique). Glisse pour tourner la scène. Clique sur « 2e rencontre » à la fin pour comparer la rapidité et l'intensité de la réponse.",
  aRetenir:"Chaque lymphocyte B porte à sa surface des récepteurs d'une seule spécificité, complémentaires d'un seul antigène (clé et serrure). Quand l'antigène se fixe, seul ce lymphocyte est sélectionné et se multiplie (sélection clonale) ; ses descendants deviennent des plasmocytes (qui sécrètent des milliers d'anticorps identiques) et des lymphocytes mémoire. Les anticorps se fixent sur les pathogènes, les neutralisent, les agglutinent et facilitent leur destruction par les phagocytes. À la 2e rencontre, les cellules mémoire rendent la réponse plus rapide et plus forte : c'est le principe du vaccin.",
  piege:"Le pathogène ne « fait pas fabriquer » un anticorps sur mesure : les lymphocytes B de toutes les spécificités existent déjà avant la rencontre, l'antigène ne fait que sélectionner celui qui convient. Et un anticorps ne reconnaît qu'un antigène : l'anticorps contre la grippe ne protège pas contre la rougeole.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(380), cam = B.cam(0.3, 0.6, 8.5);
    var ag = k.seg("Antigène du pathogène", [[0,"A"],[1,"B"],[2,"C"],[3,"D"]], 0, function(){ restart(); });
    var spd = k.slider("Vitesse", 0.3, 2, 0.1, 1, "×");
    var auto = k.toggle("Lecture automatique", true);
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    k.button("Étape suivante", function(){ next(); }, true);
    k.button("2e rencontre (mémoire)", function(){ second(); });
    k.button("Recommencer", function(){ restart(); });
    var ro = k.readouts(["Lymphocytes B sélectionnés", "Plasmocytes", "Anticorps libres", "Pathogènes restants"]);
    var nt = k.note("", "");
    cam.auto = false;
    var COLS = ["#f97316", "#2563eb", "#16a34a", "#9333ea"], NAMES = ["A", "B", "C", "D"];
    var BC = [0, 1, 2, 3].map(function(i){ var a = i * 1.5708 + 0.785; return {x:1.7 * Math.cos(a), z:1.7 * Math.sin(a), i:i}; });
    var stage = 0, sp = 0, mem = false, clones = [], abs = [], pat = [], T = 0, nAb = 0;
    function rnd(){ return Math.random() * 2 - 1; }
    function restart(){ mem = false; reset(); }
    function reset(){ stage = 0; sp = 0; clones = []; abs = []; nAb = 0; pat = []; for (var i = 0; i < 6; i++){ var a = i * 1.047; pat.push({x:0.6 * Math.cos(a), y:0.2 * rnd(), z:0.6 * Math.sin(a), st:0, ph:Math.random() * 6, first:i === 0}); } }
    function second(){ mem = true; reset(); stage = 0; sp = 0; stage = 1; var m = ag.value; clones = []; for (var i = 0; i < 6; i++) clones.push({k:"mem", a:0}); }
    function next(){ if (stage < 6){ stage++; sp = 0; enter(); } }
    function enter(){
      if (stage === 3){ var n = mem ? 14 : 7; clones = clones.filter(function(q){ return q.k === "mem"; }); if (!mem) for (var j = 0; j < 3; j++) clones.push({k:"mem", a:0}); for (var i = 0; i < n; i++) clones.push({k:"pl", a:0}); }
    }
    function step(dt0){
      var dt = dt0 * spd.value; T += dt; sp += dt * (mem ? 0.55 : 0.32);
      if (auto.value && sp > 1 && stage < 6){ next(); }
      var m = ag.value, bc = BC[m];
      pat.forEach(function(p){ p.ph += dt;
        if (p.st === 0){
          if (stage < 1){ p.x += Math.cos(p.ph * 1.3 + p.ph) * dt * 0.1; p.z += Math.sin(p.ph * 0.9) * dt * 0.1; p.y = 0.2 * Math.sin(p.ph); }
          else if (stage === 1 && p.first){ p.x += (bc.x * 0.72 - p.x) * dt * 0.8; p.z += (bc.z * 0.72 - p.z) * dt * 0.8; } else if (stage >= 2 && !p.first){ } else if (stage >= 2){ p.x += (0.3 * Math.cos(p.ph) - p.x) * dt * 0.5; p.z += (0.3 * Math.sin(p.ph) - p.z) * dt * 0.5; }
        }
      });
      if (stage >= 5){ abs.forEach(function(a){ if (!a.bound){ var tg = pat.filter(function(p){ return p.st === 0; }); if (tg.length){ var t = tg[a.tgt % tg.length]; a.x += (t.x - a.x) * dt * 1.4; a.y += (t.y - a.y) * dt * 1.4; a.z += (t.z - a.z) * dt * 1.4; if (Math.hypot(a.x - t.x, a.y - t.y, a.z - t.z) < 0.22){ a.bound = true; t.nb = (t.nb || 0) + 1; } } } });
        pat.forEach(function(p){ if (p.st === 0 && (p.nb || 0) >= 3) p.st = 1; if (p.st === 1){ p.x += (0 - p.x) * dt * 0.5; p.z += (0 - p.z) * dt * 0.5; p.y += (-0.4 - p.y) * dt * 0.5; p.ph += 0; } });
      }
      if (stage >= 4 && abs.length < (mem ? 40 : 18) && Math.random() < dt * (mem ? 22 : 10)){ var pls = clones.filter(function(q){ return q.k === "pl"; }); if (pls.length){ var q = pls[Math.floor(Math.random() * pls.length)]; abs.push({x:q.px || bc.x, y:0.1, z:q.pz || bc.z, tgt:Math.floor(Math.random() * 6), bound:false, ph:Math.random() * 6}); nAb++; } }
    }
    B.drag(c, cam, function(){ render(); });
    function Y(sc, p, col, ph, al){ var c0 = B.hex(col), ca = Math.cos(ph), sa = Math.sin(ph);
      sc.tube([p[0], p[1] - 0.18, p[2]], [p[0], p[1], p[2]], 0.035, c0, al);
      sc.tube([p[0], p[1], p[2]], [p[0] + 0.15 * ca, p[1] + 0.17, p[2] + 0.15 * sa], 0.035, c0, al); sc.tube([p[0], p[1], p[2]], [p[0] - 0.15 * ca, p[1] + 0.17, p[2] - 0.15 * sa], 0.035, c0, al); }
    function render(){
      B.background(c);
      var sc = B.scene(c, cam, Math.min(c.W / 7.6, c.H / 5.4), 4.5), m = ag.value;
      /* plateau */
      var gr = 3.6; sc.poly([[-gr, -0.5, -gr], [gr, -0.5, -gr], [gr, -0.5, gr], [-gr, -0.5, gr]], B.hex("#e8edf6"), [0, 1, 0], 1, "rgba(100,116,139,.3)", true);
      /* lymphocytes B naïfs */
      BC.forEach(function(b, i){
        var sel = stage >= 2 && i === m, dim = stage >= 2 && i !== m, sz = sel && stage >= 2 ? 0.5 : 0.42, al = dim ? 0.28 : 1;
        sc.sphere([b.x, 0, b.z], sz, B.hex("#fde68a"), al, sel ? "#b45309" : null);
        for (var q = 0; q < 6; q++){ var a = q * 1.047 + b.i, rx = b.x + (sz + 0.02) * Math.cos(a) * 0.95, rz = b.z + (sz + 0.02) * Math.sin(a) * 0.95; Y(sc, [rx, 0.25 * (q % 2 ? 1 : -1), rz], COLS[i], a, al); }
        sc.label([b.x, 0.85, b.z], "B " + NAMES[i], dim ? "#94a3b8" : COLS[i], 11, 0, 0);
      });
      /* clones */
      var bc = BC[m];
      var dd = Math.hypot(bc.x, bc.z) || 1, ux = bc.x / dd, uz = bc.z / dd, vx = -uz, vz = ux;
      clones.forEach(function(q, n){
        var vis = (q.k === "mem" && mem && stage < 3) ? 1 : (stage >= 3 ? Math.min(1, sp * 2 + (stage > 3 ? 1 : 0)) : 0);
        var row = Math.floor(n / 5), col = n % 5, dist = (0.85 + row * 0.5) * vis, off = (col - 2) * 0.46 * vis;
        var x = bc.x + ux * dist + vx * off, z = bc.z + uz * dist + vz * off;
        if (q.k === "pl"){ sc.sphere([x, 0, z], 0.22, B.hex("#fbbf24"), 1, "#92400e"); for (var j = 0; j < 3; j++) sc.sphere([x + 0.09 * Math.cos(j * 2.1), 0.07, z + 0.09 * Math.sin(j * 2.1)], 0.04, B.hex("#b45309")); }
        else sc.sphere([x, 0, z], 0.19, B.hex("#bef264"), 1, "#4d7c0f");
        q.px = x; q.pz = z;
      });
      /* pathogènes */
      pat.forEach(function(p){
        var col = B.hex(COLS[m]);
        sc.sphere([p.x, p.y, p.z], 0.17, p.st ? B.hex("#94a3b8") : B.hex("#fca5a5"), p.st ? 0.6 : 1, "#7f1d1d");
        for (var q = 0; q < 6; q++){ var a = q * 1.047 + p.ph * 0.2; sc.sphere([p.x + 0.23 * Math.cos(a), p.y + 0.08 * Math.sin(a * 2), p.z + 0.23 * Math.sin(a)], 0.06, p.st ? B.hex("#94a3b8") : col); }
      });
      /* anticorps libres */
      abs.forEach(function(a){ Y(sc, [a.x, a.y, a.z], COLS[m], a.ph + T * 0.8); });
      if (stage < 1) sc.label([0, 0.7, 0], "pathogène (antigène " + NAMES[m] + ")", "#7f1d1d", 11, 0, 0);
      sc.flush(); B.hint(c);
      var left = pat.filter(function(p){ return p.st === 0; }).length, pls = clones.filter(function(q){ return q.k === "pl"; }).length, nCl = clones.length;
      ro.set(0, stage >= 2 ? (stage >= 3 ? 1 + nCl : 1) : 0); ro.set(1, stage >= 3 ? pls : 0); ro.set(2, abs.filter(function(a){ return !a.bound; }).length); ro.set(3, left);
      var ST = ["Un pathogène porteur de l'antigène " + NAMES[m] + " pénètre dans l'organisme. Quatre lymphocytes B de spécificités différentes sont présents (A, B, C, D).",
        "Reconnaissance : l'antigène " + NAMES[m] + " se fixe sur les récepteurs du lymphocyte B " + NAMES[m] + " (forme complémentaire, comme une clé dans une serrure). Les autres lymphocytes ne le reconnaissent pas.",
        "Sélection clonale : seul le lymphocyte B " + NAMES[m] + " est activé. Les trois autres restent inchangés.",
        "Prolifération : le lymphocyte sélectionné se divise en un clone de cellules identiques : des plasmocytes (jaunes) et des cellules mémoire (vertes).",
        "Les plasmocytes sécrètent un grand nombre d'anticorps identiques, de même spécificité que le récepteur d'origine.",
        "Neutralisation : les anticorps se fixent sur les antigènes, agglutinent les pathogènes (gris) qui seront détruits par les phagocytes.",
        "Réponse terminée. Les cellules mémoire (vertes) restent : clique sur « 2e rencontre » pour voir une réponse plus rapide et plus forte."];
      var s = Math.min(stage, 6);
      nt.set((mem && stage <= 1 ? "2e rencontre : des cellules mémoire sont déjà là. " : "") + ST[s], stage === 6 ? "ok" : "");
    }
    k.draw(render);
    reset();
    var L = k.loop(function(dt){ B.spin(cam, dt, 0.25); step(dt); render(); });
    L.play();
  }
});
/*B3D-ADD-END:b5-3d-anticorps*/
