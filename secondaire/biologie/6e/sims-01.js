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
/* Chapitre 1 · Hérédité monohybride : gènes et allèles */
(function(){
var B = window.B6;
function frac(n, d){ var g = B.gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }
function sortG(a, b){ return a <= b ? a + b : b + a; }   /* "A" < "a" en ASCII : AA, Aa, aa */

SFA.sim({
  id: "b6-c01-echiquier", ch: "c01", tag: "Classique",
  titre: "Échiquier de croisement et descendants tirés au sort",
  resume: "Choisis les génotypes des parents, lis l'échiquier, puis tire au sort des descendants et compare aux proportions attendues.",
  but: "Choisis le génotype des deux parents et le type de dominance. L'échiquier de fleurs donne les proportions attendues ; avec le curseur, tire au sort des descendants (chaque fleur est un descendant) et compare (trait pointillé = attendu).",
  aRetenir: "Chaque parent transmet un seul allèle par gamète, au hasard. L'échiquier donne des probabilités : Aa × Aa donne 1/4 AA, 1/2 Aa, 1/4 aa, soit 3 phénotypes dominants pour 1 récessif en dominance complète, mais 1 : 2 : 1 en dominance incomplète.",
  piege: "« Dominant » ne veut pas dire « le plus fréquent » : c'est l'allèle qui s'exprime chez l'hétérozygote. Et 3 : 1 n'est qu'une probabilité : sur 4 descendants, on peut très bien obtenir 4 : 0.",
  build: function(k, S){
    var c = k.canvas(window.innerWidth < 760 ? 500 : 470), P = S.draw.palette;
    var mode = k.seg("Dominance", [["c", "Complète"], ["i", "Incomplète"]], "c");
    var opts = [["AA", "AA (homozygote dominant)"], ["Aa", "Aa (hétérozygote)"], ["aa", "aa (homozygote récessif)"]];
    var p1 = k.select("Parent 1", opts, "Aa"), p2 = k.select("Parent 2", opts, "Aa");
    var n = k.slider("Descendants tirés au sort", 0, 400, 10, 0, "");
    var seed = 1; k.button("Nouveau tirage", function(){ seed++; });
    var ro = k.readouts(["Attendu", "Observé", "Génotypes attendus"]);
    var colors = {c: ["#d23a2c", "#fbfbf7"], i: ["#d23a2c", "#f29ab1", "#fbfbf7"]};
    var names = {c: ["rouge", "blanche"], i: ["rouge", "rose", "blanche"]};
    function ph(g){ var nA = (g.match(/A/g) || []).length; if (mode.value === "c") return nA > 0 ? 0 : 1; return 2 - nA; }
    function flower(x, y, r, color){
      var ctx = c.ctx, i; ctx.save(); ctx.translate(x, y);
      for (i = 0; i < 5; i++){ var a = i / 5 * 6.2832 - 1.5708; ctx.beginPath(); ctx.ellipse(Math.cos(a) * r * .55, Math.sin(a) * r * .55, r * .5, r * .36, a, 0, 6.2832); ctx.fillStyle = color; ctx.fill(); ctx.lineWidth = 0.9; ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.stroke(); }
      ctx.beginPath(); ctx.arc(0, 0, r * .22, 0, 6.2832); ctx.fillStyle = "#f4c542"; ctx.fill(); ctx.restore();
    }
    k.draw(function(){
      c.clear(); var m = mode.value, ctx = c.ctx, W = c.W;
      var g1 = p1.value.split(""), g2 = p2.value.split(""), cell = Math.min(66, (W - 100) / 4), ox = 40, oy = 44;
      S.draw.text(c, "Gamètes du parent 1 →", ox + cell, 12, {size: 11, color: P.grey});
      S.draw.text(c, "Parent 2 ↓", 4, oy - 12, {size: 11, color: P.grey, align: "left"});
      var cnt = {AA: 0, Aa: 0, aa: 0}, pc = m === "c" ? [0, 0] : [0, 0, 0], cells = [];
      for (var i = 0; i < 2; i++){
        S.draw.label(c, g1[i], ox + cell * (i + 0.5), oy - 12, {color: P.acc, size: 14});
        S.draw.label(c, g2[i], ox - 18, oy + cell * (i + 0.5), {color: P.red, size: 14});
        for (var j = 0; j < 2; j++){
          var g = sortG(g1[j], g2[i]); cnt[g]++; var q = ph(g); pc[q]++; cells.push(q);
          S.draw.rrect(c, ox + j * cell + 1, oy + i * cell + 1, cell - 3, cell - 3, 9); ctx.fillStyle = "#f6f8fb"; ctx.fill(); ctx.lineWidth = 1.2; ctx.strokeStyle = "#cfd6df"; ctx.stroke();
          flower(ox + j * cell + cell / 2 - 1, oy + i * cell + cell / 2 - 7, cell * .3, colors[m][q]);
          S.draw.text(c, g, ox + j * cell + cell / 2 - 1, oy + i * cell + cell - 11, {size: 12.5, color: P.ink});
        }
      }
      /* légende */
      var lx = ox + 2 * cell + 22;
      for (var q2 = 0; q2 < pc.length; q2++){
        flower(lx + 10, oy + 14 + q2 * 32, 11, colors[m][q2]);
        S.draw.text(c, "fleur " + names[m][q2] + " : " + frac(pc[q2], 4), lx + 28, oy + 14 + q2 * 32, {align: "left", size: 13});
      }
      /* tirage au sort */
      var r = B.rng(seed * 7919 + 13), obs = pc.map(function(){ return 0; }), draws = [];
      for (var t = 0; t < n.value; t++){ var qq = cells[Math.floor(r() * 4)]; obs[qq]++; draws.push(qq); }
      var gy = oy + 2 * cell + 20;
      S.draw.text(c, n.value ? n.value + " descendants tirés au sort" : "Descendants : augmente le curseur pour les tirer au sort", 10, gy, {align: "left", size: 12.5});
      var fs = Math.max(4, Math.min(9, Math.sqrt((W - 20) * 60 / Math.max(draws.length, 1)) / 2)), per = Math.floor((W - 20) / (fs * 2 + 1)), shown = Math.min(draws.length, per * 6);
      for (var d = 0; d < shown; d++) flower(12 + fs + (d % per) * (fs * 2 + 1), gy + 18 + fs + Math.floor(d / per) * (fs * 2 + 1), fs, colors[m][draws[d]]);
      var by = gy + 18 + (n.value ? 6 * (fs * 2 + 1) : 0) + 22;
      var items = pc.map(function(v, q3){ var exp = v * 25; return {l: names[m][q3], v: n.value ? obs[q3] / n.value * 100 : exp, e: exp, c: colors[m][q3] === "#fbfbf7" ? "#c8ccd2" : colors[m][q3]}; });
      S.draw.text(c, n.value ? "Pourcentage observé (pointillé = attendu)" : "Pourcentage attendu parmi les descendants", W / 2, by - 10, {size: 12.5, color: P.grey});
      B.bars(c, S, items, 40, by + 6, W - 60, Math.max(70, c.H - by - 44), 100, function(v){ return S.fmt(v, 1) + " %"; });
      var exTxt = pc.filter(function(v){ return v > 0; }), gg = 0; exTxt.forEach(function(v){ gg = B.gcd(gg, v); });
      ro.set(0, exTxt.map(function(v){ return v / gg; }).join(" : "));
      ro.set(1, n.value ? obs.filter(function(v, q4){ return pc[q4] > 0 || v > 0; }).join(" : ") : "—");
      ro.set(2, ["AA", "Aa", "aa"].filter(function(g){ return cnt[g] > 0; }).map(function(g){ return frac(cnt[g], 4) + " " + g; }).join(" · "));
    });
  }
});



SFA.sim({
  id: "b6-c01-grands-nombres", ch: "c01", tag: "Hasard",
  titre: "Pourquoi 3 : 1 n'apparaît que sur de grands effectifs",
  resume: "30 familles Aa × Aa de taille n : plus n est grand, plus les résultats se resserrent autour de 75 %.",
  but: "Chaque point est une famille (un échantillon) de n descendants d'un croisement Aa × Aa. Il montre le pourcentage de descendants au phénotype dominant. Augmente n et regarde le nuage se resserrer autour de 75 %.",
  aRetenir: "La proportion attendue (75 % de dominants) est une probabilité. Sur n descendants, l'écart typique vaut √(0,75 × 0,25 / n) : il est divisé par 2 quand on multiplie n par 4. Mendel a obtenu ses beaux 3 : 1 en comptant des centaines de plantes.",
  piege: "Avec 4 descendants, obtenir 4 dominants (ou 2 dominants et 2 récessifs) n'infirme pas la loi de Mendel : l'échantillon est simplement trop petit pour que les proportions apparaissent.",
  build: function(k, S){
    var c = k.canvas(380), P = S.draw.palette;
    var n = k.select("Descendants par famille (n)", [4, 8, 16, 32, 64, 128, 256, 512, 1024], 16);
    var seed = 1; k.button("Nouveau tirage de 30 familles", function(){ seed++; });
    var ro = k.readouts(["Famille n° 1 (dominants : récessifs)", "Moyenne des 30 familles", "Écart-type attendu"]);
    k.draw(function(){
      c.clear(); var N = +n.value, r = B.rng(seed * 104729 + N);
      var ax = S.draw.axes(c, {x0: 0, x1: 31, y0: 0, y1: 100, stepX: 5, stepY: 25, xl: "famille", yl: "% de dominants"});
      var sd = Math.sqrt(0.75 * 0.25 / N) * 100, lo = Math.max(0, 75 - 2 * sd), hi = Math.min(100, 75 + 2 * sd), ctx = c.ctx;
      ctx.fillStyle = "rgba(46,107,85,.13)"; ctx.fillRect(ax.L, ax.Y(hi), ax.R - ax.L, ax.Y(lo) - ax.Y(hi));
      S.draw.line(c, ax.L, ax.Y(75), ax.R, ax.Y(75), P.green, 1.6, [6, 4]);
      var sum = 0, out = 0, first = null;
      for (var i = 1; i <= 30; i++){
        var d = B.binom(N, 0.75, r), pc = d / N * 100; sum += pc; if (i === 1) first = d;
        var inside = pc >= lo - 1e-9 && pc <= hi + 1e-9; if (!inside) out++;
        S.draw.dot(c, ax.X(i), ax.Y(pc), i === 1 ? 7 : 5, inside ? P.green : P.red);
      }
      S.draw.text(c, "bande verte : 75 % ± 2 écarts-types", ax.L + 8, ax.T + 10, {align: "left", size: 12, color: P.green});
      ro.set(0, first + " : " + (N - first) + (first < N ? " (≈ " + S.fmt(first / (N - first), 2) + " : 1)" : ""));
      ro.set(1, S.fmt(sum / 30, 1) + " %");
      ro.set(2, "± " + S.fmt(sd, 1) + " points");
    });
  }
});

/* <v8 b6-c01-testcross> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : croisement-test chez la drosophile ; les gamètes se forment, un descendant par gamète. Par défaut : un seul gène (la femelle est-elle homozygote ou hétérozygote ?) ; deux gènes en option */
var TAU = 6.28319, DIST = 0.185, CM = "#d2886f", CP = "#7a9dd2", CT = "#8fae9b";
/* seule la moitié « ailes » porte vg ; l'autre moitié porte black (même chromosome) ou ebony (autre chromosome) */
var GN = {b: {n: "black", d: "b^{+}", r: "b", hd: "b<sup>+</sup>", hr: "b"}, e: {n: "ebony", d: "e^{+}", r: "e", hd: "e<sup>+</sup>", hr: "e"}, "1": {n: "", d: "", r: "", hd: "", hr: ""}};
function hasard(s){ var a = s >>> 0; return function(){ a = (a + 0x6D2B79F5) >>> 0; var t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* ---- drosophile vue de dessus, tête en haut ; h = longueur ; o = {v: ailes vestigiales, n: corps sombre, m: mâle, T: temps, mini} ---- */
function mouche(ctx, x, y, h, o){ var dk = D.dk(ctx), s = h, C = o.n ? ["#6b5f58", "#3a322e", "#1c1715", "#4d4440"] : ["#e9c587", "#c08c43", "#6a4319", "#b98645"], j, sg, vib = o.T ? 0.05 * Math.sin(o.T * 38) * Math.max(0, Math.sin(o.T * 1.7 + (o.m ? 2 : 0)) - 0.55) * 2 : 0;
  D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); if (o.a) ctx.rotate(o.a); if (o.al != null) ctx.globalAlpha *= o.al; var lg = dk ? "#9fb0c8" : "#4a3a28";
    /* pattes */
    ctx.strokeStyle = lg; ctx.lineWidth = Math.max(0.7, s * 0.014); ctx.lineCap = "round"; ctx.lineJoin = "round"; if (!o.mini) [[-0.26, -0.24, -0.33, -0.3, -0.45], [-0.18, -0.28, -0.17, -0.41, -0.08], [-0.1, -0.24, 0.05, -0.36, 0.27]].forEach(function(p){ [-1, 1].forEach(function(g){ ctx.beginPath(); ctx.moveTo(g * 0.07 * s, p[0] * s); ctx.lineTo(-g * p[1] * s, p[2] * s); ctx.lineTo(-g * p[3] * s, p[4] * s); ctx.stroke(); }); });
    /* abdomen annelé */
    var ab = o.m ? 0.17 : 0.215, yb = o.m ? 0.06 : 0.1; function abd(){ ctx.beginPath(); if (o.m) ctx.ellipse(0, yb * s, 0.118 * s, ab * s, 0, 0, TAU); else { ctx.moveTo(0, (yb + ab + 0.02) * s); ctx.bezierCurveTo(0.09 * s, (yb + ab - 0.05) * s, 0.15 * s, yb * s, 0.1 * s, (yb - ab) * s); ctx.lineTo(-0.1 * s, (yb - ab) * s); ctx.bezierCurveTo(-0.15 * s, yb * s, -0.09 * s, (yb + ab - 0.05) * s, 0, (yb + ab + 0.02) * s); } ctx.closePath(); }
    ctx.save(); if (!dk && !o.mini){ ctx.shadowColor = "rgba(40,30,15,.3)"; ctx.shadowBlur = s * 0.05; ctx.shadowOffsetY = s * 0.025; } abd(); ctx.fillStyle = D.lin(ctx, -0.12 * s, 0, 0.12 * s, 0, [[0, C[1]], [0.4, C[0]], [1, C[1]]]); ctx.fill(); ctx.restore();
    ctx.save(); abd(); ctx.clip(); ctx.strokeStyle = C[2]; ctx.lineWidth = s * 0.032; for (j = 0; j < 5; j++){ var yy = (yb - ab + 0.09 + j * 0.075) * s; ctx.beginPath(); ctx.moveTo(-0.16 * s, yy - 0.012 * s); ctx.quadraticCurveTo(0, yy + 0.03 * s, 0.16 * s, yy - 0.012 * s); ctx.stroke(); } if (o.m){ ctx.fillStyle = C[2]; ctx.fillRect(-0.2 * s, (yb + ab - 0.12) * s, 0.4 * s, 0.2 * s); } ctx.restore();
    if (dk && o.n){ abd(); ctx.strokeStyle = "rgba(200,215,240,.6)"; ctx.lineWidth = Math.max(0.6, s * 0.012); ctx.stroke(); }
    /* ailes */
    for (sg = -1; sg < 2; sg += 2){ ctx.save(); ctx.translate(sg * 0.075 * s, -0.2 * s); if (o.v){ ctx.rotate(-sg * 0.75); ctx.beginPath(); ctx.moveTo(-0.02 * s, 0); ctx.bezierCurveTo(-0.055 * s, 0.05 * s, -0.045 * s, 0.13 * s, 0, 0.135 * s); ctx.bezierCurveTo(0.02 * s, 0.1 * s, 0.055 * s, 0.11 * s, 0.03 * s, 0); ctx.closePath(); }
      else { ctx.rotate(-sg * (0.3 + vib)); ctx.beginPath(); ctx.moveTo(-0.02 * s, 0); ctx.bezierCurveTo(-0.13 * s, 0.16 * s, -0.12 * s, 0.56 * s, 0, 0.62 * s); ctx.bezierCurveTo(0.12 * s, 0.56 * s, 0.13 * s, 0.16 * s, 0.02 * s, 0); ctx.closePath(); }
      ctx.fillStyle = o.mini ? (dk ? "rgba(176,204,240,.72)" : "rgba(118,150,190,.62)") : dk ? "rgba(178,206,242,.38)" : "rgba(170,194,222,.46)"; ctx.fill(); ctx.strokeStyle = dk ? "#c4d6ee" : "#5f7690"; ctx.lineWidth = Math.max(0.5, s * 0.011); if (!o.mini || h > 15) ctx.stroke();
      if (!o.v && !o.mini){ ctx.lineWidth = Math.max(0.5, s * 0.006); ctx.globalAlpha *= 0.75; ctx.beginPath(); ctx.moveTo(0, 0.02 * s); ctx.quadraticCurveTo(-0.05 * s, 0.3 * s, -0.045 * s, 0.57 * s); ctx.moveTo(0, 0.02 * s); ctx.quadraticCurveTo(0.012 * s, 0.3 * s, 0.01 * s, 0.61 * s); ctx.moveTo(0.004 * s, 0.05 * s); ctx.quadraticCurveTo(0.07 * s, 0.28 * s, 0.065 * s, 0.52 * s); ctx.moveTo(-0.03 * s, 0.27 * s); ctx.lineTo(0.01 * s, 0.25 * s); ctx.moveTo(0.012 * s, 0.4 * s); ctx.lineTo(0.068 * s, 0.38 * s); ctx.stroke(); } ctx.restore(); }
    /* thorax, tête, yeux rouges */
    ctx.beginPath(); ctx.ellipse(0, -0.2 * s, 0.108 * s, 0.125 * s, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, -0.03 * s, -0.24 * s, 0, 0.15 * s, [[0, C[0]], [1, o.n ? C[1] : C[3]]]); ctx.fill(); if (dk && o.n){ ctx.strokeStyle = "rgba(200,215,240,.6)"; ctx.lineWidth = Math.max(0.6, s * 0.012); ctx.stroke(); }
    ctx.beginPath(); ctx.ellipse(0, -0.365 * s, 0.085 * s, 0.062 * s, 0, 0, TAU); ctx.fillStyle = o.n ? C[1] : C[3]; ctx.fill(); [-1, 1].forEach(function(g){ ctx.beginPath(); ctx.ellipse(g * 0.082 * s, -0.37 * s, 0.043 * s, 0.062 * s, g * 0.25, 0, TAU); ctx.fillStyle = o.mini ? "#c23a2c" : D.rad(ctx, g * 0.075 * s, -0.395 * s, 0, 0.08 * s, [[0, "#f07a63"], [0.5, "#c23a2c"], [1, "#8d1f17"]]); ctx.fill(); });
    ctx.restore(); }); }
/* petites mouches des groupes : image préparée une fois */
var SPR = {}; function mini(ctx, x, y, h, q, al){ var dk = D.dk(ctx), z = Math.round(h * 2) / 2, key = q + "|" + z + "|" + dk, S0 = SPR[key], e = 4; if (!S0){ S0 = SPR[key] = document.createElement("canvas"); S0.width = Math.ceil(z * e * 1.2); S0.height = Math.ceil(z * e * 1.2); var g = S0.getContext("2d"); g.scale(e, e); if (dk) S0._night = true; mouche(g, z * 0.6, z * 0.58, z, {v: q === 1 || q === 3, n: q === 1 || q === 2, mini: true}); }
  ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.drawImage(S0, x - z * 0.6, y - z * 0.58, z * 1.2, z * 1.2); ctx.restore(); }
/* ---- cellule, chromatides ---- */
function cellule(ctx, x, y, r, al, gen, on){ if (!(al > 0.01)) return; var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(40,60,95,.22)"; ctx.shadowBlur = 4 + r * 0.12; ctx.shadowOffsetY = 2; } D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.32, y - r * 0.36, r * 0.06, r * 1.3, dk ? (gen ? [[0, "#55694f"], [1, "#26352a"]] : [[0, "#6a5a3e"], [1, "#33291a"]]) : gen ? [[0, "#fbfffb"], [0.75, "#dcebe0"], [1, "#b9d3c2"]] : [[0, "#fffdf7"], [0.75, "#f6e9cd"], [1, "#e3cb98"]])); ctx.restore(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = on ? (dk ? "#f4c542" : "#d07a12") : gen ? (dk ? "#9cc4a9" : "#6f9c80") : dk ? "#d9b679" : "#b98f48"; ctx.lineWidth = on ? 2.8 : 1.6; ctx.stroke(); ctx.restore(); }); }
function brin(ctx, P, w, col){ var dk = D.dk(ctx), c0 = dk ? D.shade(col, 0.12) : col; D.line(ctx, P, D.shade(col, -0.34), w + 1.6); D.line(ctx, P, c0, w); ctx.save(); ctx.globalAlpha *= 0.5; D.line(ctx, P.map(function(q){ return [q[0] - w * 0.2, q[1]]; }), D.shade(col, 0.55), w * 0.24); ctx.restore(); }
/* o = {g: gène, up, lo: couleurs des deux moitiés, w, c: allèles (1 dominant, 0 récessif, -1 inconnu), xf(y) décalage, chr: visibilité des chromosomes} ; ordonnées de -28 à 28 */
function chromatide(ctx, x, y, f, o){ var xf = o.xf || function(){ return 0; }, seg = function(a, b){ var L = [], q; for (q = 0; q <= 8; q++){ var v = a + (b - a) * q / 8; L.push([x + xf(v) * f, y + v * f]); } return L; }, wd = 8.6 * f;
  D.raw(ctx, function(){ if (o.chr > 0.01){ ctx.save(); ctx.globalAlpha *= o.chr; if (o.g === "e"){ brin(ctx, seg(-28, -7), wd, o.up); brin(ctx, seg(7, 28), wd, o.lo); } else if (o.up === o.lo) brin(ctx, seg(-28, 28), wd, o.up); else { brin(ctx, seg(-5, 28), wd, o.lo); brin(ctx, seg(-28, -5), wd, o.up); } ctx.restore(); }
    perle(ctx, x + xf(-15) * f, y - 15 * f, f, 0, o.w); if (o.g !== "1") perle(ctx, x + xf(15) * f, y + 15 * f, f, 1, o.c); }); }
/* perle = allèle : bleu plein vg+, bleu vide vg ; ocre corps clair, noir corps sombre ; gris inconnu */
function perle(ctx, x, y, f, k, v){ var w = 12.5 * f, h = 9.5 * f; D.rr(ctx, x - w / 2, y - h / 2, w, h, 3.4 * f); ctx.fillStyle = v < 0 ? "#cdd5df" : k ? (v ? "#f0b93f" : "#231d1a") : v ? "#1f8fc0" : "#ffffff"; ctx.fill(); ctx.strokeStyle = v < 0 ? "#7f8b9b" : k ? (v ? "#8a5f0c" : "#cbbfb4") : "#0d6188"; ctx.lineWidth = Math.max(1.1, 1.5 * f); ctx.stroke(); }

SFA.sim({
  id: "b6-c01-testcross", ch: "c01", tag: "Pour aller plus loin",
  titre: "Croisement-test : homozygote ou hétérozygote ?",
  resume: "Une drosophile à ailes longues est croisée avec un mâle récessif : un seul descendant à ailes vestigiales prouve qu'elle est hétérozygote. Combien en faut-il pour conclure ?",
  but: "Une femelle à ailes longues [vg+] peut être vg+//vg+ ou vg+//vg. On la croise avec un mâle vg//vg : il n'apporte que l'allèle récessif, donc chaque descendant montre le gamète de la femelle. Clique la femelle pour obtenir un descendant de plus, clique un descendant pour revoir sa méiose. En option, suis deux gènes à la fois (vg et black, vg et ebony) et compare les quatre groupes.",
  aRetenir: "Croisement-test : individu de phénotype dominant × homozygote récessif. Un seul descendant récessif prouve que l'individu testé est hétérozygote (A//a) ; on attend alors une moitié de chaque phénotype. Si les n descendants sont tous dominants, « homozygote » (A//A) n'est que probable : un hétérozygote passe inaperçu avec la probabilité (1/2)ⁿ, moins de 1 % à partir de 7 descendants.",
  piege: "Des descendants tous dominants ne prouvent pas que l'individu testé est homozygote : avec 3 descendants, un hétérozygote passe inaperçu dans 12,5 % des cas. Et un hétérozygote ne donne pas exactement une moitié de chaque phénotype : c'est une moyenne, le hasard écarte les petits effectifs.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), TF = 27, G = {}, ale = Math.random;
    var st = {T: 0, g: "1", U: [], nf: 0, m: 0.02, q: 0, fix: -1, chr: 0, id: 0, gen: 1, U1: [], hb: 1, over: -1};
    var sg = k.seg("Gènes suivis", [["1", "vg seul"], ["b", "vg et black"], ["e", "vg et ebony"]], "1", function(v){ stop(); st.g = v; st.nf = 0; st.fix = -1; neuf(); voir(); });
    var n2 = k.slider("Descendants", 20, 400, 20, 200, "", function(){ stop(); }), c2 = k.ctrl.lastElementChild;
    var n1 = k.slider("Descendants", 0, 20, 1, 3, "", function(){ stop(); }), c1 = k.ctrl.lastElementChild;
    var tc = k.toggle("Montrer les chromosomes", false, function(){ stop(); }), c3 = k.ctrl.lastElementChild;
    var rv = k.toggle("Révéler le génotype de la femelle", false, function(){ stop(); }), c4 = k.ctrl.lastElementChild;
    var bN = k.button("Nouvelle ponte", function(){ stop(); ponte(); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Descendants [vg]", "Femelle testée", "Hétérozygote non vue"]), nt = D.note(k), lab = ro.el.querySelectorAll("small");
    function voir(){ var u = st.g === "1"; c2.style.display = u ? "none" : ""; c3.style.display = u ? "none" : ""; c1.style.display = u ? "" : "none"; c4.style.display = u ? "" : "none"; var t = u ? "Nouvelle femelle mystère" : "Nouvelle ponte"; if (bN.textContent !== t) bN.textContent = t;
      (u ? ["Descendants [vg]", "Femelle testée", "Hétérozygote non vue"] : ["Phénotypes parentaux", "Phénotypes recombinés", "Conclusion"]).forEach(function(z, i){ if (lab[i].textContent !== z) lab[i].textContent = z; }); }
    function stop(){ if (demo.on){ demo.stop(); st.nf = Math.min(n1.value, Math.floor(st.nf)); st.id = -1; neuf(); } }
    /* ---- modèle : u < 1 → classe 0 [+ ; +], 1 [− ; −] (parentaux), 2 [vg+ ; −], 3 [vg ; +] (recombinés) ---- */
    function classe(u, g){ var r = g === "b" ? DIST : 0.5; return u < (1 - r) / 2 ? 0 : u < 1 - r ? 1 : u < 1 - r / 2 ? 2 : 3; }
    function tirage(f){ var U = [], i; for (i = 0; i < 400; i++) U.push(f()); return U; }
    function ponte(){ if (st.g === "1"){ st.gen = ale() < 0.5 ? 1 : 0; st.U1 = tirage(ale).slice(0, 20); st.hb = 1; rv.set(false); } else st.U[st.g] = tirage(ale); st.nf = 0; st.fix = -1; neuf(); }
    function rec1(i){ return st.gen === 1 && st.U1[i] >= 0.5; }   /* femelle hétérozygote : un gamète sur deux porte vg */
    function neuf(){ st.m = 0; if (st.g === "1"){ var n = Math.max(1, n1.value); st.id = st.fix >= 0 ? Math.min(st.fix, n - 1) : (st.id + 1) % n; st.q = rec1(st.id) ? 1 : 0; } else if (st.fix >= 0) st.q = st.fix; else st.q = classe(ale(), st.g); }
    /* premiers tirages : graines choisies ; vg seul : [vg] au 5e descendant, 5 sur 10, 10 sur 20 ; black : 163 / 37 ; ebony : 100 / 100 */
    st.U.b = tirage(hasard(25039)); st.U.e = tirage(hasard(3936)); st.U1 = tirage(hasard(18644)).slice(0, 20);
    function start(){ st.U1 = tirage(hasard(18644)).slice(0, 20); st.fix = -1; rv.set(false); if (st.g !== "1" || sg.value !== "1"){ st.g = "1"; sg.set("1"); } voir(); drive(0); }
    function cle(t, L){ var i; if (t <= L[0][0]) return L[0][1]; for (i = 1; i < L.length; i++) if (t < L[i][0]) return D.lerp(L[i - 1][1], L[i][1], (t - L[i - 1][0]) / (L[i][0] - L[i - 1][0])); return L[L.length - 1][1]; }
    var LENT = [[0, 0.1], [0.8, 0.27], [1.6, 0.5], [2.1, 0.56], [2.7, 0.74], [3, 0.82], [3.35, 0.86], [3.8, 1]], VITE = [[0, 0.27], [0.3, 0.5], [0.4, 0.56], [0.6, 0.74], [0.7, 0.86], [0.95, 1]];
    /* une naissance : méiose m, puis le descendant gagne sa place (nf passe de i à i + 1) */
    function nait(i, m){ st.id = i; st.m = m; st.nf = i + D.u(m, 0.86, 1); }
    function revoir(i, t, a, b){ st.id = i; st.m = cle(t, [[a, 0.02], [D.lerp(a, b, 0.32), 0.12], [D.lerp(a, b, 0.42), 0.27], [D.lerp(a, b, 0.58), 0.5], [D.lerp(a, b, 0.68), 0.56], [D.lerp(a, b, 0.8), 0.74], [D.lerp(a, b, 0.86), 0.82], [b, 0.95]]); }
    function rafale(t, a){ var u = ((t - a) / 0.55) % 1; st.id = Math.max(0, Math.ceil(st.nf) - 1); st.m = 0.3 + 0.5 * u; }
    function drive(t){ var i; st.gen = t < 17.4 ? 1 : 0; st.chr = 1;
      if (t < 1.6){ st.id = 0; st.nf = 0; st.m = cle(t, [[0, 0.02], [1.6, 0.1]]); }
      else if (t < 5.4) nait(0, cle(t - 1.6, LENT));
      else if (t < 8.25){ i = Math.floor((t - 5.4) / 0.95); nait(1 + i, cle(t - 5.4 - 0.95 * i, VITE)); }
      else if (t < 10.6) nait(4, cle(t - 8.25, [[0, 0.1], [0.5, 0.27], [0.9, 0.5], [1.1, 0.56], [1.45, 0.74], [1.65, 0.82], [1.95, 0.86], [2.35, 1]]));
      else if (t < 13){ st.nf = 5; revoir(4, t, 10.6, 13); }
      else if (t < 15){ st.nf = 5 + 5 * D.u(t, 13, 14.9); rafale(t, 13); }
      else if (t < 17.4){ st.nf = 10; revoir(st.q19, t, 15, 17.4); }
      else if (t < 18.3){ st.id = 0; st.nf = 0; st.m = cle(t, [[17.4, 0.02], [18.3, 0.12]]); }
      else if (t < 20.5){ st.nf = 7 * D.u(t, 18.3, 20.4); rafale(t, 18.3); }
      else { st.nf = 7; if (t < 23.6) revoir(6, t, 20.5, 23.6); else revoir(3, t, 23.6, TF + 0.2); }
      st.q = rec1(st.id) ? 1 : 0; st.hb = t >= 17.4 ? Math.pow(0.5, st.nf) * D.ease(D.u(t, 17.4, 17.9)) : st.nf <= 4 ? Math.pow(0.5, st.nf) : Math.max(0, 5 - st.nf) / 16;
      var a = Math.floor(st.nf); if (n1.value !== a) n1.set(a); }
    st.q19 = 9; while (!(st.U1[st.q19] < 0.5)) st.q19--;   /* un descendant à ailes longues, pour montrer l'autre gamète */
    function titre(t){ return D.titre(t, [[0, "Homozygote ou hétérozygote ?", ["cette femelle à ailes longues : vg^{+}//vg^{+} ou vg^{+}//vg ?", "ailes longues : quels allèles porte-t-elle ?"]],
      [1.6, "Elle forme ses gamètes", ["portent-ils vg^{+} ou vg ? Le mâle, lui, n'apporte que vg", "le mâle, lui, n'apporte que l'allèle vg"]],
      [4.6, "Un gamète, un descendant", ["ses ailes montrent l'allèle donné par la femelle", "ses ailes montrent le gamète"]],
      [8.25, "4 sur 4 à ailes longues", ["mais une hétérozygote en ferait autant 1 fois sur 16", "une hétérozygote : 1 fois sur 16"]],
      [10.6, [["La femelle est hétérozygote", D.GREEN]], ["1 descendant à ailes courtes : elle lui a donné un allèle vg", "1 descendant à ailes courtes : elle a donné vg"]],
      [13, "Et avec 10 descendants ?", ["la même femelle continue de pondre"]],
      [15, [["5 sur 10 : moitié-moitié", D.GREEN]], ["hétérozygote : un gamète sur deux porte vg"]],
      [17.4, "Une autre femelle", ["mêmes ailes longues, même mâle testeur"]],
      [20.5, "7 sur 7 : 100 % d'ailes longues", ["elle est très probablement homozygote (vg^{+}//vg^{+})", "elle est très probablement homozygote"]],
      [23.6, [["7 descendants : risque < 1 %", D.RED]], ["une hétérozygote passerait inaperçue dans 0,78 % des cas", "hétérozygote non vue : 0,78 % des cas"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), h = -1; (G.zones || []).forEach(function(z, i){ if (D.inBox(z, p)) h = i; }); var f = D.inBox(G.fem, p); if (ty === "move"){ st.over = h; c.cv.style.cursor = h >= 0 || f ? "pointer" : "default"; return; }
      if (ty !== "down") return; if (f){ stop(); if (st.g === "1"){ if (n1.value < 20){ n1.set(n1.value + 1); st.fix = -1; st.id = n1.value - 2; neuf(); } else ponte(); } else ponte(); } else if (h >= 0){ stop(); st.fix = h; neuf(); } k.redraw(); });
    /* ---- dessin ---- */
    function ph(q, g){ var W0 = q === 0 || q === 2 ? "vg^{+}" : "vg"; return g === "1" ? "[" + W0 + "]" : "[" + W0 + " ; " + (q === 0 || q === 3 ? GN[g].d : GN[g].r) + "]"; }
    function pcv(n){ var v = 100 / Math.pow(2, n); return (n <= 4 ? "" : "≈ ") + (v >= 1 ? D.nz(v, n <= 4 ? 2 : 1) : v >= 0.1 ? D.nz(v, 2) : v >= 0.001 ? D.nz(v, n > 13 ? 4 : 3) : D.nz(v, n > 17 ? 5 : 4)) + " %"; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, g = st.g, un = g === "1", gn = GN[g], i, m = st.m, q = st.q, N = un ? (on ? 10 : n1.value) : n2.value, nn = Math.min(N, Math.floor(st.nf)), cnt = [0, 0, 0, 0], K = [], cl = [];
      for (i = 0; i < N; i++){ cl[i] = un ? (rec1(i) ? 1 : 0) : classe(st.U[g][i], g); }
      var tot = [0, 0, 0, 0]; for (i = 0; i < N; i++){ K[i] = tot[cl[i]]++; if (i < nn) cnt[cl[i]]++; } var par = cnt[0] + cnt[1], rec = cnt[2] + cnt[3], fini = nn >= N, z = nn ? (nn / 2 - rec) / (Math.sqrt(nn) / 2) : 0, lie = g === "b" && z > 3, ind = g === "e" && nn >= 100 && Math.abs(z) < 2.4;
      var nbR = cnt[1], sur = un && nbR > 0, cach = un && !sur && !rv.value;
      /* bandeau */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1); }
      else if (un) D.head(ctx, W, sur ? [["La femelle est hétérozygote", D.GREEN]] : nn ? [[nn + " sur " + nn + " à ailes longues", D.INK]] : "Homozygote ou pas ?", sur ? [nbR + " à ailes courtes : elle a donné l'allèle vg, elle est vg^{+}//vg", nbR + " à ailes courtes : elle a donné l'allèle vg"] : !nn ? ["clique la femelle pour obtenir un premier descendant", "clique la femelle : un descendant"] : nn < 7 ? ["une hétérozygote passerait inaperçue : " + pcv(nn), "hétérozygote non vue : " + pcv(nn)] : ["homozygote très probable ; hétérozygote non vue : " + pcv(nn), "hétérozygote non vue : " + pcv(nn)]);
      else if (!fini) D.head(ctx, W, "Ponte : " + nn + " sur " + N, ["chaque descendant rejoint son groupe"]);
      else { var pc = D.nz(rec / nn * 100, 1) + " % de recombinés"; D.head(ctx, W, [[pc + (lie ? " : liés" : ind ? " : indépendants" : ""), lie ? D.RED : ind ? D.GREEN : D.INK]], lie ? [par + " parentaux, " + rec + " recombinés : groupes trop inégaux pour le hasard", par + " parentaux contre " + rec + " recombinés"] : ind ? [par + " parentaux, " + rec + " recombinés : les écarts viennent du hasard", par + " parentaux, " + rec + " recombinés"] : nn < 100 ? ["trop peu de descendants pour conclure : augmente l'effectif", "trop peu de descendants pour conclure"] : ["écart inhabituel : relance une ponte pour vérifier", "écart inhabituel : relance une ponte"]); }
      /* ---- carte 1 : les deux mouches, la méiose, la fécondation ---- */
      var y0 = 90, h1 = 304, y2 = y0 + h1 + 8, h2 = 610 - y2; D.card(ctx, 10, y0, W - 20, h1);
      var hf = mob ? 104 : 124, xf = mob ? 58 : 82, yf = y0 + 100, xm = W - xf, zc = (un ? 1 : st.chr) * D.ease(D.u(m, 0.02, 0.09)) * (1 - D.ease(D.u(m, 0.25, 0.31))), cx = mob ? 146 + 25 * zc : W * 0.40 + 15 * zc, r0 = mob ? 42 : 56, r = r0 + (mob ? 11 : 19) * zc, cy = yf - 2 + r - r0, f0 = r / (un ? 40 : 44), gy = y0 + 206, gr = mob ? 18.5 : 23, f1 = gr / 34, pas = mob ? 44 : 60, gx0 = mob ? 43 : W * 0.40 - 14 - 1.5 * pas, xs = mob ? W - 108 : W * 0.665, fx = mob ? W * 0.665 + 16 : W * 0.6 + 25, fy = y0 + 271;
      G.fem = [16, y0 + 34, cx + r0, yf + hf / 2 + 4];
      D.T(ctx, "femelle à tester", 22, y0 + 17, {s: 14, w: 800, a: "left"}); D.T(ctx, "mâle testeur", W - 22, y0 + 17, {s: 14, w: 800, a: "right"}); D.T(ctx, ph(0, g), 22, y0 + 36, {s: 16, w: 800, a: "left", c: D.BLUE}); D.T(ctx, ph(1, g), W - 22, y0 + 36, {s: 16, w: 800, a: "right", c: D.BLUE});
      mouche(ctx, xf, yf + 6, hf, {T: st.T + 1}); mouche(ctx, xm, yf + 6, hf * 0.9, {v: 1, n: !un, m: 1, T: st.T}); ctx.save(); ctx.globalAlpha *= 1 - D.u(zc, 0, 0.1); if (zc < 0.1) D.T(ctx, "×", (cx + r0 + xs - gr) / 2, yf - 2, {s: 24, w: 800, c: D.MUT}); ctx.restore();
      /* contenu de la méiose : quatre chromatides, puis quatre cellules */
      var ap = un ? 1 : D.ease(D.u(m, 0, 0.06)), sep = D.ease(D.u(m, 0.27, 0.48)), cr = !un && g === "b" && q >= 2, rot = g === "e" && q >= 2, bow = cr ? D.ease(D.u(m, 0.09, 0.17)) : 0, sw = cr && m >= 0.18, IDX = un ? (st.gen === 1 ? (q ? 2 : 0) + st.id % 2 : st.id % 4) : g === "b" ? [0, 3, 2, 1][q] : [0, 3, 1, 2][q], off = [-17.5, -6.8, 6.8, 17.5], chr = un ? 1 : st.chr, al = [], uf = D.ease(D.u(m, 0.56, 0.74)), fus = D.u(m, 0.74, 0.82), fin = m >= 0.82;
      for (i = 0; i < 4; i++){ var dom = i < 2 ? 1 : 0, a = {w: dom, c: dom, up: dom ? CM : CP, lo: dom ? CM : CP}; if (un){ a.w = dom ? 1 : st.gen === 1 ? 0 : 1; } if (sw && (i === 1 || i === 2)){ a.w = 1 - dom; a.up = dom ? CP : CM; } if (rot){ a.c = 1 - dom; a.lo = dom ? CP : CM; } al.push(a); }
      /* emplacement en pointillé : l'œuf à venir, seulement quand l'ovule est choisi */
      D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= D.u(m, 0.5, 0.56); ctx.strokeStyle = dk ? "rgba(217,182,121,.7)" : "rgba(150,115,55,.7)"; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]); if (m > 0.5 && m < 0.74){ ctx.beginPath(); ctx.arc(fx, fy, gr + 5, 0, TAU); ctx.stroke(); } ctx.restore(); });
      /* la cellule mère reste en place : ses copies descendent */
      cellule(ctx, cx, cy, r, 1); if (!un && chr < 0.99 && m < 0.27) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= (1 - chr) * 0.5; ctx.strokeStyle = dk ? "#d9b679" : "#b98f48"; ctx.setLineDash([2, 4]); ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(cx, cy, r * 0.8, 0, TAU); ctx.stroke(); ctx.restore(); });
      /* al : contenu réel ; su : ce que l'élève peut savoir (mode « vg seul ») */
      var su = !un || rv.value || sur;
      ctx.save(); ctx.globalAlpha *= D.lerp(0.4, 1, ap * (1 - sep));
      if (chr > 0.01 && !sw) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= chr; [[-17.5, -6.8, CM], [6.8, 17.5, CP]].forEach(function(w, j){ (g === "e" ? [-9, 9] : [4]).forEach(function(v, n){ var col = rot && n ? (j ? CM : CP) : w[2]; D.line(ctx, [[cx + w[0] * f0, cy + v * f0], [cx + w[1] * f0, cy + v * f0]], D.shade(col, -0.34), 4.5 * f0); }); }); ctx.restore(); });
      [0, 3, 1, 2].forEach(function(j){ var o = al[j], inn = j === 1 || j === 2, S1 = sw && inn ? D.lerp(-1, 1, D.ease(D.u(m, 0.25, 0.32))) : 1, b0 = sw ? 0 : bow;
        chromatide(ctx, cx + off[j] * f0, cy, f0, {g: g, up: o.up, lo: o.lo, w: su || j < 2 ? o.w : -1, c: o.c, chr: chr, xf: inn && (S1 !== 1 || b0) ? function(y){ var sd = 1 + (S1 - 1) * D.ease(D.u(y, 1, -11)), e = (y + 5) / 9; return off[j] * (sd * (1 - b0 * Math.exp(-e * e)) - 1); } : null}); });
      ctx.restore();
      /* noms des allèles (deux gènes), une fois la cellule agrandie ; avec vg seul, le génotype est écrit dessous */
      if (zc > 0.92 && !mob && !un){ ctx.save(); ctx.globalAlpha *= D.u(zc, 0.92, 1); [[-1, -15, "vg^{+}"], [1, -15, un ? (cach ? "?" : st.gen === 1 ? "vg" : "vg^{+}") : "vg"], [-1, 15, rot ? gn.r : gn.d], [1, 15, rot ? gn.d : gn.r]].forEach(function(z){ if (z[2]) D.T(ctx, z[2], cx + z[0] * 24.6 * f0, cy + z[1] * f0, {s: 14, w: 800, a: z[0] < 0 ? "right" : "left"}); }); ctx.restore(); }
      /* chiasma */
      var fl = cr && chr > 0.5 ? Math.min(D.u(m, 0.12, 0.16), 1 - D.u(m, 0.25, 0.28)) : 0; if (fl > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= fl; ctx.strokeStyle = dk ? "#f4c542" : "#d07a12"; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(cx, cy - 5 * f0, 10.5 * f0, 0, TAU); ctx.stroke(); ctx.restore(); });
      /* quatre cellules : l'ovule et trois globules polaires */
      var pol = 1 - 0.72 * D.u(m, 0.5, 0.56), ga = D.u(m, 0.27, 0.32) * (fin ? Math.max(0, 1 - D.u(m, 0.84, 0.9)) : 1);
      if (sep > 0) for (i = 0; i < 4; i++){ var ch = i === IDX; if (ch && uf > 0) continue; ctx.save(); ctx.globalAlpha *= ga * (ch ? 1 : pol); var X = D.lerp(cx + off[i] * f0 * 0.7, gx0 + i * pas, sep), Y = D.lerp(cy, gy, sep), R = gr * D.lerp(0.7, 1, sep); cellule(ctx, X, Y, R, 1, 0, ch && m > 0.5); brinG(X, Y, R / 34, aG(i)); ctx.restore(); }
      function brinG(x, y, f, a, o){ chromatide(ctx, x, y, f, {g: g, up: a.up, lo: a.lo, w: a.w, c: a.c, chr: chr}); }
      function aG(j){ var o = al[j]; return !su ? {w: -1, c: o.c, up: "#b9c3d0", lo: "#b9c3d0"} : o; }
      /* noms des gamètes */
      var la = D.u(m, 0.46, 0.5) * (1 - D.u(m, 0.535, 0.56)); if (la > 0.02){ ctx.save(); ctx.globalAlpha *= la; for (i = 0; i < 4; i++){ var tx = un ? (cach ? "?" : al[i].w ? "vg^{+}" : "vg") : (al[i].w ? "vg^{+} " : "vg ") + (al[i].c ? gn.d : gn.r); D.T(ctx, tx, gx0 + i * pas, gy + gr + 11, {s: un ? 15.5 : mob ? 12.4 : 14, w: 800, c: i === IDX ? D.OTX : D.MUT}); } ctx.restore(); }
      /* spermatozoïde : toujours les allèles récessifs */
      var sx = D.lerp(xs, fx + 16, uf), sy = D.lerp(yf - 2, fy, uf), sA = fin ? 0 : 1, rs = mob ? 18.5 : 23, da = Math.atan2(fy - cy, fx - xs); D.raw(ctx, function(){ if (uf >= 1) return; ctx.save(); ctx.strokeStyle = dk ? "#9cc4a9" : "#6f9c80"; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); for (var j = 0; j <= 14; j++){ var v = j / 14, px = sx + 4 * v * Math.sin(v * 9 - st.T * 9), py = sy - rs * 0.95 - v * (mob ? 24 : 32); if (j) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); });
      var AR = {w: 0, c: 0, up: CT, lo: CT}; if (uf < 1){ cellule(ctx, sx, sy, rs, 1, 1); brinG(sx, sy, rs / 34, AR); } if (uf < 0.04) { ctx.save(); ctx.globalAlpha *= 1 - uf / 0.04; D.T(ctx, un ? "vg" : "vg " + gn.r, xs, yf + rs + 10, {s: mob ? 13 : 14, w: 800, c: D.OTX}); ctx.restore(); }
      if (uf > 0 && uf < 1){ var ux = D.lerp(gx0 + IDX * pas, fx - 16, uf), uy = D.lerp(gy, fy, uf); cellule(ctx, ux, uy, gr, 1, 0, 1); brinG(ux, uy, f1, aG(IDX)); }
      /* génotype sous la cellule mère */
      var gt = un ? (cach ? "vg^{+}//?" : sur || st.gen === 1 ? "vg^{+}//vg" : "vg^{+}//vg^{+}") : g === "b" && chr > 0.5 ? "vg^{+} b^{+}//vg b" : "vg^{+}//vg ; " + gn.d + "//" + gn.r; if (sep <= 0 || m > 0.5){ ctx.save(); ctx.globalAlpha *= m < 0.24 ? 1 : m < 0.5 ? 1 - D.u(m, 0.24, 0.27) : D.u(m, 0.5, 0.54); D.T(ctx, gt, cx, cy + r + 13, {s: un ? 17 : mob ? 13.5 : 15, w: 800}); ctx.restore(); }
      /* œuf puis descendant */
      var vol = un && nn < N && (on || st.nf > 0) ? st.nf - nn : 0, parti = on && vol > 0; if (m >= 0.74 && !parti){ var rz = gr + 5; if (!fin){ cellule(ctx, fx, fy, rz, 1, 0, 1); ctx.save(); ctx.globalAlpha *= 1 - fus * 0.6; brinG(fx - 8.5, fy, f1, aG(IDX)); brinG(fx + 8.5, fy, f1, AR); ctx.restore(); }
        else { mouche(ctx, fx, fy, 48 * D.lerp(0.6, 1, D.ease(D.u(m, 0.82, 0.86))), {v: q === 1 || q === 3, n: !un && (q === 1 || q === 2)});
          D.T(ctx, ph(q, g), fx + (mob ? 24 : 30), fy - (un ? 0 : 8), {s: un ? 17 : 14.5, w: 800, a: "left", c: q < (un ? 1 : 2) ? D.INK : D.OTX}); if (!un) D.T(ctx, q < 2 ? "parental" : "recombiné", fx + (mob ? 24 : 30), fy + 10, {s: 13, w: 700, a: "left", c: q < 2 ? D.MUT : D.OTX}); } }
      /* légende de l'étape */
      var et = m < 0.09 ? "" : m < 0.27 ? (cr && chr > 0.5 ? ["crossing-over entre vg et black", "crossing-over"] : un || chr < 0.5 ? ["avant la méiose"] : g === "e" ? ["deux paires de chromosomes", "deux paires"] : ["une paire de chromosomes", "une seule paire"]) : m < 0.5 ? ["méiose"] : m < 0.6 ? ["un seul devient l'ovule"] : m < 0.82 ? ["fécondation"] : ["un descendant"]; if (on && (t > 13 && t < 15 || t > 18.3 && t < 20.5)) et = ["ponte accélérée"]; if (et) D.fit(ctx, et, 22, fy + 12, fx - 60, {s: 14, w: 800, a: "left", c: D.MUT});
      if (!on) D.appel(ctx, cx, cy, r + 1, D.ORANGE, st.T);
      /* ---- carte 2 ---- */
      D.card(ctx, 10, y2, W - 20, h2); G.zones = [];
      if (un) carteUn(); else carteDeux();
      function place1(j){ var nc = N > 10 ? 10 : 5, pw = (W - 40) / nc; return [20 + pw * (j % nc + 0.5), y2 + 53 + Math.floor(j / nc) * 48, N > 10 ? (mob ? 34 : 42) : 50, pw]; }
      function geo(){ var cw = (W - 40) / 4, li = cw - 10, H = 104, cap = Math.max(N * 0.5, tot[0], tot[1], tot[2], tot[3]), p = 25, co, rw; do { p -= 0.1; co = Math.floor(li / p / 0.8); rw = Math.floor(H / p); } while (co * rw < cap); return {cw: cw, p: p, co: co, yb: y2 + 134, x: function(j){ return 20 + cw * (j + 0.5); }}; }
      function place(e, j, n){ return [e.x(j) + (n % e.co - (e.co - 1) / 2) * e.p * 0.8, e.yb - (Math.floor(n / e.co) + 0.5) * e.p, e.p * 1.12]; }
      function carteDeux(){ var e = geo(), yq = e.yb - N / 4 / e.co * e.p, av = 0, j;
        for (j = 0; j < 4; j++){ var x = e.x(j), sel = st.fix === j || fin && q === j, z0 = [x - e.cw / 2 + 2, y2 + 30, x + e.cw / 2 - 2, y2 + h2 - 26]; G.zones.push(z0); if (sel || st.over === j) D.raw(ctx, function(){ D.rr(ctx, z0[0], z0[1], z0[2] - z0[0], z0[3] - z0[1], 8); ctx.fillStyle = dk ? "rgba(244,197,66,.13)" : "rgba(224,138,30,.12)"; ctx.fill(); }); }
        D.line(ctx, [[20, e.yb + 1], [W - 20, e.yb + 1]], dk ? "#8a97aa" : "#b9c6d6", 1.8);
        for (i = 0; i < nn; i++){ var pl = place(e, cl[i], K[i]); mini(ctx, pl[0], pl[1], pl[2], cl[i]); }
        for (j = 0; j < 4; j++) D.line(ctx, [[e.x(j) - e.cw / 2 + 5, yq], [e.x(j) + e.cw / 2 - 5, yq]], D.VI, 2, [5, 4]);
        /* descendants en train de tomber : les suivants de la liste */
        if (nn < N) for (i = nn; i < Math.min(N, nn + N * 0.17); i++){ av = 1 - (i - st.nf) / (N * 0.17); if (av <= 0) continue; var p2 = place(e, cl[i], K[i]), ea = av * av; mini(ctx, D.lerp(fx, p2[0], D.ease(av)), D.lerp(fy, p2[1], ea), D.lerp(20, p2[2], av), cl[i]); }
        D.T(ctx, nn + " descendant" + (nn > 1 ? "s" : ""), 22, y2 + 17, {s: 14, w: 800, a: "left", halo: true}); var lt = "un quart : " + D.nz(N / 4, 0), wl = D.tw(ctx, lt, 13.5, 800); D.T(ctx, lt, W - 22, y2 + 17, {s: 13.5, w: 800, a: "right", c: D.VI, halo: true}); D.line(ctx, [[W - 28 - wl - 24, y2 + 17], [W - 28 - wl, y2 + 17]], D.VI, 2, [5, 4]);
        for (j = 0; j < 4; j++){ var ht = Math.ceil(cnt[j] / e.co) * e.p, yn = Math.min(e.yb - ht - 10, e.yb - 10); if (Math.abs(yn - yq) < 11 && ht > 0) yn = yq - 11; D.T(ctx, "" + cnt[j], e.x(j), yn, {s: 16, w: 800, c: j < 2 ? D.INK : D.OTX, halo: true});
          mouche(ctx, e.x(j) - (mob ? 0 : 38), e.yb + 20, 34, {v: j === 1 || j === 3, n: j === 1 || j === 2}); D.T(ctx, ph(j, g), e.x(j) + (mob ? 0 : 20), e.yb + (mob ? 45 : 20), {s: mob ? 12.6 : 14, w: 800, c: j < 2 ? D.INK : D.OTX}); }
        [[0, "parentaux", par, D.INK], [2, "recombinés", rec, D.OTX]].forEach(function(b){ var xa = e.x(b[0]) - e.cw / 2 + 6, xb = e.x(b[0] + 1) + e.cw / 2 - 6, yy = e.yb + (mob ? 56 : 46); D.line(ctx, [[xa, yy], [xb, yy]], b[3], 2); var pc = nn && fini ? " : " + D.nz(b[2] / nn * 100, 1) + " %" : ""; D.T(ctx, b[1] + pc, (xa + xb) / 2, yy + (mob ? 13 : 16), {s: mob ? 14 : 16, w: 800, c: b[3]}); }); }
      function carteUn(){ var j; 
        for (j = 0; j < (N > 10 ? 20 : 10); j++){ var P1 = place1(j), x = P1[0], y = P1[1] - 1, pw = P1[3]; if (j < nn) G.zones.push([x - pw / 2, y - 23, x + pw / 2, y + 24]);
          D.raw(ctx, function(){ var ne = j < nn, viv = j === st.id && ne; D.rr(ctx, x - pw / 2 + 1.5, y - 22.5, pw - 3, 45, 7); ctx.fillStyle = ne && cl[j] ? (dk ? "rgba(224,138,30,.5)" : "#f9cf94") : ne ? (dk ? "rgba(74,169,211,.2)" : "#e3f0f7") : dk ? "rgba(130,160,210,.08)" : "rgba(19,35,58,.035)"; ctx.fill(); if (viv){ ctx.strokeStyle = dk ? "#ffffff" : "#13233a"; ctx.lineWidth = 2; ctx.stroke(); } }); if (j < nn) mouche(ctx, x, y + 2, P1[2], {v: cl[j] === 1}); }
        if (vol > 0){ /* le descendant s'efface ici et apparaît dans sa case : il ne traverse pas les textes */ var pj = place1(nn), e1 = 1 - D.u(vol, 0.05, 0.4), e2 = D.ease(D.u(vol, 0.4, 0.95)); if (e1 > 0) mouche(ctx, fx, fy, 48, {v: cl[nn] === 1, al: e1}); if (e2 > 0) mouche(ctx, pj[0], pj[1] + 1, pj[2] * D.lerp(0.7, 1, e2), {v: cl[nn] === 1, al: e2}); }
        D.fit(ctx, [nn + " descendant" + (nn > 1 ? "s" : "") + ", dans l'ordre des naissances", nn + " descendant" + (nn > 1 ? "s" : "")], 22, y2 + 17, W - 205, {s: 14, w: 800, a: "left", halo: true}); D.seg(ctx, [["longues " + cnt[0], "#17739c"], [" · ", D.MUT], ["courtes " + cnt[1], cnt[1] ? D.OTX : D.MUT]], W - 22, y2 + 17, 14.5, "right");
        /* barre : chance qu'une hétérozygote donne n ailes longues sur n ; elle est coupée en deux à chaque naissance */
        var xb = 24, wb = W - 48, yb = y2 + 150, hb = 20, fr = sur ? cnt[0] / nn : st.hb; D.fit(ctx, sur ? ["part de chaque phénotype (trait : moitié-moitié)", "part de chacun (trait : moitié)"] : ["hétérozygote : chance de n'avoir que des ailes longues", "si hétérozygote : chance de tout ailes longues"], 24, yb - 14, wb, {s: 14, w: 800, a: "left"});
        D.raw(ctx, function(){ D.rr(ctx, xb, yb, wb, hb, 6); ctx.fillStyle = sur ? D.ORANGE : dk ? "#25354f" : "#e4eaf2"; ctx.fill(); if (fr > 0.0004){ ctx.save(); D.rr(ctx, xb, yb, wb, hb, 6); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, yb, 0, yb + hb, sur ? [[0, "#4aa9d3"], [1, "#1f8fc0"]] : [[0, "#e06a5c"], [1, "#c8372d"]]); ctx.fillRect(xb, yb, Math.max(1.5, wb * fr), hb); ctx.restore(); }
          if (sur) D.line(ctx, [[xb + wb / 2, yb - 4], [xb + wb / 2, yb + hb + 4]], dk ? "#ffffff" : "#13233a", 2.6); else for (j = 1; j < 6; j++) D.line(ctx, [[xb + wb / Math.pow(2, j), yb], [xb + wb / Math.pow(2, j), yb + hb]], dk ? "#0f1a2b" : "#ffffff", 1.6); });
        if (sur){ D.T(ctx, (mob ? "longues " : "ailes longues ") + D.nz(cnt[0] / nn * 100, 1) + " %", 24, yb + 40, {s: 16, w: 800, a: "left", c: "#17739c"}); D.T(ctx, (mob ? "courtes " : "ailes courtes ") + D.nz(cnt[1] / nn * 100, 1) + " %", W - 24, yb + 40, {s: 16, w: 800, a: "right", c: D.OTX}); }
        else if (nn){ var wq = D.T(ctx, "(1/2)^{" + nn + "} " + (nn <= 4 ? "= " : "") + pcv(nn), 24, yb + 40, {s: 17, w: 800, a: "left", c: D.RED}); if (!on || nn >= 7) D.fit(ctx, [nn < 7 ? "sous 1 % à partir de 7" : "moins de 1 %"], W - 24, yb + 40, W - 60 - wq, {s: 13.5, w: 800, a: "right", c: D.MUT}); } }
      V.end();
      /* ---- cases et note ---- */
      if (un){ ro.set(0, nbR + " sur " + nn); ro.set(1, sur ? "vg<sup>+</sup>//vg, certain" : rv.value ? (st.gen === 1 ? "vg<sup>+</sup>//vg" : "vg<sup>+</sup>//vg<sup>+</sup>") : !nn ? "?" : nn < 7 ? "incertain" : "vg<sup>+</sup>//vg<sup>+</sup> très probable"); ro.set(2, sur ? "sans objet" : nn ? pcv(nn) : "?"); }
      else { var ok = fini; ro.set(0, ok ? par + " sur " + nn : "?"); ro.set(1, ok ? rec + " sur " + nn : "?"); ro.set(2, ok ? (lie ? "gènes liés" : ind ? "gènes indépendants" : nn < 100 ? "effectif trop petit" : "à vérifier") : "?"); }
      if (un) nt((!nn ? "vg<sup>+</sup> (ailes longues) domine vg (ailes vestigiales). Le mâle vg//vg ne donne que des gamètes vg : il ne masque rien. " : sur ? "Le mâle vg//vg ne donne que vg. Un descendant à ailes vestigiales est vg//vg : son deuxième allèle vg vient de la femelle, qui est donc vg<sup>+</sup>//vg. " : "Tous les descendants ont des ailes longues : la femelle est peut-être vg<sup>+</sup>//vg<sup>+</sup>, ou bien vg<sup>+</sup>//vg et le hasard l'a cachée. " + (nn >= 7 ? "Ce hasard n'arrive qu'une fois sur " + D.fx(Math.pow(2, nn), 0) + ". " : on ? "" : "Il faut au moins 7 descendants pour passer sous 1 % (1/2⁷ ≈ 0,78 %). ")) + (rv.value ? "<b>Génotype réel : vg<sup>+</sup>//vg" + (st.gen === 1 ? "" : "<sup>+</sup>") + ".</b> " : "") + (on ? "Tirage simulé, choisi pour la démo." : "Clique la femelle : un descendant de plus. Tirage simulé."), sur ? "ok" : nn ? "warn" : "");
      else if (g === "b") nt("Femelle issue de deux lignées pures [vg<sup>+</sup> ; b<sup>+</sup>] et [vg ; b] ; black (b) : corps sombre. " + (tc.value ? "vg et black sont sur le chromosome 2, à 18,5 cM l'un de l'autre : environ 18,5 % de gamètes recombinés en moyenne. " : lie ? "Deux phénotypes majoritaires (ceux des lignées parentales), deux minoritaires : les deux gènes sont liés. Montre les chromosomes pour vérifier. " : fini ? "L'écart entre les groupes peut encore venir du hasard : augmente l'effectif. " : "") + "Schéma simplifié : un seul crossing-over dessiné. Tirage simulé.", lie && fini ? "ok" : "");
      else nt("ebony (e) donne aussi un corps sombre. " + (tc.value ? "vg est sur le chromosome 2, ebony sur le chromosome 3 : à la méiose, les deux paires se séparent au hasard l'une de l'autre (brassage interchromosomique). En moyenne, un quart pour chaque groupe. " : ind ? "Quatre groupes presque égaux : rien n'indique une liaison, les deux gènes sont indépendants. Montre les chromosomes pour vérifier. " : "") + "Tirage simulé.", fini && ind ? "ok" : "");
    }
    voir(); start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var N = st.g === "1" ? n1.value : n2.value; st.chr += ((tc.value ? 1 : 0) - st.chr) * Math.min(1, dt * 6); if (st.nf > N) st.nf = N; else if (st.nf < N) st.nf = Math.min(N, st.nf + dt * (st.g === "1" ? 4 : N / 2.2)); st.m += dt / (st.m > 0.82 ? 14 : 5.2); if (st.g === "1" && !n1.value) st.m = Math.min(st.m, 0.2); if (st.m >= 1) neuf();
        if (st.g === "1"){ var nn = Math.floor(st.nf), r = 0; for (var i = 0; i < nn; i++) if (rec1(i)) r = 1; st.hb += ((r ? 0 : Math.pow(0.5, nn)) - st.hb) * Math.min(1, dt * 6); } }
      render(); }).play();
  }
});
})();
/* </v8 b6-c01-testcross> */



