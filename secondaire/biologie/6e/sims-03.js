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
/* Chapitre 3 · Hérédité liée au sexe et gènes liés */
(function(){
var B = window.B6;
function frac(n, d){ var g = B.gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? String(n) : n + "/" + d; }

/* ---------- arbres généalogiques et moteur d'inférence ---------- */
var PEDS = {
  A: {t: "Famille A", out: ["II-4"], key: "Une fille atteinte (II-1) a des parents sains : l'allèle est donc récessif (deux parents sains ne peuvent avoir un enfant atteint si l'allèle est dominant). Le père (I-1) est sain : il ne peut donc pas porter l'allèle sur son unique X, ce qui exclut la transmission liée à X.",
    people: [["I-1","M",0,.30,0],["I-2","F",0,.52,0],["II-1","F",1,.14,1],["II-2","M",0,.34,1],["II-3","F",0,.56,1],["II-4","M",0,.78,1],["III-1","M",0,.56,2],["III-2","F",0,.78,2]],
    unions: [["I-1","I-2",["II-1","II-2","II-3"]],["II-3","II-4",["III-1","III-2"]]]},
  B: {t: "Famille B", out: ["I-1","II-4"], key: "Seuls des garçons sont atteints (II-1, III-1), toujours nés d'une mère saine : le père de III-1 (II-4) vient d'une autre famille et ne porte pas l'allèle. Un garçon atteint de père non porteur ne peut s'expliquer que par une mère porteuse d'un allèle récessif sur le chromosome X.",
    people: [["I-1","M",0,.30,0],["I-2","F",0,.52,0],["II-1","M",1,.12,1],["II-3","M",0,.30,1],["II-2","F",0,.52,1],["II-4","M",0,.74,1],["III-1","M",1,.44,2],["III-2","F",0,.60,2],["III-3","M",0,.76,2]],
    unions: [["I-1","I-2",["II-1","II-3","II-2"]],["II-2","II-4",["III-1","III-2","III-3"]]]},
  C: {t: "Famille C", out: ["I-2","II-4"], key: "Chaque personne atteinte a un parent atteint, dans toutes les générations, et les deux sexes sont touchés : transmission verticale d'un allèle dominant. Le père I-1 transmet l'allèle à son fils II-3 (père → fils) : le chromosome X du fils vient de sa mère, donc la transmission n'est pas liée à X.",
    people: [["I-1","M",1,.30,0],["I-2","F",0,.52,0],["II-1","F",1,.14,1],["II-2","M",0,.34,1],["II-3","M",1,.56,1],["II-4","F",0,.78,1],["III-1","F",1,.56,2],["III-2","M",0,.78,2]],
    unions: [["I-1","I-2",["II-1","II-2","II-3"]],["II-3","II-4",["III-1","III-2"]]]}
};
var HYPS = {ar: "Autosomique récessive", ad: "Autosomique dominante", xr: "Récessive liée à X", xd: "Dominante liée à X"};
function aff(h, s, d){
  if (h === "ar") return d === 2; if (h === "ad") return d >= 1;
  if (h === "xr") return s === "F" ? d === 2 : d === 1; return s === "F" ? d >= 1 : d === 1;
}
function lab(h, s, d){
  if (h === "ar" || h === "ad") return ["NN", "Nm", "mm"][d];
  return s === "F" ? ["XᴺXᴺ", "XᴺXᵐ", "XᵐXᵐ"][d] : ["XᴺY", "XᵐY"][d];
}
function alleles(d){ return d === 0 ? [0] : d === 1 ? [0, 1] : [1]; }
function compat(h, cs, dc, dm, df){
  var A = alleles(dm), i, j;
  if (h === "ar" || h === "ad"){ var Bf = alleles(df); for (i = 0; i < A.length; i++) for (j = 0; j < Bf.length; j++) if (A[i] + Bf[j] === dc) return true; return false; }
  if (cs === "M") return A.indexOf(dc) >= 0;
  for (i = 0; i < A.length; i++) if (A[i] + df === dc) return true; return false;
}
function solve(ped, h){
  var P = ped.people.map(function(p){ return {id: p[0], s: p[1], a: p[2], y: p[4], d: -1}; }), byId = {}, par = {}, sets = {};
  P.forEach(function(p){ byId[p.id] = p; sets[p.id] = {}; });
  ped.unions.forEach(function(u){ var m = byId[u[0]].s === "F" ? u[0] : u[1], f = m === u[0] ? u[1] : u[0]; u[2].forEach(function(k){ par[k] = [m, f]; }); });
  P.sort(function(a, b){ return a.y - b.y; });
  var found = false;
  (function dfs(i){
    if (i === P.length){ found = true; P.forEach(function(p){ sets[p.id][lab(h, p.s, p.d)] = 1; }); return; }
    var p = P[i], opts = (h === "xr" || h === "xd") && p.s === "M" ? [0, 1] : [0, 1, 2];
    if (ped.out.indexOf(p.id) >= 0) opts = [0];
    opts.forEach(function(d){
      if (aff(h, p.s, d) !== !!p.a) return;
      if (par[p.id] && !compat(h, p.s, d, byId[par[p.id][0]].d, byId[par[p.id][1]].d)) return;
      p.d = d; dfs(i + 1); p.d = -1;
    });
  })(0);
  return {ok: found, sets: sets};
}

SFA.sim({
  id: "b6-c03-daltonisme", ch: "c03", tag: "Classique",
  titre: "Daltonisme : filles, garçons et chromosome X",
  resume: "Un père et une mère aux génotypes choisis : qui est atteint, qui est porteur ? Puis passe à l'échelle d'une population.",
  but: "Le gène du daltonisme est sur le chromosome X (Xᴰ vision normale, Xᵈ daltonisme, récessif). Choisis les parents et lis le risque pour les filles et pour les garçons. Le mode « Population » compare les fréquences chez les hommes et chez les femmes.",
  aRetenir: "Un garçon (XY) reçoit son X de sa mère et son Y de son père : un seul allèle récessif suffit à l'atteindre. Une fille (XX) doit recevoir deux allèles récessifs. Une mère porteuse (XᴰXᵈ) a une chance sur deux de transmettre Xᵈ à chaque enfant. Si Xᵈ a la fréquence q, les hommes atteints sont une proportion q, les femmes atteintes q².",
  piege: "Les femmes peuvent être atteintes (XᵈXᵈ) : il faut un père daltonien et une mère porteuse ou atteinte. Un père atteint ne transmet jamais son Xᵈ à ses fils : il leur donne le Y.",
  build: function(k, S){
    var c = k.canvas(400), P = S.draw.palette;
    var mode = k.seg("Mode", [["f", "Famille"], ["p", "Population"]], "f");
    var mo = k.select("Mère", [["DD", "XᴰXᴰ (vision normale, non porteuse)"], ["Dd", "XᴰXᵈ (vision normale, porteuse)"], ["dd", "XᵈXᵈ (daltonienne)"]], "Dd");
    var fa = k.select("Père", [["D", "XᴰY (vision normale)"], ["d", "XᵈY (daltonien)"]], "D");
    var q = k.slider("Fréquence de l'allèle Xᵈ (population)", 0.5, 30, 0.5, 8, "%");
    var ro = k.readouts(["Filles atteintes", "Garçons atteints", "Filles porteuses", "Enfants atteints (au total)"]);
    var X = function(a){ return "X" + (a === "D" ? "ᴰ" : "ᵈ"); };
    k.draw(function(){
      c.clear(); var ctx = c.ctx;
      if (mode.value === "p"){
        var f = q.value / 100, men = f * 100, wom = f * f * 100, car = 2 * f * (1 - f) * 100;
        S.draw.text(c, "Dans une population : % de personnes concernées", c.W / 2, 16, {size: 13});
        B.bars(c, S, [{l: "Hommes atteints", v: men, c: P.red}, {l: "Femmes atteintes", v: wom, c: P.amber}, {l: "Femmes porteuses", v: car, c: P.teal}], 24, 44, c.W - 40, 270, Math.max(10, Math.ceil(Math.max(men, car) / 10) * 10), function(v){ return S.fmt(v, 2) + " %"; });
        S.draw.text(c, "Il y a environ " + S.fmt(men / wom, 1) + " fois plus d'hommes atteints que de femmes atteintes (1/q).", c.W / 2, 360, {size: 12, color: P.grey});
        ro.set(0, "—"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "Hommes " + S.fmt(men, 1) + " % · femmes " + S.fmt(wom, 2) + " %");
        return;
      }
      var m = mo.value.split(""), fa1 = fa.value, cell = 78, ox = 70, oy = 70, nF = {a: 0, c: 0, n: 0}, nM = {a: 0, n: 0};
      S.draw.text(c, "Père →", ox - 36, oy - 38, {size: 12, color: P.grey});
      S.draw.text(c, "Gamètes du père", ox + cell, oy - 46, {size: 12, color: P.acc});
      S.draw.text(c, X(fa1), ox + cell * 0.5, oy - 18, {size: 15, color: P.acc}); S.draw.text(c, "Y", ox + cell * 1.5, oy - 18, {size: 15, color: P.acc});
      for (var i = 0; i < 2; i++){
        S.draw.text(c, X(m[i]), ox - 30, oy + cell * (i + 0.5), {size: 15, color: P.red});
        for (var j = 0; j < 2; j++){
          var x = ox + j * cell, y = oy + i * cell, txt, col, tc = "#fff";
          if (j === 0){ var g = [m[i], fa1].sort().join(""); /* D avant d */ var nd = (m[i] === "d" ? 1 : 0) + (fa1 === "d" ? 1 : 0);
            txt = X(g[0]) + X(g[1]) + " ♀"; if (nd === 2){ col = P.red; nF.a++; } else if (nd === 1){ col = P.amber; nF.c++; } else { col = P.green; nF.n++; } }
          else { txt = X(m[i]) + "Y ♂"; if (m[i] === "d"){ col = P.red; nM.a++; } else { col = P.green; nM.n++; } }
          ctx.fillStyle = col; ctx.fillRect(x, y, cell - 3, cell - 3);
          S.draw.text(c, txt, x + cell / 2 - 1, y + cell / 2 - 7, {size: 14, color: tc});
          S.draw.text(c, j === 0 ? (col === P.red ? "atteinte" : col === P.amber ? "porteuse" : "normale") : (col === P.red ? "atteint" : "normal"), x + cell / 2 - 1, y + cell / 2 + 14, {size: 12, color: tc, weight: 600});
        }
      }
      var lx = ox + 2 * cell + 20; if (c.W - lx > 110){ [[P.green, "normal(e)"], [P.amber, "porteuse"], [P.red, "atteint(e)"]].forEach(function(l, n2){ ctx.fillStyle = l[0]; ctx.fillRect(lx, oy + n2 * 28, 18, 18); S.draw.text(c, l[1], lx + 26, oy + 9 + n2 * 28, {align: "left", size: 12}); }); }
      S.draw.text(c, "Chaque case = 1/4 des enfants (2 cases filles, 2 cases garçons)", c.W / 2, oy + 2 * cell + 22, {size: 12, color: P.grey});
      var nt = nF.a + nM.a;
      var part = function(n, tot, nom, fem){ return n === 0 ? (fem ? "aucune " : "aucun ") + nom : n === tot ? (fem ? "toutes les " : "tous les ") + nom + "s" : frac(n, tot) + " des " + nom + "s"; };
      ro.set(0, part(nF.a, 2, "fille", true)); ro.set(1, part(nM.a, 2, "garçon", false)); ro.set(2, part(nF.c, 2, "fille", true)); ro.set(3, nt + " sur 4 (" + S.fmt(nt * 25, 0) + " %)");
      var tx = oy + 2 * cell + 50;
      S.draw.text(c, "Filles : " + nF.a + " atteinte, " + nF.c + " porteuse, " + nF.n + " normale", c.W / 2, tx, {size: 13});
      S.draw.text(c, "Garçons : " + nM.a + " atteint, " + nM.n + " normal", c.W / 2, tx + 24, {size: 13});
    });
  }
});

/* <v8 b6-c03-arbre> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : l'arbre se construit, les chromosomes descendent des parents aux enfants, et chaque mode de transmission est mis à l'épreuve */
var FAM = {
  A: {P: [["I-1","M",0,.20,0],["I-2","F",0,.46,0],["II-1","F",1,.05,1],["II-2","M",0,.33,1],["II-3","F",0,.61,1],["II-4","M",0,.89,1],["III-1","M",0,.62,2],["III-2","F",0,.88,2]], U: [["I-1","I-2",["II-1","II-2","II-3"]],["II-4","II-3",["III-1","III-2"]]]},
  B: {P: [["I-1","M",0,.18,0],["I-2","F",0,.44,0],["II-1","M",1,.05,1],["II-2","M",0,.31,1],["II-3","F",0,.57,1],["II-4","M",0,.86,1],["III-1","M",1,.47,2],["III-2","F",0,.715,2],["III-3","M",0,.96,2]], U: [["I-1","I-2",["II-1","II-2","II-3"]],["II-4","II-3",["III-1","III-2","III-3"]]]},
  C: {P: [["I-1","M",1,.20,0],["I-2","F",0,.46,0],["II-1","F",1,.05,1],["II-2","M",0,.33,1],["II-3","M",1,.61,1],["II-4","F",0,.89,1],["III-1","F",1,.62,2],["III-2","M",0,.88,2]], U: [["I-1","I-2",["II-1","II-2","II-3"]],["II-3","II-4",["III-1","III-2"]]]}
};
var HN = {ar: "Autosomique récessif", ad: "Autosomique dominant", xr: "Récessif lié à X", xd: "Dominant lié à X"}, HK = ["ar", "ad", "xr", "xd"], VIO = "#6a55b8", ARD = "#7389a8";
function atteint(h, s, d){ return h === "ar" ? d === 2 : h === "ad" ? d >= 1 : h === "xr" ? (s === "F" ? d === 2 : d === 1) : d >= 1; }
function alle(d){ return d === 0 ? [0] : d === 1 ? [0, 1] : [1]; }
/* toutes les attributions de génotypes possibles (d = nombre d'allèles m) ; on garde celles qui demandent le moins d'allèles m aux fondateurs */
function resout(fam, aff, h){
  var X = h[0] === "x", P = fam.P, par = {}, sx = {}, best = 99, sets = null, sol = null, d = {};
  P.forEach(function(p){ sx[p[0]] = p[1]; }); fam.U.forEach(function(u){ u[2].forEach(function(e){ par[e] = [u[0], u[1]]; }); });
  (function va(i, cout){ if (cout > best) return;
    if (i === P.length){ if (cout < best){ best = cout; sets = {}; sol = {}; P.forEach(function(p){ sets[p[0]] = {}; sol[p[0]] = d[p[0]]; }); } P.forEach(function(p){ sets[p[0]][d[p[0]]] = 1; }); return; }
    var id = P[i][0], s = P[i][1], q = par[id];
    (X && s === "M" ? [0, 1] : [0, 1, 2]).forEach(function(v){
      if (atteint(h, s, v) !== !!aff[id]) return;
      if (q){ var F = alle(d[q[0]]), M = alle(d[q[1]]), ok = false; if (X && s === "M") ok = M.indexOf(v) >= 0; else M.forEach(function(m){ (X ? [d[q[0]]] : F).forEach(function(f){ if (m + f === v) ok = true; }); }); if (!ok) return; }
      d[id] = v; va(i + 1, cout + (q ? 0 : v)); });
  })(0, 0);
  return {ok: !!sets, n: best, sets: sets, sol: sol, par: par, sx: sx, X: X}; }
/* une hypothèse impossible l'est toujours à cause d'un enfant et de ses parents : on cherche lesquels */
function conflit(fam, aff, h){ var r = null, X = h[0] === "x", sx = {}; fam.P.forEach(function(p){ sx[p[0]] = p[1]; });
  fam.U.forEach(function(u){ u[2].forEach(function(e){ if (r) return; var f = aff[u[0]], m = aff[u[1]], a = aff[e], g = sx[e] === "M", F = u[0], M = u[1], sera = (a ? "serait sain" : "serait atteint") + (g ? "" : "e"), il = g ? "il " : "elle ";
    if (h === "ad" && a && !f && !m) r = {e: e, qui: [F, M], R: [0, 0], t: [F + " et " + M + ", sains, sont NN : " + e + " " + sera, "parents sains, donc NN : " + il + sera]};
    if (h === "ar" && !a && f && m) r = {e: e, qui: [F, M], R: [1, 1], t: [F + " et " + M + ", atteints, sont mm : " + e + " " + sera, "parents mm : " + il + sera]};
    if (h === "xr" && a && !g && !f) r = {e: e, qui: [F], R: [0, -1], t: [F + ", sain, donne son X^{N} à sa fille : elle " + sera, "le père donne X^{N} : elle " + sera]};
    if (h === "xr" && !a && g && m) r = {e: e, qui: [M], R: [2, 1], t: [M + ", atteinte, donne X^{m} à son fils : il " + sera, "la mère donne X^{m} : il " + sera]};
    if (h === "xr" && !a && !g && f && m) r = {e: e, qui: [F, M], R: [1, 1], t: [F + " et " + M + " n'ont que des X^{m} : " + e + " " + sera, "deux X^{m} reçus : elle " + sera]};
    if (h === "xd" && !a && !g && f) r = {e: e, qui: [F], R: [1, -1], t: [F + ", atteint, donne son X^{m} à sa fille : elle " + sera, "le père donne X^{m} : elle " + sera]};
    if (h === "xd" && a && g && !m) r = {e: e, qui: [M], R: [2, 0], t: [M + ", saine, n'a que des X^{N} : son fils " + sera, "la mère n'a que X^{N} : il " + sera]};
    if (h === "xd" && a && !g && !f && !m) r = {e: e, qui: [F, M], R: [0, 0], t: [F + " et " + M + ", sains, n'ont que X^{N} : " + e + " " + sera, "deux X^{N} reçus : elle " + sera]};
    if (r){ r.sera = sera; r.F = F; r.M = M; } }); }); return r; }
SFA.sim({
  id: "b6-c03-arbre", ch: "c03", tag: "Raisonnement",
  titre: "Arbre généalogique : quel mode de transmission ?",
  resume: "L'arbre se construit, les chromosomes descendent des parents aux enfants : quatre modes de transmission passent à l'épreuve, un seul reste.",
  but: "Clique une personne : elle devient atteinte ou saine, et les quatre modes sont testés aussitôt. Clique un mode en bas pour voir les allèles descendre de génération en génération, ou l'endroit exact où ça bloque. Carré = homme, rond = femme, symbole plein = atteint.",
  aRetenir: "Deux parents sains avec un enfant atteint : l'allèle de la maladie (m) est récessif. Si l'enfant atteint est une fille et que son père est sain, le gène n'est pas sur le chromosome X. Un père ne donne jamais son X à un fils. Atteints à chaque génération et père atteint qui transmet à son fils : autosomique dominant est le plus probable.",
  piege: "Un arbre exclut des modes, il en prouve rarement un seul. Quand plusieurs restent possibles et que la maladie est rare, le plus probable est celui qui suppose le moins d'allèles m au départ de la famille.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {pos: {}, til: []}, TF = 27, DU = 4.4;
    var st = {aff: {}, u: 0, gen: [1, 1, 1], T: 0, touche: 0, vu: {ar: 1, ad: 1, xr: 1, xd: 1}}, R = {}, K = {};
    var fam = k.seg("Famille", [["A", "A"], ["B", "B"], ["C", "C"]], "A", function(){ stop(); charge(); st.touche = 0; });
    var hyp = k.select("Mode de transmission testé", HK.map(function(h){ return [h, HN[h]]; }), "ar", function(){ stop(); st.u = 0; });
    k.button("Remettre la famille d'origine", function(){ stop(); charge(); }, true);
    var demo = D.demo(k, debut), ro = k.readouts(["Mode testé", "Modes impossibles", "Allèles m au départ", "Le plus probable"]), nt = D.note(k);
    function charge(){ st.aff = {}; FAM[fam.value].P.forEach(function(p){ st.aff[p[0]] = p[2]; }); st.u = 0; calc(); }
    function calc(){ HK.forEach(function(h){ R[h] = resout(FAM[fam.value], st.aff, h); K[h] = R[h].ok ? null : conflit(FAM[fam.value], st.aff, h); }); var ok = HK.filter(function(h){ return R[h].ok; }), mn = Math.min.apply(null, ok.map(function(h){ return R[h].n; })); R.ok = ok; R.best = ok.filter(function(h){ return R[h].n === mn; }); }
    function stop(){ if (demo.on){ demo.stop(); st.gen = [1, 1, 1]; st.vu = {ar: 1, ad: 1, xr: 1, xd: 1}; if (st.u < 0) st.u = 0; } }
    function debut(){ fam.set("A"); charge(); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.gen = [D.u(t, 0, 0.45), D.u(t, 1.3, 2.1), D.u(t, 2.9, 3.7)]; var h = t < 9.2 ? "ad" : t < 15 ? "ar" : t < 20.6 ? "xr" : "ar"; if (hyp.value !== h) hyp.set(h);
      st.u = t < 4.4 ? -1 : t < 9.2 ? D.u(t, 4.8, 7.2) : t < 15 ? D.u(t, 9.5, 14.2) : t < 20.6 ? D.u(t, 15.4, 18.2) : D.u(t, 20.6, 24.6);
      st.vu = {ad: t >= 6.7, ar: t >= 11.5, xr: t >= 17.7, xd: t >= 17.7}; }
    function titre(t){ return D.titre(t, [[0, "Dominant ou récessif ?", ["une maladie rare dans une famille : l'arbre répond", "une maladie rare, une famille"]],
      [2, "Parents sains, fille atteinte", ["II-1 est malade, ni son père ni sa mère ne le sont", "II-1 est malade, pas ses parents"]],
      [4.4, "Et si m est dominant ?", ["un seul m rendrait malade : les parents sont NN", "les parents sains seraient NN"]],
      [6.7, [["Dominant : impossible", D.RED]], ["NN × NN ne donne que NN : II-1 serait saine", "NN × NN : II-1 serait saine"]],
      [9.2, "Et si m est récessif ?", ["il faut mm pour être malade : un m de chaque parent", "il faut mm : un m de chaque parent"]],
      [11.5, [["Récessif : ça marche", D.GREEN]], ["parents Nm, porteurs sains : II-1 a reçu deux m", "parents porteurs sains : Nm × Nm"]],
      [15, "Et sur le chromosome X ?", ["le père sain n'a qu'un X : c'est un X^{N}", "père sain : son seul X est X^{N}"]],
      [17.7, [["Lié à X : impossible", D.RED]], ["le père donne son X^{N} à sa fille : elle serait saine", "sa fille reçoit X^{N} : elle serait saine"]],
      [20.6, [["Autosomique récessif", D.GREEN]], ["le seul des 4 modes possible avec cet arbre", "le seul mode possible ici"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(ty, q){ var p = V.pt(q), id = null, h = null, z; for (z in G.pos) if (Math.abs(p.x - G.pos[z][0]) < 24 && p.y > G.pos[z][1] - 24 && p.y < G.pos[z][1] + 60) id = z; G.til.forEach(function(b){ if (D.inBox(b, p)) h = b[4]; });
      if (ty === "move"){ c.cv.style.cursor = id || h ? "pointer" : "default"; return; } if (ty !== "down") return;
      if (id){ stop(); st.aff[id] = st.aff[id] ? 0 : 1; st.touche = 1; st.u = 0; calc(); } else if (h){ stop(); hyp.set(h); st.u = 0; } k.redraw(); });
    /* ---- dessin ---- */
    function baton(ctx, x, y, L, w, ty, al, op){ /* ty : "A" autosome, "X", "Y" ; al : 0 = N, 1 = m, -1 = inconnu, null = pas de gène ; (x, y) = haut */
      var ce = ty === "Y" ? 0.25 : 0.4, yc = y + L * ce, col = D.nt(ctx, ty === "A" ? ARD : ty === "X" ? VIO : "#8b8f98"); ctx.save(); if (op != null) ctx.globalAlpha *= op;
      D.raw(ctx, function(){ var g = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(col, 0.45)], [0.45, D.shade(col, 0.12)], [1, D.shade(col, -0.25)]]); ctx.fillStyle = g; D.rr(ctx, x - w / 2, y, w, yc - y - 0.6, w / 2); ctx.fill(); D.rr(ctx, x - w / 2, yc + 0.6, w, y + L - yc - 0.6, w / 2); ctx.fill(); ctx.fillRect(x - w * 0.22, yc - 1.5, w * 0.44, 3);
        if (al != null){ var yb = y + L * 0.7, hb = Math.max(6, L * 0.22), cb = al < 0 ? (D.dk(ctx) ? "#c4cfdf" : "#c9d2de") : D.nt(ctx, al ? D.RED : D.BLUE); D.rr(ctx, x - w / 2 - 1.5, yb - hb / 2, w + 3, hb, 2.4); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(cb, 0.3)], [0.5, cb], [1, D.shade(cb, -0.2)]]); ctx.fill(); ctx.strokeStyle = D.dk(ctx) ? "#16243a" : "#ffffff"; ctx.lineWidth = 0.9; ctx.stroke(); } }); ctx.restore(); }
    function lettre(ctx, x, y, ty, al, s, op){ var tx = ty === "Y" ? "Y" : al < 0 ? "?" : (ty === "X" ? "X^{" + (al ? "m" : "N") + "}" : al ? "m" : "N"); ctx.save(); if (op != null) ctx.globalAlpha *= op; D.T(ctx, tx, x, y, {s: s, w: 800, c: ty === "Y" || al < 0 ? D.MUT : al ? D.RED : D.BLUE}); ctx.restore(); }
    function symbole(ctx, x, y, r, s, a, op){ var dk = D.dk(ctx); function f(){ if (s === "M") D.rr(ctx, x - r, y - r, 2 * r, 2 * r, 4); else { ctx.beginPath(); ctx.arc(x, y, r + 0.8, 0, 6.2832); } } D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= op; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.24)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2.5; } f(); ctx.fillStyle = a ? (dk ? D.lin(ctx, 0, y - r, 0, y + r, [[0, "#f3f7fd"], [1, "#cfdbec"]]) : D.lin(ctx, 0, y - r, 0, y + r, [[0, "#33456a"], [1, "#16243d"]])) : (dk ? "#1d2d48" : D.lin(ctx, 0, y - r, 0, y + r, [[0, "#ffffff"], [1, "#eef3f8"]])); ctx.fill(); ctx.restore();
        ctx.save(); f(); ctx.clip(); var b = a ? (dk ? "#5d7396" : "#93a7c6") : (dk ? "#5a7096" : "#b9c6d6"); D.disc(ctx, x, y - r * 0.24, r * 0.4, b); ctx.beginPath(); ctx.ellipse(x, y + r * 0.98, r * 0.74, r * 0.74, 0, 0, 6.2832); ctx.fillStyle = b; ctx.fill(); ctx.restore(); f(); ctx.strokeStyle = dk ? "#b7c6de" : "#22324d"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }); }
    function croix(ctx, x, y, r, col){ D.line(ctx, [[x - r, y - r], [x + r, y + r]], col, 3); D.line(ctx, [[x + r, y - r], [x - r, y + r]], col, 3); }
    function coche(ctx, x, y, r, col){ D.line(ctx, [[x - r, y], [x - r * 0.25, y + r * 0.75], [x + r, y - r * 0.8]], col, 3); }
    /* les deux chromosomes d'une personne : [type, allèle] ; ordre : du père, de la mère */
    function paire(rs, id){ var s = rs.sx[id], q = rs.par[id], n = Object.keys(rs.sets[id]).map(Number), d = rs.sol[id], X = rs.X; if (X && s === "M") return [["X", n.length > 1 ? -1 : d], ["Y", null]]; var ty = X ? "X" : "A";
      if (n.length === 3 || n.length === 2 && n.indexOf(1) < 0) return [[ty, -1], [ty, -1]]; if (n.length === 2) return [[ty, n.indexOf(0) >= 0 ? 0 : 1], [ty, -1]]; if (d === 1 && q){ var fa = X ? [rs.sol[q[0]]] : alle(rs.sol[q[0]]), ma = alle(rs.sol[q[1]]); return fa.indexOf(1) >= 0 && ma.indexOf(0) >= 0 ? [[ty, 1], [ty, 0]] : [[ty, 0], [ty, 1]]; } return [[ty, d === 2 ? 1 : 0], [ty, d >= 1 ? 1 : 0]]; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, F = FAM[fam.value], h = hyp.value, rs = R[h], cf = K[h], L = mob ? 45 : 54, Rr = W - L, r = mob ? 20.5 : 23, Y = [142, 268, 394], pos = {}, u = st.u, ec = D.ease, na = F.P.filter(function(p){ return st.aff[p[0]]; }).length;
      F.P.forEach(function(p){ pos[p[0]] = [L + p[3] * (Rr - L), Y[p[4]], p]; }); G.pos = pos;
      /* ---- bandeau ---- */
      if (on){ var q = titre(t); D.head(ctx, W, q[1], q[2]); }
      else if (!na) D.head(ctx, W, "Personne n'est atteint", ["clique une personne pour la rendre atteinte", "clique une personne"]);
      else if (!rs.ok) D.head(ctx, W, [[HN[h] + " : impossible", D.RED]], cf.t);
      else { var seul = R.ok.length === 1, b = R.best.indexOf(h) >= 0, eg = R.best.length > 1, au = HN[R.best[0]].toLowerCase().replace(" x", " X"); D.head(ctx, W, [[HN[h] + (seul ? " : le seul" : b && !eg ? " : le plus probable" : b ? " : possible" : " : peu probable"), b ? D.GREEN : D.OTX]], seul ? ["les trois autres modes sont impossibles avec cet arbre", "les 3 autres modes sont impossibles"] : b && !eg ? [pl(rs.n) + " au départ : c'est le mode qui en demande le moins", pl(rs.n) + " au départ, c'est le minimum"] : b ? ["à égalité avec un autre mode : cet arbre ne tranche pas", "cet arbre ne tranche pas"] : ["il suppose " + pl(rs.n) + " au départ, contre " + R[R.best[0]].n + " pour « " + au + " »", pl(rs.n) + " au départ au lieu de " + R[R.best[0]].n]); }
      /* ---- arbre ---- */
      D.card(ctx, 10, 90, W - 20, 407);
      ["I", "II", "III"].forEach(function(g, i){ ctx.save(); ctx.globalAlpha = st.gen[i]; D.raw(ctx, function(){ D.rr(ctx, 14, Y[i] - 26, W - 28, 106, 10); ctx.fillStyle = D.dk(ctx) ? "rgba(140,170,220,.05)" : "rgba(26,95,168,.035)"; ctx.fill(); }); ctx.restore(); });
      /* légende */
      var LG = mob ? ["plein : atteint", "N : normal", "m : maladie"] : ["symbole plein : atteint", "N : allèle normal", "m : allèle de la maladie"], lw = Math.max.apply(null, LG.map(function(z){ return D.tw(ctx, z, 12.8, 800); })); LG.forEach(function(z, i){ D.T(ctx, z, W - 24 - lw, 116 + i * 19, {s: 12.8, w: 800, c: [D.MUT, D.BLUE, D.RED][i], a: "left"}); });
      var lc = "#5b6f8c", PB = 87;
      if (st.gen[2] < 1) D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = D.dk(ctx) ? "rgba(160,185,225,.24)" : "rgba(60,85,125,.2)"; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]); F.P.forEach(function(p){ var q = pos[p[0]]; if (p[1] === "M") D.rr(ctx, q[0] - r, q[1] - r, 2 * r, 2 * r, 4); else { ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, 6.2832); } ctx.stroke(); }); ctx.restore(); });
      F.U.forEach(function(un, i){ var a = pos[un[0]], b = pos[un[1]], x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]), mx = (a[0] + b[0]) / 2, y = a[1], yb = y + PB, g = st.gen[i + 1], g0 = st.gen[i]; if (g0 <= 0) return; ctx.save(); ctx.globalAlpha = g0; D.line(ctx, [[x0 + r, y], [x1 - r, y]], lc, 2.2); ctx.restore(); if (g <= 0) return;
        var g1 = ec(D.u(g, 0, 0.35)), g2 = ec(D.u(g, 0.3, 0.7)), xs = un[2].map(function(e){ return pos[e][0]; }), xa = Math.min.apply(null, xs), xb = Math.max.apply(null, xs); D.line(ctx, [[mx, y], [mx, D.lerp(y, yb, g1)]], lc, 2.2); if (g2 > 0){ D.line(ctx, [[D.lerp(mx, Math.min(mx, xa), g2), yb], [D.lerp(mx, Math.max(mx, xb), g2), yb]], lc, 2.2); xs.forEach(function(x){ if (Math.abs(x - mx) <= g2 * Math.max(mx - xa, xb - mx) + 1) D.line(ctx, [[x, yb], [x, D.lerp(yb, y + 126 - r, g2)]], lc, 2.2); }); } });
      /* conflit : le chemin fautif en rouge */
      var mal = !rs.ok && u > 0 && na, uk = mal ? D.u(u, 0.72, 0.86) : 0;
      if (mal && uk > 0){ var e0 = pos[cf.e], fa = pos[cf.F], mo = pos[cf.M], xm = (fa[0] + mo[0]) / 2; ctx.save(); ctx.globalAlpha = uk; D.line(ctx, [[xm, fa[1]], [xm, fa[1] + PB], [e0[0], fa[1] + PB], [e0[0], e0[1] - r]], D.RED, 3); cf.qui.concat([cf.e]).forEach(function(z){ var s = pos[z]; D.raw(ctx, function(){ ctx.strokeStyle = D.rgba(D.nt(ctx, D.RED), 0.35 + 0.25 * Math.sin(st.T * 5)); ctx.lineWidth = 5; if (s[2][1] === "M") D.rr(ctx, s[0] - r - 3.5, s[1] - r - 3.5, 2 * r + 7, 2 * r + 7, 7); else { ctx.beginPath(); ctx.arc(s[0], s[1], r + 4.2, 0, 6.2832); } ctx.stroke(); }); }); ctx.restore(); }
      F.P.forEach(function(p){ var g = p[4] ? D.u(st.gen[p[4]], 0.6, 1) : st.gen[0], q = pos[p[0]]; if (g <= 0) return; symbole(ctx, q[0], q[1], D.lerp(r * 0.6, r, ec(g)), p[1], st.aff[p[0]], g); });
      if (!on && !st.touche){ var z0 = pos["II-2"]; D.appel(ctx, z0[0], z0[1], r + 3, D.ORANGE, st.T); }
      /* chromosomes */
      var FL = []; var lon = mob ? 34 : 36, wb = mob ? 10 : 12, dx = rs.X ? (mob ? 11.5 : 13) : mob ? 9 : 11, yr = r + 5; function px(id, i){ return pos[id][0] + (i ? dx : -dx); }
      function voler(de, vers, i, ty, al, a){ /* une copie descend d'un parent (rang i0) vers l'enfant */ var A = [de[0], de[1]], B = vers, C = [(A[0] + B[0]) / 2, A[1] + 46], w = ec(a), x = (1 - w) * (1 - w) * A[0] + 2 * w * (1 - w) * C[0] + w * w * B[0], y = (1 - w) * (1 - w) * A[1] + 2 * w * (1 - w) * C[1] + w * w * B[1]; baton(ctx, x, y, ty === "Y" ? lon * 0.62 : lon, wb, ty, al, Math.min(1, a * 6)); }
      function pose(id, P, op){ P.forEach(function(z, i){ var x = px(id, i), y = pos[id][1] + yr; baton(ctx, x, z[0] === "Y" ? y + lon * 0.38 : y, z[0] === "Y" ? lon * 0.62 : lon, wb, z[0], z[1], op); FL.push(function(){ lettre(ctx, x + (z[0] === "X" ? 1 : 0), y + lon + 8.5, z[0], z[1], rs.X ? 13.6 : 14.5, op); }); }); }
      if (u > 0 && na && rs.ok){ var PR = {}; F.P.forEach(function(p){ PR[p[0]] = paire(rs, p[0]); });
        F.P.forEach(function(p){ var id = p[0], q = rs.par[id], g = p[4], t0 = g === 0 ? 0 : g === 1 ? (q ? 0.14 : 0.38) : 0.56, t1 = q ? t0 + 0.3 : t0 + 0.1, a = D.u(u, t0, t1); if (a <= 0) return; if (!q || a >= 1){ pose(id, PR[id], q ? 1 : a); return; }
          PR[id].forEach(function(z, i){ var gx = rs.X && rs.sx[id] === "M", pe = gx ? i === 1 : i === 0, de = q[pe ? 0 : 1], sr = PR[de], j = z[0] === "Y" ? 1 : rs.X && pe ? 0 : sr[1][1] === z[1] && sr[0][1] !== z[1] ? 1 : 0; voler([px(de, j), pos[de][1] + yr], [px(id, i), pos[id][1] + yr], i, z[0], z[1], a); }); }); }
      if (u > 0 && mal){ var X = rs.X, ty = X ? "X" : "A", a0 = D.u(u, 0, 0.16), a1 = D.u(u, 0.26, 0.68), dp = {}; cf.qui.forEach(function(z){ var m = rs.sx[z] === "M", v = cf.R[z === cf.F ? 0 : 1]; dp[z] = X && m ? [["X", v], ["Y", null]] : [[ty, v], [ty, v]]; pose(z, dp[z], a0); });
        if (a1 > 0){ var gc = cf.R[0] === 2, E = (gc ? [1, 0] : [0, 1]).map(function(i){ var v = cf.R[i]; return v === 2 ? ["Y", null, i] : [ty, v, i]; }), y1 = pos[cf.e][1] + yr; if (a1 >= 1) pose(cf.e, E, 1); else E.forEach(function(z, i){ var de = z[2] ? cf.M : cf.F; if (!dp[de]) return; voler([px(de, X && !z[2] ? 0 : i), pos[de][1] + yr], [px(cf.e, i), y1], i, z[0], z[1], a1); }); }
        if (uk > 0){ var tx = cf.sera, wt = D.tagW(ctx, tx, 13.5), xe = pos[cf.e][0], xt = pos[cf.e][2][3] < 0.4 ? xe + dx + 12 + wt / 2 : xe - dx - 12 - wt / 2, yt = pos[cf.e][1] + yr + lon * 0.62; ctx.save(); ctx.globalAlpha = uk; D.tag(ctx, tx, xt, yt, {s: 13.5, c: D.RED}); ctx.restore(); } }
      FL.forEach(function(f){ f(); });
      F.P.forEach(function(p){ var g = p[4] ? D.u(st.gen[p[4]], 0.6, 1) : st.gen[0], q = pos[p[0]]; if (g <= 0) return; ctx.save(); ctx.globalAlpha = g; D.T(ctx, p[0], q[0] + (p[4] ? 7 : 0), q[1] - r - (p[4] ? 8.5 : 11), {s: 12.8, w: 800, a: p[4] ? "left" : "center", c: D.MUT}); ctx.restore(); });
      /* ---- les quatre modes ---- */
      G.til = []; var tw = (W - 28) / 2, th = 52; HK.forEach(function(m, i){ var x = 10 + (i % 2) * (tw + 8), y = 504 + (i >> 1) * (th + 7), vu = st.vu[m], rr = R[m], sel = m === h && u >= 0, X = m[0] === "x"; D.card(ctx, x, y, tw, th, 11); if (sel){ ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.4; D.rr(ctx, x + 1, y + 1, tw - 2, th - 2, 10); ctx.stroke(); } G.til.push([x, y, x + tw, y + th, m]);
        var xb = mob ? x + tw - 28 : x + 22, yi = mob ? y + 25 : y + 9, li = mob ? 23 : 34, wi = mob ? 7.5 : 9; baton(ctx, xb, yi, li, wi, X ? "X" : "A", 1); baton(ctx, xb + wi + 4, yi, li, wi, X ? "X" : "A", m[1] === "r" ? 1 : 0);
        var xt = mob ? x + 11 : xb + 27, mx = x + tw - xt - 10; D.fit(ctx, [HN[m]], xt, y + 16.5, mx, {s: 14.5, w: 800, a: "left"}); if (mob) mx -= 26;
        if (!vu) D.T(ctx, "?", xt, y + 36.5, {s: 15, w: 800, c: D.MUT, a: "left"}); else if (!rr.ok){ croix(ctx, xt + 5, y + 36.5, 4.5, D.RED); D.T(ctx, "impossible", xt + 16, y + 36.5, {s: 13.8, w: 800, c: D.RED, a: "left"}); }
        else { var be = R.best.indexOf(m) >= 0, co = be ? D.GREEN : D.OTX; coche(ctx, xt + 5, y + 36.5, 5.5, co); D.fit(ctx, !na ? ["possible"] : ["possible, avec " + rr.n + " m au départ", "possible (" + rr.n + " m au départ)", rr.n + " m au départ", "possible"], xt + 16, y + 36.5, mx - 16, {s: 13.6, w: 800, c: co, a: "left"}); } });
      V.end();
      /* ---- cases et note ---- */
      var cache = on && !(st.vu[h] && u >= 0), nimp = HK.filter(function(m){ return !R[m].ok; }).length;
      ro.set(0, on && u < 0 ? "?" : HN[h] + (cache ? " : ?" : !na ? " : possible" : rs.ok ? " : possible" : " : impossible")); ro.set(1, on && t < 20.6 ? "?" : nimp + " sur 4"); ro.set(2, cache ? "?" : rs.ok ? String(rs.n) : "—"); ro.set(3, on && t < 20.6 ? "?" : !na ? "—" : !R.ok.length ? "aucun des quatre" : R.best.length > 1 ? "l'arbre ne tranche pas" : HN[R.best[0]]);
      var fin = "Modèle simple : pas de mutation nouvelle, et tout porteur d'un allèle dominant est atteint. Famille inventée.";
      if (on && t < 20.6) nt("Dans un arbre, un carré est un homme, un rond une femme ; un symbole plein est une personne atteinte. Chaque enfant reçoit un chromosome de chaque parent : suis-les quand ils descendent. " + fin);
      else if (!na) nt("Sans personne atteinte, aucun mode n'est exclu. Clique une personne pour la rendre atteinte.");
      else if (!R.ok.length) nt("Aucun des quatre modes simples ne convient à cet arbre : " + HK.map(function(m){ return HN[m].toLowerCase().replace(" x", " X") + " (" + sup(K[m].t[0]) + ")"; }).join(" ; ") + ". " + fin, "warn");
      else nt((nimp ? "Modes impossibles : " + HK.filter(function(m){ return !R[m].ok; }).map(function(m){ return "<b>" + HN[m].toLowerCase().replace(" x", " X") + "</b> (" + sup(K[m].t[0]) + ")"; }).join(" ; ") + ". " : "Aucun mode n'est impossible. ") + "« Au départ » : allèles m que doivent porter les personnes dont l'arbre ne montre pas les parents. Pour une maladie rare, moins il en faut, plus le mode est probable. « ? » : N ou m, l'arbre ne permet pas de le savoir. " + fin, rs.ok ? "ok" : "warn");
    }
    function pl(n){ return n + " allèle" + (n > 1 ? "s" : "") + " m"; }
    function sup(s){ return s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>"); }
    debut(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; debut(); } else drive(demo.t); } else { st.u += dt / DU; if (st.u > 1.9) st.u = 0.001; } render(); }).play();
  }
});
})();
/* </v8 b6-c03-arbre> */

