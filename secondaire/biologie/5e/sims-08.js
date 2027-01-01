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
/* Chapitre 8 · Appareils reproducteurs et gamétogenèse */
(function(){
/* stock d'ovocytes (nombre dans les deux ovaires), valeurs moyennes d'ordre de grandeur */
var OV = [[0, 1.0e6], [12, 3.5e5], [25, 1.2e5], [37, 2.5e4], [45, 6e3], [51, 1e3], [60, 2e2]];
function ovo(a){ return Math.pow(10, B5.interp(OV.map(function(p){ return [p[0], Math.log10(p[1])]; }), a)); }
function sper(a){ return a <= 13 ? 0 : 1e8 * 365 * (a - 13); }

/* <v8 b5-c08-gametes-age> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : un ovaire et un testicule coupés en deux, en volume ; le stock d'ovocytes se vide point par point, le testicule produit sans arrêt */
var H = 620, OR = "#b85c00", BL = "#1a5fa8";
SFA.sim({
  id: "b5-c08-gametes-age", ch: "c08", tag: "Ordres de grandeur",
  titre: "Ovocytes et spermatozoïdes : un stock contre une production",
  resume: "De la naissance à 60 ans : le stock d'ovocytes de l'ovaire se vide, le testicule produit des spermatozoïdes sans arrêt depuis la puberté.",
  but: "Glisse l'âge sur le graphique (ou avec le curseur). À gauche, l'ovaire coupé en deux : chaque point représente 10 000 ovocytes, et à chaque cycle un follicule mûrit puis libère son ovocyte. À droite, le testicule : la loupe montre un tube séminifère, où naissent les spermatozoïdes. Cherche à quel âge il reste moins de 1 % du stock de la naissance.",
  aRetenir: "Les ovocytes sont formés avant la naissance (≈ 1 à 2 millions à la naissance) puis disparaissent peu à peu : il en reste ≈ 300 000 à la puberté et ≈ 1 000 à la ménopause. Seuls ≈ 400 à 500 sont ovulés dans une vie. Les spermatozoïdes, eux, sont produits en continu depuis la puberté : de l'ordre de 100 millions par jour (≈ 1 000 par seconde).",
  piege: "Ovule et ovocyte ne sont pas la même chose : ce qui est libéré à l'ovulation est un ovocyte II, qui ne devient un ovule qu'à la fécondation. Et les ovaires ne fabriquent pas de nouveaux ovocytes à l'âge adulte : presque tous disparaissent sans jamais être ovulés. Valeurs moyennes arrondies ; il existe de grandes variations individuelles.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, TAU = 6.28319, G = {}, drag = false, z = {}, rnd = B5.rng(17), F = [], i, j;
    var a = k.slider("Âge", 0, 60, 1, 30, "ans", stop), demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Ovocytes restants", "Ovulations depuis la puberté", "Spermatozoïdes produits depuis la puberté", "Part du stock de naissance ovulée"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); a.set(Math.round(+a.value)); } z = {}; }
    /* ---- modèle (ovo et sper sont définis en tête du chapitre) ---- */
    function r2(v){ if (v <= 0) return 0; var p = Math.pow(10, Math.floor(Math.log10(v)) - 1); return Math.round(v / p) * p; }
    function nb(v){ return v >= 1e9 ? D.fx(r2(v) / 1e9, r2(v) < 1e10 ? 1 : 0) + " milliards" : D.fx(r2(v), 0); }
    function ovul(A){ return A < 12 ? 0 : Math.min(450, 12 * (Math.min(A, 51) - 12)); }
    /* ---- démo ---- */
    function drive(t){ z = {d: 1, A: t < 1 ? 0 : t < 5 ? 13 * D.ease(D.u(t, 1, 4.6)) : 13 + 38 * D.ease(D.u(t, 11.6, 17)), q: t < 4.7, qs: t < 8}; if (t >= 5 && t < 11.6) z.A = 13 + 2 * D.ease(D.u(t, 7.4, 8.2)); if (t >= 11.6) z.A = 15 + 36 * D.ease(D.u(t, 11.6, 17)); a.set(Math.round(z.A)); }
    var TI = [[0, ""],
      [4.7, [["À 13 ans : il en reste "], ["un tiers", OR]], ["les autres ont disparu sans être libérés", "les autres ont disparu"]],
      [8, [["1 000 spermatozoïdes", BL], [" par seconde"]], ["le testicule en produit sans arrêt dès la puberté", "produits sans arrêt dès la puberté"]],
      [11.6, "On avance jusqu'à 51 ans"],
      [17.2, [["À 51 ans : "], ["1 000 ovocytes", OR]], ["sur 1 million à la naissance : c'est la ménopause", "sur 1 million à la naissance"]],
      [21.6, [["Les ovocytes s'épuisent", OR]], ["le testicule, lui, produit sans arrêt", "le testicule, lui, produit sans arrêt"]]];
    /* ---- follicules en réserve : 100 points répartis régulièrement dans la couche externe de l'ovaire (spirale de tournesol) ---- */
    function semis(N){ var L = [], i; for (i = 0; i < N; i++){ var q = Math.sqrt((i + 0.5) / N), g = i * 2.399963, p = {x: Math.cos(g) * q, y: Math.sin(g) * q}; if (q > 0.56 && q < 0.915 && Math.hypot(p.x - 0.50, p.y + 0.52) > 0.17 && Math.hypot(p.x + 0.94, p.y - 0.22) > 0.26) L.push(p); } return L; }
    for (i = 150; F.length < 100; i++) F = semis(i); F.length = 100;
    F = F.map(function(p){ return [rnd(), p]; }).sort(function(p, q){ return p[0] - q[0]; }).map(function(p){ return p[1]; });
    /* ---- gestes ---- */
    c.pointer(function(type, pp){ var p = V.pt(pp), A = G.A, ok = A && p.y > A.T - 14 && p.x > A.L - 16 && p.x < A.R + 18; if (type === "move"){ c.cv.style.cursor = ok ? "ew-resize" : "default"; return; } if (type === "up"){ drag = false; return; } if (type === "down") drag = ok; if (!drag) return; a.set(D.clamp(Math.round(A.ix(p.x)), 0, 60)); stop(); k.redraw(); });
    /* ---- outils de dessin ---- */
    function trace(x, P, f){ x.beginPath(); P.forEach(function(q, i){ x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); if (f) x.closePath(); }
    function tube(x, P, w, col){ x.save(); x.lineCap = x.lineJoin = "round"; [[w * 1.28, D.shade(col, -0.34), 0], [w, col, 0], [w * 0.36, D.shade(col, 0.5), -0.17]].forEach(function(o){ x.strokeStyle = o[1]; x.lineWidth = o[0]; x.save(); x.translate(w * o[2], w * o[2]); trace(x, P); x.stroke(); x.restore(); }); x.restore(); }
    function contour(rx, ry, n){ var P = [], i, u, e; for (i = 0; i < 90; i++){ u = i / 90 * TAU; e = 1 - n * Math.exp(-Math.pow((u - 2.9) / 0.34, 2)); P.push([Math.cos(u) * rx * e, Math.sin(u) * ry * e * (1 + 0.05 * Math.cos(u))]); } return P; }
    /* demi-organe : épaisseur derrière, puis face coupée */
    function bloc(x, P, col, ep){ var i; x.save(); x.shadowColor = "rgba(40,20,30,.28)"; x.shadowBlur = 16; x.shadowOffsetY = 9; x.translate(0, ep); trace(x, P, 1); x.fillStyle = D.shade(col, -0.34); x.fill(); x.restore(); for (i = ep; i >= 0; i -= 1){ x.save(); x.translate(0, i); trace(x, P, 1); x.fillStyle = D.shade(col, -0.34 + 0.26 * (1 - i / ep)); x.fill(); x.restore(); } }
    /* ---- ovaire ---- */
    function cellule(x, X, Y, r, al){ x.save(); x.globalAlpha *= al; D.disc(x, X + r * 0.15, Y + r * 0.3, r * 1.08, "rgba(120,50,30,.25)"); x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fillStyle = D.rad(x, X - r * 0.35, Y - r * 0.4, r * 0.1, r * 1.3, [[0, "#fff8e4"], [0.55, "#fbd997"], [1, "#e39a3c"]]); x.fill(); x.strokeStyle = "#b85c00"; x.lineWidth = Math.max(0.9, r * 0.24); x.stroke(); D.disc(x, X, Y, r * 0.36, "#a34a00"); x.restore(); }
    function ovaire(x, cx, cy, rx, ry, A, T){ var P = contour(rx, ry, 0.10), i, s = rx / 100, nd = ovo(A) / 1e4, fert = A >= 12 && A < 51;
      x.save(); x.translate(cx, cy);
      /* ligament et vaisseaux, du côté du hile */
      tube(x, [[-rx * 0.80, ry * 0.22], [-rx * 1.02, ry * 0.34], [-rx * 1.24, ry * 0.30]], 15 * s, "#e7b3a6"); tube(x, [[-rx * 0.8, ry * 0.15], [-rx * 1.05, ry * 0.25], [-rx * 1.24, ry * 0.20]], 4.6 * s, "#d2463c"); tube(x, [[-rx * 0.8, ry * 0.32], [-rx * 1.04, ry * 0.44], [-rx * 1.24, ry * 0.42]], 4.6 * s, "#7b6fb5");
      bloc(x, P, "#e7a59c", 13 * s); trace(x, P, 1); x.fillStyle = "#fdf0ea"; x.fill(); x.strokeStyle = "#c97b72"; x.lineWidth = 1.4; x.stroke();
      x.save(); x.scale(0.955, 0.945); trace(x, P, 1); x.fillStyle = D.rad(x, -rx * 0.2, -ry * 0.3, 6, rx * 1.15, [[0, "#fbded2"], [0.7, "#f6c8ba"], [1, "#eab0a2"]]); x.fill(); x.clip();
      for (i = 0; i < 150; i++){ x.fillStyle = "rgba(176,92,80,.16)"; x.beginPath(); x.arc(((i * 0.618) % 1 * 2 - 1) * rx, ((i * 0.414) % 1 * 2 - 1) * ry, 1.1, 0, TAU); x.fill(); }
      /* zone centrale, avec ses vaisseaux */
      x.save(); x.scale(rx, ry); x.fillStyle = D.rad(x, -0.16, 0.06, 0.05, 0.60, [[0, "rgba(219,112,98,.85)"], [0.72, "rgba(228,140,124,.62)"], [1, "rgba(228,140,124,0)"]]); x.beginPath(); x.ellipse(-0.18, 0.06, 0.62, 0.56, 0, 0, TAU); x.fill(); x.restore();
      x.lineCap = "round"; [["#c23a31", 0, 1], ["#7467ad", 0.10, 1]].forEach(function(v, m){ x.strokeStyle = v[0]; [[0.30, -0.24, 3.2], [0.34, 0.14, 3], [0.10, 0.38, 2.2], [0.02, -0.36, 2.2]].forEach(function(e, n){ x.lineWidth = e[2] * s; x.beginPath(); x.moveTo(-rx * 0.98, ry * (0.16 + v[1] * 1.4)); x.bezierCurveTo(-rx * 0.6, ry * (0.16 + v[1]), -rx * 0.2, ry * (0.10 + v[1]), rx * (e[0] - 0.12 * m), ry * (e[1] + v[1] * 1.1)); x.stroke(); }); });
      x.restore();
      /* réserve : un point = 10 000 ovocytes */
      var rc = Math.min(4.7, 4.7 * s * 1.06); for (i = 0; i < Math.min(100, Math.ceil(nd - 1e-9)); i++){ var f = F[i], al = i + 1 <= nd ? 1 : Math.max(0.3, nd - i); cellule(x, f.x * rx * 0.985, f.y * ry * 0.975, rc, al); }
      /* un cycle : un follicule mûrit, puis libère son ovocyte */
      if (fert){ var u = (T / 2.9) % 1, X = rx * 0.50, Y = -ry * 0.52, rm = 22 * s, r = D.lerp(5 * s, rm, D.ease(D.u(u, 0, 0.64))), o = D.u(u, 0.70, 1), sm = D.ease(D.u(u, 0.68, 0.9));
        if (u < 0.70){ D.disc(x, X + 1, Y + 2, r * 1.06, "rgba(120,50,30,.28)"); x.beginPath(); x.arc(X, Y, r, 0, TAU); x.fillStyle = "#f6cf8c"; x.fill(); x.strokeStyle = "#b9762a"; x.lineWidth = 1.5; x.stroke(); x.beginPath(); x.arc(X, Y, r * 0.76, 0, TAU); x.fillStyle = D.rad(x, X - r * 0.25, Y - r * 0.3, 1, r, [[0, "#ffffff"], [1, "#cfe6f2"]]); x.fill(); cellule(x, X + r * 0.42, Y - r * 0.36, Math.max(3.4 * s, r * 0.27), 1); }
        else { x.save(); x.globalAlpha *= 1 - D.u(u, 0.92, 1); D.disc(x, X, Y, D.lerp(rm * 0.95, rm * 0.5, sm), "#c98a2a"); D.disc(x, X, Y, D.lerp(rm * 0.82, rm * 0.40, sm), "#f6d06a"); x.restore(); var ex = X + rm * 0.4 + o * rx * 0.34, ey = Y - rm * 0.3 - o * ry * 0.46; x.save(); x.globalAlpha *= 1 - D.u(o, 0.75, 1); x.beginPath(); x.arc(ex, ey, rm * 0.46, 0, TAU); x.fillStyle = "rgba(251,217,151,.5)"; x.fill(); cellule(x, ex, ey, rm * 0.29, 1); x.restore(); } }
      x.restore(); }
    /* ---- testicule ---- */
    function sperme(x, X, Y, an, s, ph){ x.save(); x.translate(X, Y); x.rotate(an); x.strokeStyle = "#1a5fa8"; x.lineWidth = Math.max(1, s * 0.26); x.lineCap = "round"; x.beginPath(); x.moveTo(-s, 0); for (var i = 1; i <= 8; i++) x.lineTo(-s - i * s * 0.62, Math.sin(ph - i * 0.9) * s * 0.11 * i); x.stroke(); x.beginPath(); x.ellipse(0, 0, s, s * 0.68, 0, 0, TAU); x.fillStyle = "#2f7fd0"; x.fill(); x.strokeStyle = "#134a86"; x.lineWidth = 0.9; x.stroke(); x.restore(); }
    function long(P){ var s = [0], i; for (i = 1; i < P.length; i++) s.push(s[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return s; }
    function sur(P, s, d){ var i = 1; d = D.clamp(d, 0, s[s.length - 1]); while (i < s.length - 1 && s[i] < d) i++; var u = (d - s[i - 1]) / (s[i] - s[i - 1] || 1); return [D.lerp(P[i - 1][0], P[i][0], u), D.lerp(P[i - 1][1], P[i][1], u), Math.atan2(P[i][1] - P[i - 1][1], P[i][0] - P[i - 1][0])]; }
    function bez(p0, p1, p2, p3, n){ var P = [], i, t, m; for (i = 0; i <= n; i++){ t = i / n; m = 1 - t; P.push([0, 1].map(function(e){ return m * m * m * p0[e] + 3 * m * m * t * p1[e] + 3 * m * t * t * p2[e] + t * t * t * p3[e]; })); } return P; }
    function testicule(x, cx, cy, rx, ry, act, T, lr){ var s = ry / 84, P = contour(rx, ry, 0), i, j, R = [rx * 0.62, -ry * 0.30], col = act > 0.5 ? "#e0a070" : "#ddb296";
      x.save(); x.translate(cx, cy);
      var EP = bez([rx * 0.34, -ry * 0.92], [rx * 1.14, -ry * 1.12], [rx * 1.36, ry * 0.25], [rx * 0.80, ry * 0.78], 30), DF = bez([rx * 0.80, ry * 0.78], [rx * 0.98, ry * 1.06], [rx * 1.34, ry * 0.62], [rx * 1.26, -ry * 0.1], 16).concat(bez([rx * 1.26, -ry * 0.1], [rx * 1.22, -ry * 0.8], [rx * 1.20, -ry * 1.0], [rx * 1.22, -ry * 1.36], 14).slice(1));
      tube(x, DF, 6.5 * s, "#d98f86"); bloc(x, P, "#d9a99e", 13 * s); trace(x, P, 1); x.fillStyle = "#fffaf4"; x.fill(); x.strokeStyle = "#bb8378"; x.lineWidth = 1.4; x.stroke();
      x.save(); x.scale(0.93, 0.945); trace(x, P, 1); x.fillStyle = D.rad(x, -rx * 0.3, -ry * 0.3, 5, ry * 1.35, [[0, "#fdf0dc"], [1, "#efd0aa"]]); x.fill(); x.clip();
      /* lobules : un tube pelotonné entre deux cloisons, tous convergent vers le même point */
      for (i = 0; i < 9; i++){ var g0 = 1.15 + i * 0.475, L = ry * 2, g1 = g0 + 0.2375, B = [], n = 34; var hx = Math.cos(g1), hy = Math.sin(g1), dm = 0; while (dm < 3 * ry && Math.pow((R[0] + hx * dm) / (rx * 0.93), 2) + Math.pow((R[1] + hy * dm) / (ry * 0.93), 2) < 1) dm += 2;
        for (j = 0; j <= n * 4; j++){ var u = j / (n * 4), dd = ry * 0.16 + (dm - ry * 0.2) * u, am = Math.tan(0.2) * dd * 0.80, ns = Math.max(3, dm / (13.5 * s)); B.push([R[0] + hx * dd - hy * Math.sin(u * ns * Math.PI) * am, R[1] + hy * dd + hx * Math.sin(u * ns * Math.PI) * am]); }
        tube(x, B, 6.2 * s, col); x.strokeStyle = "#fffaf4"; x.lineWidth = 2.4 * s; x.beginPath(); x.moveTo(R[0], R[1]); x.lineTo(R[0] + Math.cos(g0) * L, R[1] + Math.sin(g0) * L); x.stroke(); }
      D.disc(x, R[0], R[1], 9 * s, "#f3dcc0"); x.restore();
      tube(x, bez([R[0], R[1]], [rx * 0.8, -ry * 0.5], [rx * 0.6, -ry * 0.8], [rx * 0.34, -ry * 0.92], 8), 4.5 * s, "#e7b08f"); tube(x, EP, 15 * s, "#d98f86"); x.strokeStyle = "rgba(140,66,58,.45)"; x.lineWidth = 1.3; var sE = long(EP); for (i = 1; i < 17; i++){ var e = sur(EP, sE, sE[sE.length - 1] * i / 17); x.beginPath(); x.arc(e[0], e[1], 6.4 * s, e[2] - 1.2, e[2] + 1.2); x.stroke(); }
      /* la sortie : les spermatozoïdes défilent dans l'épididyme puis le canal déférent */
      if (act > 0.02){ var Q = EP.concat(DF.slice(1)), sQ = long(Q), tt = sQ[sQ.length - 1]; for (i = 0; i < 9; i++){ var f = (i / 9 + T * 0.085) % 1, q = sur(Q, sQ, f * tt); x.save(); x.globalAlpha *= act * Math.min(1, f * 8, (1 - f) * 8); sperme(x, q[0], q[1], q[2], 3.5 * Math.max(0.85, s), T * 9 + i * 2); x.restore(); } }
      /* loupe : un tube séminifère coupé en travers */
      var lx = -rx * 1.08 + lr * 0.72, ly = ry * 0.98 - lr * 0.42, px = -rx * 0.28, py = ry * 0.02; x.strokeStyle = "#13233a"; x.lineWidth = 1.5; x.beginPath(); x.arc(px, py, 7 * s, 0, TAU); x.stroke(); x.beginPath(); x.moveTo(px - 2, py + 7 * s); x.lineTo(lx + lr * 0.25, ly - lr * 0.9); x.stroke();
      x.save(); x.shadowColor = "rgba(20,30,50,.35)"; x.shadowBlur = 10; x.shadowOffsetY = 4; D.disc(x, lx, ly, lr + 3, "#ffffff"); x.restore(); x.beginPath(); x.arc(lx, ly, lr + 1.5, 0, TAU); x.strokeStyle = "#13233a"; x.lineWidth = 2; x.stroke(); x.save(); x.beginPath(); x.arc(lx, ly, lr, 0, TAU); x.clip(); x.translate(lx, ly); x.fillStyle = "#f9e6cf"; x.fillRect(-lr, -lr, 2 * lr, 2 * lr); D.disc(x, 0, 0, lr * 0.92, "#c98a5e"); D.disc(x, 0, 0, lr * 0.87, act > 0.5 ? "#f3c9a0" : "#eed3b8"); D.disc(x, 0, 0, lr * D.lerp(0.16, 0.44, act), "#fffdf8");
      function cel(r, n, o, rr, cc, no, al){ x.save(); x.globalAlpha *= al; for (var i = 0; i < n; i++){ var g = (i + o) / n * TAU, X = Math.cos(g) * r, Y = Math.sin(g) * r; x.beginPath(); x.arc(X, Y, rr, 0, TAU); x.fillStyle = cc; x.fill(); x.strokeStyle = "rgba(120,62,30,.55)"; x.lineWidth = 0.9; x.stroke(); D.disc(x, X, Y, rr * 0.5, no); } x.restore(); }
      cel(lr * 0.755, 15, 0, lr * 0.115, "#f7ddc4", "#8a5a80", 1); cel(lr * 0.585, 12, 0.4, lr * 0.095, "#fbe7d2", "#6e62b0", act);
      if (act > 0.02) for (i = 0; i < 12; i++){ var g = i / 12 * TAU + 0.12 + T * 0.10, rr = lr * (0.40 - 0.03 * Math.sin(T * 2 + i * 1.7)); x.save(); x.globalAlpha *= act; sperme(x, Math.cos(g) * rr, Math.sin(g) * rr, g, lr * 0.062, T * 8 + i); x.restore(); }
      x.restore(); x.restore(); }
    function question(x, W, L, al){ D.card(x, 10, 10, W - 20, 72); x.save(); x.globalAlpha *= al; L.forEach(function(t, i){ D.T(x, t, 24, 31 + i * 29, {s: W < 420 ? 20 : 24, w: 800, a: "left"}); }); x.restore(); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), A = on ? z.A : +a.value, Ai = Math.round(A), o = ovo(A), act = on ? D.ease(D.u(t, 8, 8.8)) : A > 13 ? 1 : 0, s = sper(A), ov = ovul(Ai), hx = W / 4, rx, ry;
      if (on && t < 4.7) question(ctx, W, ["Ovocytes ou spermatozoïdes :", "lesquels s'épuisent ?"], D.u(t, 0, 0.3)); else if (on) D.head(ctx, W, h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3));
      else D.head(ctx, W, [[Ai + (Ai < 2 ? " an : " : " ans : ")], [D.fx(r2(ovo(Ai)), 0) + " ovocytes", OR]], Ai <= 13 ? ["le testicule ne produit pas encore de spermatozoïdes", "pas encore de spermatozoïdes"] : Ai >= 51 ? ["après la ménopause, le testicule produit toujours", "le testicule, lui, produit toujours"] : ["et 1 000 spermatozoïdes de plus chaque seconde", "1 000 spermatozoïdes par seconde"]);
      /* noms, organes, nombres */
      rx = Math.min(104, W / 4 - 12); ry = mob ? 70 : 76; var cy = mob ? 212 : 210, ox = hx + (mob ? 6 : 8), tx = W - hx - (mob ? 9 : 10), trx = mob ? 54 : 66, tr = mob ? 74 : 82;
      D.T(ctx, "ovaire, coupé", ox, 107, {s: 15, w: 800}); D.T(ctx, "testicule, coupé", tx, 107, {s: 15, w: 800});
      D.raw(ctx, function(){ ovaire(ctx, ox, cy, rx, ry, A, T0); testicule(ctx, tx, cy, trx, tr, act, T0, mob ? 36 : 43); });
      var we = D.tw(ctx, "= 10 000 ovocytes", mob ? 13 : 14, 700) + 12; D.raw(ctx, function(){ cellule(ctx, ox - we / 2 + 2, cy + ry + 32, 4.6, 1); }); D.T(ctx, "= 10 000 ovocytes", ox - we / 2 + 12, cy + ry + 32, {s: mob ? 13 : 14, w: 700, c: D.MUT, a: "left"});
      D.T(ctx, D.fx(r2(o), 0), ox, 344, {s: mob ? 25 : 29, w: 800, c: OR}); D.T(ctx, "ovocytes en réserve", ox, 369, {s: mob ? 13.5 : 14.5, w: 700, c: D.MUT}); var n1 = act > 0.5 ? D.fx(1000, 0) : "0", sn = mob ? 25 : 29, s2 = mob ? 13.5 : 15, w1 = D.tw(ctx, n1, sn, 800), w2 = D.tw(ctx, "par seconde", s2, 800) + 6; D.T(ctx, n1, tx - (w1 + w2) / 2, 344, {s: sn, w: 800, c: BL, a: "left"}); D.T(ctx, "par seconde", tx + (w1 + w2) / 2, 346, {s: s2, w: 800, c: BL, a: "right"}); D.T(ctx, "spermatozoïdes produits", tx, 369, {s: mob ? 13 : 14.5, w: 700, c: D.MUT});
      /* deux courbes, un seul axe des âges */
      var y0 = 386; D.card(ctx, 10, y0, W - 20, H - y0 - 12); var L = 30, R = W - 30, B1 = y0 + 113, B2 = y0 + 189, X = function(v){ return L + v / 60 * (R - L); }, T1 = y0 + 43, T2 = y0 + 150, Y1 = function(v){ return B1 - v / 1e6 * (B1 - T1); }; G.A = {L: L, R: R, T: y0, ix: function(px){ return (px - L) / (R - L) * 60; }};
      D.T(ctx, "ovocytes en réserve", L, y0 + 19, {s: 14, w: 800, c: OR, a: "left"}); D.T(ctx, mob ? "spermatozoïdes par jour" : "spermatozoïdes produits par jour", L, y0 + 134, {s: 14, w: 800, c: BL, a: "left"});
      for (i = 0; i <= 60; i += 10){ D.line(ctx, [[X(i), T1], [X(i), B1]], "rgba(120,135,160,.20)", 1); D.line(ctx, [[X(i), T2 - 2], [X(i), B2]], "rgba(120,135,160,.20)", 1); var tl = i === 60 ? "60 ans" : "" + i; if (Math.abs(X(i) - D.clamp(X(A), 46, W - 46)) > (i === 60 ? 62 : 42)) D.T(ctx, tl, i === 60 ? X(i) + 12 : X(i), B2 + 16, {s: 13, w: 700, c: D.MUT, a: i === 60 ? "right" : "center"}); } D.line(ctx, [[L, B1], [R, B1]], D.MUT, 1.4); D.line(ctx, [[L, B2], [R, B2]], D.MUT, 1.4);
      var al = on ? 0 : 0.16, K = [], m, e1 = on ? A : 60; for (m = 0; m <= 60; m += 0.5) K.push([X(m), Y1(ovo(m))]); var KA = K.filter(function(q, i){ return i / 2 < A; }).concat([[X(A), Y1(o)]]);
      function aire(P, B, col, al){ ctx.beginPath(); ctx.moveTo(P[0][0], B); P.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(P[P.length - 1][0], B); ctx.closePath(); ctx.fillStyle = D.rgba(col, al); ctx.fill(); }
      aire(KA, B1, OR, 0.18); if (!on) D.line(ctx, K, D.rgba(OR, 0.4), 2, [5, 4]); D.line(ctx, KA, OR, 3.2);
      var on2 = on ? t >= 8 : true, yP = T2 + 4, fin = on ? A : 60; if (on2){ var K2 = [[X(0), B2], [X(Math.min(13, A)), B2]], m2 = act; if (A > 13) K2 = K2.concat([[X(13), D.lerp(B2, yP, m2)], [X(A), D.lerp(B2, yP, m2)]]); if (A > 13) aire(K2.slice(2), B2, BL, 0.18); D.line(ctx, K2, BL, 3.2); if (!on && A < 60) D.line(ctx, A < 13 ? [[X(A), B2], [X(13), B2], [X(13), yP], [X(60), yP]] : [[X(A), yP], [X(60), yP]], D.rgba(BL, 0.45), 2, [5, 4]); var dr = A > 13 && A < 40; if (!on || A > 40) D.T(ctx, "100 millions", dr ? X(60) - 6 : X(13) + 12, (yP + B2) / 2 + 1, {s: 13.5, w: 800, c: BL, a: dr ? "right" : "left", halo: true}); }
      if (!on || t > 0){ D.T(ctx, "1 million", X(0) + 12, Y1(1e6) - 1, {s: 13.5, w: 800, c: OR, a: "left", halo: true}); }
      /* repère d'âge */
      D.line(ctx, [[X(A), Y1(o)], [X(A), B1]], D.INK, 1.5, [5, 4]); D.line(ctx, [[X(A), T2 - 2], [X(A), B2 + 5]], D.INK, 1.5, [5, 4]); D.dot(ctx, X(A), Y1(o), OR, 6); if (on2) D.dot(ctx, X(A), A > 13 ? D.lerp(B2, yP, act) : B2, BL, 6); var ta = Ai + (Ai < 2 ? " an" : " ans"), wa = D.tagW(ctx, ta, 14); D.tag(ctx, ta, D.clamp(X(A), 18 + wa / 2, W - 18 - wa / 2), B2 + 16, {s: 14, c: D.INK}); if (!on) D.appel(ctx, X(A), Y1(o), 7, OR, T0);
      V.end();
      ro.set(0, on && z.q ? "?" : (Ai ? "≈ " : "") + D.fx(r2(ovo(Ai)), 0) + " (" + D.nz(100 * ovo(Ai) / OV[0][1], ovo(Ai) < 1e4 ? 2 : 0) + " %)"); ro.set(1, on && z.q ? "?" : D.fx(ov, 0)); ro.set(2, on && z.qs ? "?" : Ai > 13 ? "≈ " + nb(sper(Ai)) : "aucun"); ro.set(3, on && z.q ? "?" : Ai < 12 ? "0 %" : D.nz(100 * ov / OV[0][1], 3) + " %");
      if (on) nt("Chaque point de l'ovaire représente 10 000 ovocytes, chacun dans son follicule. Ils sont tous formés avant la naissance. Ordres de grandeur ; grandes variations d'une personne à l'autre.");
      else if (Ai <= 13) nt("Avant la puberté, le testicule ne produit pas de spermatozoïdes. Le stock d'ovocytes, lui, est en place depuis la naissance et diminue déjà : il en reste " + D.nz(100 * ovo(Ai) / 1e6, 0) + " %.");
      else if (Ai < 43) nt("À " + Ai + " ans, il reste ≈ " + D.fx(r2(ovo(Ai)), 0) + " ovocytes (" + D.nz(100 * ovo(Ai) / 1e6, 0) + " % du stock de naissance). Pendant ce temps, ≈ " + nb(sper(Ai)) + " de spermatozoïdes ont été produits en " + (Ai - 13) + (Ai > 14 ? " ans." : " an."), "ok");
      else nt("À " + Ai + " ans, il reste moins de 1 % du stock : ≈ " + D.fx(r2(ovo(Ai)), 0) + " ovocytes sur 1 million. Environ " + D.fx(ov, 0) + " seulement ont été ovulés : presque tous les autres ont disparu dans l'ovaire." + (Ai >= 51 ? " Vers 51 ans en moyenne, les cycles s'arrêtent : c'est la ménopause." : ""), "ok"); }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 b5-c08-gametes-age> */

/* ---------- gamétogenèse ---------- */
SFA.sim({
  id: "b5-c08-gametogenese", ch: "c08", tag: "Tableau",
  titre: "Spermatogenèse ou ovogenèse : 4 gamètes contre 1",
  resume: "Une cellule mère de chaque sexe entre en méiose : 4 spermatozoïdes d'un côté, 1 ovule et des globules polaires de l'autre.",
  but: "Regarde les deux méioses se dérouler en même temps : en haut dans le testicule, en bas dans l'ovaire. Suis les chromosomes (2n = 46, quatre seulement sont dessinés) et compte les cellules obtenues. Glisse la barre du film pour revenir à une étape, active ou non la fécondation, et choisis le nombre de cellules mères qui entrent en méiose.",
  aRetenir: "Une cellule mère donne 4 spermatozoïdes (divisions égales) mais un seul ovule : les autres cellules sont de petits globules polaires qui dégénèrent, ce qui réserve presque tout le cytoplasme à l'ovule. Chez la femme, la méiose est bloquée en prophase I (jusqu'à l'ovulation) puis en métaphase II (jusqu'à la fécondation).",
  piege: "Il n'y a pas « un ovule par ovocyte I et par ovocyte II » : à partir d'un ovocyte I, un seul ovule (et seulement s'il y a fécondation). Le gamète libéré à l'ovulation est l'ovocyte II (souvent appelé « ovule ») : la méiose II ne s'achève que si un spermatozoïde le féconde, et il devient alors la cellule-œuf. Tailles non respectées : l'ovocyte est en réalité bien plus gros qu'un spermatozoïde (≈ 0,1 mm contre une tête de ≈ 5 µm).",
  build: function(k, S){
    var c = k.canvas(600), pal = S.draw.palette, D = S.draw;
    var n = k.slider("Cellules mères qui entrent en méiose (de chaque sexe)", 1, 10, 1, 1, "");
    var fec = k.toggle("Fécondation de l'ovocyte II", true, function(){ if (tf > 4.8) tf = 4.8; });
    var ro = k.readouts(["Spermatozoïdes", "Ovules", "Ovocytes II non fécondés", "Globules polaires (au plus)"]);
    var nt = k.note("", "");
    var T = 12, tf = 0, G = {}, drag = false;
    var lp = k.loop(function(dt){ if (!drag) tf = (tf + dt) % T; k.redraw(); }); lp.play();
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = Math.abs(p.y - G.by) < 16;
      if (drag && (t === "down" || t === "drag")) tf = Math.max(0, Math.min(T - 0.01, (p.x - G.bx0) / (G.bx1 - G.bx0) * T));
      if (t === "up") drag = false;
    });
    function sm(u){ u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); }
    function lerp(a, b, u){ return a + (b - a) * u; }
    var MAT = "#c43a7a", PAT = "#2f6fc4";
    function chromatid(ctx, x, y, h, col, rot){ var w = Math.max(2.6, h * 0.28); ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0); ctx.fillStyle = col; D.rrect(c, -w / 2, -h / 2, w, h, w / 2); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(-w / 2 + w * 0.2, -h / 2 + w * 0.4, w * 0.25, h - w * 0.8); ctx.restore(); }
    /* contenu chromosomique : 2n dupliqués (4 X), n dupliqués (2 X), n simples (2 bâtonnets) */
    function chromo(ctx, x, y, r, kind, seed){
      var h = 19 * Math.min(1, c.W / 520), list = kind === "2n" ? [[MAT, -1, -1], [PAT, 1, -1], [MAT, -1, 1], [PAT, 1, 1]] : (seed % 2 ? [[PAT, 0, -1], [MAT, 0, 1]] : [[MAT, 0, -1], [PAT, 0, 1]]);
      if (kind !== "2n" && (seed >> 1) % 2) list = [[list[0][0], 0, -1], [list[1][0] === MAT ? PAT : MAT, 0, 1]];
      list.forEach(function(L, i){
        var hx = kind === "2n" ? x + L[1] * h * 0.55 : x + L[2] * h * 0.42, hy = kind === "2n" ? y + L[2] * h * 0.62 : y + (L[2] < 0 ? 0 : h * 0.12), hh = L[2] < 0 ? h : h * 0.75;
        if (kind === "n1"){ chromatid(ctx, hx, hy, hh, L[0], 0.15); }
        else { chromatid(ctx, hx - h * 0.12, hy, hh, L[0], 0.3); chromatid(ctx, hx + h * 0.12, hy, hh, L[0], -0.3); }
      });
    }
    function cell(ctx, x, y, r, kind, tint, al, seed){
      ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al;
      ctx.shadowColor = "rgba(60,30,60,.2)"; ctx.shadowBlur = r * 0.35; ctx.shadowOffsetY = r * 0.08;
      var g = ctx.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); g.addColorStop(0, "#fffdfb"); g.addColorStop(.7, tint[0]); g.addColorStop(1, tint[1]);
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.shadowColor = "transparent";
      ctx.strokeStyle = tint[2]; ctx.lineWidth = 1.2; ctx.stroke();
      if (kind && r > 10){ ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.arc(x, y, r * 0.72, 0, 7); ctx.fill(); chromo(ctx, x, y, r, kind, seed || 0); }
      ctx.restore();
    }
    function sperm(ctx, x, y, s, t, al, ang){
      ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al; ctx.translate(x, y); ctx.rotate(ang || 0);
      ctx.strokeStyle = "#9a7a52"; ctx.lineWidth = 1.5; ctx.lineCap = "round"; ctx.beginPath();
      for (var q = 0; q <= 30; q++){ var xx = s * 0.9 + q * s * 0.12, yy = Math.sin(q * 0.55 - t * 12) * s * 0.22 * (q / 30); if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke();
      ctx.fillStyle = "#c9a56d"; D.rrect(c, s * 0.5, -s * 0.16, s * 0.5, s * 0.32, s * 0.16); ctx.fill();
      var g = ctx.createRadialGradient(-s * 0.15, -s * 0.15, 1, 0, 0, s * 0.6); g.addColorStop(0, "#fff6e6"); g.addColorStop(1, "#b98c4e");
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.6, s * 0.42, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(120,80,30,.6)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(-s * 0.28, 0, s * 0.22, s * 0.3, 0, 0, 7); ctx.fill();
      ctx.restore();
    }
    function tissue(ctx, x, y, w, h, base, seed){
      var r = B5.rng(seed); ctx.save();
      for (var i = 0; i < 46; i++){ var cx = x + r() * w, cy = y + r() * h, rr = 7 + r() * 9; ctx.fillStyle = base + "0.10)"; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, 7); ctx.fill(); ctx.fillStyle = base + "0.16)"; ctx.beginPath(); ctx.arc(cx + rr * 0.1, cy, rr * 0.38, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    function zona(ctx, x, y, r, al){ ctx.save(); ctx.globalAlpha = al === undefined ? 1 : al; ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = r * 0.12; ctx.beginPath(); ctx.arc(x, y, r * 1.1, 0, 7); ctx.stroke(); ctx.strokeStyle = "rgba(200,140,160,.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r * 1.16, 0, 7); ctx.stroke(); ctx.restore(); }
    var TS = ["#f3e6d2", "#dcc39e", "rgba(150,110,60,.6)"], TO = ["#fbe0e6", "#e7a9b8", "rgba(170,70,100,.6)"], TP = ["#eceff3", "#c3cad3", "rgba(110,120,135,.6)"];
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, f = fec.value, t = tf, nn = n.value;
      c.clear();
      var L1 = 0, L1h = Math.round(H * 0.44), L2 = L1h, L2h = Math.round(H * 0.44), by = H - 38; G.by = by;
      /* fonds : tube séminifère et ovaire */
      var g1 = ctx.createLinearGradient(0, L1, 0, L1 + L1h); g1.addColorStop(0, "#fbf6ee"); g1.addColorStop(1, "#f3e8d6"); ctx.fillStyle = g1; ctx.fillRect(0, L1, W, L1h);
      ctx.strokeStyle = "rgba(190,150,90,.25)"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, L1 + L1h - 8); ctx.bezierCurveTo(W * 0.3, L1 + L1h - 2, W * 0.7, L1 + L1h - 14, W, L1 + L1h - 8); ctx.stroke();
      var g2 = ctx.createLinearGradient(0, L2, 0, L2 + L2h); g2.addColorStop(0, "#fcf1f3"); g2.addColorStop(1, "#f5e1e6"); ctx.fillStyle = g2; ctx.fillRect(0, L2, W, L2h);
      ctx.fillStyle = "#f6f7fa"; ctx.fillRect(0, L2 + L2h, W, H - L2 - L2h);
      ctx.fillStyle = "rgba(15,27,45,.08)"; ctx.fillRect(0, L2, W, 1);
      D.text(c, ph ? "SPERMATOGENÈSE" : "SPERMATOGENÈSE · testicule, dès la puberté", 10, L1 + 16, {size: ph ? 11 : 12, color: "#8a5a1f", weight: 900, align: "left"});
      D.text(c, ph ? "OVOGENÈSE" : "OVOGENÈSE · ovaire, dès avant la naissance", 10, L2 + 16, {size: ph ? 11 : 12, color: "#a3305e", weight: 900, align: "left"});
      var X = ph ? [W * 0.14, W * 0.385, W * 0.635, W * 0.875] : [W * 0.11, W * 0.36, W * 0.62, W * 0.87], sc = Math.min(1, W / 520);
      /* ---------- spermatogenèse ---------- */
      var cy1 = L1 + L1h * 0.5, sp = L1h * 0.17;
      var u1 = sm((t - 0.8) / 1.4), u2 = sm((t - 2.6) / 1.4), u3 = sm((t - 4.2) / 1.4);
      var R = [36 * sc, 30 * sc, 21 * sc];
      var Y2 = [cy1 - sp, cy1 + sp], Y4 = [cy1 - sp * 1.5, cy1 - sp * 0.5, cy1 + sp * 0.5, cy1 + sp * 1.5];
      /* liens de filiation */
      ctx.strokeStyle = "rgba(150,110,60,.3)"; ctx.lineWidth = 1.5;
      if (u1 > 0) Y2.forEach(function(y){ ctx.beginPath(); ctx.moveTo(X[0] + R[0], cy1); ctx.lineTo(lerp(X[0], X[1], u1) - R[1], lerp(cy1, y, u1)); ctx.stroke(); });
      if (u2 > 0) Y4.forEach(function(y, i){ var py = Y2[i >> 1]; ctx.beginPath(); ctx.moveTo(X[1] + R[1], py); ctx.lineTo(lerp(X[1], X[2], u2) - R[2], lerp(py, y, u2)); ctx.stroke(); });
      cell(ctx, X[0], cy1, R[0], "2n", TS, u1 > 0.5 ? 0.45 : 1);
      if (u1 > 0) Y2.forEach(function(y, i){ cell(ctx, lerp(X[0], X[1], u1), lerp(cy1, y, u1), lerp(R[0] * 0.7, R[1], u1), "n2", TS, u2 > 0.5 ? 0.45 : 1, i); });
      if (u2 > 0) Y4.forEach(function(y, i){ var py = Y2[i >> 1], xx = lerp(X[1], X[2], u2), yy = lerp(py, y, u2), rr = lerp(R[1] * 0.7, R[2], u2);
        if (u3 > 0.02){ cell(ctx, xx, yy, rr, "n1", TS, 0.45, i >> 1); sperm(ctx, lerp(xx, X[3] + 22 * sc, u3), yy + Math.sin(t * 2 + i) * 2 * u3, (12 + 9 * u3) * sc, t + i, 1, Math.PI); }
        else cell(ctx, xx, yy, rr, "n1", TS, 1, i >> 1); });
      var labS = ph ? [["spermatocyte I", "2n = 46"], ["spermatocyte II", "n = 23"], ["spermatide", "n = 23"], ["spermatozoïde", "n = 23"]] : [["spermatocyte I", "2n = 46"], ["2 spermatocytes II", "n = 23"], ["4 spermatides", "n = 23"], ["4 spermatozoïdes", "n = 23"]];
      labS.forEach(function(l, i){ var on = i === 0 || (i === 1 && u1 > 0.5) || (i === 2 && u2 > 0.5) || (i === 3 && u3 > 0.5);
        D.text(c, l[0], X[i], L1 + L1h - 30, {size: 11, color: on ? "#2c3a4e" : "#8a95a3", weight: 800});
        D.text(c, l[1], X[i], L1 + L1h - 15, {size: 11, color: on ? "#2c3a4e" : "#8a95a3", weight: 700}); });
      ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * u3;
      D.text(c, (4 * nn) + " spermatozoïdes", W - 10, L1 + 18, {size: ph ? 17 : 20, color: "#7a4a10", weight: 900, align: "right"});
      ctx.restore();
      /* ---------- ovogenèse ---------- */
      var cy2 = L2 + L2h * 0.48, o1 = sm((t - 0.8) / 1.4), o2 = f ? sm((t - 6.0) / 1.4) : 0, sIn = f ? sm((t - 4.8) / 1.2) : 0, deg = f ? 0 : sm((t - 8.6) / 1.4), fol = 1 - sm((t - 4.2) / 0.6);
      var RO = [56 * sc, 50 * sc, 48 * sc], gp = 11 * sc, XO = [Math.max(X[0], RO[0] * 1.3 + 10), X[1] + (ph ? 8 : 0), (X[2] + X[3]) / 2];
      /* follicule autour de l'ovocyte I */
      ctx.save(); ctx.globalAlpha = fol * (1 - o1 * 0.5);
      for (var q = 0; q < 24; q++){ var a = q / 24 * 6.283; B5.circ(c, XO[0] + Math.cos(a) * RO[0] * 1.3, cy2 + Math.sin(a) * RO[0] * 1.3, 7 * sc, "#f4d9a8", "rgba(170,130,60,.5)", 0.8); }
      ctx.restore();
      cell(ctx, XO[0], cy2, RO[0], "2n", TO, o1 > 0.5 ? 0.45 : 1);
      if (o1 < 0.5) D.label(c, "bloqué en prophase I", Math.max(6, XO[0] - RO[0] * 0.5), cy2 - RO[0] * 1.3 - 14, {size: 11, color: "#8a2450", align: "left"});
      if (o1 > 0){
        ctx.strokeStyle = "rgba(170,70,100,.3)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(XO[0] + RO[0], cy2); ctx.lineTo(lerp(XO[0], XO[1], o1) - RO[1], cy2); ctx.stroke();
        var ox = lerp(XO[0], XO[1], o1), oal = o2 > 0.5 ? 0.45 : 1 - deg * 0.55;
        zona(ctx, ox, cy2, lerp(RO[0] * 0.9, RO[1], o1), oal);
        cell(ctx, ox, cy2, lerp(RO[0] * 0.9, RO[1], o1), "n2", TO, oal, 0);
        cell(ctx, ox + RO[1] * 0.72, cy2 - RO[1] * 0.72, gp * o1, "", TP, oal);   /* 1er globule polaire */
        if (o1 > 0.8) D.text(c, "1er GP", ox + RO[1] * 0.72 - gp - 4, cy2 - RO[1] * 0.72 - gp - 6, {size: 11, color: "#2c3a4e", weight: 800, align: "right"});
        if (o1 > 0.9 && o2 < 0.5 && deg < 0.5) D.label(c, f && sIn > 0.6 ? "un spermatozoïde entre" : "bloqué en métaphase II", ox, cy2 + RO[1] + 18, {size: 11, color: "#8a2450"});
        if (deg > 0.3) D.label(c, "pas de fécondation : il dégénère", ox, cy2 + RO[1] + 18, {size: 11, color: "#2c3a4e"});
      }
      if (f && sIn > 0 && o2 < 0.95) sperm(ctx, lerp(W + 30, XO[1] + RO[1] * 0.95, sIn), cy2 + RO[1] * 0.35 * sIn + 30 * (1 - sIn), 13 * sc, t, 1, -0.25 * (1 - sIn));
      if (o2 > 0){
        ctx.strokeStyle = "rgba(170,70,100,.3)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(XO[1] + RO[1], cy2); ctx.lineTo(lerp(XO[1], XO[2], o2) - RO[2], cy2); ctx.stroke();
        var zx = lerp(XO[1], XO[2], o2);
        zona(ctx, zx, cy2, RO[2], 1);
        cell(ctx, zx, cy2, RO[2], "n1", TO, 1, 1);
        /* les 3 globules polaires restent contre l'ovule : 2e GP + 1er GP divisé en deux */
        var gpa = [[-0.95, 0.72], [-0.62, 0.92], [-0.28, 1.0]];
        gpa.forEach(function(g, q){ cell(ctx, zx + RO[2] * g[0] * 0.98 * (q === 0 ? -1 : -1) * -1, cy2 - RO[2] * g[1] * 0.98, gp * 0.85 * o2, "", TP, 1); });
        if (o2 > 0.8) D.text(c, ph ? "3 GP" : "3 globules polaires", zx + RO[2] * 0.6, cy2 - RO[2] * 1.32, {size: 11, color: "#2c3a4e", weight: 800, align: "left"});
      }
      /* bilan à droite */
      var ok = f && o2 > 0.6;
      ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * (f ? o2 : deg);
      D.text(c, (f ? nn : 0) + (f && nn > 1 ? " ovules" : " ovule"), W - 10, L2 + 18, {size: ph ? 17 : 20, color: "#8a2450", weight: 900, align: "right"});
      ctx.restore();
      D.text(c, ph ? "tailles non respectées" : "tailles non respectées : l'ovocyte (≈ 0,1 mm) est bien plus gros", W - 10, by - 13, {size: 11, color: "#4a5668", weight: 700, align: "right"});
      var labO = ph ? [["ovocyte I", "2n = 46"], ["ovocyte II", "n = 23"], [f ? "ovule" : "pas d'ovule", "n = 23"]] : [["ovocyte I", "2n = 46"], ["ovocyte II + 1er GP", "n = 23"], [f ? "ovule + 2e GP" : "pas d'ovule", "n = 23"]];
      labO.forEach(function(l, i){ var on = i === 0 || (i === 1 && o1 > 0.5) || (i === 2 && o2 > 0.5);
        D.text(c, l[0], XO[i], L2 + L2h - 34, {size: 11, color: on ? "#2c3a4e" : "#8a95a3", weight: 800});
        if (!(i === 2 && !f)) D.text(c, l[1], XO[i], L2 + L2h - 19, {size: 11, color: on ? "#2c3a4e" : "#8a95a3", weight: 700}); });
      /* ×n */
      if (nn > 1){ D.text(c, "pour " + nn + " cellules mères", W - 10, L1 + 38, {size: 11, color: "#2c3a4e", weight: 700, align: "right"}); }
      /* barre du film */
      var bx0 = 12, bx1 = W - 12; G.bx0 = bx0; G.bx1 = bx1;
      ctx.fillStyle = "#e3e7ed"; D.rrect(c, bx0, by - 3, bx1 - bx0, 6, 3); ctx.fill();
      ctx.fillStyle = "#8e5aa8"; D.rrect(c, bx0, by - 3, (bx1 - bx0) * tf / T, 6, 3); ctx.fill();
      [[0.8, "méiose I"], [2.6, "méiose II"], [4.5, "ovulation"], [f ? 6.0 : 8.6, f ? "fécondation" : "dégénérescence"]].forEach(function(m, q){ var xm = bx0 + (bx1 - bx0) * m[0] / T; ctx.fillStyle = "#fff"; ctx.fillRect(xm - 1, by - 3, 2, 6); D.text(c, m[1], xm, by + (q % 2 ? 26 : 14), {size: 11, color: "#2c3a4e", weight: 700}); });
      B5.circ(c, bx0 + (bx1 - bx0) * tf / T, by, 7, "#fff", "#8e5aa8", 2.5);
      D.text(c, "glisse le film", bx0, by - 13, {size: 11, color: "#4a5668", weight: 700, align: "left"});
      /* lectures */
      ro.set(0, String(4 * nn)); ro.set(1, f ? String(nn) : "0"); ro.set(2, f ? "0" : String(nn)); ro.set(3, f ? String(3 * nn) + " (1er GP divisé)" : String(nn) + " (1er GP seul)");
      nt.set(f ? "Chaque ovocyte I donne 1 ovule et jusqu'à 3 globules polaires, et chaque spermatocyte I donne 4 spermatozoïdes : " + (4 * nn) + " spermatozoïdes pour " + nn + " ovule" + (nn > 1 ? "s" : "") + "." : "Sans fécondation, la méiose II de l'ovocyte II n'est pas achevée : il n'y a pas d'ovule (ni de 2e globule polaire) ; seul le 1er globule polaire existe.", "ok");
    });
  }
});

/* ---------- puberté ---------- */
/* taille : vitesse de croissance = croissance d'enfance qui s'arrête après la puberté + poussée pubertaire,
   paramètres ajustés sur les tailles médianes de l'OMS (2007) pour un démarrage à 10,5 ans (fille) et 11,5 ans (garçon) */
var PUBG = {f: [115.1, 5.8, 3.0, 1.1, 2.0, 1.6, 0.9, 163.1, 10.5], g: [116.0, 5.6, 3.6, 1.1, 3.5, 2.6, 1.0, 176.1, 11.5]};
function pubInt(P, age, on){
  var h = P[0], t = 6, dt = 0.05;
  while (t < age - 1e-9){ var st = Math.min(dt, age - t), m = t + st / 2; h += (P[1] / (1 + Math.exp((m - (on + P[2])) / P[3])) + P[4] * Math.exp(-0.5 * Math.pow((m - (on + P[5])) / P[6], 2))) * st; t += st; }
  return h;
}
/* la poussée pubertaire est ajustée pour que la taille adulte varie peu avec l'âge de démarrage (≈ 1 cm de moins par année d'avance) */
/* table de taille (pas de 0,05 an) pour un sexe et un âge de démarrage, mise en cache ;
   plafond réaliste de la vitesse de croissance (10 cm/an au pic) : au-delà, la croissance est étalée dans le temps */
var PUB_VMAX = 10, PUB_CACHE = {};
function pubTable(sex, on){
  var key = sex + on; if (PUB_CACHE[key]) return PUB_CACHE[key];
  var P = PUBG[sex], tgt = P[7] - (P[8] - on), corr = tgt - pubInt(P, 18, on), dt = 0.05, n = Math.round(12 / dt), raw = [P[0]], hi = P[0], i;
  for (i = 0; i < n; i++){ var m = 6 + (i + 0.5) * dt; hi += (P[1] / (1 + Math.exp((m - (on + P[2])) / P[3])) + P[4] * Math.exp(-0.5 * Math.pow((m - (on + P[5])) / P[6], 2))) * dt;
    var a = 6 + (i + 1) * dt, u = Math.max(0, Math.min(1, (a - on) / 4)); raw.push(hi + corr * u * u * (3 - 2 * u)); }
  var out = [raw[0]], debt = 0;
  for (i = 1; i <= n; i++){ var dh = raw[i] - raw[i - 1] + debt, mx = PUB_VMAX * dt; if (dh > mx){ debt = dh - mx; dh = mx; } else debt = 0; out.push(out[i - 1] + dh); }
  return (PUB_CACHE[key] = out);
}
function pubHeight(sex, age, on){ var T = pubTable(sex, on), x = (Math.max(6, Math.min(18, age)) - 6) / 0.05, i = Math.min(T.length - 2, Math.floor(x)); return T[i] + (T[i + 1] - T[i]) * (x - i); }
SFA.sim({
  id: "b5-c08-puberte", ch: "c08", tag: "Hormones",
  titre: "Puberté : les hormones sexuelles et les premiers signes",
  resume: "Âge de démarrage et âge observé → glandes actives, taux hormonal, caractères sexuels présents et taille.",
  but: "Le corps grandit de 6 à 18 ans sur la toise : suis la cascade hypothalamus → hypophyse → gonades et regarde les caractères sexuels secondaires apparaître dans l'ordre quand l'hormone monte. Choisis le sexe et l'âge de démarrage de la puberté (il varie d'une personne à l'autre) ; glisse l'âge sur la courbe pour t'arrêter à un âge.",
  aRetenir: "À la puberté, l'hypothalamus et l'hypophyse activent les gonades (FSH, LH) : elles sécrètent les hormones sexuelles (œstrogènes chez la fille, testostérone chez le garçon) qui provoquent les caractères sexuels secondaires. Le moment de démarrage varie de plusieurs années d'une personne à l'autre, mais l'ordre d'apparition est assez constant.",
  piege: "« Être en avance ou en retard » n'est pas anormal tant que le démarrage reste dans la fourchette habituelle (environ 8–13 ans pour les filles, 9–14 ans pour les garçons). Courbe hormonale théorique simplifiée, âges indicatifs ; taille : modèle simplifié de vitesse de croissance ajusté sur les tailles médianes de l'OMS (ordre de grandeur).",
  build: function(k, S){
    var c = k.canvas(600), pal = S.draw.palette, D = S.draw;
    try { Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return 600 / Math.max(260, w); }}); c.resize(); } catch (e){}
    var sx = k.seg("Sexe", [["f", "Fille"], ["g", "Garçon"]], "f", function(v){ on.set(v === "f" ? 10.5 : 11.5); });
    var on = k.slider("Âge de démarrage de la puberté", 8, 14, 0.5, 10.5, "ans");
    var ag = k.slider("Âge observé", 6, 18, 0.5, 12, "ans", function(){ grow = null; });
    var ro = k.readouts(["Niveau de l'hormone", "Hormone", "Signes présents", "Prochain signe"]);
    var nt = k.note("", "");
    /* [nom, seuil hormonal, repère, libellé ordinateur (2 lignes), libellé téléphone] ; le pic de croissance est repéré sur la toise */
    var F = [["développement des seins", 0.10, "chest", "développement", "des seins", "seins"], ["pilosité pubienne", 0.20, "pubis", "pilosité", "pubienne", "pilosité"], ["pic de croissance", 0.35, "toise"], ["premières règles", 0.55, "pelvis", "premières", "règles", "règles"]];
    var Gs = [["augmentation du volume des testicules", 0.10, "gonad", "volume des", "testicules ↑", "testicules"], ["pilosité pubienne", 0.25, "pubis", "pilosité", "pubienne", "pilosité"], ["pic de croissance", 0.50, "toise"], ["mue de la voix", 0.60, "throat", "mue de", "la voix", "voix"], ["barbe", 0.75, "chin", "barbe", "", "barbe"]];
    var ORDER = ["chin", "throat", "chest", "pelvis", "pubis", "gonad"];
    function lev(t){ return 1 / (1 + Math.exp(-(t - (on.value + 2.2)) / 1.0)); }
    function tAt(h){ return on.value + 2.2 + Math.log(h / (1 - h)); }
    function half(x){ return S.fmt(Math.round(x * 2) / 2, 1); }
    var geo = {}, drag = false, tm = 0, grow = 0, i;
    /* démo en boucle dès l'ouverture : de 6 à 18 ans en 12 s, pause de 2 s */
    var lp = k.loop(function(dt){ tm += dt; if (grow !== null){ grow = (grow + dt) % 14; ag.set(Math.min(18, 6 + Math.round(grow * 2) / 2)); } k.redraw(); }); lp.play();
    k.button("▶ Rejouer : grandir de 6 à 18 ans", function(){ grow = 0; });
    c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down") drag = geo.ax && p.x > geo.ax.L - 10 && p.x < geo.ax.R + 10 && p.y > geo.ax.T - 10 && p.y < geo.ax.B + 30;
      if (drag && (t === "down" || t === "drag")){ grow = null; ag.set(Math.max(6, Math.min(18, Math.round(geo.ax.ix(p.x) * 2) / 2))); k.redraw(); }
      if (t === "up") drag = false;
    });
    function lerp(a, b, u){ return a + (b - a) * u; }
    /* silhouette de planche anatomique, de face, symétrique ; renvoie les points d'ancrage */
    function body(ctx, cx, top, floor, Hp, isF, mat, pu){
      var nH = B5.interp([[6, 6], [12, 7], [18, 7.5]], 6 + mat * 12), hh = Hp / nH, hw = hh * 0.39;
      var A = function(c0, f0, g0){ var ad = isF ? f0 : g0; return lerp(c0, ad, pu); };   /* enfant → adulte selon l'avancement pubertaire */
      var yChin = top + hh, yNb = yChin + hh * 0.24, ySh = yNb + hh * 0.1;
      var yAp = top + Hp * lerp(0.255, 0.235, mat), yWa = top + Hp * lerp(0.4, 0.385, mat), yHip = top + Hp * 0.47, yCr = top + Hp * lerp(0.54, 0.5, mat), yKn = top + Hp * lerp(0.765, 0.735, mat), yAn = floor - Hp * 0.035;
      var shH = Hp * A(0.112, 0.114, 0.13), waH = Hp * A(0.078, 0.07, 0.082), hiH = Hp * A(0.084, 0.102, 0.088), nk = hh * (isF ? 0.17 : lerp(0.17, 0.21, pu));
      var knH = Hp * 0.03, anH = Hp * 0.017, armT = Hp * 0.026, armE = Hp * 0.02, armW = Hp * 0.015;
      var yEl = top + Hp * lerp(0.4, 0.385, mat), yWr = top + Hp * lerp(0.53, 0.5, mat);
      var parts = [];
      /* tronc */
      parts.push(function(){ ctx.beginPath();
        ctx.moveTo(cx - nk, yNb - hh * 0.05); ctx.quadraticCurveTo(cx - nk, ySh - hh * 0.02, cx - shH * 0.55, ySh); ctx.quadraticCurveTo(cx - shH, ySh, cx - shH, ySh + hh * 0.35);
        ctx.quadraticCurveTo(cx - shH + armT * 0.8, yAp, cx - waH - (shH - waH) * 0.4, yAp + Hp * 0.03); ctx.quadraticCurveTo(cx - waH, yWa - Hp * 0.04, cx - waH, yWa);
        ctx.quadraticCurveTo(cx - hiH, yWa + Hp * 0.04, cx - hiH, yHip); ctx.lineTo(cx - hiH * 0.98, yCr);
        ctx.lineTo(cx + hiH * 0.98, yCr); ctx.lineTo(cx + hiH, yHip); ctx.quadraticCurveTo(cx + hiH, yWa + Hp * 0.04, cx + waH, yWa);
        ctx.quadraticCurveTo(cx + waH, yWa - Hp * 0.04, cx + waH + (shH - waH) * 0.4, yAp + Hp * 0.03); ctx.quadraticCurveTo(cx + shH - armT * 0.8, yAp, cx + shH, ySh + hh * 0.35);
        ctx.quadraticCurveTo(cx + shH, ySh, cx + shH * 0.55, ySh); ctx.quadraticCurveTo(cx + nk, ySh - hh * 0.02, cx + nk, yNb - hh * 0.05); ctx.closePath(); });
      /* jambes */
      [-1, 1].forEach(function(s){ parts.push(function(){ ctx.beginPath();
        var xo = cx + s * hiH, xi = cx + s * Hp * 0.006, xk = cx + s * (hiH * 0.55), xa = cx + s * hiH * 0.5;
        ctx.moveTo(xo, yHip); ctx.quadraticCurveTo(xo + s * Hp * 0.004, (yHip + yKn) / 2, xk + s * knH, yKn); ctx.quadraticCurveTo(xk + s * knH * 1.25, (yKn + yAn) / 2 - Hp * 0.04, xa + s * anH, yAn);
        ctx.lineTo(xa - s * anH, yAn); ctx.quadraticCurveTo(xk - s * knH * 0.9, (yKn + yAn) / 2 - Hp * 0.04, xk - s * knH, yKn); ctx.quadraticCurveTo(xi + s * Hp * 0.01, (yCr + yKn) / 2, xi, yCr); ctx.lineTo(xo, yCr - Hp * 0.04); ctx.closePath(); });
        parts.push(function(){ ctx.beginPath(); ctx.ellipse(cx + s * (hiH * 0.5 + Hp * 0.008), floor - Hp * 0.014, Hp * 0.026, Hp * 0.015, 0, 0, 7); }); });
      /* bras le long du corps */
      [-1, 1].forEach(function(s){ parts.push(function(){ ctx.beginPath();
        var x0 = cx + s * (shH - armT * 0.6), xe = cx + s * (waH + (shH - waH) * 0.55 + armE * 1.2), xw = cx + s * (hiH + armW * 1.6);
        ctx.moveTo(x0 - s * armT * 0.6, ySh + hh * 0.2); ctx.quadraticCurveTo(cx + s * (shH + armT * 0.5), ySh + hh * 0.05, x0 + s * armT, ySh + hh * 0.45);
        ctx.lineTo(xe + s * armE, yEl); ctx.lineTo(xw + s * armW, yWr); ctx.lineTo(xw - s * armW, yWr); ctx.lineTo(xe - s * armE, yEl); ctx.closePath(); });
        parts.push(function(){ ctx.beginPath(); ctx.ellipse(cx + s * (hiH + armW * 1.6), yWr + Hp * 0.032, armW * 0.95, Hp * 0.036, 0, 0, 7); }); });
      /* cou et tête */
      parts.push(function(){ ctx.beginPath(); ctx.rect(cx - nk, yChin - hh * 0.15, nk * 2, yNb - yChin + hh * 0.15); });
      parts.push(function(){ ctx.beginPath(); ctx.ellipse(cx, top + hh * 0.5, hw, hh * 0.5, 0, 0, 7); });
      /* contour unique : on trace tous les bords épais, puis on remplit par-dessus */
      ctx.save(); ctx.strokeStyle = "#8f7566"; ctx.lineWidth = 2.2; ctx.lineJoin = "round";
      parts.forEach(function(p){ p(); ctx.stroke(); });
      var g = ctx.createLinearGradient(cx - shH * 1.3, 0, cx + shH * 1.3, 0); g.addColorStop(0, "#cdb6a8"); g.addColorStop(0.42, "#e8dad0"); g.addColorStop(1, "#c6ad9f");
      ctx.fillStyle = g; parts.forEach(function(p){ p(); ctx.fill(); });
      ctx.restore();
      return {yChin: yChin, hh: hh, hw: hw, yAp: yAp, yWa: yWa, yHip: yHip, yCr: yCr, yKn: yKn, shH: shH, hiH: hiH, knH: knH, nk: nk,
        hyp: [cx, top + hh * 0.46], hpo: [cx, top + hh * 0.6], half: Math.max(shH + armT, hiH + armW * 2.8)};
    }
    function dotL(ctx, x, y, col, lv){ ctx.save(); ctx.fillStyle = col; ctx.globalAlpha = 0.18 + 0.25 * lv; ctx.beginPath(); ctx.arc(x, y, 6 + 3 * lv, 0, 7); ctx.fill(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill(); ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.3; ctx.stroke(); ctx.restore(); }
    /* pic de croissance : l'année où la taille augmente le plus (modèle) */
    function peak(sxv, onv){ var best = [0, 6.5]; for (var a = 6.5; a <= 17.5; a += 0.1){ var v = pubHeight(sxv, a + 0.5, onv) - pubHeight(sxv, a - 0.5, onv); if (v > best[0]) best = [v, a]; } return best; }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, ph = W < 480, isF = sx.value === "f", L = isF ? F : Gs, age = ag.value, h = lev(age), col = isF ? "#b03a6e" : "#0e6f84";
      c.clear();
      var bw = Math.round(W * (ph ? 0.6 : 0.57)), bh = H;
      var bg = ctx.createLinearGradient(0, 0, 0, bh); bg.addColorStop(0, "#f7f7f9"); bg.addColorStop(1, "#ebeef3"); ctx.fillStyle = bg; ctx.fillRect(0, 0, bw, bh);
      var floor = bh - 40; ctx.fillStyle = "#dfe4ec"; ctx.fillRect(0, floor, bw, bh - floor); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(0, floor, bw, 1.5);
      /* toise */
      var hcm = pubHeight(sx.value, age, on.value), pxcm = ph ? 420 / 185 : (floor - 70) / 185, tx = ph ? 2 : 8, tw = ph ? 14 : 20;
      var tg = ctx.createLinearGradient(tx, 0, tx + tw, 0); tg.addColorStop(0, "#e9dcc2"); tg.addColorStop(1, "#cbb892"); ctx.fillStyle = tg; ctx.fillRect(tx, floor - 185 * pxcm, tw, 185 * pxcm);
      var Hp = hcm * pxcm, top = floor - Hp;
      for (var cm = 0; cm <= 180; cm += 10){ var yy = floor - cm * pxcm; D.line(c, tx + (cm % 50 ? tw * 0.55 : 2), yy, tx + tw, yy, "#7a5b2a", cm % 50 ? 1 : 1.6); }
      /* pic de croissance : accolade sur la toise */
      var pk = peak(sx.value, on.value), pkOn = h >= L.filter(function(e){ return e[2] === "toise"; })[0][1];
      var x0b = tx + tw + 3;
      if (pkOn){
        var ya = floor - pubHeight(sx.value, pk[1] - 0.5, on.value) * pxcm, yb2 = floor - pubHeight(sx.value, pk[1] + 0.5, on.value) * pxcm;
        ctx.fillStyle = "rgba(36,119,90,.25)"; ctx.fillRect(tx, yb2, tw, ya - yb2);
        ctx.strokeStyle = "#1d6a4f"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x0b, ya); ctx.quadraticCurveTo(x0b + 5, ya, x0b + 5, (ya + yb2) / 2 + 3); ctx.lineTo(x0b + 8, (ya + yb2) / 2); ctx.lineTo(x0b + 5, (ya + yb2) / 2 - 3); ctx.quadraticCurveTo(x0b + 5, yb2, x0b, yb2); ctx.stroke();
        var ym = Math.max(top + 90, Math.min(floor - 90, (ya + yb2) / 2));
        ctx.save(); ctx.translate(x0b + (ph ? 13 : 16), ym); ctx.rotate(-Math.PI / 2); ctx.font = "800 11px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#13233a"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("pic de croissance : + " + S.fmt(Math.round(pk[0]), 0) + " cm/an", 0, 0); ctx.restore();
      }
      /* corps */
      var cx = ph ? x0b + 76 : 42 + (bw - 42) * 0.33, mat = Math.max(0, Math.min(1, (age - 6) / 12));
      if (!ph) cx = Math.max(cx, x0b + 26 + 185 * pxcm * 0.135);
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.1)"; ctx.beginPath(); ctx.ellipse(cx, floor + 2, Hp * 0.12, 5, 0, 0, 7); ctx.fill(); ctx.restore();
      var Bd = body(ctx, cx, top, floor, Hp, isF, mat, h);
      /* cheveux : masse simple et sobre, sans visage */
      var hcy = top + Bd.hh * 0.5, hrx = Bd.hw, hry = Bd.hh * 0.5;
      ctx.save(); ctx.fillStyle = "#857164"; ctx.strokeStyle = "#5f4e44"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(cx, hcy - hry * 0.08, hrx * 1.06, hry * 1.02, 0, Math.PI * (isF ? 0.92 : 1.02), Math.PI * (isF ? 2.08 : 1.98));
      if (isF){ ctx.lineTo(cx + hrx * 1.08, hcy + hry * 0.75); ctx.quadraticCurveTo(cx + hrx * 0.95, hcy + hry * 0.95, cx + hrx * 0.8, hcy + hry * 0.6); ctx.quadraticCurveTo(cx, hcy - hry * 0.55, cx - hrx * 0.8, hcy + hry * 0.6); ctx.quadraticCurveTo(cx - hrx * 0.95, hcy + hry * 0.95, cx - hrx * 1.08, hcy + hry * 0.75); }
      else ctx.quadraticCurveTo(cx, hcy - hry * 0.45, cx - hrx * 1.0, hcy - hry * 0.05);
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      /* glandes, vaisseau, flux hormonal (ligne fine et quelques particules) */
      var gy = isF ? Bd.yHip - Hp * 0.01 : Bd.yCr - Hp * 0.012, gx = isF ? Bd.hiH * 0.5 : Hp * 0.014, yb = gy - Hp * 0.04;
      var l1 = Math.min(1, h * 1.6 + 0.1), l2 = Math.min(1, h * 1.3 + 0.1), l3 = h;
      ctx.strokeStyle = "rgba(160,60,50,.5)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx, Bd.hyp[1]); ctx.lineTo(cx, yb); ctx.lineTo(cx - gx, gy); ctx.moveTo(cx, yb); ctx.lineTo(cx + gx, gy); ctx.stroke();
      var sp = 0.12 + 0.3 * l2;
      for (i = 0; i < 3; i++){
        var u = (tm * sp + i / 3) % 1, x, y, cc;
        if (u < 0.12){ x = cx; y = lerp(Bd.hyp[1], Bd.hpo[1], u / 0.12); cc = pal.violet; }
        else if (u < 0.88){ x = cx; y = lerp(Bd.hpo[1], yb, (u - 0.12) / 0.76); cc = pal.acc; }
        else { var v = (u - 0.88) / 0.12; x = cx + (i % 2 ? 1 : -1) * gx * v; y = lerp(yb, gy, v); cc = pal.acc; }
        ctx.globalAlpha = 0.35 + 0.65 * l2; B5.circ(c, x, y, 2.4, cc, "#fff", 0.8); ctx.globalAlpha = 1;
      }
      dotL(ctx, Bd.hyp[0], Bd.hyp[1], pal.violet, l1); dotL(ctx, Bd.hpo[0], Bd.hpo[1], pal.acc, l2);
      [-1, 1].forEach(function(s){ dotL(ctx, cx + s * gx, gy, col, l3); });
      /* noms des signes apparus, à droite du corps, ordre fixe de haut en bas */
      var tgt = {chest: [cx + Bd.shH * 0.45, Bd.yAp + Hp * 0.02], pubis: [cx + Hp * 0.006, Bd.yCr - Hp * 0.028], pelvis: [cx + Hp * 0.006, Bd.yHip - Hp * 0.02], gonad: [cx + gx + Hp * 0.006, gy + Hp * 0.006], throat: [cx + Bd.nk * 0.3, Bd.yChin + Bd.hh * 0.12], chin: [cx + Bd.hw * 0.45, Bd.yChin - Bd.hh * 0.12]};
      var lx = Math.min(bw - (ph ? 56 : 92), cx + Bd.half + (ph ? 8 : 16)), shown = [];
      ORDER.forEach(function(k2){ L.forEach(function(e){ if (e[2] === k2 && h >= e[1]) shown.push({e: e, t: tgt[k2]}); }); });
      var gap = ph ? 18 : 34, prevY = -99;
      shown.forEach(function(sw){ sw.y = Math.max(sw.t[1], prevY + gap, 20); prevY = sw.y; });
      for (i = shown.length - 1; i >= 0; i--){ var lim = (i === shown.length - 1 ? floor - 20 : shown[i + 1].y - gap); if (shown[i].y > lim) shown[i].y = lim; }
      shown.forEach(function(sw){
        D.line(c, sw.t[0], sw.t[1], lx - 4, sw.y, "#5c6b7e", 1);
        B5.circ(c, sw.t[0], sw.t[1], 2.6, "#1d6a4f", "#fff", 0.8);
        if (ph) D.text(c, sw.e[5], lx, sw.y, {size: 11, color: "#13233a", weight: 800, align: "left"});
        else { D.text(c, sw.e[3], lx, sw.y - 7, {size: 12, color: "#13233a", weight: 800, align: "left"}); if (sw.e[4]) D.text(c, sw.e[4], lx, sw.y + 8, {size: 12, color: "#13233a", weight: 800, align: "left"}); }
      });
      /* taille (à droite de la toise) et âge */
      D.line(c, x0b, top, cx - Bd.hw - 3, top, "rgba(122,91,42,.6)", 1, [3, 3]);
      D.text(c, "≈ " + S.fmt(Math.round(hcm), 0) + " cm", x0b + 2, top - 10, {size: 12, color: "#6b5024", weight: 900, align: "left"});
      D.text(c, S.fmt(age, 1) + " ans", cx, floor + 20, {size: 17, color: "#13233a", weight: 900});
      /* ---------- panneau de droite : cascade, courbe, bilan ---------- */
      var rx0 = bw + (ph ? 8 : 12), rw = W - rx0 - 6;
      ctx.fillStyle = "#fff"; ctx.fillRect(bw, 0, W - bw, H); ctx.fillStyle = "#e3e7ed"; ctx.fillRect(bw, 0, 1, H);
      var steps = [["Hypothalamus", "GnRH", pal.violet, l1], ["Hypophyse", "FSH + LH", pal.acc, l2], [isF ? "Ovaires" : "Testicules", isF ? "œstrogènes" : "testostérone", col, l3]];
      var stp = ph ? 36 : 40;
      steps.forEach(function(s2, q){
        var x = rx0, y = 22 + q * stp, bwid = Math.min(90, rw - 20);
        dotL(ctx, x + 6, y, s2[2], s2[3]);
        D.text(c, s2[0], x + 16, y - 6, {size: ph ? 11.5 : 12, color: s2[2], weight: 900, align: "left"});
        D.text(c, "→ " + s2[1], x + 16, y + 8, {size: 11, color: "#2c3a4e", weight: 700, align: "left"});
        ctx.fillStyle = "#e3e7ed"; ctx.fillRect(x + 16, y + 17, bwid, 3); ctx.fillStyle = s2[2]; ctx.fillRect(x + 16, y + 17, bwid * s2[3], 3);
        if (q < 2) D.line(c, x + 6, y + 8, x + 6, y + stp - 8, s2[2], 1);
      });
      var gt = ph ? 160 : 166, gb = ph ? 380 : 400;
      var ax = D.axes(c, {x0: 6, x1: 18, y0: 0, y1: 1, xl: "âge (ans)", stepX: 4, stepY: 0.5, t: gt, b: H - gb, l: rx0 + (ph ? 22 : 28), r: ph ? 8 : 10});
      geo.ax = ax;
      D.text(c, (isF ? "œstrogènes" : "testostérone") + " (relatif)", rx0, gt - 30, {size: 11, color: "#2c3a4e", weight: 800, align: "left"});
      var r0 = isF ? 8 : 9, r1 = isF ? 13 : 14; ctx.fillStyle = "rgba(244,197,66,.2)"; ctx.fillRect(ax.X(r0), ax.T, ax.X(r1) - ax.X(r0), ax.B - ax.T);
      D.text(c, ph ? "démarrage" : "démarrage habituel", ax.X((r0 + r1) / 2), ax.T - 10, {size: 11, color: "#8a4b08", weight: 800});
      var pts = []; for (var t2 = 6; t2 <= 18; t2 += 0.1) pts.push([t2, lev(t2)]);
      D.area(c, ax, lev, 6, age, col, .14); B5.poly(c, ax, pts, col, 2.6);
      L.forEach(function(e){ var ta = tAt(e[1]), done = h >= e[1]; if (ta < 6 || ta > 18) return; B5.circ(c, ax.X(ta), ax.Y(e[1]), 4, done ? "#1d6a4f" : "#fff", done ? "#fff" : "#8a95a3", 1.4); });
      D.line(c, ax.X(age), ax.T, ax.X(age), ax.B, pal.ink, 1.2, [4, 4]); dotL(ctx, ax.X(age), ax.Y(h), pal.ink, 0.5);
      D.text(c, "glisse sur la courbe", (ax.L + ax.R) / 2 - (ph ? 0 : 20), gb + 40, {size: 11, color: "#4a5668", weight: 700});
      var have = L.filter(function(e){ return h >= e[1]; }), nxt = L.filter(function(e){ return h < e[1]; })[0];
      var sy = gb + 82;
      D.text(c, have.length + " / " + L.length, rx0, sy, {size: ph ? 22 : 26, color: "#1d6a4f", weight: 900, align: "left"});
      if (ph){ D.text(c, "caractères sexuels", rx0, sy + 20, {size: 11, color: "#2c3a4e", weight: 800, align: "left"}); D.text(c, "secondaires présents", rx0, sy + 34, {size: 11, color: "#2c3a4e", weight: 800, align: "left"}); sy += 30; }
      else { D.text(c, "caractères sexuels", rx0 + 72, sy - 7, {size: 11, color: "#2c3a4e", weight: 800, align: "left"}); D.text(c, "secondaires présents", rx0 + 72, sy + 8, {size: 11, color: "#2c3a4e", weight: 800, align: "left"}); }
      if (nxt){ D.text(c, "prochain :", rx0, sy + 36, {size: 11, color: "#4a5668", weight: 700, align: "left"}); B5.wrap(c, nxt[0] + " (≈ " + half(tAt(nxt[1])) + " ans)", rx0, sy + 53, rw, 15, {size: 11.5, color: "#13233a", weight: 800}); }
      else D.text(c, "tous sont apparus", rx0, sy + 36, {size: 12, color: "#1d6a4f", weight: 800, align: "left"});
      /* lectures */
      ro.set(0, S.fmt(h * 100, 0) + " %"); ro.set(1, isF ? "œstradiol" : "testostérone"); ro.set(2, String(have.length) + " / " + L.length); ro.set(3, nxt ? "≈ " + half(tAt(nxt[1])) + " ans" : "tous présents");
      var lines = have.length ? "Présents : " + have.map(function(e){ return e[0]; }).join(", ") + "." : "Aucun signe pubertaire visible pour l'instant.";
      nt.set(lines + (nxt ? " Prochain : " + nxt[0] + " vers " + half(tAt(nxt[1])) + " ans." : "") + " Taille ≈ " + S.fmt(Math.round(hcm), 0) + " cm (modèle, ordre de grandeur).", "ok");
    });
  }
});

