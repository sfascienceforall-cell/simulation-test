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
/* Chapitre 4 · Génétique humaine, mutations et maladies génétiques */
/*B6S-LIB : petites aides de dessin des scènes (lot refonte Terminale), identiques dans chaque fichier qui les utilise */
window.B6S = window.B6S || (function(){
  var D = {}, F = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif";
  D.F = F;
  D.cl = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  D.ease = function(t){ t = D.cl(t, 0, 1); return t * t * (3 - 2 * t); };
  D.rgb = function(h){ if (h.indexOf("rgb") === 0) return h.replace(/[^0-9.,]/g, "").split(",").map(Number); h = h.replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; };
  /* éclaircit (f > 0) ou assombrit (f < 0) une couleur hex */
  D.sh = function(h, f, a){ var c = D.rgb(h), t = f > 0 ? 255 : 0, k = Math.abs(f); return "rgba(" + Math.round(c[0] + (t - c[0]) * k) + "," + Math.round(c[1] + (t - c[1]) * k) + "," + Math.round(c[2] + (t - c[2]) * k) + "," + (a == null ? 1 : a) + ")"; };
  D.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  /* texte : o = {s: taille, w: graisse, c: couleur, a: alignement, b: ligne de base, halo: couleur, mono, it} */
  D.T = function(ctx, s, x, y, o){
    o = o || {}; ctx.save(); var sz = Math.max(11, o.s || 12);
    ctx.font = (o.it ? "italic " : "") + (o.w || 700) + " " + sz + "px " + (o.mono ? "'JetBrains Mono', ui-monospace, monospace" : F);
    ctx.textAlign = o.a || "center"; ctx.textBaseline = o.b || "middle";
    if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
    ctx.fillStyle = o.c || "#0f1b2d"; ctx.fillText(s, x, y); ctx.restore();
  };
  D.tw = function(ctx, s, size, w){ ctx.save(); ctx.font = (w || 700) + " " + Math.max(11, size) + "px " + F; var m = ctx.measureText(s).width; ctx.restore(); return m; };
  /* étiquette sobre : texte sombre sur blanc 85 %, sans liseré ; renvoie la largeur */
  D.tag = function(ctx, txt, x, y, o){
    o = o || {}; var sz = Math.max(11, o.s || 11.5), w = D.tw(ctx, txt, sz, o.w || 800) + 14, h = sz + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    ctx.save(); D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.85)"; ctx.fill(); ctx.restore();
    D.T(ctx, txt, x0 + w / 2, y + 0.5, {s: sz, w: o.w || 800, c: o.c || "#1d2a3a"}); return w;
  };
  /* cartouche blanc avec ombre portée */
  D.card = function(ctx, x, y, w, h, o){
    o = o || {}; ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sa == null ? 0.18 : o.sa) + ")"; ctx.shadowBlur = o.blur == null ? 12 : o.blur; ctx.shadowOffsetY = 3;
    D.rr(ctx, x, y, w, h, o.r == null ? 10 : o.r); ctx.fillStyle = o.fill || "rgba(255,255,255,.95)"; ctx.fill();
    ctx.shadowColor = "transparent"; if (o.stroke !== false){ ctx.lineWidth = o.lw || 1; ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.stroke(); }
    ctx.restore();
  };
  D.shadow = function(ctx, x, y, rx, ry, a){ ctx.save(); var g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? 0.28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)"); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  /* sphère ombrée */
  D.ball = function(ctx, x, y, r, col, a){
    ctx.save(); if (a != null) ctx.globalAlpha = a;
    var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, D.sh(col, 0.6)); g.addColorStop(0.55, col); g.addColorStop(1, D.sh(col, -0.42));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
  };
  D.cap = function(ctx, x1, y1, x2, y2, w, col){ ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  /* personnage debout, pieds en (x, y), hauteur h, lumière venant de la gauche. o = {shirt, pants, skin, hair, long, child, grey, alpha} */
  D.person = function(ctx, x, y, h, o){
    o = o || {}; ctx.save(); if (o.alpha != null) ctx.globalAlpha = o.alpha;
    var ch = !!o.child, hr = h * (ch ? 0.106 : 0.072), legH = h * (ch ? 0.33 : 0.46), torH = h * (ch ? 0.31 : 0.3), sw = h * (ch ? 0.135 : 0.115);
    var hip = y - legH, sho = hip - torH, hy = sho - hr * 1.12, skin = o.skin || "#e8b996", shirt = o.shirt || "#3d6fb6", pants = o.pants || "#2d3a4f";
    D.shadow(ctx, x + h * 0.03, y, h * 0.2, h * 0.035, 0.34);
    /* jambes et chaussures */
    var lw = sw * 0.6, gp = ctx.createLinearGradient(x - sw, 0, x + sw, 0); gp.addColorStop(0, D.sh(pants, 0.2)); gp.addColorStop(0.55, pants); gp.addColorStop(1, D.sh(pants, -0.35));
    D.cap(ctx, x - sw * 0.36, hip + lw * 0.3, x - sw * 0.4, y - lw * 0.45, lw, gp); D.cap(ctx, x + sw * 0.36, hip + lw * 0.3, x + sw * 0.4, y - lw * 0.45, lw, gp);
    ctx.fillStyle = "#2a221d"; ctx.beginPath(); ctx.ellipse(x - sw * 0.46, y - lw * 0.22, lw * 0.64, lw * 0.3, 0, 0, 6.2832); ctx.ellipse(x + sw * 0.46, y - lw * 0.22, lw * 0.64, lw * 0.3, 0, 0, 6.2832); ctx.fill();
    /* bras, mains */
    var aw = sw * 0.44, gs = ctx.createLinearGradient(x - sw * 1.3, 0, x + sw * 1.3, 0); gs.addColorStop(0, D.sh(shirt, 0.22)); gs.addColorStop(0.5, shirt); gs.addColorStop(1, D.sh(shirt, -0.38));
    D.cap(ctx, x - sw * 0.84, sho + sw * 0.42, x - sw * 1.0, hip - torH * 0.02, aw, gs); D.cap(ctx, x + sw * 0.84, sho + sw * 0.42, x + sw * 1.0, hip - torH * 0.02, aw, gs);
    var gk = function(px){ var g = ctx.createRadialGradient(px - aw * 0.2, hip - aw * 0.1, 0, px, hip + aw * 0.1, aw * 0.6); g.addColorStop(0, D.sh(skin, 0.15)); g.addColorStop(1, D.sh(skin, -0.25)); return g; };
    ctx.fillStyle = gk(x - sw * 1.02); ctx.beginPath(); ctx.ellipse(x - sw * 1.02, hip + aw * 0.15, aw * 0.42, aw * 0.55, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = gk(x + sw * 1.02); ctx.beginPath(); ctx.ellipse(x + sw * 1.02, hip + aw * 0.15, aw * 0.42, aw * 0.55, 0, 0, 6.2832); ctx.fill();
    /* torse aux épaules arrondies */
    ctx.beginPath(); ctx.moveTo(x - sw * 0.3, sho); ctx.quadraticCurveTo(x - sw * 1.02, sho - sw * 0.02, x - sw * 1.0, sho + sw * 0.5);
    ctx.lineTo(x - sw * 0.84, hip + 2); ctx.quadraticCurveTo(x, hip + sw * 0.2, x + sw * 0.84, hip + 2); ctx.lineTo(x + sw * 1.0, sho + sw * 0.5); ctx.quadraticCurveTo(x + sw * 1.02, sho - sw * 0.02, x + sw * 0.3, sho); ctx.closePath();
    ctx.fillStyle = gs; ctx.fill();
    ctx.strokeStyle = D.sh(shirt, -0.3, 0.6); ctx.lineWidth = Math.max(0.8, sw * 0.05); ctx.beginPath(); ctx.moveTo(x - sw * 0.3, sho + 1); ctx.quadraticCurveTo(x, sho + sw * 0.32, x + sw * 0.3, sho + 1); ctx.stroke();
    /* cou */
    var gn = ctx.createLinearGradient(x - hr * 0.35, 0, x + hr * 0.35, 0); gn.addColorStop(0, D.sh(skin, -0.05)); gn.addColorStop(1, D.sh(skin, -0.35)); ctx.fillStyle = gn; D.rr(ctx, x - hr * 0.33, hy + hr * 0.6, hr * 0.66, sho - hy - hr * 0.45, hr * 0.15); ctx.fill();
    /* tête */
    var gh = ctx.createRadialGradient(x - hr * 0.4, hy - hr * 0.35, hr * 0.1, x + hr * 0.1, hy, hr * 1.15); gh.addColorStop(0, D.sh(skin, 0.28)); gh.addColorStop(0.6, skin); gh.addColorStop(1, D.sh(skin, -0.3));
    ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(x, hy, hr * 0.84, hr, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = D.sh(skin, -0.15); ctx.beginPath(); ctx.ellipse(x + hr * 0.84, hy + hr * 0.1, hr * 0.14, hr * 0.22, 0, 0, 6.2832); ctx.ellipse(x - hr * 0.84, hy + hr * 0.1, hr * 0.14, hr * 0.22, 0, 0, 6.2832); ctx.fill();
    /* cheveux en volume */
    var hc = o.grey ? "#b9b4ad" : (o.hair || "#3b2a20"), ghc = ctx.createRadialGradient(x - hr * 0.35, hy - hr * 0.9, hr * 0.05, x, hy - hr * 0.3, hr * 1.2); ghc.addColorStop(0, D.sh(hc, 0.35)); ghc.addColorStop(0.5, hc); ghc.addColorStop(1, D.sh(hc, -0.4));
    ctx.fillStyle = ghc;
    if (o.long){ ctx.beginPath(); ctx.moveTo(x - hr * 0.95, hy + hr * 1.3); ctx.quadraticCurveTo(x - hr * 1.15, hy - hr * 0.4, x - hr * 0.6, hy - hr * 0.95); ctx.quadraticCurveTo(x, hy - hr * 1.3, x + hr * 0.6, hy - hr * 0.95); ctx.quadraticCurveTo(x + hr * 1.15, hy - hr * 0.4, x + hr * 0.95, hy + hr * 1.3); ctx.lineTo(x + hr * 0.62, hy + hr * 1.3); ctx.quadraticCurveTo(x + hr * 0.75, hy - hr * 0.2, x + hr * 0.2, hy - hr * 0.5); ctx.quadraticCurveTo(x - hr * 0.5, hy - hr * 0.35, x - hr * 0.62, hy + hr * 1.3); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(x - hr * 0.86, hy + hr * 0.05); ctx.quadraticCurveTo(x - hr * 0.98, hy - hr * 1.15, x + hr * 0.1, hy - hr * 1.08); ctx.quadraticCurveTo(x + hr * 0.98, hy - hr * 0.95, x + hr * 0.86, hy + hr * 0.05); ctx.quadraticCurveTo(x + hr * 0.6, hy - hr * 0.45, x - hr * 0.1, hy - hr * 0.5); ctx.quadraticCurveTo(x - hr * 0.6, hy - hr * 0.4, x - hr * 0.86, hy + hr * 0.05); ctx.closePath(); ctx.fill(); }
    /* visage */
    ctx.fillStyle = "#1d2430"; ctx.beginPath(); ctx.arc(x - hr * 0.3, hy + hr * 0.1, Math.max(0.8, hr * 0.085), 0, 6.2832); ctx.arc(x + hr * 0.3, hy + hr * 0.1, Math.max(0.8, hr * 0.085), 0, 6.2832); ctx.fill();
    if (hr > 5){ ctx.strokeStyle = D.sh(skin, -0.45); ctx.lineWidth = Math.max(0.8, hr * 0.07); ctx.beginPath(); ctx.arc(x, hy + hr * 0.32, hr * 0.24, 0.6, 2.54); ctx.stroke(); }
    ctx.restore();
    return {head: hy - hr, top: hy - hr * 1.15, hr: hr, sw: sw, chest: sho + torH * 0.35};
  };
  return D;
})();
/*B6S-LIB-END*/
(function(){
var B = window.B6;

SFA.sim({
  id: "b6-c04-risque", ch: "c04", tag: "Classique",
  titre: "Mucoviscidose : parents porteurs, fratrie, population",
  resume: "Trois situations, trois risques très différents : deux porteurs, la sœur saine d'un malade, un couple au hasard.",
  but: "La mucoviscidose est une maladie autosomique récessive (N : allèle normal, m : allèle de la maladie). « Deux porteurs » : les enfants naissent l'un après l'autre, chaque parent transmet un allèle au hasard ; les familles déjà nées s'accrochent au mur et le compteur cumule les enfants atteints. « Fratrie saine » : la sœur saine d'un enfant malade est-elle porteuse ? « Au hasard » : des couples sont tirés dans une foule. Touche une personne pour lire son génotype.",
  aRetenir: "Deux porteurs (Nm × Nm) : 1/4 d'enfants atteints à chaque naissance. Un enfant sain de parents porteurs est porteur avec la probabilité 2/3 (et non 1/2), car mm est exclu. Dans la population, le risque pour un couple pris au hasard est f²/4 si f est la proportion de porteurs : très faible, mais pas nul.",
  piege: "« 1/4 » est un risque pour chaque enfant, pas une garantie sur la fratrie : une famille de 4 enfants peut très bien n'avoir aucun enfant atteint (probabilité (3/4)⁴ ≈ 32 %) ou en avoir deux. Et être porteur ne rend pas malade.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.48 : 0.98});
    var mode = k.seg("Situation", [["p", "Deux porteurs"], ["s", "Fratrie saine"], ["g", "Au hasard"]], "p", function(){ restart(); });
    var F = k.slider("Porteurs dans la population : 1 personne sur", 10, 100, 1, 30, "", function(){ crowdMake(); });
    var n = k.slider("Enfants par famille (mode « Deux porteurs »)", 1, 6, 1, 4, "", function(){ restart(); });
    k.button("Nouvelle série", function(){ seed++; restart(); crowdMake(); });
    var ro = k.readouts(["Risque pour un enfant", "Soit 1 sur", "Familles avec au moins 1 enfant atteint"]);
    var note = k.note("", "");
    var CN = "#2f9e6e", CM = "#d9503a", seed = 4, fam = 0, tF = 0, kids = [], prevKids = null, hist = [], tot = {f: 0, a: 0, k: 0, m: 0}, hits = [], tip = null, T = 0, T0 = 0;
    var crowd = [], pick = null, tP = 0, picks = 0, both = 0, ST = 0.6, DT = 1.25;
    var SHIRT = ["#4c78b5", "#c6683d", "#5b9a6e", "#8c5fb0", "#d0a040", "#3f8e9c", "#b84b6b"], HAIR = ["#3b2a20", "#6b4a2e", "#1f1a17", "#a5743f", "#2a211c"], SKIN = ["#eac2a0", "#d9a27c", "#b07a55", "#f0cfb0", "#8d5a3c"];
    var KSH = ["#7d8fa6", "#a7826a", "#7f9a83", "#9a8aa8", "#b39a6a", "#6f8f94", "#a87a82", "#8c8f7a"], KPA = ["#3d4656", "#4a4038", "#2f3a46", "#5a5048", "#384a4a"];
    function newFam(){ var r = B.rng(seed * 7919 + fam * 131 + n.value); kids = []; for (var j = 0; j < n.value; j++) kids.push({a: r() < 0.5 ? "N" : "m", b: r() < 0.5 ? "N" : "m", sh: KSH[Math.floor(r() * 8)], pa: KPA[Math.floor(r() * 5)], hr: HAIR[Math.floor(r() * 5)], g: r() < 0.5}); }
    function archive(){ hist.push(kids); if (hist.length > 12) hist.shift(); tot.f++; var am = kids.filter(function(z){ return z.a === "m" && z.b === "m"; }).length; tot.k += kids.length; tot.m += am; if (am) tot.a++; fam++; }
    /* démarrage : trois familles déjà nées (vrais tirages), la quatrième commence */
    function preFill(){ for (var q = 0; q < 3; q++){ newFam(); archive(); } prevKids = kids; newFam(); tF = ST + DT * 1.1; }
    function restart(){ fam = 0; tF = 0; hist = []; tot = {f: 0, a: 0, k: 0, m: 0}; tip = null; prevKids = null; newFam(); preFill(); }
    function crowdMake(){ var r = B.rng(seed * 104729 + F.value); crowd = []; for (var i = 0; i < 60; i++) crowd.push({car: r() < 1 / F.value, sh: SHIRT[Math.floor(r() * 7)], hr: HAIR[Math.floor(r() * 5)], sk: SKIN[Math.floor(r() * 5)], g: r() < 0.5, h: 0.9 + r() * 0.2}); picks = 0; both = 0; pick = null; tP = 0; }
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function geno(a, b){ return a === "m" && b === "N" ? "Nm" : a + b; }
    /* étiquette génotype sobre, centrée sous les pieds */
    function badge(ctx, x, y, g, txt){ D.tag(ctx, txt || g, x, y, {s: 12, c: g === "mm" ? "#a3281a" : "#1d2a3a"}); }
    function gamete(ctx, x, y, al, egg, t){
      var col = al === "N" ? CN : CM, r = egg ? 12 : 9;
      if (!egg){ ctx.save(); ctx.strokeStyle = D.sh(col, -0.2, 0.8); ctx.lineWidth = 1.6; ctx.beginPath(); for (var q = 0; q < 12; q++){ var xx = x - r - q * 1.8, yy = y + Math.sin(t * 18 + q * 0.9) * 2.2 * q / 12; if (q) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); }
      S.draw.glow(c, x, y, r * 2.4, col, 0.35); D.ball(c.ctx, x, y, r, col); D.T(ctx, al, x, y + 0.5, {s: 12, w: 800, c: "#fff"});
    }
    /* échelle logarithmique des trois risques */
    function riskStrip(ctx, W, rr, cur){
      var x0 = 10, w = W - 20, y = 8, h = 46; D.card(ctx, x0, y, w, h, {r: 9, stroke: false});
      var hint = false;
      D.T(ctx, mob ? "Risque (échelle log.)" : "Risque pour un enfant (échelle log.)", x0 + 10, y + 12, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var L = x0 + 60, R = x0 + w - 50, ay = y + 32, X = function(p){ return L + (D.cl(Math.log10(p), -5, 0) + 5) / 5 * (R - L); };
      D.T(ctx, "0,001 %", L - 8, ay, {s: 11, w: 700, c: "#8a95a3", a: "right"}); D.T(ctx, "100 %", R + 8, ay, {s: 11, w: 700, c: "#8a95a3", a: "left"});
      ctx.strokeStyle = "#d3d9e0"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(L, ay); ctx.lineTo(R, ay); ctx.stroke();
      [1e-4, 1e-3, 1e-2, 1e-1].forEach(function(t){ D.cap(ctx, X(t), ay - 3, X(t), ay + 3, 1.2, "#b3bcc7"); });
      rr.forEach(function(q){ var on = q[2] === cur, x = X(q[0]); if (on){ S.draw.glow(c, x, ay, 16, CM, 0.35); if (!hint || !mob) D.T(ctx, q[1], x0 + w - 10, y + 12, {s: 11, w: 800, c: "#a3281a", a: "right"}); } D.ball(ctx, x, ay, on ? 6.5 : 4.5, on ? CM : "#8a97a8"); });
    }
    function famPhoto(ctx, x, y, w, h, ks){
      var gfr = ctx.createLinearGradient(x, y, x + w, y + h); gfr.addColorStop(0, "#c9a458"); gfr.addColorStop(0.5, "#8b6a2c"); gfr.addColorStop(1, "#c9a458");
      ctx.save(); ctx.shadowColor = "rgba(40,25,10,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; ctx.fillStyle = gfr; ctx.fillRect(x, y, w, h); ctx.restore();
      var gi = ctx.createLinearGradient(0, y, 0, y + h); gi.addColorStop(0, "#eaf1f6"); gi.addColorStop(0.6, "#f3ecdf"); gi.addColorStop(1, "#c9b08a"); ctx.fillStyle = gi; ctx.fillRect(x + 4, y + 4, w - 8, h - 8);
      var m = ks.length, any = false; ctx.save(); ctx.beginPath(); ctx.rect(x + 4, y + 4, w - 8, h - 8); ctx.clip();
      ks.forEach(function(kk, j){ var g = geno(kk.a, kk.b), xx = x + 4 + (w - 8) * (j + 0.5) / m, ph = (h - 10) * 0.92; if (g === "mm") any = true;
        D.person(ctx, xx, y + h - 6, ph, {child: true, shirt: kk.sh, pants: kk.pa, hair: kk.hr, long: kk.g});
        if (g === "mm") D.ball(ctx, xx, y + h - 6 - ph - 3, 2.6, CM); });
      ctx.restore();
      if (any){ ctx.strokeStyle = CM; ctx.lineWidth = 2; ctx.strokeRect(x - 2.5, y - 2.5, w + 5, h + 5); }
    }
    function room(ctx, W, H, fy){
      var g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, "#f6efe4"); g.addColorStop(1, "#e7d9c5"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, fy);
      for (var x = 14; x < W; x += 28){ ctx.fillStyle = "rgba(160,130,95,.07)"; ctx.fillRect(x, 0, 8, fy); }
      var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#b98a5e"); gf.addColorStop(1, "#d6ab7d"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.strokeStyle = "rgba(90,55,30,.22)"; ctx.lineWidth = 1; var vx = W / 2, vy = fy - (H - fy) * 1.6;
      for (var i = -12; i <= 12; i++){ var xb = W / 2 + i * W / 9; ctx.beginPath(); ctx.moveTo(vx + (xb - vx) * (fy - vy) / (H - vy), fy); ctx.lineTo(xb, H); ctx.stroke(); }
      ctx.fillStyle = "#f8f3ea"; ctx.fillRect(0, fy - 7, W, 7); ctx.fillStyle = "rgba(90,60,30,.25)"; ctx.fillRect(0, fy, W, 2);
      var gs = ctx.createLinearGradient(0, fy, 0, fy + 40); gs.addColorStop(0, "rgba(60,35,15,.22)"); gs.addColorStop(1, "rgba(60,35,15,0)"); ctx.fillStyle = gs; ctx.fillRect(0, fy + 2, W, 40);
    }
    function decor(ctx, W, H, fy){
      var ry = H - (mob ? 60 : 64), g = ctx.createRadialGradient(W / 2, ry, 10, W / 2, ry, W * 0.48); g.addColorStop(0, "rgba(150,62,52,.55)"); g.addColorStop(0.8, "rgba(130,52,45,.45)"); g.addColorStop(1, "rgba(130,52,45,0)");
      ctx.save(); ctx.translate(W / 2, ry); ctx.scale(1, 0.16); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, W * 0.46, 0, 6.2832); ctx.fill(); ctx.restore();
      var lx = mob ? 16 : 24, ly = fy + 30; D.shadow(ctx, lx, ly, 18, 4, 0.3); D.cap(ctx, lx, ly, lx, ly - fy * 0.42, 3, "#3a3a3a");
      var gl = ctx.createLinearGradient(lx - 16, 0, lx + 16, 0); gl.addColorStop(0, "#f7e7c4"); gl.addColorStop(1, "#d8c095"); ctx.fillStyle = gl; ctx.beginPath(); var lt = ly - fy * 0.42; ctx.moveTo(lx - 10, lt - 22); ctx.lineTo(lx + 10, lt - 22); ctx.lineTo(lx + 17, lt + 4); ctx.lineTo(lx - 17, lt + 4); ctx.closePath(); ctx.fill();
      S.draw.glow(c, lx, lt + 6, 40, "#ffd98a", 0.35);
      var px = W - (mob ? 22 : 30), py = fy + 34; D.shadow(ctx, px, py, 20, 5, 0.3);
      for (var i = 0; i < 9; i++){ var a = -1.57 + (i - 4) * 0.32, L = 30 + (i % 3) * 8; ctx.save(); ctx.translate(px, py - 24); ctx.rotate(a + 1.57); ctx.fillStyle = i % 2 ? "#3f7d4a" : "#2f6a3c"; ctx.beginPath(); ctx.ellipse(0, -L / 2, 5, L / 2, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
      var gp = ctx.createLinearGradient(px - 13, 0, px + 13, 0); gp.addColorStop(0, "#c77a4e"); gp.addColorStop(1, "#8e4f2f"); ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(px - 14, py - 26); ctx.lineTo(px + 14, py - 26); ctx.lineTo(px + 10, py); ctx.lineTo(px - 10, py); ctx.closePath(); ctx.fill();
    }
    function square(ctx, W, H, fy){
      var g = ctx.createLinearGradient(0, 0, 0, fy); g.addColorStop(0, "#cfe3f3"); g.addColorStop(1, "#eef4f8"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, fy);
      var bx = 0, r = B.rng(77), cols = ["#d8c3a5", "#c9b79c", "#e3d3bb", "#bfa98c", "#d4bfa3"];
      while (bx < W){ var bw = 60 + r() * 70, bh = fy * (0.45 + r() * 0.4), col = cols[Math.floor(r() * 5)], gb = ctx.createLinearGradient(bx, 0, bx + bw, 0); gb.addColorStop(0, D.sh(col, 0.12)); gb.addColorStop(1, D.sh(col, -0.12)); ctx.fillStyle = gb; ctx.fillRect(bx, fy - bh, bw - 2, bh);
        ctx.fillStyle = "rgba(60,80,110,.42)"; for (var wy = fy - bh + 12; wy < fy - 22; wy += 24) for (var wx = bx + 9; wx < bx + bw - 16; wx += 18) ctx.fillRect(wx, wy, 9, 13); bx += bw; }
      var gf = ctx.createLinearGradient(0, fy, 0, H); gf.addColorStop(0, "#b9b6ae"); gf.addColorStop(1, "#dedbd3"); ctx.fillStyle = gf; ctx.fillRect(0, fy, W, H - fy);
      ctx.strokeStyle = "rgba(80,80,80,.12)"; for (var y = fy + 8, s = 8; y < H; s *= 1.25, y += s){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    }
    function cradle(ctx, x, y, s, t){
      D.shadow(ctx, x, y + 4 * s, 34 * s, 7 * s, 0.3);
      var g = ctx.createLinearGradient(x - 30 * s, 0, x + 30 * s, 0); g.addColorStop(0, "#e9dcc8"); g.addColorStop(1, "#b9a587");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 32 * s, y - 34 * s); ctx.quadraticCurveTo(x - 30 * s, y, x, y); ctx.quadraticCurveTo(x + 30 * s, y, x + 32 * s, y - 34 * s); ctx.closePath(); ctx.fill();
      var gh = ctx.createRadialGradient(x - 3 * s, y - 40 * s, 1, x, y - 37 * s, 10 * s); gh.addColorStop(0, "#f6d8bd"); gh.addColorStop(1, "#d7a985"); ctx.fillStyle = gh; ctx.beginPath(); ctx.arc(x - 8 * s, y - 38 * s + Math.sin(t * 2) * 0.8, 8 * s, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#f3eee6"; D.rr(ctx, x - 26 * s, y - 36 * s, 52 * s, 14 * s, 7 * s); ctx.fill(); ctx.strokeStyle = "rgba(120,100,70,.4)"; ctx.lineWidth = 1; ctx.stroke();
    }
    c.pointer(function(t, p){ if (t !== "down") return; var best = null, bd = 1e9; hits.forEach(function(h){ if (p.x > h.x - h.w && p.x < h.x + h.w && p.y > h.y0 && p.y < h.y1){ var d = Math.abs(p.x - h.x); if (d < bd){ bd = d; best = h; } } }); tip = best ? {x: best.x, y: best.y0, txt: best.txt, at: T} : null; });
    var bubOn = false;
    function hit(x, y0, y1, w, g, txt){ hits.push({x: x, y0: y0, y1: y1, w: w, g: g, txt: txt}); }

    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, m = mode.value, f = 1 / F.value, i, j;
      var rP = 0.25, rS = 2 / 3 * f * 0.25, rG = f * f * 0.25, risk = m === "p" ? rP : m === "s" ? rS : rG;
      hits = []; c.clear(); bubOn = false;
      var fy = m === "g" ? H * (mob ? 0.33 : 0.36) : H * (mob ? 0.42 : 0.46);
      if (m === "g") square(ctx, W, H, fy); else { room(ctx, W, H, fy); decor(ctx, W, H, fy); }
      riskStrip(ctx, W, [[rP, "deux porteurs : 25 %", "p"], [rS, "sœur saine : " + S.fmt(rS * 100, rS < 0.01 ? 3 : 2) + " %", "s"], [rG, "couple au hasard : " + S.fmt(rG * 100, 3) + " %", "g"]], m);
      var top = 64;
      if (m === "p"){
        /* affiche : l'échiquier */
        var pw = mob ? 104 : 134, ph = fy - top - 14, px = W - pw - 12, py = top;
        D.card(ctx, px, py, pw, ph, {r: 4, fill: "#fffdf8", stroke: false});
        D.T(ctx, "Nm × Nm", px + pw / 2, py + 13, {s: 11, w: 800, c: "#5f6b7a"});
        var cs = Math.min((pw - 36) / 2, (ph - 54) / 2), gx = px + (pw - 2 * cs) / 2 + 8, gy = py + 33, gam = ["N", "m"];
        for (i = 0; i < 2; i++){ D.T(ctx, gam[i], gx + cs * (i + 0.5), gy - 9, {s: 11, w: 800, c: "#5f6b7a"}); D.T(ctx, gam[i], gx - 9, gy + cs * (i + 0.5), {s: 11, w: 800, c: "#5f6b7a"});
          for (j = 0; j < 2; j++){ var gg = geno(gam[i], gam[j]), col = gg === "mm" ? "#c7503d" : gg === "NN" ? "#5b9c7c" : "#c99a3c"; var gr = ctx.createLinearGradient(0, gy + i * cs, 0, gy + (i + 1) * cs); gr.addColorStop(0, D.sh(col, 0.2)); gr.addColorStop(1, col); ctx.fillStyle = gr; D.rr(ctx, gx + j * cs + 1, gy + i * cs + 1, cs - 2, cs - 2, 3); ctx.fill(); D.T(ctx, gg, gx + j * cs + cs / 2, gy + i * cs + cs / 2, {s: 12, w: 800, c: "#fff"}); } }
        D.T(ctx, "1/4 atteint (mm)", px + pw / 2, gy + 2 * cs + 12, {s: 11, w: 800, c: "#a3281a"});
        /* photos des familles déjà nées */
        var fw = mob ? 62 : 74, fh = mob ? 50 : 58, gap = mob ? 8 : 10, nPh = Math.max(1, Math.floor((px - 20) / (fw + gap))), shown = hist.slice(-nPh);
        for (i = 0; i < shown.length; i++) famPhoto(ctx, 12 + i * (fw + gap), top + (i % 2) * 4, fw, fh, shown[i]);
        /* naissances déjà faites dans la famille en cours (pour le compteur) */
        var pre = {b: 0, m: 0}; kids.forEach(function(z, q){ if ((tF - ST - q * DT) / 0.75 >= 1){ pre.b++; if (z.a === "m" && z.b === "m") pre.m++; } });
        /* compteur cumulé (loi des grands nombres) */
        var ck = tot.k + pre.b, cm = tot.m + pre.m, pct = ck ? cm / ck * 100 : 0;
        /* compteur en grand, au-dessus des têtes des parents */
        var lab = "atteints : ", fr0 = cm + " / " + ck, pc0 = "≈ " + S.fmt(pct, 0) + " %", fz = mob ? 18 : 20, wl = D.tw(ctx, lab, 12, 800), wf = D.tw(ctx, fr0, fz, 800), wq = D.tw(ctx, pc0, fz, 800), cxw = wl + wf + wq + 40;
        var cxx = D.cl(W * 0.52 - cxw / 2, 12, px - 10 - cxw), cyy = mob ? 128 : 130;
        D.card(ctx, cxx, cyy, cxw, 36, {r: 18, fill: "rgba(255,255,255,.92)", stroke: false});
        D.T(ctx, lab, cxx + 14, cyy + 19, {s: 12, w: 800, c: "#5f6b7a", a: "left"}); D.T(ctx, fr0, cxx + 14 + wl, cyy + 18, {s: fz, w: 800, c: "#13233a", a: "left"}); D.T(ctx, pc0, cxx + cxw - 14, cyy + 18, {s: fz, w: 800, c: "#a3281a", a: "right"});
        /* parents */
        var hp = H * (mob ? 0.27 : 0.31), pfy = fy + (H - fy) * 0.3, xF = W * (mob ? 0.42 : 0.42), xM = W * (mob ? 0.63 : 0.62);
        var pF = D.person(ctx, xF, pfy, hp, {shirt: "#4f6f9a", pants: "#2e3442", hair: "#3b2a20"}), pM = D.person(ctx, xM, pfy, hp * 0.95, {shirt: "#b5536a", pants: "#3a3046", hair: "#5a3a26", long: true});
        D.tag(ctx, "Nm", xF - pF.sw - 8, pfy - hp * 0.18, {s: 12, a: "right"}); D.tag(ctx, "Nm", xM + pF.sw + 8, pfy - hp * 0.18, {s: 12, a: "left"});
        hit(xF, pF.top, pfy, pF.sw * 1.3, "Nm", "père : porteur sain (Nm)"); hit(xM, pM.top, pfy, pF.sw * 1.3, "Nm", "mère : porteuse saine (Nm)");
        /* enfants, centrés sous les parents */
        var bub = null, N = kids.length, hc = H * (mob ? 0.21 : 0.23), cfy = H - (mob ? 32 : 34), born = 0, bornM = 0, mid = (xF + xM) / 2, sp = Math.min(mob ? 58 : 86, (W - 30) / N);
        var x0k = D.cl(mid - (N - 1) * sp / 2, 15 + sp / 2 - sp / 2 + 18, W - 18 - (N - 1) * sp);
        for (j = 0; j < N; j++){
          var kx = x0k + j * sp, kk = kids[j], g = geno(kk.a, kk.b), t0 = ST + j * DT, tt = (tF - t0) / 0.75, pk = prevKids && prevKids[j];
          if (tt < 1 && pk){ var al = tt < 0 ? 1 : 1 - D.ease(tt); D.person(ctx, kx, cfy, hc, {child: true, shirt: pk.sh, pants: pk.pa, hair: pk.hr, long: pk.g, alpha: al}); if (al > 0.5) badge(ctx, kx, cfy + 18, geno(pk.a, pk.b)); }
          if (tt < 0) continue;
          if (tt > 0.65 && tt < 1.8) S.draw.glow(c, kx, cfy - hc * 0.5, hc * 0.7, "#ffe6a0", 0.5 * (1 - Math.abs(tt - 1.1) / 0.7));
          if (tt < 1){
            var e = D.ease(tt), tx = kx, ty = cfy - hc * 0.75;
            gamete(ctx, xF + (tx - xF) * e, pF.chest + (ty - pF.chest) * e - Math.sin(e * Math.PI) * 40, kk.a, false, T);
            gamete(ctx, xM + (tx - xM) * e, pM.chest + (ty - pM.chest) * e - Math.sin(e * Math.PI) * 40, kk.b, true, T); continue;
          }
          born++; if (g === "mm") bornM++;
          var ap = D.cl((tt - 1) * 3, 0, 1);
          if (g === "mm"){ ctx.save(); ctx.globalAlpha = ap; var hg = ctx.createRadialGradient(kx, cfy, 2, kx, cfy, hc * 0.36); hg.addColorStop(0, "rgba(230,90,70,.5)"); hg.addColorStop(1, "rgba(230,90,70,0)"); ctx.fillStyle = hg; ctx.beginPath(); ctx.ellipse(kx, cfy, hc * 0.36, hc * 0.09, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
          var pc = D.person(ctx, kx, cfy, hc * (0.7 + 0.3 * D.ease(ap)), {child: true, shirt: kk.sh, pants: kk.pa, hair: kk.hr, long: kk.g, alpha: 0.3 + 0.7 * ap});
          if (ap > 0.5) badge(ctx, kx, cfy + 18, g);
          hit(kx, pc.top, cfy + 28, Math.max(18, hc * 0.18), g, g === "mm" ? "enfant atteint (mm)" : g === "NN" ? "enfant sain, non porteur (NN)" : "enfant porteur sain (Nm)");
          var since = (tF - t0 - 0.75);
          if (g === "mm" && since < 2.2) bub = {x: kx, y: pc.top + hc * 0.12, s: since};
        }
        bubOn = !!bub; if (bub){ var bx = D.cl(bub.x - 62, 6, W - 130), by = bub.y - hc * 0.12 - 20; ctx.save(); ctx.globalAlpha = D.cl(bub.s * 4, 0, 1) * D.cl((2.2 - bub.s) * 3, 0, 1); D.card(ctx, bx, by - 15, 124, 30, {r: 15, fill: "rgba(255,255,255,.95)", stroke: false}); ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.beginPath(); ctx.moveTo(bub.x - 6, by + 14); ctx.lineTo(bub.x, by + 22); ctx.lineTo(bub.x + 6, by + 14); ctx.fill(); D.T(ctx, "1 chance sur 4", bx + 62, by, {s: 13, w: 800, c: "#a3281a"}); ctx.restore(); }
        ro.set(2, tot.a + " sur " + tot.f + " (attendu " + S.fmt((1 - Math.pow(0.75, n.value)) * 100, 0) + " %)");
        note.set("Famille n° " + (tot.f + 1) + " en cours. Depuis le début : " + cm + " enfant" + (cm > 1 ? "s" : "") + " atteint" + (cm > 1 ? "s" : "") + " sur " + ck + " (" + S.fmt(pct, 0) + " %) : plus il y a de naissances, plus on se rapproche de 25 %. Chaque naissance est un nouveau tirage : 1 chance sur 4 d'être mm. Sur " + n.value + " enfant" + (n.value > 1 ? "s" : "") + ", la probabilité qu'au moins un soit atteint est 1 − (3/4)<sup>" + n.value + "</sup> = " + S.fmt((1 - Math.pow(0.75, n.value)) * 100, 1) + " %.", "");
      } else if (m === "s"){
        /* ardoise : le calcul en grand */
        var cw2 = mob ? W - 24 : W * 0.52, chh = 78;
        D.card(ctx, 12, top, cw2, chh, {r: 6, fill: "#26443a", stroke: "#6b4a2e", lw: 3});
        D.T(ctx, "Risque pour l'enfant du couple :", 22, top + 15, {s: 11, w: 700, c: "#cfe3d8", a: "left"});
        D.T(ctx, "2/3 × 1/" + F.value + " × 1/4 = 1/" + grp(1 / rS), 22, top + 40, {s: 18, w: 800, c: "#fff", a: "left", mono: true});
        D.T(ctx, mob ? "porteuse × porteur × enfant mm" : "sœur porteuse × conjoint porteur × mm", 22, top + 63, {s: 11, w: 700, c: "#a9cbbb", a: "left"});
        var hp2 = H * (mob ? 0.25 : 0.29), pfy2 = fy + (H - fy) * 0.2, xF2 = W * (mob ? 0.14 : 0.22), xM2 = W * (mob ? 0.31 : 0.42);
        var a1 = D.person(ctx, xF2, pfy2, hp2, {shirt: "#4f6f9a", grey: true}), a2 = D.person(ctx, xM2, pfy2, hp2 * 0.95, {shirt: "#9b5a77", grey: true, long: true});
        badge(ctx, xF2, pfy2 + 16, "Nm"); badge(ctx, xM2, pfy2 + 16, "Nm");
        hit(xF2, a1.top, pfy2, a1.sw * 1.3, "Nm", "parent : porteur sain (il a un enfant malade)"); hit(xM2, a2.top, pfy2, a2.sw * 1.3, "Nm", "parent : porteuse saine");
        var ha = H * (mob ? 0.31 : 0.36), afy = H - 36, xs = [W * 0.13, W * 0.37, W * 0.62, W * 0.87];
        var br = D.person(ctx, xs[0], afy, ha, {shirt: "#5b7f62", hair: "#3b2a20"}); badge(ctx, xs[0], afy + 19, "mm", mob ? "mm" : "mm · atteint");
        hit(xs[0], br.top, afy + 28, br.sw * 1.3, "mm", "frère atteint de mucoviscidose");
        var pulse = 0.5 + 0.5 * Math.sin(T * 3);
        S.draw.glow(c, xs[1], afy - ha * 0.5, ha * 0.55, "#f0c040", 0.16 + 0.1 * pulse);
        var si = D.person(ctx, xs[1], afy, ha * 0.96, {shirt: "#d0a040", hair: "#6b4a2e", long: true});
        var cyc = Math.floor(T / 0.9) % 3;
        badge(ctx, xs[1], afy + 19, "Nm", mob ? "Nm ?" : "Nm ? (2 sur 3)");
        hit(xs[1], si.top, afy + 28, si.sw * 1.3, "?", "sœur saine : NN (1/3) ou porteuse Nm (2/3)");
        var pa = D.person(ctx, xs[2], afy, ha, {shirt: "#3f6fa0", hair: "#1f1a17"}); badge(ctx, xs[2], afy + 19, "N?", mob ? "N ?" : "N ? (1 sur " + F.value + ")");
        hit(xs[2], pa.top, afy + 28, pa.sw * 1.3, "N?", "conjoint pris au hasard : porteur avec la probabilité 1/" + F.value);
        cradle(ctx, xs[3], afy, mob ? 0.8 : 1, T); D.tag(ctx, S.fmt(rS * 100, 2) + " %", xs[3], afy + 19, {s: 12, c: "#a3281a"});
        hit(xs[3], afy - 50, afy + 28, 30, "?", "futur enfant : atteint avec la probabilité 2/3 × 1/" + F.value + " × 1/4");
        /* bulle : les génotypes possibles de la sœur */
        var bw = 212, bh = 72, bxx = W - bw - 12, byy = mob ? top + chh + 10 : top;
        D.card(ctx, bxx, byy, bw, bh, {r: 14, stroke: false});
        for (i = 1; i <= 3; i++){ var tq = i / 4, qx = bxx + 30 + (xs[1] + si.hr * 1.6 - bxx - 30) * tq, qy = byy + bh + (si.top - 4 - byy - bh) * tq; D.card(ctx, qx - 6 + i, qy - 6 + i, 12 - 2 * i, 12 - 2 * i, {r: 6, sa: 0.12, blur: 4, stroke: false}); }
        D.T(ctx, "Sœur saine : quels génotypes ?", bxx + bw / 2, byy + 13, {s: 11, w: 800, c: "#5f6b7a"});
        var all = ["NN", "Nm", "mN", "mm"], cw3 = (bw - 20) / 4;
        all.forEach(function(gg, q){ var x0 = bxx + 10 + q * cw3, on = q < 3 && q === cyc, col = gg === "NN" ? "#5b9c7c" : "#c99a3c";
          ctx.fillStyle = q === 3 ? "#eceff3" : on ? col : D.sh(col, 0.72); D.rr(ctx, x0 + 2, byy + 25, cw3 - 4, 24, 5); ctx.fill();
          D.T(ctx, gg, x0 + cw3 / 2, byy + 37.5, {s: 12, w: 800, c: q === 3 ? "#9aa6b5" : on ? "#fff" : "#13233a"});
          if (q === 3) D.cap(ctx, x0 + 6, byy + 47, x0 + cw3 - 6, byy + 27, 2, CM); });
        D.T(ctx, "mm exclu → porteuse 2 fois sur 3", bxx + bw / 2, byy + 61, {s: 11, w: 800, c: "#9a6a0c"});
        ro.set(2, "—");
        note.set("La sœur est saine : mm est exclu, il reste NN, Nm et mN, trois cas également probables, dont deux porteurs → 2/3. Avec un conjoint pris au hasard (porteur 1 fois sur " + F.value + ") : 2/3 × 1/" + F.value + " × 1/4 = 1/" + grp(1 / rS) + ", soit environ " + S.fmt(rS / rG, 0) + " fois le risque d'un couple pris au hasard.", "");
      } else {
        /* foule sur une place */
        var rows = 5, per = 12, carriers = 0;
        if (tP > 1.6 || !pick){ tP = 0; var a = Math.floor(Math.random() * 60), b2 = Math.floor(Math.random() * 59); if (b2 >= a) b2++; pick = [a, b2]; picks++; if (crowd[a].car && crowd[b2].car) both++; }
        var pos = [];
        for (var rI = 0; rI < rows; rI++){ var dep = rI / (rows - 1), yy2 = fy + 22 + (H - fy - 50) * Math.pow(dep, 0.9), hh2 = (mob ? 34 : 44) + dep * (mob ? 40 : 54);
          for (var q = 0; q < per; q++){ var idx = rI * per + q, pp = crowd[idx]; pos[idx] = [W * (q + 0.5 + (rI % 2 ? 0.25 : -0.15)) / per, yy2, hh2 * pp.h]; } }
        if (pick){ var A = pos[pick[0]], Bq = pos[pick[1]]; ctx.save(); ctx.strokeStyle = "rgba(31,75,158,.55)"; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(A[0], A[1] - A[2] - 6); ctx.quadraticCurveTo((A[0] + Bq[0]) / 2, Math.min(A[1] - A[2], Bq[1] - Bq[2]) - 50, Bq[0], Bq[1] - Bq[2] - 6); ctx.stroke(); ctx.restore(); }
        for (i = 0; i < 60; i++){ var cp = crowd[i], ps = pos[i], sel = pick && (pick[0] === i || pick[1] === i);
          if (cp.car) carriers++;
          if (sel) S.draw.glow(c, ps[0], ps[1] - ps[2] * 0.5, ps[2] * 0.6, "#1f4b9e", 0.25);
          var pr = D.person(ctx, ps[0], ps[1], ps[2], {shirt: cp.sh, hair: cp.hr, skin: cp.sk, long: cp.g});
          if (cp.car) D.ball(ctx, ps[0], pr.top - 7, 4.2, "#e08a1c");
          hit(ps[0], pr.top - 10, ps[1], Math.max(8, pr.sw * 1.1), cp.car ? "Nm" : "NN", cp.car ? "porteur sain (il l'ignore souvent)" : "non porteur"); }
        var lw2 = mob ? W - 24 : 330; D.card(ctx, 12, top, lw2, 82, {r: 10, fill: "rgba(255,255,255,.92)", stroke: false});
        D.T(ctx, "Risque pour un enfant :", 24, top + 16, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
        D.T(ctx, "1 sur " + grp(1 / rG), 24, top + 39, {s: 22, w: 800, c: "#a3281a", a: "left"});
        D.ball(ctx, 28, top + 65, 4.5, "#e08a1c"); D.T(ctx, carriers + " porteur" + (carriers > 1 ? "s" : "") + " sur 60 · " + picks + " couple" + (picks > 1 ? "s" : "") + ", " + both + " à risque", 38, top + 65, {s: 11, w: 700, c: "#13233a", a: "left"});
        ro.set(2, "—");
        note.set("Pour un couple pris au hasard, il faut que les deux soient porteurs (1/" + F.value + " × 1/" + F.value + ") puis que l'enfant reçoive m des deux (1/4) : (1/" + F.value + ")² × 1/4 = 1/" + grp(1 / rG) + ". Dans la foule, les porteurs (point orange) sont tirés au hasard : " + carriers + " sur 60 ici, " + S.fmt(60 / F.value, 1) + " attendus. Ordre de grandeur réel en Europe : environ 1 personne sur 25 à 30 est porteuse, soit une naissance atteinte sur 2 500 à 3 600 environ.", "");
      }
      if (T - T0 < 5 && !tip && !bubOn && m !== "s"){ ctx.save(); ctx.globalAlpha = D.cl((5 - (T - T0)) * 2, 0, 1); D.tag(ctx, "Touche une personne pour lire son génotype", W / 2, m === "p" ? H * (mob ? 0.66 : 0.68) : m === "s" ? top + (mob ? 168 : 96) : H - 18, {s: 12, c: "#1f4b9e"}); ctx.restore(); }
      /* info-bulle */
      if (tip && T - tip.at < 4){ var tw = D.tw(ctx, tip.txt, 12, 800) + 20, tx2 = D.cl(tip.x - tw / 2, 6, W - tw - 6), ty2 = Math.max(6, tip.y - 34);
        D.card(ctx, tx2, ty2, tw, 28, {r: 8, fill: "#13233a", stroke: false}); D.T(ctx, tip.txt, tx2 + tw / 2, ty2 + 14.5, {s: 12, w: 800, c: "#fff"}); }
      else tip = null;
      ro.set(0, S.fmt(risk * 100, risk < 0.01 ? 3 : 2) + " %"); ro.set(1, grp(1 / risk));
    }
    crowdMake(); restart();
    k.draw(render);
    var L = k.loop(function(dt){ T += dt; tF += dt; tP += dt; if (mode.value === "p" && tF > ST + kids.length * DT + 2.4){ archive(); prevKids = kids; newFam(); tF = 0; } render(); });
    L.play();
  }
});

var CODON = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG", BASES = "UCAG";
var AA3 = {F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", "*": "Stop", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly"};
function translate(rna){
  var out = [];
  for (var i = 0; i + 3 <= rna.length; i += 3){
    var c = rna.substr(i, 3), idx = BASES.indexOf(c[0]) * 16 + BASES.indexOf(c[1]) * 4 + BASES.indexOf(c[2]);
    out.push({c: c, a: AA3[CODON[idx]]});
    if (CODON[idx] === "*") break;
  }
  return out;
}

/* <v8 b6-c04-mutation> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : le ribosome lit l'ARNm du gène de la β-globine ; on change, on ajoute ou on retire une base, et la chaîne se plie, ou s'arrête trop tôt */
/* séquence codante du gène HBB (brin codant, 444 bases, 147 codons puis TAA) et repliement schématique à huit hélices (dixièmes d'Å) */
var HBB = "ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAGGCTGCTGGTGGTCTACCCTTGGACCCAGAGGTTCTTTGAGTCCTTTGGGGATCTGTCCACTCCTGATGCTGTTATGGGCAACCCTAAGGTGAAGGCTCATGGCAAGAAAGTGCTCGGTGCCTTTAGTGATGGCCTGGCTCACCTGGACAACCTCAAGGGCACCTTTGCCACACTGAGTGAGCTGCACTGTGACAAGCTGCACGTGGATCCTGAGAACTTCAGGCTCCTGGGCAACGTGCTGGTCTGTGTGCTGGCCCATCACTTTGGCAAAGAATTCACCCCACCAGTGCAGGCTGCCTATCAGAAAGTGGTGGCTGGTGTGGCTAATGCCCTGGCCCACAAGTATCACTAA";
var GLO = [11,132,126,-26,132,123,-47,105,139,-18,87,157,-31,52,154,-46,48,119,-54,11,121,-92,20,120,-86,42,89,-66,13,72,-95,-11,80,-120,13,65,-99,17,34,-97,-21,30,-135,-24,34,-140,3,7,-116,-16,-16,-135,-49,-10,-168,-31,-18,-145,-14,-56,-110,3,-82,-108,35,-103,-122,55,-74,-97,39,-50,-68,47,-74,-80,84,-77,-82,86,-39,-46,72,-36,-34,98,-62,-51,126,-43,-34,114,-10,0,113,-28,-6,149,-41,-15,161,-6,17,144,8,8,168,43,-6,137,67,15,121,39,20,89,59,-18,88,65,-25,92,28,0,64,20,-18,42,46,-8,44,84,14,60,112,48,77,112,72,98,90,74,116,56,64,111,20,39,82,7,31,45,-12,52,35,-43,38,59,-69,34,87,-43,70,81,-31,83,83,-67,64,116,-72,79,130,-39,121,100,-22,124,62,-28,136,58,8,107,78,21,82,57,1,98,25,15,95,39,50,58,47,44,52,12,30,68,-3,61,46,18,84,15,7,64,26,-29,68,31,-24,106,-4,-8,109,-19,-38,90,-1,-62,113,-14,-43,144,-50,-44,129,-75,-63,108,-86,-89,132,-55,-111,134,-63,-136,107,-96,-131,87,-93,-141,51,-123,-123,36,-124,-87,49,-86,-79,49,-71,-88,15,-51,-94,-16,-20,-79,0,-25,-101,31,-28,-132,9,4,-122,-10,22,-117,24,10,-152,35,23,-167,3,61,-170,5,89,-168,-20,80,-170,-57,45,-183,-53,7,-178,-56,7,-151,-83,-26,-140,-99,-33,-117,-69,2,-102,-72,-4,-96,-109,-37,-79,-102,-20,-56,-76,7,-47,-101,-20,-38,-127,-38,-17,-101,-5,1,-93,1,7,-130,-34,22,-134,-29,45,-104,5,57,-119,-12,64,-152,-40,83,-135,-14,104,-116,9,128,-98,31,150,-120,40,124,-146,39,94,-169,47,60,-184,68,46,-155,53,11,-153,70,-24,-151,97,-9,-129,71,7,-106,52,-26,-104,85,-44,-94,92,-17,-68,57,-22,-53,62,-60,-52,96,-55,-34,79,-32,-9,51,-58,-3,78,-85,2,96,-63,27,63,-56,46,56,-94,47,91,-101,61,86,-74,88,53,-90,97,70,-124,100,40,-144,113,19,-123,137,33,-93,156];
var CO = "TCAG", CT = "FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG";
var A3 = {F: "Phe", L: "Leu", S: "Ser", Y: "Tyr", "*": "Stop", C: "Cys", W: "Trp", P: "Pro", H: "His", Q: "Gln", R: "Arg", I: "Ile", M: "Met", T: "Thr", N: "Asn", K: "Lys", V: "Val", A: "Ala", D: "Asp", E: "Glu", G: "Gly"};
var LONG = {Phe: "phénylalanine", Leu: "leucine", Ser: "sérine", Tyr: "tyrosine", Cys: "cystéine", Trp: "tryptophane", Pro: "proline", His: "histidine", Gln: "glutamine", Arg: "arginine", Ile: "isoleucine", Met: "méthionine", Thr: "thréonine", Asn: "asparagine", Lys: "lysine", Val: "valine", Ala: "alanine", Asp: "acide aspartique", Glu: "acide glutamique", Gly: "glycine"};
var BC = {A: "#2f7fd1", U: "#d2701a", G: "#24775a", C: "#c43a7a"}, CPL = {A: "U", U: "A", G: "C", C: "G"}, CH = "#3f78b5";
function arn(s){ return s.replace(/T/g, "U"); }
function lire(s, i0){ var L = [], i, a; for (i = i0; i + 3 <= s.length; i += 3){ a = CT[CO.indexOf(s[i]) * 16 + CO.indexOf(s[i + 1]) * 4 + CO.indexOf(s[i + 2])]; if (a === "*") return {L: L, stop: arn(s.substr(i, 3))}; L.push({c: arn(s.substr(i, 3)), a: A3[a]}); } return {L: L, stop: null}; }
var WT = lire(HBB, 0).L, NT = WT.length;
/* effet d'une mutation : ty = s (substitution), i (insertion avant la base p), d (délétion) ; p compté à partir de 0 */
function effet(ty, p, b){ var m = {ty: ty, p: p, b: b, o: HBB[p]}, i, r;
  m.s = ty === "s" ? HBB.slice(0, p) + b + HBB.slice(p + 1) : ty === "i" ? HBB.slice(0, p) + b + HBB.slice(p) : HBB.slice(0, p) + HBB.slice(p + 1);
  m.i0 = m.s.substr(0, 3) === "ATG" ? 0 : m.s.substr(1, 3) === "ATG" ? 1 : -1; m.q = Math.floor(p / 3); m.c0 = HBB.substr(m.q * 3, 3); m.c1 = m.s.substr(m.q * 3, 3);
  r = m.i0 < 0 ? {L: [], stop: null} : lire(m.s, m.i0); m.L = r.L; m.n = r.L.length; m.stop = r.stop; m.dif = r.L.map(function(z, k){ return !WT[k] || z.a !== WT[k].a; }); m.nd = m.dif.filter(Boolean).length; m.un = m.dif.indexOf(true);
  m.k = m.s === HBB ? "same" : m.i0 < 0 ? "init" : m.n === NT && !m.nd ? (ty === "s" ? "sil" : "sans") : ty !== "s" ? "dec" : m.n < NT ? "non" : "faux"; m.plein = m.n === NT; m.dre = ty === "s" && p === 19 && b === "T"; return m; }
function E(t, a, b){ return D.ease(D.u(t, a, b)); }
function keys2(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
var SPR = {}; function ball(ctx, x, y, r, col, al){ if (al <= 0.01 || r < 0.5) return; var q = SPR[col], g, z; if (!q){ q = SPR[col] = document.createElement("canvas"); q.width = q.height = 96; z = q.getContext("2d"); g = z.createRadialGradient(34, 30, 2, 48, 48, 48); g.addColorStop(0, D.shade(col, 0.62)); g.addColorStop(0.38, D.shade(col, 0.14)); g.addColorStop(0.75, col); g.addColorStop(1, D.shade(col, -0.36)); z.fillStyle = g; z.beginPath(); z.arc(48, 48, 47, 0, 7); z.fill(); } ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; ctx.drawImage(q, x - r, y - r, 2 * r, 2 * r); ctx.restore(); }
function tube(ctx, P, w, col){ [[D.shade(col, -0.34), 1, 0], [col, 0.74, -0.04], [D.shade(col, 0.42), 0.24, -0.16]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = w * z[1]; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); P.forEach(function(p, i){ if (i) ctx.lineTo(p[0] + w * z[2], p[1] + w * z[2]); else ctx.moveTo(p[0] + w * z[2], p[1] + w * z[2]); }); ctx.stroke(); }); }

SFA.sim({
  id: "b6-c04-mutation", ch: "c04", tag: "Originale",
  titre: "Une mutation, une protéine : de l'ADN à la drépanocytose",
  resume: "Change, ajoute ou retire une lettre de l'ADN : le ribosome lit, et la chaîne se plie normalement, ou s'arrête bien trop tôt.",
  but: "Le ribosome traduit le vrai début du gène de la β-globine, une des chaînes de l'hémoglobine. Touche une base pour la muter, fais glisser l'ARNm sous le ribosome, tourne la protéine à la souris ou au doigt. Le curseur va jusqu'à la base 120 de l'ADN (brin codant).",
  aRetenir: "Une substitution peut être silencieuse (même acide aminé), faux-sens (un autre acide aminé) ou non-sens (codon stop prématuré). Une insertion ou une délétion d'un nombre de bases non multiple de 3 décale le cadre de lecture : tous les codons suivants sont lus autrement, et un codon stop arrive souvent trop tôt. Dans la drépanocytose, un seul changement, GAG → GTG, remplace Glu par Val (7e codon en comptant AUG, 6e acide aminé de la chaîne β mûre).",
  piege: "Une mutation ne change pas toujours la protéine (le code génétique est redondant), et un seul acide aminé modifié peut suffire à provoquer une maladie. Seules les mutations des cellules de la lignée germinale peuvent être transmises aux enfants.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {b: []}, TB = 14, TF = 26.8, st = {T: 0, r: 1, mu: 0, fin: 0, vue: 0, v: null, yaw: 0.4, pit: 0.2, drag: null, fast: false}, M = effet("s", 19, "T");
    var ty = k.seg("Mutation de l'ADN", [["s", "Substitution"], ["i", "Insertion"], ["d", "Délétion"]], "s", neuf), pos = k.slider("Position dans l'ADN codant", 1, 120, 1, 20, "", neuf), nb = k.select("Nouvelle base", ["A", "C", "G", "T"], "T", neuf), cnb = k.ctrl.lastElementChild;
    k.button("Drépanocytose (A → T en position 20)", function(){ choix("s", 20, "T"); }); k.button("Bêta-thalassémie (C → T en position 118)", function(){ choix("s", 118, "T"); });
    var demo = D.demo(k, start), ro = k.readouts(["Dans l'ADN", "Type de mutation", "Acides aminés changés", "Chaîne fabriquée"]), nt = D.note(k);
    function choix(a, b, z){ ty.set(a); pos.set(b); nb.set(z); neuf(); }
    function stop(){ if (demo.on){ demo.stop(); st.v = null; } }
    function maj(){ M = effet(ty.value, Math.round(pos.value) - 1, nb.value); }
    function neuf(){ stop(); maj(); st.r = Math.max(1, M.q - 1); st.mu = 0; st.fin = 0; st.vue = 0; st.v = null; st.fast = false; }
    function start(){ drive(0); }
    function bout(){ return M.k === "init" ? 1 : M.n + 0.5; }
    /* ---- démo : substitution (drépanocytose), puis délétion au même endroit ; tout se déduit de t ---- */
    function drive(t){ var b = t >= TB, a = b ? "d" : "s"; if (ty.value !== a) ty.set(a); if (+pos.value !== 20) pos.set(20); if (nb.value !== "T") nb.set("T"); if (M.ty !== a || M.p !== 19 || M.b !== "T") maj();
      st.mu = b ? D.u(t, 14.7, 15.7) : D.u(t, 2, 3); st.r = b ? keys2(t, [[TB, 4.4], [15.7, 5], [16.4, 6], [20.8, 18], [21.3, 18.5]]) : keys2(t, [[0, 3.1], [1.6, 4.95], [3.2, 5.2], [4.4, 6], [5.6, 6.62], [6.2, 7.1], [6.8, 8.2], [8.4, 146], [8.6, 147.5]]);
      st.fast = !b && t > 6.8 && t < 8.6; st.fin = b ? Math.max(0, t - 21.3) : Math.max(0, t - 8.6); st.vue = b ? 0 : Math.min(E(t, 10.6, 11.3), 1 - D.u(t, 13.8, 14)); }
    function titre(t){ return D.titre(t, [[0, "Une lettre change : et après ?", ["le ribosome lit l'ARNm du gène de la β-globine", "le ribosome lit l'ARNm de la β-globine"]], [1.9, "ADN : GAG devient GTG", ["une substitution : l'ARNm porte maintenant GUG", "une substitution : l'ARNm porte GUG"]], [5, "Val remplace Glu", ["le ribosome lit GUG au lieu de GAG"], 1], [6.8, "Et la suite de la chaîne ?", ["les codons suivants n'ont pas changé"]], [8.6, "1 acide aminé changé sur 147", ["la chaîne va jusqu'au bout et se plie"], 1], [10.6, "C'est la drépanocytose", ["l'hémoglobine S forme des fibres, le globule rouge se déforme", "le globule rouge se déforme en faucille"], 1],
      [TB, "Et si on retire une lettre ?", ["délétion du A en position 20 de l'ADN"]], [16.4, "Tout le cadre est décalé", ["chaque codon qui suit est lu autrement"], 1], [20.9, "Codon stop UGA : arrêt", ["il arrive juste après le 18e acide aminé"], 1], [22.9, "18 acides aminés au lieu de 147", ["chaîne trop courte : elle ne se plie pas en globine", "trop courte : elle ne se plie pas"], 1]]); }
    /* titres hors démo : mutation, lecture du codon touché, résultat */
    function titre2(na){ var a = M.L[M.q] && M.L[M.q].a, o = WT[M.q].a, ps = " en position " + (M.p + 1), de = "Un " + M.o, arr = M.k !== "init" && st.r >= M.n, lu = na > M.q || arr, fini = st.mu >= 1 && st.r >= bout() - 0.01, R = D.RED;
      if (M.k === "same") return ["Même base : rien ne change", ["choisis une autre base que " + M.o + ps, "choisis une autre base que " + M.o]];
      if (M.k === "init" && st.mu >= 1) return ["Codon AUG perdu", ["la traduction ne démarre plus à cet endroit"], R];
      if (st.mu < 1 || M.k !== "init" && !lu) return M.ty === "s" ? ["ADN : " + M.c0 + " devient " + M.c1, ["substitution" + ps + " : l'ARNm porte " + arn(M.c1), "substitution" + ps]] : M.ty === "i" ? ["Un " + M.b + " de plus dans l'ADN", ["insertion" + ps]] : [de + " de moins dans l'ADN", ["délétion" + ps]];
      if (M.k === "sans") return ["Protéine identique", ["la base ajoutée est avant AUG : le cadre reste le même", "la base ajoutée est avant AUG"], D.GREEN];
      if (!fini) return M.k === "faux" ? [a + " remplace " + o, ["le ribosome lit " + arn(M.c1) + " au lieu de " + arn(M.c0)], R] : M.k === "sil" ? [arn(M.c0) + " ou " + arn(M.c1) + " : toujours " + o, ["le code génétique est redondant"], D.GREEN] : M.k === "non" || arr && !M.plein ? ["Codon stop " + M.stop + " : arrêt", ["le ribosome libère la chaîne"], R] : st.fast ? ["Le cadre reste décalé", ["lecture accélérée jusqu'au prochain codon stop"], R] : ["Tout le cadre est décalé", ["chaque codon qui suit est lu autrement"], R];
      if (M.k === "sil") return ["Mutation silencieuse", [arn(M.c0) + " → " + arn(M.c1) + " : toujours " + o + ", protéine identique", "toujours " + o + " : protéine identique"], D.GREEN];
      if (M.k === "faux") return st.vue > 0.5 ? ["C'est la drépanocytose", ["l'hémoglobine S forme des fibres, le globule rouge se déforme", "le globule rouge se déforme en faucille"], R] : ["1 acide aminé changé sur 147", ["mutation faux-sens : " + a + " remplace " + o + " au n° " + (M.q + 1), "faux-sens : " + o + " → " + a + " au n° " + (M.q + 1)], R];
      return [M.n + " acides aminés au lieu de 147", [M.k === "non" ? "mutation non-sens : codon stop " + M.stop + " prématuré" : "cadre décalé, puis codon stop " + M.stop + " prématuré", "codon stop " + M.stop + " prématuré"], R]; }
    /* ---- gestes : toucher une base, glisser l'ARNm, tourner la protéine ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = null, dsA = p.y > 296 && p.y < 392, dsB = p.y > 402; if (dsA) G.b.forEach(function(z){ if (Math.abs(p.x - z[0]) < G.nw / 2 + 0.5 && p.y > 312 && p.y < 366 && z[1] < 120) h = z[1]; });
      if (type === "move"){ c.cv.style.cursor = h != null ? "pointer" : dsA ? "ew-resize" : dsB ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = dsA ? {k: "a", x: p.x, r: st.r, h: h, m: 0} : dsB ? {k: "b", x: p.x, y: p.y, m: 0} : null; if (st.drag){ var fige = demo.on; stop(); if (fige) st.mu = 1; } }
      if (type === "drag" && st.drag){ var d = st.drag; d.m = Math.max(d.m, Math.abs(p.x - (d.x0 == null ? (d.x0 = d.x) : d.x0))); if (d.k === "a"){ if (d.m > 5 && M.k !== "init"){ st.mu = 1; st.r = D.clamp(d.r - (p.x - d.x) / G.cw, 1, bout()); st.fin = 0; st.vue = 0; st.v = null; st.fast = false; } } else { st.yaw += (p.x - d.x) * 0.012; st.pit = D.clamp(st.pit + (p.y - d.y) * 0.01, -1.2, 1.2); d.x = p.x; d.y = p.y; } }
      if (type === "up" && st.drag){ var e = st.drag; st.drag = null; if (e.m <= 5){ if (e.k === "b" && M.dre && st.fin > 0) st.v = st.vue > 0.5 ? 0 : 1; if (e.k === "a" && e.h != null) mute(e.h); } }
      k.redraw(); });
    function mute(j){ var L = ["A", "T", "G", "C"], b = nb.value; if (ty.value === "s"){ if (j === M.p || b === HBB[j]) do { b = L[(L.indexOf(b) + 1) % 4]; } while (b === HBB[j]); nb.set(b); } pos.set(j + 1); neuf(); }
    /* ---- dessin : protéine en trois dimensions ---- */
    function forme(i, n, f, court){ var a, x, y, z, j; if (court){ x = (i - (n - 1) / 2) * 2.7; y = 7 * Math.sin(i * 0.62 + 0.5 + 0.25 * Math.sin(st.T * 0.9)) + 3 * Math.sin(i * 0.23 + st.T * 0.5); z = 6 * Math.cos(i * 0.5 + 0.3 * Math.sin(st.T * 0.7)); if (n > 34){ a = 34 / n; x *= a; y *= 1.5; z *= 1.5; } } else { a = i * 0.21; x = 17 * Math.sin(a + 0.3 * Math.sin(st.T * 0.6)); y = 16.5 * Math.cos(a * 0.83 + 1); z = 16 * Math.sin(a * 0.61 + 2); }
      if (f > 0 && i < NT){ j = 3 * i; x = D.lerp(x, GLO[j] / 10, f); y = D.lerp(y, GLO[j + 1] / 10, f); z = D.lerp(z, GLO[j + 2] / 10, f); } return [x, y, z]; }
    function proteine(ctx, cx, cy, sc, n, nf, f, col){ if (n < 1) return; var cyw = Math.cos(st.yaw), syw = Math.sin(st.yaw), cp = Math.cos(st.pit), sp = Math.sin(st.pit), P = [], Q = [], R = [], i, m, court = nf < NT, ns = f > 0.4 ? 3 : 2, w = sc * (court && nf < 34 ? 2.6 : f > 0.4 ? 1.75 : 2), cl = D.nt(ctx, CH), cr = D.nt(ctx, D.RED), dk = D.dk(ctx), fond = dk ? "#16243a" : "#ffffff", mx = 0, my = 0, mz = 0;
      for (i = 0; i < n; i++){ var v = forme(i, court ? nf : NT, f, court); P.push(v); mx += v[0] / n; my += v[1] / n; mz += v[2] / n; }
      P = P.map(function(v){ var x = v[0] - mx, y0 = v[1] - my, z0 = v[2] - mz, xx = x * cyw + z0 * syw, z = -x * syw + z0 * cyw, y = y0 * cp - z * sp; z = y0 * sp + z * cp; if (court && nf < 34){ xx = x; y = y0 * cyw + z0 * syw; z = -y0 * syw + z0 * cyw; } return [cx + xx * sc, cy + y * sc, z]; });
      function cr1(a, b, c, d, t, q){ return 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t); }
      for (i = 0; i < n - 1; i++) for (m = 0; m < ns; m++){ var A = P[Math.max(0, i - 1)], B = P[i], C = P[i + 1], Z = P[Math.min(n - 1, i + 2)], t = m / ns; R.push([cr1(A, B, C, Z, t, 0), cr1(A, B, C, Z, t, 1), cr1(A, B, C, Z, t, 2), i + (m > ns / 2 ? 1 : 0)]); } R.push([P[n - 1][0], P[n - 1][1], P[n - 1][2], n - 1]);
      for (i = 1; i < R.length; i++) Q.push([(R[i][2] + R[i - 1][2]) / 2, i, 0]); for (i = 0; i < n; i++) if (col[i] && (col[i] === 2 || !court || nf < 34)) Q.push([P[i][2] + 2.5, i, 1]); Q.sort(function(a, b){ return a[0] - b[0]; });
      D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; if (n === 1 && !col[0]) ball(ctx, P[0][0], P[0][1], w * 0.6, cl, 1); Q.forEach(function(q){ if (q[2]){ var a = P[q[1]], c2 = col[q[1]] === 2; ball(ctx, a[0], a[1], sc * (c2 ? 2.3 : court ? 1.75 : 2.7), c2 ? (dk ? "#dbe8f8" : "#123a66") : cr, 1); return; }
          var g = R[q[1]], h = R[q[1] - 1], u = D.clamp((q[0] + 17) / 34, 0, 1), base = hx(col[h[3]] === 1 && court ? cr : cl), cc = D.mix(D.mix(base, fond, 0.58), base, 0.15 + 0.85 * u); [[D.shade(cc, -0.42), w + 1.7, 0], [cc, w, 0], [D.shade(cc, 0.45), w * 0.3, -w * 0.2]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); ctx.moveTo(h[0] + z[2], h[1] + z[2]); ctx.lineTo(g[0] + z[2], g[1] + z[2]); ctx.stroke(); }); }); ctx.restore(); }); }
    function hx(z){ if (z[0] === "#") return z; var m = z.match(/[\d.]+/g); return "#" + [0, 1, 2].map(function(i){ return ("0" + Math.round(+m[i]).toString(16)).slice(-2); }).join(""); }
    /* globule rouge : du disque (m = 0) à la faucille (m = 1) */
    function globule(ctx, cx, cy, R, m){ var P = [], i, N = 72, a, x, y, u; for (i = 0; i < N; i++){ a = i / N * 6.28319; x = Math.cos(a); y = Math.sin(a); u = x * 1.32; var ys = y < 0 ? -0.95 * Math.pow(1 - x * x, 0.62) + 0.42 : 0.42 - 0.34 * Math.pow(1 - x * x, 0.75); P.push([D.lerp(x, u, m) * R, D.lerp(y * 0.94, ys, m) * R]); }
      D.raw(ctx, function(){ var dk = D.dk(ctx); ctx.save(); ctx.translate(cx, cy + 4 * m); ctx.rotate(-0.38 * m + 0.05 * Math.sin(st.T * 1.1)); function tr(){ ctx.beginPath(); P.forEach(function(p, j){ if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); } ctx.save(); if (!dk){ ctx.shadowColor = "rgba(120,20,15,.32)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5; } tr(); ctx.fillStyle = "#c93f33"; ctx.fill(); ctx.restore();
        ctx.save(); tr(); ctx.clip(); ctx.fillStyle = D.rad(ctx, -R * 0.3, -R * 0.4, R * 0.1, R * 1.5, [[0, "#ee8272"], [0.45, "#d04a3c"], [1, "#94231b"]]); ctx.fillRect(-2 * R, -2 * R, 4 * R, 4 * R); ctx.globalAlpha = 1 - m; ctx.fillStyle = D.rad(ctx, 0, 2, R * 0.08, R * 0.56, [[0, "#a9332a"], [0.55, "rgba(180,58,46,.75)"], [1, "rgba(208,74,60,0)"]]); ctx.fillRect(-R, -R, 2 * R, 2 * R); ctx.strokeStyle = "rgba(255,205,195,.5)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(0, 0, R * 0.52, 0.35, 2.2); ctx.stroke();
        ctx.globalAlpha = m; ctx.strokeStyle = "rgba(255,214,204,.6)"; ctx.lineWidth = 1.3; for (i = 0; i < 6; i++){ var dy = -R * (0.42 - i * 0.12); ctx.beginPath(); ctx.moveTo(-R * 1.1, R * 0.4 + dy * 0.1); ctx.quadraticCurveTo(0, 2 * dy - R * 0.1, R * 1.1, R * 0.4 + dy * 0.1); ctx.stroke(); } ctx.restore(); tr(); ctx.strokeStyle = dk ? "#f0a196" : "#8c2018"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); }); }
    /* contour qui bat autour d'une base à toucher */
    function signal(ctx, x, y, nw, hp){ var u = (st.T * 0.8) % 1, m = 1 + 5 * u; ctx.save(); ctx.strokeStyle = D.INK; ctx.globalAlpha *= 0.85 * (1 - u); ctx.lineWidth = 2.4; D.rr(ctx, x - nw / 2 + 1 - m, y - hp / 2 - m, nw - 2 + 2 * m, hp + 3 + 2 * m, 5); ctx.stroke(); ctx.restore(); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), i, j, L = M.L, n = M.n, init = M.k === "init", r = D.clamp(st.r, 1, Math.max(1, n + 0.5)), kk = Math.floor(r), e = r - kk, arret = !init && kk >= n, na = init ? 0 : arret ? n : kk + (e >= 0.45 ? 1 : 0), sh = arret ? n : kk + E(e, 0.58, 1), rel = arret ? D.ease(e / 0.5) : 0, mu = D.ease(st.mu), fini = st.mu >= 1 && st.r >= bout() - 0.01;
      var h = on ? titre(t) : null, z = on ? [h[1], h[2], h[3] ? (t >= 5 && t < 6.8 || t > 8 ? D.RED : D.INK) : D.INK] : titre2(na); D.head(ctx, W, [[z[0], z[2] || D.INK]], z[1], null);
      var Y1 = 90, HA = 304, nw = mob ? 17.6 : 22, cw = 3 * nw + (mob ? 8 : 11), cx = W / 2, xA = cx + cw / 2, xP = cx - cw / 2, yb = 232, R = mob ? 14 : 15.5, pas = mob ? 28.6 : 32, yp = 334, hp = 25; G.nw = nw; G.cw = cw; G.b = [];
      D.card(ctx, 10, Y1, W - 20, HA); ctx.save(); D.rr(ctx, 11, Y1 + 1, W - 22, HA - 2, 11); ctx.clip();
      /* ribosome : petite et grande sous-unités */
      var ec = init ? 14 : 7 * rel; D.raw(ctx, function(){ var a = dk ? ["#4b5672", "#323c55", "#8592b3"] : ["#f3ede1", "#d5c8ae", "#a8966f"]; function corps(fn, y0, y1){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(70,55,20,.22)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; } fn(); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, [[0, a[0]], [1, a[1]]]); ctx.fill(); ctx.restore(); fn(); ctx.strokeStyle = a[2]; ctx.lineWidth = 1.6; ctx.stroke(); }
        var b = cw * 1.42; corps(function(){ ctx.beginPath(); ctx.moveTo(cx - b, 326 + ec); ctx.bezierCurveTo(cx - b * 1.05, 372 + ec, cx - b * 0.7, 386 + ec, cx - b * 0.2, 383 + ec); ctx.bezierCurveTo(cx + b * 0.4, 392 + ec, cx + b * 1.08, 380 + ec, cx + b, 326 + ec); ctx.bezierCurveTo(cx + b * 0.5, 317 + ec, cx - b * 0.5, 317 + ec, cx - b, 326 + ec); ctx.closePath(); }, 318, 388);
        corps(function(){ var u = -ec; ctx.beginPath(); ctx.moveTo(cx - b * 1.02, 318 + u); ctx.bezierCurveTo(cx - b * 1.22, 262 + u, cx - b * 0.98, 214 + u, cx - b * 0.56, 206 + u); ctx.bezierCurveTo(cx - b * 0.36, 186 + u, cx + b * 0.2, 186 + u, cx + b * 0.42, 203 + u); ctx.bezierCurveTo(cx + b * 1.02, 206 + u, cx + b * 1.22, 266 + u, cx + b * 1.02, 318 + u); ctx.bezierCurveTo(cx + b * 0.5, 326 + u, cx - b * 0.5, 326 + u, cx - b * 1.02, 318 + u); ctx.closePath(); }, 190, 324);
        /* tunnel de sortie de la chaîne, places des ARNt */
        ctx.strokeStyle = dk ? "rgba(15,24,42,.5)" : "rgba(120,100,60,.2)"; ctx.lineWidth = R * 2 + 5; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(xP, yb); ctx.lineTo(xP, 194 - ec); ctx.stroke(); [xP, xA].forEach(function(x){ D.rr(ctx, x - cw * 0.46, 214, cw * 0.92, 106, 12); ctx.fillStyle = dk ? "rgba(15,24,42,.35)" : "rgba(255,255,255,.5)"; ctx.fill(); }); });
      /* ARNm */
      function X(j, i0){ var q = Math.floor((j - i0) / 3), m = (j - i0) - 3 * q; return xA + (q - sh) * cw + (m - 1) * nw; }
      var i0 = Math.max(0, M.i0), dl = M.ty === "i" ? 1 : M.ty === "d" ? -1 : 0, B = [], jm = Math.floor((sh - (cx + cw) / cw) * 3) - 4, jM = jm + Math.ceil(W / cw + 3) * 3 + 6; for (j = Math.max(0, jm); j < Math.min(444, jM); j++){ var mo = j === M.p, x0 = X(j, 0), x1 = X(j + (j >= M.p && !(mo && dl < 0) ? dl : 0), i0), x = D.lerp(x0, x1, dl ? E(mu, 0.25, 0.85) : mu); B.push({j: j, x: x, b: arn(HBB[j]), al: 1, dy: 0, mo: mo}); }
      var bm = B.filter(function(q){ return q.mo; })[0], xm = null; if (M.k !== "same"){ var lb = E(mu, 0, 0.45), ar = E(mu, 0.45, 1); if (bm){ xm = bm.x; if (M.ty !== "i"){ bm.dy = -34 * lb; bm.al = 1 - lb; } if (M.ty !== "d") B.push({j: M.p, x: M.ty === "i" ? D.lerp(X(M.p, 0), X(M.p, i0), mu) - (1 - E(mu, 0.25, 0.85)) * nw * 0.5 : bm.x, b: arn(M.b), al: ar, dy: -34 * (1 - ar), neuf: 1}); if (M.ty === "i") xm = B[B.length - 1].x; if (M.ty === "d") xm = X(M.p, 0) - E(mu, 0.25, 0.85) * nw * 0.5; } }
      D.raw(ctx, function(){ /* un fond par codon : le cadre de lecture */ function cadre(i0, S, al){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= al; for (var q = Math.max(0, Math.floor(sh - W / cw / 2) - 2); q < sh + W / cw / 2 + 2; q++){ if (3 * q + i0 > 443) break; var xq = X(3 * q + 1 + i0, i0), ch = S === 1 && q < n && M.dif[q], fi = S === 1 ? q === n && !init : q === NT; D.rr(ctx, xq - 1.5 * nw - 1.5, yp - hp / 2 - 4, 3 * nw + 3, hp + 16, 6); ctx.fillStyle = ch || fi ? (dk ? "rgba(232,120,110,.34)" : "rgba(200,55,45,.17)") : dk ? "rgba(150,180,230,.2)" : "rgba(60,85,125,.13)"; ctx.fill(); if (fi){ ctx.strokeStyle = D.nt(ctx, D.RED); ctx.lineWidth = 2; ctx.stroke(); } } ctx.restore(); }
        if (dl || M.k === "same" ) { cadre(0, 0, 1 - E(mu, 0.2, 0.6)); cadre(i0, 1, E(mu, 0.5, 0.95)); } else { cadre(0, 0, 1 - mu); cadre(i0, 1, mu); }
        var yl = yp + hp / 2 + 5, fx = B.filter(function(q){ return !q.neuf; }), xg = Math.max(12, fx[0].j === 0 ? fx[0].x - nw * 0.5 - 14 : 12), xd = Math.min(W - 12, fx[fx.length - 1].j === 443 ? fx[fx.length - 1].x + nw * 0.5 + 14 : W - 12); tube(ctx, [[xg, yl], [xd, yl]], 7, dk ? "#8fa3c4" : "#7b8aa3");
        B.forEach(function(q){ var bo = Math.min(D.u(q.x - nw / 2, 9, 21), D.u(W - q.x - nw / 2, 9, 21)); if (q.al * bo <= 0.02) return; ctx.save(); ctx.globalAlpha *= q.al * bo; var y = yp + q.dy, l = nw - 3; D.rr(ctx, q.x - l / 2, y - hp / 2, l, hp + 3, 4); ctx.fillStyle = D.lin(ctx, q.x - l / 2, 0, q.x + l / 2, 0, [[0, D.shade(BC[q.b], 0.12)], [0.35, BC[q.b]], [1, D.shade(BC[q.b], -0.22)]]); ctx.fill(); if (q.neuf || q.mo && st.mu > 0 && M.k !== "same" && M.ty !== "i"){ ctx.strokeStyle = dk ? "#ffffff" : D.RED; ctx.lineWidth = 2.4; D.rr(ctx, q.x - l / 2 - 1.5, y - hp / 2 - 1.5, l + 3, hp + 6, 5); ctx.stroke(); } if (bo > 0.45) D.T(ctx, q.b, q.x, y + 1, {s: mob ? 14 : 15.5, w: 800, c: "#ffffff"}); ctx.restore(); if (!(q.mo && M.ty === "d" && mu > 0.3)) if (bo > 0.45) G.b.push([q.x, q.j]); }); });
      /* repère de la mutation */
      if (xm != null && st.mu > 0 && M.k !== "same" && xm > 16 && xm < W - 16){ var tm = "ADN : " + (M.ty === "s" ? M.o + " → " + M.b : M.ty === "i" ? "+ " + M.b : "− " + M.o), wt = D.tagW(ctx, tm, 13); ctx.save(); ctx.globalAlpha *= D.u(st.mu, 0, 0.3); ctx.fillStyle = D.RED; ctx.beginPath(); ctx.moveTo(xm, 358); ctx.lineTo(xm - 6, 367); ctx.lineTo(xm + 6, 367); ctx.closePath(); ctx.fill(); D.tag(ctx, tm, D.clamp(xm, 16 + wt / 2, W - 16 - wt / 2), 377, {s: 13, c: D.RED}); ctx.restore(); }
      if (!on && bm && st.mu >= 1 && fini && M.k !== "init"){ j = G.b.filter(function(q){ return q[1] < 120 && q[0] > 30 && q[0] < W - 30; }); if (j.length) signal(ctx, j[Math.floor(j.length / 2)][0], yp, nw, hp); }
      if (init){ j = G.b.filter(function(q){ return q[1] === M.p; })[0]; if (j) signal(ctx, j[0], yp, nw, hp); }
      /* ARN de transfert et chaîne */
      var pts = [[xA, yb], [xP, yb], [xP, 186]], ra = 17, xg2 = 10 + R + 9 + ra, a; function arc(x, y, a0, a1){ for (a = 0; a <= 8; a++) pts.push([x + ra * Math.cos(D.lerp(a0, a1, a / 8)), y + ra * Math.sin(D.lerp(a0, a1, a / 8))]); } arc(xP - ra, 186, 0, -Math.PI / 2); arc(xg2, 169 - ra, Math.PI / 2, 1.5 * Math.PI); pts.push([W + 60, 169 - 2 * ra]);
      var SL = [0]; for (i = 1; i < pts.length; i++) SL.push(SL[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) * (i > 3 && i < 12 || i > 12 && i < 21 ? 0.74 : 1)); function sur(d){ for (var m = 1; m < pts.length - 1; m++) if (SL[m] >= d) break; var f = (d - SL[m - 1]) / ((SL[m] - SL[m - 1]) || 1); return [D.lerp(pts[m - 1][0], pts[m][0], f), D.lerp(pts[m - 1][1], pts[m][1], f)]; }
      function lieu(u){ return u <= 0 ? [D.lerp(xP, xA, -u), yb] : sur(cw + u * pas); }
      function arnt(x, q, al, dy){ if (al <= 0.02 || q < 0 || q >= n) return; var co = L[q].c; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(0, dy); var cg = dk ? "#6fbfae" : "#4d9c8a", w = mob ? 11 : 13; tube(ctx, [[x, yb + R - 2], [x, 301]], w, cg); tube(ctx, [[x - w * 1.35, 273], [x + w * 1.35, 273]], w * 0.92, cg); for (var m = 0; m < 3; m++){ var xx = x + (m - 1) * nw, l = nw - 3, b = CPL[co[m]]; D.rr(ctx, xx - l / 2, 300, l, 17, 4); ctx.fillStyle = D.shade(BC[b], dk ? 0.12 : 0.3); ctx.fill(); D.T(ctx, b, xx, 309, {s: mob ? 13 : 14, w: 800, c: "#ffffff"}); } ctx.restore(); }); }
      if (!init){ if (!arret){ var ap = E(e, 0, 0.42); arnt(xP - (sh - kk) * cw, kk - 1, 1 - E(e, 0.58, 0.9), 0); arnt(xA - (sh - kk) * cw + (1 - ap) * 34, kk, ap, -(1 - ap) * 26); } else arnt(xP - rel * 26, n - 1, 1 - rel, 0);
        var La = []; for (i = Math.max(0, na - 48); i < na; i++){ var u = sh - 1 - i + 1.6 * rel, q = lieu(u), al = 1; if (i === kk && !arret){ var a2 = E(e, 0, 0.42); q = [q[0] + (1 - a2) * 34, q[1] - (1 - a2) * 26]; } La.push([q[0], q[1], i, al]); }
        if (!arret && e < 0.45 && kk < n){ var a3 = E(e, 0, 0.42); La.push([xA + (1 - a3) * 34, yb - (1 - a3) * 26, kk, a3]); }
        D.raw(ctx, function(){ var lien = La.filter(function(q){ return q[2] < na; }); if (lien.length > 1) for (i = 1; i < lien.length; i++) if (lien[i - 1][0] < W - R - 14) D.line(ctx, [lien[i - 1], lien[i]], dk ? "#8fa3c4" : "#6d7f9c", 6); La.forEach(function(q){ var bo = D.u(W - q[0] - R, 6, 18); if (bo <= 0) return; q[3] *= bo; var ch = M.dif[q[2]] && st.mu >= 0.5; ball(ctx, q[0], q[1], R, ch ? (dk ? "#d9574c" : D.RED) : (dk ? "#4c86c6" : CH), q[3]); if (q[3] > 0.6) D.T(ctx, L[q[2]].a, q[0], q[1] + 0.5, {s: mob ? 12.2 : 13, w: 800, c: "#ffffff"}); }); }); }
      if (arret && M.stop){ ctx.save(); ctx.globalAlpha *= D.u(e, 0, 0.25); D.raw(ctx, function(){ var sR = mob ? 24 : 28, P = []; for (a = 0; a < 8; a++) P.push([xA + sR * Math.cos((a + 0.5) * Math.PI / 4), 264 + sR * Math.sin((a + 0.5) * Math.PI / 4)]); ctx.beginPath(); P.forEach(function(p, m){ if (m) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "#d9574c" : D.RED; ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.stroke(); D.T(ctx, "STOP", xA, 264.5, {s: mob ? 13 : 15, w: 800, c: "#ffffff"}); }); ctx.restore(); }
      ctx.restore();
      /* textes de la carte du haut */
      var kc = init ? -1 : arret ? n : kk, s1 = mob ? 13.5 : 15; D.T(ctx, "ARNm lu par le ribosome", 24, Y1 + 19, {s: mob ? 13.5 : 14.5, w: 800, a: "left"}); if (kc >= 0 && !st.fast) D.T(ctx, "codon n° " + (kc + 1), W - 24, Y1 + 19, {s: mob ? 13.5 : 14.5, w: 800, a: "right", c: D.MUT});
      if (st.fast) D.T(ctx, mob ? "accéléré" : "lecture accélérée", W - 24, Y1 + 19, {s: mob ? 13.5 : 14.5, w: 800, a: "right", c: D.MUT});
      if (init) D.T(ctx, "aucune chaîne", W / 2, 158, {s: 16, w: 800, c: D.RED});
      else if (!st.fast){ var ch = !arret && M.dif[kk] && st.mu >= 0.5, tc = arret ? M.stop : L[kk].c, ta = arret ? "stop" : e >= 0.3 ? L[kk].a : "?", col = arret || ch ? D.RED : D.INK; D.T(ctx, tc + " → " + ta, W - 24, 174, {s: mob ? 15 : 17, w: 800, a: "right", c: col, halo: D.halo(ctx)}); if ((ch && e >= 0.3 || arret && n < NT) && WT[kc]) D.T(ctx, "au départ : " + WT[kc].a, W - 24, 194, {s: 13, w: 700, a: "right", c: D.MUT, halo: D.halo(ctx)}); }
      /* ---- carte du bas : la protéine, puis le globule rouge ---- */
      var Y2 = 402, HB = 208, xL = W * 0.268, xR = W * 0.732, yc = Y2 + 106, sc = Math.min(3.75, (W / 2 - 24) / 39), sR = M.plein ? sc : Math.min(sc, (W / 2 - 40) / (Math.min(34, n) * 2.7)); D.card(ctx, 10, Y2, W - 20, HB); D.raw(ctx, function(){ D.line(ctx, [[W / 2, Y2 + 14], [W / 2, Y2 + HB - 14]], dk ? "rgba(130,160,210,.2)" : "rgba(19,35,58,.1)", 1.2); });
      D.T(ctx, "au départ", xL, Y2 + 19, {s: mob ? 13.5 : 14.5, w: 800}); D.T(ctx, "après la mutation", xR, Y2 + 19, {s: mob ? 13.5 : 14.5, w: 800});
      ctx.save(); D.rr(ctx, 11, Y2 + 1, W - 22, HB - 2, 11); ctx.clip(); var vu = st.vue; if (vu < 1){ ctx.save(); ctx.globalAlpha *= 1 - vu; var c0 = {}, c1 = {}, fo = M.plein ? 0.7 + 0.3 * E(st.fin, 0, 1.1) : 0; if (M.un >= 0 && na > M.un && M.plein) c0[M.un] = 2; proteine(ctx, xL, yc, sc, NT, NT, 1, c0); for (i = 0; i < na; i++) if (M.dif[i] && st.mu >= 0.5) c1[i] = 1; if (na > 0) proteine(ctx, xR, yc, sR, na, n, fo, c1); else D.T(ctx, "aucune", xR, yc, {s: 16, w: 800, c: D.RED}); ctx.restore(); }
      if (vu > 0){ ctx.save(); ctx.globalAlpha *= vu; globule(ctx, xL, yc, mob ? 52 : 58, 0); globule(ctx, xR, yc, mob ? 52 : 58, E(vu, 0.35, 1)); ctx.restore(); }
      ctx.restore(); var y3 = Y2 + HB - 17, s3 = mob ? 13.5 : 15; if (vu > 0.5){ D.T(ctx, "globule rouge souple", xL, y3, {s: mob ? 12.6 : 14.5, w: 800}); D.T(ctx, "en faucille, rigide", xR, y3, {s: mob ? 12.6 : 14.5, w: 800, c: D.RED}); } else { D.T(ctx, "147 acides aminés", xL, y3, {s: s3, w: 800}); if (!init) D.T(ctx, (fini ? "" : "en cours : ") + na + (fini ? " acides aminés" : ""), xR, y3, {s: s3, w: 800, c: fini ? (M.plein ? (M.nd ? D.INK : D.GREEN) : D.RED) : D.MUT}); }
      V.end();
      /* ---- cases et note ---- */
      var lu = init ? st.mu >= 1 : M.k === "same" || M.k === "sans" ? fini : (na > M.q || arret) && st.mu >= 1, lab = {same: "aucune", init: "codon AUG perdu", sil: "silencieuse", sans: "insertion avant AUG", faux: "faux-sens", non: "non-sens", dec: "décalage du cadre"}[M.k];
      if (on) lu = t >= TB ? t >= 16.4 : t >= 5; var vm = on ? (t >= TB || t >= 1.9) : true; cnb.style.display = ty.value === "d" ? "none" : "";
      ro.set(0, !vm ? "?" : M.ty === "s" ? M.c0 + " → " + M.c1 : (M.ty === "i" ? "+ " + M.b : "− " + M.o) + " en position " + (M.p + 1)); ro.set(1, lu ? lab : "?"); ro.set(2, !(on ? st.fin > 0 : fini) ? "?" : init ? "aucune chaîne" : M.k === "faux" ? "1 (le n° " + (M.q + 1) + ")" : M.k === "dec" ? (M.un < 0 ? "0, chaîne coupée" : "dès le n° " + (M.un + 1)) : M.k === "non" ? "0, chaîne coupée" : "0"); ro.set(3, !(on ? st.fin > 0 : fini) ? "?" : init ? "aucune" : n + " acides aminés");
      var g = "Séquence humaine réelle, brin codant de l'ADN ; l'ARNm porte U à la place de T. Le repliement est schématique. Les acides aminés sont comptés avec la méthionine du départ, retirée ensuite. ", w1 = M.L[M.q];
      if (on) nt(g); else if (!fini) nt(g + "Fais glisser l'ARNm pour revenir en arrière ou avancer.");
      else nt((M.k === "faux" ? "Le codon n° " + (M.q + 1) + " donne " + art(w1.a) + " au lieu " + de(WT[M.q].a) + ". " + (M.dre ? "C'est la mutation de la drépanocytose. La maladie apparaît quand les deux allèles sont mutés : l'hémoglobine S forme des fibres quand le dioxygène manque, et le globule rouge devient rigide. Avec un seul allèle muté, on est le plus souvent en bonne santé. Touche la carte du bas pour passer de la protéine au globule rouge. " : "L'effet d'un seul changement dépend de sa place dans la protéine : il peut être nul ou grave, ce dessin ne le prédit pas. ") : M.k === "sil" ? "Les codons " + arn(M.c0) + " et " + arn(M.c1) + " codent tous les deux " + art(WT[M.q].a) + " : le code génétique est redondant. " : M.k === "non" ? "Le codon n° " + (M.q + 1) + " devient un codon stop : la chaîne s'arrête à " + n + " acides aminés. " + (M.p === 117 ? "Cette mutation, fréquente autour de la Méditerranée, provoque une bêta-thalassémie, grave quand les deux allèles sont mutés. " : "") : M.k === "dec" ? "Une base " + (M.ty === "i" ? "de plus" : "de moins") + " : les bases sont regroupées autrement par trois à partir du codon n° " + (M.q + 1) + ", jusqu'au codon stop " + M.stop + " rencontré après " + n + " acides aminés. " : M.k === "init" ? "Sans le codon AUG, le ribosome ne sait plus où commencer. " : M.k === "sans" ? "Le ribosome commence toujours au codon AUG : le cadre de lecture est le même. " : "") + g, M.k === "sil" || M.k === "sans" || M.k === "same" ? "ok" : "warn"); }
    function voy(a){ return /^[aeiouyhéè]/i.test(LONG[a]); } function masc(a){ return /^(acide|tryptophane)/.test(LONG[a]); }
    function art(a){ return (masc(a) ? "un " : "une ") + LONG[a] + " (" + a + ")"; } function de(a){ return "d'" + (masc(a) ? "un " : "une ") + LONG[a] + " (" + a + ")"; }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (!(st.drag && st.drag.k === "b")) st.yaw += dt * 0.45;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (!(st.drag && st.drag.k === "a" && st.drag.m > 5)){ var B1 = bout(), reste = M.n - st.r, lent = M.q + (M.k === "dec" ? 11 : 2.6);
        if (st.mu < 1) st.mu = Math.min(1, st.mu + dt / 1.1); else if (st.r < B1 - 1e-6){ st.fast = st.r > lent && reste > 2.5; st.r = Math.min(B1, st.r + dt * (st.fast ? Math.max(6, Math.min(80, reste * 2.4)) : reste < 0 ? 1.1 : st.r < M.q + 1.2 ? 1.05 : 2.4)); if (st.r >= B1 - 1e-6) st.fast = false; }
        else { st.fin += dt; var cb = M.dre ? (st.v == null ? (st.fin > 3 ? 1 : 0) : st.v) : 0; st.vue += D.clamp(cb - st.vue, -dt / 0.6, dt / 0.6); } }
      render(); }).play();
  }
});
})();
/* </v8 b6-c04-mutation> */