SFA.sim({
  id: "b6-c03-recombinaison", ch: "c03", tag: "Classique",
  titre: "Gènes liés : crossing-over et fréquence de recombinants",
  resume: "Deux gènes sur le même chromosome : plus ils sont éloignés, plus souvent un crossing-over les sépare.",
  but: "Chez une drosophile AB/ab (les deux allèles dominants sur un chromosome, les deux récessifs sur l'autre), on réalise un test-cross avec ab/ab. Fais glisser le gène B (ou le curseur) : la proportion de descendants recombinés Ab et aB suit la distance.",
  aRetenir: "Plus deux gènes sont éloignés, plus la probabilité d'un crossing-over entre eux est grande. Par définition, 1 unité génétique (1 centimorgan) = 1 % de gamètes recombinés. Les descendants parentaux (AB, ab) sont majoritaires ; les recombinés (Ab, aB) sont minoritaires et en nombres égaux.",
  piege: "Les gènes liés ne sont pas « collés » pour toujours : ils se séparent avec la fréquence de recombinaison. Et la fréquence de recombinants ne dépasse jamais 50 % : à partir de là, les gènes se comportent comme des gènes indépendants (1 : 1 : 1 : 1).",
  build: function(k, S){
    var c = k.canvas(420), P = S.draw.palette;
    var d = k.slider("Distance entre A et B (unités génétiques)", 0, 60, 1, 15, "u.g.");
    var nn = k.select("Descendants du test-cross", [50, 200, 1000, 5000], 200);
    var seed = 1; k.button("Nouveau test-cross", function(){ seed++; });
    var ro = k.readouts(["Recombinants attendus", "Recombinants observés", "Distance estimée"]);
    var note = k.note("", "");
    var xA = 50, scale = function(){ return (c.W - xA - 40) / 60; };
    c.pointer(function(t, p){ if (t === "up" || t === "move" || p.y > 130) return; var v = Math.max(0, Math.min(60, Math.round((p.x - xA) / scale()))); d.set(v); k.redraw(); });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, D = d.value, r = Math.min(D, 50) / 100, N = +nn.value, sc = scale(), xB = xA + D * sc;
      /* chromosomes */
      [[34, "A", "B", P.acc, 1], [74, "a", "b", P.red, 0]].forEach(function(h){
        ctx.fillStyle = h[3]; ctx.globalAlpha = 0.25; ctx.fillRect(xA - 20, h[0] - 7, c.W - xA - 12, 14); ctx.globalAlpha = 1;
        ctx.fillStyle = h[3]; ctx.fillRect(xA - 4, h[0] - 11, 8, 22); ctx.fillRect(xB - 4, h[0] - 11, 8, 22);
        S.draw.text(c, h[1], xA, h[0] - 21, {size: 13, color: h[3]}); S.draw.text(c, h[2], xB, h[0] - 21, {size: 13, color: h[3]});
      });
      var mx = (xA + xB) / 2; if (D > 0){ ctx.strokeStyle = P.amber; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(mx, 24); ctx.lineTo(mx + 6, 54); ctx.lineTo(mx, 84); ctx.stroke(); ctx.setLineDash([]); S.draw.text(c, "crossing-over possible ici", mx, 104, {size: 12, color: P.amber}); }
      S.draw.text(c, D === 0 ? "A et B au même endroit : jamais séparés" : "Distance A–B : " + D + " u.g. (glisse sur le dessin)", c.W / 2, 124, {size: 12, color: P.grey});
      /* échantillon */
      var rg = B.rng(seed * 3571 + N + D), cnt = [0, 0, 0, 0];
      for (var i = 0; i < N; i++){ var u = rg(), g = u < r ? (u < r / 2 ? 2 : 3) : (u < r + (1 - r) / 2 ? 0 : 1); cnt[g]++; }
      var items = ["AB", "ab", "Ab", "aB"].map(function(l, q){ return {l: l + (q < 2 ? " (parental)" : " (recomb.)"), v: cnt[q] / N * 100, e: (q < 2 ? (1 - r) / 2 : r / 2) * 100, c: q < 2 ? P.acc : P.red}; });
      S.draw.text(c, "% observé · attendu en pointillés (n = " + N + ")", c.W / 2, 152, {size: 12});
      B.bars(c, S, items.map(function(it){ it.l = it.l.replace(" (parental)", "").replace(" (recomb.)", ""); return it; }), 24, 172, c.W - 40, 190, 55, function(v){ return S.fmt(v, 1) + " %"; });
      S.draw.text(c, "parentaux              recombinés", c.W / 2, 398, {size: 12, color: P.grey});
      var obs = (cnt[2] + cnt[3]) / N * 100;
      ro.set(0, S.fmt(r * 100, 0) + " %"); ro.set(1, S.fmt(obs, 1) + " %"); ro.set(2, S.fmt(obs, 1) + " u.g.");
      note.set(D >= 50 ? "À 50 u.g. ou plus : 50 % de recombinants, comme pour des gènes indépendants. La distance n'est plus mesurable par un seul test-cross." : "Distance estimée = % de descendants recombinés : " + S.fmt(obs, 1) + " u.g. (vraie valeur : " + D + " u.g.). Plus l'échantillon est grand, plus l'estimation est précise.", D >= 50 ? "warn" : "ok");
    });
  }
});