/* ---------- course de spermatozoïdes ---------- */
SFA.sim({
  id: "b5-c08-course", ch: "c08", tag: "Animation",
  titre: "Course de spermatozoïdes : combien arrivent à l'ovocyte ?",
  resume: "Concentration, mobilité, morphologie, pH → nombre de spermatozoïdes qui arrivent et course animée.",
  but: "Règle les paramètres du spermogramme et le pH rencontré. Lance la course : 80 spermatozoïdes (échantillon illustratif) remontent les voies génitales de la femme ; les gris sont détruits. Lis ensuite la perte à chaque étape dans l'entonnoir.",
  aRetenir: "Sur des centaines de millions de spermatozoïdes éjaculés, seuls quelques centaines arrivent près de l'ovocyte. Les spermatozoïdes sont détruits par l'acidité du vagin (pH ≈ 4) ; la glaire cervicale, plus alcaline en période d'ovulation, les laisse passer ; seuls les mobiles et bien formés progressent. Un spermogramme évalue concentration, mobilité et morphologie (valeurs de référence OMS : ≥ 16 millions/mL, mobilité progressive ≥ 30 %, formes normales ≥ 4 %).",
  piege: "Une valeur sous la référence n'est pas un diagnostic : l'infertilité a des causes multiples (masculines, féminines, ou les deux) et un seul spermogramme ne suffit pas. Modèle pédagogique : les coefficients de perte sont arbitraires, seules les tendances sont réalistes.",
  build: function(k, S){
    var c = k.canvas(560), pal = S.draw.palette, D = S.draw;
    var conc = k.slider("Concentration", 2, 100, 2, 60, "millions/mL");
    var mob = k.slider("Spermatozoïdes mobiles progressifs", 5, 80, 5, 40, "%");
    var morph = k.slider("Formes normales", 2, 30, 1, 15, "%");
    var ph = k.slider("pH du milieu (vagin ≈ 4, glaire ≈ 7)", 4, 8, 0.5, 7, "");
    var ro = k.readouts(["Éjaculat (3 mL)", "Survivants à l'acidité", "Passent la glaire", "Arrivent à l'ampoule"]);
    var nt = k.note("", "");
    function calc(){
      var tot = conc.value * 3e6, fS = Math.min(0.6, Math.max(0.02, 0.02 + 0.5 * (ph.value - 4) / 3.5)), s1 = tot * fS, s2 = s1 * (mob.value / 100) * 0.5, s3 = s2 * 2e-5 * Math.min(1.5, morph.value / 15);
      return {tot: tot, fS: fS, s1: s1, s2: s2, s3: s3};
    }
    var dots = [], tt = 0, started = false;
    function init(){
      var r = B5.rng(Math.floor(Math.random() * 1e6) + 1); dots = [];
      for (var i = 0; i < 80; i++){ var mobile = r() < mob.value / 100 * 1.2, normal = r() < Math.min(1, morph.value / 15); dots.push({x: 0.01, y: 0.1 + 0.8 * r(), v: mobile ? (normal ? 0.09 + 0.05 * r() : 0.04 + 0.03 * r()) : 0.004, alive: true, done: false, ph: r() * 6.3}); }
      tt = 0; started = true;
    }
    var lp = k.loop(function(dt){
      tt += dt; var m = calc(), die = (1 - m.fS) * 0.35;
      dots.forEach(function(d){
        if (!d.alive || d.done) return;
        d.x += d.v * dt; d.y += (Math.random() - 0.5) * 0.08 * dt * 10; d.y = Math.max(0.05, Math.min(0.95, d.y));
        if (d.x < 0.5 && Math.random() < die * dt) d.alive = false;
        if (d.x >= 0.97){ d.done = true; }
      });
      if (tt > 16 || dots.every(function(d){ return !d.alive || d.done; })){ lp.pause(); }
      k.redraw();
    });
    k.button("Lancer la course", function(){ init(); lp.play(); }, true);
    k.draw(function(){
      c.clear(); var m = calc(), W = c.W, ctx = c.ctx, sh = 340, sw = W - 16;
      D.rrect(c, 8, 8, sw, sh, 12); ctx.fillStyle = "#fdf4f2"; ctx.fill();
      function X(u){ return 8 + u * sw; } function Y(v){ return 8 + v * sh; }
      /* voies génitales */
      ctx.save(); D.rrect(c, 8, 8, sw, sh, 12); ctx.clip();
      ctx.lineCap = "round"; ctx.lineJoin = "round";
      /* trompes */
      [[.5, 1], [.5, -1]].forEach(function(t){
        var sg = t[1], xs = .5 + sg * .15;
        ctx.beginPath(); ctx.moveTo(X(.5 + sg * .13), Y(.40)); ctx.bezierCurveTo(X(.5 + sg * .28), Y(.38), X(.5 + sg * .34), Y(.30), X(.5 + sg * .36), Y(.22));
        ctx.strokeStyle = "#e8a99e"; ctx.lineWidth = 15; ctx.stroke(); ctx.strokeStyle = "#fbe4df"; ctx.lineWidth = 9; ctx.stroke();
        B5.circ(c, X(.5 + sg * .43), Y(.30), 15, "#f7d9a8", "#c9954a", 2);   /* ovaire */
      });
      /* utérus */
      ctx.beginPath(); ctx.moveTo(X(.35), Y(.34)); ctx.bezierCurveTo(X(.34), Y(.5), X(.44), Y(.58), X(.46), Y(.68)); ctx.lineTo(X(.54), Y(.68)); ctx.bezierCurveTo(X(.56), Y(.58), X(.66), Y(.5), X(.65), Y(.34)); ctx.bezierCurveTo(X(.58), Y(.3), X(.42), Y(.3), X(.35), Y(.34)); ctx.closePath();
      ctx.fillStyle = "#fbe4df"; ctx.fill(); ctx.strokeStyle = "#e8a99e"; ctx.lineWidth = 4; ctx.stroke();
      /* col + glaire */
      ctx.fillStyle = "#e7dcfa"; ctx.fillRect(X(.46), Y(.64), X(.08) - X(0), Y(.16) - Y(0)); ctx.strokeStyle = "#8d77cf"; ctx.lineWidth = 3; ctx.strokeRect(X(.46), Y(.64), X(.08) - X(0), Y(.16) - Y(0));
      /* vagin */
      ctx.fillStyle = "#faecc9"; ctx.fillRect(X(.44), Y(.80), X(.12) - X(0), sh); ctx.strokeStyle = "#d9a441"; ctx.strokeRect(X(.44), Y(.80), X(.12) - X(0), sh);
      ctx.restore();
      /* trajet des spermatozoïdes : segments [x, y] */
      var PATH = [[.5, .98], [.5, .74], [.5, .56], [.57, .44], [.70, .36], [.84, .27], [.86, .23]], L = [0], j;
      for (j = 1; j < PATH.length; j++) L.push(L[j - 1] + Math.hypot(PATH[j][0] - PATH[j - 1][0], PATH[j][1] - PATH[j - 1][1]) * (j === 1 || j === 2 ? 1 : 1));
      var TL = L[L.length - 1];
      function at(s){ var d = Math.min(1, Math.max(0, s)) * TL, q = 1; while (q < L.length - 1 && L[q] < d) q++; var f = (d - L[q - 1]) / (L[q] - L[q - 1] || 1), a = PATH[q - 1], b = PATH[q], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return {x: X(a[0] + dx * f), y: Y(a[1] + dy * f), nx: -dy / l, ny: dx / l, tx: dx / l, ty: dy / l}; }
      /* ovocyte */
      var oc = at(1); D.glow(c, oc.x + 10, oc.y - 6, 40, pal.red, .35); B5.circ(c, oc.x + 10, oc.y - 6, 14, "#fff1ef", pal.red, 2.5); B5.circ(c, oc.x + 10, oc.y - 6, 4, "#f2b8ad");
      D.text(c, "ovocyte", oc.x + 10, oc.y - 28, {size: 11, color: pal.red, weight: 800});
      D.label(c, "vagin (acide, pH ≈ 4)", X(.58), Y(.92), {size: 10.5, color: pal.amber, align: "left"});
      D.label(c, "glaire cervicale", X(.58), Y(.71), {size: 10.5, color: pal.violet, align: "left"});
      D.label(c, "utérus", X(.38), Y(.45), {size: 10.5, color: "#a5463a", align: "right"});
      D.label(c, "trompe de Fallope (ampoule)", X(.99), Y(.07), {size: 10.5, color: "#a5463a", align: "right"});
      /* spermatozoïdes */
      var arr = 0, mortt = 0;
      dots.forEach(function(d){
        if (d.done) arr++; if (!d.alive) mortt++;
        var p = at(d.x), off = (d.y - 0.5) * (d.x < .3 ? 56 : d.x < .5 ? 16 : 22);
        var px = p.x + p.nx * off, py = p.y + p.ny * off, ang = Math.atan2(-p.ty, -p.tx);
        var col = d.alive ? (d.done ? pal.green : pal.violet) : "#b9c0cc";
        ctx.strokeStyle = col; ctx.lineWidth = 1.3; ctx.beginPath();
        for (var q = 0; q <= 6; q++){ var u = q / 6 * 11, w = d.alive && !d.done ? Math.sin(tt * 18 + d.ph - q) * 1.8 : 0; ctx.lineTo(px - p.tx * u + p.nx * w, py - p.ty * u + p.ny * w); }
        ctx.stroke(); B5.circ(c, px, py, 2.8, col);
      });
      if (started) D.display(c, arr + " / 80", 62, sh - 26, {w: 96, h: 44, caption: "arrivés (échantillon)", size: 16});
      if (started) D.label(c, mortt + " détruits", 62, sh - 62, {color: pal.grey, size: 10.5});
      /* entonnoir logarithmique */
      var gy = sh + 22, hh0 = c.H - gy - 8; D.panel(c, 8, gy - 4, sw, hh0 + 4, {shadow: false, fill: "#fbfcfe"});
      var vals = [m.tot, m.s1, m.s2, m.s3], nm = ["éjaculat", "acidité", "glaire", "ampoule"], i, bw = (sw - 16) / 4;
      D.text(c, "Spermatozoïdes restants (échelle log)", 18, gy + 10, {align: "left", size: 11.5, color: pal.grey});
      for (i = 0; i < 4; i++){
        var fr = Math.log10(Math.max(1, vals[i])) / 9, hh = Math.max(3, (hh0 - 70) * fr), bx = 16 + i * bw + 12;
        var gr = ctx.createLinearGradient(0, gy + hh0 - 30 - hh, 0, gy + hh0 - 30); gr.addColorStop(0, i === 3 ? "#3fa77c" : "#8a68e0"); gr.addColorStop(1, i === 3 ? "#24775a" : "#6236c4");
        D.rrect(c, bx, gy + hh0 - 30 - hh, bw - 24, hh, 4); ctx.fillStyle = gr; ctx.fill();
        D.text(c, B5.sci(vals[i], 1), bx + (bw - 24) / 2, gy + hh0 - 30 - hh - 10, {size: 11.5, color: pal.ink, weight: 800});
        D.text(c, nm[i], bx + (bw - 24) / 2, gy + hh0 - 14, {size: 11.5, color: pal.ink});
      }
      ro.set(0, S.sci(m.tot, 2)); ro.set(1, S.sci(m.s1, 2)); ro.set(2, S.sci(m.s2, 2)); ro.set(3, S.fmt(m.s3, 0));
      var low = []; if (conc.value < 16) low.push("concentration"); if (mob.value < 30) low.push("mobilité"); if (morph.value < 4) low.push("morphologie");
      nt.set(low.length ? "Sous les valeurs de référence : " + low.join(", ") + ". Ce n'est qu'un indice, à interpréter par un médecin avec d'autres examens." : "Paramètres dans les valeurs de référence : ≈ " + S.fmt(m.s3, 0) + " spermatozoïdes atteignent l'ampoule (modèle illustratif).", low.length ? "warn" : "ok");
    });
  }
});
})();