var LEN = {1: 248, 2: 242, 3: 198, 4: 190, 5: 181, 6: 171, 7: 159, 8: 145, 9: 138, 10: 134, 11: 135, 12: 133, 13: 114, 14: 107, 15: 102, 16: 90, 17: 83, 18: 80, 19: 59, 20: 64, 21: 47, 22: 51, X: 156, Y: 57};
var KAR = {
  xx: ["46,XX : femme normale", {}, "XX", "Caryotype normal féminin."],
  xy: ["46,XY : homme normal", {}, "XY", "Caryotype normal masculin."],
  t21: ["47,XX,+21 : trisomie 21", {21: 3}, "XX", "Trois chromosomes 21 (syndrome de Down). L'âge de la mère augmente le risque d'une non-disjonction."],
  t18: ["47,XX,+18 : trisomie 18", {18: 3}, "XX", "Trois chromosomes 18 (syndrome d'Edwards), très grave."],
  t13: ["47,XY,+13 : trisomie 13", {13: 3}, "XY", "Trois chromosomes 13 (syndrome de Patau), très grave."],
  tu: ["45,X : syndrome de Turner", {}, "X", "Un seul chromosome X : femme de petite taille, souvent stérile."],
  kl: ["47,XXY : syndrome de Klinefelter", {}, "XXY", "Homme avec un chromosome X de plus ; souvent diagnostiqué à l'adolescence ou à l'âge adulte."],
  xxx: ["47,XXX : triple X", {}, "XXX", "Femme avec un X supplémentaire ; souvent peu ou pas de signes."],
  xyy: ["47,XYY", {}, "XYY", "Homme avec un Y supplémentaire ; souvent peu de signes."]
};
/* <v8 b6-c04-caryotype> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : non-disjonction suivie à travers les deux divisions, gamète choisi, fécondation, caryotype qui se complète */
/* petites aides propres à cette simulation */
function rng(s){ return function(){ s = (s * 48271) % 2147483647; return s / 2147483647; }; }
function E(t, a, b){ return D.ease(D.u(t, a, b)); }
function keys2(t, K){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], (t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[K.length - 1][1]; }
function ptr(c, V, fn){ var last = {x: 0, y: 0}, on = false; c.pointer(function(ty, z){ last = V.pt(z); if (ty === "down") on = true; if (ty === "up") on = false; fn(ty, last); }); c.cv.addEventListener("pointercancel", function(){ if (on){ on = false; fn("up", last); } }); }
/* cellules qui se divisent, chromosomes en volume, fuseau, spermatozoïde. Couleurs : MA et PA = les deux homologues, TR = chromosome apporté par l'autre gamète */
var G = (function(){
  var g = {}, TAU = 6.28319;
  g.MA = "#c4502f"; g.PA = "#2a66b8"; g.TR = "#2f8f63"; g.GR = "#8b97a8";
  g.ST = { cel: {f: ["#fbfdff", "#dde8f5", "#a9bfda"], e: "#7793b8", df: ["#456794", "#2a4467", "#152740"], de: "#8db0df"},
    ovo: {f: ["#fffaf0", "#f6e8c9", "#dcbd80"], e: "#b98f48", df: ["#7d6640", "#574629", "#33290f"], de: "#deb670"},
    glo: {f: ["#fbfaf6", "#e6e2d6", "#bdb59e"], e: "#968b70", df: ["#6b6450", "#4a4536", "#2a2719"], de: "#c9bf9f"},
    off: {f: ["#fafbfc", "#e9edf2", "#ccd4de"], e: "#a5b0bf", df: ["#2c3b52", "#22304a", "#18243a"], de: "#53657f"} };
  /* contour de deux cercles A et B = [x, y, r] reliés par un sillon de rayon rho ; renvoie 0 (un cercle), 1 (reliés), 2 (séparés) */
  g.duo = function(ctx, A, B, rho){ var dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ph = Math.atan2(dy, dx), big = A[2] >= B[2] ? A : B; ctx.beginPath();
    if (L <= Math.abs(A[2] - B[2]) + 0.05){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    var a = A[2] + rho, b = B[2] + rho, xh = (a * a - b * b + L * L) / (2 * L), h2 = a * a - xh * xh, h = h2 > 0 ? Math.sqrt(h2) : 0;
    if (h <= rho + 0.05 && xh > L){ ctx.arc(big[0], big[1], big[2], 0, TAU); return 0; }
    if (h <= rho + 0.05){ ctx.arc(A[0], A[1], A[2], 0, TAU); ctx.closePath(); ctx.moveTo(B[0] + B[2], B[1]); ctx.arc(B[0], B[1], B[2], 0, TAU); ctx.closePath(); return 2; }
    function P(x, y){ var c = Math.cos(ph), s = Math.sin(ph); return [A[0] + x * c - y * s, A[1] + x * s + y * c]; } var F1 = P(xh, -h), F2 = P(xh, h), t1 = Math.atan2(h, xh), t2 = Math.atan2(h, xh - L);
    ctx.arc(A[0], A[1], A[2], ph + t1, ph + TAU - t1); ctx.arc(F1[0], F1[1], rho, ph + Math.atan2(h, -xh), ph + Math.atan2(h, L - xh), true); ctx.arc(B[0], B[1], B[2], ph - t2, ph + t2); ctx.arc(F2[0], F2[1], rho, ph + Math.atan2(-h, L - xh), ph + Math.atan2(-h, -xh), true); ctx.closePath(); return 1; };
  var GN = []; (function(){ var r = rng(41), i; for (i = 0; i < 26; i++) GN.push([Math.sqrt(r()) * 0.9, r() * TAU, r(), r()]); })();
  /* cellule en volume, seule (A) ou en train de se diviser (A, B, rho) ; o = {al, T (temps, pour les granules), gr (nombre de granules), lw, plat} */
  g.cell = function(ctx, st, A, B, rho, o){ o = o || {}; var dk = D.dk(ctx), s = g.ST[st], f = dk ? s.df : s.f, R = B ? [A, B] : [A], L = B ? Math.hypot(B[0] - A[0], B[1] - A[1]) : 0; if (B && L <= Math.abs(A[2] - B[2]) + 0.05){ R = [A[2] >= B[2] ? A : B]; B = null; A = R[0]; }
    function tr(){ if (B) g.duo(ctx, A, B, rho); else { ctx.beginPath(); ctx.arc(A[0], A[1], A[2], 0, TAU); } }
    D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.save(); if (!dk && !o.plat){ ctx.shadowColor = "rgba(40,60,95,.26)"; ctx.shadowBlur = 5 + A[2] * 0.14; ctx.shadowOffsetY = 2 + A[2] * 0.05; } tr(); ctx.fillStyle = f[1]; ctx.fill(); ctx.restore();
      ctx.save(); tr(); ctx.clip(); R.forEach(function(q, i){ ctx.save(); if (B){ var O = R[1 - i], a = q[2] + rho, b = O[2] + rho, x = D.clamp((a * a - b * b + L * L) / (2 * L), -a, a), ph = Math.atan2(O[1] - q[1], O[0] - q[0]); ctx.translate(q[0], q[1]); ctx.rotate(ph); ctx.beginPath(); ctx.rect(-4 * a, -4 * a, 4 * a + x + 0.4, 8 * a); ctx.clip(); ctx.rotate(-ph); ctx.translate(-q[0], -q[1]); }
          var r = q[2]; ctx.fillStyle = D.rad(ctx, q[0] - r * 0.3, q[1] - r * 0.36, r * 0.04, r * 0.95, [[0, D.rgba(f[0], 1)], [1, D.rgba(f[0], 0)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r); ctx.fillStyle = D.rad(ctx, q[0], q[1], r * 0.62, r * 1.01, [[0, D.rgba(f[2], 0)], [0.6, D.rgba(f[2], 0.28)], [1, D.rgba(f[2], 0.95)]]); ctx.fillRect(q[0] - 1.6 * r, q[1] - 1.6 * r, 3.2 * r, 3.2 * r);
          var n = o.gr == null ? Math.round(D.clamp(r / 5, 0, 22)) : o.gr, T = o.T || 0; ctx.fillStyle = dk ? D.rgba(s.de, 0.3) : D.rgba(f[2], 0.55); for (var j = 0; j < n; j++){ var z = GN[j], an = z[1] + 0.25 * Math.sin(T * (0.3 + 0.4 * z[2]) + j), ra = (z[0] + 0.03 * Math.sin(T * 0.9 + j * 2)) * r; ctx.beginPath(); ctx.arc(q[0] + ra * Math.cos(an), q[1] + ra * Math.sin(an), Math.max(0.7, r * (0.012 + 0.014 * z[3])), 0, TAU); ctx.fill(); }
          ctx.restore(); }); ctx.restore();
      tr(); ctx.strokeStyle = dk ? s.de : s.e; ctx.lineWidth = o.lw || Math.max(1.4, Math.min(2.6, A[2] * 0.03)); ctx.stroke(); ctx.restore(); }); };
  /* noyau : enveloppe et volume */
  g.noyau = function(ctx, x, y, r, al, col){ if (!(al > 0.01)) return; var dk = D.dk(ctx); col = col || "#a893d4"; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.3, r * 0.05, r * 1.02, dk ? [[0, "#6f60a0"], [0.7, "#51447f"], [1, "#392f5e"]] : [[0, "#f4f0fb"], [0.7, "#dfd6f0"], [1, "#c2b4e0"]]); D.disc(ctx, x, y, r, ctx.fillStyle); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.strokeStyle = dk ? "#b5a3e6" : "#8d74c0"; ctx.lineWidth = Math.max(1, Math.min(2.2, r * 0.05)); ctx.stroke(); ctx.restore(); }); };
  /* ligne moyenne d'une chromatide, du bout p au bout q (2n + 1 points, centromère au milieu de la liste).
     o = {x, y (centromère), a (angle, 0 = bras q vers le bas), lp, lq, v (décalage latéral), b (courbure latérale des bras, rad), b0 (angle au centromère)} */
  var NB = 14; g.mid = function(o){ var a = o.a || 0, ux = -Math.sin(a), uy = Math.cos(a), vx = Math.cos(a), vy = Math.sin(a), b0 = o.b0 || 0, b1 = o.b || 0, v0 = o.v || 0, P = [], sd, i, L, u, v, q; function pt(u, v){ return [o.x + ux * u + vx * (v + v0), o.y + uy * u + vy * (v + v0)]; }
    for (sd = -1; sd <= 1; sd += 2){ L = sd < 0 ? o.lp : o.lq; u = 0; v = 0; q = []; for (i = 1; i <= NB; i++){ var th = b0 + b1 * (i - 0.5) / NB; u += L / NB * Math.cos(th); v += L / NB * Math.sin(th); q.push(pt(sd * u, v)); } if (sd < 0) P = q.reverse().concat([pt(0, 0)]); else P = P.concat(q); } return P; };
  /* chromatine décondensée : pelote de 2n + 1 points autour de (x, y) */
  g.pel = function(x, y, r, sd){ var P = [], n = 2 * NB, i, s, z = rng(sd * 977 + 13), a = z() * TAU, b = z() * TAU, c = z() * TAU, d = z() * TAU; for (i = 0; i <= n; i++){ s = i / n; P.push([x + r * (0.62 * Math.sin(TAU * 1.1 * s + a) + 0.42 * Math.sin(TAU * 2.7 * s + b)), y + r * (0.62 * Math.cos(TAU * 0.9 * s + c) + 0.42 * Math.sin(TAU * 3.1 * s + d))]); } return P; };
  g.mix = function(A, B, u){ return u <= 0 ? A : u >= 1 ? B : A.map(function(p, i){ return [D.lerp(p[0], B[i][0], u), D.lerp(p[1], B[i][1], u)]; }); };
  /* tige en volume le long de P ; cols = couleur ou [[fraction de départ, couleur], …] ; o = {ce (fraction du centromère), al, tex (bandes)} */
  g.tig = function(ctx, P, w, cols, o){ o = o || {}; if (!(w > 0.2)) return; var S = [0], i, n = P.length; for (i = 1; i < n; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); var T = S[n - 1]; if (T < 0.3) return; if (typeof cols === "string") cols = [[0, cols]]; var dk = D.dk(ctx);
    function at(d){ for (var j = 1; j < n - 1; j++) if (S[j] >= d) break; var f = (d - S[j - 1]) / ((S[j] - S[j - 1]) || 1); return [D.lerp(P[j - 1][0], P[j][0], f), D.lerp(P[j - 1][1], P[j][1], f)]; }
    function sous(a, b){ var q = [at(a)]; for (var j = 1; j < n - 1; j++) if (S[j] > a + 0.01 && S[j] < b - 0.01) q.push(P[j]); q.push(at(b)); return q; }
    function st(q, c, l, dx, cap){ ctx.strokeStyle = c; ctx.lineWidth = l; ctx.lineCap = cap; ctx.beginPath(); q.forEach(function(p, j){ if (j) ctx.lineTo(p[0] + dx, p[1] + dx); else ctx.moveTo(p[0] + dx, p[1] + dx); }); ctx.stroke(); }
    function bras(f0, f1){ var L = []; cols.forEach(function(c, j){ var a = Math.max(f0, c[0]), b = Math.min(f1, j + 1 < cols.length ? cols[j + 1][0] : 1); if (b - a > 1e-4) L.push([sous(a * T, b * T), dk ? D.shade(c[1], 0.24) : c[1]]); }); if (!L.length) return; var one = L.length === 1, m = L.length - 1, A = L[0][0][0], Z = L[m][0], B = Z[Z.length - 1];
      [[-0.4, 1, 0], [0, 0.78, -0.035], [0.42, 0.27, -0.14]].forEach(function(z, pass){ if (pass === 2 && w < 3.2) return; L.forEach(function(q){ st(q[0], D.shade(q[1], z[0]), w * z[1], w * z[2], one ? "round" : "butt"); }); if (!one){ D.disc(ctx, A[0] + w * z[2], A[1] + w * z[2], w * z[1] / 2, D.shade(L[0][1], z[0])); D.disc(ctx, B[0] + w * z[2], B[1] + w * z[2], w * z[1] / 2, D.shade(L[m][1], z[0])); } if (pass === 1 && w >= 6 && o.tex !== 0){ ctx.save(); ctx.setLineDash([w * 0.2, w * 0.34]); L.forEach(function(q){ st(q[0], "rgba(10,18,35,.13)", w * 0.76, 0, "butt"); }); ctx.restore(); } }); }
    D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = "round"; if (o.al != null) ctx.globalAlpha *= o.al; if (o.ce == null) bras(0, 1); else { var d = Math.min(0.12, w * 0.52 / T), c0 = null; cols.forEach(function(c){ if (c[0] <= o.ce + 1e-6) c0 = c[1]; }); if (dk) c0 = D.shade(c0, 0.24); var q = sous(Math.max(0, (o.ce - d * 1.2)) * T, Math.min(1, o.ce + d * 1.2) * T); st(q, D.shade(c0, -0.45), w * 0.62, 0, "butt"); st(q, D.shade(c0, -0.12), w * 0.36, 0, "butt"); if (o.ce - d > 0.01) bras(0, o.ce - d); if (o.ce + d < 0.99) bras(o.ce + d, 1); } ctx.restore(); }); };
  /* chromosome complet : une ou deux chromatides. o = mid + {w, c1, c2 (couleurs des chromatides −v et +v ; c2 absent : une seule), sep (écart entre centres des chromatides, 1 = accolées), br (ouverture des bras)} */
  g.chr = function(ctx, o){ var ce = o.lp / (o.lp + o.lq), q, k, w = o.w; function un(c, sg){ q = {}; for (k in o) q[k] = o[k]; if (sg){ q.v = (o.v || 0) + sg * w * 0.56 * (o.sep || 1); q.b = (o.b || 0) + sg * (o.br == null ? 0.22 : o.br); } g.tig(ctx, g.mid(q), w, c, {ce: ce, al: o.al, tex: o.tex}); } if (o.c2 == null) un(o.c1, 0); else { un(o.c1, -1); un(o.c2, 1); } };
  /* kinétochore */
  g.kin = function(ctx, x, y, r, al){ D.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; D.disc(ctx, x, y, r, "#6b4a10"); D.disc(ctx, x, y, r * 0.68, "#f0b84a"); ctx.restore(); }); };
  /* fuseau : pôles p et q, demi-hauteur h ; K = fibres [[pôle (0, 1), x, y], …] ; o = {al, cen (centrosomes), n} */
  g.fus = function(ctx, p, q, h, K, o){ o = o || {}; var al = o.al == null ? 1 : o.al; if (al <= 0.01) return; var dk = D.dk(ctx), c = dk ? "#7fc4b4" : "#4f8f82", i, n = o.n || 7, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / L, ny = (q[0] - p[0]) / L; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.lineCap = "round"; ctx.strokeStyle = c;
      ctx.save(); ctx.globalAlpha *= 0.42; ctx.lineWidth = o.lw || 1.1; for (i = 0; i < n; i++){ var z = (i / (n - 1) * 2 - 1) * h * 2; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(mx + nx * z, my + ny * z, q[0], q[1]); ctx.stroke(); }
      if (o.cen) [p, q].forEach(function(e, s){ var a0 = Math.atan2(my - e[1], mx - e[0]) + Math.PI; for (i = 0; i < 7; i++){ var a = a0 + (i - 3) * 0.36, l = h * 0.34 * (1 - 0.1 * Math.abs(i - 3)); ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] + l * Math.cos(a), e[1] + l * Math.sin(a)); ctx.stroke(); } }); ctx.restore();
      ctx.lineWidth = (o.lw || 1.1) * 1.5; ctx.globalAlpha *= 0.95; K.forEach(function(k){ var e = k[0] ? q : p; ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(k[1], k[2]); ctx.stroke(); });
      if (o.cen) [p, q].forEach(function(e){ D.disc(ctx, e[0], e[1], o.rc || 3.4, dk ? "#c9efe6" : "#2f6d61"); }); ctx.restore(); }); };
  /* spermatozoïde à l'échelle : tête 5 × 3 µm, pièce intermédiaire 6 µm, flagelle ≈ 45 µm ; (x, y) = centre de la tête, a = direction, k = px/µm ; o = {q (flagelle sorti, 0 à 1), T, ph, hd (grossissement de la tête), al, amp} */
  g.spz = function(ctx, x, y, a, k, o){ o = o || {}; var q = o.q == null ? 1 : o.q, T = o.T || 0, hd = o.hd || 1, dk = D.dk(ctx), i, n = 34, P = [], M = [], A = 2.5 * k * hd, B = 1.6 * k * hd; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); ctx.rotate(a);
      function wv(d){ return (o.amp || 1) * 3.4 * k * Math.min(1, d / 26) * Math.sin(d / 30 * TAU - T * 9 + (o.ph || 0)); } var L = 51 * q; for (i = 0; i <= n; i++){ var d = L * i / n; P.push([-A * 0.94 - d * k, wv(d)]); if (d <= 6.5) M.push(P[i]); }
      function tr(Q, c, w){ if (Q.length < 2) return; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); Q.forEach(function(p, j){ if (j) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.stroke(); }
      if (q > 0.01){ tr(P, dk ? "#9dbbe6" : "#6c86ad", Math.max(1.1, 0.42 * k)); tr(M, dk ? "#c3d5f0" : "#48658f", Math.max(1.8, 0.95 * k)); }
      ctx.beginPath(); ctx.ellipse(0, 0, A, B, 0, 0, TAU); ctx.fillStyle = D.rad(ctx, A * 0.1, -B * 0.4, B * 0.1, A * 1.15, o.clair ? (dk ? [[0, "#5f7fb0"], [0.7, "#3b5582"], [1, "#2b4066"]] : [[0, "#f6f9fe"], [0.6, "#dbe6f6"], [1, "#b3c7e4"]]) : dk ? [[0, "#b5cdf2"], [0.6, "#6f95cf"], [1, "#3b5b92"]] : [[0, "#c8d8f0"], [0.55, "#6d90c4"], [1, "#34558c"]]); ctx.fill();
      ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "rgba(230,238,252,.42)" : "rgba(255,255,255,.42)"; ctx.fillRect(A * 0.18, -B, A, 2 * B); ctx.restore(); ctx.beginPath(); ctx.ellipse(0, 0, A, B, 0, 0, TAU); ctx.strokeStyle = dk ? "#d4e2f8" : "#2b4a7c"; ctx.lineWidth = Math.max(0.8, Math.min(2, 0.22 * k * hd)); ctx.stroke(); ctx.restore(); }); };
  return g;
})();
/* longueur (Mb) et position du centromère (Mb), génome humain de référence GRCh38, arrondis */
var MB = {1: [249, 123], 2: [242, 94], 3: [198, 91], 4: [190, 50], 5: [182, 49], 6: [171, 60], 7: [159, 60], 8: [145, 45], 9: [138, 43], 10: [134, 40], 11: [135, 53], 12: [133, 36], 13: [114, 18], 14: [107, 17], 15: [102, 19], 16: [90, 37], 17: [83, 25], 18: [80, 18], 19: [59, 26], 20: [64, 28], 21: [47, 12], 22: [51, 15], X: [156, 61], Y: [57, 10]};
var NOM = {XX: "46,XX", XY: "46,XY", XXX: "47,XXX", XXY: "47,XXY", XYY: "47,XYY", X: "45,X", Y: "45,Y"};
var ZO = {21: 2.5, 18: 1.5, 13: 1}, LG = {21: 74, 18: 88, 13: 100, g: 112}, ROW2 = {13: 12, 18: 17, 21: 20};
SFA.sim({
  id: "b6-c04-caryotype", ch: "c04", tag: "Classique",
  titre: "Lire un caryotype et comprendre la non-disjonction",
  resume: "Deux chromosomes partent ensemble pendant la méiose : suis-les jusqu'aux quatre gamètes, puis lis le caryotype après la fécondation.",
  but: "Choisis la paire suivie, le parent et la division où la séparation échoue, puis clique sur une des quatre cellules : elle devient le gamète fécondé, et le caryotype se complète sous tes yeux. Tu peux aussi cliquer sur une paire encadrée du caryotype.",
  aRetenir: "Un caryotype humain compte le plus souvent 46 chromosomes : 22 paires d'autosomes et 2 chromosomes sexuels (2n = 46, gamètes à n = 23). Une non-disjonction en méiose I donne 2 gamètes à n + 1 et 2 à n − 1 ; en méiose II, 2 gamètes à n, 1 à n + 1 et 1 à n − 1. Après fécondation par un gamète à n : trisomie (47 chromosomes) ou monosomie (45 chromosomes).",
  piege: "Une trisomie ne vient pas d'un gène muté, mais d'un partage inégal des chromosomes pendant la méiose, chez la mère ou chez le père. Et la plupart des trisomies et des monosomies interrompent le développement très tôt : on n'observe à la naissance que quelques-unes d'entre elles (21, 18, 13, X et Y).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {gam: [], pair: []}, st = {T: 0, q: 0, f: 0, sel: 0, up: 0};
    var pr = k.seg("Paire suivie", [["21", "21"], ["18", "18"], ["13", "13"], ["g", "X et Y"]], "21", libre), pa = k.seg("Méiose chez", [["m", "la mère"], ["p", "le père"]], "m", libre), dv = k.seg("Non-disjonction", [["0", "aucune"], ["1", "en méiose I"], ["2", "en méiose II"]], "1", libre);
    var xy = k.seg("Chromosome qui ne se sépare pas en méiose II", [["X", "X"], ["Y", "Y"]], "X", libre), cxy = k.ctrl.lastElementChild, sx = k.seg("Le spermatozoïde porte", [["X", "X"], ["Y", "Y"]], "X", function(){ stop(); if (st.q >= QH) st.f = 0; }), csx = k.ctrl.lastElementChild;
    k.button("Rejouer la méiose", function(){ libre(); }, true);
    var demo = D.demo(k, prep), ro = k.readouts(["Gamètes à n = 23", "Gamète fécondé", "Caryotype de la cellule-œuf", "Nombre de chromosomes"]), nt = D.note(k);
    var QE = 5.6, QH = 7.1, FE = 3, FZ = 2.4;
    function stop(){ if (demo.on) demo.stop(); }
    function libre(){ stop(); st.q = 0; st.f = 0; st.up = 0; st.sel = 0; for (var i = 3; i >= 0; i--) if (contenu(i).length === 2) st.sel = i; }
    function prep(){ st.f = 0; st.up = 0; st.q = 0; st.sel = 0; drive(0); }
    /* ---- démo : erreur en méiose I (paire 21), puis en méiose II (les deux X de la mère) ---- */
    var TB = 14, TF = 27.8;
    function drive(t){ var b = t >= TB, u = b ? t - TB : t; pr.set(b ? "g" : "21"); pa.set("m"); dv.set(b ? "2" : "1"); xy.set("X"); sx.set("X"); st.q = keys2(u, [[0, 0], [1.6, 0.9], [3.8, 2.7], [6.2, 4.9], [7, QE]]);
      st.up = b ? E(u, 8, 8.6) : E(u, 8.4, 9); st.sel = b ? 1 : 0; st.f = b ? keys2(u, [[8.2, 0], [10.2, FZ], [10.8, FE]]) : keys2(u, [[8.4, 0], [10.8, FZ], [11.4, FE]]);
      return t > TF; }
    /* ---- modèle : homologues, erreur, contenu des quatre gamètes ---- */
    function aut(){ return pr.value !== "g"; }
    function homo(){ return aut() ? [pr.value, pr.value] : pa.value === "m" ? ["X", "X"] : ["X", "Y"]; }
    function errII(){ return pr.value === "g" && pa.value === "p" && xy.value === "Y" ? 1 : 0; }
    /* destination de la chromatide s de l'homologue h : [cellule II, gamète 0 à 3] */
    function dest(h, s){ var e = errII(); if (dv.value === "1") return [0, s]; if (dv.value === "0") return [h, 2 * h + s]; return [h, h === e ? (h ? 3 : 0) : 2 * h + s]; }
    function contenu(i){ var L = [], H = homo(), h, s; for (h = 0; h < 2; h++) for (s = 0; s < 2; s++) if (dest(h, s)[1] === i) L.push({t: H[h], c: h ? G.PA : G.MA, h: h, s: s}); return L; }
    function contenus(){ return [0, 1, 2, 3].map(function(i){ return contenu(i).length; }); }
    function apport(){ return {t: aut() ? pr.value : pa.value === "m" ? sx.value : "X", c: G.TR}; }
    function zygote(i){ var L = contenu(i).concat([apport()]), sexe, n = L.length; if (aut()){ sexe = "X" + sx.value; return {L: L, n: 44 + n, nom: n === 3 ? "47," + sexe + ",+" + pr.value : n === 2 ? "46," + sexe : "45," + sexe + ",−" + pr.value, sexe: sexe, quoi: n === 3 ? "trisomie " + pr.value : n === 2 ? "" : "monosomie " + pr.value}; }
      var z = L.map(function(q){ return q.t; }).sort().join(""); return {L: L, n: 44 + n, nom: NOM[z], sexe: z, quoi: {XXY: "Klinefelter", X: "Turner", XXX: "trisomie X", XYY: "un Y de plus", Y: "aucun X"}[z] || ""}; }
    function long(z){ var p = pr.value; return {Klinefelter: ["deux X et un Y : 47 chromosomes au lieu de 46", "deux X et un Y : 47 chromosomes"], Turner: ["un seul X : 45 chromosomes au lieu de 46", "un seul X : 45 chromosomes"], "trisomie X": ["trois X : souvent peu ou pas de signes", "trois X, souvent peu de signes"], "un Y de plus": ["un X et deux Y : souvent peu ou pas de signes", "un X, deux Y, souvent peu de signes"], "aucun X": ["le X est indispensable : le développement s'arrête très tôt", "le développement s'arrête très tôt"]}[z.quoi] || (z.n === 47 ? ["3 chromosomes " + p + " au lieu de 2 : 47 en tout", "3 chromosomes " + p + " : 47 en tout"] : z.n === 45 ? ["un seul chromosome " + p + " : le développement s'arrête très tôt", "le développement s'arrête très tôt"] : ["2 chromosomes par paire : 46 en tout"]); }
    ptr(c, V, function(ty, p){ var h = null, z = null; GE.gam.forEach(function(b, i){ if (Math.hypot(p.x - b[0], p.y - b[1]) < b[2]) h = i; }); GE.pair.forEach(function(b){ if (D.inBox(b, p, 2)) z = b[4]; }); if (ty === "move") c.cv.style.cursor = h != null || z ? "pointer" : "default"; if (ty === "down"){ if (h != null){ stop(); st.sel = h; st.q = QH; st.f = 0; } else if (z){ pr.set(z); libre(); } else if (p.y > 90 && p.y < 390) stop(); } });
    /* ---- une chromatide de la scène ---- */
    function tige(ctx, t, x, y, L0, w, lat, b, a, col, al){ var m = MB[t], lp = L0 * m[1] / m[0], lq = L0 - lp; a = a || 0; var dc = (lp - lq) / 2; G.tig(ctx, G.mid({x: x - Math.sin(a) * dc, y: y + Math.cos(a) * dc, lp: lp, lq: lq, v: lat, b: b, a: a}), w, col, {ce: m[1] / m[0], al: al}); }
    /* ---- caryotype : 24 cases sur deux rangées, longueurs relatives réelles ---- */
    var BD = {}; Object.keys(MB).forEach(function(n, i){ var r = rng(300 + 17 * i), m = MB[n][0], x = 0, L = []; while (x < m){ var a = 5 + 11 * r(), b = 5 + 9 * r(); L.push([x + a, Math.min(m, x + a + b), 0.25 + 0.6 * r()]); x += a + b; } BD[n] = L; });
    function mini(ctx, n, x, yc, s, w, col, al){ var m = MB[n], y0 = yc - m[1] * s, y1 = yc + (m[0] - m[1]) * s, g = Math.min(2.2, w * 0.3), dk = D.dk(ctx), base = col || (dk ? "#8798b3" : "#9aa7ba"); if (dk && col) base = D.shade(col, 0.24); ctx.save(); if (al != null) ctx.globalAlpha *= al; [[y0, yc - g * 0.35], [yc + g * 0.35, y1]].forEach(function(z){ if (z[1] - z[0] < 1.2) z[z[0] < yc ? 0 : 1] += z[0] < yc ? -1.2 : 1.2; D.rr(ctx, x - w / 2, z[0], w, z[1] - z[0], w * 0.45); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(base, 0.34)], [0.45, D.shade(base, 0.08)], [1, D.shade(base, -0.3)]]); ctx.fill(); ctx.save(); ctx.clip(); BD[n].forEach(function(b){ ctx.fillStyle = "rgba(12,20,38," + b[2] * (dk ? 0.6 : 0.62) + ")"; ctx.fillRect(x - w / 2, y0 + b[0] * s, w, Math.max(0.8, (b[1] - b[0]) * s)); }); ctx.restore(); D.line(ctx, [[x, z[0] + 1], [x, z[1] - 1]], dk ? "rgba(12,22,40,.6)" : "rgba(255,255,255,.5)", Math.max(0.8, w * 0.1)); }); ctx.restore(); }
    function caryo(ctx, W, Y, H, mob, Z, u){ var z0 = 24, sl = (W - 48) / 12, w = mob ? 5.6 : 7.4, s = 0.285, R1 = Y + 33 + 123 * s, R2 = Y + H - 22 - 96 * s, i, A = aut(), zm = ZO[pr.value] || 1, H0 = homo(), par = {}, L; GE.pair = [];
      for (i = 1; i <= 22; i++) par[i] = [null, null]; par.X = []; par.Y = []; var sexe = Z ? Z.sexe : pa.value === "m" ? "XX" : "XY", lab = Z ? Z.L.map(function(q){ return q; }) : [{t: H0[0], c: G.MA}, {t: H0[1], c: G.PA}];
      if (A){ par[pr.value] = lab.map(function(q){ return q.c; }); sexe.split("").forEach(function(x){ par[x].push(null); }); } else lab.forEach(function(q){ par[q.t].push(q.c); });
      for (i = 0; i < 24; i++){ var n = i < 22 ? i + 1 : i === 22 ? "X" : "Y", x = z0 + sl * ((i % 12) + 0.5), yc = i < 12 ? R1 : R2, yl = i < 12 ? R1 + 149 * s + 10 : R2 + 97 * s + 10, me = A ? i === ROW2[pr.value] : i > 21, cl = {12: "13", 17: "18", 20: "21", 22: "g"}[i]; L = par[n];
        var wm = me && A ? w * (zm > 2 ? 1.28 : zm > 1 ? 1.12 : 1) : w, pas = me && A ? wm + (mob ? 1 : 2.2) : Math.min(w + (mob ? 2.4 : 4), (sl - w) / Math.max(1, L.length - 1));
        if (cl){ var gx = cl === "g", bw = Math.max(sl / 2 - 2, me ? 1.5 * wm + (mob ? 3 : 6) : 0), bx = gx ? [x - sl / 2 + 1, R2 - 20, x + 1.5 * sl - 1, yl + 8, cl] : [x - bw, R2 - 20, x + bw, yl + 8, cl]; GE.pair.push(bx);
          D.raw(ctx, function(){ D.rr(ctx, bx[0], bx[1], bx[2] - bx[0], bx[3] - bx[1], 7); var nk = D.dk(ctx); if (me){ ctx.fillStyle = nk ? "rgba(224,170,80,.16)" : "rgba(224,150,40,.13)"; ctx.fill(); } ctx.save(); ctx.strokeStyle = me ? (nk ? "rgba(244,197,66,.6)" : "rgba(190,120,20,.55)") : nk ? "rgba(150,180,230,.35)" : "rgba(60,85,125,.28)"; if (!me) ctx.setLineDash([3, 3]); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }); }
        var zo = me && A; if (zo && zm > 1) D.T(ctx, "agrandi × " + D.nz(zm, 1), x, R2 - 29, {s: 12.2, w: 800, c: D.OTX}); D.raw(ctx, function(){ L.forEach(function(col, j){ var nv = Z && u < 1 && col === G.TR ? u : 1; mini(ctx, n, x + (j - (L.length - 1) / 2) * pas, yc - (1 - nv) * 14, zo ? s * zm : s, wm, col, nv); }); }); D.T(ctx, "" + n, x, yl, {s: 12.2, w: me ? 800 : 700, c: me ? D.OTX : D.MUT}); } }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, t = demo.on ? demo.t : -1, q = st.q, f = st.f, H = homo(), i, h, s, big, sm, ha = D.halo(ctx), X0 = 10, w = W - 20, Y1 = 90, H1 = 300, Y2 = 398, H2 = 212, cx = W / 2, cyA = Y1 + 156, mI = dv.value === "1", nul = dv.value === "0", PV = pr.value, mere = pa.value === "m", a21 = aut(), fini = q >= QE - 0.05, zok = f >= FZ, Z = zygote(st.sel), bon = contenus().filter(function(n){ return n === 1; }).length;
      cxy.style.display = !a21 && !mere && dv.value === "2" ? "" : "none"; csx.style.display = !a21 && !mere ? "none" : "";
      /* ---- bandeau ---- */
      var de = mere ? "de la mère" : "du père", chez = mere ? "chez la mère" : "chez le père", rouge = 0;
      if (demo.on){ var TT = D.titre(t, [[0, "Un chromosome de trop ?", ["méiose chez la mère : on suit la paire 21"]], [1.6, "Les deux 21 partent ensemble", ["non-disjonction en méiose I"]], [3.8, "Méiose II : trop tard", ["les chromatides se séparent, mais l'écart reste"]], [6.6, "Aucun gamète à n = 23", ["deux à n + 1, deux à n − 1 : un seul sera l'ovule", "deux à n + 1, deux à n − 1"], 1], [8.4, "L'ovule à n + 1 est fécondé", ["le spermatozoïde, à n, apporte un chromosome 21", "le spermatozoïde apporte un 21"]], [10.8, "47,XX,+21 : trisomie 21", ["3 chromosomes 21 au lieu de 2 : 47 en tout", "3 chromosomes 21 : 47 en tout"], 1],
        [TB, "Et si l'erreur est en méiose II ?", ["on suit cette fois les deux X de la mère"]], [TB + 1.6, "Méiose I : les X se séparent", ["un X à deux chromatides dans chaque cellule"]], [TB + 3.8, "Un X garde ses 2 chromatides", ["non-disjonction en méiose II, dans une seule cellule", "non-disjonction en méiose II"]], [TB + 6.6, "2 gamètes sur 4 à n = 23", ["les deux autres : un à n + 1, un à n − 1"], 1], [TB + 8.2, "L'ovule sans X est fécondé", ["le spermatozoïde apporte un X"]], [TB + 10.2, "45,X : syndrome de Turner", ["un seul X : 45 chromosomes au lieu de 46", "un seul X : 45 chromosomes"], 1]]); big = [[TT[1], TT[3] ? D.BLUE : D.INK]]; sm = TT[2]; }
      else if (q < 0.9){ big = "Méiose " + chez; sm = [a21 ? "la paire " + PV + " : deux homologues, deux chromatides chacun" : mere ? "la paire sexuelle : deux X, deux chromatides chacun" : "la paire sexuelle : un X et un Y, deux chromatides chacun", a21 ? "la paire " + PV + " : deux homologues" : mere ? "la paire sexuelle : deux X" : "la paire sexuelle : un X et un Y"]; }
      else if (q < 2.7){ big = mI ? (a21 ? "Les deux " + PV + " partent ensemble" : mere ? "Les deux X partent ensemble" : "X et Y partent ensemble") : a21 ? "Méiose I : les " + PV + " se séparent" : mere ? "Méiose I : les X se séparent" : "Méiose I : X et Y se séparent"; sm = [mI ? "non-disjonction en méiose I" : "un chromosome à deux chromatides dans chaque cellule", mI ? "non-disjonction en méiose I" : "un chromosome dans chaque cellule"]; }
      else if (!fini){ big = mI ? "Méiose II : trop tard" : nul ? "Méiose II : partage égal" : "Un " + (a21 ? PV : H[errII()]) + " garde ses 2 chromatides"; sm = mI ? ["les chromatides se séparent, mais l'écart reste"] : nul ? ["les chromatides sœurs se séparent"] : ["non-disjonction en méiose II, dans une seule cellule", "non-disjonction en méiose II"]; }
      else if (!zok){ big = [[bon === 4 ? "4 gamètes sur 4 à n = 23" : bon ? "2 gamètes sur 4 à n = 23" : "Aucun gamète à n = 23", D.BLUE]]; sm = mere ? ["une seule des quatre cellules devient l'ovule", "une seule cellule devient l'ovule"] : ["quatre spermatozoïdes, un seul féconde l'ovule", "un seul spermatozoïde féconde l'ovule"]; }
      else { big = [[Z.nom + (Z.quoi === "" ? " : 23 paires" : " : " + (Z.quoi === "Turner" || Z.quoi === "Klinefelter" ? "syndrome de " : "") + Z.quoi), D.BLUE]]; sm = long(Z); if (D.segW(ctx, big, 19) > W - 48) big = [[Z.nom + " : " + Z.quoi, D.BLUE]]; }
      D.head(ctx, W, big, sm, null); D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2);
      /* ---- géométrie des cellules ---- */
      var R0 = Math.min(104, w * 0.298), r1 = R0 * 0.794, x1 = r1 + 3, r2 = R0 * 0.63, g2 = w / 8, rf = Math.min(38, g2 - 8.5), yR = Y1 + 12 + rf, u1 = E(q, 1.7, 2.7), u2 = E(q, 4, 4.9), up = D.ease(st.up), cy = cyA, rr = D.lerp(r2, rf, up), CI = [cx - x1, cx + x1], y2 = r2 + 2.5, xg = Math.max(r2 + 3, x1 * 0.9), GX = [0, 1, 2, 3].map(function(j){ return D.lerp(cx + (j < 2 ? -1 : 1) * (q < 4.9 ? D.lerp(x1, xg, u2) : xg), cx + (2 * j - 3) * g2, up); }), GY = [0, 1, 2, 3].map(function(j){ return D.lerp(cyA + (j % 2 ? 1 : -1) * y2, yR, up); }); GE.gam = [];
      var L0 = LG[PV], w0 = 14, nII = mI ? 2 : 1, S2 = 0.9 * Math.min(0.8, 0.8 * 2 * r1 / (nII * L0 + (nII - 1) * 8)), S4 = Math.min(PV === "21" ? 0.86 : 0.76, rr * (mob && up < 0.5 ? 1.16 : 1.42) / L0), LZ = {21: 0.8, 18: 0.76, 13: 0.7, g: 0.68}[PV];
      function lon(tt){ return a21 ? L0 : L0 * MB[tt][0] / 156; }
      ctx.save(); D.rr(ctx, X0 + 1, Y1 + 1, w - 2, H1 - 2, 11); ctx.clip();
      /* cellules : une, puis deux, puis quatre */
      if (q < 2.75){ var d1 = x1 * u1, ra = D.lerp(R0, r1, u1); G.cell(ctx, "cel", [cx - d1, cy, ra], [cx + d1, cy, ra], D.lerp(R0 * 4, 1.5, Math.pow(u1, 0.45)), {T: st.T}); }
      else for (i = 0; i < 2; i++){ var d2 = y2 * u2, rb = D.lerp(r1, r2, u2); if (u2 >= 1) [0, 1].forEach(function(j){ var id = 2 * i + j; G.cell(ctx, !(mere && fini && f > 0) ? "cel" : id === st.sel ? "ovo" : "glo", [GX[id], GY[id], rr], null, 0, {T: st.T + id, gr: 8}); }); else G.cell(ctx, "cel", [GX[2 * i], cyA - d2, rb], [GX[2 * i], cyA + d2, rb], D.lerp(r1 * 4, 1.5, Math.pow(u2, 0.45)), {T: st.T + i}); }
      /* fuseaux */
      var a1 = Math.min(D.u(q, 0, 0.6), 1 - D.u(q, 2, 2.4)), aI = E(q, 0.95, 2.2), aII = E(q, 3.45, 4.5), a2 = Math.min(D.u(q, 2.8, 3.3), 1 - D.u(q, 4.3, 4.7)), KN = [], CH = [], K1 = [], K2 = [[], []];
      for (h = 0; h < 2; h++) for (s = 0; s < 2; s++){ var sg = s ? 1 : -1, de2 = dest(h, s), LL = lon(H[h]), ce = MB[H[h]], hx = (h ? 1 : -1) * (w0 * 1.42), sideI = de2[0] ? 1 : -1, xo2 = !mI ? 0 : h ? lon(H[0]) * S2 / 2 + 4 : -lon(H[1]) * S2 / 2 - 4, A2 = Math.PI / 2;
        var errH = dv.value === "2" && h === errII(), gid = de2[1], sideII = gid % 2 ? 1 : -1, cII = CI[de2[0]], P = {};
        /* étapes : métaphase I, fin d'anaphase I, métaphase II, fin d'anaphase II, gamète */
        var nap = 0.1 * Math.sin(st.T * 1.7 + h * 2) * (1 - aI), E0 = [cx + hx + nap * 10, cyA + nap * 14, 1, sg * 0.56, sg * 0.2, 0], ex = mI ? cx - R0 * 0.5 + (h ? 1 : -1) * w0 * 1.25 : cx + sideI * R0 * 0.52, E1 = [ex, cyA, 0.94, sg * 0.54, sg * 0.14 + (mI ? 0.55 : -sideI * 0.55), 0], E2 = [cII + xo2, cyA, S2, sg * 0.56, sg * 0.2, A2], E3 = [GX[gid] + xo2 * 0.9, cyA + sideII * r1 * 0.62 + (errH ? sg * w0 * S2 * 0.62 : 0), S2 * 0.9, 0, -sideII * 0.6, A2];
        var ct = contenu(gid), n4 = ct.length, j4 = 0; ct.forEach(function(z, m){ if (z.h === h && z.s === s) j4 = m; }); var E4 = [GX[gid] + (j4 - (n4 - 1) / 2) * w0 * S4 * 1.75, GY[gid] - (mob ? (1 - up) * 5 : 0), S4, 0, 0, 0];
        function mx(A, B, e){ return A.map(function(v, m){ return D.lerp(v, B[m], e); }); }
        P = q < 0.95 ? E0 : q < 2.3 ? mx(E0, E1, aI).map(function(v, m){ return m === 2 && q > 1.9 ? D.lerp(E1[2], E2[2], E(q, 1.9, 2.5)) : v; }) : q < 3.45 ? mx(E1, E2, E(q, 2.3, 3.2)).map(function(v, m){ return m === 2 ? D.lerp(E1[2], E2[2], E(q, 1.9, 2.5)) : v; }) : q < 4.55 ? mx(E2, E3, aII) : mx(E3, E4, E(q, 4.55, 5.2)); if (errH && q >= 3.45 && q < 4.55) P[3] = E2[3] * (1 - aII);
        CH.push({t: H[h], c: h ? G.PA : G.MA, P: P, L: LL * P[2], w: w0 * P[2], s: s, h: h, gid: gid, sideII: sideII, cel: de2[0], err: errH}); }
      /* centromère de la chromatide z, décalé de d vers le pôle (axe latéral) */
      function cen(z, d){ var m = MB[z.t], dc = z.L * m[1] / m[0] - z.L / 2, a = z.P[5], v = z.P[3] * z.w + d; return [z.P[0] - Math.sin(a) * dc + Math.cos(a) * v, z.P[1] + Math.cos(a) * dc + Math.sin(a) * v]; }
      if (a1 > 0){ CH.forEach(function(z){ if (z.s === (z.h ? 1 : 0)){ var pol = mI ? 0 : z.cel, zz = mI && z.h ? CH[2] : z, ck = cen(zz, (pol ? 1 : -1) * z.w * 0.4); K1.push([pol, ck[0], ck[1]]); } }); var dp = R0 * 0.8 + x1 * u1 * 0.4; G.fus(ctx, [cx - dp, cyA], [cx + dp, cyA], R0 * 0.62, K1, {al: a1, cen: !mere, rc: 4}); }
      if (a2 > 0) for (i = 0; i < 2; i++){ var xs = GX[2 * i], sp = r1 * 0.78 + y2 * u2 * 0.3; CH.forEach(function(z){ if (z.cel === i){ var ck = cen(z, z.sideII * z.w * 0.4); K2[i].push([z.sideII > 0 ? 1 : 0, ck[0], ck[1]]); } }); G.fus(ctx, [xs, cyA - sp], [xs, cyA + sp], r1 * 0.6, K2[i], {al: a2, cen: !mere, rc: 3.4, n: 6}); }
      CH.forEach(function(z){ var P = z.P; tige(ctx, z.t, P[0], P[1], z.L, z.w, P[3] * z.w, P[4], P[5], z.c, 1); });
      CH.forEach(function(z){ var ak = q < 2.6 ? (mI ? z.s === 0 : z.s === (z.h ? 1 : 0)) ? a1 : 0 : a2; if (ak > 0.05){ var ck = cen(z, (q < 2.6 ? mI || !z.cel ? -1 : 1 : z.sideII) * z.w * 0.36); G.kin(ctx, ck[0], ck[1], Math.max(2.4, z.w * 0.24), ak); } });
      /* gamètes : étiquettes et choix */
      var lb = D.u(q, 5.1, QE - 0.1); if (lb > 0){ ctx.save(); ctx.globalAlpha *= lb; for (i = 0; i < 4; i++){ var n = contenu(i).length; if (!n){ var vi = a21 ? ["aucun", PV] : mere ? ["aucun", "X"] : ["ni X", "ni Y"]; if (mob && up > 0.5) vi.forEach(function(z, l){ D.T(ctx, z, GX[i], GY[i] + (l ? 8.5 : -8.5), {s: 14, w: 700, c: D.MUT}); }); else D.fit(ctx, vi.join(" "), GX[i], GY[i], 2 * rr - 12, {s: 14, w: 700, c: D.MUT}); } if (!(i === st.sel && mere && f > 0 && f < 0.6)) D.T(ctx, n === 2 ? "n + 1" : n ? "n" : "n − 1", GX[i] + (mob ? 0 : D.lerp((i < 2 ? -1 : 1) * (rr + 8), 0, up)), GY[i] + D.lerp(mob ? rr * 0.8 : 0, rr + 14, up), {s: D.lerp(mob ? 15 : 17, 14, up), a: mob || up > 0.5 ? "center" : i < 2 ? "right" : "left", w: 800, c: n === 1 ? D.GREEN : D.RED}); if (fini) GE.gam.push([GX[i], GY[i], rr + 4]); }
        if (f > 0){ if (zok && !demo.on) for (i = 0; i < 4; i++) if (i !== st.sel) D.appel(ctx, GX[i], GY[i], rr + 1, D.BLUE, st.T); ctx.strokeStyle = D.OTX; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(GX[st.sel], GY[st.sel], rr + 3, 0, 7); ctx.stroke(); } ctx.restore(); }
      /* les trois cellules grises */
      if (fini && mere && f > 0){ ctx.save(); ctx.globalAlpha *= D.u(f, 0, 0.3) * D.u(st.up, 0.85, 1); var gd = st.sel < 2; D.T(ctx, "globules polaires", gd ? W - 24 : 24, yR + rf + 31, {s: mob ? 13.5 : 14.5, w: 800, a: gd ? "right" : "left", c: D.MUT, halo: ha}); ctx.restore(); }
      /* textes des divisions */
      if (q < 5){ var et = q < 0.95 ? "métaphase I" : q < 1.75 ? "anaphase I" : q < 2.75 ? "fin de méiose I" : q < 3.45 ? "métaphase II" : q < 4.3 ? "anaphase II" : "fin de méiose II"; ctx.save(); ctx.globalAlpha *= 1 - D.u(q, 4.8, 5); D.T(ctx, et, 24, Y1 + 19, {s: mob ? 14 : 15, w: 800, a: "left", halo: ha}); D.T(ctx, a21 ? "chromosome " + PV : "chromosomes " + (mere ? "X" : "X et Y"), W - 24, Y1 + 19, {s: mob ? 14 : 15, w: 700, a: "right", c: D.MUT, halo: ha});
        var ly = Y1 + H1 - 18; ctx.globalAlpha *= 1 - D.u(q, 3.85, 4.1); [[a21 || mere ? "homologue 1" : "chromosome X", G.MA], [a21 || mere ? "homologue 2" : "chromosome Y", G.PA]].forEach(function(z, j){ var tw = D.tw(ctx, z[0], 13.5, 800), xt = j ? cx + 34 : cx - 20; D.T(ctx, z[0], xt, ly, {s: 13.5, w: 800, a: j ? "left" : "right", c: z[1], halo: ha}); var xb = j ? cx + 22 : cx - 20 - tw - 12; D.raw(ctx, function(){ G.tig(ctx, [[xb, ly - 8], [xb, ly + 8]], 7, z[1], {tex: 0}); }); }); ctx.restore(); }
      /* ---- fécondation ---- */
      if (fini && f > 0){ var yz = Y1 + H1 - 92, Rz = 74, e0 = E(f, 0, 0.9), e1 = E(f, 0.8, 1.7), fu = E(f, 1.7, FZ), g0 = [GX[st.sel], GY[st.sel]], ct2 = contenu(st.sel), xo = cx, ap = apport(), out = mob ? 104 : 120, A0 = 34, xs0 = W + 70, xsp, ysp, alS, SP = 0.44; ctx.save();
        /* ovule */
        var ox = mere ? D.lerp(g0[0], xo, E(f, 0.4, 1)) : xo, oy = mere ? D.lerp(g0[1], yz, E(f, 0, 0.7)) : yz, oR = mere ? D.lerp(rr, Rz, E(f, 0.45, 1)) : Rz, oa = mere ? 1 : D.u(f, 0, 0.35); G.cell(ctx, "ovo", [ox, oy, oR], null, 0, {al: oa, T: st.T, lw: 2.6}); ctx.save(); ctx.globalAlpha *= oa * D.u(oR, rf, Rz); D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(ox, oy, oR + 6, 0, 7); ctx.strokeStyle = D.dk(ctx) ? "rgba(222,182,112,.4)" : "rgba(185,143,72,.38)"; ctx.lineWidth = 8; ctx.stroke(); }); ctx.restore();
        /* spermatozoïde : grossi pour voir ce qu'il porte */
        if (mere){ xsp = D.lerp(xs0, xo + Rz + A0 - 8, e1); ysp = yz + 6 * Math.sin(st.T * 2) * (1 - e1); alS = 1; } else { xsp = D.lerp(g0[0], xo + Rz + A0 - 8, e0); ysp = D.lerp(g0[1], yz, E(f, 0.1, 1.1)); alS = 1; if (e0 < 1){ xsp = D.lerp(g0[0], xo + Rz + A0 + 6, e0); } else xsp = D.lerp(xo + Rz + A0 + 6, xo + Rz + A0 - 8, e1); }
        var cp = mere ? [ap] : ct2, co = mere ? ct2 : [ap], tail = mere ? 1 : e0, dans = xsp - fu * (Rz + 6); if (fu < 1) G.spz(ctx, xsp - fu * 20, ysp, mere ? Math.PI : Math.PI / 2 * (1 + e0), 2.5, {T: st.T, hd: 5.4, q: tail, al: (1 - D.u(fu, 0.45, 1)) * alS, clair: 1});
        /* chromosomes : ceux de l'ovule, puis ceux du spermatozoïde qui entrent */
        var tot = co.length + cp.length; function slot(m){ return cx + (m - (tot - 1) / 2) * w0 * LZ * 2.05; } co.forEach(function(z, m){ var gz = mere ? D.lerp(S4, LZ, E(f, 0.45, 1)) : LZ, x0 = ox + (m - (co.length - 1) / 2) * w0 * gz * 1.9, sc = gz; tige(ctx, z.t, D.lerp(x0, slot(m), fu), oy, lon(z.t) * sc, w0 * sc, 0, 0, 0, z.c, oa); });
        cp.forEach(function(z, m){ var yy = ysp + (m - (cp.length - 1) / 2) * w0 * SP * 1.75, sc = D.lerp(SP, LZ, fu), a = (1 - fu) * Math.PI / 2, L = lon(z.t) * sc; var X = D.lerp(xsp, slot(co.length + m), fu), al = 1; if (!mere && e0 < 1){ a = e0 * Math.PI / 2; var de = (m - (cp.length - 1) / 2) * w0 * SP * 1.75; X = xsp + de * Math.cos(a); yy = ysp + de * Math.sin(a); } tige(ctx, z.t, X, D.lerp(yy, oy, fu), L, w0 * sc, 0, 0, a, z.c, al); });
        if (fu >= 1){ var LL2 = 0; Z.L.forEach(function(z, m){ LL2 = Math.max(LL2, lon(z.t) * LZ); }); (mere ? co.concat(cp) : co.concat(cp)).forEach(function(z, m){ D.T(ctx, z.t, slot(m), oy + LL2 / 2 + 13, {s: 13.5, w: 800, c: z.c}); }); }
        ctx.restore();
        var yl = Y1 + H1 - 17; if (f > 0.9 && fu <= 0){ D.T(ctx, "ovule", cx - Rz - 14, yz - 8, {s: 14, w: 800, a: "right", c: D.OTX, halo: ha}); D.T(ctx, mob ? "spermato." : "spermatozoïde", Math.min(W - 24, cx + Rz + 14 + (mob ? 84 : 110)), yz + 42, {s: 14, w: 800, a: "right", c: D.BLUE, halo: ha}); }
        if (fu >= 1){ (mob ? ["cellule-", "œuf"] : ["cellule-œuf"]).forEach(function(z, l){ D.T(ctx, z, cx - Rz - 14, yz - 8 + (mob ? l * 17 - 8 : 0), {s: 14, w: 800, a: "right", halo: ha}); }); D.T(ctx, Z.L.length === 3 ? "2n + 1" : Z.L.length === 2 ? "2n" : "2n − 1", cx + Rz + 14, yz - 8, {s: 16, w: 800, a: "left", c: Z.L.length === 2 ? D.GREEN : D.RED, halo: ha}); } }
      ctx.restore();
      /* ---- caryotype ---- */
      D.T(ctx, zok ? "Caryotype de la cellule-œuf" : D.pick(ctx, ["Caryotype " + de, "Caryotype"], 15, 800, W * 0.62), 24, Y2 + 18, {s: mob ? 14 : 15, w: 800, a: "left"}); D.T(ctx, zok ? Z.n + (mob ? " chrom." : " chromosomes") : mob ? "46 chrom." : "46 chromosomes", W - 24, Y2 + 18, {s: mob ? 14 : 15, w: 800, a: "right", c: zok ? (Z.n !== 46 ? D.OTX : D.GREEN) : D.MUT});
      caryo(ctx, W, Y2, H2, mob, zok ? Z : null, D.u(f, FZ, FZ + 0.45)); V.end();
      var nn = contenu(st.sel).length, vu = fini && (!demo.on || t >= (t >= TB ? TB : 0) + 6.6); ro.set(0, vu ? bon + " sur 4" : "?"); ro.set(1, vu && f > 0 ? (nn === 2 ? "n + 1 = 24" : nn ? "n = 23" : "n − 1 = 22") : "?"); ro.set(2, zok ? Z.nom : "?"); ro.set(3, zok ? Z.n : "?");
      nt("Seule la paire suivie est dessinée dans les cellules ; les 22 autres paires se séparent sans erreur. " + (mere ? "Chez la femme, une seule des quatre cellules devient l'ovule ; les trois autres (globules polaires) sont en réalité bien plus petites. " : "") + (fini && !demo.on ? "Clique sur une autre cellule pour voir ce qui se passerait si c'était elle le gamète fécondé. " : "") + "Dans le caryotype, les longueurs sont à l'échelle" + (a21 && ZO[PV] > 1 ? " (paire " + PV + " agrandie " + D.nz(ZO[PV], 1) + " fois)" : "") + " ; les bandes sont schématiques." + (zok && Z.quoi === "Turner" ? " La plupart des grossesses 45,X s'interrompent d'elles-mêmes ; les personnes nées avec un syndrome de Turner sont des femmes. En réalité, c'est le X du père qui manque environ 8 fois sur 10." : zok && Z.quoi === "Klinefelter" ? " Les personnes 47,XXY sont des hommes ; le caryotype est souvent découvert à l'âge adulte." : zok && a21 && Z.n === 47 && PV !== "21" ? " La trisomie " + PV + " entraîne des atteintes sévères : beaucoup de grossesses s'interrompent d'elles-mêmes." : zok && Z.quoi === "trisomie 21" && mere ? " La fréquence des non-disjonctions augmente avec l'âge de la mère." : ""), ""); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } else if (st.q < QH) st.q = Math.min(QH, st.q + dt * 1.05); else if (st.up < 1 && (st.up = Math.min(1, st.up + dt / 0.6)) < 1){ } else st.f = Math.min(FE, st.f + dt); render(dt); }).play();
  }
});
})();
/* </v8 b6-c04-caryotype> */

