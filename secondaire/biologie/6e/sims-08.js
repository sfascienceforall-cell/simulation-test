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
/* Chapitre 8 · Origine de la vie, classification et diversité */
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

/* <v8 b6-c08-miller> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : le montage de Miller en verre sur sa paillasse ; les gaz tournent, les étincelles frappent, le piège se colore ; la maquette se tourne */
var Q = D.Q, H = 620, BR = "#a8432b", CO = "#d9650f", NO = "#12805e", HO = "#5b6b80", BL = "#1a5fa8";
SFA.sim({
  id: "b6-c08-miller", ch: "c08", tag: "Classique",
  titre: "L'expérience de Miller : quelles conditions fabriquent des molécules du vivant ?",
  resume: "Des étincelles dans un mélange de gaz qui imite l'atmosphère primitive : ce qui se forme dépend beaucoup de la nature des gaz.",
  but: "Choisis les gaz (source de carbone, source d'azote, dihydrogène), l'énergie des étincelles et la durée. Les gaz circulent dans l'appareil, les éclairs frappent le grand ballon et le piège se colore à mesure que des molécules organiques s'accumulent. Glisse le point de la courbe pour changer de jour, glisse la maquette pour la tourner. L'indice est un repère relatif (modèle qualitatif), pas un pourcentage réel.",
  aRetenir: "En 1953, Miller a soumis à des étincelles un mélange d'eau, de méthane, d'ammoniac et de dihydrogène : après quelques jours, il a obtenu des acides aminés. Cela montre que des molécules organiques peuvent se former à partir de molécules simples sans intervention du vivant. Les gaz riches en hydrogène (CH₄, NH₃, H₂), dits réducteurs, donnent bien plus de molécules que le CO₂ et le N₂.",
  piege: "Miller n'a pas créé la vie : il a obtenu des briques (acides aminés), pas une cellule. On pense aujourd'hui que l'atmosphère primitive était moins réductrice que celle de Miller, mais des synthèses analogues sont possibles localement (volcans, fontaines hydrothermales) et des acides aminés existent aussi dans des météorites. Indice de la simulation : valeurs pédagogiques.",
  build: function(k, S){
    var c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), TF = 27.2, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), jd = 0;
    var cs = k.seg("Source de carbone", [["CH4", "Méthane CH₄"], ["CO2", "Dioxyde de carbone CO₂"]], "CH4", stop), ns = k.seg("Source d'azote", [["NH3", "Ammoniac NH₃"], ["N2", "Diazote N₂"]], "NH3", stop), h2 = k.toggle("Dihydrogène H₂ présent", true, stop);
    var en = k.slider("Énergie des étincelles", 0, 10, 1, 5, "", stop), dj = k.slider("Durée", 0, 14, 1, 7, "jours", stop);
    var demo = D.demo(k, function(){ en.set(5); h2.set(true); orb.remet(); drive(0); }), ro = k.readouts(["Indice de production (0 à 100)", "Molécules détectées"]), nt = D.note(k);
    function stop(){ demo.stop(); jd = +dj.value; }
    function ind(d, cc, nn, hh){ var E = +en.value / (+en.value + 2) * 1.2; return 100 * (cc === "CH4" ? 1 : 0.04) * (nn === "NH3" ? 1 : 0.15) * (hh ? 1 : 0.4) * Math.min(1, E) * (1 - Math.exp(-d / 4)); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ var b = t >= 12.6 && t < 19.2; cs.set(b ? "CO2" : "CH4"); ns.set(b ? "N2" : "NH3"); jd = t < 12.6 ? va(t, [[1.2, 0], [8.4, 7]]) : t < 19.2 ? va(t, [[13.6, 0], [16.4, 7]]) : 7; dj.set(Math.round(jd)); }
    var SEUIL = [3, 10, 25, 45], MOL = ["HCN, aldéhydes", "glycine", "alanine, autres acides aminés", "acide aspartique, acide glutamique"], MC = [["HCN, aldéhydes", "HCN"], ["glycine", "glycine"], ["alanine", "alanine"], ["acide aspartique", "ac. asp."]];
    var TI = [[0, "Que fabriquent des éclairs ?"],
      [3.2, [["Miller, 1953 : le piège se "], ["colore", BR]]],
      [8.4, [["7 jours : "], ["des acides aminés", BR]], ["glycine, alanine, acide aspartique"]],
      [12.6, [["Et avec "], ["CO₂", "#b0532a"], [" et "], ["N₂", "#2f7f8c"], [" ?"]]],
      [16.4, "Presque rien en 7 jours"],
      [19.2, "Il faut des gaz riches en hydrogène"],
      [22.8, "Des briques, pas la vie", ["des acides aminés, mais aucune cellule"]]];
    /* graphe de la carte : graduations à 14 px */
    function graphe(ctx, o){ var a = D.plot(ctx, {L: o.L, R: o.R, T: o.T, B: o.B, x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, xt: o.xt.map(function(v){ return [v[0], null]; }), yt: o.yt.map(function(v){ return [v[0], null]; })}); o.xt.forEach(function(v){ if (v[1]) D.T(ctx, v[1], a.X(v[0]), o.B + 17, {s: 14, w: 700, c: D.MUT}); }); o.yt.forEach(function(v){ D.T(ctx, v[1], o.L - 12, a.Y(v[0]), {s: 14, w: 700, c: D.MUT, a: "right"}); }); return a; }
    /* ---- gestes : le point de la courbe, sinon la maquette ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, hc = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 12 && p.y < A.B + 20, carte = p.y > G.yc;
      if (drag){ if (type === "up") drag = false; else if (A){ dj.set(D.clamp(Math.round(A.ix(p.x)), 0, 14)); jd = +dj.value; } return; }
      if (type === "down" && hc){ stop(); drag = true; dj.set(D.clamp(Math.round(A.ix(p.x)), 0, 14)); jd = +dj.value; return; } if (orb.geste(type, p, carte)) return; if (type === "move") c.cv.style.cursor = hc ? "ew-resize" : carte ? "default" : "grab"; });
    /* ---- verrerie ---- */
    function tuyau(x, Y, L, w, liq){ var P = L.map(function(q){ return Y.I(q[0], q[1], q[2]); }), n = Y.n, e = w * Y.S; D.line(x, P, n ? "#8fb0d6" : "#7d9cba", e); D.line(x, P, n ? "#22385a" : "#eef6fc", e - Math.max(2.4, e * 0.26)); if (liq) D.line(x, P, liq, e * 0.42); D.line(x, P.map(function(q){ return [q[0] - e * 0.18, q[1] - e * 0.18]; }), n ? "rgba(255,255,255,.35)" : "rgba(255,255,255,.95)", Math.max(1, e * 0.12)); }
    function ballon(x, Y, a, b, z, r, nv, liq, fn){ var p = Y.I(a, b, z), R = r * Y.rx, n = Y.n, q, ry, yy; x.save(); x.beginPath(); x.arc(p[0], p[1], R, 0, 6.2832); x.fillStyle = D.rad(x, p[0] - R * 0.25, p[1] - R * 0.3, R * 0.1, R * 1.25, n ? [[0, "rgba(120,160,210,.16)"], [1, "rgba(120,165,220,.42)"]] : [[0, "rgba(255,255,255,.88)"], [0.7, "rgba(228,240,250,.80)"], [1, "rgba(160,196,226,.85)"]]); x.fill(); x.save(); x.clip();
      if (nv != null){ var h = nv * r; q = Math.sqrt(Math.max(0, r * r - h * h)) * Y.rx; ry = q * Y.ry / Y.rx; yy = p[1] - h * Y.vz; x.fillStyle = D.lin(x, 0, yy, 0, p[1] + R, [[0, D.shade(liq, 0.10)], [1, D.shade(liq, -0.18)]]); x.beginPath(); x.ellipse(p[0], yy, q, ry, 0, Math.PI, 0, true); x.lineTo(p[0] + R * 1.1, p[1] + R * 1.2); x.lineTo(p[0] - R * 1.1, p[1] + R * 1.2); x.closePath(); x.fill(); x.beginPath(); x.ellipse(p[0], yy, q, ry, 0, 0, 6.2832); x.fillStyle = D.shade(liq, 0.38); x.fill(); }
      if (fn) fn(p, R, yy); x.restore(); x.strokeStyle = n ? "#a9c6ea" : "#6f93b6"; x.lineWidth = Math.max(1.6, Y.S * 0.016); x.beginPath(); x.arc(p[0], p[1], R, 0, 6.2832); x.stroke(); x.strokeStyle = n ? "rgba(255,255,255,.45)" : "rgba(255,255,255,.95)"; x.lineWidth = Math.max(2, R * 0.075); x.lineCap = "round"; x.beginPath(); x.arc(p[0], p[1], R * 0.80, 3.45, 4.35); x.stroke(); x.beginPath(); x.arc(p[0], p[1], R * 0.80, 0.55, 0.85); x.stroke(); x.restore(); }
    function pied(x, Y, a, b, h, z){ var n = Y.n, m = n ? "#8fa5c4" : "#7c8da3"; Y.boite(x, a - 0.15, b - 0.10, 0, 0.30, 0.20, 0.03, n ? "#31496d" : "#4d607a"); Y.tige(x, [a, b, 0.03], [a, b, h], 0.030, m); Y.tige(x, [a, b, z], [a, 0, z], 0.026, m); Y.boite(x, a - 0.035, b - 0.03, z - 0.035, 0.07, 0.06, 0.07, n ? "#3a5580" : "#56708f"); }
    function flamme(x, Y, a, z){ var p = Y.I(a, 0, z), s = Y.S, f = 1 + 0.10 * Math.sin(T0 * 17) + 0.06 * Math.sin(T0 * 29); [["#ff9a2e", 1, 0.19], ["#ffd75e", 0.62, 0.13], ["#5aa9ff", 0.42, 0.06]].forEach(function(q){ var w = 0.055 * s * q[1], h = q[2] * s * f; x.fillStyle = q[0]; x.beginPath(); x.moveTo(p[0] - w, p[1]); x.bezierCurveTo(p[0] - w * 1.5, p[1] - h * 0.45, p[0] - w * 0.3, p[1] - h * 0.7, p[0] + Math.sin(T0 * 11) * w * 0.25, p[1] - h); x.bezierCurveTo(p[0] + w * 0.3, p[1] - h * 0.7, p[0] + w * 1.5, p[1] - h * 0.45, p[0] + w, p[1]); x.closePath(); x.fill(); }); }
    function bille(x, p, r, col){ D.disc(x, p[0], p[1], r + 1, "rgba(255,255,255,.9)"); D.disc(x, p[0], p[1], r, col); }
    function hz(i, j){ var v = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return v - Math.floor(v); }
    var AB = -0.70, ZB = 0.56, RB = 0.21, AE = 0.33, ZE = 1.14, RE = 0.36, ZT = 0.18, RT = 0.14;
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), cc = cs.value, nn = ns.value, hh = h2.value, e = +en.value, y = ind(jd, cc, nn, hh), red = cc === "CH4" && nn === "NH3" && hh, jr = Math.round(jd), tr = Math.min(SEUIL.filter(function(v){ return y >= v; }).length, on && t < 10.2 ? Math.max(0, Math.floor((t - 8.4) / 0.4) + 1) : 4), cache = on && t < 8.4, gaz = [cc === "CH4" ? "CH₄" : "CO₂", nn === "NH3" ? "NH₃" : "N₂"].concat(hh ? ["H₂"] : []), col = D.clamp(y / 70, 0, 1), eau = dk ? "#3f7fbf" : "#8ccbf2", liq = col < 0.35 ? D.mix(eau, "#eda184", col / 0.35) : D.mix("#eda184", "#a8432b", (col - 0.35) / 0.65);
      ctx.save(); ctx.translate(-V.ox, 0); Q.fond(ctx, c.W / V.sc, H + 2); ctx.restore();
      var yi = y >= 1 ? D.fx(y, 0) : y > 0.005 ? "moins de 1" : "0";
      if (on) Q.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else Q.head(ctx, W, [[(jr < 2 ? jr + " jour : " : jr + " jours : "), 0], [e === 0 || jr === 0 ? "rien" : tr > 2 ? "des acides aminés" : tr === 2 ? "un acide aminé" : tr === 1 ? "pas d'acide aminé" : "presque rien", tr > 1 ? BR : "#a85a00"]], e === 0 ? ["sans étincelles, rien ne se forme"] : jr === 0 ? ["il faut du temps : avance de quelques jours", "il faut du temps"] : tr === 0 ? ["aucune molécule organique notable"] : tr === 1 ? ["du HCN et des aldéhydes, pas encore d'acides aminés", "HCN et aldéhydes seulement"] : tr === 2 ? ["premier acide aminé détecté : la glycine", "premier acide aminé : glycine"] : tr === 3 ? ["glycine, alanine et d'autres acides aminés", "glycine, alanine et d'autres"] : ["glycine, alanine, acides aspartique et glutamique", "glycine, alanine, ac. aspartique"]);
      /* la maquette remplit toujours le cadre, quelle que soit la vue */
      var yc = G.yc = 444, a0 = -1.06, a1 = 1.12, b0 = -0.50, b1 = 0.52, o = Q.vue(1, 0, 0, dk, orb), P = [[a0, b0, 0], [a1, b0, -0.2], [a0, b1, -0.2], [a1, b1, -0.24]].map(function(q){ return o.I(q[0], q[1], q[2]); }), pe = o.I(AE, 0, ZE); P.push(o.I(AB, 0, ZE + 0.07), o.I(AB, -0.28, 1.04), [pe[0], pe[1] - (RE + 0.10) * o.rx], [pe[0] - RE * o.rx, pe[1]], [pe[0] + RE * o.rx, pe[1]]); var xs = P.map(function(q){ return q[0]; }), ys = P.map(function(q){ return q[1]; }), xa = Math.min.apply(0, xs), xb = Math.max.apply(0, xs), ya = Math.min.apply(0, ys), yb = Math.max.apply(0, ys), h0 = mob ? 96 : 88, h1 = yc - 10, s = Math.min((W - 20) / (xb - xa), (h1 - h0) / (yb - ya)), Y = Q.vue(s, W / 2 - (xa + xb) / 2 * s, (h0 + h1) / 2 - (ya + yb) / 2 * s, dk, orb), cB = [BL, cc === "CH4" ? CO : "#b0532a", nn === "NH3" ? NO : "#2f7f8c", HO], nbG = hh ? 4 : 3;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "p", function(x){ Y.socle(x, a0, a1, b0, b1, {sol: "#e9eff5", ep: 0.13}); var m = dk ? "#33486a" : "#d3dde8", i; for (i = 1; i < 6; i++) Y.poly(x, [[a0 + (a1 - a0) * i / 6 - 0.004, b0, 0.001], [a0 + (a1 - a0) * i / 6 + 0.004, b0, 0.001], [a0 + (a1 - a0) * i / 6 + 0.004, b1, 0.001], [a0 + (a1 - a0) * i / 6 - 0.004, b1, 0.001]], m); for (i = 1; i < 3; i++) Y.poly(x, [[a0, b0 + (b1 - b0) * i / 3 - 0.004, 0.001], [a1, b0 + (b1 - b0) * i / 3 - 0.004, 0.001], [a1, b0 + (b1 - b0) * i / 3 + 0.004, 0.001], [a0, b0 + (b1 - b0) * i / 3 + 0.004, 0.001]], m);
          Y.ombre(x, AB, 0, 0.16, 0.14); Y.ombre(x, AE, 0, 0.20, 0.14); });
        /* chemin des gaz : vapeur, étincelles, réfrigérant, piège, retour */
        var C1 = [[AB, 0, ZB + RB * 0.9], [AB, 0, ZE], [AE - RE * 0.96, 0, ZE]], C2 = [[AE, 0, ZE - RE * 1.0], [AE, 0, ZT + RT * 0.9]], C3 = [[AE - RT * 0.9, 0, ZT - 0.02], [AB + 0.34, 0, ZT - 0.02], [AB + RB * 0.72, 0, ZB - RB * 0.55]], wt = 0.085;
        function sur(L, f){ var tot = 0, d = [], i; for (i = 1; i < L.length; i++){ d.push(Math.hypot(L[i][0] - L[i - 1][0], L[i][2] - L[i - 1][2])); tot += d[i - 1]; } f *= tot; for (i = 0; i < d.length - 1 && f > d[i]; i++) f -= d[i]; f = Math.min(1, f / d[i]); return Y.I(D.lerp(L[i][0], L[i + 1][0], f), 0, D.lerp(L[i][2], L[i + 1][2], f)); }
        var fl = e > 0 && hz(Math.floor(T0 * 14), 1) > 0.22, R0 = mob ? 2.5 : 3.1;
        Y.trie(ctx, [[AB, -0.28, function(){ pied(ctx, Y, AB, -0.28, 1.0, 0.80); }], [AE, -0.30, function(){ pied(ctx, Y, AE, -0.30, 1.0, 0.765); }],
          /* ballon d'eau chauffé */
          [AB, 0, function(){ Y.cyl(ctx, AB, 0, 0, 0.09, 0.03, dk ? "#3a5580" : "#56708f"); Y.cyl(ctx, AB, 0, 0.03, 0.030, 0.13, dk ? "#7f95b3" : "#9fb0c4"); flamme(ctx, Y, AB, 0.165); tuyau(ctx, Y, C3, wt, liq); tuyau(ctx, Y, C1, wt);
            for (var i = 0; i < 9; i++) bille(ctx, sur(C1, (T0 * 0.20 + i / 9) % 1), R0, i % 2 ? BL : cB[1 + (i >> 1) % (nbG - 1)]);
            ballon(ctx, Y, AB, 0, ZB, RB, 0.05, D.mix(eau, dk ? "#8a7a9a" : "#e6bcb8", 0.35 * col), function(p, R, yy){ for (var i = 0; i < 9; i++){ var w = (T0 * 0.9 + i * 0.37) % 1, x = p[0] + (hz(i, 3) - 0.5) * R * 1.1; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(x, p[1] + R * 0.82 - w * (p[1] + R * 0.82 - yy), 1.6 + 2 * hz(i, 5) + w, 0, 6.2832); ctx.stroke(); } }); }],
          /* réfrigérant et piège */
          [AE - 0.02, 0, function(){ tuyau(ctx, Y, C2, wt); Y.verre(ctx, AE, 0, 0.36, 0.085, 0.34, 0.34, dk ? "#3f7fbf" : "#a5dcf7"); Y.tige(ctx, [AE + 0.085, 0, 0.42], [AE + 0.20, 0, 0.42], 0.034, "#8fb7da"); Y.tige(ctx, [AE + 0.085, 0, 0.65], [AE + 0.20, 0, 0.65], 0.034, "#8fb7da"); var q0 = Y.I(AE, 0, 0.70), q1 = Y.I(AE, 0, 0.34); D.line(ctx, [[q0[0], q0[1]], [q1[0], q1[1]]], dk ? "rgba(200,225,250,.45)" : "rgba(255,255,255,.75)", s * 0.05);
            for (var i = 0; i < 5; i++){ var w = (T0 * 0.34 + i / 5) % 1, p = Y.I(AE, 0, D.lerp(ZE - RE, ZT + 0.06, w)); D.disc(ctx, p[0], p[1], R0, w > 0.3 ? (y > 3 && i % 2 ? BR : BL) : cB[1 + i % (nbG - 1)]); }
            ballon(ctx, Y, AE, 0, ZT, RT, -0.15 + 0.5 * Math.min(1, jd / 10), liq); }],
          /* grand ballon aux étincelles */
          [AE, 0.01, function(){ ballon(ctx, Y, AE, 0, ZE, RE, null, "", function(p, R){ var i, g = fl ? 0.25 + 0.045 * e : 0; if (g > 0){ ctx.fillStyle = D.rad(ctx, p[0], p[1] - R * 0.05, 2, R * 0.95, [[0, "rgba(140,92,255," + g + ")"], [1, "rgba(140,92,255,0)"]]); ctx.fillRect(p[0] - R, p[1] - R, 2 * R, 2 * R); }
              for (i = 0; i < 17; i++){ var u = 6.2832 * hz(i, 7) + T0 * (0.5 + 0.5 * hz(i, 8)) * (i % 2 ? 1 : -1), m = R * (0.34 + 0.44 * hz(i, 9) + 0.10 * Math.sin(T0 * 0.9 + i)); bille(ctx, [p[0] + Math.cos(u) * m, p[1] + Math.sin(u) * m * 0.92], R0 * 1.15, cB[i % nbG]); } });
            /* électrodes et arc */
            var z1 = ZE + 0.02, E1 = Y.I(AE - 0.12, 0, z1), E2 = Y.I(AE + 0.12, 0, z1); [-1, 1].forEach(function(g){ Y.tige(ctx, [AE + g * 0.23, 0, ZE + RE * 1.28], [AE + g * 0.12, 0, z1], 0.026, dk ? "#c3cede" : "#4b5b70"); Y.tige(ctx, [AE + g * 0.23, 0, ZE + RE * 1.28], [AE + g * 0.205, 0, ZE + RE * 1.02], 0.055, dk ? "#7f95b3" : "#8795a8"); });
            if (fl) for (var q = 0; q < 1 + Math.ceil(e / 4); q++){ var f0 = Math.floor(T0 * 14), L = [], n = 8, i; for (i = 0; i <= n; i++){ var v = i / n, k0 = Math.sin(Math.PI * v) * s * (0.05 + 0.011 * e); L.push([D.lerp(E1[0], E2[0], v), D.lerp(E1[1], E2[1], v) + (hz(f0 + q * 7, i + 20) - 0.55) * 2 * k0]); } D.line(ctx, L, "#7a4dff", 3.2 + e * 0.22); D.line(ctx, L, "#ffffff", 1.3 + e * 0.08); } }],
          /* générateur haute tension */
          [0.90, -0.24, function(){ Y.ombre(ctx, 0.9, -0.24, 0.17, 0.16); Y.boite(ctx, 0.76, -0.38, 0, 0.28, 0.28, 0.26, dk ? "#8a6428" : "#e0a53f"); Y.poly(ctx, [[0.79, -0.099, 0.04], [1.01, -0.099, 0.04], [1.01, -0.099, 0.22], [0.79, -0.099, 0.22]], dk ? "#5d431a" : "#fff3d6"); Y.plan(ctx, [0.79, -0.098, 0.22], [0.22, 0, 0], [0, 0, -0.18], function(x){ x.fillStyle = e > 0 ? "#7a4dff" : "#8795a8"; x.beginPath(); [[0.56, 0.10], [0.30, 0.56], [0.47, 0.56], [0.40, 0.92], [0.70, 0.42], [0.52, 0.42]].forEach(function(q, i){ x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); x.closePath(); x.fill(); }); [[0.82, -0.3], [0.96, -0.3]].forEach(function(q){ Y.cyl(ctx, q[0], q[1], 0.26, 0.022, 0.05, dk ? "#c3cede" : "#56708f"); });
            [[0.82, -0.23, "#c8372d"], [0.96, 0.23, dk ? "#9db7d3" : "#26364c"]].forEach(function(q){ var L = [], i, A = [q[0], -0.3, 0.31], B = [AE + q[1], 0, ZE + RE * 1.28]; for (i = 0; i <= 20; i++){ var v = i / 20; L.push(Y.I(D.lerp(A[0], B[0], v) + 0.10 * Math.sin(Math.PI * v), D.lerp(A[1], B[1], v), D.lerp(A[2], B[2], v) + 0.26 * Math.sin(Math.PI * v) * v)); } D.line(ctx, L, q[2], mob ? 1.8 : 2.3); }); }],
          /* portoir : un tube par famille de molécules détectée */
          [0.72, 0.36, function(){ var w0 = dk ? "#7d5a35" : "#d9a066"; Y.ombre(ctx, 0.70, 0.36, 0.18, 0.10); Y.boite(ctx, 0.40, 0.29, 0, 0.64, 0.15, 0.035, w0); for (var i = 0; i < 4; i++) Y.verre(ctx, 0.49 + i * 0.155, 0.365, 0.035, 0.048, 0.25, tr > i ? 0.15 : 0.05, tr > i ? D.mix("#eda184", "#a8432b", (i + 1) / 4) : eau); Y.boite(ctx, 0.40, 0.425, 0.13, 0.64, 0.015, 0.03, w0); }]]); });
      /* étiquettes : les couleurs des billes, l'eau, le piège */
      var p1 = Y.I(AE, 0, ZE), R1 = RE * Y.rx, p2 = Y.I(AB, 0, ZB), p3 = Y.I(AE, 0, ZT), fs = mob ? 13.5 : 15, x1 = Math.min(W - 42, p1[0] + R1 + (mob ? 58 : 92)), a1x = Math.atan2(126 - p1[1], x1 - p1[0]);
      Q.tag(ctx, x1, mob ? 124 : 128, gaz.map(function(g, i){ return [g, cB[i + 1], fs + 1]; }), p1[0] + R1 * Math.cos(a1x), p1[1] + R1 * Math.sin(a1x), W);
      Q.tag(ctx, 10, mob ? 97 : 122, mob ? [["eau chauffée", BL, fs]] : [["eau chauffée", BL, fs], ["vapeur", HO, fs - 1]], p2[0] - RB * Y.rx * (mob ? 0.62 : 0.5), p2[1] - RB * Y.rx * (mob ? 0.76 : 0.84), W);
      Q.tag(ctx, 10, yc - (mob ? 44 : 50), [["piège, jour " + jr, 0, fs - 0.5], [cache && y > 8 ? "l'eau se colore" : tr > 2 ? "acides aminés" : tr === 2 ? "glycine" : tr === 1 ? "HCN, aldéhydes" : "eau claire", tr || cache && y > 8 ? BR : BL, fs]], p3[0] - RT * Y.rx * 0.6, p3[1] + RT * Y.rx * 0.78, W);
      if (!SFA.studio) orb.conseil(ctx, W - 92, yc - 18, T0);
      /* carte : ce qui est détecté, puis l'indice jour après jour */
      Q.carte(ctx, 14, yc, W - 28, H - yc - 14); /* les noms n'apparaissent qu'avec le résultat : au jour 7 dans la démo */
      var xm = 28, fin = !on || (jd > 6.95 && !cache), gp = mob ? 13 : 20; D.T(ctx, mob ? "molécules formées (indice d'exemple)" : "molécules formées (indice, valeurs d'exemple)", 28, yc + 19, {s: 14, w: 700, c: D.MUT, a: "left"});
      if (fin && !tr) D.T(ctx, "aucun acide aminé détecté", xm, yc + 41, {s: 14.5, w: 800, c: HO, a: "left"}); if (fin) MC.slice(0, tr).forEach(function(m, i){ D.disc(ctx, xm + 5, yc + 41, 5, BR); xm += 14 + D.T(ctx, i ? m[mob ? 1 : 0] : "HCN", xm + 14, yc + 41.5, {s: 14.5, w: 800, c: BR, a: "left"}) + gp; });
      var A = G.A = graphe(ctx, {L: 64, R: W - 52, T: yc + 64, B: H - 44, x0: 0, x1: 14, y0: 0, y1: 100, xt: [[0, "0"], [3.5, null], [7, "7 jours"], [10.5, null], [14, "14 jours"]], yt: [0, 50, 100].map(function(v){ return [v, "" + v]; })});
      function courbe(a, b, cx, nx, hx, co, w, dash){ var L = [], i; for (i = 0; i <= 60; i++){ var d = a + (b - a) * i / 60; L.push([A.X(d), A.Y(ind(d, cx, nx, hx))]); } D.line(ctx, L, co, w, dash); }
      var ref = !red && (!on || t < 19.2); if (ref || (on && t >= 19.2)) courbe(0, on ? 7 : 14, "CH4", "NH3", true, dk ? "#8a5547" : "#dfb3a6", 2.4, [6, 4]); if (ref && e > 0) D.T(ctx, "CH₄, NH₃, H₂", on ? A.X(7.4) : A.X(8.6), A.Y(ind(on ? 7 : 8.6, "CH4", "NH3", true)) - (on ? 0 : 12), {s: 14, w: 800, c: dk ? "#c98b79" : "#b9705b", a: "left", halo: true});
      if (!on) courbe(0, 14, cc, nn, hh, dk ? "#8a5547" : "#dfb3a6", 2.2); if (on && t >= 19.2){ courbe(0, 7, "CO2", "N2", true, HO, 2.6); D.T(ctx, "CO₂, N₂, H₂", A.X(7.3), A.Y(0) - 11, {s: 14, w: 800, c: HO, a: "left", halo: true}); D.T(ctx, "CH₄, NH₃, H₂", A.X(7.6), A.Y(71), {s: 14, w: 800, c: BR, a: "left", halo: true}); }
      if (jd > 0.02) courbe(0, jd, cc, nn, hh, BR, 3.2); var xp = A.X(jd), yp = A.Y(y); D.line(ctx, [[xp, A.B], [xp, yp]], BR, 1.5, [4, 4]); if (!on) D.appel(ctx, xp, yp, 8, BR, T0); D.dot(ctx, xp, yp, BR, 7); V.end();
      ro.set(0, cache && jd > 0 ? "?" : yi); ro.set(1, cache ? "?" : tr ? MOL.slice(0, tr).join(" ; ") : "aucune molécule organique notable");
      if (!red && (cc === "CO2" || nn === "N2")) nt("Avec CO₂ ou N₂, qui ne contiennent pas d'hydrogène (gaz non réducteurs), l'indice reste faible : les réactions qui forment les acides aminés sont bien moins efficaces.", "warn"); else if (cache || y <= 0.005) nt(on ? "Les étincelles jouent le rôle des éclairs, l'eau chauffée celui de l'océan." : "Sans étincelles ou sans durée, rien ne se forme : règle l'énergie et la durée.", on ? "" : "warn"); else nt("Les étincelles (éclairs) transforment CH₄ et NH₃ en HCN et aldéhydes, qui réagissent dans l'eau (synthèse de Strecker) et donnent des acides aminés." + (hh ? "" : " Sans H₂, le mélange est moins réducteur : l'indice baisse."), y > 25 ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b6-c08-miller> */

/* ---------- Quel domaine ? ---------- */
var FEAT = [["noyau", "Noyau délimité par une membrane", {B: "non", A: "non", E: "oui"}], ["paroi", "Peptidoglycane dans la paroi", {B: "oui", A: "non", E: "non"}], ["ribo", "Ribosomes", {B: "70S", A: "70S", E: "80S"}], ["lip", "Liaison des lipides de membrane", {B: "ester", A: "éther", E: "ester"}], ["hist", "Histones associées à l'ADN", {B: "non", A: "oui", E: "oui"}], ["adn", "Chromosome", {B: "circulaire", A: "circulaire", E: "linéaires"}], ["mito", "Mitochondries", {B: "non", A: "non", E: "oui"}]];
var DOMN = {B: "Bactéries", A: "Archées", E: "Eucaryotes"};
var MYST = [["B", "Une cellule de 2 µm vivant dans l'intestin, capable de doubler toutes les 20 minutes."], ["A", "Une cellule vivant dans la vase sans oxygène, produisant du méthane."], ["E", "Une cellule de 8 µm qui fait lever la pâte à pain."], ["A", "Une cellule vivant dans un lac saturé de sel."], ["B", "Une cellule en chaînes, qui réalise la photosynthèse."], ["E", "Une cellule de 100 µm qui se déplace en émettant des pseudopodes."]];
SFA.sim({
  id: "b6-c08-domaine", ch: "c08", tag: "Défi",
  titre: "Cellule mystère : bactérie, archée ou eucaryote ?",
  resume: "Révèle les critères un par un, élimine des domaines et identifie la cellule avec le moins d'indices possible.",
  but: "Une cellule mystère est sous le microscope. Touche un « ? » sur la cellule (ou le bouton) pour révéler un critère : son résultat s'affiche et les domaines incompatibles sont barrés à droite. Dès que tu penses savoir, donne ta réponse (bouton ou carte du domaine). Essaie d'utiliser le moins d'indices possible.",
  aRetenir: "Les trois domaines du vivant : Bactéries, Archées (procaryotes sans noyau) et Eucaryotes (cellules à noyau). Les archées ressemblent aux bactéries par l'organisation (pas de noyau, chromosome circulaire) mais aux eucaryotes par certains processus moléculaires (histones, machinerie de lecture de l'ADN). Les critères les plus décisifs : le noyau, la paroi, les ribosomes et les lipides.",
  piege: "Un critère isolé est rarement suffisant : « pas de noyau » ne départage pas bactéries et archées. « Procaryote » n'est pas un groupe de parenté : archées et eucaryotes sont plus proches entre eux que chacun ne l'est des bactéries. Tableau simplifié : il existe des exceptions (par exemple, certaines parois ou membranes atypiques).",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.62 : 0.98});
    var demo = {t: 0, step: 0}, seed = 1, shown = [], done = false, msg = "", ok = true, spots = [], cards = [], best = null, T = 0;
    var SHORT = {noyau: "Noyau", paroi: "Peptidoglycane", ribo: "Ribosomes", lip: "Lipides", hist: "Histones", adn: "Chromosome", mito: "Mitochondries"};
    var SHAPE = ["rod", "stub", "oval", "square", "chain", "amoeba"], LEN = [2, 2, 8, 4, 4, 100]; /* taille réelle (µm) de la longueur dessinée 2a */
    function order(){ var o = FEAT.map(function(f, i){ return i; }), r = B.rng(seed * 31 + 7); for (var i = o.length - 1; i > 0; i--){ var j = Math.floor(r() * (i + 1)), t = o[i]; o[i] = o[j]; o[j] = t; } return o.filter(function(q){ return shown.indexOf(q) < 0; }); }
    function cur(){ return MYST[(seed - 1) % MYST.length]; }
    function fidx(key){ for (var i = 0; i < FEAT.length; i++) if (FEAT[i][0] === key) return i; return -1; }
    function reveal(fi){ if (done || shown.indexOf(fi) >= 0) return; shown.push(fi); }
    function answer(v){ if (done) return; var m = cur();
      if (v === m[0] && demo){ done = true; msg = "Démonstration : un seul indice suffit ici, le peptidoglycane de la paroi n'existe que chez les bactéries. À toi de jouer avec la cellule suivante !"; return; }
      if (v === m[0]){ done = true; msg = "Bravo : c'est " + (v === "E" ? "un eucaryote" : v === "A" ? "une archée" : "une bactérie") + ", trouvé" + (v === "E" ? "" : "e") + " avec " + shown.length + " indice" + (shown.length > 1 ? "s" : "") + "." + (shown.length <= 2 ? " Excellent : très peu d'indices !" : ""); ok = true; if (best === null || shown.length < best) best = shown.length; }
      else { msg = "Non : ce n'est pas " + (v === "E" ? "un eucaryote" : v === "A" ? "une archée" : "une bactérie") + ". Révèle un critère de plus ou réfléchis."; ok = false; } }
    var guess = k.seg("Ma réponse", [["B", "Bactérie"], ["A", "Archée"], ["E", "Eucaryote"]], "", function(v){ stopDemo(); answer(v); });
    function stopDemo(){ if (!demo) return; demo = null; }
    k.button("Révéler un critère", function(){ stopDemo(); if (shown.length < FEAT.length && !done) reveal(order()[0]); }, true);
    k.button("Nouvelle cellule", function(){ stopDemo(); seed++; shown = []; done = false; msg = ""; ok = true; guess.set(""); });
    var ro = k.readouts(["Indices révélés", "Domaines encore possibles", "Record"]);
    var note = k.note("", "");
    c.pointer(function(t, p){ if (t !== "down") return; stopDemo();
      for (var i = 0; i < spots.length; i++){ if (Math.hypot(p.x - spots[i].x, p.y - spots[i].y) < 22){ reveal(spots[i].i); k.redraw(); return; } }
      cards.forEach(function(cd){ if (p.x > cd.x && p.x < cd.x + cd.w && p.y > cd.y && p.y < cd.y + cd.h){ guess.set(cd.d); answer(cd.d); k.redraw(); } }); });
    function rnd(i){ var r = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453; return r - Math.floor(r); }
    /* contour de la cellule selon sa forme */
    function outline(ctx, sh, x, y, a, b, t){
      ctx.beginPath();
      if (sh === "rod" || sh === "stub"){ var rr = b; D.rr(ctx, x - a, y - b, 2 * a, 2 * b, rr); }
      else if (sh === "square"){ D.rr(ctx, x - a, y - a * 0.92, 2 * a, 1.84 * a, a * 0.16); }
      else if (sh === "oval"){ ctx.ellipse(x, y, a, b, 0, 0, 6.2832); }
      else if (sh === "chain"){ ctx.arc(x, y, a, 0, 6.2832); }
      else { for (var i = 0; i <= 72; i++){ var th = i / 72 * 6.2832, r2 = 1 + 0.16 * Math.sin(3 * th + t * 0.9) + 0.1 * Math.sin(5 * th - t * 1.3) + 0.22 * Math.max(0, Math.cos(th - 0.3 - Math.sin(t * 0.5))) ; ctx.lineTo(x + Math.cos(th) * a * r2, y + Math.sin(th) * b * r2); } ctx.closePath(); }
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, m = cur(), d = m[0], idx = (seed - 1) % MYST.length, sh = SHAPE[idx], keys = ["B", "A", "E"], i, j;
      var isE = d === "E", has = function(key){ return shown.indexOf(fidx(key)) >= 0; };
      c.clear(); spots = []; cards = [];
      ctx.fillStyle = "#0d1118"; ctx.fillRect(0, 0, W, H);
      /* la question en grand, puis l'énoncé */
      var dw = W - 20, words = m[1].split(" "), line = "", lines = [];
      words.forEach(function(w){ var tt = line ? line + " " + w : w; if (D.tw(ctx, tt, 12, 700) > dw - 24){ lines.push(line); line = w; } else line = tt; }); lines.push(line);
      var qh = 36 + lines.length * 16; D.card(ctx, 10, 8, dw, qh, {r: 10, fill: "rgba(255,255,255,.96)", stroke: false});
      D.T(ctx, "Bactérie, archée ou eucaryote ?", 22, 26, {s: mob ? 18 : 20, w: 800, c: "#13233a", a: "left"});
      lines.slice(0, 2).forEach(function(l, q){ D.T(ctx, l, 22, 50 + q * 16, {s: 12, w: 700, c: "#3b4757", a: "left"}); });
      /* champ du microscope */
      var top = qh + 18, R = mob ? (W - 24) / 2 : Math.min((H - top - 14) / 2, (W - 152) / 2), fx = mob ? W / 2 : 12 + R, fy = top + R + 2;
      var rim = ctx.createRadialGradient(fx, fy, R * 0.9, fx, fy, R + 12); rim.addColorStop(0, "#5a6270"); rim.addColorStop(0.5, "#c3c9d1"); rim.addColorStop(1, "#2b3038");
      ctx.fillStyle = rim; ctx.beginPath(); ctx.arc(fx, fy, R + 9, 0, 6.2832); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.arc(fx, fy, R, 0, 6.2832); ctx.clip();
      var fld = ctx.createRadialGradient(fx - R * 0.2, fy - R * 0.25, R * 0.1, fx, fy, R); fld.addColorStop(0, "#f7fbf6"); fld.addColorStop(0.75, "#e3eee8"); fld.addColorStop(1, "#b8c7c0"); ctx.fillStyle = fld; ctx.fillRect(fx - R, fy - R, 2 * R, 2 * R);
      ctx.save(); ctx.filter = "blur(2px)"; for (i = 0; i < 18; i++){ var px = fx + (rnd(i) - 0.5) * 2 * R + Math.sin(T * 0.3 + i) * 10, py = fy + (rnd(i + 40) - 0.5) * 2 * R + Math.cos(T * 0.25 + i) * 10; ctx.fillStyle = "rgba(90,110,100," + (0.06 + rnd(i + 9) * 0.1) + ")"; ctx.beginPath(); ctx.arc(px, py, 2 + rnd(i + 3) * 9, 0, 6.2832); ctx.fill(); } ctx.restore();
      /* la cellule */
      var cx = fx + Math.sin(T * 0.23) * R * 0.05, cy = fy + Math.cos(T * 0.19) * R * 0.045, a = R * (sh === "rod" ? 0.6 : sh === "stub" ? 0.46 : sh === "square" ? 0.48 : sh === "chain" ? 0.36 : 0.52), b = R * (sh === "rod" || sh === "stub" ? 0.3 : sh === "oval" ? 0.42 : sh === "chain" ? 0.36 : 0.44);
      if (sh === "chain") for (j = -2; j <= 2; j += 4) for (var s2 = -1; s2 <= 1; s2 += 2){ var nx2 = cx + j * a * 0.5 + s2 * 0, k2 = Math.abs(j) === 2 ? 1 : 0; var ox = cx + (s2 < 0 ? -1 : 1) * (a * 1.95 + (j > 0 ? a * 1.9 : 0)); var gN = ctx.createRadialGradient(ox - a * 0.3, cy - a * 0.3, 2, ox, cy, a); gN.addColorStop(0, "#d9efc9"); gN.addColorStop(1, "#7fae6a"); ctx.fillStyle = gN; ctx.beginPath(); ctx.arc(ox, cy, a * 0.95, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(60,90,50,.5)"; ctx.lineWidth = 1.5; ctx.stroke(); }
      D.shadow(ctx, cx + 6, cy + b * 0.9, a * 1.1, b * 0.35, 0.18);
      /* flagelles ancrés sur la membrane (dessinés derrière la cellule) */
      if (sh === "rod" || sh === "stub"){ var nfl = sh === "rod" ? 3 : 2, Lf = 2 * a * 1.5;
        for (var j2 = 0; j2 < nfl; j2++){ var off = (j2 - (nfl - 1) / 2) * b * 0.42, ang = Math.PI + (j2 - (nfl - 1) / 2) * 0.28, bx0 = cx - a + b * (1 - Math.cos(Math.asin(Math.min(0.95, Math.abs(off) / b)))), by0 = cy + off, ux = Math.cos(ang), uy = Math.sin(ang), prev = [bx0, by0];
          for (var q = 1; q <= 36; q++){ var tq = q / 36, amp = Math.sin(tq * 11 - T * 7 + j2 * 1.9) * b * 0.32 * Math.min(1, tq * 2.5), xx = bx0 + ux * Lf * tq - uy * amp, yy = by0 + uy * Lf * tq + ux * amp;
            ctx.strokeStyle = "rgba(60,70,80," + (0.75 - 0.35 * tq) + ")"; ctx.lineWidth = 3.2 - 2.4 * tq; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(xx, yy); ctx.stroke(); prev = [xx, yy]; } } }
      var cyto = sh === "chain" ? ["#e3f3d4", "#9cc584"] : isE ? ["#fdf8ec", "#e2d6b8"] : d === "A" && sh === "square" ? ["#fde9e4", "#e8b8ac"] : ["#f2f6fb", "#c8d4e3"];
      var gc = ctx.createRadialGradient(cx - a * 0.35, cy - b * 0.45, a * 0.05, cx, cy, Math.max(a, b) * 1.1); gc.addColorStop(0, cyto[0]); gc.addColorStop(1, cyto[1]);
      outline(ctx, sh, cx, cy, a, b, T); ctx.fillStyle = gc; ctx.fill();
      /* paroi (si révélée) */
      if (has("paroi")){ outline(ctx, sh, cx, cy, a, b, T);
        if (d === "B"){ ctx.lineWidth = Math.max(5, R * 0.035); ctx.strokeStyle = "#d9a23c"; ctx.stroke(); outline(ctx, sh, cx, cy, a, b, T); ctx.lineWidth = 1.2; ctx.strokeStyle = "#7a5a1c"; ctx.stroke(); }
        else if (d === "A" || sh === "oval"){ ctx.lineWidth = 3; ctx.setLineDash([2, 3]); ctx.strokeStyle = sh === "oval" ? "#8fa06a" : "#8a95a3"; ctx.stroke(); ctx.setLineDash([]); outline(ctx, sh, cx, cy, a, b, T); ctx.lineWidth = 1.4; ctx.strokeStyle = "#5f6b7a"; ctx.stroke(); }
        else { ctx.lineWidth = 1.6; ctx.strokeStyle = "#7b8694"; ctx.stroke(); } }
      else { outline(ctx, sh, cx, cy, a, b, T); ctx.lineWidth = 2; ctx.strokeStyle = "rgba(80,95,110,.7)"; ctx.stroke(); }
      if (sh === "oval"){ var bud = ctx.createRadialGradient(cx + a * 0.95, cy - b * 0.75, 2, cx + a * 0.95, cy - b * 0.7, a * 0.3); bud.addColorStop(0, cyto[0]); bud.addColorStop(1, cyto[1]); ctx.fillStyle = bud; ctx.beginPath(); ctx.arc(cx + a * 0.92, cy - b * 0.72, a * 0.26, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(80,95,110,.6)"; ctx.lineWidth = 1.5; ctx.stroke(); }
      /* granules (toujours) */
      for (i = 0; i < 14; i++){ var ga = rnd(i + 70) * 6.2832, gr = Math.sqrt(rnd(i + 90)) * 0.7; ctx.fillStyle = "rgba(120,110,90,.18)"; ctx.beginPath(); ctx.arc(cx + Math.cos(ga) * a * gr + Math.sin(T + i) * 1.5, cy + Math.sin(ga) * b * gr, 2.2, 0, 6.2832); ctx.fill(); }
      /* noyau / nucléoïde */
      var nx = cx - a * 0.12, ny = cy + b * 0.04, nr = isE ? Math.min(a, b) * 0.5 : Math.min(a, b) * 0.55;
      if (has("noyau")){
        if (isE){ var gn = ctx.createRadialGradient(nx - nr * 0.3, ny - nr * 0.35, 2, nx, ny, nr); gn.addColorStop(0, "#e9e2fb"); gn.addColorStop(1, "#b7a6e6"); ctx.fillStyle = gn; ctx.beginPath(); ctx.arc(nx, ny, nr, 0, 6.2832); ctx.fill(); ctx.lineWidth = 2.2; ctx.strokeStyle = "#5a46a8"; ctx.stroke(); ctx.beginPath(); ctx.arc(nx, ny, nr + 3, 0, 6.2832); ctx.lineWidth = 1; ctx.stroke(); D.ball(ctx, nx + nr * 0.3, ny - nr * 0.25, nr * 0.2, "#7a5fc0"); }
        else { ctx.fillStyle = "rgba(98,54,196,.1)"; ctx.beginPath(); ctx.ellipse(nx, ny, nr, nr * 0.7, 0.3, 0, 6.2832); ctx.fill(); }
      }
      if (has("adn")){ ctx.lineWidth = 2; ctx.strokeStyle = "#6236c4";
        if (isE){ ctx.lineWidth = 1.6; ctx.lineCap = "round"; for (j = 0; j < 4; j++){ var ca = j * 1.57 + 0.4, ox2 = nx + Math.cos(ca) * nr * 0.35, oy2 = ny + Math.sin(ca) * nr * 0.35; ctx.beginPath(); for (q = 0; q <= 24; q++){ var tq = q / 24 - 0.5, px3 = ox2 + Math.cos(ca + 1.3) * nr * 0.7 * tq + Math.sin(tq * 14 + j) * nr * 0.06, py3 = oy2 + Math.sin(ca + 1.3) * nr * 0.7 * tq + Math.cos(tq * 12 + j) * nr * 0.06; if (q) ctx.lineTo(px3, py3); else ctx.moveTo(px3, py3); } ctx.stroke(); } }
        else { ctx.beginPath(); for (i = 0; i <= 80; i++){ var th = i / 80 * 6.2832, rr2 = nr * (0.75 + 0.18 * Math.sin(th * 7 + 1)); ctx.lineTo(nx + Math.cos(th) * rr2, ny + Math.sin(th) * rr2 * 0.65); } ctx.closePath(); ctx.stroke(); } }
      if (has("hist") && d !== "B"){ for (j = 0; j < 9; j++){ var hth = j / 9 * 6.2832; D.ball(ctx, nx + Math.cos(hth) * nr * (isE ? 0.6 : 0.78), ny + Math.sin(hth) * nr * (isE ? 0.6 : 0.5), Math.max(2.5, R * 0.018), "#d0492f"); } }
      if (has("ribo")){ var rs = isE ? R * 0.014 : R * 0.009; for (i = 0; i < 40; i++){ var ra = rnd(i) * 6.2832, rd = 0.25 + Math.sqrt(rnd(i + 50)) * 0.62, px2 = cx + Math.cos(ra) * a * rd, py2 = cy + Math.sin(ra) * b * rd; if (Math.hypot(px2 - nx, py2 - ny) < nr + 4) continue; D.ball(ctx, px2, py2, Math.max(1.6, rs), "#c26a0c"); } }
      if (has("mito") && isE){ [[cx + a * 0.5, cy - b * 0.35, 0.4], [cx + a * 0.48, cy + b * 0.4, -0.5], [cx - a * 0.55, cy + b * 0.45, 0.2]].forEach(function(mt){ ctx.save(); ctx.translate(mt[0], mt[1]); ctx.rotate(mt[2]); var mw = a * 0.2, mh = a * 0.1; var gm = ctx.createLinearGradient(0, -mh, 0, mh); gm.addColorStop(0, "#f8d6c6"); gm.addColorStop(1, "#e0907a"); ctx.fillStyle = gm; ctx.beginPath(); ctx.ellipse(0, 0, mw, mh, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#b1452f"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-mw * 0.7, 0); for (var z = 1; z <= 6; z++) ctx.lineTo(-mw * 0.7 + z * mw * 0.23, (z % 2 ? -1 : 1) * mh * 0.55); ctx.stroke(); ctx.restore(); }); }
      if (sh === "square"){ for (i = 0; i < 6; i++){ ctx.fillStyle = "rgba(255,255,255,.55)"; D.rr(ctx, cx - a * 0.6 + rnd(i + 5) * a * 1.1, cy - a * 0.6 + rnd(i + 15) * a * 1.1, a * 0.16, a * 0.07, 3); ctx.fill(); } }
      /* zoom sur la membrane (lipides) */
      if (has("lip")){ var zx = cx + a * 0.95, zy = cy - b * 0.95, zr = R * 0.15; ctx.save(); ctx.beginPath(); ctx.arc(zx, zy, zr, 0, 6.2832); ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = "#0e7f96"; ctx.stroke(); ctx.clip();
        var eth = d === "A", nl = 5; for (j = 0; j < nl; j++){ var lx = zx - zr * 0.8 + j * zr * 0.4; D.ball(ctx, lx, zy - zr * 0.55, zr * 0.13, "#0e7f96"); if (eth){ /* bicouche de lipides diéthers : chaînes ramifiées (isoprénoïdes) dans chaque feuillet */ ctx.strokeStyle = "#0e7f96"; ctx.lineWidth = 1.3; [-1, 1].forEach(function(sg){ [-2, 2].forEach(function(dx){ ctx.beginPath(); for (q = 0; q <= 4; q++){ var yq = zy + sg * (zr * 0.45 - q * zr * 0.1); ctx.lineTo(lx + dx + (q % 2 ? 1.5 : -1.5), yq); } ctx.stroke(); for (q = 1; q <= 3; q += 2){ var yb = zy + sg * (zr * 0.45 - q * zr * 0.1); ctx.beginPath(); ctx.moveTo(lx + dx + 1.5, yb); ctx.lineTo(lx + dx + (dx > 0 ? 4 : -4), yb + sg * 1.5); ctx.stroke(); } }); }); D.ball(ctx, lx, zy + zr * 0.55, zr * 0.13, "#0e7f96"); }
          else { D.cap(ctx, lx - 2, zy - zr * 0.45, lx - 2, zy - zr * 0.05, 1.6, "#0e7f96"); D.cap(ctx, lx + 2, zy - zr * 0.45, lx + 2, zy - zr * 0.05, 1.6, "#0e7f96"); D.cap(ctx, lx - 2, zy + zr * 0.45, lx - 2, zy + zr * 0.05, 1.6, "#0e7f96"); D.cap(ctx, lx + 2, zy + zr * 0.45, lx + 2, zy + zr * 0.05, 1.6, "#0e7f96"); D.ball(ctx, lx, zy + zr * 0.55, zr * 0.13, "#0e7f96"); } }
        ctx.restore(); }
      /* « ? » cliquables */
      var anchors = {noyau: [nx, ny], paroi: [cx + a * 0.1, cy - (sh === "square" ? a * 0.92 : b) + 2], ribo: [cx + a * 0.5, cy + b * 0.05], lip: [cx + a * 0.88, cy - b * 0.75], hist: [nx - nr * 0.15, ny - nr * 0.85], adn: [nx + nr * 0.1, ny + nr * 0.85], mito: [cx - a * 0.6, cy - b * 0.4]};
      var pulse = 0.5 + 0.5 * Math.sin(T * 3.5), nxt = done ? -1 : (demo ? DEMO[demo.step] : order()[0]);
      FEAT.forEach(function(f, q){ if (shown.indexOf(q) >= 0 || done) return; var an = anchors[f[0]], hot = q === nxt; spots.push({x: an[0], y: an[1], i: q});
        S.draw.glow(c, an[0], an[1], (hot ? 18 : 11) + 4 * pulse, "#ffffff", hot ? 0.75 : 0.45);
        ctx.strokeStyle = "rgba(255,255,255," + (hot ? 0.95 : 0.7) + ")"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(an[0], an[1], 7 + 2 * pulse, 0, 6.2832); ctx.stroke();
        ctx.fillStyle = hot ? "#ffffff" : "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.arc(an[0], an[1], 2.4, 0, 6.2832); ctx.fill(); });
      /* étiquettes des critères révélés */
      var ang = {noyau: 3.4, paroi: -1.75, ribo: 0.25, lip: -0.75, hist: -2.45, adn: 2.3, mito: 2.95};
      shown.forEach(function(q){ var f = FEAT[q], an = anchors[f[0]], th = ang[f[0]], lx2 = fx + Math.cos(th) * R * 0.8, ly2 = fy + Math.sin(th) * R * 0.8, val = f[2][d], txt = SHORT[f[0]] + " : " + val, tw = D.tw(ctx, txt, 11, 800) + 14;
        var by2 = D.cl(ly2 - 10, fy - R * 0.85, fy + R * 0.8 - 20), dyc = Math.max(Math.abs(by2 - fy), Math.abs(by2 + 20 - fy)), hc = Math.sqrt(Math.max(0, R * R - dyc * dyc)) - 8, bx2 = D.cl(lx2 - tw / 2, fx - hc, fx + hc - tw);
        ctx.strokeStyle = "rgba(19,35,58,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(an[0], an[1]); ctx.lineTo(bx2 + tw / 2, by2 + 10); ctx.stroke(); D.ball(ctx, an[0], an[1], 2.5, "#13233a");
        D.card(ctx, bx2, by2, tw, 20, {r: 10, fill: "#13233a", stroke: false, sa: 0.25, blur: 6}); D.T(ctx, txt, bx2 + tw / 2, by2 + 10.5, {s: 11, w: 800, c: "#fff"}); });
      /* barre d'échelle */
      /* barre d'échelle calculée d'après la cellule dessinée : 2a px = LEN µm */
      var ppu = 2 * a / LEN[idx], bv = 0.5; [0.5, 1, 2, 5, 10, 20, 50].forEach(function(v){ if (v * ppu <= 125) bv = v; }); var sbw = bv * ppu;
      D.cap(ctx, fx - sbw / 2, fy + R * 0.86, fx + sbw / 2, fy + R * 0.86, 3, "#13233a"); D.T(ctx, S.fmt(bv, bv < 1 ? 1 : 0) + " µm", fx, fy + R * 0.86 - 10, {s: 11, w: 800, c: "#13233a"});
      var vig = ctx.createRadialGradient(fx, fy, R * 0.7, fx, fy, R); vig.addColorStop(0, "rgba(0,0,0,0)"); vig.addColorStop(1, "rgba(0,0,0,.35)"); ctx.fillStyle = vig; ctx.fillRect(fx - R, fy - R, 2 * R, 2 * R);
      ctx.restore();
      /* cartes des trois domaines */
      var alive = {B: 1, A: 1, E: 1}, why = {};
      shown.forEach(function(q){ keys.forEach(function(dd){ if (FEAT[q][2][dd] !== FEAT[q][2][d] && alive[dd]){ alive[dd] = 0; why[dd] = SHORT[FEAT[q][0]]; } }); });
      var cwid = mob ? (W - 28) / 3 : W - (fx + R + 22) - 10, chgt = mob ? 86 : 104, cx0 = mob ? 10 : fx + R + 22, cy0 = mob ? fy + R + 18 : fy - 1.5 * chgt - 12;
      keys.forEach(function(dd, q){ var x = mob ? cx0 + q * (cwid + 4) : cx0, y = mob ? cy0 : cy0 + q * (chgt + 12), win = done && dd === d, on = alive[dd];
        D.card(ctx, x, y, cwid, chgt, {r: 10, fill: win ? "#e3f5ea" : "#ffffff", stroke: false});
        var ix = x + cwid / 2, iy = y + chgt * 0.3, ir = mob ? 12 : 15;
        if (dd === "E"){ var ge = ctx.createRadialGradient(ix - ir * 0.4, iy - ir * 0.4, 1, ix, iy, ir * 1.2); ge.addColorStop(0, "#fffaf0"); ge.addColorStop(1, "#d9c9a2"); ctx.fillStyle = ge; ctx.beginPath(); ctx.ellipse(ix, iy, ir * 1.3, ir, 0, 0, 6.2832); ctx.fill(); D.ball(ctx, ix - ir * 0.25, iy, ir * 0.45, "#9c88d8"); }
        else { var gbac = ctx.createLinearGradient(0, iy - ir * 0.6, 0, iy + ir * 0.6); gbac.addColorStop(0, dd === "B" ? "#f4d9a0" : "#e3e8ee"); gbac.addColorStop(0.5, dd === "B" ? "#fbf3e0" : "#f6f8fa"); gbac.addColorStop(1, dd === "B" ? "#c99a4a" : "#aeb8c4");
          ctx.fillStyle = gbac; D.rr(ctx, ix - ir * 1.45, iy - ir * 0.62, ir * 2.9, ir * 1.24, ir * 0.62); ctx.fill(); ctx.strokeStyle = dd === "B" ? "#b8862e" : "#8a95a3"; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.strokeStyle = "#7a5ac8"; ctx.lineWidth = 1; ctx.beginPath(); for (var z = 0; z <= 24; z++){ var th2 = z / 24 * 6.2832; ctx.lineTo(ix + Math.cos(th2) * ir * (0.5 + 0.12 * Math.sin(th2 * 5)), iy + Math.sin(th2) * ir * 0.3); } ctx.stroke();
          for (z = 0; z < 7; z++){ ctx.fillStyle = "#c26a0c"; ctx.beginPath(); ctx.arc(ix - ir * 1.05 + z * ir * 0.35, iy + (z % 2 ? 0.38 : -0.38) * ir, 1.1, 0, 6.2832); ctx.fill(); } }
        D.T(ctx, DOMN[dd], ix, y + chgt * (mob ? 0.53 : 0.58), {s: 12, w: 800, c: "#13233a"});
        if (win) D.T(ctx, dd === "E" ? "trouvé !" : "trouvée !", ix, y + chgt * 0.8, {s: 11, w: 800, c: "#24775a"});
        else if (on) D.T(ctx, "possible", ix, y + chgt * 0.8, {s: 11, w: 800, c: "#24775a"});
        else { ctx.fillStyle = "rgba(13,17,24,.35)"; D.rr(ctx, x, y, cwid, chgt, 10); ctx.fill(); D.T(ctx, "exclu :", ix, y + chgt * (mob ? 0.71 : 0.74), {s: 11, w: 800, c: "#ffffff", halo: "rgba(40,45,55,.8)", hw: 3}); D.T(ctx, why[dd].toLowerCase(), ix, y + chgt * 0.89, {s: 11, w: 800, c: "#ffffff", halo: "rgba(40,45,55,.8)", hw: 3}); }
        cards.push({x: x, y: y, w: cwid, h: chgt, d: dd}); });
      if (!mob){ D.T(ctx, "Touche une carte", cx0 + cwid / 2, cy0 + 3 * (chgt + 12) + 4, {s: 11, w: 700, c: "rgba(207,227,241,.7)"}); D.T(ctx, "pour répondre", cx0 + cwid / 2, cy0 + 3 * (chgt + 12) + 19, {s: 11, w: 700, c: "rgba(207,227,241,.7)"}); }
      else D.T(ctx, "Touche un point lumineux pour un indice", W / 2, cy0 + chgt + 16, {s: 11, w: 700, c: "rgba(207,227,241,.75)"});
      /* fin de la démonstration */
      if (demo && done){ var bw3 = 210, byc = fy + R * 0.86 - 92; D.card(ctx, fx - bw3 / 2, byc, bw3, 64, {r: 16, fill: "rgba(255,255,255,.95)", stroke: false}); D.T(ctx, "Bactérie !", fx, byc + 26, {s: 28, w: 800, c: "#24775a"}); D.T(ctx, "1 indice suffit : peptidoglycane", fx, byc + 50, {s: 12, w: 800, c: "#3b4757"}); }
      var left = keys.filter(function(dd){ return alive[dd]; });
      ro.set(0, shown.length + " / " + FEAT.length); ro.set(1, left.map(function(dd){ return DOMN[dd]; }).join(", ")); ro.set(2, best === null ? "—" : best + " indice" + (best > 1 ? "s" : ""));
      note.set(msg || (shown.length === 0 ? "Touche un « ? » sur la cellule ou le bouton « Révéler un critère »." : left.length === 1 ? "Un seul domaine reste possible : tu peux répondre." : left.length + " domaines restent possibles : continue."), done ? "ok" : ok ? "" : "warn");
    }
    /* démonstration à l'ouverture : un indice toutes les 1,5 s, puis la réponse ; ensuite l'élève joue avec la cellule suivante */
    var DEMO = [fidx("paroi")];
    k.draw(render);
    var L = k.loop(function(dt){ T += dt;
      if (demo){ demo.t += dt; if (demo.step < DEMO.length && demo.t > 1.5 * (demo.step + 1)){ reveal(DEMO[demo.step]); demo.step++; }
        if (demo.step === DEMO.length && !done && demo.t > 3.3){ guess.set("B"); answer("B"); }
        if (demo.t > 7.5){ demo = null; seed++; shown = []; done = false; msg = ""; ok = true; guess.set(""); } }
      render(); });
    L.play();
  }
});



/* ---------- hominisation ---------- */
var HOM = [
  ["Sahelanthropus", 7.0, 360, 7, 6, 0], ["Ardipithecus ramidus", 4.4, 325, 4.5, 4.3, 0], ["A. afarensis", 3.2, 450, 3.9, 2.9, 0], ["A. africanus", 2.5, 460, 3.3, 2.1, 0],
  ["P. boisei", 2.0, 520, 2.3, 1.2, 1], ["H. habilis", 1.9, 610, 2.4, 1.4, 2], ["H. erectus", 1.2, 950, 1.9, 0.1, 2], ["H. naledi", 0.3, 560, 0.335, 0.236, 2],
  ["H. heidelbergensis", 0.4, 1200, 0.7, 0.3, 2], ["H. neanderthalensis", 0.08, 1500, 0.4, 0.04, 2], ["H. floresiensis", 0.06, 420, 0.1, 0.05, 2], ["H. sapiens", 0.01, 1350, 0.3, 0, 2]
];
/* <v8 b6-c08-hominisation> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : on fait glisser le temps, les crânes des espèces présentes apparaissent à la même échelle, la frise se remplit en buisson */
/* lignes de la frise ; les nombres viennent du tableau HOM du fichier ; c = nom court, k = très court, x = une phrase */
var E = [[0, "Sahelanthropus tchadensis", "Sahelanthropus", "Sahelanthropus", "Un des plus anciens fossiles rattachés à la lignée humaine, découvert au Tchad."], [1, "Ardipithecus ramidus", "Ardipithecus", "Ardipithecus", "Fossile d'Éthiopie, encore à l'aise dans les arbres."], [2, "Australopithecus afarensis", "A. afarensis", "afarensis", "L'espèce de Lucy : bipède, avec un petit cerveau."], [3, "Australopithecus africanus", "A. africanus", "africanus", "Australopithèque d'Afrique du Sud."],
  [4, "Paranthropus boisei", "P. boisei", "boisei", "Mâchoires et molaires énormes, crête osseuse au sommet du crâne."], [5, "Homo habilis", "H. habilis", "habilis", "Un des premiers représentants du genre Homo."], [6, "Homo erectus", "H. erectus", "erectus", "Front fuyant, gros bourrelet au-dessus des yeux ; présent en Afrique et en Asie."], [8, "Homo heidelbergensis", "H. heidelbergensis", "heidelbergensis", "Présent en Afrique et en Europe."],
  [9, "Homo neanderthalensis", "Néandertal", "Néandertal", "Crâne long et bas, cerveau en moyenne aussi grand que le nôtre."], [11, "Homo sapiens", "H. sapiens", "sapiens", "Notre espèce : front droit, face courte, menton."], [7, "Homo naledi", "H. naledi", "naledi", "Récente, avec un petit cerveau (Afrique du Sud)."], [10, "Homo floresiensis", "H. floresiensis", "floresiensis", "Très récente, petit cerveau (île de Florès, Indonésie)."]].map(function(z){ var h = HOM[z[0]]; return {n: z[1], c: z[2], k: z[3], x: z[4], t: h[1], v: h[2], d: h[3], f: h[4], g: h[5]}; });
/* embranchements [âge en Ma, ligne, vers] : nombre positif = espèce, négatif = embranchement suivant */
var NOEUD = [[7.25, 0.7, [0, -1]], [6.2, 1.6, [1, -2]], [4.3, 2.6, [2, -3]], [3.65, 3.6, [3, -4]], [2.95, 4.6, [4, -5]], [2.7, 5.6, [5, -6]], [2.2, 6.7, [6, -7]], [1.7, 8.7, [11, -8]], [1.3, 8.4, [10, -9]], [0.95, 7.7, [7, -10]], [0.6, 8.5, [8, 9]]];
function ma(v){ return D.nz(v, 2); }
function quand(T){ return T < 0.005 ? "aujourd'hui" : T < 0.995 ? D.fx(Math.round(T * 1000) * 1000, 0) + " ans" : D.nz(T, 1) + " Ma"; }
function bascrane(n){ var F = FORME[n]; return -(3 - F[5] - 1.55 * F[11] - F[7] + 0.1); }
/* crânes de profil, tournés vers la droite, dessinés en centimètres (origine : trou de l'oreille, y vers le haut) ; formes simplifiées, dimensions usuelles
   [longueur, hauteur au-dessus de l'oreille, front (0 fuyant, 1 droit), bourrelet, chignon, hauteur de la face, avancée des mâchoires, mandibule, menton, crête, nez, dents] */
var FORME = [[13.4, 7.0, 0.1, 1, 0.15, 6.7, 2.7, 2.9, 0, 0.15, 0.1, 1], [12.4, 7.2, 0.25, 0.4, 0.1, 6.1, 3.1, 2.6, 0, 0, 0.1, 0.95], [13.2, 7.9, 0.18, 0.45, 0.1, 7.1, 4.1, 3.3, 0, 0.3, 0.1, 1.15], [13.4, 8.4, 0.42, 0.35, 0.1, 6.9, 3.5, 3.2, 0, 0, 0.15, 1.15],
  [14.4, 7.6, 0.02, 0.7, 0.15, 9.0, 2.2, 4.8, 0, 1, 0.1, 1.55], [14.4, 9.1, 0.48, 0.5, 0.15, 6.7, 2.6, 3.0, 0, 0, 0.35, 1.05], [18.2, 10.0, 0.3, 1.05, 0.65, 7.5, 2.3, 3.4, 0, 0, 0.5, 1], [19.6, 11.3, 0.45, 1, 0.4, 8.3, 1.8, 3.5, 0.1, 0, 0.75, 0.95],
  [20.3, 11.2, 0.5, 0.85, 1, 8.4, 1.7, 3.4, 0.05, 0, 1, 0.95], [18.0, 12.4, 1, 0.05, 0.3, 6.9, 0.7, 3.0, 1, 0, 0.8, 0.85], [14.7, 9.2, 0.55, 0.5, 0.3, 6.4, 1.9, 2.9, 0.1, 0, 0.35, 0.85], [13.9, 8.6, 0.45, 0.55, 0.2, 6.1, 1.9, 2.8, 0, 0, 0.35, 0.9]];
function crane(ctx, x, y, s, n, o){ o = o || {}; var F = FORME[n], hl = F[0] / 2, hi = F[1], fr = F[2], br = F[3], bu = F[4], ya = 3 - F[5], pg = F[6], md = F[7], ch = F[8], cr = F[9], nz = F[10], dt = F[11], dk = o.dk, L = D.lerp, i;
  var os = dk ? ["#f4ead2", "#d9c9a4", "#a8946a"] : ["#fdf7e8", "#ecdfc0", "#c3ad80"], tr = dk ? "#6d5b38" : "#8b7447", nr = dk ? "#1a1410" : "#4a3a26", fx = hl - 0.9 - 0.9 * (1 - fr);
  function voute(e){ /* contour de la boîte crânienne, rentré de e cm */ ctx[e ? "moveTo" : "lineTo"](fx - e * 0.9, 5 + e * 0.1); ctx.bezierCurveTo(L(hl * 0.66, hl - 0.1, fr) - e, L(hi * 0.8, hi * 0.88, fr) - e * 0.6, hl * 0.48, hi - e, -hl * 0.08, hi - e); ctx.bezierCurveTo(-hl * 0.62, hi - e, -hl + 0.1 + e, L(hi * 0.84, hi * 0.72, bu), -hl + e, 4.3 - bu * 0.4); }
  function bas(){ ctx.bezierCurveTo(-hl - 0.12 - 0.25 * bu, 2.9, -hl * 0.98, 1.5, -hl * 0.78, 0.7); ctx.quadraticCurveTo(-hl * 0.5, -0.9, -hl * 0.28, -0.9); ctx.quadraticCurveTo(-hl * 0.2, -2.3 - 0.4 * (hi > 9 ? 1 : 0), -hl * 0.06, -2.3 - 0.4 * (hi > 9 ? 1 : 0)); ctx.quadraticCurveTo(hl * 0.06, -1.6, hl * 0.1, -0.7); }
  function contour(){ ctx.beginPath(); ctx.moveTo(hl - 0.35, 2.8); ctx.quadraticCurveTo(hl + 0.05 + 0.75 * br, 3.0, hl + 0.7 * br - 0.02, 3.9); ctx.quadraticCurveTo(hl + 0.62 * br - 0.1, 4.9 + 0.15 * br, L(fx + 0.35, fx, fr), 5.05); voute(0); bas(); ctx.quadraticCurveTo(hl * 0.3, -1.6, hl * 0.44, ya + 0.6); ctx.lineTo(hl * 0.46, ya); ctx.lineTo(hl + pg - 0.25, ya); ctx.quadraticCurveTo(hl + pg + 0.12, ya + 0.5, hl + pg * 0.72 + 0.15, ya + 1.9); ctx.quadraticCurveTo(hl + pg * 0.35 - 0.4, ya + 2.4, hl + 0.1 + pg * 0.15, 0.2); ctx.lineTo(hl + 0.25 + nz * 0.85, 0.9); ctx.quadraticCurveTo(hl + 0.05 + nz * 0.35, 2.2, hl - 0.35, 2.8); ctx.closePath(); }
  ctx.save(); ctx.translate(x, y); ctx.scale(s, -s); ctx.lineJoin = "round"; ctx.lineCap = "round";
  if (o.trait){ ctx.strokeStyle = o.trait; ctx.lineWidth = 1.6 / s; ctx.setLineDash([5 / s, 4 / s]); contour(); ctx.stroke(); ctx.restore(); return; }
  /* mandibule */
  var xi = hl + pg - 0.35, yi = ya - 1.55 * dt, xb = hl + pg * 0.45 - 0.9 + ch * 0.55, yb = yi - md + 0.2; ctx.beginPath(); ctx.moveTo(hl * 0.14, -0.9); ctx.quadraticCurveTo(hl * 0.02, -2.6, hl * 0.1, yb + 2.1); ctx.quadraticCurveTo(hl * 0.14, yb + 0.75, hl * 0.36, yb + 0.55); ctx.quadraticCurveTo(hl * 0.75, yb - 0.1, xb, yb); ctx.quadraticCurveTo(xb + 0.75 + ch * 0.2, yb + 0.3 + ch * 0.35, L(xi - 0.45, xi - 0.3, ch), yi - 0.8); ctx.lineTo(xi, yi); ctx.lineTo(hl * 0.55, yi + 0.1); ctx.quadraticCurveTo(hl * 0.5, -2.4, hl * 0.46, -1.4); ctx.quadraticCurveTo(hl * 0.32, -2.2, hl * 0.14, -0.9); ctx.closePath();
  ctx.fillStyle = D.lin(ctx, 0, ya, 0, yb, [[0, os[2]], [0.45, os[1]], [1, os[2]]]); ctx.fill(); ctx.strokeStyle = tr; ctx.lineWidth = Math.max(0.12, 0.9 / s); ctx.stroke();
  /* crête sagittale */
  if (cr > 0){ ctx.beginPath(); ctx.moveTo(hl * 0.42, hi * 0.88); ctx.quadraticCurveTo(hl * 0.1, hi + 1.0 * cr, -hl * 0.35, hi + 0.7 * cr); ctx.quadraticCurveTo(-hl * 0.7, hi * 0.92, -hl * 0.8, hi * 0.72); ctx.closePath(); ctx.fillStyle = os[1]; ctx.fill(); ctx.stroke(); }
  /* crâne */
  contour(); ctx.fillStyle = D.rad(ctx, -hl * 0.1, hi * 0.72, 0.5, F[0] * 0.98, [[0, os[0]], [0.5, os[1]], [1, os[2]]]); ctx.fill(); ctx.stroke();
  /* cavité remplie : le volume mesuré */
  if (o.plein > 0){ ctx.save(); ctx.beginPath(); voute(1.0); ctx.bezierCurveTo(-hl + 0.9, 2.6, -hl * 0.78, 1.6, -hl * 0.55, 1.1); ctx.quadraticCurveTo(0, 0.4, hl * 0.3, 1.5); ctx.quadraticCurveTo(hl * 0.55, 3.2, fx - 0.9, 5.1); ctx.closePath(); ctx.fillStyle = dk ? "rgba(30,22,12,.35)" : "rgba(110,84,44,.16)"; ctx.fill(); ctx.clip(); var hv = L(0.6, hi - 1, o.plein); ctx.fillStyle = D.lin(ctx, 0, hi, 0, 0, [[0, "rgba(240,160,50,.78)"], [1, "rgba(205,112,18,.82)"]]); ctx.fillRect(-hl, 0, hl * 2, hv); if (o.plein < 1){ ctx.fillStyle = "rgba(255,214,140,.9)"; ctx.fillRect(-hl, hv - 0.12, hl * 2, 0.22); } ctx.restore(); }
  /* arcade zygomatique, pommette, orbite, nez */
  ctx.beginPath(); ctx.ellipse(hl * 0.52, 0.25, hl * 0.26, 0.95, 0, 0, 6.2832); ctx.fillStyle = D.rgba(nr, 0.28); ctx.fill();
  ctx.beginPath(); ctx.moveTo(hl * 0.02, -0.05); ctx.quadraticCurveTo(hl * 0.4, 0.15, hl - 2.6, 0.55); ctx.quadraticCurveTo(hl - 2.5, 1.9, hl - 2.9, 3.6); ctx.lineTo(hl - 2.1, 3.7); ctx.quadraticCurveTo(hl - 1.7, 0.6, hl - 0.5, 0.0); ctx.quadraticCurveTo(hl - 0.3 + pg * 0.12, -1.3, hl - 1.2, -2.0 - 0.6 * (dt > 1.4 ? 1 : 0)); ctx.quadraticCurveTo(hl * 0.55, -1.5, hl * 0.02, -0.95); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, 2, 0, -2.2, [[0, os[0]], [0.6, os[1]], [1, os[2]]]); ctx.fill(); ctx.lineWidth = Math.max(0.1, 0.7 / s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(hl - 0.42, 2.7); ctx.quadraticCurveTo(hl - 1.3, 3.65, hl - 2.05, 3.0); ctx.quadraticCurveTo(hl - 2.2, 1.1, hl - 1.0, 0.35); ctx.quadraticCurveTo(hl - 0.3, 0.4, hl - 0.42, 2.7); ctx.closePath(); ctx.fillStyle = nr; ctx.fill();
  ctx.beginPath(); ctx.moveTo(hl + 0.15 + nz * 0.75, 0.75); ctx.quadraticCurveTo(hl - 0.35 + pg * 0.1, -0.2, hl - 0.15 + pg * 0.42, ya + 2.1); ctx.lineTo(hl + pg * 0.72 + 0.1, ya + 1.9); ctx.quadraticCurveTo(hl + pg * 0.35 - 0.3, ya + 2.5, hl + 0.1 + pg * 0.15, 0.2); ctx.closePath(); ctx.fillStyle = nr; ctx.fill();
  /* oreille, sutures, dents */
  D.disc(ctx, -hl * 0.02, -0.55, 0.34, nr); ctx.strokeStyle = D.rgba(tr, 0.7); ctx.lineWidth = 0.7 / s; ctx.beginPath(); ctx.moveTo(hl * 0.3, hi * 0.93); ctx.quadraticCurveTo(hl * 0.12, hi * 0.62, hl * 0.34, hi * 0.36); ctx.moveTo(hl * 0.34, hi * 0.36); ctx.quadraticCurveTo(-hl * 0.05, hi * 0.52, -hl * 0.32, 1.2); ctx.stroke();
  var nd = 8, x0 = hl * 0.5, x1 = hl + pg - 0.3, lg = (x1 - x0) / nd; ctx.lineWidth = Math.max(0.06, 0.5 / s); ctx.strokeStyle = tr; for (i = 0; i < nd; i++){ var w = lg * 0.94, xx = x0 + i * lg, h1 = (0.72 + (i === 5 ? 0.22 : 0)) * dt; [[ya + 0.05, -h1], [yi - 0.02, 0.78 * dt]].forEach(function(q){ ctx.beginPath(); ctx.rect(xx, q[0], w, q[1]); ctx.fillStyle = dk ? "#fffdf6" : "#fffefa"; ctx.fill(); ctx.stroke(); }); }
  ctx.restore(); }
SFA.sim({
  id: "b6-c08-hominisation", ch: "c08", tag: "Données",
  titre: "Hominisation : un buisson d'espèces, pas une file",
  resume: "Douze crânes, sept millions d'années : fais glisser le temps, vois quelles espèces vivaient ensemble et mesure leur volume crânien.",
  but: "Fais glisser la date sur la frise : les espèces présentes à cette époque apparaissent, crânes dessinés à la même échelle, volume crânien en orange. Clique une barre, un crâne ou un point pour lire une espèce, puis passe au graphe des volumes (valeurs moyennes arrondies, ordres de grandeur).",
  aRetenir: "En moyenne, le volume crânien augmente quand on se rapproche du présent, surtout dans le genre Homo (environ 450 cm³ chez les australopithèques, plus de 1 300 cm³ chez Homo sapiens et Néandertal). Mais plusieurs espèces ont souvent vécu à la même époque : l'évolution humaine est un buisson ramifié, pas une file indienne.",
  piege: "Une droite de tendance résume une moyenne, pas une loi : Homo floresiensis, très récente, avait un petit cerveau ; Néandertal avait un cerveau en moyenne aussi grand que le nôtre. Et l'être humain ne descend pas du chimpanzé actuel : ils ont un ancêtre commun.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 29, X0 = 7.4;
    var st = {T: 7, vue: "f", sel: -1, h: 0, wake: 7, drag: false, pos: [], but: -1}; for (var z = 0; z < 12; z++) st.pos.push({a: 0, f: 0});
    var sl = k.slider("Date (millions d'années, 0 = aujourd'hui)", -7.2, 0, 0.02, -7, "Ma", function(v){ stop(); st.T = -v; st.sel = -1; });
    var sg = k.seg("Sous les crânes", [["f", "Frise des espèces"], ["v", "Volume crânien"]], "f", function(v){ stop(); st.vue = v; });
    var demo = D.demo(k, start), ro = k.readouts(["Espèces à cette date", "Plus petit volume crânien", "Plus grand volume crânien", "Tendance du genre Homo"]), nt = D.note(k);
    /* droite de tendance (moindres carrés) sur les sept espèces du genre Homo */
    var reg = (function(){ var L = E.filter(function(e){ return e.g === 2; }), n = L.length, mx = 0, my = 0, a = 0, b = 0; L.forEach(function(e){ mx += e.t / n; my += e.v / n; }); L.forEach(function(e){ a += (e.t - mx) * (e.v - my); b += (e.t - mx) * (e.t - mx); }); return {p: a / b, o: my - a / b * mx}; })();
    var PT = D.fx(Math.round(-reg.p / 10) * 10, 0);
    function stop(){ demo.stop(); st.but = -1; }
    function pose(T){ st.T = T; sl.set(-T); }
    function start(){ st.sel = -1; st.vue = "f"; sg.set("f"); st.pos.forEach(function(q){ q.a = 0; q.f = 0; }); drive(0); }
    function la(e, T){ return T <= e.d + 1e-6 && T >= e.f - 1e-6; }
    /* ---- démo : la date se déduit du temps t ---- */
    function drive(t){ var P = [[0, 7], [3.9, 7], [5.2, 3.5], [7.4, 3.5], [8.8, 1.8], [12.2, 1.8], [13.6, 0.3], [17, 0.3], [17.8, 0.06], [21, 0.06], [21.7, 0], [99, 0]], i = 0; while (t >= P[i + 1][0]) i++;
      pose(D.lerp(P[i][1], P[i + 1][1], D.ease(D.u(t, P[i][0], P[i + 1][0])))); var v = t >= 24.2 ? "v" : "f"; if (v !== st.vue){ st.vue = v; sg.set(v); } }
    function titre(t){ return D.titre(t, [[0, "Une file qui mène à nous ?", ["12 espèces de la lignée humaine, en 7 millions d'années", "12 espèces, 7 millions d'années"]],
      [1.6, [["Il y a 7 Ma : ≈ 360 cm³", D.OTX]], ["volume crânien presque 4 fois plus petit que le nôtre", "presque 4 fois moins que nous"]],
      [5.2, [["Il y a 3,5 Ma : ≈ 450 cm³", D.OTX]], ["A. afarensis marchait debout, avec un petit cerveau", "marche debout, avec un petit cerveau"]],
      [8.8, [["Il y a 1,8 Ma : 3 espèces à la fois", D.GREEN]], ["un buisson d'espèces, pas une file"]],
      [13.6, [["Il y a 300 000 ans : 5 espèces", D.GREEN]], ["toutes du genre Homo, de ≈ 560 à ≈ 1 500 cm³", "genre Homo, de ≈ 560 à ≈ 1 500 cm³"]],
      [17.8, "Pas toujours plus grand", ["il y a 60 000 ans, H. floresiensis : ≈ 420 cm³", "H. floresiensis, 60 000 ans : ≈ 420 cm³"]],
      [21.7, "Aujourd'hui : une seule espèce", ["H. sapiens, ≈ 1 350 cm³ ; les autres sont éteintes", "H. sapiens : ≈ 1 350 cm³"]],
      [24.2, [["Homo : ≈ + 200 cm³ par Ma", D.RED]], ["en moyenne seulement : des espèces s'en écartent", "en moyenne : des espèces s'en écartent"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var P = V.pt(q), h = -1; if (type !== "move") st.wake = 7; E.forEach(function(e, i){ if (D.inBox((G.zone || [])[i], P)) h = i; if (st.pos[i].a > 0.5 && D.inBox((G.cel || [])[i], P)) h = i; });
      var ax = st.vue === "f" && P.y > G.y0 && P.y < 612, pr = ax && (Math.abs(P.x - G.X(st.T)) < 14 || P.y > G.ya - 6);
      if (type === "move"){ c.cv.style.cursor = pr ? "ew-resize" : h >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (pr){ stop(); st.drag = true; st.sel = -1; } else if (h >= 0){ stop(); st.sel = h; if (!la(E[h], st.T)) st.but = Math.round(D.clamp(E[h].t, E[h].f, E[h].d) * 50) / 50; } else if (ax){ stop(); st.drag = true; st.sel = -1; } }
      if ((type === "drag" || type === "down") && st.drag) pose(Math.round(D.clamp(G.ix(P.x), 0, 7.2) * 50) / 50); if (type === "up") st.drag = false; k.redraw(); });
    function place(W){ /* cases des crânes présents, tous à la même échelle */
      var L = [], i, y0 = 90, hA = 260, n; for (i = 0; i < 12; i++) if (la(E[i], st.T)) L.push(i); n = L.length; var cote = n === 1 && W >= 440, nr = n > 4 || n === 4 && W < 440 ? 2 : 1, nc = Math.ceil(n / nr), hr = (hA - 14) / nr, ht = 0, bs = 0, s, out = {L: L, C: {}, cote: cote, omb: n > 0 && n <= 2 && L[0] !== 9 && L[1] !== 9};
      L.forEach(function(j){ ht = Math.max(ht, FORME[j][1] + 0.9 * FORME[j][9]); bs = Math.max(bs, bascrane(j)); }); if (out.omb) ht = 12.4;
      var tx = cote ? 8 : nr > 1 ? 36 : 40; s = Math.min((hr - tx - 6) / (ht + bs), (cote ? 270 : (W - 28) / Math.max(1, nc) - 6) / 23.2); out.s = s;
      L.forEach(function(j, q){ var r = Math.floor(q / nc), nq = r === nr - 1 ? n - nc * (nr - 1) : nc, cw = (W - 24) / nq, x = cote ? W * 0.34 : 12 + cw * (q - r * nc + 0.5), yy = y0 + 7 + r * hr; out.C[j] = {x: x - s * 0.8, y: yy + 3 + (hr - tx - 6 - s * (ht + bs)) / 2 + s * ht, xt: x, yt: yy + hr - 35, w: cote ? 260 : cw - 6, box: [x - (cote ? 140 : cw / 2) + 2, yy, x + (cote ? 140 : cw / 2) - 2, yy + hr - 2]}; }); return out; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, T = st.T, M = place(W), L = M.L, n = L.length, i, vo = L.map(function(j){ return E[j].v; }), mn = Math.min.apply(null, vo), mx = Math.max.apply(null, vo), da = quand(T);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else { var hd = T < 0.005 ? "Aujourd'hui" : "Il y a " + da, ns = L.map(function(j){ return E[j].c; }).join(", "); D.head(ctx, W, n ? [[hd + " : "], [n + " espèce" + (n > 1 ? "s" : ""), n > 1 ? D.GREEN : D.INK]] : [[hd + " : aucune espèce"]], n > 1 ? [ns, "de ≈ " + D.fx(mn, 0) + " à ≈ " + D.fx(mx, 0) + " cm³"] : n ? [E[L[0]].n + ", volume crânien ≈ " + D.fx(mn, 0) + " cm³", E[L[0]].c + " : ≈ " + D.fx(mn, 0) + " cm³"] : ["aucun fossile de la liste : les archives sont incomplètes", "les archives fossiles sont incomplètes"]); }
      /* ---- crânes présents à cette date ---- */
      var y0 = 90, hA = 260; D.card(ctx, 10, y0, W - 20, hA); G.cel = [];
      ctx.save(); D.rr(ctx, 10, y0, W - 20, hA, 12); ctx.clip();
      for (i = 0; i < 12; i++){ var q = st.pos[i]; if (q.a <= 0.01 || q.x === undefined) continue; var pr = M.C[i]; if (pr && M.omb){ ctx.save(); ctx.globalAlpha = 0.75 * q.a; D.raw(ctx, function(){ crane(ctx, q.x, q.y, q.s, 9, {trait: dk ? "#7fb2ee" : D.BLUE}); }); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = q.a; D.raw(ctx, function(){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= dk ? 0.3 : 0.16; ctx.beginPath(); ctx.ellipse(q.x + q.s, q.y + q.s * (bascrane(i) + 0.35), q.s * 8.2, q.s * 0.7, 0, 0, 6.2832); ctx.fillStyle = "#0f1b2d"; ctx.fill(); ctx.restore(); }); crane(ctx, q.x, q.y, q.s, i, {plein: D.ease(q.f), dk: dk}); }); ctx.restore(); }
      ctx.restore();
      L.forEach(function(j){ var C = M.C[j], e = E[j], a = D.u(st.pos[j].a, 0.55, 1); G.cel[j] = C.box; if (j === st.sel){ ctx.strokeStyle = D.GREEN; ctx.lineWidth = 1.8; D.rr(ctx, C.box[0], C.box[1] + 1, C.box[2] - C.box[0], C.box[3] - C.box[1] - 2, 9); ctx.stroke(); } if (a <= 0) return; ctx.save(); ctx.globalAlpha = a;
        if (M.cote){ var xx = W * 0.66, wx = W - 24 - xx; D.fit(ctx, [e.n, e.c], xx, y0 + 74, wx, {s: 16, w: 800, a: "left"}); D.T(ctx, "≈ " + D.fx(e.v, 0) + " cm³", xx, y0 + 104, {s: 25, w: 800, c: D.OTX, a: "left"}); D.fit(ctx, e.f > 0 ? ["de " + ma(e.d) + " à " + ma(e.f) + " Ma"] : ["depuis ≈ 300 000 ans"], xx, y0 + 134, wx, {s: 13.5, w: 700, c: D.MUT, a: "left"}); if (M.omb){ D.line(ctx, [[xx, y0 + 168], [xx + 26, y0 + 168]], D.BLUE, 1.8, [5, 4]); D.T(ctx, "notre crâne", xx + 33, y0 + 168, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); } }
        else { D.fit(ctx, [e.n, e.c, e.k], C.xt, C.yt + 8, C.w, {s: 14, w: 800}); D.T(ctx, "≈ " + D.fx(e.v, 0) + " cm³", C.xt, C.yt + 25, {s: 14.5, w: 800, c: D.OTX}); } ctx.restore(); });
      if (M.omb && !M.cote && n && st.pos[L[0]].a > 0.6) { D.line(ctx, [[22, y0 + 17], [44, y0 + 17]], D.BLUE, 1.8, [5, 4]); D.T(ctx, "nous", 50, y0 + 17, {s: 13, w: 800, c: D.BLUE, a: "left"}); }
      if (!n){ D.raw(ctx, function(){ crane(ctx, W / 2 - 8, y0 + 100, 8, 1, {trait: dk ? "#7f93b5" : "#9aa9bd"}); }); D.T(ctx, "?", W / 2 - 14, y0 + 74, {s: 40, w: 800, c: D.MUT}); D.T(ctx, "pas de fossile de la liste à cette date", W / 2, y0 + hA - 24, {s: 14, w: 700, c: D.MUT}); }
      /* ---- carte du bas ---- */
      var yc = y0 + hA + 8, X; D.card(ctx, 10, yc, W - 20, 610 - yc); G.zone = []; G.y0 = yc;
      if (st.vue === "f"){
        var Lx = 24, Rx = W - (mob ? 127 : 130), ya = 610 - 30, r0 = yc + 27, hr = (ya - r0 - 3) / 12; X = G.X = function(v){ return Lx + (X0 - v) / X0 * (Rx - Lx); }; G.ix = function(p){ return X0 - (p - Lx) / (Rx - Lx) * X0; }; G.ya = ya; var Y = function(r){ return r0 + (r + 0.5) * hr; };
        D.fit(ctx, ["une barre = une espèce, d'après ses fossiles", "une barre = une espèce"], 22, yc + 16, W - 150, {s: 13.2, w: 800, a: "left"}); D.T(ctx, da, W - 22, yc + 16, {s: 14, w: 800, c: D.GREEN, a: "right"});
        D.raw(ctx, function(){ for (i = 0; i <= 7; i++) D.line(ctx, [[X(i), r0], [X(i), ya]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.07)", 1); D.line(ctx, [[Lx, ya], [Rx + 4, ya]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); for (i = 0; i <= 7; i++) D.T(ctx, i === 0 ? "0" : i === 7 ? "7 Ma" : i, X(i), ya + 17, {s: 12.2, w: 600, c: D.MUT});
        /* ramifications supposées : pointillés entre ancêtres communs non identifiés */
        ctx.save(); D.rr(ctx, 10, yc, Math.max(0, X(T) - 10), 610 - yc, 0); ctx.clip(); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#86a0c8" : "#7f91a8"; ctx.lineWidth = 1.8; ctx.setLineDash([3.5, 3]); function br(a, b){ var x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]), dx = Math.min(26, (x2 - x1) * 0.6); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(x1 + dx * 0.2, y2, x1 + dx * 0.4, y2, x1 + dx, y2); ctx.lineTo(x2, y2); ctx.stroke(); }
          NOEUD.forEach(function(z){ z[2].forEach(function(e){ br(z, e < 0 ? NOEUD[-e] : [E[e].d, e]); }); }); }); ctx.restore();
        var LB = []; for (i = 0; i < 12; i++){ var e = E[i]; if (T > e.d + 1e-6) continue; var viv = la(e, T), x1 = X(e.d), x2 = Math.max(x1 + 5, X(Math.max(T, e.f))), y = Y(i), col = e.g === 2 ? D.BLUE : e.g === 1 ? "#a8642a" : "#74849a", hb = Math.min(11, hr - 5); ctx.save(); ctx.globalAlpha = viv ? 1 : 0.62;
          D.raw(ctx, function(){ var cn = D.nt(ctx, col); D.rr(ctx, x1, y - hb / 2, x2 - x1, hb, 4); ctx.fillStyle = D.lin(ctx, 0, y - hb / 2, 0, y + hb / 2, [[0, D.shade(cn, 0.22)], [1, D.shade(cn, -0.12)]]); ctx.fill(); }); ctx.restore(); if (i === st.sel){ ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2; D.rr(ctx, x1 - 2.5, y - hb / 2 - 2.5, x2 - x1 + 5, hb + 5, 6); ctx.stroke(); }
          var tl = e.c, wl = D.tw(ctx, tl, 12.6, 800), xl = x2 + 8 + (viv && T > e.f ? 4 : 0); LB.push([tl, xl, y, viv]); G.zone[i] = [x1 - 4, y - hr / 2, xl + wl + 4, y + hr / 2]; }
        D.line(ctx, [[X(T), r0 - 1], [X(T), ya]], D.GREEN, 2); LB.forEach(function(q){ D.T(ctx, q[0], q[1], q[2] + 0.5, {s: 12.6, w: q[3] ? 800 : 700, c: q[3] ? D.INK : D.MUT, a: "left", halo: true, hw: 5}); }); D.dot(ctx, X(T), ya, D.GREEN, 7); if (!on) D.appel(ctx, X(T), ya, 9, D.GREEN, st.h); }
      else { var a = D.plot(ctx, {L: 56, R: W - 30, T: yc + 32, B: 610 - 30, x0: X0, x1: 0, y0: 200, y1: 1650, xt: [0, 1, 2, 3, 4, 5, 6, 7].map(function(v){ return [v, v === 7 ? "7 Ma" : v]; }), yt: [500, 1000, 1500].map(function(v){ return [v, D.fx(v, 0)]; })}); X = a.X; D.T(ctx, "volume crânien (cm³)", 22, yc + 16, {s: 13.2, w: 800, a: "left"}); D.seg(ctx, [["● Homo", D.BLUE], ["  ● autres", "#74849a"]], W - 22, yc + 16, 13, "right");
        D.line(ctx, [[X(2.3), a.Y(reg.o + reg.p * 2.3)], [X(0), a.Y(reg.o)]], D.RED, 2.4, [6, 4]); D.T(ctx, mob ? "genre Homo :" : "genre Homo, en moyenne :", a.L + 12, a.T + 12, {s: 13, w: 700, c: D.RED, a: "left"}); D.T(ctx, "≈ + " + PT + " cm³ par Ma", a.L + 12, a.T + 31, {s: 15.5, w: 800, c: D.RED, a: "left"});
        E.forEach(function(e, j){ var x = X(e.t), y = a.Y(e.v), col = e.g === 2 ? D.BLUE : "#74849a"; D.raw(ctx, function(){ D.disc(ctx, x, y, 7.2, D.N && dk ? D.N.card : "#ffffff"); D.disc(ctx, x, y, 5.6, D.nt(ctx, col)); }); if (j === st.sel){ ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(x, y, 9.5, 0, 6.2832); ctx.stroke(); } G.zone[j] = [x - 12, y - 11, x + 12, y + 11];
          if (e.g === 2 || j === st.sel) D.T(ctx, mob ? e.k : e.c, x - 11, y + (j === 6 ? -3 : 0), {s: 12.6, w: 800, c: e.g === 2 ? D.BLUE : D.MUT, a: "right", halo: true}); }); }
      V.end();
      var q8 = on && t < 24.2; ro.set(0, on && t < 1.6 ? "?" : String(n)); ro.set(1, on && t < 1.6 ? "?" : n ? "≈ " + D.fx(mn, 0) + " cm³" : "—"); ro.set(2, on && t < 1.6 ? "?" : n ? "≈ " + D.fx(mx, 0) + " cm³" : "—"); ro.set(3, q8 ? "?" : "≈ + " + PT + " cm³/Ma");
      var s1 = st.sel >= 0 ? E[st.sel] : null, src = " Volumes : moyennes arrondies. Formes des crânes simplifiées.";
      if (s1) nt("<b>" + s1.n + "</b> : volume crânien moyen ≈ " + D.fx(s1.v, 0) + " cm³ ; fossiles datés d'environ " + (s1.f > 0 ? ma(s1.d) + " à " + ma(s1.f) + " Ma" : "300 000 ans jusqu'à aujourd'hui") + ". " + s1.x + src, "ok");
      else if (st.vue === "v") nt("Un point par espèce. La droite résume les sept espèces du genre Homo : ≈ + " + PT + " cm³ par million d'années. H. floresiensis et H. naledi, récentes, sont loin en dessous : une moyenne n'est pas une loi." + src);
      else nt((n > 1 ? "À cette date, " + n + " espèces de la liste vivaient à la même époque (pas forcément au même endroit)." : n ? "À cette date, une seule espèce de la liste est connue." : "Aucune espèce de la liste n'est connue à cette date.") + " Pointillés de la frise : parentés supposées, encore discutées ; chaque embranchement est un ancêtre commun non identifié." + src); }
    function anime(dt){ var W = Math.min(600, Math.max(335, c.W)), M = place(W); st.pos.forEach(function(q, i){ var C = M.C[i], e = Math.min(1, dt * 7); if (C){ if (q.a < 0.02 || q.x === undefined || Math.abs(q.x) > 2000){ q.x = C.x; q.y = C.y; q.s = M.s; q.f = 0; } q.x += (C.x - q.x) * e; q.y += (C.y - q.y) * e; q.s += (M.s - q.s) * e; q.a = Math.min(1, q.a + dt * 3.2); q.f = Math.min(1, q.f + dt * 1.1); } else { q.a = Math.max(0, q.a - dt * 5); } }); }
    start(); anime(0.3); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.h += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.but >= 0){ var d = st.but - st.T; st.wake = 3; if (Math.abs(d) < 0.02){ pose(st.but); st.but = -1; } else pose(st.T + d * Math.min(1, dt * 6)); }
      anime(dt); if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 b6-c08-hominisation> */

/* ---------- Horloge de la Terre ---------- */
var EV = [["Formation de la Terre", 4.54], ["Premiers océans (≈)", 4.3], ["Premières traces de vie", 3.5], ["Photosynthèse (O₂)", 2.7], ["Oxygène dans l'atmosphère", 2.4], ["Premiers eucaryotes", 1.8], ["Animaux pluricellulaires", 0.57], ["Explosion cambrienne", 0.54], ["Plantes terrestres", 0.47], ["Vertébrés terrestres", 0.37], ["Premiers dinosaures", 0.23], ["Fin des dinosaures non aviens", 0.066], ["Genre Homo", 0.0028], ["Homo sapiens", 0.0003]];
SFA.sim({
  id: "b6-c08-horloge", ch: "c08", tag: "Échelle",
  titre: "L'histoire de la Terre ramenée à une année",
  resume: "4,54 milliards d'années en 365 jours : à quelle date apparaissent les eucaryotes, les dinosaures, l'espèce humaine ?",
  but: "Fais glisser le curseur pour remonter dans le temps : l'aiguille tourne sur le calendrier de l'année terrestre et les événements déjà survenus s'allument. Compare l'horloge annuelle (échelle linéaire, où presque tout est écrasé en fin d'année) et la frise logarithmique (où chaque événement est lisible). Touche un événement pour le lire.",
  aRetenir: "Sur une échelle linéaire ramenée à une année, la vie existe depuis le printemps, mais les animaux pluricellulaires n'apparaissent que vers la mi-novembre, les dinosaures vers la mi-décembre et Homo sapiens environ une demi-heure avant la fin de l'année. L'histoire de la vie est surtout une histoire de micro-organismes. Les dates sont des ordres de grandeur, parfois discutées.",
  piege: "Les dates anciennes sont incertaines (les premiers océans, les premières traces de vie : certains indices sont encore débattus). Et une échelle de temps réduite à une année ne dit pas que l'évolution est « allée vers » l'espèce humaine : elle n'a pas de but.",
  build: function(k, S){
    var c = k.canvas(window.innerWidth < 760 ? 610 : 480), P = S.draw.palette, pick = -1, hit = [];
    var sc = k.seg("Échelle du temps", [["l", "Horloge annuelle"], ["g", "Frise logarithmique"]], "l");
    var ag = k.slider("Il y a…", 0, 4.54, 0.01, 0, "Ga");
    var ro = k.readouts(["Date dans l'année terrestre", "Événements déjà survenus"]);
    var note = k.note("", "");
    var MON = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    var MS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
    function dateOf(a){ var d = Math.min(365 - 1e-6, (4.54 - a) / 4.54 * 365), day = Math.floor(d), m = 0; while (m < 11 && day >= ML[m]){ day -= ML[m]; m++; } var hh = (d - Math.floor(d)) * 24, h = Math.floor(hh), mn = Math.floor((hh - h) * 60); return (day + 1) + " " + MON[m] + (a < 0.02 ? ", " + h + " h " + (mn < 10 ? "0" : "") + mn : ""); }
    c.pointer(function(t, p){ if (t !== "down") return; var b = -1, bd = 22 * 22; hit.forEach(function(q){ var d = Math.pow(q.x - p.x, 2) + Math.pow(q.y - p.y, 2); if (d < bd){ bd = d; b = q.i; } }); pick = b; k.redraw(); });
    var COL = ["#8a95a3", "#2f7fd1", "#24775a", "#24775a", "#0e7f96", "#6236c4", "#c26a0c", "#c26a0c", "#24775a", "#c26a0c", "#c0321d", "#c0321d", "#1f4b9e", "#1f4b9e"];
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, a0 = ag.value, past = 0; hit = [];
      var n = EV.length;
      if (sc.value === "l"){
        var R = Math.min(W * 0.28, 112), cx = W / 2, cy = R + 44, r0 = R - 20, i, mo = 0, ang0 = -Math.PI / 2;
        function A(a){ return ang0 + (4.54 - a) / 4.54 * 2 * Math.PI; }
        /* anneau des mois */
        var acc = 0; for (i = 0; i < 12; i++){
          var a1 = ang0 + acc / 365 * 2 * Math.PI, a2 = ang0 + (acc + ML[i]) / 365 * 2 * Math.PI; acc += ML[i];
          ctx.beginPath(); ctx.arc(cx, cy, R, a1, a2); ctx.arc(cx, cy, r0, a2, a1, true); ctx.closePath();
          ctx.fillStyle = i % 2 ? "#eef2f7" : "#e3e9f1"; ctx.fill();
          var am = (a1 + a2) / 2; S.draw.text(c, MS[i], cx + Math.cos(am) * (R - 10), cy + Math.sin(am) * (R - 10), {size: 11, color: "#5f6b7a"});
        }
        /* portion écoulée */
        var ae = A(a0); ctx.beginPath(); ctx.arc(cx, cy, R, ang0, ae); ctx.arc(cx, cy, r0, ae, ang0, true); ctx.closePath(); ctx.fillStyle = S.draw.tint(P.green, 0.28); ctx.fill();
        ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.strokeStyle = "#b8c2cf"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, r0, 0, 6.2832); ctx.stroke();
        S.draw.text(c, "1ᵉʳ janvier", cx, cy - R - 32, {size: 10.5, color: P.grey});
        /* événements numérotés (un rayon alterné pour les dates voisines) */
        var angs = EV.map(function(e){ return A(e[1]); }), pl = angs.slice(), gap = 0.2;
        for (i = n - 2; i >= 0; i--){ if (pl[i] > pl[i + 1] - gap) pl[i] = pl[i + 1] - gap; }
        EV.forEach(function(e, j){
          var happened = e[1] >= a0 - 1e-9; if (happened) past++;
          var rr = j === 0 ? r0 - 14 : R + 17; if (j === 0) pl[j] = angs[j]; var x = cx + Math.cos(pl[j]) * rr, y = cy + Math.sin(pl[j]) * rr, xr = cx + Math.cos(angs[j]) * r0, yr = cy + Math.sin(angs[j]) * r0;
          S.draw.line(c, xr, yr, cx + Math.cos(pl[j]) * (R + 8), cy + Math.sin(pl[j]) * (R + 8), happened ? COL[j] : "#c3cbd5", 1.2);
          S.draw.dot(c, xr, yr, 3, happened ? COL[j] : "#c3cbd5");
          ctx.beginPath(); ctx.arc(x, y, 9, 0, 6.2832); ctx.fillStyle = happened ? COL[j] : "#d3dae3"; ctx.fill(); if (pick === j){ ctx.lineWidth = 2.5; ctx.strokeStyle = P.ink; ctx.stroke(); }
          S.draw.text(c, String(j + 1), x, y + 0.5, {size: 10, color: "#fff"}); hit.push({x: x, y: y, i: j});
        });
        /* aiguille */
        S.draw.line(c, cx, cy, cx + Math.cos(ae) * (R + 2), cy + Math.sin(ae) * (R + 2), P.red, 2.4);
        S.draw.dot(c, cx, cy, 5, P.red);
        S.draw.text(c, a0 < 0.001 ? "aujourd'hui" : S.fmt(a0, 2) + " Ga", cx, cy + 22, {size: 12, color: P.ink});
        /* liste */
        var ly = cy + R + 28, col2 = W >= 440, rh = 19, half = col2 ? Math.ceil(n / 2) : n;
        EV.forEach(function(e, j){
          var happened = e[1] >= a0 - 1e-9, cc = col2 ? Math.floor(j / half) : 0, rr2 = col2 ? j % half : j, x = 8 + cc * (W / 2), y = ly + rr2 * rh;
          if (pick === j){ ctx.fillStyle = "rgba(15,27,45,.07)"; S.draw.rrect(c, x - 4, y - 9, W / (col2 ? 2 : 1) - 10, rh - 1, 5); ctx.fill(); }
          ctx.beginPath(); ctx.arc(x + 7, y, 7, 0, 6.2832); ctx.fillStyle = happened ? COL[j] : "#d3dae3"; ctx.fill();
          S.draw.text(c, String(j + 1), x + 7, y + 0.5, {size: 9, color: "#fff"});
          S.draw.text(c, e[0].replace(" non aviens", ""), x + 19, y, {align: "left", size: 11, color: happened ? P.ink : "#a0aab6", weight: happened ? 700 : 600});
          if (col2 || pick === j) S.draw.text(c, dateOf(e[1]).replace(/, .*/, ""), x + W / (col2 ? 2 : 1) - 18, y, {align: "right", size: 10.5, color: happened ? P.grey : "#b5bdc8", weight: 600});
        });
        c.canvas && (c.canvas.style.height = "");
      } else {
        var lx = 8, L = W - 14, w = L - lx, rh2 = 24, top = 52, i2, lo = Math.log10(0.0002), hi = Math.log10(4.54);
        function pos(a){ return lx + (hi - Math.log10(Math.max(a, 0.0002))) / (hi - lo) * w; }
        [4, 3, 2, 1, 0.1, 0.01, 0.001].forEach(function(g){ var x = pos(g); S.draw.line(c, x, top - 12, x, top + n * rh2 - 8, "#e6eaf0", 1); S.draw.text(c, g >= 1 ? g + " Ga" : g === 0.1 ? "100 Ma" : g === 0.01 ? "10 Ma" : "1 Ma", x, top - 22, {size: 10, color: P.grey}); });
        EV.forEach(function(e, j){
          var y = top + j * rh2, happened = e[1] >= a0 - 1e-9; if (happened) past++;
          var x = pos(e[1]);
          S.draw.dot(c, x, y, pick === j ? 8 : 6, happened ? COL[j] : "#c3cbd5"); hit.push({x: x, y: y, i: j});
          var left = x > W * 0.55; S.draw.text(c, e[0], left ? x - 12 : x + 12, y, {align: left ? "right" : "left", size: 11, color: happened ? P.ink : "#a0aab6", weight: 700});
        });
        var xc = pos(Math.max(a0, 0.0002)); S.draw.line(c, xc, top - 12, xc, top + n * rh2 - 8, P.green, 2, [5, 3]);
        S.draw.text(c, "← il y a longtemps          échelle logarithmique          récent →", W / 2, top + n * rh2 + 14, {size: 11, color: P.grey});
      }
      if (pick >= 0){ var e0 = EV[pick]; S.draw.label(c, e0[0] + " : " + dateOf(e0[1]), W / 2, c.H - 14, {color: P.acc, size: 12}); }
      ro.set(0, dateOf(a0)); ro.set(1, past + " sur " + n);
      note.set(sc.value === "l" ? "Horloge annuelle : la vie apparaît au printemps, les dinosaures en décembre, Homo sapiens quelques minutes avant minuit le 31 décembre. Touche un numéro pour lire sa date." : "Échelle logarithmique : chaque événement est lisible, mais les intervalles de temps ne sont plus proportionnels : ne compare pas les distances.", "");
    });
  }
});

})();