SFA.sim({
  id: "b6-c03-ecaille", ch: "c03", tag: "Originale",
  titre: "Chats écaille de tortue : l'inactivation d'un chromosome X",
  resume: "Chez une chatte XᴼXᴺ, chaque cellule de l'embryon inactive au hasard l'un de ses deux X : le pelage devient une mosaïque.",
  but: "Le gène de la couleur orange est porté par le chromosome X (Xᴼ orange, Xᴺ non-orange, noir). Choisis un génotype, le nombre de cellules fondatrices et fais avancer le développement pour voir se former les plages de couleur.",
  aRetenir: "Dans chaque cellule d'une femelle, un des deux X est inactivé au hasard très tôt dans l'embryon ; toutes les cellules filles gardent le même choix. Une chatte XᴼXᴺ est donc une mosaïque de plages orange et noires. Il y a peu de cellules fondatrices : plages grandes ; beaucoup : plages petites.",
  piege: "Ce n'est pas un mélange de couleurs dans chaque cellule : chaque cellule exprime un seul X. Les mâles écaille de tortue sont rares et ont un chromosome X en trop (XᴼXᴺY), ils sont souvent stériles. Modèle simplifié : le motif réel dépend aussi d'un autre gène (taches blanches).",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.95}), P = S.draw.palette;
    var gt = k.select("Génotype", [["f", "Femelle XᴼXᴺ (écaille de tortue)"], ["o", "Femelle XᴼXᴼ (orange)"], ["n", "Femelle XᴺXᴺ (noire)"], ["mo", "Mâle XᴼY (orange)"], ["mn", "Mâle XᴺY (noir)"], ["kl", "Mâle XᴼXᴺY (rare, stérile)"]], "f");
    var N = k.slider("Cellules fondatrices (au moment de l'inactivation)", 2, 64, 1, 12, "");
    var st = k.slider("Stade du développement", 5, 100, 5, 100, "%");
    var seed = 1; k.button("Nouvel embryon", function(){ seed++; });
    var ro = k.readouts(["Cellules orange", "Plages (zones d'une couleur)"]);
    var note = k.note("", "");
    var G = 30;
    function build(){
      var r = B.rng(seed * 8191 + N.value * 31), col = new Array(G * G), order = [], fr = [], i, mosaic = gt.value === "f" || gt.value === "kl";
      for (i = 0; i < G * G; i++) col[i] = -1;
      var sc = gt.value === "o" || gt.value === "mo" ? 1 : 0;
      function nb(i2){ var x = i2 % G, y = Math.floor(i2 / G), a = []; if (x > 0) a.push(i2 - 1); if (x < G - 1) a.push(i2 + 1); if (y > 0) a.push(i2 - G); if (y < G - 1) a.push(i2 + G); return a; }
      var n = 0; while (n < N.value){ var s = Math.floor(r() * G * G); if (col[s] < 0){ col[s] = mosaic ? (r() < 0.5 ? 1 : 0) : sc; order.push(s); n++; } }
      order.slice().forEach(function(s){ nb(s).forEach(function(q){ fr.push(q); }); });
      while (order.length < G * G){
        var j = Math.floor(r() * fr.length), q = fr[j]; fr[j] = fr[fr.length - 1]; fr.pop();
        if (col[q] >= 0) continue;
        var nbs = nb(q).filter(function(z){ return col[z] >= 0; }); col[q] = col[nbs[Math.floor(r() * nbs.length)]]; order.push(q);
        nb(q).forEach(function(z){ if (col[z] < 0) fr.push(z); });
      }
      return {col: col, order: order};
    }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, M = build(), shown = Math.ceil(st.value / 100 * G * G), cs = Math.min((c.W - 16) / G, (c.H - 16) / G), ox = (c.W - cs * G) / 2, oy = (c.H - cs * G) / 2;
      var vis = new Array(G * G), i; for (i = 0; i < G * G; i++) vis[i] = -1;
      for (i = 0; i < shown; i++) vis[M.order[i]] = M.col[M.order[i]];
      for (i = 0; i < G * G; i++){ var x = i % G, y = Math.floor(i / G); ctx.fillStyle = vis[i] < 0 ? "#e9edf2" : vis[i] === 1 ? "#e8872b" : "#23262b"; ctx.fillRect(ox + x * cs, oy + y * cs, cs + 0.6, cs + 0.6); }
      /* comptages */
      var orange = 0, tot = 0, seen = new Array(G * G), plages = 0;
      for (i = 0; i < G * G; i++){ if (vis[i] < 0) continue; tot++; if (vis[i] === 1) orange++; }
      for (i = 0; i < G * G; i++){ if (vis[i] < 0 || seen[i]) continue; plages++; var stack = [i]; seen[i] = 1;
        while (stack.length){ var z = stack.pop(), zx = z % G, zy = Math.floor(z / G), a = []; if (zx > 0) a.push(z - 1); if (zx < G - 1) a.push(z + 1); if (zy > 0) a.push(z - G); if (zy < G - 1) a.push(z + G);
          a.forEach(function(w){ if (!seen[w] && vis[w] === vis[i]){ seen[w] = 1; stack.push(w); } }); } }
      if (gt.value === "o" || gt.value === "n" || gt.value === "mo" || gt.value === "mn") plages = tot > 0 ? 1 : 0;
      ro.set(0, S.fmt(orange / tot * 100, 0) + " %"); ro.set(1, plages);
      var g = gt.value;
      note.set(g === "f" || g === "kl" ? "Mosaïque : chaque plage descend d'une cellule fondatrice qui a inactivé l'un des deux X. Environ la moitié des plages sont orange en moyenne." : "Un seul type d'allèle (ou un seul X actif) : pelage uniforme, aucune mosaïque, même s'il y a inactivation d'un X chez les femelles homozygotes.", g === "f" || g === "kl" ? "ok" : "");
    });
  }
});
})();