SFA.sim({
  id: "b6-c04-depistage", ch: "c04", tag: "Pour aller plus loin",
  titre: "Dépistage prénatal : que vaut un test positif ?",
  resume: "Âge de la mère, sensibilité et spécificité : calcule combien de tests positifs correspondent vraiment à une trisomie 21.",
  but: "Au laboratoire, les prises de sang de 100 000 femmes enceintes défilent dans l'analyseur : c'est un dépistage de la trisomie 21 sur l'ADN fœtal libre circulant dans le sang maternel (DPNI), réglé par défaut à 99 % de sensibilité et 99,9 % de spécificité. Chaque test positif rejoint le portoir du premier plan, puis le caryotype fœtal (après amniocentèse) dit s'il s'agit vraiment d'une trisomie 21. Règle l'âge de la mère, la sensibilité et la spécificité ; touche un tube du portoir pour voir son caryotype. À comparer : le dépistage combiné du 1er trimestre (prise de sang et échographie), avec environ 5 % de faux positifs, a une VPP de quelques % seulement (règle la spécificité à 95 %).",
  aRetenir: "Sensibilité : part des fœtus atteints que le test détecte. Spécificité : part des fœtus non atteints que le test déclare négatifs. La valeur prédictive positive (VPP) = vrais positifs / tous les positifs dépend de la fréquence de la maladie : quand la maladie est rare, même un très bon test donne une proportion notable de faux positifs.",
  piege: "Un test de dépistage positif n'est pas un diagnostic : il doit être confirmé par un caryotype fœtal (après amniocentèse, par exemple). Et la VPP n'est pas égale à la sensibilité : avec 99 % de sensibilité et 99,9 % de spécificité, la VPP n'est que d'environ 50 % chez une femme de 30 ans. Les fréquences selon l'âge sont des ordres de grandeur.",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.45 : 0.98});
    var age = k.slider("Âge de la mère", 20, 45, 1, 30, "ans", function(){ reset(); });
    var se = k.slider("Sensibilité du test", 80, 100, 0.5, 99, "%", function(){ reset(); });
    var sp = k.slider("Spécificité du test", 95, 100, 0.1, 99.9, "%", function(){ reset(); });
    var ro = k.readouts(["Fréquence de la trisomie 21", "Vrais positifs", "Faux positifs", "Valeur prédictive positive"]);
    var note = k.note("", "");
    var AG = [20, 25, 30, 35, 40, 45], OD = [1667, 1250, 950, 380, 105, 30];
    function prev(a){ for (var i = 0; i < AG.length - 1; i++) if (a <= AG[i + 1]){ var t = (a - AG[i]) / (AG[i + 1] - AG[i]); return Math.exp(Math.log(1 / OD[i]) * (1 - t) + Math.log(1 / OD[i + 1]) * t); } return 1 / OD[5]; }
    function ppv(a){ var pv = prev(a), tp = pv * se.value / 100, fp = (1 - pv) * (1 - sp.value / 100); return tp / (tp + fp); }
    var T = 0, done = 0, oT = 0, oF = 0, rack = [], fly = [], sel = -1, hold = 0, belt = 0, slots = [], rng = B.rng(97), slideT = -9, gone = null, lastFly = -9;
    function reset(){ done = 0; oT = 0; oF = 0; rack = []; fly = []; sel = -1; hold = 0;
      /* démarrage : les premières grossesses sont analysées d'un coup, pour que le portoir ne soit pas vide */
      var pv = prev(age.value), pT = pv * se.value / 100, pF = (1 - pv) * (1 - sp.value / 100);
      while (rack.length < 8 && done < 60000){ var e = pois(1000 * pT), f = pois(1000 * pF); done += 1000; for (var q = 0; q < e + f; q++){ var v = q < e; if (v) oT++; else oF++; if (rack.length >= 10) rack.shift(); rack.push({v: v, t: T - 2}); } } }
    /* un tube arrive au portoir : le plus ancien sort à gauche */
    function land(v, pend){ if (rack.length >= 10){ gone = rack.shift(); if (sel >= 0) sel--; } slideT = T; var o = {v: v, t: T, pend: !!pend}; rack.push(o); return o; }
    function pois(l){ if (l > 30) return Math.max(0, Math.round(l + Math.sqrt(l) * (rng() + rng() + rng() - 1.5) * 2)); var L = Math.exp(-l), kk = 0, p = 1; do { kk++; p *= rng(); } while (p > L); return kk - 1; }
    var CV = "#6d5a8c", CF = "#7b8796";
    function gp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
    function tube(ctx, x, yb, h, w, cap, a, tag){
      ctx.save(); if (a != null) ctx.globalAlpha = a;
      var r = w / 2, top = yb - h;
      D.rr(ctx, x - r, top + h * 0.12, w, h * 0.88, r); ctx.save(); ctx.clip();
      var gb = ctx.createLinearGradient(x - r, 0, x + r, 0); gb.addColorStop(0, "#5a0f14"); gb.addColorStop(0.35, "#a3222a"); gb.addColorStop(1, "#4a0a0e"); ctx.fillStyle = gb; ctx.fillRect(x - r, top + h * 0.45, w, h);
      ctx.fillStyle = "rgba(240,215,150,.85)"; ctx.fillRect(x - r, top + h * 0.38, w, h * 0.08);
      ctx.restore();
      var gg = ctx.createLinearGradient(x - r, 0, x + r, 0); gg.addColorStop(0, "rgba(255,255,255,.55)"); gg.addColorStop(0.3, "rgba(255,255,255,.08)"); gg.addColorStop(1, "rgba(160,180,200,.35)");
      D.rr(ctx, x - r, top + h * 0.12, w, h * 0.88, r); ctx.fillStyle = gg; ctx.fill(); ctx.strokeStyle = "rgba(90,110,130,.55)"; ctx.lineWidth = 1; ctx.stroke();
      D.cap(ctx, x - r * 0.45, top + h * 0.2, x - r * 0.45, yb - r, Math.max(1, w * 0.12), "rgba(255,255,255,.7)");
      var gc = ctx.createLinearGradient(x - r, 0, x + r, 0); gc.addColorStop(0, D.sh(cap, 0.3)); gc.addColorStop(1, D.sh(cap, -0.35)); ctx.fillStyle = gc; D.rr(ctx, x - r - 1.5, top, w + 3, h * 0.16, 2.5); ctx.fill();
      if (tag){ /* étiquette collée sur le tube */ var tw = Math.max(w + 4, D.tw(ctx, tag, 11, 800) + 6), ty = top + h * 0.5, gl = ctx.createLinearGradient(x - tw / 2, 0, x + tw / 2, 0), vt = tag === "T21";
        gl.addColorStop(0, vt ? D.sh(CV, 0.15) : "#ffffff"); gl.addColorStop(0.7, vt ? CV : "#f1f3f5"); gl.addColorStop(1, vt ? D.sh(CV, -0.3) : "#c9ced5");
        ctx.fillStyle = gl; D.rr(ctx, x - tw / 2, ty, tw, 18, 2); ctx.fill(); D.T(ctx, tag, x, ty + 9.5, {s: 11, w: 800, c: vt ? "#fff" : "#5f6b7a"}); }
      ctx.restore();
    }
    function chromo(ctx, x, y, h, col){ var w = h * 0.28; D.cap(ctx, x - w * 0.5, y - h / 2, x + w * 0.3, y + h / 2, w, col); D.cap(ctx, x + w * 0.5, y - h / 2, x - w * 0.3, y + h / 2, w, col); ctx.fillStyle = D.sh(col, -0.3); ctx.beginPath(); ctx.arc(x, y - h * 0.12, w * 0.45, 0, 6.2832); ctx.fill(); }
    c.pointer(function(t, p){ if (t !== "down") return; var b = -1; slots.forEach(function(s, i){ if (s && Math.abs(p.x - s.x) < s.w && p.y > s.y0 && p.y < s.y1) b = i; }); sel = b === sel ? -1 : b; });

    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, i, N = 100000, pv = prev(age.value), sick = pv * N, tp = sick * se.value / 100, fn = sick - tp, fp = (N - sick) * (1 - sp.value / 100), V = tp / (tp + fp); var tpR = Math.round(tp), fpR = Math.round(fp), Vd = tpR + fpR > 0 ? tpR / (tpR + fpR) : V;
      c.clear();
      /* mur carrelé et paillasse */
      var by = H * (mob ? 0.42 : 0.4);
      var gw = ctx.createLinearGradient(0, 0, 0, by); gw.addColorStop(0, "#eef3f7"); gw.addColorStop(1, "#dde6ee"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, by);
      ctx.strokeStyle = "rgba(140,160,180,.22)"; ctx.lineWidth = 1; for (var ty = 0; ty < by; ty += 26){ ctx.beginPath(); ctx.moveTo(0, ty); ctx.lineTo(W, ty); ctx.stroke(); for (var tx = (ty / 26 % 2) * 13; tx < W; tx += 26){ ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + 26); ctx.stroke(); } }
      var gt = ctx.createLinearGradient(0, by, 0, H); gt.addColorStop(0, "#c9d3dc"); gt.addColorStop(0.08, "#f4f7f9"); gt.addColorStop(1, "#e2e8ee"); ctx.fillStyle = gt; ctx.fillRect(0, by, W, H - by);
      /* tapis roulant */
      var yb = by + 6, bh = 12, ax0 = W * (mob ? 0.3 : 0.34), ax1 = W * (mob ? 0.66 : 0.62);
      D.shadow(ctx, W / 2, yb + bh + 8, W * 0.6, 8, 0.25);
      ctx.fillStyle = "#2b3138"; D.rr(ctx, -10, yb, W + 20, bh, 5); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.12)"; ctx.lineWidth = 2;
      for (var sx = (belt * 40) % 18 - 18; sx < W; sx += 18){ ctx.beginPath(); ctx.moveTo(sx, yb + 2); ctx.lineTo(sx + 6, yb + bh - 2); ctx.stroke(); }
      ctx.fillStyle = "#59636e"; ctx.fillRect(-10, yb + bh, W + 20, 5);
      var th = mob ? 34 : 42, tw = mob ? 10 : 12, sp2 = mob ? 26 : 30, off = (belt * 40) % sp2;
      for (var x = off - sp2; x < W + sp2; x += sp2){ if (x > ax0 - 6 && x < ax1 + 6) continue; tube(ctx, x, yb + 2, th, tw, x > ax1 ? "#3f9e6e" : "#5b7fa8"); }
      D.T(ctx, "tests négatifs →", W - 10, yb + bh + 18, {s: 11, w: 800, c: "#2a7a52", a: "right"}); D.T(ctx, "prises de sang", 10, yb - th - 12, {s: 11, w: 800, c: "#41618a", a: "left"});
      /* analyseur */
      var aw = ax1 - ax0, ah = 112, ay = yb + bh + 4 - ah;
      D.shadow(ctx, ax0 + aw / 2, yb + bh + 6, aw * 0.65, 9, 0.4);
      ctx.save(); ctx.shadowColor = "rgba(20,30,45,.28)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
      var ga = ctx.createLinearGradient(ax0, 0, ax1, 0); ga.addColorStop(0, "#fbfcfd"); ga.addColorStop(0.6, "#e4e9ee"); ga.addColorStop(1, "#c3ccd5"); ctx.fillStyle = ga; D.rr(ctx, ax0, ay, aw, ah, 10); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#1b2430"; D.rr(ctx, ax0 + 10, ay + 10, aw - 20, 34, 6); ctx.fill();
      var cnt = gp(Math.min(N, done)) + " / " + gp(N); D.T(ctx, cnt, ax0 + aw / 2, ay + 27.5, {s: Math.min(15, (aw - 30) / cnt.length * 1.62), w: 600, c: "#bdf5d4", mono: true});
      D.T(ctx, "grossesses testées", ax0 + aw / 2, ay + 56, {s: 11, w: 800, c: "#5f6b7a"});
      ctx.fillStyle = "#151b22"; D.rr(ctx, ax0 + 14, yb - 30, aw - 28, 34, 5); ctx.fill();
      var scan = 0.5 + 0.5 * Math.sin(T * 9); S.draw.glow(c, ax0 + aw / 2, yb - 13, 30, "#ff3b3b", 0.25 + 0.3 * scan); D.cap(ctx, ax0 + 22, yb - 13, ax1 - 22, yb - 13, 1.6, "rgba(255,80,80," + (0.5 + 0.5 * scan) + ")");
      /* carte : fréquences naturelles */
      var cw = mob ? W * 0.5 - 14 : W * 0.3, ch = mob ? 112 : 120, cx0 = 10, cy0 = 10;
      D.card(ctx, cx0, cy0, cw, ch, {r: 10, stroke: false});
      D.T(ctx, "Sur 100 000 grossesses", cx0 + 10, cy0 + 14, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var Lr = [["trisomies 21", sick, "#13233a"], ["vrais positifs", tp, CV], ["faux positifs", fp, "#5f6b7a"], ["cas manqués", fn, "#9b3a2a"]];
      Lr.forEach(function(l, q){ var yy = cy0 + 35 + q * (mob ? 19 : 21); D.T(ctx, gp(l[1]), cx0 + (mob ? 50 : 56), yy, {s: mob ? 12 : 13, w: 800, c: l[2], a: "right", mono: true}); D.T(ctx, l[0], cx0 + (mob ? 56 : 62), yy, {s: 11, w: 700, c: l[2], a: "left"}); });
      /* carte : VPP selon l'âge */
      var vw = mob ? W * 0.5 - 14 : W * 0.3, vx = W - vw - 10, vy = 10, vh = ch;
      D.card(ctx, vx, vy, vw, vh, {r: 10, stroke: false});
      D.T(ctx, "VPP selon l'âge", vx + 10, vy + 14, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var gx0 = vx + 40, gx1 = vx + vw - 14, gy0 = vy + 30, gy1 = vy + vh - 24, X = function(a){ return gx0 + 10 + (a - 20) / 25 * (gx1 - gx0 - 10); }, Y = function(v){ return gy1 - v * (gy1 - gy0); };
      ctx.strokeStyle = "#e3e7ec"; ctx.lineWidth = 1; [0, 1].forEach(function(v){ ctx.beginPath(); ctx.moveTo(gx0, Y(v)); ctx.lineTo(gx1, Y(v)); ctx.stroke(); D.T(ctx, v * 100 + " %", gx0 - 4, Y(v), {s: 11, w: 700, c: "#8a95a3", a: "right"}); });
      [20, 45].forEach(function(a){ D.T(ctx, a + " ans", X(a), gy1 + 12, {s: 11, w: 700, c: "#8a95a3", a: a === 20 ? "left" : "right"}); });
      ctx.strokeStyle = CV; ctx.lineWidth = 2.2; ctx.beginPath(); for (i = 0; i <= 50; i++){ var aa = 20 + i / 2; if (i) ctx.lineTo(X(aa), Y(ppv(aa))); else ctx.moveTo(X(aa), Y(ppv(aa))); } ctx.stroke();
      S.draw.glow(c, X(age.value), Y(V), 12, CV, 0.4); D.ball(ctx, X(age.value), Y(V), 4.5, CV);
      /* portoir des tests positifs : une rangée de 10 tubes */
      /* le plus récent à gauche ; le plus ancien sort à droite par le haut */
      var big = mob ? 108 : 132, bw = mob ? 22 : 30, ry = H - (mob ? 100 : 100), rx0 = 18, rw = W - 36, sw = rw / 10;
      D.shadow(ctx, W / 2, ry + 12, rw * 0.56, 12, 0.35);
      var gr = ctx.createLinearGradient(0, ry - 20, 0, ry + 10); gr.addColorStop(0, "#e3e7ec"); gr.addColorStop(1, "#97a2ae"); ctx.fillStyle = gr; D.rr(ctx, rx0 - 6, ry - 18, rw + 12, 28, 5); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(rx0 - 4, ry - 17, rw + 8, 2);
      for (i = 0; i < 10; i++){ ctx.fillStyle = "rgba(40,50,60,.45)"; ctx.beginPath(); ctx.ellipse(rx0 + sw * (i + 0.5), ry - 12, bw * 0.55, 4, 0, 0, 6.2832); ctx.fill(); }
      var sl = 1 - D.ease((T - slideT) / 0.45), offx = -sl * sw;
      if (gone && sl > 0){ tube(ctx, rx0 + sw * 9.5, ry - 6, big * (0.85 + 0.15 * sl), bw, "#d23b3b", sl * sl, gone.v ? "T21" : "46"); }
      slots = [];
      for (i = 0; i < rack.length; i++){ var r = rack[i], pos = rack.length - 1 - i, xs = rx0 + sw * (pos + 0.5) + offx; if (r.pend) continue;
        if (pos === 0 && sl > 0) xs = rx0 + sw * 0.5; var tag = T - r.t > 0.9 ? (r.v ? "T21" : "46") : null;
        
        if (sel === i) S.draw.glow(c, xs, ry - big * 0.5, big * 0.7, r.v ? CV : "#1f4b9e", 0.35);
        tube(ctx, xs, ry - 6, big, bw, "#d23b3b", 1, tag);
        slots[i] = {x: xs, w: sw * 0.5, y0: ry - big - 6, y1: ry + 6}; }
      /* tubes en vol vers la première place libre */
      fly.forEach(function(f){ if (T < f.t) return; var u = D.ease((T - f.t) / 0.8), x0 = ax0 + aw * 0.3, y0 = yb + bh + 2, tx2 = rx0 + sw * 0.5, ty2 = ry - 6;
        tube(ctx, x0 + (tx2 - x0) * u, y0 + (ty2 - y0) * u - Math.sin(u * Math.PI) * 50, th + (big - th) * u, tw + (bw - tw) * u, "#d23b3b"); });
      /* le chiffre-chute : part des vrais positifs */
      var ly = ry + 34, pct = S.fmt(Vd * 100, 0) + " %", wp = D.tw(ctx, pct, 28, 800);
      D.T(ctx, pct, 12, ly, {s: 28, w: 800, c: CV, a: "left"});
      D.T(ctx, mob ? "des positifs sont de vraies T21" : "des tests positifs sont de vraies trisomies 21", 20 + wp, ly + 2, {s: mob ? 11.5 : 13, w: 800, c: "#3b4757", a: "left"});
      var bx = 12, bwid = W - 24, byy = ly + 20, bhh = 26, vw2 = Math.max(2, bwid * V);
      ctx.save(); ctx.shadowColor = "rgba(20,30,45,.2)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, bx, byy, bwid, bhh, 6); ctx.fillStyle = "#d9dee4"; ctx.fill(); ctx.restore();
      ctx.save(); D.rr(ctx, bx, byy, bwid, bhh, 6); ctx.clip(); var gv = ctx.createLinearGradient(0, byy, 0, byy + bhh); gv.addColorStop(0, D.sh(CV, 0.2)); gv.addColorStop(1, CV); ctx.fillStyle = gv; ctx.fillRect(bx, byy, vw2, bhh); ctx.restore();
      if (vw2 > 70) D.T(ctx, "vraies T21", bx + 10, byy + bhh / 2, {s: 11.5, w: 800, c: "#fff", a: "left"});
      if (bwid - vw2 > 110) D.T(ctx, "fausses alertes", bx + bwid - 10, byy + bhh / 2, {s: 11.5, w: 800, c: "#4b5766", a: "right"});
      /* caryotype du tube touché */
      if (sel >= 0 && rack[sel] && slots[sel]){
        var rr = rack[sel], pw = mob ? 230 : 250, ph = 90, px = D.cl(slots[sel].x - pw / 2, 8, W - pw - 8), py = slots[sel].y0 - ph - 10;
        D.card(ctx, px, py, pw, ph, {r: 10, stroke: false});
        D.T(ctx, "Caryotype fœtal : paire 21", px + pw / 2, py + 14, {s: 11, w: 800, c: "#5f6b7a"});
        var nC = rr.v ? 3 : 2; for (i = 0; i < nC; i++) chromo(ctx, px + pw / 2 + (i - (nC - 1) / 2) * 20, py + 42, 26, rr.v && i === 2 ? CV : "#4a6fa5");
        D.T(ctx, rr.v ? "47 chromosomes : trisomie 21 confirmée" : "46 chromosomes : faux positif", px + pw / 2, py + 74, {s: 11.5, w: 800, c: rr.v ? CV : "#3b4757"});
      } else D.T(ctx, "Touche un tube du portoir", W - 12, ry - big - 16, {s: 11, w: 700, c: "#7b8796", a: "right"});
      ro.set(0, "1 sur " + S.fmt(Math.round(1 / pv), 0)); ro.set(1, gp(tpR)); ro.set(2, gp(fpR)); ro.set(3, S.fmt(Vd * 100, 0) + " %");
      var ob = oT + oF;
      note.set("Calcul sur 100 000 grossesses : " + gp(tpR) + " vrais positifs et " + gp(fpR) + " faux positifs, soit " + gp(tpR + fpR) + " tests positifs ; VPP = " + gp(tpR) + " / " + gp(tpR + fpR) + " ≈ " + S.fmt(tpR / (tpR + fpR) * 100, 0) + " %." + (ob ? " Dans l'analyseur (tirage au hasard) : " + ob + " positif" + (ob > 1 ? "s" : "") + ", dont " + oT + " vraie" + (oT > 1 ? "s" : "") + " trisomie" + (oT > 1 ? "s" : "") + " 21 (" + S.fmt(oT / ob * 100, 0) + " %)." : "") + (V < 0.5 ? " <b>Plus de la moitié des tests positifs sont de fausses alertes.</b>" : ""), V < 0.5 ? "warn" : "");
    }
    reset();
    k.draw(render);
    var Lp = k.loop(function(dt){
      T += dt; belt += dt;
      var pv = prev(age.value), pT = pv * se.value / 100, pF = (1 - pv) * (1 - sp.value / 100), rate = Math.min(1000, 1.6 / (pT + pF));
      if (done < 100000){ var nn = Math.min(100000 - done, rate * dt); done += nn; var e = pois(nn * pT), f = pois(nn * pF), q;
        for (q = 0; q < e + f; q++){ var v = q < e; if (v) oT++; else oF++; fly.push({t: Math.max(T, lastFly + 0.45) + q * 0.45, v: v}); lastFly = fly[fly.length - 1].t; } }
      else { hold += dt; if (hold > 3){ done = 0; oT = 0; oF = 0; hold = 0; } }
      fly.forEach(function(f){ if (!f.r && T >= f.t + 0.35) f.r = land(f.v, true); });
      fly = fly.filter(function(f){ if (T - f.t >= 0.8){ if (f.r){ f.r.pend = false; f.r.t = T; } else land(f.v); return false; } return true; });
      render();
    });
    Lp.play();
  }
});

})();