/* <v8 b6-c01-abo> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré clair » : les chromosomes des parents envoient chacun un allèle ; le grand globule rouge de l'enfant, en volume, se couvre (ou non) de marqueurs A et B */
var H = 620, CA = "#e0861a", CB = "#2672c9", CO = "#76828f", RO = "#c8372d", VE = "#0f7a5c";
SFA.sim({
  id: "b6-c01-abo", ch: "c01", tag: "Allèles multiples",
  titre: "Groupes sanguins ABO : codominance et exclusion de paternité",
  resume: "Un père du groupe A, une mère du groupe B : leur enfant peut-il être du groupe O ? Envoie les allèles et regarde son globule rouge.",
  but: "Trois allèles (A, B, O) existent pour ce gène, et chaque parent n'en transmet qu'un. Touche un chromosome du père ou de la mère pour choisir l'allèle transmis : le globule rouge de l'enfant montre ses marqueurs. Change le génotype des parents, puis teste si un groupe observé est possible.",
  aRetenir: "A et B sont codominants (un hétérozygote AB exprime les deux) ; A et B sont tous deux dominants sur O. Un individu a seulement 2 allèles, mais la population en compte 3 : le groupe O exige le génotype OO.",
  piege: "Deux parents du groupe A peuvent avoir un enfant du groupe O (AO × AO : 1/4). Un groupe sanguin impossible permet d'exclure une paternité, mais un groupe possible ne la prouve pas.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {ch: [], tu: []}, cur = {i: 0, j: 0, t: -9}, prev = null;
    var opts = [["AA", "A (génotype AA)"], ["AO", "A (génotype AO)"], ["BB", "B (génotype BB)"], ["BO", "B (génotype BO)"], ["AB", "AB (génotype AB)"], ["OO", "O (génotype OO)"]];
    var p1 = k.select("Parent 1 (père)", opts, "AO", chg), p2 = k.select("Parent 2 (mère)", opts, "BO", chg);
    var obs = k.select("Groupe observé chez l'enfant", [["-", "(aucun)"], ["A", "A"], ["B", "B"], ["AB", "AB"], ["O", "O"]], "-", chg);
    var demo = D.demo(k, function(){ p1.set("AO"); p2.set("BO"); obs.set("-"); }), ro = k.readouts(["Groupes possibles", "Génotypes possibles"]), nt = D.note(k);
    function chg(){ demo.stop(); prev = null; cur = {i: cur.i, j: cur.j, t: T0 - 9}; }
    function grp(g){ var a = g.indexOf("A") >= 0, b = g.indexOf("B") >= 0; return a && b ? "AB" : a ? "A" : b ? "B" : "O"; }
    function sg(a, b){ return [a, b].sort().join(""); }
    function col(q){ return q === "A" ? CA : q === "B" ? CB : q === "AB" ? "#6a4fb5" : CO; }
    /* ---- démonstration : quatre enfants possibles, l'un après l'autre ---- */
    var CAS = [[3.5, 0, 0], [10, 0, 1], [14, 1, 0], [17.6, 1, 1]];
    var TI = [[0, 0], [3.5, "Chaque parent donne un allèle", ["une chance sur deux pour chacun de ses deux allèles", "au hasard, l'un de ses deux allèles"]],
      [5.6, [["A et B : "], ["groupe AB", "#6a4fb5"]], ["les deux marqueurs apparaissent : A et B sont codominants", "les deux marqueurs : codominance"]],
      [10, "Et si l'un des deux est O ?", null],
      [12.1, [["O reste caché : "], ["groupe A ou B", "#a85a00"]], ["un seul allèle A ou B suffit : O est récessif", "A ou B suffit : O est récessif"]],
      [17.6, "Et si les deux sont O ?", null],
      [19.7, [["Oui : "], ["un enfant sur quatre", RO]], ["il reçoit O du père et O de la mère : aucun marqueur", "O du père et O de la mère : aucun marqueur"]]];
    function etat(){ var on = demo.on, t = demo.t, e, n, q, p; if (!on){ e = T0 - cur.t; return {i: cur.i, j: cur.j, p: prev, e: e, vu: [1, 1, 1, 1], su: 1}; }
      n = -1; CAS.forEach(function(z, m){ if (t >= z[0]) n = m; }); var vu = CAS.map(function(z){ return D.ease(D.u(t, z[0] + 2.1, z[0] + 2.6)); }); if (n < 0) return {i: -1, j: -1, p: null, e: 0, vu: vu, su: 0};
      q = CAS[n]; p = n ? {i: CAS[n - 1][1], j: CAS[n - 1][2]} : null; return {i: q[1], j: q[2], p: p, e: t - q[0], vu: vu, su: D.u(t, q[0] + 2.1, q[0] + 2.4)}; }
    c.pointer(function(type, q){ var p = V.pt(q), h = null, u = null; G.ch.forEach(function(z){ if (Math.abs(p.x - z[0]) < 15 && Math.abs(p.y - z[1]) < 56) h = z; }); G.tu.forEach(function(z){ if (D.inBox(z, p, 2)) u = z; });
      if (type === "move"){ c.cv.style.cursor = h || u ? "pointer" : "default"; return; } if (type !== "down" || !(h || u)) return; var o = etat(), i = Math.max(0, o.i), j = Math.max(0, o.j); demo.stop();
      var ni = u ? u[4] : h[2] ? i : h[3], nj = u ? u[5] : h[2] ? h[3] : j; prev = {i: i, j: j}; cur = {i: ni, j: nj, t: T0}; });
    /* ---- chromosome 9 : bâtonnet resserré au centromère, le gène ABO au bout du grand bras ---- */
    function chrom(x, a, b, h, al, o){ o = o || {}; var w = 13, y0 = b - h / 2, yc = y0 + h * 0.34, n = D.dk(x), g = o.g || (n ? "#8595ad" : "#aab5c4"); x.save(); if (o.al != null) x.globalAlpha *= o.al;
      if (!n){ x.shadowColor = "rgba(20,40,70,.22)"; x.shadowBlur = 7; x.shadowOffsetY = 3; } x.beginPath(); D.rr(x, a - w / 2, y0, w, yc - y0 + 2, w / 2); x.fillStyle = D.lin(x, a - w / 2, 0, a + w / 2, 0, [[0, D.shade(g, 0.08)], [0.35, D.shade(g, 0.5)], [1, D.shade(g, -0.2)]]); x.fill(); D.rr(x, a - w / 2, yc + 1, w, y0 + h - yc - 1, w / 2); x.fill(); x.shadowColor = "transparent";
      [0.14, 0.24, 0.45, 0.56].forEach(function(z){ x.fillStyle = "rgba(40,60,90,.16)"; x.fillRect(a - w / 2, y0 + h * z, w, 3.4); }); D.disc(x, a, yc + 1, 3.6, D.shade(g, -0.28));
      var yb = y0 + h * 0.78, k0 = al === "A" ? CA : al === "B" ? CB : CO; D.disc(x, a, yb, 12.5, n ? "#16243a" : "#ffffff"); x.fillStyle = D.rad(x, a - 4, yb - 4, 1, 14, [[0, D.shade(k0, 0.3)], [1, k0]]); x.beginPath(); x.arc(a, yb, 11, 0, 6.2832); x.fill(); D.T(x, al, a, yb + 0.5, {s: 14.5, w: 800, c: "#ffffff"}); if (o.sel){ x.strokeStyle = D.INK; if (n) x.strokeStyle = "#ffffff"; x.lineWidth = 2; x.beginPath(); x.arc(a, yb, 14, 0, 6.2832); x.stroke(); } x.restore(); return yb; }
    /* ---- globule rouge : disque creusé des deux côtés, vu de trois quarts ; les marqueurs tournent avec lui. A : losanges orange, B : billes bleues ---- */
    function globule(x, a, b, R, mA, mB, T, o){ o = o || {}; var ct = 0.80, st = 0.60, at = R * 0.30, R0 = R * 0.70, N = o.n || 30, i, L = [], n = D.dk(x), len = 3 + R * 0.10, rh = 1.9 + R * 0.072;
      for (i = 0; i < N; i++){ var th = i * 2.39996 + T * 0.35, af = [0.15, 1.15, -0.55, 0.75, -0.15][i % 5], A = i % 2 === 0, m = mA && mB ? (A ? mA : mB) : Math.max(mA, mB); if (!(mA || mB)) break; if (m < 0.02) continue; var ca = Math.cos(af), sa = Math.sin(af), nx = ca * Math.cos(th), ny = ca * Math.sin(th), X = (R0 + at * ca) * Math.cos(th), Y = (R0 + at * ca) * Math.sin(th), Z = at * sa; L.push([X, Y * ct - Z * st, nx, ny * ct - sa * st, ny * st + sa * ct, mA && mB ? A : mA > 0, m]); }
      function marq(q){ var d = len * q[6], x1 = a + q[0] + q[2] * d, y1 = b + q[1] + q[3] * d, r = rh * (0.3 + 0.7 * q[6]) * (q[4] < 0 ? 0.9 : 1), k0 = q[5] ? CA : CB; D.line(x, [[a + q[0], b + q[1]], [x1, y1]], n ? "#c9d4e4" : "#7a4a44", 1.6); x.save(); x.translate(x1, y1); x.fillStyle = D.rad(x, -r * 0.3, -r * 0.35, 0.3, r * 1.3, [[0, D.shade(k0, 0.55)], [0.5, k0], [1, D.shade(k0, -0.3)]]); x.beginPath(); if (q[5]){ x.moveTo(0, -r * 1.2); x.lineTo(r * 1.2, 0); x.lineTo(0, r * 1.2); x.lineTo(-r * 1.2, 0); x.closePath(); } else x.arc(0, 0, r, 0, 6.2832); x.fill(); x.strokeStyle = "rgba(255,255,255,.75)"; x.lineWidth = 1; x.stroke(); x.restore(); }
      x.save(); if (o.al != null) x.globalAlpha *= o.al; if (!o.plat){ x.fillStyle = D.rad(x, 0, 0, R * 0.2, R, [[0, "rgba(30,20,40,.28)"], [1, "rgba(30,20,40,0)"]]); x.save(); x.translate(a, b + R * 1.12); x.scale(1, 0.22); x.beginPath(); x.arc(0, 0, R, 0, 6.2832); x.fill(); x.restore(); }
      L.sort(function(p, q){ return p[4] - q[4]; }); L.forEach(function(q){ if (q[4] <= 0.02) marq(q); });
      var ry = R * 0.87, K = o.gris ? ["#dfe5ec", "#b9c3cf", "#8e9aa9"] : ["#ff8f80", "#dd4034", "#9a1d1c"]; x.fillStyle = D.rad(x, a - R * 0.34, b - R * 0.42, R * 0.06, R * 1.42, [[0, K[0]], [0.45, K[1]], [1, K[2]]]); x.beginPath(); x.ellipse(a, b, R, ry, 0, 0, 6.2832); x.fill();
      x.save(); x.translate(a, b - R * 0.03); x.scale(1, 0.78); x.fillStyle = D.rad(x, 0, 0, R * 0.05, R * 0.56, [[0, o.gris ? "rgba(90,105,125,.42)" : "rgba(110,10,14,.50)"], [0.62, o.gris ? "rgba(90,105,125,.28)" : "rgba(120,14,16,.36)"], [1, "rgba(120,14,16,0)"]]); x.beginPath(); x.arc(0, 0, R * 0.56, 0, 6.2832); x.fill(); x.fillStyle = D.rad(x, R * 0.12, R * 0.26, R * 0.02, R * 0.34, [[0, "rgba(255,190,175,.55)"], [1, "rgba(255,190,175,0)"]]); x.beginPath(); x.arc(R * 0.12, R * 0.26, R * 0.34, 0, 6.2832); x.fill(); x.restore();
      x.strokeStyle = "rgba(255,255,255,.42)"; x.lineWidth = R * 0.07; x.lineCap = "round"; x.beginPath(); x.ellipse(a, b, R * 0.82, ry * 0.80, 0, 3.55, 4.75); x.stroke(); L.forEach(function(q){ if (q[4] > 0.02) marq(q); }); x.restore(); }
    function mk(q){ return [q.indexOf("A") >= 0 ? 1 : 0, q.indexOf("B") >= 0 ? 1 : 0]; }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), g1 = p1.value.split(""), g2 = p2.value.split(""), z = etat(), cnt = {A: 0, B: 0, AB: 0, O: 0}, gens = {}, T4 = [], i, j;
      for (i = 0; i < 2; i++) for (j = 0; j < 2; j++){ var g = sg(g1[i], g2[j]), q = grp(g); cnt[q]++; gens[g] = (gens[g] || 0) + 1; T4.push([g1[i], g2[j], q, i, j]); } var qs = ["A", "B", "AB", "O"], ob = obs.value, gg = z.i < 0 ? null : sg(g1[z.i], g2[z.j]), ph = gg && grp(gg), h = D.titre(t, TI);
      /* titre */
      if (on && h[0] === 0){ D.card(ctx, 10, 10, W - 20, 72); D.seg(ctx, [["Parents "], ["A", CA], [" et "], ["B", CB], [" :"]], W / 2, 32, mob ? 21 : 24, "center", 800); D.seg(ctx, [["un enfant "], ["O", CO], [" est-il possible ?"]], W / 2, 61, mob ? 21 : 24, "center", 800); }
      else if (on){ if (h[2]) D.head(ctx, W, h[1], h[2], null, D.u(t, h[0], h[0] + 0.3)); else { D.card(ctx, 10, 10, W - 20, 72); ctx.save(); ctx.globalAlpha = D.u(t, h[0], h[0] + 0.3); D.T(ctx, h[1], W / 2, 47, {s: mob ? 22 : 26, w: 800}); ctx.restore(); } }
      else if (ob !== "-") D.head(ctx, W, [["Groupe " + ob + " : "], [cnt[ob] ? "possible, " + cnt[ob] * 25 + " %" : "impossible", cnt[ob] ? VE : RO]], cnt[ob] ? ["possible ne veut pas dire prouvé : d'autres ont ce groupe", "mais cela ne prouve pas la filiation"] : ["ces deux personnes ne peuvent pas être ses deux parents", "ce couple n'est pas celui des parents"]);
      else if (z.e < 1.5) D.head(ctx, W, [["Cet enfant : "], ["groupe ?", D.MUT]], ["il reçoit un allèle de son père et un de sa mère", "un allèle du père, un de la mère"]);
      else D.head(ctx, W, [["Cet enfant : "], ["groupe " + ph, col(ph) === CA ? "#a85a00" : col(ph)]], gg === "AB" ? TI[2][2] : gg === "OO" ? ["aucun marqueur : il faut recevoir deux allèles O", "aucun marqueur : deux allèles O"] : gg.indexOf("O") >= 0 ? TI[4][2] : ["deux allèles identiques : il est homozygote", "deux allèles identiques"]);
      /* ---- paillasse : les parents en haut, l'enfant dessous ---- */
      D.card(ctx, 10, 92, W - 20, 312); var M = W / 2, xr = 56, dx = 56, yP = 172, hP = 92, X1 = [xr + dx - 2, xr + dx + 30], X2 = [W - xr - dx - 30, W - xr - dx + 2]; if (W > 440){ X1 = [W * 0.31, W * 0.31 + 38]; X2 = [W - X1[1], W - X1[0]]; }
      var xg = W > 440 ? 74 : 57; G.ch = [];
      D.raw(ctx, function(){ D.rr(ctx, 18, 232, W - 36, 164, 12); ctx.fillStyle = dk ? "#1b2c47" : D.lin(ctx, 0, 232, 0, 396, [[0, "#eef4fa"], [1, "#e0e9f3"]]); ctx.fill(); });
      D.T(ctx, "père : groupe " + grp(p1.value), 24, 109, {s: 14, w: 800, a: "left"}); D.T(ctx, "mère : groupe " + grp(p2.value), W - 24, 109, {s: 14, w: 800, a: "right"});
      var mp = mk(grp(p1.value)), mm = mk(grp(p2.value)); D.raw(ctx, function(){ globule(ctx, xg, 170, W > 440 ? 38 : 25, mp[0], mp[1], T0, {n: 20, plat: 1}); globule(ctx, W - xg, 170, W > 440 ? 38 : 25, mm[0], mm[1], T0 + 3, {n: 20, plat: 1}); });
      var R = mob ? 54 : 59, xe = W * 0.69, ye = 325, xa = W * 0.27, e = z.e, mv = D.ease(D.u(e, 0.3, 1.4)), gr = D.ease(D.u(e, on ? 2 : 1.4, on ? 2.6 : 2)), sor = z.p ? 1 - D.u(e, 0, 0.3) : 0, XE = [xa - 17, xa + 17], hE = 96;
      D.raw(ctx, function(){ X1.forEach(function(x, n){ chrom(ctx, x, yP, hP, g1[n], {sel: z.i === n}); G.ch.push([x, yP, 0, n]); }); X2.forEach(function(x, n){ chrom(ctx, x, yP, hP, g2[n], {sel: z.j === n}); G.ch.push([x, yP, 1, n]); });
        /* emplacement vide des deux chromosomes de l'enfant */
        XE.forEach(function(x){ D.rr(ctx, x - 8, 318 - hE / 2, 16, hE, 8); ctx.strokeStyle = dk ? "#5d7296" : "#a9b8ca"; ctx.lineWidth = 1.4; ctx.setLineDash([4, 4]); ctx.stroke(); ctx.setLineDash([]); });
        if (sor > 0){ chrom(ctx, XE[0], 318, hE, g1[z.p.i], {al: sor}); chrom(ctx, XE[1], 318, hE, g2[z.p.j], {al: sor}); }
        if (z.i >= 0 && e > 0.25){ var s0 = Math.sin(Math.PI * mv) * 10; chrom(ctx, D.lerp(X1[z.i], XE[0], mv) - s0, D.lerp(yP, 318, mv), D.lerp(hP, hE, mv), g1[z.i], {al: D.u(e, 0.25, 0.4)}); chrom(ctx, D.lerp(X2[z.j], XE[1], mv) + s0, D.lerp(yP, 318, mv), D.lerp(hP, hE, mv), g2[z.j], {al: D.u(e, 0.25, 0.4)}); }
        /* globule rouge de l'enfant : gris tant qu'on ne sait pas */
        var m1 = z.i >= 0 ? mk(ph) : [0, 0], m0 = z.p ? mk(grp(sg(g1[z.p.i], g2[z.p.j]))) : [0, 0], kA = e < 0.35 ? m0[0] * sor : m1[0] * gr, kB = e < 0.35 ? m0[1] * sor : m1[1] * gr, conn = z.i < 0 ? 0 : e < 0.35 ? sor : gr;
        if (z.i >= 0 && !z.p && e < 0.4) conn = 0; if (!on && e > 0.9 && !prev) conn = 1; globule(ctx, xe, ye, R, 0, 0, T0, {gris: 1}); if (conn > 0){ ctx.save(); ctx.globalAlpha = conn; globule(ctx, xe, ye, R, 0, 0, T0, {plat: 1}); ctx.restore(); } if (kA > 0 || kB > 0) globule(ctx, xe, ye, R, kA, kB, T0, {plat: 1}); G.q = 1 - conn; });
      if (G.q > 0.02){ ctx.save(); ctx.globalAlpha = G.q; D.raw(ctx, function(){ D.T(ctx, "?", xe, ye - 2, {s: 44, w: 800, c: "#ffffff"}); }); ctx.restore(); }
      var ok = z.su > 0.5 || (!on && e > 1.5); D.seg(ctx, [["enfant : "], ok ? ["groupe " + ph, ph === "A" ? D.OTX : col(ph)] : ["groupe ?", D.MUT]], 30, 250, 15, "left"); D.arrow(ctx, xa + 38, 318, xe - R - (mob ? 15 : 22), 318, D.MUT, 2.4, 9); D.T(ctx, mob ? "ses 2 allèles" : "ses deux allèles", xa, 384, {s: 13, w: 700, c: D.MUT}); D.T(ctx, "son globule rouge", xe, 250, {s: 13, w: 700, c: D.MUT});
      if (!on){ G.ch.forEach(function(q){ if (q[3] !== (q[2] ? z.j : z.i)) D.appel(ctx, q[0], q[1] - hP / 2 + hP * 0.78, 14, "#1a5fa8", T0 + q[2] * 0.5); }); }
      if (!on && !SFA.studio) D.T(ctx, W < 560 ? "touche un chromosome" : "touche un chromosome pour l'envoyer", M, W < 560 ? 226 : 109, {s: 12.5, w: 700, c: D.BLUE});
      /* ---- les quatre enfants possibles, puis les probabilités ---- */
      D.card(ctx, 10, 414, W - 20, 196); D.T(ctx, mob ? "quatre cas, autant de chances" : "quatre cas possibles, autant de chances pour chacun", 24, 433, {s: 14, w: 800, a: "left"}); var wt = (W - 48 - 18) / 4, yt = 447, ht = 96; G.tu = [];
      T4.forEach(function(q, n){ var x = 24 + n * (wt + 6), v = z.vu[n], act = z.i === q[3] && z.j === q[4], im = ob === q[2]; G.tu.push([x, yt, x + wt, yt + ht, q[3], q[4]]);
        D.raw(ctx, function(){ D.rr(ctx, x, yt, wt, ht, 10); ctx.fillStyle = dk ? "#1b2c47" : "#f2f6fa"; ctx.fill(); ctx.strokeStyle = act || im ? (im ? VE : D.nt(ctx, D.BLUE)) : dk ? D.N.edge : "#d5dee8"; ctx.lineWidth = act || im ? 2.4 : 1.2; ctx.stroke(); if (v > 0){ var mq = mk(q[2]); globule(ctx, x + wt / 2, yt + 29, mob ? 15 : 17, mq[0], mq[1], T0 + n, {n: 12, plat: 1, al: v}); } });
        if (v < 1){ ctx.save(); ctx.globalAlpha = 1 - v; D.T(ctx, "?", x + wt / 2, yt + 30, {s: 26, w: 800, c: D.MUT}); ctx.restore(); }
        D.seg(ctx, [[q[0], q[0] === "A" ? D.OTX : q[0] === "B" ? CB : CO], [" + ", D.MUT], [q[1], q[1] === "A" ? D.OTX : q[1] === "B" ? CB : CO]], x + wt / 2, yt + 61, 15, "center"); D.T(ctx, v > 0.5 ? (wt < 78 ? "" : "groupe ") + q[2] : wt < 78 ? "?" : "groupe ?", x + wt / 2, yt + 82, {s: wt < 78 ? 16 : 14, w: 800, c: v > 0.5 ? (q[2] === "A" ? D.OTX : col(q[2])) : D.MUT}); });
      /* barre des probabilités */
      var xb = 24, wb = W - 48, yb = 556, hb = 24, tout = z.vu.every(function(v){ return v > 0.5; }), L = qs.filter(function(q){ return cnt[q] > 0; }); D.raw(ctx, function(){ D.rr(ctx, xb, yb, wb, hb, 8); ctx.fillStyle = dk ? "#24385a" : "#e3e9f0"; ctx.fill(); if (tout){ ctx.save(); D.rr(ctx, xb, yb, wb, hb, 8); ctx.clip(); var x = xb; L.forEach(function(q){ var w = wb * cnt[q] / 4; ctx.fillStyle = q === "A" ? "#b96a0c" : col(q); ctx.fillRect(x, yb, w - 1.5, hb); D.T(ctx, q + " : " + cnt[q] * 25 + " %", x + w / 2, yb + hb / 2 + 0.5, {s: mob ? 13 : 14, w: 800, c: "#ffffff"}); x += w; }); ctx.restore(); } });
      if (!tout) D.T(ctx, "?", W / 2, yb + hb / 2, {s: 15, w: 800, c: D.MUT}); D.T(ctx, "probabilité de chaque groupe chez l'enfant", W / 2, 595, {s: 13, w: 700, c: D.MUT}); V.end();
      ro.set(0, tout ? L.join(", ") : "?"); ro.set(1, tout ? Object.keys(gens).map(function(g){ return gens[g] + "/4 " + g; }).join(" · ") : "?");
      if (on) nt(tout ? "Le père A et la mère B portent chacun un allèle O caché (génotypes AO et BO) : 1 enfant sur 4, en moyenne, reçoit les deux O." : "Chaque parent possède deux allèles et n'en transmet qu'un, au hasard.");
      else if (ob === "-") nt("Choisis un groupe observé chez l'enfant pour tester s'il est possible avec ces deux parents.");
      else if (cnt[ob] > 0) nt("Groupe " + ob + " possible (probabilité " + cnt[ob] * 25 + " %). Cela ne prouve pas la filiation : d'autres personnes ont aussi ce groupe.", "ok");
      else nt("Groupe " + ob + " impossible avec ces deux parents : ils ne peuvent pas être tous les deux les parents biologiques de cet enfant (en l'absence de mutation).", "warn"); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; } render(); }).play();
  }
});
})();
/* </v8 b6-c01-abo> */



})();
