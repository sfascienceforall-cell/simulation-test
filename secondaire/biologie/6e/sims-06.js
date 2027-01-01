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
/* Chapitre 6 · Évolution : sélection naturelle et adaptation */
(function(){
var B = window.B6;

SFA.sim({
  id: "b6-c06-phalenes", ch: "c06", tag: "Classique",
  titre: "Phalènes du bouleau : l'environnement trie les phénotypes",
  resume: "Selon la couleur de l'écorce, les oiseaux mangent plus souvent la forme claire ou la forme foncée : la population évolue génération après génération.",
  but: "Règle le noircissement de l'écorce (suie), l'intensité de la prédation et la proportion initiale de phalènes foncées, puis lance les générations. Le graphe montre la proportion de formes foncées ; les phalènes visibles sur l'écorce sont celles de la génération affichée.",
  aRetenir: "Variation héréditaire (formes claire et foncée) + survie différentielle (les phalènes mal camouflées sont davantage mangées) = changement de la fréquence des formes au fil des générations. Les individus ne changent pas de couleur : c'est la composition de la population qui change. Avec les valeurs par défaut, la forme foncée passe d'environ 1 % à plus de 95 % en une cinquantaine de générations, comme à Manchester au 19e siècle.",
  piege: "La population ne « décide » pas de s'adapter : la sélection ne crée pas la forme foncée, elle trie des formes déjà présentes. Si l'écorce est à moitié noircie (50 %), aucune forme n'est avantagée. Modèle simplifié : un seul gène, grande population, générations séparées.",
  build: function(k, S){
    var c = k.canvas(430), P = S.draw.palette, g = 0;
    var t = k.slider("Noircissement de l'écorce (suie)", 0, 100, 5, 100, "%", function(){ g = 0; lp.pause(); showAll = true; });
    var m = k.slider("Intensité de la prédation", 0, 0.6, 0.05, 0.2, "", function(){ showAll = true; });
    var p0 = k.slider("Phalènes foncées au départ", 1, 99, 1, 1, "%", function(){ showAll = true; });
    var showAll = true, GEN = 60;
    var lp = k.loop(function(dt){ g += dt * 6; if (g >= GEN){ g = GEN; lp.pause(); } k.redraw(); });
    k.button("Lancer les générations", function(){ g = 0; showAll = false; lp.play(); }, true);
    var ro = k.readouts(["Survie forme foncée", "Survie forme claire", "% de foncées à la génération affichée", "Générations pour dépasser 50 %"]);
    var note = k.note("", "");
    var pos = [], r = B.rng(99); for (var i = 0; i < 90; i++) pos.push([r(), r()]);
    function moth(x, y, dark){ var ctx = c.ctx; ctx.save(); ctx.translate(x, y); ctx.fillStyle = dark ? "#1f2227" : "#f3efe4"; ctx.strokeStyle = dark ? "#d8d6cf" : "#2c3a4e"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(0, 0, 8, 4.5, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, tt = t.value / 100, mm = m.value;
      var wd = 1 - mm * (0.25 + 0.75 * (1 - tt)), wl = 1 - mm * (0.25 + 0.75 * tt), pr = [p0.value / 100], q;
      for (q = 1; q <= GEN; q++){ var pp = pr[q - 1]; pr.push(pp * wd / (pp * wd + (1 - pp) * wl)); }
      var gi = showAll ? GEN : Math.floor(g), pc = pr[gi];
      /* écorce et phalènes */
      var by = 8, bh = 120, lum = Math.round(215 - tt * 165); ctx.fillStyle = "rgb(" + lum + "," + (lum - 3) + "," + (lum - 8) + ")"; ctx.fillRect(10, by, c.W - 20, bh);
      for (q = 0; q < 8; q++){ ctx.strokeStyle = "rgba(0,0,0,.08)"; ctx.beginPath(); ctx.moveTo(10 + q * (c.W - 20) / 8 + 10, by); ctx.lineTo(10 + q * (c.W - 20) / 8 + 3, by + bh); ctx.stroke(); }
      var nd = Math.round(pc * 90); for (q = 0; q < 90; q++) moth(22 + pos[q][0] * (c.W - 44), by + 12 + pos[q][1] * (bh - 24), q < nd);
      S.draw.text(c, "Génération " + gi + " : " + nd + " foncées sur 90", c.W - 14, by + bh + 14, {size: 12, align: "right", color: P.grey});
      var ax = S.draw.axes(c, {x0: 0, x1: GEN, y0: 0, y1: 100, stepX: 10, stepY: 25, t: by + bh + 28, b: 30, xl: "générations", yl: "% de foncées", l: 44});
      ctx.strokeStyle = P.ink; ctx.lineWidth = 3; ctx.beginPath(); for (q = 0; q <= gi; q++){ var X = ax.X(q), Y = ax.Y(pr[q] * 100); if (q === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } ctx.stroke();
      S.draw.dot(c, ax.X(gi), ax.Y(pc * 100), 6, P.red);
      var n50 = "—"; if (pr[0] < 0.5 && wd > wl){ var pp2 = pr[0], n = 0; while (pp2 < 0.5 && n < 5000){ pp2 = pp2 * wd / (pp2 * wd + (1 - pp2) * wl); n++; } n50 = n >= 5000 ? "plus de 5 000" : n; } else if (pr[0] >= 0.5) n50 = "déjà dépassé";
      ro.set(0, S.fmt(wd * 100, 1) + " %"); ro.set(1, S.fmt(wl * 100, 1) + " %"); ro.set(2, S.fmt(pc * 100, 1) + " %"); ro.set(3, n50);
      note.set(Math.abs(wd - wl) < 1e-9 ? "Les deux formes ont la même chance de survie : la sélection ne favorise aucune forme, la composition reste inchangée." : wd > wl ? "Écorce sombre : la forme foncée, mieux camouflée, survit davantage et devient majoritaire." : "Écorce claire : c'est la forme claire qui est avantagée ; la proportion de foncées diminue.", "");
    });
  }
});

/* <v8 b6-c06-antibiotiques> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une boîte de Pétri vue de dessus ; les résistantes sont là avant l'antibiotique, il fait de la place pour elles */
var M = 400, NS = 120, GR = 0.17, TF = 26.5, BL = "#2f74c0", RO = "#d0432b", VI = "#6236c4", SITE = [], VOI = [], ANG = [], RMX = 0;
function alea(s){ return function(){ s = (s + 0x6D2B79F5) | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function melange(s){ var r = alea(s), a = [], i, j, t; for (i = 0; i < M; i++) a.push(i); for (i = M - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
/* 400 places serrées dans un disque (réseau hexagonal), et les six voisines de chacune */
(function(){ var a, b, L = [], ix = {}, DX = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]], r = alea(3); for (a = -14; a <= 14; a++) for (b = -14; b <= 14; b++){ var x = a + b / 2, y = b * Math.sqrt(3) / 2; L.push([x, y, a, b, x * x + y * y]); }
  L.sort(function(p, q){ return Math.round((p[4] - q[4]) * 1e6) || p[3] - q[3] || p[2] - q[2]; }); SITE = L.slice(0, M); RMX = Math.sqrt(SITE[M - 1][4]); SITE.forEach(function(s, i){ ix[s[2] + "," + s[3]] = i; ANG.push(r() * Math.PI); });
  SITE.forEach(function(s, i){ VOI[i] = DX.map(function(d){ var k = ix[(s[2] + d[0]) + "," + (s[3] + d[1])]; return k === undefined ? -1 : k; }); }); })();
var ORD = melange(5), RES = melange(23);
/* un quart de jour par pas : l'antibiotique tue une part des sensibles, les défenses éliminent 2 paquets, puis chaque paquet qui a une place vide à côté se divise avec la probabilité GR (résistantes : 5 % de moins) */
function modele(o){ var r = alea(11), A = [], IM = [[]], S = [M - o.res.length], R = [o.res.length], cur = [], surv = Math.pow(1 - o.tue, 0.25), n, i, h; for (i = 0; i < M; i++) cur.push(1); o.res.forEach(function(q){ cur[q] = 2; }); A.push(cur);
  for (n = 1; n <= NS; n++){ var c = cur.slice(), im = [], act = (n - 1) / 4 < o.duree, occ, ns = 0, nr = 0;
    for (i = 0; i < M; i++){ var u = r(); if (act && c[i] === 1 && u >= surv) c[i] = 0; }
    if (o.imm){ occ = []; for (i = 0; i < M; i++) if (c[i]) occ.push(i); for (h = 0; h < 2; h++){ var v = r(); if (occ.length){ var q = Math.floor(v * occ.length); c[occ[q]] = 0; im.push(occ[q]); occ.splice(q, 1); } } }
    var av = c.slice(); for (h = 0; h < M; h++){ i = ORD[h]; var a = r(), b = r(); if (av[i] && a < (av[i] === 1 ? GR : GR * 0.95)){ var d0 = Math.floor(b * 6); for (var e = 0; e < 6; e++){ var k = VOI[i][(d0 + e) % 6]; if (k >= 0 && !c[k]){ c[k] = av[i]; break; } } } }
    for (i = 0; i < M; i++){ if (c[i] === 1) ns++; else if (c[i] === 2) nr++; } A.push(c); IM.push(im); S.push(ns); R.push(nr); cur = c; }
  return {A: A, IM: IM, S: S, R: R}; }
SFA.sim({
  id: "b6-c06-antibiotiques", ch: "c06", tag: "Santé",
  titre: "Résistance aux antibiotiques : triée, pas créée",
  resume: "Une boîte de Pétri couverte de bactéries, deux résistantes parmi elles : l'antibiotique vide la boîte et leur laisse la place.",
  but: "Quelques bactéries sont résistantes avant tout traitement. Règle la durée du traitement (glisse la poignée violette du graphe), son efficacité et le nombre de résistantes au départ, puis laisse passer 30 jours. Clique une bactérie de la boîte pour la rendre résistante ou sensible.",
  aRetenir: "L'antibiotique ne crée pas la résistance : des bactéries résistantes existent déjà (mutations aléatoires, ou gènes reçus d'autres bactéries) et sont sélectionnées quand les sensibles disparaissent. Plus il y a de bactéries au départ, plus il y a de chances d'en trouver une résistante. Le système immunitaire peut éliminer les bactéries résistantes tant qu'elles sont peu nombreuses ; trop nombreuses, elles peuvent le déborder.",
  piege: "Ce n'est pas le patient qui devient résistant, ce sont ses bactéries qui ont été triées. Trop court ou trop peu dosé, le traitement laisse repousser les sensibles ; le prolonger n'agit pas sur les résistantes : il faut un autre antibiotique. Modèle simplifié, valeurs pédagogiques : dans la réalité, une bactérie résistante sur un million ou moins.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, md = null, mk = "";
    var st = {du: 5, tue: 0.9, res: RES.slice(0, 2), imm: false, j: 0, mx: 0, play: false, T: 0, wake: 7, drag: "", an: 0};
    var sd = k.slider("Durée du traitement", 0, 14, 1, 5, "jours", function(v){ stop(); st.du = v; jouer(); });
    var se = k.slider("Sensibles tuées chaque jour", 50, 95, 5, 90, "%", function(v){ stop(); st.tue = v / 100; jouer(); });
    var sn = k.slider("Résistantes au départ (sur 400)", 0, 20, 1, 2, "", function(v){ stop(); st.res = RES.slice(0, v); jouer(); });
    var ti = k.toggle("Dans le corps : les défenses immunitaires aident", false, function(v){ stop(); st.imm = v; jouer(); });
    k.button("Laisser passer 30 jours", function(){ stop(); jouer(); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Résistantes au départ", "Sensibles en fin de traitement", "Résistantes au jour 30", "Sensibles au jour 30"]), nt = D.note(k);
    function calc(){ var q = [st.du, st.tue, st.imm, st.res.join("-")].join("|"); if (q !== mk){ mk = q; md = modele({duree: st.du, tue: st.tue, res: st.res, imm: st.imm}); } return md; }
    function jouer(){ st.j = 0; st.mx = 0; st.play = true; }
    function stop(){ if (demo.on){ demo.stop(); st.play = false; } st.an = 0; }
    function pose(n, du){ if (st.res.length !== n || st.res[0] !== RES[0] && n){ st.res = RES.slice(0, n); } if (+sn.value !== n) sn.set(n); }
    function start(){ st.du = 5; st.tue = 0.9; st.imm = false; st.res = RES.slice(0, 2); sd.set(5); se.set(90); sn.set(2); ti.set(false); st.play = false; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var b = t >= 17.3; pose(b ? 0 : 2); st.j = b ? t < 19 ? 0 : t < 22 ? (t - 19) / 3 * 5 : D.lerp(5, 30, D.u(t, 22, 24.2)) : t < 4.3 ? 0 : t < 7.7 ? (t - 4.3) / 3.4 * 5 : D.lerp(5, 30, D.u(t, 7.7, 11.9)); st.mx = st.j; st.an = b ? 0 : Math.min(D.u(t, 1.6, 2), 1 - D.u(t, 6, 6.4)); }
    function titre(t){ return D.titre(t, [[0, "D'où vient la résistance ?", ["400 paquets de bactéries, aucun antibiotique encore", "400 paquets de bactéries, sans antibiotique"]],
      [1.6, [["2 résistantes sont déjà là", RO]], ["une mutation au hasard, avant tout traitement"]],
      [4.3, [["L'antibiotique tue les sensibles", VI]], ["90 % par jour ; sur les résistantes, aucun effet", "90 % par jour ; résistantes : aucun effet"]],
      [7.7, "La place est libre pour elles", ["plus de concurrence : les résistantes se multiplient", "sans concurrence, elles se multiplient"]],
      [11.9, [["Jour 30 : 2 → 400 résistantes", RO]], ["l'antibiotique les a triées, il ne les a pas créées", "triées par l'antibiotique, pas créées par lui"]],
      [17.3, "Et sans résistante au départ ?", ["même boîte, même antibiotique, même durée", "même antibiotique, même durée"]],
      [22, [["Aucune résistante n'apparaît", D.GREEN]], ["boîte vide : l'antibiotique n'en fabrique pas"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var P = V.pt(q), i, h = -1, bd = 1e9, hd = G.a && Math.hypot(P.x - G.a.X(st.du), P.y - G.a.T + 3) < 20, gr = G.a && P.x > G.a.L - 8 && P.x < G.a.R + 8 && P.y > G.a.T + 4 && P.y < G.a.B + 18, bo = G.d && Math.hypot(P.x - G.d[0], P.y - G.d[1]) < G.d[2]; if (type !== "move") st.wake = 7;
      if (type === "move"){ c.cv.style.cursor = hd || gr ? "ew-resize" : bo ? "pointer" : "default"; return; }
      if (type === "down"){ if (hd){ stop(); st.drag = "du"; } else if (gr){ stop(); st.play = false; st.drag = "j"; } else if (bo){ stop(); SITE.forEach(function(s, n){ var d = Math.hypot(G.d[0] + s[0] * G.d[3] - P.x, G.d[1] + s[1] * G.d[3] - P.y); if (d < bd){ bd = d; h = n; } }); if (h >= 0){ st.play = false; st.j = st.mx = 0; i = st.res.indexOf(h); st.res = st.res.slice(); if (i >= 0) st.res.splice(i, 1); else if (st.res.length < 20) st.res.push(h); sn.set(st.res.length); } } }
      if ((type === "drag" || type === "down") && st.drag === "du"){ var v = D.clamp(Math.round(G.a.ix(P.x)), 0, 14); if (v !== st.du){ st.du = v; sd.set(v); st.j = st.mx = 0; st.play = false; } }
      if ((type === "drag" || type === "down") && st.drag === "j"){ st.j = D.clamp(G.a.ix(P.x), 0, 30); st.mx = Math.max(st.mx, st.j); }
      if (type === "up"){ if (st.drag === "du") jouer(); st.drag = ""; } k.redraw(); });
    /* ---- dessin des bactéries : bâtonnets en volume, tracés par lots ---- */
    function lot(ctx, L, col, w, l, dk){ if (!L.length) return; function pass(lw, cl, dx, dy, f){ ctx.strokeStyle = cl; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); L.forEach(function(b){ var z = b[3], u = Math.cos(b[2]) * l * f * z / 2, v = Math.sin(b[2]) * l * f * z / 2; ctx.moveTo(b[0] - u + dx, b[1] - v + dy); ctx.lineTo(b[0] + u + dx + 0.01, b[1] + v + dy); }); ctx.stroke(); }
      pass(w + 1.5, D.shade(col, dk ? -0.45 : -0.38), 0, 0.5, 1); pass(w, col, 0, 0, 1); pass(w * 0.3, D.shade(col, 0.6), -w * 0.13, -w * 0.2, 0.8); }
    function phago(ctx, x, y, r, al){ ctx.save(); ctx.globalAlpha *= al; ctx.beginPath(); for (var a = 0; a <= 24; a++){ var h = a / 24 * 6.2832, q = r * (1 + 0.13 * Math.sin(3 * h + x) + 0.08 * Math.sin(5 * h + st.T * 3)); ctx.lineTo(x + q * Math.cos(h), y + q * Math.sin(h)); } ctx.closePath(); ctx.fillStyle = "rgba(240,190,90,.62)"; ctx.fill(); ctx.strokeStyle = "#a8741a"; ctx.lineWidth = 1.3; ctx.stroke(); D.disc(ctx, x - r * 0.25, y + r * 0.2, r * 0.34, "rgba(122,74,150,.75)"); D.disc(ctx, x + r * 0.2, y + r * 0.34, r * 0.28, "rgba(122,74,150,.75)"); ctx.restore(); }
    function boite(ctx, x, y, R, dk, ab){ var s; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6; } D.disc(ctx, x, y, R + 9, dk ? "#2c3e5c" : "#dfe8f1"); ctx.restore();
        ctx.strokeStyle = dk ? "#6f88b0" : "#9fb3c8"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y, R + 8.4, 0, 6.2832); ctx.stroke();
        s = st.imm ? dk ? [[0, "#4a2f3c"], [1, "#38222f"]] : [[0, "#fbe6e2"], [1, "#f0cdc6"]] : dk ? [[0, "#33363a"], [1, "#25292f"]] : [[0, "#fdf8ea"], [1, "#efe3c4"]]; D.disc(ctx, x, y, R + 3, D.rad(ctx, x - R * 0.2, y - R * 0.25, R * 0.1, R * 1.2, s));
        if (ab > 0){ ctx.save(); ctx.beginPath(); ctx.arc(x, y, R + 3, 0, 6.2832); ctx.clip(); D.disc(ctx, x, y, (R + 3) * Math.min(1, ab * 1.02), D.rgba(VI, dk ? 0.34 : 0.17)); ctx.restore(); }
        ctx.strokeStyle = dk ? "#8aa2c8" : "#b8c7d8"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, R + 3, 0, 6.2832); ctx.stroke(); }); }
    function reflet(ctx, x, y, R){ D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, R + 6, 3.5, 4.35); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, R + 6, 0.4, 0.85); ctx.stroke(); ctx.restore(); }); }
    function pipette(ctx, x, y, al, dk){ ctx.save(); ctx.globalAlpha = al; ctx.translate(x, y); ctx.rotate(0.62); D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(-1.6, 0); ctx.lineTo(-4.6, -26); ctx.lineTo(-4.6, -56); ctx.lineTo(4.6, -56); ctx.lineTo(4.6, -26); ctx.lineTo(1.6, 0); ctx.closePath(); ctx.fillStyle = dk ? "rgba(200,215,240,.3)" : "rgba(255,255,255,.85)"; ctx.fill(); ctx.strokeStyle = dk ? "#a9bddd" : "#7f93ab"; ctx.lineWidth = 1.3; ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-1.2, -1); ctx.lineTo(-3.8, -26); ctx.lineTo(-3.8, -40); ctx.lineTo(3.8, -40); ctx.lineTo(3.8, -26); ctx.lineTo(1.2, -1); ctx.closePath(); ctx.fillStyle = dk ? "#9a7bf0" : VI; ctx.fill(); D.rr(ctx, -6.5, -78, 13, 23, 6); ctx.fillStyle = D.lin(ctx, -6, 0, 6, 0, [[0, "#7a8798"], [0.4, "#c2ccd8"], [1, "#5e6a7a"]]); ctx.fill(); }); ctx.restore();
      var u = (st.T * 1.1) % 1; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = al * (1 - u * u); D.disc(ctx, x - 1, y + 4 + 16 * u * u, 2.8, dk ? "#9a7bf0" : VI); ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 530, dk = D.dk(ctx), on = demo.on, t = demo.t, m = calc(), i, n0 = st.res.length, f = Math.min(st.j * 4, NS), n = Math.min(NS - 1, Math.floor(f)), u = f - n, nr = Math.round(f), ns = m.S[nr], nR = m.R[nr], S3 = m.S[NS], R3 = m.R[NS], fd = st.j >= 30, act = st.j < st.du && (st.j > 0 || st.play && st.du > 0), ab = st.du > 0 ? Math.min(D.u(st.j, 0, 0.7), 1 - D.u(st.j, st.du, st.du + 0.9)) : 0, jt = "jour " + Math.floor(st.j + 1e-6);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else { var sg = function(v, a){ return v + " " + a + (v > 1 ? "s" : ""); }, big, sm;
        if (!fd){ big = [["Jour " + Math.floor(st.j + 1e-6) + " : "], [sg(nR, "résistante"), RO]]; sm = st.j < 0.01 && !st.play ? ["clique une bactérie, puis laisse passer 30 jours", "clique une bactérie, puis lance les 30 jours"] : ns + nR === 0 ? ["plus aucune bactérie"] : act ? ["l'antibiotique tue les sensibles, pas les résistantes", "l'antibiotique tue les seules sensibles"] : ns + nR > 385 ? ["la boîte est pleine : chacune garde sa place"] : ["plus d'antibiotique : ce qui a survécu se multiplie", "ce qui a survécu se multiplie"]; if (!act && ns + nR > 385 && st.imm) sm = ["l'infection occupe toute la place"]; }
        else if (S3 + R3 === 0){ big = [[st.imm ? "Jour 30 : infection éliminée" : "Jour 30 : boîte vide", D.GREEN]]; sm = n0 === 0 ? ["aucune résistante au départ, aucune à la fin"] : ["les défenses ont éliminé les dernières bactéries", "les défenses ont fini le travail"]; }
        else { big = [["Jour 30 : "], [sg(R3, "résistante"), RO], [" sur " + (S3 + R3)]]; sm = st.du === 0 ? ["sans antibiotique, rien ne les avantage"] : R3 > S3 ? ["elles étaient " + n0 + " au départ : l'antibiotique a trié", n0 + " au départ : l'antibiotique a trié"] : R3 === 0 ? ["des sensibles ont survécu et repoussé"] : ["des sensibles ont survécu et repoussé aussi", "des sensibles ont repoussé aussi"]; }
        D.head(ctx, W, big, sm); }
      /* ---- la boîte ---- */
      var y0 = 90, hp = 330, R = mob ? 139 : 148, cx = mob ? W / 2 : 178, cy = y0 + hp / 2, pit = R / (RMX + 0.55); D.card(ctx, 10, y0, W - 20, hp); G.d = [cx, cy, R, pit]; boite(ctx, cx, cy, R, dk, ab);
      var A0 = m.A[n], A1 = m.A[n + 1], LS = [], LR = [], MS = [], w = pit * 0.46, l = pit * 0.46, T = st.T; ctx.save(); if (dk) ctx.globalAlpha = 1;
      for (i = 0; i < M; i++){ var a0 = A0[i], a1 = A1[i]; if (!a0 && !a1) continue; var x = cx + SITE[i][0] * pit + 0.5 * Math.sin(T * 1.7 + i * 2.1), y = cy + SITE[i][1] * pit + 0.5 * Math.cos(T * 1.4 + i * 1.3), an = ANG[i] + 0.12 * Math.sin(T * 1.1 + i);
        if (a0 && a1) (a0 === 1 && a1 === 1 ? LS : a0 === 2 && a1 === 2 ? LR : u < 0.5 ? a0 === 1 ? LS : LR : a1 === 1 ? LS : LR).push([x, y, an, 1]); else if (a1){ if (u > 0.05) (a1 === 1 ? LS : LR).push([x, y, an, u]); } else if (u < 0.3) (a0 === 1 ? LS : LR).push([x, y, an, 1]); else MS.push([x, y, an, 1]); }
      D.raw(ctx, function(){ var cs = dk ? "#5b9be6" : BL, cr = dk ? "#ff7a5c" : RO; if (MS.length && u < 1){ ctx.save(); ctx.globalAlpha = (1 - u) / 0.7; lot(ctx, MS, dk ? "#6c7c94" : "#a9b8ca", w * 0.86, l, dk); ctx.restore(); } lot(ctx, LS, cs, w, l, dk); lot(ctx, LR, cr, w * 1.2, l * 1.2, dk);
        if (st.imm && st.j > 0) for (i = Math.max(1, n - 1); i <= n + 1; i++) m.IM[i].forEach(function(q){ var e = f - i + 1; phago(ctx, cx + SITE[q][0] * pit, cy + SITE[q][1] * pit, pit * 0.95, Math.max(0, 1 - Math.abs(e - 0.8) / 1.2)); }); }); ctx.restore(); reflet(ctx, cx, cy, R);
      var sig = on ? st.an : st.j < 0.01 && !st.play ? 1 : 0; if (sig > 0) st.res.forEach(function(q){ var x = cx + SITE[q][0] * pit, y = cy + SITE[q][1] * pit; ctx.save(); ctx.globalAlpha = sig; D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#ffffff" : "#7a1d0e"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y, pit * 0.98, 0, 6.2832); ctx.stroke(); }); D.appel(ctx, x, y, pit, RO, st.T); ctx.restore(); });
      var pal = st.du > 0 && (st.j > 0 || on && (t > 3.9 && t < 5 || t > 18.6)) ? Math.min(on ? 1 : D.u(st.j, 0, 0.3), 1 - D.u(st.j, st.du - 0.25, st.du + 0.25)) : 0; if (pal > 0) pipette(ctx, cx + R * (mob ? 0.5 : 0.62), cy - R * (mob ? 0.64 : 0.55), pal, dk);
      /* ---- compteurs ---- */
      var ta = act ? "antibiotique" : "sans antibiotique", cv = act ? VI : D.MUT;
      function ico(x, y, col, z){ D.raw(ctx, function(){ lot(ctx, [[x, y, -0.5, 1]], col, 6.5 * z, 8 * z, dk); }); }
      if (mob){ D.T(ctx, jt, 22, y0 + 19, {s: 19, w: 800, a: "left"}); if (pal < 0.05) D.T(ctx, act ? ta : "sans", W - 22, y0 + 15, {s: 13, w: 800, c: cv, a: "right"}); if (pal < 0.05 && !act) D.T(ctx, "antibiotique", W - 22, y0 + 29, {s: 13, w: 800, c: cv, a: "right"});
        D.T(ctx, ns, 22, y0 + hp - 33, {s: 19, w: 800, c: BL, a: "left"}); D.T(ctx, "sensible" + (ns > 1 ? "s" : ""), 22, y0 + hp - 14, {s: 13.5, w: 800, c: BL, a: "left"}); D.T(ctx, nR, W - 22, y0 + hp - 33, {s: 19, w: 800, c: RO, a: "right"}); D.T(ctx, "résistante" + (nR > 1 ? "s" : ""), W - 22, y0 + hp - 14, {s: 13.5, w: 800, c: RO, a: "right"}); }
      else { var xc = cx + R + 26, wc = W - 24 - xc; D.T(ctx, jt, xc, y0 + 34, {s: 30, w: 800, a: "left"}); D.tag(ctx, act ? "avec antibiotique" : ta, xc, y0 + 68, {s: 13, c: cv, a: "left"});
        ico(xc + 9, y0 + 126, dk ? "#5b9be6" : BL, 1.5); D.T(ctx, ns, xc + 28, y0 + 124, {s: 32, w: 800, c: BL, a: "left"}); D.T(ctx, "sensible" + (ns > 1 ? "s" : ""), xc, y0 + 150, {s: 14.5, w: 800, c: BL, a: "left"});
        ico(xc + 9, y0 + 196, dk ? "#ff7a5c" : RO, 1.5); D.T(ctx, nR, xc + 28, y0 + 194, {s: 32, w: 800, c: RO, a: "left"}); D.T(ctx, "résistante" + (nR > 1 ? "s" : ""), xc, y0 + 220, {s: 14.5, w: 800, c: RO, a: "left"});
        D.T(ctx, "1 bâtonnet = un paquet", xc, y0 + 272, {s: 12.6, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "de bactéries identiques", xc, y0 + 288, {s: 12.6, w: 700, c: D.MUT, a: "left"}); D.T(ctx, st.imm ? "infection dans le corps" : "boîte de Pétri, 400 places", xc, y0 + 304, {s: 12.6, w: 700, c: D.MUT, a: "left"}); }
      /* ---- graphe : il se trace jour après jour ---- */
      var yb = y0 + hp + 8, a; D.card(ctx, 10, yb, W - 20, 610 - yb); D.T(ctx, mob ? "paquets" : "paquets de bactéries", 22, yb + 17, {s: 13.5, w: 800, a: "left"}); D.seg(ctx, [["sensibles", BL], [" · ", D.MUT], ["résistantes", RO]], W - 22, yb + 17, 13.5, "right");
      a = G.a = D.plot(ctx, {L: 50, R: W - 26, T: yb + 38, B: 610 - 32, x0: 0, x1: 30, y0: 0, y1: 465, xt: [0, 5, 10, 15, 20, 25, 30].map(function(v){ return [v, v === 30 ? "30 j" : v]; }), yt: [[0, "0"], [200, "200"], [400, "400"]]});
      if (st.du > 0){ D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? "#9a7bf0" : VI, dk ? 0.22 : 0.12); ctx.fillRect(a.L, a.T - 4, a.X(st.du) - a.L, a.B - a.T + 4); }); }
      D.line(ctx, [[a.X(st.du), a.T - 4], [a.X(st.du), a.B]], VI, 1.8, [4, 3]); 
      [[m.S, BL], [m.R, RO]].forEach(function(z){ var P = []; for (i = 0; i <= Math.floor(f); i++) P.push([a.X(i / 4), a.Y(z[0][i])]); if (u > 0) P.push([a.X(f / 4), a.Y(D.lerp(z[0][n], z[0][n + 1], u))]); if (P.length > 1) D.line(ctx, P, z[1], 3); var e = P[P.length - 1]; D.raw(ctx, function(){ D.disc(ctx, e[0], e[1], 4.6, D.nt(ctx, z[1])); }); });
      if (st.j > 0.01) D.line(ctx, [[a.X(st.j), a.T - 2], [a.X(st.j), a.B]], D.rgba(D.INK, 0.35), 1.2);
      var lt = st.du ? mob ? st.du + " jour" + (st.du > 1 ? "s" : "") : "antibiotique : " + st.du + " jour" + (st.du > 1 ? "s" : "") : mob ? "aucun" : "aucun antibiotique"; D.T(ctx, lt, a.X(st.du) + 13, a.T - 2, {s: 13, w: 800, c: VI, a: "left", halo: true});
      D.dot(ctx, a.X(st.du), a.T - 3, VI, 6.5); if (!on) D.appel(ctx, a.X(st.du), a.T - 3, 8, VI, st.T);
      V.end();
      var vf = st.mx >= st.du && st.mx > 0, v3 = st.mx >= 30, sf = m.S[st.du * 4]; ro.set(0, on && t < 1.6 ? "?" : n0 + " sur 400"); ro.set(1, st.du === 0 ? "pas de traitement" : vf ? sf + " sur 400" : "?"); ro.set(2, v3 ? R3 + " sur 400" : "?"); ro.set(3, v3 ? S3 + " sur 400" : "?");
      if (on) nt(t < 17.3 ? "Modèle simplifié : 1 bâtonnet = un paquet de bactéries identiques ; 2 résistantes sur 400, c'est très exagéré pour qu'on les voie. En réalité, c'est souvent une sur un million, ou moins." : "Contre-épreuve : même tirage, même antibiotique, mais aucune bactérie résistante au départ.");
      else if (!v3) nt("Modèle simplifié (valeurs d'exemple) : chaque paquet qui a une place libre à côté de lui se multiplie ; l'antibiotique tue " + D.fx(st.tue * 100, 0) + " % des sensibles par jour" + (st.imm ? " ; les défenses immunitaires éliminent jusqu'à 8 paquets par jour." : "."));
      else if (S3 + R3 === 0) nt(n0 === 0 ? "Pas de résistante au départ, pas de résistante à la fin : l'antibiotique n'en crée pas." : "Les bactéries restantes étaient peu nombreuses : les défenses immunitaires les ont éliminées, résistantes comprises. Augmente le nombre de résistantes au départ : à partir de combien l'infection repart-elle ?", "ok");
      else if (st.du === 0) nt("Sans antibiotique, les sensibles gardent leur place : la résistance n'apporte aucun avantage ici" + (n0 ? ", " + (n0 > 1 ? "les résistantes restent rares." : "la résistante reste rare.") : "."));
      else if (R3 > S3 && S3 > 0) nt("Le traitement a laissé " + sf + " paquet" + (sf > 1 ? "s" : "") + " de sensibles, qui repoussent ; mais les résistantes, passées de " + n0 + " à " + R3 + ", ont pris l'essentiel de la place : cet antibiotique n'agit presque plus.", "warn");
      else if (R3 > S3) nt("Les résistantes, sans la concurrence des sensibles, ont pris la place : cet antibiotique n'agit plus. Prolonger le traitement n'y changerait rien, il en faut un autre." + (st.imm ? " Trop nombreuses, elles ont dépassé les défenses immunitaires." : ""), "warn");
      else nt("Le traitement a laissé " + sf + " paquet" + (sf > 1 ? "s" : "") + " de sensibles : elles repoussent" + (R3 > n0 ? ", et les résistantes sont passées de " + n0 + " à " + R3 + " : chaque traitement les favorise." : "."), "warn"); }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.play){ st.wake = 7; st.j = Math.min(30, st.j + dt * (st.j < st.du ? 1.8 : 4.2)); st.mx = Math.max(st.mx, st.j); if (st.j >= 30) st.play = false; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 b6-c06-antibiotiques> */

SFA.sim({
  id: "b6-c06-derive", ch: "c06", tag: "Hasard",
  titre: "Dérive génétique : le hasard seul fait évoluer les fréquences",
  resume: "Plusieurs populations identiques au départ : sans aucune sélection, leurs allèles dérivent au hasard, surtout quand elles sont petites.",
  but: "Chaque courbe est une population de N individus (2N copies du gène) suivie pendant 100 générations. Compare petites et grandes populations. Avec « s », tu peux ajouter une sélection en faveur de l'allèle A et voir quand elle l'emporte sur le hasard.",
  aRetenir: "La dérive est la variation aléatoire des fréquences alléliques due à l'échantillonnage des gamètes. Elle est d'autant plus forte que la population est petite. Elle fait fixer ou disparaître des allèles sans qu'ils soient avantageux ou désavantageux. La diversité génétique diminue en moyenne d'un facteur (1 − 1/2N) à chaque génération.",
  piege: "Fréquence moyenne inchangée ≠ aucune évolution : en moyenne sur beaucoup de populations la fréquence reste p₀ (trait noir), mais chaque population individuelle s'en éloigne. La dérive n'a pas de direction, contrairement à la sélection.",
  build: function(k, S){
    var c = k.canvas(400), P = S.draw.palette, cur = null;
    var N = k.select("Individus par population (N)", [5, 10, 20, 50, 100, 250, 500], 20, function(){ cur = null; });
    var s = k.slider("Avantage sélectif de l'allèle A (s)", 0, 10, 1, 0, "%", function(){ cur = null; });
    var p0 = k.slider("Fréquence initiale de A", 10, 90, 10, 50, "%", function(){ cur = null; });
    var seed = 1; var lp = k.loop(function(dt){ cur += dt * 25; if (cur >= 100){ cur = null; lp.pause(); } k.redraw(); });
    k.button("Nouvelles populations", function(){ seed++; cur = null; });
    k.button("Rejouer l'animation", function(){ cur = 0; lp.play(); }, true);
    var ro = k.readouts(["A fixé (100 %)", "A perdu (0 %)", "Encore variable", "Diversité moyenne (observée / attendue)"]);
    var REP = 16, GEN = 100;
    k.draw(function(){
      c.clear(); var ctx = c.ctx, M = 2 * +N.value, r = B.rng(seed * 6151 + M * 7 + s.value), runs = [], i, g;
      for (i = 0; i < REP; i++){ var p = p0.value / 100, a = [p]; for (g = 1; g <= GEN; g++){ var pe = p * (1 + s.value / 100) / (1 + s.value / 100 * p); p = B.binom(M, pe, r) / M; a.push(p); } runs.push(a); }
      var ax = S.draw.axes(c, {x0: 0, x1: GEN, y0: 0, y1: 100, stepX: 20, stepY: 25, xl: "générations", yl: "% de l'allèle A", l: 44});
      var upto = cur === null ? GEN : Math.floor(cur);
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip();
      runs.forEach(function(a, q){ ctx.strokeStyle = "hsl(" + (q * 360 / REP) + ",65%,45%)"; ctx.globalAlpha = 0.8; ctx.lineWidth = 1.6; ctx.beginPath(); for (var j = 0; j <= upto; j++){ var X = ax.X(j), Y = ax.Y(a[j] * 100); if (j === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y); } ctx.stroke(); });
      ctx.globalAlpha = 1; ctx.strokeStyle = "#000"; ctx.lineWidth = 3; ctx.setLineDash([6, 4]); ctx.beginPath();
      for (g = 0; g <= upto; g++){ var mean = 0; runs.forEach(function(a){ mean += a[g]; }); mean /= REP; if (g === 0) ctx.moveTo(ax.X(g), ax.Y(mean * 100)); else ctx.lineTo(ax.X(g), ax.Y(mean * 100)); } ctx.stroke(); ctx.restore();
      S.draw.text(c, "pointillé noir = moyenne des " + REP + " populations", ax.R - 6, ax.T + 30, {size: 12, align: "right", color: P.ink, bg: "rgba(255,255,255,.85)"});
      var fx = 0, lo = 0, H = 0; runs.forEach(function(a){ var e = a[upto]; if (e >= 1) fx++; else if (e <= 0) lo++; H += 2 * e * (1 - e); }); H /= REP;
      var H0 = 2 * (p0.value / 100) * (1 - p0.value / 100), He = H0 * Math.pow(1 - 1 / M, upto);
      ro.set(0, fx + " sur " + REP); ro.set(1, lo + " sur " + REP); ro.set(2, (REP - fx - lo) + " sur " + REP); ro.set(3, S.fmt(H, 2) + " / " + (s.value === 0 ? S.fmt(He, 2) : "—"));
    });
  }
});

/* <v8 b6-c06-selection-dirigee> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026), dix oiseaux plus grands le 01/01/2027 : dix oiseaux et des fleurs profondes ; ceux qui atteignent le nectar se reproduisent, l'histogramme des becs glisse de génération en génération */
var B = window.B6, N = 10, MU = 10, GM = 8, TF = 26.5, FL0 = 7.4, UB = 6.4, MAU = "#a8447c";
var f1 = function(v){ return D.nz(v, 1); }, f2 = function(v){ return D.fx(v, 2); }, eq = function(v){ return Math.abs(v - Math.round(v * 10) / 10) < 1e-6 ? "" : "≈ "; };
/* quantile : proportion p de la population au-dessus de m + z (écart-type 1 mm) */
function zq(p){ if (p >= 1) return -9; if (p <= 0) return 9; var lo = -7, hi = 7, i, q; for (i = 0; i < 60; i++){ q = (lo + hi) / 2; if (1 - B.Phi(q) > p) lo = q; else hi = q; } return (lo + hi) / 2; }
/* chaque oiseau dessiné = une tranche de 10 % de la population, à la moyenne de sa tranche : la moyenne des k plus longs vaut alors exactement i(p) */
var U = []; (function(){ for (var j = 0; j < N; j++){ var a = zq(1 - j / N), b = zq(1 - (j + 1) / N); U.push(N * ((j ? B.phi(a) : 0) - (j < N - 1 ? B.phi(b) : 0))); } })();
function perm(g){ var s = 7 + g * 101, a = [], i, j, t; for (i = 0; i < N; i++) a.push(i); for (i = N - 1; i > 0; i--){ s = (s * 1103515245 + 12345) % 2147483648; j = Math.floor(s / 2147483648 * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
SFA.sim({
  id: "b6-c06-selection-dirigee", ch: "c06", tag: "Quantitatif",
  titre: "Sélection dirigée : la population change, pas l'individu",
  resume: "Des fleurs de plus en plus profondes : seuls les oiseaux au long bec se nourrissent et se reproduisent. L'histogramme des becs glisse à chaque génération, si le caractère est héréditaire.",
  but: "Dix oiseaux, dix longueurs de bec, mesurées sous chaque bec. Seuls ceux qui atteignent le nectar se reproduisent. Fais glisser le trait mauve de l'histogramme (la profondeur des fleurs), règle l'héritabilité h² (la part de la variation due aux gènes) et passe à la génération suivante. Clique un oiseau : atteint-il le nectar ?",
  aRetenir: "Le milieu trie des individus qui sont déjà différents ; ceux qui se reproduisent transmettent une partie de leur avantage, et la moyenne de la population se déplace. Pour aller plus loin (hors programme) : réponse à la sélection R = h² × S, où S est l'écart entre la moyenne des reproducteurs et celle de la population. Si h² = 0, le tri n'a aucun effet sur la génération suivante.",
  piege: "Aucun oiseau n'allonge son bec : c'est la composition de la population qui change. Et le caractère doit être héréditaire : un long bec dû seulement à l'alimentation ne se transmet pas. Modèle idéalisé : écart-type constant ; en réalité la variation génétique s'épuise et la moyenne finit par plafonner.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, h2 = 0.5, p = 0.2, trie = true;
    var st = {g: 0, m: MU, mh: MU, hist: [MU], tri: 0, out: 0, nais: 1, fl: FL0, T: 0, wake: 7, tr: -1, sel: -1, drag: false, vu: 0};
    var sh = k.slider("Héritabilité h² (part due aux gènes)", 0, 1, 0.05, 0.5, "", function(v){ stop(); h2 = v; });
    var sp = k.slider("Oiseaux qui se reproduisent", 10, 90, 10, 20, "%", function(v){ stop(); p = v / 100; });
    var tg = k.toggle("Le milieu trie (fleurs profondes)", true, function(v){ stop(); trie = v; });
    k.button("Génération suivante", function(){ if (demo.on) stop(); else if (st.tr >= 0) fin(); if (st.g < GM){ st.tr = 0; st.sel = -1; } }, true);
    k.button("Repartir de la génération 0", function(){ stop(); raz(); calme(); });
    var demo = D.demo(k, start), ro = k.readouts(["Bec des reproducteurs", "Écart S", "Réponse R = h² × S", "Bec moyen, génération 0"]), nt = D.note(k), lab = ro.el.querySelectorAll("small")[3];
    function ecart(){ return trie ? B.phi(zq(p)) / p : 0; }
    function seuil(){ return trie ? st.m + zq(p) : Math.min(FL0, st.m - 2.6); }
    function raz(){ st.g = 0; st.m = st.mh = MU; st.hist = [MU]; st.sel = -1; st.tr = -1; }
    function calme(){ st.tri = trie ? 1 : 0; st.out = 0; st.nais = 1; st.mh = st.m; st.tr = -1; }
    function fin(){ if (st.tr >= 0 && st.tr < 0.75) naitre(); calme(); st.fl = seuil(); }
    function naitre(){ st.m += h2 * ecart(); st.g++; st.hist.push(st.m); }
    function stop(){ if (demo.on){ demo.stop(); if (st.g > 0 || true) calme(); st.vu = 3; st.fl = seuil(); } else if (st.tr >= 0) fin(); st.vu = 3; }
    function start(){ h2 = 0.5; p = 0.2; trie = true; sh.set(0.5); sp.set(20); tg.set(true); raz(); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){
      var R0 = 0.5 * B.phi(zq(0.2)) / 0.2, z = zq(0.2), C = [7.7, 10.75, 12.05, 13.35, 14.65], b = t >= 19.4, g = 0, i, m, a;
      if ((b ? 0 : 0.5) !== h2){ h2 = b ? 0 : 0.5; sh.set(h2); }
      if (b){ C = [22.1]; } C.forEach(function(q){ if (t >= q) g++; });
      m = MU + (b ? 0 : g * R0); st.g = g; st.m = m; st.hist = []; for (i = 0; i <= g; i++) st.hist.push(MU + (b ? 0 : i * R0));
      a = g ? C[g - 1] : b ? 19.4 : 0; var pr = g < C.length ? C[g] : 99, d = g === 0 ? (b ? 1.7 : 6) : b ? 1.5 : g === 1 ? 0.62 : 0.62;
      st.nais = g || b ? D.u(t, a, a + 0.75) : D.u(t, -0.6, 0.9);
      st.mh = g ? D.lerp(m - (b ? 0 : R0), m, D.ease(D.u(t, a, a + 0.8))) : m;
      var t1 = g === C.length ? a + 1.3 : pr - d; st.tri = D.u(t, t1, t1 + 0.35); st.out = D.u(t, pr - 0.28, pr);
      if (!g) st.fl = D.lerp(FL0, m + z, D.ease(b ? D.u(t, 20, 20.7) : D.u(t, 1, 1.7))); else st.fl = D.lerp(m - (b ? 0 : R0), m, D.ease(D.u(t, a, a + 0.8))) + z;
      st.vu = b ? (t > 20.8 ? 3 : 0) : t < 4.4 ? 0 : t < 7.7 ? 2 : 3; }
    function titre(t){ return D.titre(t, [[0, "Les becs vont-ils s'allonger ?", ["10 oiseaux : 10 longueurs de bec différentes", "10 oiseaux, 10 becs différents"]],
      [1.6, [["Les fleurs sont plus profondes", MAU]], ["seuls 2 oiseaux sur 10 atteignent encore le nectar", "2 oiseaux sur 10 atteignent le nectar"]],
      [4.4, [["Ces 2 becs : ≈ 11,4 mm", D.GREEN]], ["eux seuls se reproduisent ; la moyenne était de 10 mm", "eux seuls se reproduisent (moyenne : 10)"]],
      [7.7, "Leurs petits : ≈ 10,7 mm", ["h² = 0,5 : la moitié de l'écart est transmise", "h² = 0,5 : la moitié de l'écart passe"]],
      [10.3, "+ 0,7 mm à chaque génération", ["le milieu trie, les survivants transmettent"]],
      [15.2, "5 générations : 10 → ≈ 13,5 mm", ["aucun bec ne s'est allongé : la population a changé", "aucun bec ne s'est allongé : on a trié"]],
      [19.4, "Et si rien n'est héréditaire ?", ["h² = 0 : longs becs dus à la seule alimentation", "h² = 0 : effet de l'alimentation seule"]],
      [22.7, [["Non héréditaire : toujours 10 mm", D.RED]], ["h² = 0 : trier ne suffit pas, il faut transmettre", "h² = 0 : trier ne suffit pas"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var P = V.pt(q), i, h = -1, hd; if (type !== "move") st.wake = 7;
      hd = trie && G.sx && Math.abs(P.x - G.sx) < 18 && P.y > G.sy[0] && P.y < G.sy[1] + 16;
      (G.ois || []).forEach(function(r, j){ if (D.inBox(r, P)) h = j; });
      if (type === "move"){ c.cv.style.cursor = hd ? "ew-resize" : h >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (hd){ stop(); st.drag = true; } else if (h >= 0){ stop(); st.sel = st.sel === h ? -1 : h; } }
      if (type === "drag" && st.drag){ var w = Math.round((1 - B.Phi(G.ix(P.x) - st.m)) * 10) * 10; w = D.clamp(w, 10, 90); if (w !== sp.value){ sp.set(w); p = w / 100; } }
      if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin : oiseau perché, bec à l'échelle (UB unités par mm) ---- */
    function oiseau(ctx, x, y, s, L, pb, dk){
      var a = dk ? "#6d8db8" : "#48678f", b = dk ? "#a9c0dd" : "#8ba6c6", bc = dk ? "#e9eef6" : "#26303d"; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      D.line(ctx, [[-15, 19], [-14, pb]], dk ? "#c9a27a" : "#7a5a3c", 1.5); D.line(ctx, [[-19, 20], [-18.5, pb]], dk ? "#c9a27a" : "#7a5a3c", 1.5);
      ctx.fillStyle = D.shade(a, dk ? -0.25 : -0.3); ctx.beginPath(); ctx.moveTo(-27, 14); ctx.lineTo(-37.5, 27.6); ctx.lineTo(-33.5, 30); ctx.lineTo(-23, 19); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(0, -2.8); ctx.bezierCurveTo(-2, -9.6, -13, -10.4, -16, -3.4); ctx.bezierCurveTo(-18, 2, -27, 5, -30, 17); ctx.bezierCurveTo(-26, 23.4, -17, 23.4, -11.5, 19); ctx.bezierCurveTo(-5.6, 14, -4.4, 8.6, -4.2, 4.6); ctx.bezierCurveTo(-2.6, 3.6, -0.6, 2.6, 0, 1.6); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, -20, -4, -4, 17, [[0, b], [0.4, a], [0.62, D.shade(a, 0.1)], [0.78, dk ? "#c9bfae" : "#efe3cc"], [1, dk ? "#a79c89" : "#dcc9a6"]]); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-15.4, 3.4); ctx.bezierCurveTo(-22, 5, -28, 12, -32.5, 23); ctx.bezierCurveTo(-24, 21.6, -13.6, 15.4, -15.4, 3.4); ctx.closePath(); ctx.fillStyle = D.shade(a, dk ? -0.12 : -0.22); ctx.fill();
      ctx.strokeStyle = D.rgba(b, 0.7); ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-17.4, 8.4); ctx.quadraticCurveTo(-22.4, 13, -28.6, 20); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-1.4, -3.1); ctx.quadraticCurveTo(L * UB * 0.55, -1.7, L * UB, 1); ctx.quadraticCurveTo(L * UB * 0.5, 1.4, -1.4, 2.6); ctx.closePath(); ctx.fillStyle = bc; ctx.fill();
      D.disc(ctx, -6, -3.2, 2, dk ? "#0d1626" : "#141b26"); D.disc(ctx, -5.4, -3.8, 0.7, "#ffffff"); ctx.restore(); }
    /* fleur en tube : entrée au ras de la tête, nectar au fond, à la profondeur d */
    function fleur(ctx, x, y, s, d, pb, dk){ var e = d * UB, col = dk ? "#e08abb" : MAU; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      ctx.strokeStyle = dk ? "#7fae83" : "#5d8a57"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(e + 5.4, 0.4); ctx.quadraticCurveTo(e + 9.5, 3, e + 8.4, pb); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2, -9.5); ctx.quadraticCurveTo(6, -4.2, 13, -4.2); ctx.lineTo(e + 2, -3.6); ctx.quadraticCurveTo(e + 6.4, -3, e + 6.4, 0.4); ctx.quadraticCurveTo(e + 6.4, 3.8, e + 2, 4.2); ctx.lineTo(13, 4.8); ctx.quadraticCurveTo(6, 4.8, 2, 10); ctx.quadraticCurveTo(5, 0, 2, -9.5); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, 0, -9, 0, 10, [[0, D.rgba(col, 0.42)], [0.5, D.rgba(col, 0.16)], [1, D.rgba(col, 0.36)]]); ctx.fill(); ctx.strokeStyle = D.rgba(col, 0.9); ctx.lineWidth = 1; ctx.lineJoin = "round"; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(e, -3.1); ctx.lineTo(e + 2, -3); ctx.quadraticCurveTo(e + 5.7, -2.6, e + 5.7, 0.4); ctx.quadraticCurveTo(e + 5.7, 3.3, e + 2, 3.6); ctx.lineTo(e, 3.7); ctx.closePath(); ctx.fillStyle = dk ? "#ffc14d" : "#eb9a1c"; ctx.fill(); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, j, dS = ecart(), R = h2 * dS, th = st.fl, kS = Math.round(p * N), mR = st.m + dS, nx = st.m + R, der = st.g >= GM;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, st.tr >= 0 && st.tr < 0.75 ? [["Génération " + st.g + " : le tri", D.GREEN]] : [["Génération " + st.g + " : becs " + eq(st.m) + f1(st.m) + " mm", D.INK]], !trie ? ["pas de tri, S = 0 : la moyenne ne change pas", "pas de tri : la moyenne ne change pas"] : der ? ["fin du modèle : repars de la génération 0", "fin : repars de la génération 0"] : h2 === 0 ? ["h² = 0 : la génération suivante aura la même moyenne", "h² = 0 : la suivante, même moyenne"] : ["reproducteurs " + eq(mR) + f1(mR) + " mm → génération suivante " + eq(nx) + f1(nx) + " mm", "reproducteurs " + eq(mR) + f1(mR) + " → suivante " + eq(nx) + f1(nx)]);
      /* ---- la population : 10 oiseaux sur 5 branches ; le nectar est à la même abscisse dans chaque case, l'oiseau recule si son bec est plus long, bute sur la fleur s'il est trop court ---- */
      var y0 = 90, hp = 304, nc = 2, nr = N / nc, cw = (W - 32) / nc, ch = (hp - 31) / nr, val = perm(st.g), lb = Math.max(15.5, st.m + 1.9, th) * UB, s = Math.min(ch / 39, (cw - 5) / (50 + lb)), hb = Math.max(25 * s, 30.5), pb = hb / s, ct = "génération " + st.g; D.card(ctx, 10, y0, W - 20, hp);
      D.T(ctx, ct, 22, y0 + 17, {s: 14, w: 800, a: "left"});
      D.fit(ctx, on && th < 9 && (t < 1 || t >= 19.4) ? ["fleurs de " + f1(th) + " mm : tous y arrivent", "tous atteignent le nectar"] : trie || on ? ["fleurs profondes de " + eq(th) + f1(th) + " mm", "fleurs : " + eq(th) + f1(th) + " mm"] : ["fleurs peu profondes : tous se nourrissent", "tous se nourrissent"], W - 22, y0 + 17, W - 56 - D.tw(ctx, ct, 14, 800), {s: 13.5, w: 800, c: MAU, a: "right"}); G.ois = [];
      for (j = 0; j < nr; j++) D.raw(ctx, function(){ var yb = y0 + 29 + (j + 1) * ch - 4; D.line(ctx, [[20, yb], [W * 0.4, yb + 1.2], [W - 20, yb - 0.4]], dk ? "#5d5344" : "#b79b78", 2.6); });
      for (i = 0; i < N; i++){ var r = val[i], L = st.m + U[r], ok = !trie && !on || L >= th - 1e-6, xc = 16 + (i % nc) * cw, yb = y0 + 29 + (Math.floor(i / nc) + 1) * ch - 4, y = yb - hb, xn = xc + cw - 3 - 11 * s - Math.max(0, cw - 5 - (50 + lb) * s) * 0.5, x = xn - Math.max(L, th) * UB * s, e = D.ease(D.u(st.nais, (i % 7) * 0.05, 0.7 + (i % 7) * 0.05)), vi = (ok ? 1 - st.out * 0.9 : 1 - st.out) * e, sel = st.sel === i;
        G.ois.push([xc, yb - ch + 4, xc + cw, yb + 3]);
        if (ok && st.tri > 0 && st.out < 1 && trie){ ctx.save(); ctx.globalAlpha = st.tri * (1 - st.out); D.raw(ctx, function(){ D.rr(ctx, xc + 1.5, yb - ch + 5, cw - 3, ch - 2, 7); ctx.fillStyle = dk ? "rgba(63,190,146,.20)" : "rgba(15,122,92,.13)"; ctx.fill(); }); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = on || trie ? 1 : 0.8; D.raw(ctx, function(){ fleur(ctx, xn - th * UB * s, y, s, th, pb, dk); }); ctx.restore();
        ctx.save(); ctx.globalAlpha = (ok || !trie ? 1 : D.lerp(1, 0.3, st.tri)) * vi; D.raw(ctx, function(){ oiseau(ctx, x, y - (1 - e) * 5, s, L, pb, dk); }); ctx.restore();
        /* règle en mm sous le bec : une graduation par mm, plus longue tous les 5 mm */
        var cr = ok && trie && st.tri > 0.5 ? D.GREEN : D.MUT, yr = y + 7.2 * s + 2, mmx = UB * s, z; ctx.save(); ctx.globalAlpha = vi; D.line(ctx, [[x, yr], [x + L * mmx, yr]], cr, 1.5); ctx.strokeStyle = cr; ctx.lineWidth = 1.2; ctx.beginPath(); for (z = 0; z <= L; z++){ ctx.moveTo(x + z * mmx, yr); ctx.lineTo(x + z * mmx, yr + (z % 5 ? 3 : 5.5)); } ctx.stroke(); D.line(ctx, [[x + L * mmx, yr - 2.5], [x + L * mmx, yr + 5.5]], cr, 1.8);
        var tx = D.fx(L, 1) + " mm", ty = (yr + 5 + yb) / 2 + 0.5; if (sel && trie) tx += L >= th ? " : atteint" : " : trop court"; if (sel){ var wt = D.tagW(ctx, tx, 12.4); D.tag(ctx, tx, D.clamp(x + L * mmx / 2, xc + 3 + wt / 2, xc + cw - 3 - wt / 2), ty, {s: 12.4, c: trie && L < th ? D.RED : D.GREEN}); } else D.T(ctx, tx, x + L * mmx / 2, ty, {s: mob ? 12.6 : 13.2, w: 800, c: cr === D.GREEN ? cr : D.INK}); ctx.restore();
        if (sel){ var q = G.ois[i]; ctx.save(); ctx.strokeStyle = D.INK; ctx.lineWidth = 1.6; D.rr(ctx, q[0] + 1.5, q[1] + 1, q[2] - q[0] - 3, q[3] - q[1] - 3, 7); ctx.stroke(); ctx.restore(); } }
      /* ---- histogramme de toute la population ---- */
      var yc = y0 + hp + 8, hc = 610 - yc, x0 = 6, x1 = Math.max(18, Math.ceil(st.mh + 4)), Lx = 22, Rx = W - 24, T = yc + 62, Bx = 610 - 55, X = function(v){ return Lx + (v - x0) / (x1 - x0) * (Rx - Lx); }, Y = function(f){ return Bx - f / 0.2 * (Bx - T); }, m = st.mh, pas = x1 - x0 > 20 ? 4 : x1 - x0 > 14 ? 2 : 1, a, b;
      G.ix = function(z){ return x0 + (z - Lx) / (Rx - Lx) * (x1 - x0); }; D.card(ctx, 10, yc, W - 20, hc);
      D.fit(ctx, ["longueur du bec dans toute la population (mm)", "longueur du bec dans la population (mm)", "longueur du bec (mm)"], 22, yc + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      function bord(v){ return B.Phi(v - m); }
      for (a = x0; a < x1 - 1e-9; a += 0.5){ b = a + 0.5; var F = bord(b) - bord(a); if (F < 0.0008) continue; var xa = X(a) + 0.8, xb = X(b) - 0.8, ye = Y(F), cs = !trie ? 0 : st.tri; D.raw(ctx, function(){ var gr = dk ? "#5f7596" : "#a9b8ca", ve = D.nt(ctx, D.GREEN), xs = D.clamp(X(th), xa, xb), al = D.lerp(1, 0.55, cs);
          ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = D.lin(ctx, 0, ye, 0, Bx, [[0, gr], [1, D.shade(gr, dk ? -0.3 : 0.25)]]); ctx.fillRect(xa, ye, xb - xa, Bx - ye); ctx.restore();
          if (cs > 0 && xs < xb){ ctx.save(); ctx.globalAlpha = cs; ctx.fillStyle = D.lin(ctx, 0, ye, 0, Bx, [[0, ve], [1, D.shade(ve, dk ? -0.3 : 0.22)]]); ctx.fillRect(xs, ye, xb - xs, Bx - ye); ctx.restore(); } }); }
      /* génération 0 en pointillé */
      if (Math.abs(m - MU) > 0.05){ var P0 = []; for (a = x0; a <= 14.01; a += 0.1) P0.push([X(a), Y(0.5 * B.phi(a - MU))]); D.line(ctx, P0, D.MUT, 1.6, [4, 4]); var gl = X(MU - 1.05) - 4, gw = D.tw(ctx, "génération 0", 12.4, 700); if (gl - gw > 12) D.T(ctx, "génération 0", gl, Y(0.158), {s: 12.4, w: 700, c: D.MUT, a: "right"}); else D.T(ctx, "génération 0", X(MU + 1.05) + 4, Y(0.158), {s: 12.4, w: 700, c: D.MUT, a: "left"}); }
      D.raw(ctx, function(){ D.line(ctx, [[Lx - 6, Bx], [Rx + 6, Bx]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); for (a = x0; a <= x1; a += pas) D.T(ctx, a, X(a), Bx + 16, {s: 12.2, w: 600, c: D.MUT});
      /* seuil : profondeur des fleurs, à glisser */
      var vS = !on || st.vu >= 2, xM = X(m), xR = X(m + dS), yR = yc + 38, yM = yc + 54;
      if (trie || on){ var xt = X(th); D.line(ctx, [[xt, T - 2], [xt, Bx]], MAU, 2.2, [5, 4]); D.dot(ctx, xt, Bx, MAU, 6.5); G.sx = xt; G.sy = [T - 4, Bx + 6]; if (!on) D.appel(ctx, xt, Bx, 8, MAU, st.T); } else G.sx = null;
      D.line(ctx, [[xM, yM + 8], [xM, Bx]], D.INK, 2.4);
      if (vS && trie && dS > 0 && st.tri > 0){ ctx.save(); ctx.globalAlpha = st.tri; D.line(ctx, [[xR, yR + 8], [xR, Bx]], D.GREEN, 2.4); var ya = T + 12; if (xR - xM > 12) D.arrow(ctx, xM + 2, ya, xR - 2, ya, D.GREEN, 2.4, 9);
        var tr = D.pick(ctx, ["reproducteurs : " + eq(m + dS) + f1(m + dS), "reprod. : " + eq(m + dS) + f1(m + dS)], 13.5, 800, W * 0.5), wr = D.tw(ctx, tr, 13.5, 800) / 2; D.T(ctx, tr, D.clamp(xR, 22 + wr, W - 22 - wr), yR, {s: 13.5, w: 800, c: D.GREEN, halo: true}); if (xR - xM > 14 && Rx - xR > 58) D.T(ctx, "S " + eq(dS) + f1(dS) + " mm", xR + 7, ya, {s: 13, w: 800, c: D.GREEN, a: "left", halo: true}); ctx.restore(); }
      var tm = "moyenne : " + eq(st.m) + f1(st.m), wm = D.tw(ctx, tm, 13.5, 800); D.T(ctx, tm, D.clamp(xM - 6 - wm / 2 + (trie && vS && dS > 0 ? 0 : 6 + wm / 2), 22 + wm / 2, W - 22 - wm / 2), yM - 1, {s: 13.5, w: 800, c: D.INK, halo: true});
      /* piste des moyennes, génération par génération */
      var ys = 610 - 17, lx = -99, n = st.hist.length; D.fit(ctx, ["moyenne de chaque génération", "moyennes", ""], 22, ys, X(MU) - 36, {s: 12.4, w: 700, c: D.MUT, a: "left"});
      for (i = 0; i < n; i++){ var xx = X(i === n - 1 ? m : st.hist[i]), last = i === n - 1; if (last || xx - lx >= 15 && X(m) - xx >= 15){ D.raw(ctx, function(){ D.disc(ctx, xx, ys, 8.4, last ? D.nt(ctx, D.BLUE) : dk ? "#3d5273" : "#c3cfdd"); D.T(ctx, i, xx, ys + 0.5, {s: 12.2, w: 800, c: last ? dk ? "#0d1626" : "#ffffff" : dk ? "#dfe8f6" : "#2b3b52"}); }); lx = xx; } }
      if (n > 1 && Math.abs(m - st.hist[0]) < 0.02) D.fit(ctx, ["même moyenne qu'à la génération 0", "comme à la génération 0"], X(m) + 16, ys, W - 44 - X(m), {s: 12.6, w: 800, c: D.RED, a: "left"});
      V.end();
      var q0 = on && st.vu < 2, q1 = on && st.vu < 3; ro.set(0, q0 ? "?" : trie ? eq(mR) + f1(mR) + " mm" : "tous : " + f1(st.m) + " mm"); ro.set(1, q0 ? "?" : trie ? eq(dS) + f2(dS) + " mm" : "0 mm"); ro.set(2, q1 ? "?" : R ? "≈ " + f2(R) + " mm" : "0 mm"); ro.set(3, eq(st.m) + f1(st.m) + " mm"); var tl = "Bec moyen, génération " + st.g; if (lab.textContent !== tl) lab.textContent = tl;
      if (on) nt(t < 7.7 ? "Valeurs d'exemple : bec moyen 10 mm, écart-type 1 mm. Chaque oiseau représente 10 % de la population." : t < 19.4 ? "R = h² × S : h² = 0,5 et S ≈ 1,4 mm, donc la moyenne avance d'environ 0,7 mm à chaque génération." : "Mêmes oiseaux, même tri, mais h² = 0 : les différences de bec ne viennent pas des gènes.");
      else if (!trie) nt("Toutes les fleurs sont accessibles : tous les oiseaux se reproduisent autant, S = 0 et la moyenne ne bouge pas. Valeurs d'exemple : écart-type 1 mm.");
      else if (h2 === 0) nt("Avec h² = 0, les longs becs ne doivent rien aux gènes : R = 0 × " + f2(dS) + " = 0 mm. On trie les parents sans changer leurs descendants.", "warn");
      else nt((kS > 1 ? "Les " + kS + " oiseaux sur 10" : "Le seul oiseau sur 10") + " au bec d'au moins " + eq(st.m + zq(p)) + f1(st.m + zq(p)) + " mm " + (kS > 1 ? "se reproduisent" : "se reproduit") + ". R = h² × S = " + D.nz(h2, 2) + " × " + f2(dS) + " ≈ " + f2(R) + " mm par génération." + (st.m > 16 ? " Une telle avance ne durerait pas : la variation génétique s'épuise." : "") + " Valeurs d'exemple : écart-type 1 mm.", "ok"); }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (st.tr >= 0){ var a = st.tr, R1; st.tr += dt; st.wake = 3; st.out = D.u(st.tr, 0.3, 0.7); if (a < 0.75 && st.tr >= 0.75){ naitre(); st.out = 0; } if (st.tr >= 0.75){ R1 = st.m - st.hist[st.g - 1]; st.nais = D.u(st.tr, 0.75, 1.5); st.mh = st.m - R1 * (1 - D.ease(D.u(st.tr, 0.75, 1.6))); st.tri = trie ? D.u(st.tr, 1.7, 2) : 0; } if (st.tr >= 2) calme(); }
        var but = seuil() - (st.m - st.mh), d = but - st.fl; st.fl = Math.abs(d) < 0.01 || st.drag ? but : st.fl + d * Math.min(1, dt * 9); if (st.fl !== but) st.wake = Math.max(st.wake, 0.3); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 b6-c06-selection-dirigee> */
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

/*B3D-ADD:b6-3d-paysage*/
SFA.sim({
  id:"b6-3d-paysage", ch:"c06", tag:"3D · paysage adaptatif",
  titre:"Paysage adaptatif : une population gravit la montagne de la fitness",
  resume:"Deux caractères héréditaires définissent un paysage en relief : plus on est haut, plus on se reproduit. Observe la population grimper, rester coincée sur un petit sommet ou suivre un milieu qui change.",
  but:"Lance les générations. Chaque point est un individu décrit par deux caractères (par exemple la longueur et la profondeur du bec). Règle l'intensité de la sélection, la mutation et la taille de la population. Déplace l'optimum avec le curseur « Changement du milieu » et regarde si la population suit. Glisse pour tourner la vue.",
  aRetenir:"La sélection naturelle favorise les individus dont les caractères héréditaires donnent le plus de descendants fertiles (fitness élevée). Au fil des générations, la valeur moyenne des caractères se rapproche d'un sommet du paysage. Sans variation (mutation, recombinaison), la population ne peut plus progresser ; dans une petite population, le hasard (dérive) pèse davantage. Si le milieu change, le sommet se déplace et la population doit le suivre : elle disparaît si elle en est incapable.",
  piege:"La population n'« essaie » pas d'atteindre le sommet : c'est un effet de tri. Les individus ne changent pas pendant leur vie ; ce sont les proportions dans la population qui changent d'une génération à l'autre. Et la sélection ne mène pas forcément au meilleur sommet possible : une population peut rester sur un sommet local. Le paysage est un modèle simplifié.",
  build:function(k, S){
    var B = window.B3D, c = k.canvas(400), cam = B.cam(0.6, 0.62, 7.2);
    var beta = k.slider("Intensité de la sélection", 0, 8, 0.5, 3, "");
    var mut = k.slider("Mutation (variation héréditaire)", 0.01, 0.2, 0.01, 0.06, "");
    var npop = k.slider("Taille de la population", 10, 120, 5, 60, "", function(){ init(); });
    var env = k.slider("Changement du milieu", 0, 1, 0.05, 0, "", function(){ });
    var rot = k.toggle("Rotation automatique", false, function(v){ cam.auto = v; });
    var lp = k.loop(function(dt){ step(dt); render(); });
    k.button("Lancer / pause", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    k.button("Une génération", function(){ lp.pause(); nextGen(); u = 0; });
    k.button("Recommencer", function(){ init(); });
    var ro = k.readouts(["Génération", "Fitness moyenne", "Caractère 1 moyen", "Caractère 2 moyen"]);
    var nt = k.note("", "");
    cam.auto = false;
    var pop = [], gen = 0, u = 1, T = 0, N0 = 24, GEN = 0.8;
    function peakA(){ var e = env.value; return {x:0.55 - 1.0 * e, y:0.4 + 0.3 * e}; }
    function fit(x, y){
      var a = peakA(), b = {x:-0.6, y:-0.5};
      var wa = Math.exp(-((x - a.x) * (x - a.x) + (y - a.y) * (y - a.y)) / (2 * 0.3 * 0.3));
      var wb = 0.55 * Math.exp(-((x - b.x) * (x - b.x) + (y - b.y) * (y - b.y)) / (2 * 0.26 * 0.26));
      return Math.min(1, wa + wb);
    }
    function gauss(){ var s = 0; for (var i = 0; i < 6; i++) s += Math.random(); return (s - 3) * 1.414; }
    function init(){
      pop = []; gen = 0; u = 1;
      for (var i = 0; i < npop.value; i++){ var x = -0.45 + gauss() * 0.07, y = -0.3 + gauss() * 0.07; pop.push({x:x, y:y, px:x, py:y}); }
    }
    function nextGen(){
      var n = npop.value, ws = [], tot = 0, i, r, j, acc;
      for (i = 0; i < pop.length; i++){ var w = Math.pow(Math.max(fit(pop[i].x, pop[i].y), 1e-6), beta.value); ws.push(w); tot += w; }
      var nw = [];
      for (j = 0; j < n; j++){
        r = Math.random() * tot; acc = 0; var p = pop[pop.length - 1];
        for (i = 0; i < pop.length; i++){ acc += ws[i]; if (r <= acc){ p = pop[i]; break; } }
        var x = Math.max(-1, Math.min(1, p.x + gauss() * mut.value)), y = Math.max(-1, Math.min(1, p.y + gauss() * mut.value));
        nw.push({x:x, y:y, px:p.x, py:p.y});
      }
      pop = nw; gen++;
    }
    function step(dt){
      T += dt; B.spin(cam, dt, 0.3);
      if (u < 1) u = Math.min(1, u + dt / 0.45);
      else { acc2 += dt; if (acc2 > GEN){ acc2 = 0; nextGen(); u = 0; } }
    }
    var acc2 = 0;
    B.drag(c, cam, function(){ render(); });
    function H(x, y){ return fit(x, y) * 0.9; }
    var LOW = B.hex("#cfe3d4"), MID = B.hex("#7cc08a"), HIGH = B.hex("#f4b740");
    function hcol(h){ return h < 0.5 ? B.mix(LOW, MID, h / 0.5) : B.mix(MID, HIGH, (h - 0.5) / 0.5); }
    function render(){
      B.background(c);
      var sc = B.scene(c, cam, Math.min(c.W / 4.4, c.H / 2.9), 4), M = 22, i, j, e = 0.0001;
      var X = function(t){ return t * 1.5; };
      for (i = 0; i < M; i++) for (j = 0; j < M; j++){
        var x0 = -1 + 2 * i / M, x1 = -1 + 2 * (i + 1) / M, y0 = -1 + 2 * j / M, y1 = -1 + 2 * (j + 1) / M;
        var hm = fit((x0 + x1) / 2, (y0 + y1) / 2);
        var gx = (H(x1, y0) - H(x0, y0)) / (X(x1) - X(x0)), gy = (H(x0, y1) - H(x0, y0)) / (X(y1) - X(y0));
        sc.poly([[X(x0), H(x0, y0), X(y0)], [X(x1), H(x1, y0), X(y0)], [X(x1), H(x1, y1), X(y1)], [X(x0), H(x0, y1), X(y1)]], hcol(hm), [-gx, 1, -gy], 1, "rgba(60,90,70,.18)");
      }
      var sx = 0, sy = 0, sw = 0, f;
      pop.forEach(function(p){
        var uu = u * u * (3 - 2 * u), x = p.px + (p.x - p.px) * uu, y = p.py + (p.y - p.py) * uu;
        f = fit(x, y); sx += x; sy += y; sw += f;
        sc.sphere([X(x), H(x, y) + 0.06, X(y)], 0.055, B.mix(B.hex("#2563eb"), B.hex("#d64545"), 1 - f), 1, "rgba(255,255,255,.7)");
      });
      var n = pop.length || 1, mx = sx / n, my = sy / n;
      sc.sphere([X(mx), H(mx, my) + 0.14, X(my)], 0.045, [20, 20, 40], 1, "#fff");
      sc.label([X(mx), H(mx, my) + 0.14, X(my)], "moyenne", "#0f1b2d", 10, 0, -12);
      var a = peakA();
      sc.label([X(a.x), 1.06, X(a.y)], "sommet principal", "#a35f00", 11);
      sc.label([X(-0.6), 0.64, X(-0.5)], "sommet local", "#2a7a45", 11);
      sc.label([X(1), 0.0, X(-1.12)], "caractère 1 →", "#5b6675", 10);
      sc.label([X(-1.12), 0.0, X(1)], "caractère 2 →", "#5b6675", 10);
      sc.flush(); B.hint(c);
      ro.set(0, gen); ro.set(1, S.fmt(sw / n, 2)); ro.set(2, S.fmt(mx, 2)); ro.set(3, S.fmt(my, 2));
      var wm = sw / n;
      if (wm < 0.1) nt.set("Le milieu a changé : la population est loin du sommet, très peu d'individus se reproduisent. Elle risque de disparaître.", "bad");
      else if (beta.value === 0) nt.set("Sans sélection, la fitness ne compte pas : la population dérive au hasard.", "warn");
      else if (npop.value <= 20) nt.set("Population très petite : la dérive génétique peut l'emporter sur la sélection.", "warn");
      else if (gen > 5 && Math.abs(mx + 0.6) < 0.2 && Math.abs(my + 0.5) < 0.2 && env.value < 0.5) nt.set("Population installée sur un sommet local : plus basse que le sommet principal, mais toute mutation la désavantage.", "warn");
      else nt.set("Chaque point est un individu ; sa couleur passe du bleu (fitness basse) au rouge (fitness haute).", "ok");
    }
    k.draw(render);
    init();
  }
});
