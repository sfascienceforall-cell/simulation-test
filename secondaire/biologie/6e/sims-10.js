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
/* Chapitre 10 · Écosystèmes, cycles biogéochimiques et enjeux globaux */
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

/* <v8 b6-c10-chaine> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : de l'herbe à la buse, l'énergie d'un maillon est un paquet de 100 points dont quelques-uns seulement passent au suivant ; un polluant persistant, lui, passe et se concentre */
var NOM = ["herbe", "criquet", "grenouille", "couleuvre", "buse"], LE = ["l'herbe", "le criquet", "la grenouille", "la couleuvre", "la buse"], DE = ["de l'herbe", "du criquet", "de la grenouille", "de la couleuvre", "de la buse"], OR = "#a86a00";
function rnd(i){ var s = Math.sin(i * 77.3 + 2.1) * 35178.2371; return s - Math.floor(s); }
/* trois chiffres significatifs au plus, sans zéro inutile */
function nb(v){ return v >= 100 ? D.fx(v, 0) : v >= 10 ? D.nz(v, 1) : v >= 1 ? D.nz(v, 2) : v >= 0.1 ? D.nz(v, 3) : D.nz(v, 4); }
function sig(v){ return D.nz(v, Math.max(0, 2 - Math.floor(Math.log10(v) + 1e-9))); }   /* trois chiffres significatifs */
function nc(v){ return v >= 100 ? D.fx(v, 0) : v >= 10 ? D.nz(v, 1) : v >= 1 ? D.nz(v, 2) : v >= 0.1 ? D.nz(v, 3) : D.nz(v, 4); }
/* ---------- les organismes : pieds en (0, 0), tournés vers la gauche (vers ce qu'ils mangent) ---------- */
var PA = {}; function P(d){ return PA[d] || (PA[d] = new Path2D(d)); }
function rempli(ctx, d, f, bord){ ctx.fillStyle = f; ctx.fill(P(d)); if (bord){ ctx.strokeStyle = bord; ctx.lineWidth = 1; ctx.lineJoin = "round"; ctx.stroke(P(d)); } }
function trait(ctx, d, col, w){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(P(d)); }
function oeil(ctx, x, y, r, iris, fente){ D.disc(ctx, x, y, r + 0.9, "rgba(20,16,10,.8)"); D.disc(ctx, x, y, r, iris); ctx.fillStyle = "#14110c"; ctx.beginPath(); ctx.ellipse(x, y, fente ? r * 0.72 : r * 0.55, fente ? r * 0.36 : r * 0.55, 0, 0, 6.2832); ctx.fill(); D.disc(ctx, x - r * 0.35, y - r * 0.4, r * 0.24, "rgba(255,255,255,.95)"); }
function herbe(ctx, T){ var i; for (i = 0; i < 17; i++){ var q = (i - 8) / 8, o = [0, 5, 2, 7, 3, 6, 1, 4][i % 8], h = 62 + 40 * rnd(i + 3) - 16 * Math.abs(q), x0 = q * 34 + (rnd(i) - 0.5) * 8, sw = Math.sin(T * 1.1 + i * 0.6) * 3, xe = x0 + q * 30 + (rnd(i + 9) - 0.5) * 20 + sw, w = 3.4 + 1.6 * rnd(i + 20), c = ["#3f8f45", "#59a94f", "#2f7a3e", "#76bb5b"][o % 4];
    ctx.fillStyle = D.lin(ctx, 0, 0, 0, -h, [[0, D.shade(c, -0.3)], [0.5, c], [1, D.shade(c, 0.25)]]); ctx.beginPath(); ctx.moveTo(x0 - w / 2, 0); ctx.quadraticCurveTo(x0 - w / 2 + q * 4, -h * 0.62, xe, -h); ctx.quadraticCurveTo(x0 + w / 2 + q * 5, -h * 0.55, x0 + w / 2, 0); ctx.closePath(); ctx.fill(); }
  [[-16, 108], [8, 120], [26, 100]].forEach(function(q, j){ var sw = Math.sin(T * 1.1 + j) * 4, xt = q[0] * 1.5 + sw; ctx.strokeStyle = "#8aa25a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(q[0] * 0.6, 0); ctx.quadraticCurveTo(q[0] * 0.8, -q[1] * 0.6, xt, -q[1]); ctx.stroke(); for (i = 0; i < 9; i++){ var y = -q[1] + i * 3.6 - 6, s = i % 2 ? 1 : -1; ctx.fillStyle = i % 3 ? "#c9b26a" : "#b39a50"; ctx.beginPath(); ctx.ellipse(xt - (i * 0.045) * q[0] * 0.4 + s * 2.6, y, 1.9, 4, s * 0.5, 0, 6.2832); ctx.fill(); } }); }
function criquet(ctx, T){ var g = "#7ea13f", v = Math.sin(T * 2.1) * 2.5;
  trait(ctx, "M-18 -24 L-26 -11 L-17 0 L-11 0", "#5d6f2c", 3); trait(ctx, "M-36 -24 L-47 -12 L-52 0 L-59 0", "#5d6f2c", 3);
  rempli(ctx, "M-26 -40 C4 -46 44 -36 72 -19 C56 -13 14 -13 -24 -19 Z", D.lin(ctx, 0, -44, 0, -13, [[0, "#a9b85a"], [1, "#6c7d30"]]), "rgba(50,60,20,.45)");
  [4, 18, 32, 45, 56].forEach(function(x, i){ trait(ctx, "M" + x + " " + (-15 + i * 0.2) + " Q" + (x + 4) + " -22 " + (x + 2) + " -30", "rgba(60,70,25,.35)", 1); });
  rempli(ctx, "M-20 -47 C8 -58 54 -45 86 -22 C54 -23 14 -27 -18 -31 Z", D.lin(ctx, 0, -54, 0, -22, [[0, "#c5b277"], [1, "#8f7a42"]]), "rgba(80,60,25,.5)"); trait(ctx, "M-14 -40 C16 -46 50 -38 78 -24", "rgba(90,70,30,.55)", 1.1); trait(ctx, "M-12 -35 C14 -39 40 -34 62 -27", "rgba(90,70,30,.4)", 1); trait(ctx, "M6 -48 L12 -28 M24 -47 L30 -27 M42 -43 L46 -26", "rgba(90,70,30,.3)", 0.9);
  rempli(ctx, "M-45 -49 C-37 -57 -20 -56 -11 -47 C-9 -38 -11 -28 -15 -22 C-25 -18 -38 -19 -44 -25 Z", D.lin(ctx, 0, -56, 0, -19, [[0, "#a7c45e"], [1, "#5f7d2c"]]), "rgba(45,60,18,.5)"); trait(ctx, "M-40 -40 C-32 -43 -22 -42 -13 -38", "rgba(50,70,20,.45)", 1.1);
  rempli(ctx, "M-43 -50 C-56 -55 -67 -45 -66 -31 C-65 -21 -55 -16 -44 -23 C-41 -32 -41 -42 -43 -50 Z", D.lin(ctx, -66, 0, -42, 0, [[0, "#b5cf6d"], [1, "#6f8f35"]]), "rgba(45,60,18,.5)"); trait(ctx, "M-64 -27 C-58 -25 -53 -24 -49 -25", "rgba(40,50,15,.6)", 1.3);
  ctx.fillStyle = "#3b2b1c"; ctx.beginPath(); ctx.ellipse(-54, -41, 4.6, 6, 0.2, 0, 6.2832); ctx.fill(); D.disc(ctx, -55.6, -43.4, 1.4, "rgba(255,255,255,.85)");
  ctx.strokeStyle = "#6b5a2a"; ctx.lineWidth = 1.7; [[-84, -78], [-74, -84]].forEach(function(q, i){ ctx.beginPath(); ctx.moveTo(-60 + i * 4, -49); ctx.quadraticCurveTo(-68 + i * 6, -68, q[0] + v * (i ? 1 : 0.6), q[1] + v * 0.5); ctx.stroke(); });
  trait(ctx, "M41 -66 L56 -3 L68 0", "#8a5a2a", 3.4); trait(ctx, "M45 -50 L50 -52 M48 -38 L53 -40 M51 -26 L56 -28 M53 -14 L58 -16", "#8a5a2a", 1.2); rempli(ctx, "M2 -22 C6 -38 26 -66 41 -71 C48 -68 45 -60 40 -54 C32 -42 22 -26 15 -18 C10 -14 2 -16 2 -22 Z", D.lin(ctx, 4, -50, 34, -30, [[0, "#b4cd63"], [1, "#66842f"]]), "rgba(45,60,18,.55)"); trait(ctx, "M10 -24 L36 -62 M12 -30 L18 -28 M18 -39 L24 -37 M25 -49 L30 -46", "rgba(45,60,18,.4)", 1); }
function grenouille(ctx, T){ var go = 1 + 0.05 * Math.sin(T * 3), B = "rgba(22,55,28,.5)";
  rempli(ctx, "M36 -6 C48 -8 62 -5 70 0 L22 0 Z", "#2f6f38"); 
  rempli(ctx, "M-59 -43 C-58 -58 -44 -67 -26 -66 C4 -64 42 -42 58 -14 C62 -4 46 0 14 -1 C-16 0 -38 -6 -44 -21 C-55 -25 -61 -34 -59 -43 Z", D.lin(ctx, 0, -66, 0, 0, [[0, "#7fbd57"], [0.55, "#4d9444"], [1, "#2f6f38"]]), B);
  ctx.save(); ctx.translate(-34, -18); ctx.scale(go, go); rempli(ctx, "M-22 -17 C-14 -6 0 -2 30 16 C8 18 -4 14 -9 0 C-16 -4 -22 -9 -22 -17 Z", D.lin(ctx, -20, -18, 10, 14, [[0, "#f2f0cf"], [1, "#d5dba4"]])); ctx.restore();
  [[-4, -50, 5, 3.2], [14, -41, 6, 3.6], [30, -29, 5, 3], [4, -36, 4, 2.6], [-16, -57, 3.6, 2.2], [42, -18, 4, 2.6]].forEach(function(q){ ctx.fillStyle = "rgba(28,70,34,.55)"; ctx.beginPath(); ctx.ellipse(q[0], q[1], q[2], q[3], 0.55, 0, 6.2832); ctx.fill(); }); trait(ctx, "M-24 -62 C6 -58 38 -38 54 -14", "rgba(200,232,140,.75)", 2.2);
  rempli(ctx, "M57 -9 C60 -32 34 -42 16 -26 C6 -16 8 -4 22 -3 C34 -2 48 -3 57 -9 Z", D.lin(ctx, 20, -36, 40, 0, [[0, "#74b551"], [1, "#34783c"]]), B); trait(ctx, "M22 -26 C28 -20 34 -17 42 -16 M36 -30 C40 -24 45 -21 51 -20", "rgba(28,70,34,.5)", 2.6);
  rempli(ctx, "M26 -8 C10 -9 -4 -5 -10 -1 L-15 0 L26 0 C34 -2 34 -7 26 -8 Z", D.lin(ctx, 0, -8, 0, 0, [[0, "#6bab4b"], [1, "#3a7f3d"]]), B);
  rempli(ctx, "M-30 -26 C-20 -28 -14 -20 -18 -11 C-20 -5 -22 -2 -20 0 L-41 0 C-37 -3 -31 -4 -30 -8 C-30 -14 -34 -20 -30 -26 Z", D.lin(ctx, -36, -20, -16, -4, [[0, "#7cba55"], [1, "#3a7f3d"]]), B); trait(ctx, "M-39 -1 L-46 0 M-35 -2 L-40 1", "#3a7f3d", 2.4);
  trait(ctx, "M-59 -40 C-48 -34 -36 -34 -22 -40", "rgba(20,45,22,.75)", 1.7); D.disc(ctx, -17, -47, 4.4, "rgba(110,85,40,.75)"); D.disc(ctx, -17, -47, 2.4, "rgba(150,120,70,.8)"); D.disc(ctx, -56, -47, 1, "#17301a");
  D.disc(ctx, -37, -63, 9.4, "#5fa04a"); oeil(ctx, -38.5, -64, 6.6, "#e2b23a", true); }
var SP = [[-66, -50], [-52, -57], [-38, -50], [-34, -34], [-36, -17], [-24, -7], [-6, -8], [8, -20], [24, -27], [38, -18], [46, -8], [60, -6], [74, -9], [90, -5]], SN = (function(){ var o = [], i, j; for (i = 0; i < SP.length - 1; i++){ var a = SP[Math.max(0, i - 1)], b = SP[i], c = SP[i + 1], d = SP[Math.min(SP.length - 1, i + 2)]; for (j = 0; j < 9; j++){ var u = j / 9, z = function(k){ return 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u); }; o.push([z(0), z(1)]); } } return o; })();
function couleuvre(ctx, T){ var n = SN.length, i, R = function(i){ var s = i / n; return s < 0.12 ? 5.4 + s * 14 : 7.1 + 1.6 * Math.sin((s - 0.12) / 0.5 * 1.57) - 8 * Math.pow(Math.max(0, s - 0.5) / 0.5, 1.5); }, hy = Math.sin(T * 1.4) * 1.6, Q = SN.map(function(q, i){ var k = Math.max(0, 1 - i / 22); return [q[0], q[1] + hy * k]; });
  for (i = n - 1; i >= 0; i--) D.disc(ctx, Q[i][0], Q[i][1], Math.max(1, R(i)) + 0.8, "#2f3a24"); for (i = n - 1; i >= 0; i--) D.disc(ctx, Q[i][0], Q[i][1], Math.max(0.8, R(i)), "#66774a"); for (i = n - 1; i >= 0; i--) D.disc(ctx, Q[i][0], Q[i][1] - R(i) * 0.26, Math.max(0.4, R(i) * 0.6), "#8a9c63"); for (i = n - 1; i >= 6; i--) D.disc(ctx, Q[i][0], Q[i][1] - R(i) * 0.46, Math.max(0.2, R(i) * 0.22), "rgba(225,235,185,.6)");
  for (i = 16; i < n - 8; i += 5){ var a = Math.atan2(Q[i + 1][1] - Q[i - 1][1], Q[i + 1][0] - Q[i - 1][0]), r = R(i); ctx.save(); ctx.translate(Q[i][0], Q[i][1]); ctx.rotate(a); ctx.fillStyle = "rgba(30,36,20,.72)"; ctx.beginPath(); ctx.ellipse(0, r * 0.35, 1.3, r * 0.5, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
  for (i = 10; i < 13; i++) D.disc(ctx, Q[i][0], Q[i][1], R(i) * 0.96, "#ecd268"); for (i = 13; i < 15; i++) D.disc(ctx, Q[i][0], Q[i][1], R(i), "#262c1c");
  ctx.save(); ctx.translate(-62, -51 + hy); ctx.rotate(-0.28); rempli(ctx, "M-15 1 C-13 -6 -4 -9 6 -8 C14 -7 16 3 10 7 C2 9 -11 8 -15 1 Z", D.lin(ctx, 0, -9, 0, 8, [[0, "#8a9c63"], [1, "#5b6b41"]]), "rgba(35,42,22,.7)"); trait(ctx, "M-14 3 C-6 5 2 5 9 3", "rgba(30,36,20,.75)", 1.2); oeil(ctx, -4, -3, 2.7, "#d9a13a"); var la = Math.max(0, Math.sin(T * 1.7)) ; if (la > 0.25){ ctx.strokeStyle = "#b3342c"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-15, 2.5); ctx.lineTo(-15 - 10 * la, 3.4); ctx.lineTo(-15 - 15 * la, 0.4); ctx.moveTo(-15 - 10 * la, 3.4); ctx.lineTo(-15 - 15 * la, 6.4); ctx.stroke(); } ctx.restore(); }
function buse(ctx, T){ var br = "#7a5230", bord = "rgba(50,30,15,.5)", i, inc = Math.sin(T * 0.8) * 0.05;
  rempli(ctx, "M-13 0 L-11 -33 L13 -35 L15 0 Z", D.lin(ctx, -13, 0, 15, 0, [[0, "#8d7355"], [0.35, "#b89c78"], [1, "#6b543b"]]), "rgba(60,45,30,.5)"); trait(ctx, "M-5 -30 L-6 -3 M4 -32 L5 -6 M10 -28 L10 -12", "rgba(70,50,30,.4)", 1.1); ctx.fillStyle = "#cdb491"; ctx.beginPath(); ctx.ellipse(1, -34, 12, 2.8, -0.08, 0, 6.2832); ctx.fill();
  rempli(ctx, "M16 -56 L46 -10 C41 -4 33 -3 28 -5 L6 -48 Z", D.lin(ctx, 10, -40, 40, -12, [[0, "#8a6440"], [1, "#6a4527"]]), bord); trait(ctx, "M16 -39 L25 -46 M21 -29 L31 -37 M26 -19 L37 -27 M30 -10 L42 -17", "rgba(45,28,14,.55)", 2.2);
  rempli(ctx, "M-32 -104 C-41 -82 -36 -52 -14 -38 C2 -30 20 -36 29 -54 C39 -78 31 -106 11 -118 C-5 -126 -26 -120 -32 -104 Z", D.lin(ctx, -38, 0, 30, 0, [[0, "#f3e6cc"], [0.45, "#d9bf97"], [1, br]]), bord);
  ctx.save(); ctx.clip(P("M-31 -104 C-40 -82 -35 -52 -13 -39 L6 -40 L6 -110 Z")); for (i = 0; i < 22; i++){ var a = -34 + (i % 5) * 7 + (Math.floor(i / 5) % 2) * 3, y = -94 + Math.floor(i / 5) * 12; trait(ctx, "M" + a.toFixed(1) + " " + y + " l1.4 5.4", "rgba(110,72,40,.75)", 2.2); } ctx.restore();
  rempli(ctx, "M-20 -46 C-16 -36 -10 -32 -4 -34 C2 -33 8 -36 12 -44 C4 -50 -10 -52 -20 -46 Z", "#e2caa2"); trait(ctx, "M-9 -37 L-10 -33 M3 -37 L4 -34", "#d9a520", 4); trait(ctx, "M-10 -33 L-16 -32 M-10 -33 L-6 -31 M4 -34 L-1 -32 M4 -34 L9 -32", "#d9a520", 2.4);
  rempli(ctx, "M-3 -108 C19 -112 38 -90 40 -62 C41 -42 42 -28 50 -12 C30 -22 6 -40 -2 -62 C-9 -80 -11 -98 -3 -108 Z", D.lin(ctx, 0, -100, 44, -30, [[0, "#96683f"], [0.5, br], [1, "#4e3119"]]), bord); trait(ctx, "M2 -92 C12 -90 24 -82 30 -72 M0 -80 C12 -76 24 -68 32 -58 M2 -68 C12 -62 24 -54 36 -44 M8 -56 C18 -48 28 -40 42 -28", "rgba(235,205,160,.5)", 1.5); trait(ctx, "M14 -48 C26 -38 36 -28 48 -14 M20 -52 C30 -42 38 -34 45 -22", "rgba(35,20,8,.5)", 1.5);
  ctx.save(); ctx.translate(-14, -112); ctx.rotate(inc); rempli(ctx, "M14 10 C20 -8 10 -24 -7 -25 C-20 -25 -26 -14 -24 -4 C-22 6 -14 14 -4 15 C4 16 11 15 14 10 Z", D.lin(ctx, -22, -18, 16, 12, [[0, "#b08a5e"], [0.5, "#8a6039"], [1, "#6a4426"]]), bord); trait(ctx, "M-2 -20 l3 4 M5 -14 l3 4 M-4 -8 l3 5 M4 -2 l3 5 M-9 6 l3 4", "rgba(60,36,18,.55)", 1.6);
  rempli(ctx, "M-22 -13 C-31 -14 -38 -7 -37 3 C-34 -1 -29 -2 -23 -2 Z", D.lin(ctx, -37, 0, -22, 0, [[0, "#2b2b30"], [1, "#6f7480"]]), "rgba(20,20,25,.6)"); rempli(ctx, "M-22 -13 C-26 -14 -29 -12 -29 -9 C-27 -5 -25 -3 -22 -2 Z", "#e7bd35"); trait(ctx, "M-23 -1.5 C-20 0 -17 0 -14 -1", "rgba(60,36,18,.7)", 1.2); oeil(ctx, -14.5, -10.5, 3.7, "#c98a2a"); trait(ctx, "M-21 -15 C-17 -17.5 -11 -17 -8 -14", "#4a2e17", 2.2); ctx.restore(); }
var ORG = [herbe, criquet, grenouille, couleuvre, buse], ECH = [0.92, 0.94, 1.04, 0.9, 0.92];
SFA.sim({
  id: "b6-c10-chaine", ch: "c10", tag: "Classique",
  titre: "Chaîne alimentaire : l'énergie fond, le polluant se concentre",
  resume: "De l'herbe à la buse, 10 % de l'énergie passe à chaque maillon : il reste 2 kJ sur 20 000. Un polluant persistant, lui, est 625 fois plus concentré au sommet.",
  but: "100 points d'énergie quittent chaque maillon : compte ceux qui arrivent au suivant. Clique un organisme (ou fais glisser la scène) pour changer de maillon, règle le rendement de transfert, puis passe au polluant persistant (type DDT) et compare les deux lignes de disques.",
  aRetenir: "L'énergie d'un niveau trophique est seulement une fraction (en moyenne environ 10 %) de celle du niveau précédent : le reste est dépensé par la respiration, perdu en chaleur ou jamais consommé. C'est pourquoi les chaînes sont courtes et les grands prédateurs rares. Les polluants persistants et liposolubles s'accumulent au fil des maillons (bioamplification) : les prédateurs du sommet sont les plus exposés.",
  piege: "L'énergie ne « recircule » pas (elle est dissipée en chaleur), alors que la matière est recyclée. Et la quantité totale de polluant n'augmente pas : c'est sa concentration (en mg par kg de tissu) qui monte, parce qu'un prédateur mange beaucoup de proies et n'élimine presque pas le polluant. Rendement de 10 % : valeur moyenne, variable (de 5 à 20 %).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 28, PC = 5.4;
    var st = {T: 0, cam: 3, u: 1, sp: 1, L: 3, cy: 0, drag: null, vu: [1, 1, 1, 1, 1], pv: [1, 1, 1, 1, 1]};
    var vue = k.seg("Ce qu'on suit", [["e", "L'énergie"], ["p", "Le polluant"]], "e", function(){ stop(); st.cy = 0; });
    var E0 = k.slider("Énergie fixée par l'herbe", 5000, 50000, 1000, 20000, "kJ/m²/an", suitE), eff = k.slider("Rendement de transfert entre deux maillons", 5, 20, 1, 10, "%", suitE);
    var c0 = k.slider("Polluant dans l'herbe", 0.01, 0.1, 0.01, 0.05, "mg/kg", suitP), fc = k.slider("Facteur de concentration par maillon", 1, 10, 0.5, 5, "×", suitP);
    var demo = D.demo(k, start), ro = k.readouts(["Énergie pour la buse", "Part de l'énergie de départ", "Polluant chez la buse", "Concentration buse / herbe"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.L = Math.round(st.cam); st.cy = 0; st.sp = 1; } demo.stop(); st.vu = [1, 1, 1, 1, 1]; st.pv = [1, 1, 1, 1, 1]; }
    function suitE(){ stop(); setV("e"); } function suitP(){ stop(); setV("p"); }   /* on montre la grandeur que l'élève règle */
    function setV(v){ if (vue.value !== v) vue.set(v); }
    function start(){ E0.set(20000); eff.set(10); c0.set(0.05); fc.set(5); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var FL = [[1.2, 4.2], [5.6, 7.3], [7.9, 9.4], [10, 11.4]];
    function drive(t){ var i, L = 0; setV(t < 15.4 ? "e" : "p"); st.cam = D.ease(D.u(t, 5, 5.6)) + D.ease(D.u(t, 7.4, 7.9)) + D.ease(D.u(t, 9.5, 10)); for (i = 1; i < 4; i++) if (t >= [0, 5, 7.4, 9.5][i]) L = i; st.L = L;
      st.u = t < 15.4 ? D.u(t, FL[L][0], FL[L][1]) : D.u(t, 16, 19.2); st.sp = L ? D.ease(D.u(t, [0, 5, 7.4, 9.5][L], [0, 5.6, 7.9, 10][L])) : 1;
      for (i = 0; i < 5; i++){ st.vu[i] = i ? D.ease(D.u(t, FL[i - 1][1] - 0.4, FL[i - 1][1])) : 1; st.pv[i] = D.ease(D.u(t, 16 + i * 0.75, 16.5 + i * 0.75)); } }
    function titre(t){ return D.titre(t, [[0, "Que reste-t-il au sommet ?", ["l'herbe fixe 20 000 kJ d'énergie par m² et par an", "l'herbe fixe 20 000 kJ par m² et par an"]],
      [1.6, "Le criquet mange l'herbe", ["100 points d'énergie quittent l'herbe : combien arrivent ?", "100 points partent : combien arrivent ?"]],
      [4.2, [["10 % passent : 2 000 kJ", OR]], ["le reste : respiration, chaleur, parties non mangées", "le reste : respiration, chaleur, restes"]],
      [7.3, "10 % à chaque maillon", ["la grenouille, puis la couleuvre, puis la buse…", "grenouille, couleuvre, puis buse"]],
      [11.4, [["Il reste 2 kJ sur 20 000", D.RED]], ["0,01 % : voilà pourquoi les chaînes sont courtes et les buses rares", "0,01 % : les chaînes sont courtes"]],
      [15.4, "Et un polluant persistant ?", ["il se fixe dans les graisses : presque pas dégradé ni éliminé", "presque pas dégradé ni éliminé"]],
      [19.4, [["× 625 chez la buse", D.VI]], ["0,05 → 31,3 mg/kg : concentré 5 fois à chaque maillon", "de 0,05 à 31,3 mg/kg"]],
      [24, [["Énergie ÷ 10", OR], [", ", D.INK], ["polluant × 5", D.VI]], ["à chaque maillon : au sommet, peu d'énergie et beaucoup de polluant", "à chaque maillon de la chaîne"]]]); }
    /* ---- gestes : cliquer un organisme de la chaîne, ou faire glisser la scène ---- */
    function va(L){ st.L = D.clamp(L, 0, 3); st.cy = 0; }
    c.pointer(function(type, q){ var p = V.pt(q), sc = D.inBox(G.sc, p), co = G.bd && p.y > G.bd[1] && p.y < G.bd[3] ? Math.floor((p.x - G.bd[0]) / (G.bd[2] - G.bd[0]) * 5) : -1; if (co > 4) co = -1;
      if (type === "move"){ c.cv.style.cursor = sc ? "grab" : co >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (sc){ stop(); st.drag = [p.x, st.cam]; st.cam0 = st.cam; } else if (co >= 0){ stop(); va(Math.max(0, co - 1)); st.touch = true; } }
      if (type === "drag" && st.drag){ st.cam = D.clamp(st.drag[1] - (p.x - st.drag[0]) / G.pas, -0.25, 3.25); st.touch = true; }
      if (type === "up" && st.drag){ var d = st.cam - st.drag[1]; if (Math.abs(d) > 0.06) va(Math.abs(d) < 0.5 ? Math.round(st.drag[1] + (d > 0 ? 1 : -1) * (Math.abs(d) > 0.15 ? 1 : 0)) : Math.round(st.cam)); st.drag = null; }
      if (type !== "move") k.redraw(); });
    /* ---- dessin ---- */
    function phy(j, n, R){ var a = j * 2.39996, r = R * Math.sqrt((j + 0.5) / n); return [Math.cos(a) * r, Math.sin(a) * r]; }
    function pt(ctx, x, y, r, col, al){ if (al <= 0) return; ctx.globalAlpha = al; D.disc(ctx, x, y, r, col); D.disc(ctx, x - r * 0.3, y - r * 0.3, r * 0.34, "rgba(255,255,255,.65)"); ctx.globalAlpha = 1; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, T = st.T, en = vue.value === "e", e = eff.value / 100, f = fc.value, L = st.L, En = [], Cn = [], i, j;
      for (i = 0; i < 5; i++){ En.push(E0.value * Math.pow(e, i)); Cn.push(c0.value * Math.pow(f, i)); }
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (en) D.head(ctx, W, [[NOM[L + 1][0].toUpperCase() + NOM[L + 1].slice(1) + " : ", D.INK], [nb(En[L + 1]) + " kJ", OR], [" sur " + nb(E0.value), D.INK]], [eff.value + " % de l'énergie " + DE[L] + " ; le reste : respiration, chaleur, restes non mangés", eff.value + " % de l'énergie " + DE[L]]);
      else D.head(ctx, W, [[NOM[L + 1][0].toUpperCase() + NOM[L + 1].slice(1) + " : ", D.INK], [nc(Cn[L + 1]) + " mg/kg", D.VI]], f === 1 ? ["la même concentration que " + LE[L] + " : rien ne s'accumule", "autant que " + LE[L]] : ["× " + D.nz(f, 1) + " par rapport à " + LE[L] + (L ? ", × " + nc(Cn[L + 1] / Cn[0]) + " par rapport à l'herbe" : ""), "× " + D.nz(f, 1) + " par rapport à " + LE[L]]);
      /* ---- scène : deux maillons en grand ---- */
      var y0 = 90, y1 = 352, gy = 320, xp = mob ? W * 0.245 : W * 0.24, xq = W - xp, D0 = xq - xp, R = mob ? 35 : 37, yc = y0 + 34 + R, mx = W / 2, X = function(i){ return xp + (i - st.cam) * D0; }; G.sc = [10, y0, W - 10, y1]; G.pas = D0; D.card(ctx, 10, y0, W - 20, y1 - y0); ctx.save(); D.rr(ctx, 10, y0, W - 20, y1 - y0, 12); ctx.clip();
      D.raw(ctx, function(){
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, gy, dk ? [[0, "#14233d"], [1, "#23405a"]] : [[0, "#e3eef8"], [1, "#fbfdfb"]]); ctx.fillRect(10, y0, W - 20, y1 - y0);
        [[52, 0.25, dk ? "#1e3d4a" : "#dbe9dd"], [28, 0.5, dk ? "#24493f" : "#c6dec2"]].forEach(function(q, z){ ctx.fillStyle = q[2]; ctx.beginPath(); ctx.moveTo(10, gy); for (i = 0; i <= 40; i++){ var hx = 10 + i / 40 * (W - 20), wx = hx + st.cam * D0 * q[1]; ctx.lineTo(hx, gy - q[0] - 12 * Math.sin(wx * 0.011 + z * 2) - 5 * Math.sin(wx * 0.031 + z)); } ctx.lineTo(W - 10, gy); ctx.closePath(); ctx.fill(); });
        ctx.fillStyle = D.lin(ctx, 0, gy - 8, 0, y1, dk ? [[0, "#3f6b3e"], [1, "#2b4a31"]] : [[0, "#a9cf8f"], [1, "#8dba76"]]); ctx.fillRect(10, gy - 6, W - 20, y1 - gy + 6);
        for (i = 0; i < 60; i++){ var bx = ((i * 47.3 - st.cam * D0) % (W + 40) + W + 40) % (W + 40) - 10, by = gy - 5 + rnd(i) * 3; ctx.strokeStyle = dk ? "#4f8049" : "#7fb068"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + (rnd(i + 4) - 0.5) * 5, by - 4 - 4 * rnd(i + 8)); ctx.stroke(); }
        var so = mob ? 0.84 : 1.12; for (i = 0; i < 5; i++){ var x = X(i); if (x < -90 || x > W + 90) continue; ctx.fillStyle = "rgba(20,40,20,.2)"; ctx.beginPath(); ctx.ellipse(x, gy + 1, 62 * so, 6, 0, 0, 6.2832); ctx.fill(); ctx.save(); ctx.translate(x, gy); var se = so * (mob || i % 4 ? ECH[i] : i ? 0.77 : 0.83); ctx.scale(se, se); ORG[i](ctx, T + i); ctx.restore(); }
        /* ---- paquets de points ---- */
        var r = R * 0.083, col = en ? (dk ? "#ffc23d" : "#eaa414") : (dk ? "#b69cff" : "#6a3cc8"), u = st.u, xa = X(L), xb = X(L + 1), Cr = R + 6;
        [[xa, 1], [xb, 1]].forEach(function(q){ D.disc(ctx, q[0], yc, Cr, en ? (dk ? "rgba(255,200,80,.13)" : "rgba(255,255,255,.88)") : (dk ? "rgba(182,156,255,.14)" : "rgba(255,255,255,.88)")); ctx.strokeStyle = D.rgba(en ? "#d9950f" : "#6a3cc8", 0.65); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(q[0], yc, Cr, 0, 6.2832); ctx.stroke(); });
        if (en){ var ne = eff.value, m = 0; for (j = 0; j < 100; j++){ var pass = Math.floor((j + 1) * ne / 100 + 1e-9) > Math.floor(j * ne / 100 + 1e-9), a = phy(j, 100, R), dep = 0.04 + 0.6 * rnd(j + 3), v = D.u(u, dep, dep + 0.34); var src = st.sp < 1 ? phy(j % ne, 100, R) : a, ax = xa + D.lerp(src[0], a[0], st.sp), ay = yc + D.lerp(src[1], a[1], st.sp);
            pt(ctx, ax, ay, r * 0.9, col, 0.2 * v);   /* trace du point parti */
            if (pass){ var b = phy(m++, 100, R), w = D.ease(v); pt(ctx, D.lerp(ax, xb + b[0], w), D.lerp(ay, yc + b[1], w) + Math.sin(Math.PI * w) * 12, r * (1 + 0.5 * Math.sin(Math.PI * w)), col, 1); }
            else if (v < 1){ var xh = mx + (rnd(j + 50) - 0.5) * (mob ? 76 : 130) + Math.sin(v * 7 + j) * 5, w2 = Math.pow(v, 1.3); pt(ctx, D.lerp(ax, xh, Math.min(1, v * 1.5)), D.lerp(ay, y0 - 14, w2) - Math.sin(Math.PI * v) * 0, r * (1 + 0.2 * v), D.mix(dk ? "#ffc23d" : "#eaa414", dk ? "#ff6a55" : "#d8392b", D.u(v, 0.05, 0.35)), 1 - D.u(v, 0.72, 1)); } } }
        else { var n0 = 4, nt2 = Math.round(n0 * f), r2 = r * 1.25; for (j = 0; j < n0; j++){ var a2 = phy(j, n0, R * 0.62); pt(ctx, xa + a2[0] + Math.sin(T + j) * 1.5, yc + a2[1] + Math.cos(T * 0.8 + j) * 1.5, r2, col, 1); }
          for (j = 0; j < nt2; j++){ var dp = 0.02 + 0.66 * (j + 0.5) / nt2, vv = D.ease(D.u(u, dp, dp + 0.3)), a3 = phy(j % n0, n0, R * 0.62), b3 = phy(j, Math.max(nt2, 10), R * 0.9); if (vv <= 0) continue; pt(ctx, D.lerp(xa + a3[0], xb + b3[0], vv) + Math.sin(T + j) * 1.2 * vv, D.lerp(yc + a3[1], yc + b3[1], vv) - Math.sin(Math.PI * vv) * 10, r2, col, 1); } }
      });
      /* textes de la scène */
      var arr = st.u >= 0.98, val = function(i){ return en ? nb(En[i]) + " kJ" : nc(Cn[i]) + " mg/kg"; }, cs = en ? OR : D.VI, fix = Math.abs(st.cam - L) < 0.12;
      if (fix || !on) [[L, 1], [L + 1, 0]].forEach(function(q){ var x = X(q[0]), tx = q[1] || arr || !on ? val(q[0]) : "?"; if (x > 40 && x < W - 40) D.T(ctx, tx, x, y0 + 17, {s: mob ? 15 : 17, w: 800, c: cs, halo: dk ? "rgba(20,35,61,.9)" : "rgba(235,243,250,.95)"}); });
      for (i = 0; i < 5; i++){ var xn = X(i), wn = D.tw(ctx, NOM[i], 15, 800) / 2; if (xn - wn > 16 && xn + wn < W - 16) D.raw(ctx, function(){ D.T(ctx, NOM[i], xn, y1 - 14, {s: 15, w: 800, c: dk ? "#f2f7ee" : "#17351b"}); }); }
      if (fix){ var ht = {s: mob ? 14.5 : 16.5, w: 800, halo: dk ? "rgba(26,46,72,.9)" : "rgba(245,249,252,.95)"}, y2 = yc + R + (mob ? 18 : 12), tt = function(tx, y, o){ var q = {}, z; for (z in ht) q[z] = ht[z]; for (z in o) q[z] = o[z]; D.T(ctx, tx, mx, y, q); }, su = {s: 12.6, w: 700, c: D.INK}, dy = mob ? 35 : 24;
        if (en && !(on && t < 4.2)){ tt(eff.value + " % passent", yc + dy, {c: OR}); tt((100 - eff.value) + " % perdus", yc + dy + 19, {c: D.RED}); tt("respiration,", yc + dy + 37, su); tt("chaleur, restes", yc + dy + 52, su); }
        else if (en) tt("combien passent ?", yc + (mob ? 52 : 34), {c: OR, s: 13.5});
        else { tt("× " + (on && t < 19.2 ? "?" : D.nz(f, 1)), yc + 34, {c: D.VI, s: 21}); tt("dans 1 kg", yc + 56, su); tt("de tissus", yc + 71, su); }
        /* échelle des points, entre les deux noms */
        var un = "= " + (en ? nb(En[L] / 100) + " kJ" : nc(Cn[L] / 4) + " mg/kg"), wu = D.tw(ctx, un, 12.6, 800) / 2, mu = (xp + D.tw(ctx, NOM[L], 15, 800) / 2 + xq - D.tw(ctx, NOM[L + 1], 15, 800) / 2) / 2; D.raw(ctx, function(){ pt(ctx, mu - wu - 1, y1 - 14, 4.2, en ? (dk ? "#ffc23d" : "#eaa414") : (dk ? "#b69cff" : "#6a3cc8"), 1); D.T(ctx, un, mu + 7, y1 - 14, {s: 12.6, w: 800, c: dk ? "#f2f7ee" : "#17351b"}); }); }
      ctx.restore();
      /* ---- la chaîne entière : disques d'aire proportionnelle ---- */
      var yb = 360, cw = (W - 20) / 5, cx = function(i){ return 10 + cw * (i + 0.5); }, vE = En[0], vC = Math.max(Cn[4], Cn[0]), r0 = 25, r1 = 23; D.card(ctx, 10, yb, W - 20, 250); G.bd = [10, yb, W - 10, 610];
      D.raw(ctx, function(){ var xz = 10 + cw * D.clamp(st.cam, 0, 3) + 3; D.rr(ctx, xz, yb + 5, cw * 2 - 6, 62, 9); ctx.fillStyle = en ? (dk ? "rgba(255,194,61,.14)" : "rgba(234,164,20,.14)") : (dk ? "rgba(182,156,255,.16)" : "rgba(106,60,200,.10)"); ctx.fill(); });
      for (i = 0; i < 5; i++){ var sm = i === 4 ? 0.31 : i === 0 ? 0.36 : mob ? (i === 3 ? 0.27 : 0.31) : 0.42; ctx.save(); ctx.translate(cx(i) + (i === 3 ? (mob ? 1 : -2) : 0), yb + 48); ctx.scale(sm, sm); D.raw(ctx, function(){ ORG[i](ctx, T + i); }); ctx.restore(); D.fit(ctx, NOM[i], cx(i), yb + 59, cw - 4, {s: 13, w: 800, c: D.INK}); if (i < 4) D.T(ctx, "→", cx(i) + cw / 2, yb + 30, {s: 14, w: 800, c: D.MUT}); }
      if (!on && !st.touch) D.appel(ctx, cx(L ? L : 2), yb + 30, 20, en ? "#d9950f" : D.VI, T);
      D.T(ctx, "énergie (kJ/m²/an)", W - 22, yb + 82, {s: 13, w: 800, a: "right", c: OR}); D.T(ctx, "polluant (mg/kg)", 22, yb + 170, {s: 13, w: 800, a: "left", c: D.VI});
      D.raw(ctx, function(){ D.line(ctx, [[22, yb + 156], [W - 22, yb + 156]], dk ? "rgba(130,160,210,.18)" : "rgba(19,35,58,.1)", 1); });
      for (i = 0; i < 5; i++){ var ra = Math.max(1.3, r0 * Math.sqrt(En[i] / vE)), rb = Math.max(1.3, r1 * Math.sqrt(Cn[i] / vC)), ge = "#eaa414", gc = "#6a3cc8", ya = yb + 104, yp = yb + 206;
        D.raw(ctx, function(){ if (st.vu[i] > 0) D.disc(ctx, cx(i), ya, ra * st.vu[i], ra > 3 ? D.rad(ctx, cx(i) - ra * 0.3, ya - ra * 0.35, 0, ra * 1.35, [[0, "#ffe08a"], [0.6, ge], [1, "#c47f08"]]) : (dk ? "#ffc23d" : "#d98f0a")); if (st.pv[i] > 0) D.disc(ctx, cx(i), yp, rb * st.pv[i], rb > 3 ? D.rad(ctx, cx(i) - rb * 0.3, yp - rb * 0.35, 0, rb * 1.35, [[0, "#c3a8ff"], [0.6, dk ? "#8a63e6" : gc], [1, "#43209a"]]) : (dk ? "#b69cff" : gc)); });
        D.T(ctx, st.vu[i] > 0.9 ? nb(En[i]) : "?", cx(i), yb + 142, {s: mob ? 13.5 : 15, w: 800, c: OR}); D.T(ctx, st.pv[i] > 0.9 ? nc(Cn[i]) : "?", cx(i), yb + 238, {s: mob ? 13.5 : 15, w: 800, c: D.VI}); }
      V.end();
      var a1 = on && st.vu[4] < 1, a2 = on && t < 19.4; ro.set(0, a1 ? "?" : nb(En[4]) + " kJ/m²/an"); ro.set(1, a1 ? "?" : sig(En[4] / En[0] * 100) + " %"); ro.set(2, a2 ? "?" : nc(Cn[4]) + " mg/kg"); ro.set(3, a2 ? "?" : "× " + nc(Cn[4] / Cn[0]));
      var bas = " Aire de chaque disque proportionnelle à la valeur (les plus petits sont grossis pour rester visibles). Valeurs d'exemple.";
      if (on) nt(en ? "Chaque point est un centième de l'énergie du maillon de gauche ; à chaque maillon, on recompte 100 points plus petits." + bas : "Les cercles montrent la même masse de tissus : plus il y a de points, plus le polluant est concentré." + bas);
      else if (en) nt("Avec un rendement de " + eff.value + " %, la buse reçoit " + sig(En[4] / En[0] * 100) + " % de l'énergie fixée par l'herbe. L'énergie perdue par la respiration part en chaleur : aucun maillon ne la récupère." + bas, "ok");
      else nt(f === 1 ? "Facteur 1 : le polluant est éliminé aussi vite qu'il est mangé, il ne se concentre pas." + bas : "Le polluant est concentré " + D.nz(f, 1) + " fois à chaque maillon, donc " + nc(Cn[4] / Cn[0]) + " fois en quatre maillons : les prédateurs du sommet sont les plus exposés." + bas, f === 1 ? "ok" : "warn");
    }
    start(); k.draw(render);
    k.loop(function(){ var d = tick(); st.T += d; if (demo.on){ demo.t += d; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.cy += d; if (!st.drag) st.cam += (st.L - st.cam) * Math.min(1, d * 7); st.sp = 1; var q = st.cy % PC; st.u = D.u(q, 0.7, 3.6); if (st.drag) st.u = 0; }
      render(); }).play();
  }
});
})();
/* </v8 b6-c10-chaine> */



/* <v8 b6-c10-azote> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un champ de blé en coupe ; les atomes d'azote changent de forme (engrais, NH4+, NO3-, matière du blé), montent dans l'épi ou descendent dans l'eau ; récolte et nitrates en fonction de la dose */
var SOL = 60, FIX = 40, PER = 7, NOR = 50;
function az(F, fix, b){ var a = F + fix + SOL, Y = 10 * (1 - Math.exp(-a / 120)), U = Math.min(a, 22 * Y), s = a - U; return {a: a, Y: Y, U: U, s: s, C: 0.6 * s * (1 - b) * 62 / 14 / 3}; }   /* C : 60 % du surplus lessivé dans 3 000 m³ d'eau par hectare */
var CRIT = (function(){ var a = 160, i; for (i = 0; i < 60; i++) a = 220 * (1 - Math.exp(-a / 120)); return a; })();   /* azote disponible au-delà duquel un surplus apparaît */
/* devenir de chaque paquet de 10 kg : A absorbé, L lessivé, R reste dans le sol ; attribué dans l'ordre, au plus près du modèle */
var ROLE = (function(){ var n = {A: 0, L: 0, R: 0}, o = [], j; for (j = 0; j < 42; j++){ var m = az(10 * (j + 1) - SOL, 0, 0), d = {A: m.U / 10 - n.A, L: 0.06 * m.s - n.L, R: 0.04 * m.s - n.R}, r = d.A >= d.L && d.A >= d.R ? "A" : d.L >= d.R ? "L" : "R"; n[r]++; o.push(r); } return o; })();
function rnd(i){ var s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); }
SFA.sim({
  id: "b6-c10-azote", ch: "c10", tag: "Environnement",
  titre: "Engrais azotés : de la racine à la rivière",
  resume: "Suis les atomes d'azote dans le sol : doubler la dose d'engrais n'ajoute que 15 % de blé, mais les nitrates de l'eau dépassent la norme.",
  but: "Un champ de blé vu en coupe. Glisse la dose d'engrais sur les graphiques et suis l'azote : les bactéries du sol le changent en nitrates, les racines en absorbent une part, la pluie entraîne le reste vers la nappe et la rivière. Ajoute des légumineuses, puis une bande enherbée au bord de l'eau.",
  aRetenir: "Le rendement croît puis plafonne (loi des rendements décroissants) alors que le surplus d'azote non absorbé par la culture est lessivé sous forme de nitrates. Les nitrates et phosphates qui parviennent aux cours d'eau favorisent la prolifération d'algues (eutrophisation) ; leur décomposition consomme le dioxygène et peut asphyxier les poissons. Les légumineuses, grâce aux bactéries symbiotiques de leurs nodosités, fixent le diazote de l'air.",
  piege: "Plus d'engrais ne donne pas toujours plus de récolte. Le surplus ne disparaît pas : il va dans les eaux souterraines et de surface. Et en eau douce, c'est souvent le phosphore (et pas l'azote) qui limite la croissance des algues. Modèle très simplifié : valeurs d'exemple, dans le bon ordre de grandeur.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 28.5, st = {T: 0, y: 0, c: 0, lg: 0, bf: 0, drag: false};
    var fe = k.slider("Dose d'azote apportée par l'engrais", 0, 300, 10, 150, "kg N/ha/an", stop);
    var bf = k.slider("Bande enherbée au bord de l'eau : part des nitrates retenue", 0, 80, 5, 0, "%", stop);
    var lg = k.toggle("Légumineuses dans le champ (+ 40 kg N/ha pris à l'air)", false, stop);
    var demo = D.demo(k, start), ro = k.readouts(["Récolte de blé", "Azote en surplus", "Nitrates dans l'eau", "Dose maximale sans surplus"]), nt = D.note(k);
    function stop(){ demo.stop(); }
    function setLg(v){ if (lg.value !== v){ if (lg.set) lg.set(v); else lg.value = v; } }
    function start(){ bf.set(0); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function Fd(t){ return t < 20.6 ? 150 * D.ease(D.u(t, 1.2, 4)) + 150 * D.ease(D.u(t, 8, 10)) : 300 - 190 * D.ease(D.u(t, 20.9, 22.3)); }
    function drive(t){ var F = Fd(t), y0 = az(0, 0, 0).Y, a = az(150, 0, 0), b = az(300, 0, 0);
      fe.set(Math.round(F / 10) * 10); st.F = F; setLg(t >= 20.9); st.lg = D.ease(D.u(t, 20.9, 22)); st.bf = 0;
      st.y = y0 + (a.Y - y0) * D.ease(D.u(t, 2.6, 5)) + (b.Y - a.Y) * D.ease(D.u(t, 8.8, 10.4)) - (b.Y - a.Y) * D.ease(D.u(t, 21.6, 23.4));
      st.c = a.C * D.ease(D.u(t, 3.6, 5.2)) + (b.C - a.C) * D.ease(D.u(t, 14, 16.4)) - (b.C - a.C) * D.ease(D.u(t, 21.6, 23.4)); }
    function titre(t){ return D.titre(t, [[0, "Doubler la dose d'engrais ?", ["150 puis 300 kg d'azote par hectare : la récolte double-t-elle ?", "150 puis 300 kg d'azote par hectare"]],
      [1.6, "150 kg d'azote par hectare", ["les bactéries du sol le changent en nitrates, les racines l'absorbent", "bactéries, nitrates, puis racines"]],
      [5.2, [["Récolte : 8,3 t/ha", D.GREEN]], ["le blé absorbe 182 kg d'azote sur 210 (dont 60 déjà dans le sol)", "182 kg d'azote absorbés sur 210"]],
      [8, "On double : 300 kg", ["deux fois plus de granulés sur le même champ"]],
      [10.4, [["9,5 t/ha : + 15 % seulement", D.GREEN]], ["la dose a doublé, pas la récolte : le blé est presque saturé", "la dose a doublé, pas la récolte"]],
      [14, "Où va l'azote en trop ?", ["la pluie entraîne les nitrates vers la nappe et la rivière", "les nitrates descendent avec la pluie"]],
      [16.4, [["134 mg/L de nitrates", D.RED]], ["la norme de l'eau potable est à 50 mg/L ; les algues prolifèrent", "norme de l'eau potable : 50 mg/L"]],
      [20.8, "Et si l'azote venait de l'air ?", ["les nodosités des légumineuses fixent le diazote N_{2}", "les légumineuses fixent le N_{2}"]],
      [23.5, [["40 kg d'engrais en moins", D.GREEN]], ["110 kg + 40 pris à l'air : même récolte, 25 mg/L de nitrates", "même récolte, 25 mg/L de nitrates"]]]); }
    /* ---- gestes : la dose se glisse sur les deux graphiques ---- */
    c.pointer(function(type, q){ var p = V.pt(q), z = (G.p || []).filter(function(a){ return p.x > a.L - 14 && p.x < a.R + 14 && p.y > a.T - 14 && p.y < a.B + 16; })[0];
      if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = z; st.touch = true; } if (type === "up"){ st.drag = false; return; }
      if (st.drag){ fe.set(D.clamp(Math.round(st.drag.ix(p.x) / 10) * 10, 0, 300)); k.redraw(); } });
    /* ---- dessins ---- */
    function boule(ctx, x, y, r, col){ D.disc(ctx, x, y, r, col); if (r > 2.4) D.disc(ctx, x - r * 0.32, y - r * 0.34, r * 0.32, "rgba(255,255,255,.55)"); }
    /* un atome d'azote : f = 0 seul, 1 = NH4+, 2 = NO3- ; m estompe les voisins */
    function atome(ctx, x, y, r, f, m, al){ var i, a, n = f === 1 ? 4 : 3; ctx.save(); ctx.globalAlpha *= al;
      if (f) for (i = 0; i < n; i++){ a = i / n * 6.2832 - 1.57 + (f === 1 ? 0.78 : 0); boule(ctx, x + Math.cos(a) * r * 1.22 * m, y + Math.sin(a) * r * 1.22 * m, (f === 1 ? r * 0.5 : r * 0.78) * m, f === 1 ? "#f4f6fa" : "#e2564a"); }
      D.disc(ctx, x, y, r + 0.9, "rgba(255,255,255,.75)"); boule(ctx, x, y, r, "#2f6fd0"); if (r > 5) D.T(ctx, "N", x, y + 0.4, {s: r * 1.5, w: 800, c: "#ffffff"}); ctx.restore(); }
    function racines(ctx, x, gy, pr, larg, sd, col){ for (var i = 0; i < 6; i++){ var q = (i - 2.5) / 2.5, xe = x + q * larg + (rnd(sd + i) - 0.5) * 8, ye = gy + pr * (0.62 + 0.38 * (1 - Math.abs(q)) + 0.12 * rnd(sd * 3 + i)); ctx.strokeStyle = col; ctx.lineCap = "round"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, gy - 1); ctx.bezierCurveTo(x + q * larg * 0.7, gy + pr * 0.2, x + q * larg * 0.6, gy + pr * 0.55, xe, ye); ctx.stroke();
        ctx.lineWidth = 1; for (var z = 0; z < 3; z++){ var u = 0.4 + z * 0.2, bx = D.lerp(x, xe, u * 0.95), by = D.lerp(gy, ye, u), s = z % 2 ? 1 : -1; ctx.beginPath(); ctx.moveTo(bx, by); ctx.quadraticCurveTo(bx + s * 5, by + 4, bx + s * 8, by + 11); ctx.stroke(); } } }
    function feuille(ctx, x, y, dx, dy, w, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + dx * 0.35, y + dy * 1.25 - w, x + dx, y + dy); ctx.quadraticCurveTo(x + dx * 0.4, y + dy * 1.1 + w, x, y + w * 1.4); ctx.closePath(); ctx.fill(); }
    function tige(ctx, x, gy, h, sw, dk){ var xt = x + sw, yt = gy - h, v = dk ? "#7fb35a" : "#5f9440", g = dk ? "#e6bd55" : "#d9a531", i, L = 8 + h * 0.2;
      feuille(ctx, x + sw * 0.2, gy - h * 0.3, -h * 0.26, -h * 0.2, 2.2, v); feuille(ctx, x + sw * 0.45, gy - h * 0.52, h * 0.26, -h * 0.17, 2.2, dk ? "#6ba34c" : "#6fa64c");
      ctx.strokeStyle = v; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x, gy); ctx.quadraticCurveTo(x + sw * 0.3, gy - h * 0.6, xt, yt); ctx.stroke();
      ctx.save(); ctx.translate(xt, yt); ctx.rotate(sw * 0.03); ctx.strokeStyle = dk ? "rgba(240,205,120,.75)" : "rgba(196,148,44,.8)"; ctx.lineWidth = 0.9; for (i = -2; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(i * 0.8, -L * 0.75); ctx.lineTo(i * 3.2, -L - 8); ctx.stroke(); }
      for (i = 0; i < 5; i++) [-1, 1].forEach(function(q){ ctx.fillStyle = i % 2 ? g : D.shade(g, -0.1); ctx.beginPath(); ctx.ellipse(q * 2.5, -i * L / 5 - 1, 2.3, L / 5 * 0.72 + 0.6, q * 0.42, 0, 6.2832); ctx.fill(); }); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, -L, 2, 3.4, 0, 0, 6.2832); ctx.fill(); ctx.restore(); }
    function trefle(ctx, x, gy, s, T, dk){ var v = dk ? "#5fae78" : "#2f8a55", i; if (s < 0.02) return; ctx.save(); ctx.translate(x, gy); ctx.scale(s, s);
      [[-15, -30, 0], [-5, -46, 1], [8, -38, 0], [17, -25, 0], [1, -24, 0]].forEach(function(q, j){ var w = Math.sin(T * 1.3 + j) * 1.2, qx = q[0] + w, qy = q[1]; ctx.strokeStyle = v; ctx.lineWidth = 1.9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(q[0] * 0.25, qy * 0.6, qx, qy); ctx.stroke();
        if (q[2]){ for (i = 0; i < 9; i++){ var a = i / 9 * 6.2832; ctx.fillStyle = i % 2 ? "#cf7fb4" : "#b9609c"; ctx.beginPath(); ctx.ellipse(qx + Math.cos(a) * 4, qy + Math.sin(a) * 3.6, 3.4, 2, a, 0, 6.2832); ctx.fill(); } D.disc(ctx, qx, qy, 3.4, "#dd9bc6"); return; }
        for (i = 0; i < 3; i++){ var b = -1.57 + (i - 1) * 1.85; ctx.fillStyle = i === 1 ? D.shade(v, 0.18) : v; ctx.beginPath(); ctx.ellipse(qx + Math.cos(b) * 6, qy + Math.sin(b) * 6, 6.4, 4.6, b, 0, 6.2832); ctx.fill(); } }); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, T = st.T, F = on ? st.F : fe.value, L0 = lg.value, m = az(fe.value, L0 ? FIX : 0, on ? 0 : bf.value / 100), i, j;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [[D.fx(m.Y, 1) + " t/ha", D.GREEN], [" · ", D.INK], [D.fx(m.C, 0) + " mg/L de nitrates", m.C > NOR ? D.RED : D.BLUE]], ["le blé absorbe " + D.fx(m.U, 0) + " kg d'azote sur " + D.fx(m.a, 0) + " disponibles ; norme de l'eau : 50 mg/L", "azote absorbé : " + D.fx(m.U, 0) + " kg sur " + D.fx(m.a, 0) + " disponibles"]);
      /* ---- scène : le champ en coupe ---- */
      var y0 = 90, y1 = 418, gy = 204, yn = 346, rw = mob ? 60 : 112, xr = W - 10 - rw, fx0 = mob ? 78 : 98, fx1 = xr - (mob ? 24 : 40), ns = mob ? 4 : 6, sl = (fx1 - fx0) / ns, xs = function(q){ return fx0 + (q + 0.5) * sl; }, yb = gy + 60, h = 20 + 6.1 * st.y, pol = D.clamp(st.c / 140, 0, 1), nb = Math.round(st.c / 10);
      D.card(ctx, 10, y0, W - 20, y1 - y0); ctx.save(); D.rr(ctx, 10, y0, W - 20, y1 - y0, 12); ctx.clip();
      D.raw(ctx, function(){
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, gy, dk ? [[0, "#14243f"], [1, "#24405f"]] : [[0, "#dcebf8"], [1, "#f5fafd"]]); ctx.fillRect(10, y0, W - 20, yn - y0 + 20);
        /* autre rive, au loin */
        [[46, 9, dk ? "#1f4450" : "#cfe3d3"], [24, 6, dk ? "#255243" : "#b3d3ad"]].forEach(function(q, z){ ctx.fillStyle = q[2]; ctx.beginPath(); ctx.moveTo(xr - 30, yn + 6); for (j = 0; j <= 16; j++){ var hx = xr - 30 + j / 16 * (W - xr + 24); ctx.lineTo(hx, yn - q[0] - q[1] * Math.sin(hx * 0.035 + z * 2.4) - 5 * Math.abs(Math.sin(hx * 0.16 + z))); } ctx.lineTo(W - 6, yn + 6); ctx.closePath(); ctx.fill(); });
        /* rivière et nappe */
        ctx.fillStyle = D.lin(ctx, 0, yn, 0, y1, dk ? [[0, "#2c6795"], [1, "#173a5c"]] : [[0, "#8fc3e6"], [1, "#4f8fc2"]]); ctx.fillRect(10, yn - 4, W - 20, y1 - yn + 4);
        ctx.fillStyle = D.rgba(dk ? "#5d8f3a" : "#6f9a35", 0.62 * pol); ctx.fillRect(xr - 4, yn, W - xr, y1 - yn);
        ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 1.4; for (i = 0; i < 3; i++){ ctx.beginPath(); for (j = 0; j <= 20; j++){ var wx = xr + j / 20 * (W - 10 - xr), wy = yn + 1 + i * 17 + Math.sin(wx * 0.13 + T * 1.6 + i * 2) * 1.8; if (j) ctx.lineTo(wx, wy); else ctx.moveTo(wx, wy); } ctx.globalAlpha = i ? 0.35 : 1; ctx.stroke(); } ctx.globalAlpha = 1;
        /* algues à la surface, d'autant plus que l'eau est chargée */
        var na = Math.round(26 * pol * (mob ? 0.7 : 1)); for (i = 0; i < na; i++){ var ax = xr + 4 + rnd(i + 3) * (rw - 10), ay = yn + 2 + Math.pow(rnd(i + 50), 1.6) * 24 + Math.sin(T * 1.6 + i) * 1.2; ctx.fillStyle = ["#4f7f2a", "#6c9c39", "#3f6b22"][i % 3]; ctx.beginPath(); ctx.ellipse(ax, ay, 6.5, 2.9, 0.3 * Math.sin(i), 0, 6.2832); ctx.fill(); }
        /* sol */
        ctx.beginPath(); ctx.moveTo(10, gy); ctx.lineTo(xr - 12, gy); ctx.bezierCurveTo(xr - 2, gy + 6, xr - 6, gy + 60, xr + 2, yn + 6); ctx.lineTo(xr - 14, yn + 2); ctx.lineTo(10, yn); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, gy, 0, yn, dk ? [[0, "#5a4230"], [0.35, "#4d3829"], [1, "#3b2b20"]] : [[0, "#7a583b"], [0.35, "#946d49"], [1, "#b28b63"]]); ctx.fill();
        ctx.save(); ctx.clip(); for (i = 0; i < 80; i++){ ctx.fillStyle = i % 3 ? "rgba(40,24,12,.16)" : "rgba(255,240,215,.2)"; ctx.beginPath(); ctx.ellipse(12 + rnd(i) * (xr - 10), gy + 8 + rnd(i + 200) * (yn - gy - 12), 1.5 + 2.6 * rnd(i + 90), 1.2 + 1.6 * rnd(i + 70), rnd(i) * 3, 0, 6.2832); ctx.fill(); }
        ctx.fillStyle = D.lin(ctx, 0, yn - 30, 0, yn + 6, [[0, "rgba(70,140,195,0)"], [1, dk ? "rgba(60,130,190,.4)" : "rgba(80,145,200,.55)"]]); ctx.fillRect(10, yn - 30, xr, 38); ctx.restore();   /* frange humide au-dessus de la nappe */
        ctx.strokeStyle = dk ? "#5e8a48" : "#6f9a4b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(10, gy); ctx.lineTo(xr - 12, gy); ctx.stroke();
        
        /* bactéries du sol */
        var nB = mob ? 13 : 22; for (i = 0; i < nB; i++){ var bx = fx0 - 6 + (i + 0.2 + 0.6 * rnd(i + 9)) / nB * (fx1 - fx0 + 12), by = yb - 9 + 18 * rnd(i + 31) + Math.sin(T * 1.2 + i * 2) * 1.5, ba = rnd(i + 77) * 3 + Math.sin(T * 0.8 + i) * 0.3; ctx.save(); ctx.translate(bx, by); ctx.rotate(ba); ctx.fillStyle = "#e9b949"; ctx.strokeStyle = "#8a5b12"; ctx.lineWidth = 0.9; D.rr(ctx, -5.5, -2.5, 11, 5, 2.5); ctx.fill(); ctx.stroke(); ctx.restore(); }
        /* bande enherbée */
        var bw = st.bf, x2 = xr - 14, x3 = fx1 + 1; if (bw > 0.01){ for (i = 0; i < 11; i++){ var hx = D.lerp(x3, x2, i / 10), hh = (13 + 9 * rnd(i + 5)) * (0.55 + bw * 0.9), sh = Math.sin(T * 1.4 + i) * 1.6; ctx.strokeStyle = dk ? "#d8c39a" : "#f0dfbf"; ctx.globalAlpha = 0.8; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(hx, gy); ctx.quadraticCurveTo(hx + 3, gy + 24, hx - 2, gy + 30 + 60 * bw * (0.6 + 0.4 * rnd(i))); ctx.stroke(); ctx.globalAlpha = 1; ctx.strokeStyle = i % 2 ? "#3f8a4d" : "#5aa05c"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(hx, gy + 1); ctx.quadraticCurveTo(hx + sh * 0.3, gy - hh * 0.6, hx + sh + (i % 3 - 1) * 3, gy - hh); ctx.stroke(); } }
        /* plantes : la dernière place passe du blé à la légumineuse */
        var rc = dk ? "#d8c39a" : "#f2e2c4"; for (i = 0; i < ns; i++){ var w = i === ns - 1 ? 1 - st.lg : 1, px = xs(i), sw = Math.sin(T * 1.1 + i * 0.8) * 3 + 2; if (w > 0.02){ ctx.save(); ctx.globalAlpha = w; racines(ctx, px, gy, 62 + 5 * st.y, sl * 0.46, i * 7 + 1, rc); ctx.restore(); var hw = h * w; if (sl > 32) { tige(ctx, px - sl * 0.24, gy, hw * 0.86, sw * 0.8, dk); tige(ctx, px + sl * 0.25, gy, hw * 0.9, sw, dk); } tige(ctx, px, gy, hw, sw, dk); } }
        var xl = xs(ns - 1); if (st.lg > 0.02){ ctx.save(); ctx.globalAlpha = st.lg; racines(ctx, xl, gy, 84, sl * 0.4, 91, rc); [[-0.24, 30], [0.2, 24], [0.3, 48], [-0.1, 50], [-0.34, 54], [0.06, 36]].forEach(function(q){ var ox = xl + q[0] * sl, oy = gy + q[1]; D.disc(ctx, ox, oy, 5.4, "#8f3f4e"); boule(ctx, ox, oy, 4.6, "#dd8290"); }); ctx.restore(); trefle(ctx, xl, gy, 0.35 + 0.75 * st.lg, T, dk); }
        /* ---- diazote de l'air ---- */
        for (i = 0; i < 2; i++){ var nx = W - 10 - rw * (0.72 - 0.42 * i) - (mob ? 4 : 0), ny = y0 + 48 + i * 22 + Math.sin(T * 0.9 + i * 2) * 3; n2(ctx, nx, ny, 0.4 * Math.sin(T * 0.6 + i), 1); }
        /* ---- les atomes d'azote : un dessiné pour 10 kg par hectare ---- */
        var ra = mob ? 5.6 : 6.4, tot = Math.round((SOL + (L0 ? FIX : 0) + F) / 10), kf = L0 ? 4 : 0, nl = 0;
        for (j = 0; j < 42; j++){ var typ = j < 6 ? 0 : j < 6 + kf ? 1 : 2, f = j - 6 - kf, role = ROLE[j], ph, u, vis = j < tot, ret = false; if (role === "L"){ nl++; ret = Math.floor(nl * st.bf + 1e-6) > Math.floor((nl - 1) * st.bf + 1e-6); }
          if (on && typ === 2){ var act = f < 15 ? 1.2 + f * 0.2 : 8 + (f - 15) * 0.3, z = (t - act) / PER, z0 = Math.floor(z); if (z < 0) continue; u = z - z0; vis = f < Math.round(Fd(act + z0 * PER + 0.3 + (z0 ? 0 : 6)) / 10); }
          else { ph = typ === 1 ? (j >> 1) * 0.5 + 0.1 : (j * 0.7549 + 0.2) % 1; u = (T / PER + ph) % 1; }
          if (!vis) continue; paquet(ctx, j, u, typ, role, ret, ra); }
        /* nitrates dans la nappe et la rivière : un pour 10 mg/L */
        for (i = 0; i < nb; i++){ var vx = 0.012 * (0.7 + 0.6 * rnd(i + 14)), q = (rnd(i + 21) + T * vx) % 1; atome(ctx, 24 + q * (W - 56), y1 - 12 - 18 * rnd(i + 61) + Math.sin(T + i) * 2, mob ? 4.4 : 4.9, 2, 1, Math.min(1, q * 12, (1 - q) * 12)); }
      });
      function n2(ctx, x, y, a, al){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y); ctx.rotate(a); ctx.strokeStyle = dk ? "#9db7e6" : "#1f4f9c"; ctx.lineWidth = 1.2; [-2.4, 0, 2.4].forEach(function(q){ ctx.beginPath(); ctx.moveTo(-8, q); ctx.lineTo(8, q); ctx.stroke(); }); atome(ctx, -9, 0, 6, 0, 1, 1); atome(ctx, 9, 0, 6, 0, 1, 1); ctx.restore(); }
      function paquet(ctx, j, u, typ, role, ret, r){ var r1 = rnd(j + 1), xd = D.lerp(fx0 + 4, fx1 - 6, (j * 0.618 + 0.13) % 1), s, x, y, wh = ns - (st.lg > 0.5 ? 1 : 0), p = j % wh, px = xs(p), xt = px + (rnd(j + 40) - 0.5) * sl * 0.7, yt = gy + 84 + 22 * rnd(j + 17), xl = xs(ns - 1), al = 1;
        if (typ === 1){ var sg = j % 2 ? 1 : -1, xg = xl + (j >> 1) % 2 * sl * 0.3 - sl * 0.24; if (u < 0.3){ s = u / 0.3; if (j % 2) n2(ctx, D.lerp(xl + sl * 0.7, xg, D.ease(s)), D.lerp(y0 + 30, gy + 32, s), 0.5 - s, Math.min(1, s * 8)); return; } x = xg + sg * 8; y = gy + 36; if (u < 0.42){ atome(ctx, x, y, r, 1, D.u(u, 0.3, 0.36), 1); return; } xd = x; }
        if (typ === 2 && u < 0.13){ s = u / 0.13; ctx.save(); ctx.globalAlpha = Math.min(1, s * 5); var gx = xd, gg = D.lerp(y0 + 14, gy - 3, s * s); D.disc(ctx, gx, gg, 5.2, dk ? "#cfd8e6" : "#8c98a8"); boule(ctx, gx, gg, 4.4, "#ffffff"); ctx.restore(); return; }
        if (u < 0.42){ s = D.u(u, typ === 2 ? 0.13 : 0.02, 0.42); x = xd + Math.sin(u * 20 + j) * 3; y = D.lerp(typ === 2 ? gy + 6 : gy + 20 + 10 * r1, yb - 6 + 12 * rnd(j + 5), s); atome(ctx, x, y, r, 1, 1, Math.min(1, s * 6)); return; }
        if (u < 0.5){ s = D.u(u, 0.42, 0.5); x = xd; y = yb + (typ === 1 && s < 0.2 ? 0 : 0); atome(ctx, typ === 1 ? xd : xd, typ === 1 ? D.lerp(gy + 36, yb, D.ease(s)) : yb, r, s < 0.5 ? 1 : 2, Math.abs(1 - 2 * s), 1); return; }
        if (role === "A"){ if (u < 0.7){ s = D.ease(D.u(u, 0.5, 0.7)); atome(ctx, D.lerp(xd, xt, s), D.lerp(yb, yt, s), r, 2, 1, 1); } else { s = D.u(u, 0.7, 0.98); if (s < 0.45){ var q = D.ease(s / 0.45); atome(ctx, D.lerp(xt, px, q), D.lerp(yt, gy, q), r * 0.86, 0, 1, 1); } else atome(ctx, px + 1.5, D.lerp(gy, gy - h, (s - 0.45) / 0.55), r * 0.86, 0, 1, 1 - D.u(s, 0.88, 1)); } return; }
        if (role === "R"){ s = D.u(u, 0.5, 1); atome(ctx, xd + Math.sin(s * 9 + j) * 7, D.lerp(yb, gy + 98 + 14 * r1, D.ease(s * 1.6)), r, 2, 1, 1 - D.u(s, 0.86, 1)); return; }
        var xb = fx1 + 6 + 10 * r1; if (u < 0.78){ s = D.u(u, 0.5, 0.78); atome(ctx, ret ? D.lerp(xd, xb, D.ease(s)) : xd + Math.sin(s * 7 + j) * 5, D.lerp(yb, ret ? gy + 74 : yn + 20 + 14 * r1, s), r, 2, 1, 1); }
        else { s = D.u(u, 0.78, 1); if (ret) atome(ctx, xb, D.lerp(gy + 74, gy - 10, s), r * 0.86, 0, 1, 1 - D.u(s, 0.8, 1)); else atome(ctx, D.lerp(xd, Math.min(W - 24, xd + 110), s * s), yn + 20 + 14 * r1, r, 2, 1, 1 - D.u(s, 0.8, 1)); } }
      ctx.restore();
      /* ---- étiquettes de la scène ---- */
      var move = on && (t < 5.2 || t > 8 && t < 10.4 || t > 20.9 && t < 23.5), eau = on && t > 8 && t < 16.4 || on && t < 5.2 || on && t > 20.9 && t < 23.5;
      D.T(ctx, "récolte", 22, y0 + 20, {s: 13, a: "left", c: D.MUT}); D.T(ctx, move ? "?" : D.fx(m.Y, 1), 22, y0 + 43, {s: 25, w: 800, a: "left", c: D.GREEN}); D.T(ctx, "t/ha", 22, y0 + 65, {s: 13.5, w: 800, a: "left", c: D.GREEN});
      D.T(ctx, "1 N = 10", 22, gy - 28, {s: 12.4, a: "left", c: D.MUT}); D.T(ctx, "kg/ha", 22, gy - 13, {s: 12.4, a: "left", c: D.MUT});
      D.T(ctx, mob ? "N_{2} (air)" : "air : 78 % de N_{2}", W - 20, y0 + 20, {s: 13, w: 800, a: "right", c: D.BLUE});
      D.tag(ctx, "NH_{4}⁺", 18, gy + 27, {s: 13.5, a: "left", c: D.INK}); D.tag(ctx, "NO_{3}⁻", 18, gy + 98, {s: 13.5, a: "left", c: D.RED});
      D.raw(ctx, function(){ D.T(ctx, "bactéries", 20, yb - 5, {s: 12.6, w: 800, a: "left", c: "#ffe2a0", halo: "rgba(60,38,20,.85)"}); D.T(ctx, "du sol", 20, yb + 9, {s: 12.6, w: 800, a: "left", c: "#ffe2a0", halo: "rgba(60,38,20,.85)"}); });
      D.tag(ctx, eau ? "nitrates dans l'eau : ?" : "nitrates dans l'eau : " + D.fx(m.C, 0) + " mg/L", 18, yn + 7, {s: 13.5, a: "left", c: !eau && m.C > NOR ? D.RED : D.BLUE});
      if (st.c > 80) D.tag(ctx, "algues", xr + rw / 2 - 2, yn - 16, {s: 13, c: D.GREEN});
      if (st.lg > 0.6) D.tag(ctx, "nodosités", Math.min(xs(ns - 1), xr - 30), gy + 74, {s: 12.4, c: "#a63d55"});
      /* ---- graphiques : récolte et nitrates selon la dose ---- */
      var yc = 426, hc = 184, T1 = yc + 40, B1 = yc + 134, mid = W / 2, gL = mob ? 42 : 50, vN = !on || t > 14, ug = on ? (t < 8 ? F : 300) : 300, uN = on ? 300 * D.ease(D.u(t, 14, 16.2)) : 300, xt = [[0, "0"], [100, "100"], [200, "200"], [300, "300"]]; D.card(ctx, 10, yc, W - 20, hc);
      if (on && t >= 8 && t < 20.6) ug = Math.max(150, F);
      D.T(ctx, "récolte (t/ha)", 22, yc + 18, {s: 13.5, w: 800, a: "left", c: D.GREEN}); D.T(ctx, "nitrates (mg/L)", mid + 12, yc + 18, {s: 13.5, w: 800, a: "left", c: D.RED});
      var A = D.plot(ctx, {L: gL, R: mid - 14, T: T1, B: B1, x0: 0, x1: 300, y0: 0, y1: 10, xt: xt, yt: [[0, "0"], [5, "5"], [10, "10"]]}), Bp = D.plot(ctx, {L: mid + (mob ? 40 : 46), R: W - 28, T: T1, B: B1, x0: 0, x1: 300, y0: 0, y1: 170, xt: xt, yt: [[0, "0"], [50, "50"], [100, "100"], [150, "150"]]}); G.p = [A, Bp];
      D.fit(ctx, ["dose d'engrais (kg d'azote par hectare)", "dose d'engrais (kg N/ha)"], W / 2, yc + 168, W - 50, {s: 13, c: D.MUT});
      function trace(a, key, fix, b, um, col, w, dash){ var P = [], f; for (f = 0; f <= um + 0.01; f += 5) P.push([a.X(f), a.Y(az(f, fix, b)[key])]); if (um % 5) P.push([a.X(um), a.Y(az(um, fix, b)[key])]); if (P.length > 1) D.line(ctx, P, col, w, dash); }
      D.line(ctx, [[Bp.L, Bp.Y(NOR)], [Bp.R, Bp.Y(NOR)]], D.RED, 1.4, [5, 4]); D.T(ctx, "norme", Bp.L + 5, Bp.Y(NOR) - 9, {s: 12.4, w: 800, a: "left", c: D.RED});
      var fx = L0 ? FIX : 0, b0 = on ? 0 : bf.value / 100; if (L0 || b0 > 0){ if (L0) trace(A, "Y", 0, 0, 300, "#9aa7b8", 1.8, [4, 4]); trace(Bp, "C", 0, 0, 300, "#9aa7b8", 1.8, [4, 4]); }
      trace(A, "Y", fx, 0, ug, D.GREEN, 3); if (vN) trace(Bp, "C", fx, b0, uN, D.RED, 3); else D.T(ctx, "?", (Bp.L + Bp.R) / 2 + 10, (T1 + B1) / 2 - 14, {s: 26, w: 800, c: D.RED});
      if (on && t >= 10.4 && t < 20.6){ var a5 = az(150, 0, 0).Y; D.dot(ctx, A.X(150), A.Y(a5), D.GREEN, 4.5); D.T(ctx, "8,3", A.X(150), A.Y(a5) + 16, {s: 13, w: 800, c: D.GREEN}); D.T(ctx, "9,5", A.X(300) - 4, A.Y(az(300, 0, 0).Y) + 17, {s: 13, w: 800, c: D.GREEN, a: "right"}); }
      var pY = [A.X(F), A.Y(az(F, fx, 0).Y)], pC = [Bp.X(vN && on ? Math.min(F, uN) : F), 0]; pC[1] = Bp.Y(az(vN && on ? Math.min(F, uN) : F, fx, b0).C);
      D.dot(ctx, pY[0], pY[1], D.GREEN, 5.8); if (vN) D.dot(ctx, pC[0], pC[1], D.RED, 5.8); if (!on && !st.touch){ D.appel(ctx, pY[0], pY[1], 9, D.GREEN, T); D.appel(ctx, pC[0], pC[1], 9, D.RED, T); }
      V.end();
      ro.set(0, move ? "?" : D.fx(m.Y, 1) + " t/ha"); ro.set(1, on && (t < 5.2 || t > 8 && t < 14 || t > 20.9 && t < 23.5) ? "?" : D.fx(m.s, 0) + " kg N/ha"); ro.set(2, eau ? "?" : D.fx(m.C, 0) + " mg/L"); ro.set(3, on && t < 16.4 ? "?" : "≈ " + D.fx(CRIT - SOL - (L0 ? FIX : 0), 0) + " kg N/ha");
      var leg = " Un atome N dessiné = 10 kg d'azote par hectare. Valeurs d'exemple.";
      if (on) nt("Suis un atome d'azote (bleu) : granulé d'engrais, ammonium NH<sub>4</sub><sup>+</sup>, puis nitrate NO<sub>3</sub><sup>−</sup> après le passage par les bactéries du sol." + leg);
      else nt((m.s < 0.5 ? "Tout l'azote disponible (" + D.fx(m.a, 0) + " kg/ha) est absorbé : pas de surplus à lessiver, mais le blé pourrait produire davantage." : "Surplus : " + D.fx(m.s, 0) + " kg d'azote par hectare que le blé n'absorbe pas ; environ 60 % partent avec l'eau" + (b0 > 0 ? ", et la bande enherbée en retient " + bf.value + " %" : "") + ". Nitrates : " + D.fx(m.C, 0) + " mg/L, " + (m.C > NOR ? "au-dessus de" : "sous") + " la norme de potabilité (50 mg/L).") + (L0 || b0 > 0 ? " Pointillé gris : la même dose " + (L0 && b0 > 0 ? "sans légumineuses ni bande enherbée." : L0 ? "sans légumineuses." : "sans bande enherbée.") : "") + leg, m.C > NOR ? "warn" : "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var m = az(fe.value, lg.value ? FIX : 0, bf.value / 100), e = Math.min(1, dt * 5); st.y += (m.Y - st.y) * e; st.c += (m.C - st.c) * e; st.lg += ((lg.value ? 1 : 0) - st.lg) * e; st.bf += (bf.value / 100 - st.bf) * e; }
      render(); }).play();
  }
});
})();
/* </v8 b6-c10-azote> */

/* <v8 b6-c10-climat> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : la lumière du Soleil chauffe le sol, le sol émet de l'infrarouge, le CO2 en absorbe et en renvoie une part ; les émissions ajoutent des molécules et le thermomètre monte de 2025 à 2100.
   Modèle : ppm = 425 + 0,45 × émissions cumulées (GtC) / 2,12 ; réchauffement = 1,3 + s × (ppm − 425) / 100, avec s = 0,8 °C pour 100 ppm (soit ≈ 0,45 °C pour 1 000 Gt de CO2, GIEC 2021) */
var A0 = 2025, A1 = 2100, P0 = 425, T0 = 1.3, E0 = 10;
function emis(sc, a){ var t = a - A0; return sc === "a" ? E0 : sc === "b" ? E0 * Math.pow(1.01, t) : sc === "c" ? E0 * Math.pow(0.97, t) : Math.max(0, E0 * (1 - t / (sc === "d" ? 25 : 50))); }
function cumul(sc, a){ var t = a - A0, n; if (sc === "a") return E0 * t; if (sc === "b" || sc === "c"){ n = sc === "b" ? 1.01 : 0.97; return E0 * (Math.pow(n, t) - 1) / Math.log(n); } n = sc === "d" ? 25 : 50; t = Math.min(t, n); return E0 * (t - t * t / (2 * n)); }
function ppm(sc, a, f){ return P0 + f * cumul(sc, a) / 2.12; }
function dT(sc, a, f, s){ return T0 + s * (ppm(sc, a, f) - P0) / 100; }
function halton(i, b){ var f = 1, v = 0; while (i > 0){ f /= b; v += f * (i % b); i = Math.floor(i / b); } return v; }   /* suite bien répartie */
function rnd(i){ var s = Math.sin(i * 91.7 + 4.3) * 24634.6345; return s - Math.floor(s); }
var SC = {a: ["Émissions constantes", "constantes", D.RED], b: ["Hausse de 1 % par an", "+ 1 % par an", "#8f1d3f"], c: ["Baisse de 3 % par an", "− 3 % par an", D.ORANGE], d: ["Zéro émission en 2050", "zéro en 2050", D.GREEN], e: ["Zéro émission en 2075", "zéro en 2075", D.BLUE]};
SFA.sim({
  id: "b6-c10-climat", ch: "c10", tag: "Quantitatif",
  titre: "Effet de serre : du CO₂ en plus, des degrés en plus",
  resume: "Le CO₂ renvoie vers le sol une part de l'infrarouge : à émissions constantes, le réchauffement atteint environ 2,6 °C en 2100 par rapport à 1850-1900 ; à zéro émission en 2050, il s'arrête vers 1,5 °C.",
  but: "La lumière du Soleil (jaune) chauffe le sol, le sol émet de l'infrarouge (rouge) et les molécules de CO₂ en renvoient une part vers le bas. Choisis un scénario d'émissions, puis glisse l'année sur le graphique, de 2025 à 2100 : le CO₂ s'accumule, le thermomètre monte.",
  aRetenir: "Le CO₂ est un gaz à effet de serre : il absorbe une partie du rayonnement infrarouge émis par la Terre et en renvoie vers le sol. Tant que les émissions dépassent ce que l'océan et la végétation absorbent, sa concentration augmente et la température aussi. Le réchauffement est à peu près proportionnel au total de CO₂ émis : il ne s'arrête que si les émissions nettes tombent à zéro.",
  piege: "Stabiliser les émissions ne stabilise pas la température : on continue d'ajouter du CO₂. Et passer à zéro émission arrête la hausse, sans refroidir la Terre. L'effet de serre naturel est indispensable (sans lui, environ −18 °C en moyenne) : c'est son renforcement qui réchauffe le climat. Modèle très simplifié : ordres de grandeur, pas des prévisions.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27, st = {T: 0, an: A1, d: 1.3, drag: false};
    var sc = k.select("Scénario d'émissions", [["a", "Émissions constantes (10 Gt de carbone par an)"], ["b", "Hausse de 1 % par an"], ["c", "Baisse de 3 % par an"], ["d", "Baisse régulière jusqu'à zéro en 2050"], ["e", "Baisse régulière jusqu'à zéro en 2075"]], "a", function(){ var d = demo.on; stop(); if (d) an.set(A1); });
    var an = k.slider("Année", A0, A1, 1, A1, "", stop);
    var af = k.slider("Part du CO₂ émis qui reste dans l'air", 0.3, 0.6, 0.05, 0.45, "", stop);
    var se = k.slider("Réchauffement pour 100 ppm de CO₂ en plus", 0.5, 1.1, 0.1, 0.8, "°C", stop);
    var demo = D.demo(k, start), ro = k.readouts(["CO₂ dans l'air", "Réchauffement depuis 1850-1900", "Dépassement de + 2 °C"]), nt = D.note(k);
    function stop(){ if (demo.on) an.set(Math.round(st.an)); demo.stop(); }
    function start(){ af.set(0.45); se.set(0.8); st.d = 1.3; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function yr(t){ return t < 14.6 ? D.lerp(A0, A1, D.ease(D.u(t, 6.4, 10.6))) : D.lerp(A0, A1, D.ease(D.u(t, 16.6, 20.4))); }
    function drive(t){ var s = t < 14.6 ? "a" : "d"; if (sc.value !== s) sc.set(s); st.an = yr(t); an.set(Math.round(st.an)); st.d = dT(s, st.an, 0.45, 0.8); }
    function titre(t){ return D.titre(t, [[0, "D'ici 2100, combien de degrés ?", ["si on garde les émissions de CO₂ d'aujourd'hui", "avec les émissions d'aujourd'hui"]],
      [1.6, [["La lumière chauffe le sol", "#b07400"]], ["elle traverse l'atmosphère presque sans être absorbée par le CO₂", "elle traverse le CO₂ sans être absorbée"]],
      [3.9, [["Le CO₂ renvoie l'infrarouge", D.RED]], ["le sol émet de l'infrarouge : une part est absorbée, puis renvoyée", "absorbé, puis renvoyé en partie vers le sol"]],
      [6.4, "On émet : le CO₂ s'accumule", ["45 % du CO₂ émis reste dans l'air, le reste va à l'océan et aux plantes", "45 % du CO₂ émis reste dans l'air"]],
      [10.6, [["+ 2,6 °C en 2100", D.RED]], ["425 → 584 ppm de CO₂ : les émissions sont constantes, pas le climat", "425 → 584 ppm de CO₂"]],
      [14.6, "Et si on arrive à zéro en 2050 ?", ["les émissions baissent chaque année, de la même quantité", "les émissions baissent chaque année"]],
      [20.4, [["+ 1,5 °C : la hausse s'arrête", D.GREEN]], ["plus rien n'est ajouté après 2050, mais la Terre ne refroidit pas", "elle s'arrête, sans refroidir"]],
      [23.8, [["Écart en 2100 : 1,1 °C", D.INK]], ["c'est le total de CO₂ émis qui fait la température", "c'est le total émis qui compte"]]]); }
    /* ---- gestes : l'année se glisse sur le graphique ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, z = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 20; if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = true; st.touch = true; } if (type === "up"){ st.drag = false; return; } if (st.drag){ an.set(D.clamp(Math.round(A.ix(p.x)), A0, A1)); k.redraw(); } });
    /* ---- dessins ---- */
    function co2(ctx, x, y, a, s, neuf, exc, dk){ ctx.save(); ctx.translate(x, y); ctx.rotate(a); var vib = exc * Math.sin(st.T * 26) * 2.4, i;
      if (exc > 0.02) D.disc(ctx, 0, 0, 17 * s, "rgba(226,70,50," + (0.26 * exc).toFixed(3) + ")"); else if (neuf) D.disc(ctx, 0, 0, 14.5 * s, dk ? "rgba(255,180,70,.42)" : "rgba(240,150,30,.42)");
      ctx.strokeStyle = dk ? "#c9d4e6" : "#5b6a80"; ctx.lineWidth = 1.3; [-1.7, 1.7].forEach(function(q){ ctx.beginPath(); ctx.moveTo(-9 * s, q + vib); ctx.lineTo(0, q - vib); ctx.lineTo(9 * s, q + vib); ctx.stroke(); });
      [[-9.4, vib, 4.9, "#d8443a"], [9.4, vib, 4.9, "#d8443a"], [0, -vib, 5.3, dk ? "#8793a8" : "#3d4757"]].forEach(function(q){ D.disc(ctx, q[0] * s, q[1], q[2] * s, q[3]); D.disc(ctx, q[0] * s - q[2] * s * 0.3, q[1] - q[2] * s * 0.34, q[2] * s * 0.3, "rgba(255,255,255,.5)"); }); ctx.restore(); }
    /* train d'onde de P à Q, tête à la fraction u ; lam longueur d'onde */
    function onde(ctx, x0, y0, x1, y1, u, L, lam, amp, col, w, al){ var d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d, h = u * (d + L), i, n = 26, on = false; if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); var lx = 0, ly = 0;
      for (i = 0; i <= n; i++){ var s = h - L + L * i / n; if (s < 0 || s > d) continue; var e = Math.sin(Math.PI * i / n), a = amp * e * Math.sin(s / lam * 6.2832); lx = x0 + ux * s - uy * a; ly = y0 + uy * s + ux * a; if (on) ctx.lineTo(lx, ly); else { ctx.moveTo(lx, ly); on = true; } } ctx.stroke();
      if (h < d){ var a = Math.atan2(uy, ux); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x0 + ux * (h + 9), y0 + uy * (h + 9)); ctx.lineTo(x0 + ux * h - 6 * uy, y0 + uy * h + 6 * ux); ctx.lineTo(x0 + ux * h + 6 * uy, y0 + uy * h - 6 * ux); ctx.closePath(); ctx.fill(); } ctx.restore(); }
    function arbre(ctx, x, y, s, dk){ ctx.fillStyle = dk ? "#7a5b3c" : "#7d5a38"; ctx.fillRect(x - 1.8 * s, y - 13 * s, 3.6 * s, 13 * s); [[0, -26, 11], [-7, -19, 8.5], [7, -19, 8.5]].forEach(function(q, i){ D.disc(ctx, x + q[0] * s, y + q[1] * s, q[2] * s, ["#4f9a57", "#3f8549", "#5aa862"][i]); }); D.disc(ctx, x - 3 * s, y - 30 * s, 4 * s, "rgba(255,255,255,.16)"); }
    function usine(ctx, x, y, s, dk, em, T){ var g = dk ? ["#7f8da6", "#5c6a83"] : ["#a9b4c4", "#7c899d"], i; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
      [[8, 50], [24, 42]].forEach(function(q, j){ ctx.fillStyle = D.lin(ctx, q[0], 0, q[0] + 10, 0, [[0, g[1]], [0.4, g[0]], [1, g[1]]]); ctx.beginPath(); ctx.moveTo(q[0] + 1.5, -q[1]); ctx.lineTo(q[0] + 8.5, -q[1]); ctx.lineTo(q[0] + 10, 0); ctx.lineTo(q[0], 0); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#c8574c"; ctx.fillRect(q[0] + 1.2, -q[1] + 5, 7.6, 4);
        for (i = 0; i < 6; i++){ var u = (T * 0.22 + i / 6 + j * 0.08) % 1; D.disc(ctx, q[0] + 5 + u * 15 + Math.sin(u * 9 + j) * 2, -q[1] - 3 - u * 30, 3 + u * 8, "rgba(" + (dk ? "190,200,215," : "110,120,135,") + (0.42 * em * (1 - u)).toFixed(3) + ")"); } });
      ctx.fillStyle = D.lin(ctx, 0, -24, 0, 0, [[0, g[0]], [1, g[1]]]); ctx.beginPath(); ctx.moveTo(36, 0); ctx.lineTo(36, -24); ctx.lineTo(48, -31); ctx.lineTo(48, -24); ctx.lineTo(60, -31); ctx.lineTo(60, -24); ctx.lineTo(72, -31); ctx.lineTo(72, 0); ctx.closePath(); ctx.fill(); for (i = 0; i < 3; i++){ ctx.fillStyle = dk ? "#ffd98a" : "#e9f1fa"; ctx.fillRect(40.5 + i * 11, -16, 6, 7); } ctx.restore(); }
    function thermo(ctx, x, y0, y1, v, dk, lab){ var Y = function(q){ return D.lerp(y1, y0, q / 5); }, i, cR = dk ? "#ff7a66" : "#d23b2e"; D.raw(ctx, function(){
        D.rr(ctx, x - 8, y0 - 12, 16, y1 - y0 + 26, 8); ctx.fillStyle = dk ? "#0f1b2f" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#8ea3c4" : "#8a99ae"; ctx.lineWidth = 1.6; ctx.stroke(); D.disc(ctx, x, y1 + 18, 13, dk ? "#0f1b2f" : "#ffffff"); ctx.beginPath(); ctx.arc(x, y1 + 18, 13, 0, 6.2832); ctx.stroke();
        D.rr(ctx, x - 6.6, y1, 13.2, 14, 2); ctx.fillStyle = dk ? "#0f1b2f" : "#ffffff"; ctx.fill(); ctx.fillStyle = D.lin(ctx, x - 4.5, 0, x + 4.5, 0, [[0, D.shade(cR, -0.12)], [0.4, D.shade(cR, 0.35)], [1, D.shade(cR, -0.2)]]); D.rr(ctx, x - 4.5, Y(v), 9, y1 + 16 - Y(v), 4); ctx.fill(); D.disc(ctx, x, y1 + 18, 9.6, cR); D.disc(ctx, x - 3, y1 + 15, 2.8, "rgba(255,255,255,.55)");
        for (i = 0; i <= 10; i++) D.line(ctx, [[x + 9, Y(i / 2)], [x + (i % 2 ? 12 : 15), Y(i / 2)]], dk ? "#9fb2d0" : "#5f6b7a", 1.3); });
      for (i = 0; i <= 5; i++) D.T(ctx, (i ? "+ " : "") + i, x + 19, Y(i), {s: 12.4, w: 700, a: "left", c: D.MUT}); return Y; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, T = st.T, s = sc.value, f = af.value, se1 = se.value, a = on ? st.an : an.value, P = ppm(s, a, f), dt = dT(s, a, f, se1), i, j;
      var su = null; for (i = A0; i <= A1; i++) if (dT(s, i, f, se1) >= 2){ su = i; break; }
      var cach = on && (t < 10.6 || t >= 14.6 && t < 20.4), avant = on && t < 6.4;   /* la démo ne donne pas la réponse avant l'image */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); } else D.head(ctx, W, [["+ " + D.fx(dt, 1) + " °C", SC[s][2]], [" en " + a, D.INK]], [SC[s][0].toLowerCase().replace("zéro émission", "zéro émission") + " : " + D.fx(P, 0) + " ppm de CO₂" + (a === A1 ? "" : " cette année-là"), D.fx(P, 0) + " ppm de CO₂ dans l'air"]);
      /* ---- scène ---- */
      var y0 = 90, y1 = 402, xt = W - (mob ? 56 : 66), xR = xt - 22, gy = 344, ya = y0 + 54, yb = y0 + 150, sm = mob ? 0.86 : 1; D.card(ctx, 10, y0, W - 20, y1 - y0); ctx.save(); D.rr(ctx, 10, y0, W - 20, y1 - y0, 12); ctx.clip(); var sol = function(x){ return gy + 20 * Math.pow((x - W / 2) / 300, 2); };
      D.raw(ctx, function(){
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, gy, dk ? [[0, "#0c1628"], [0.4, "#152a49"], [1, "#2a4b70"]] : [[0, "#b9d3ee"], [0.3, "#d8e8f7"], [1, "#f6fafd"]]); ctx.fillRect(10, y0, W - 20, y1 - y0);
        /* couche où sont dessinées les molécules */
        ctx.fillStyle = D.lin(ctx, 0, ya - 26, 0, yb + 28, [[0, "rgba(120,160,210,0)"], [0.5, dk ? "rgba(120,160,215,.16)" : "rgba(90,140,200,.15)"], [1, "rgba(120,160,210,0)"]]); ctx.fillRect(10, ya - 26, W - 20, yb - ya + 54);
        /* Soleil */
        var xs = 10, ys = y0 + 2; D.disc(ctx, xs, ys, 74, D.rad(ctx, xs, ys, 20, 74, [[0, "rgba(255,205,80,.75)"], [1, "rgba(255,205,80,0)"]])); D.disc(ctx, xs, ys, 40, D.rad(ctx, xs, ys, 4, 40, [[0, "#fff3c0"], [0.6, "#ffd24d"], [1, "#f2a71b"]]));
        /* sol, océan */
        ctx.beginPath(); for (i = 0; i <= 40; i++){ var gx = 10 + i / 40 * (W - 20); if (i) ctx.lineTo(gx, sol(gx)); else ctx.moveTo(gx, sol(gx)); } ctx.lineTo(W - 10, y1); ctx.lineTo(10, y1); ctx.closePath(); var ch = D.clamp((st.d - 1.3) / 2.4, 0, 1); ctx.fillStyle = D.lin(ctx, 0, gy, 0, y1, dk ? [[0, D.mix("#4c7a4a", "#8a5a36", ch)], [1, "#3a2c20"]] : [[0, D.mix("#8fbf72", "#d9a45c", ch)], [1, "#a57f55"]]); ctx.fill();
        var xo = xR - (mob ? 74 : 124); ctx.beginPath(); ctx.moveTo(xo, sol(xo) + 0.5); for (i = 0; i <= 14; i++){ var ox = xo + i / 14 * (W - 10 - xo); ctx.lineTo(ox, sol(ox) + 2 + Math.sin(ox * 0.16 + T * 1.8) * 1.2); } ctx.lineTo(W - 10, y1); ctx.lineTo(xo + 40, y1); ctx.quadraticCurveTo(xo + 24, sol(xo) + 14, xo, sol(xo) + 0.5); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, gy, 0, y1, dk ? [[0, "#3d86bd"], [1, "#1b4a74"]] : [[0, "#6fb3df"], [1, "#2f78b0"]]); ctx.fill();
        var em = emis(s, a) / E0, xu = mob ? 20 : 30; usine(ctx, xu, sol(xu + 30) + 2, mob ? 0.8 : 1, dk, Math.min(1.5, em), T); var xa = xu + (mob ? 72 : 96); for (i = 0; i < (mob ? 3 : 5); i++){ var ax = xa + i * (mob ? 15 : 19); if (ax < xo - 8) arbre(ctx, ax, sol(ax) + 3 + (i % 2) * 3, (mob ? 0.74 : 0.95) * (0.88 + 0.2 * rnd(i)), dk); }
        /* molécules de CO2 : une pour 20 ppm ; celles ajoutées depuis 2025 ont un halo */
        var nm = P / 20, M = [], x0 = mob ? 34 : 60, wx = xR - 16 - x0;
        for (i = 0; i < Math.min(38, Math.round(nm)); i++){ var qx = halton(i + 1, 2), qy = halton(i + 1, 3); M.push([x0 + qx * wx + Math.sin(T * 0.5 + i) * 3, ya + 6 + (qx < 0.16 && qy < 0.25 ? 0.25 : qy) * (yb - ya + 8) + Math.cos(T * 0.6 + i * 1.7) * 3, rnd(i + 33) * 3 + T * 0.12 * (i % 2 ? 1 : -1), 0]); }
        /* lumière du Soleil : traverse */
        var vS = on ? D.u(t, 1, 2) : 1, vI = on ? D.u(t, 3.4, 4.2) : 1, cS = dk ? "#ffd45c" : "#e3a008", cI = dk ? "#ff7d68" : "#d8392b", nS = mob ? 4 : 5;
        for (i = 0; i < nS; i++){ var xg = D.lerp(mob ? 76 : 120, xR - 20, (i + 0.4) / nS), us = (T / 3.2 + i * 0.37) % 1; onde(ctx, 34 + i * 7, y0 + 22 + (nS - i) * 3, xg, sol(xg) - 2, us, 74, 11, 4.4, cS, 3, vS); if (us > 0.86 && vS) D.disc(ctx, xg, sol(xg) - 1, 11, "rgba(255,190,60," + (0.5 * vS * (1 - Math.abs(us - 0.93) / 0.07)).toFixed(3) + ")"); }
        /* infrarouge : le sol émet ; la part arrêtée par le CO2 croît avec sa concentration (proportions schématiques) */
        var part = D.clamp(0.5 + (P - 425) / 425, 0.5, 1), nI = 8, sens = 0; for (i = 0; i < nI; i++){ var ti = T / 3.4 + i / nI, cyc = Math.floor(ti), u = ti - cyc, xi = D.lerp(mob ? 50 : 84, xR - 14, ((i * 0.618 + cyc * 0.29) % 1)), pris = rnd(cyc * 13 + i * 7) < part, m = null, bd = 1e9; if (pris) M.forEach(function(q){ var d = Math.abs(q[0] - xi) + (q[1] < ya ? 60 : 0); if (d < bd && q[3] < 0.3){ bd = d; m = q; } });
          if (!m){ onde(ctx, xi, sol(xi) - 3, xi + (i % 2 ? 14 : -10), y0 - 40, u, 72, 21, 6, cI, 3, vI); continue; }
          if (u < 0.46) onde(ctx, xi, sol(xi) - 3, m[0], m[1] + 6, u / 0.46, 72, 21, 6, cI, 3, vI); else { m[3] = Math.max(m[3], vI * Math.min(1, (u - 0.4) * 12) * (1 - D.u(u, 0.56, 0.68))); if (u > 0.54){ var bas = rnd(cyc * 5 + i * 3) < 0.62, xe = m[0] + (rnd(cyc + i) - 0.5) * 60; xe = D.clamp(xe, 40, xR - 12); if (bas) onde(ctx, m[0], m[1] + 8, xe, sol(xe) - 3, D.u(u, 0.54, 1), 72, 21, 6, cI, 3, vI); else onde(ctx, m[0], m[1] - 8, xe, y0 - 40, D.u(u, 0.54, 1), 72, 21, 6, cI, 3, vI); } } }
        for (i = 0; i < M.length; i++) co2(ctx, M[i][0], M[i][1], M[i][2], sm, i >= 21, M[i][3], dk);
      });
      ctx.restore();
      /* ---- thermomètre et étiquettes ---- */
      D.raw(ctx, function(){ D.rr(ctx, xt - 20, y0 + 10, W - 18 - xt + 20, 254, 10); ctx.fillStyle = dk ? "rgba(15,26,45,.72)" : "rgba(255,255,255,.8)"; ctx.fill(); });
      D.T(ctx, "°C en plus", (xt - 20 + W - 18) / 2, y0 + 24, {s: 12.4, w: 800, c: D.MUT}); var yv = thermo(ctx, xt - 4, y0 + 52, y0 + 226, D.clamp(st.d, 0, 5), dk)(D.clamp(st.d, 0, 5));
      D.tag(ctx, String(Math.round(a)), xR - 6, y0 + 22, {s: 17, a: "right", c: D.INK}); var tc = (on && t < 6.4 ? "425 ppm de CO₂" : D.fx(P, 0) + " ppm de CO₂"); D.tag(ctx, tc, xR - 6 - D.tagW(ctx, String(Math.round(a)), 17) - 6, y0 + 22, {s: 14, a: "right", c: D.INK});
      D.raw(ctx, function(){ D.rr(ctx, 16, y1 - 40, W - 32, 34, 8); ctx.fillStyle = dk ? "rgba(15,26,45,.8)" : "rgba(255,255,255,.86)"; ctx.fill(); });
      D.seg(ctx, mob ? [["lumière du Soleil", "#b07400"], ["  ·  ", D.MUT], ["infrarouge", D.RED]] : [["lumière du Soleil", "#b07400"], ["  ·  ", D.MUT], ["infrarouge (émis par le sol, renvoyé par le CO₂)", D.RED]], 24, y1 - 31, 13, "left");
      D.fit(ctx, ["une molécule dessinée = 20 ppm de CO₂ ; halo orange : ajoutée depuis 2025", "1 molécule = 20 ppm ; halo orange : ajoutée depuis 2025", "1 molécule = 20 ppm ; en orange : ajoutée"], 24, y1 - 15, W - 48, {s: 12.4, w: 700, a: "left", c: D.INK});
      /* ---- graphique ---- */
      var yc = 410, hc = 200, fin = Math.max(3, Math.ceil(dT(s, A1, f, se1) + 0.15)), pas = 1, yt = [], gx = D.lerp(A0, A1, 0); for (i = 0; i <= fin; i += pas) yt.push([i, i ? "+ " + i : "0"]); D.card(ctx, 10, yc, W - 20, hc);
      D.fit(ctx, ["réchauffement depuis 1850-1900 (°C)", "réchauffement (°C)"], 22, yc + 18, W - (mob ? 160 : 190), {s: 13.5, w: 800, a: "left"}); D.T(ctx, SC[s][1], W - 22, yc + 18, {s: 13.5, w: 800, a: "right", c: SC[s][2]});
      var A = G.A = D.plot(ctx, {L: 50, R: W - 30, T: yc + 40, B: yc + hc - 26, x0: A0, x1: A1, y0: 0, y1: fin, xt: [[2025, "2025"], [2050, "2050"], [2075, "2075"], [2100, "2100"]], yt: yt});
      [[2, "+ 2 °C"], [1.5, "+ 1,5 °C"]].forEach(function(q, i){ D.line(ctx, [[A.L, A.Y(q[0])], [A.R, A.Y(q[0])]], D.MUT, 1.3, [5, 4]); }); D.T(ctx, mob ? "accord de Paris" : "accord de Paris : 1,5 à 2 °C", A.L + 6, A.Y(2) - 9, {s: 12.4, w: 700, a: "left", c: D.MUT, halo: true});
      function trace(q, am, col, w, dash, al){ var R = [], z; for (z = A0; z < am; z += 1.5) R.push([A.X(z), A.Y(dT(q, z, f, se1))]); R.push([A.X(am), A.Y(dT(q, am, f, se1))]); ctx.save(); ctx.globalAlpha = al || 1; if (R.length > 1) D.line(ctx, R, col, w, dash); ctx.restore(); return R[R.length - 1]; }
      if (on && t >= 14.6){ var e1 = trace("a", A1, SC.a[2], 3, null, 0.75); D.dot(ctx, e1[0], e1[1], SC.a[2], 4.5); D.T(ctx, "+ 2,6", e1[0] - 10, e1[1] - 11, {s: 13.5, w: 800, a: "right", c: SC.a[2], halo: true}); }
      if (!on){ if (s !== "a") trace("a", A1, SC.a[2], 1.8, [4, 4], 0.7); if (s !== "d") trace("d", A1, SC.d[2], 1.8, [4, 4], 0.7); trace(s, A1, SC[s][2], 2, null, 0.4); }
      var e = trace(s, a, SC[s][2], 3.4), xm = e[0]; D.line(ctx, [[xm, e[1] + 8], [xm, A.B]], SC[s][2], 1.3, [3, 3]); if (!on && !st.touch) D.appel(ctx, xm, e[1], 9, SC[s][2], T); D.dot(ctx, xm, e[1], SC[s][2], 6);
      if (on && t >= 23.8){ var yA = A.Y(dT("a", A1, f, se1)), yD = A.Y(dT("d", A1, f, se1)), xf = A.X(2094); D.arrow(ctx, xf, (yA + yD) / 2, xf, yA + 7, D.INK, 2, 7); D.arrow(ctx, xf, (yA + yD) / 2, xf, yD - 7, D.INK, 2, 7); D.T(ctx, "1,1 °C", xf - 8, (yA + yD) / 2 + 9, {s: 14, w: 800, a: "right", halo: true}); }
      if (on && t >= 20.4) D.T(ctx, "+ 1,5", e[0] - 10, e[1] + 15, {s: 13.5, w: 800, a: "right", c: SC.d[2], halo: true}); if (on && t >= 10.6 && t < 14.6) D.T(ctx, "+ 2,6", e[0] - 10, e[1] - 11, {s: 13.5, w: 800, a: "right", c: SC.a[2], halo: true});
      V.end();
      ro.set(0, D.fx(P, 0) + " ppm" + (on && !cach || !on ? " en " + Math.round(a) : "")); ro.set(1, cach && !avant ? "?" : (avant ? "+ 1,3 °C en 2025" : "+ " + D.fx(dt, 1) + " °C en " + Math.round(a))); ro.set(2, cach ? "?" : su ? "en " + su : "pas avant 2100");
      var bas = " Modèle simplifié (ordres de grandeur) ; proportions des rayons schématiques.";
      if (on) nt("Rayons jaunes : lumière du Soleil. Rayons rouges : infrarouge émis par le sol, absorbé puis renvoyé par les gaz à effet de serre (ici le CO₂)." + bas);
      else { var c1 = f * cumul(s, a) / 2.12, r = f * emis(s, a) / 2.12; nt((a === A0 ? "En 2025 : 425 ppm et + 1,3 °C, contre 280 ppm avant l'ère industrielle. " : "De 2025 à " + a + ", on émet " + D.fx(cumul(s, a), 0) + " Gt de carbone ; il en reste " + D.fx(f * 100, 0) + " % dans l'air, soit + " + D.fx(c1, 0) + " ppm. ") + (r > 0.005 ? "Cette année-là, le CO₂ monte encore de " + D.fx(r, 1) + " ppm par an." : "Les émissions sont nulles : la température ne monte plus, mais ne redescend pas. Ici le CO₂ reste constant ; en réalité il baisse lentement, car l'océan et la végétation continuent d'en absorber.") + " Pointillés : émissions constantes et zéro en 2050. Pour un scénario intermédiaire, le GIEC (2021) annonce environ + 2,7 °C à la fin du siècle." + bas, dt >= 2 ? "warn" : "ok"); }
    }
    start(); k.draw(render);
    k.loop(function(){ var d = tick(); st.T += d; if (demo.on){ demo.t += d; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else st.d += (dT(sc.value, an.value, af.value, se.value) - st.d) * Math.min(1, d * 6); render(); }).play();
  }
});
})();
/* </v8 b6-c10-climat> */

SFA.sim({
  id: "b6-c10-perturbation", ch: "c10", tag: "Biodiversité",
  titre: "Perturbations et biodiversité : l'hypothèse des perturbations intermédiaires",
  resume: "Une forêt gérée par coupes : trop peu de perturbations et la forêt mature domine, trop de perturbations et il ne reste que des pionnières.",
  but: "La maquette montre 144 parcelles de forêt qui vieillissent année après année ; des perturbations (coupe, tempête, incendie) remettent des parcelles à zéro au hasard. Règle la fréquence des perturbations : la succession écologique repart de zéro sur chaque parcelle touchée, et les espèces présentes dépendent des stades (âges) disponibles. Glisse pour tourner la maquette, touche une parcelle pour la couper toi-même.",
  aRetenir: "La succession écologique est la suite ordonnée de communautés qui remplace une communauté après une perturbation : herbes, arbustes, arbres pionniers, forêt mature. Chaque espèce est adaptée à certains stades. Selon l'hypothèse des perturbations intermédiaires, à fréquence de perturbation intermédiaire, une mosaïque de stades existe et la diversité est maximale ; trop peu ou trop souvent, la mosaïque disparaît.",
  piege: "La perturbation n'est pas toujours mauvaise pour la biodiversité : sans aucune perturbation, les espèces des stades jeunes disparaissent. Mais elle n'est bonne que dans une certaine gamme : au-delà, les stades matures sont perdus. Modèle simplifié : 10 espèces choisies, une espèce persiste si au moins 2 % de la surface offre son stade (calcul à l'équilibre).",
  build: function(k, S){
    var D = window.B6S, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.36 : 0.98});
    var dd = k.slider("Perturbation (part de la surface remise à zéro chaque année)", 0.2, 40, 0.2, 3, "%", function(){ demo = null; sample(); });
    var seed = 1; k.button("Nouveau paysage", function(){ demo = null; seed++; sample(); });
    /* démonstration à l'ouverture : rare (0,2 %) → moyen (3 %) → fréquent (30 %) → retour à 3 % */
    var demo = {t: 0, ph: 0}, DEMO = [[0, 0.2], [3.4, 3], [6.8, 30], [10.2, 3]];
    var ro = k.readouts(["Espèces présentes", "Âge moyen d'une parcelle", "Surface de forêt mature (> 80 ans)"]);
    var note = k.note("", "");
    var SP = [["Herbes pionnières", 0, 4, "#d8c24a"], ["Insectes des clairières", 0, 10, "#e0913a"], ["Grandes herbes, ronces", 2, 12, "#9b6bb5"], ["Oiseaux de lisière", 5, 30, "#4f8fc0"], ["Arbustes (saule, noisetier)", 6, 30, "#7fae4a"], ["Bouleau, tremble", 10, 50, "#b9c96a"], ["Chênes", 30, 150, "#5c8a3a"], ["Plantes de sous-bois", 50, 1e9, "#3f7a5a"], ["Hêtre", 80, 1e9, "#2f5e3b"], ["Mousses, bois mort", 120, 1e9, "#6f7d3a"]];
    var SHORT = ["Herbes", "Insectes", "Ronces", "Oiseaux", "Arbustes", "Bouleau", "Chênes", "Sous-bois", "Hêtre", "Mousses"];
    function frac(d, a, b){ return Math.exp(-d * a) - (b < 1e8 ? Math.exp(-d * b) : 0); }
    function rich(d){ var n = 0; SP.forEach(function(s){ if (frac(d, s[1], s[2]) >= 0.02) n++; }); return n; }
    var G = 12, P = [], yaw = 0.62, T = 0, year = 0, drag = null, rng = Math.random;
    function sample(){ var r = B.rng(seed * 1237 + Math.round(dd.value * 5)), d = dd.value / 100; P = []; for (var i = 0; i < G * G; i++) P.push({a: -Math.log(1 - r()) / d, ev: Math.floor(r() * 3), v: r()}); year = 0; }
    sample();
    c.pointer(function(t, p){
      if (t === "down"){ drag = {x: p.x, y: p.y, x0: p.x, moved: false, yaw: yaw}; if (demo){ demo = null; dd.set(3); sample(); } }
      else if (t === "drag" && drag){ if (Math.abs(p.x - drag.x0) > 5) drag.moved = true; yaw = drag.yaw + (p.x - drag.x0) * 0.008; }
      else if (t === "up" && drag){ if (!drag.moved && geo){ var best = -1, bd = 1e9; geo.forEach(function(g, i){ var dd2 = Math.pow(g.x - p.x, 2) + Math.pow(g.y - p.y, 2); if (dd2 < bd){ bd = dd2; best = i; } }); if (best >= 0 && bd < 900){ P[best].a = 0; P[best].ev = 0; } } drag = null; }
    });
    var geo = null;
    function tree(ctx, x, y, h, kind, s){
      /* kind 0 : herbes, 1 : arbuste, 2 : bouleau, 3 : chêne/hêtre (forêt mature) */
      if (kind === 0){ ctx.strokeStyle = "#8db04a"; ctx.lineWidth = 1; for (var i = -2; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(x + i * s * 0.12, y); ctx.lineTo(x + i * s * 0.16 + Math.sin(T * 2 + i) * 1.2, y - h); ctx.stroke(); } return; }
      D.shadow(ctx, x + s * 0.12, y + s * 0.02, s * (kind === 3 ? 0.5 : 0.36), s * 0.13, 0.38);
      if (kind === 1){ ctx.fillStyle = "#4f8a35"; ctx.beginPath(); ctx.arc(x, y - h * 0.45, h * 0.55, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#79b252"; ctx.beginPath(); ctx.arc(x - h * 0.15, y - h * 0.6, h * 0.32, 0, 6.2832); ctx.fill(); return; }
      if (kind === 2){ D.cap(ctx, x, y, x, y - h, Math.max(1.5, s * 0.07), "#e9e6dc"); ctx.fillStyle = "#8fbf4e"; ctx.beginPath(); ctx.ellipse(x, y - h * 0.78, s * 0.24, h * 0.34, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#b5d873"; ctx.beginPath(); ctx.ellipse(x - s * 0.07, y - h * 0.88, s * 0.12, h * 0.18, 0, 0, 6.2832); ctx.fill(); return; }
      D.cap(ctx, x, y, x, y - h * 0.5, Math.max(2, s * 0.12), "#5b4030");
      ctx.fillStyle = "#24502f"; ctx.beginPath(); ctx.arc(x, y - h * 0.68, s * 0.46, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(x - s * 0.2, y - h * 0.56, s * 0.3, 0, 6.2832); ctx.arc(x + s * 0.22, y - h * 0.58, s * 0.3, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#3d7444"; ctx.beginPath(); ctx.arc(x - s * 0.12, y - h * 0.8, s * 0.24, 0, 6.2832); ctx.fill();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, d = dd.value / 100, i, j;
      c.clear();
      var sky = ctx.createLinearGradient(0, 0, 0, H * 0.7); sky.addColorStop(0, "#bcd8ec"); sky.addColorStop(1, "#eef3ea"); ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
      /* collines au loin */
      /* montagnes en deux plans : perspective atmosphérique */
      ctx.fillStyle = "rgba(150,175,195,.45)"; ctx.beginPath(); ctx.moveTo(0, H); for (i = 0; i <= 24; i++) ctx.lineTo(W * i / 24, H * (0.2 + 0.05 * Math.sin(i * 0.9 + 1) + 0.025 * Math.cos(i * 2.3))); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      var gm = ctx.createLinearGradient(0, H * 0.24, 0, H * 0.5); gm.addColorStop(0, "rgba(108,138,120,.75)"); gm.addColorStop(1, "rgba(150,175,150,.4)"); ctx.fillStyle = gm; ctx.beginPath(); ctx.moveTo(0, H); for (i = 0; i <= 16; i++) ctx.lineTo(W * i / 16, H * (0.3 + 0.035 * Math.sin(i * 1.4 + 2) + 0.02 * Math.cos(i * 3.1))); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
      var haze = ctx.createLinearGradient(0, H * 0.2, 0, H * 0.45); haze.addColorStop(0, "rgba(238,243,234,0)"); haze.addColorStop(1, "rgba(238,243,234,.55)"); ctx.fillStyle = haze; ctx.fillRect(0, H * 0.2, W, H * 0.3);
      var spH = 100, cx = W / 2, cy = mob ? H * 0.47 : (40 + H - spH - 20) / 2 + 10, sc = Math.min(W * 0.94 / (G * 1.42), (H - spH - 70) / (G * 1.42 * 0.56 + 1.6)), sinP = 0.56, cosY = Math.cos(yaw), sinY = Math.sin(yaw);
      function proj(X, Z, Y){ var x2 = X * cosY - Z * sinY, z2 = X * sinY + Z * cosY; return [cx + x2 * sc, cy + z2 * sc * sinP - (Y || 0) * sc, z2]; }
      /* socle de la maquette */
      var h0 = G / 2, cs = [proj(-h0, -h0), proj(h0, -h0), proj(h0, h0), proj(-h0, h0)], th = 16;
      var order = [0, 1, 2, 3].map(function(q){ return [q, cs[q][2] + cs[(q + 1) % 4][2]]; }).sort(function(a, b){ return a[1] - b[1]; });
      D.shadow(ctx, cx, cy + G * 0.35 * sc * sinP + 30, G * 0.75 * sc, G * 0.18 * sc, 0.35);
      order.forEach(function(o){ var a = cs[o[0]], b = cs[(o[0] + 1) % 4]; if (o[1] < 0) return; var gsd = ctx.createLinearGradient(0, Math.min(a[1], b[1]), 0, Math.max(a[1], b[1]) + th); gsd.addColorStop(0, "#7a5a3a"); gsd.addColorStop(1, "#4a3422"); ctx.fillStyle = gsd; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(b[0], b[1] + th); ctx.lineTo(a[0], a[1] + th); ctx.closePath(); ctx.fill(); });
      /* parcelles */
      var tiles = []; geo = [];
      for (j = 0; j < G; j++) for (i = 0; i < G; i++){ var X = i - h0 + 0.5, Z = j - h0 + 0.5, pc = proj(X, Z); tiles.push({i: j * G + i, X: X, Z: Z, z: pc[2], x: pc[0], y: pc[1]}); geo[j * G + i] = {x: pc[0], y: pc[1]}; }
      tiles.sort(function(a, b){ return a.z - b.z; });
      var CG = ["#cfd77a", "#a7c86a", "#7fae55", "#4d8a45"];
      tiles.forEach(function(t){ var p = P[t.i], a = p.a, st = a < 5 ? 0 : a < 30 ? 1 : a < 80 ? 2 : 3, q = [proj(t.X - 0.5, t.Z - 0.5), proj(t.X + 0.5, t.Z - 0.5), proj(t.X + 0.5, t.Z + 0.5), proj(t.X - 0.5, t.Z + 0.5)];
        var col = CG[st]; if (a < 3 && p.ev === 2) col = "#4a4038"; else if (a < 3) col = "#b9a06a";
        ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); for (var z = 1; z < 4; z++) ctx.lineTo(q[z][0], q[z][1]); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(40,50,30,.12)"; ctx.lineWidth = 0.6; ctx.stroke(); });
      tiles.forEach(function(t){ var p = P[t.i], a = p.a, s = sc, hgt = sc * 2.2 * (1 - Math.exp(-a / 45));
        if (a < 3){ if (p.ev === 2 && a < 1.6){ var fa = 1 - a / 1.6; S.draw.glow(c, t.x, t.y - s * 0.3, s * 1.4, "#ff7a1a", 0.55 * fa);
            for (var sm = 0; sm < 4; sm++){ var ph2 = (T * 0.8 + sm * 0.25 + p.v) % 1, sy = t.y - s * 0.6 - ph2 * s * 2.2, sxx = t.x + Math.sin(ph2 * 5 + sm) * s * 0.25 + ph2 * s * 0.4; ctx.fillStyle = "rgba(110,110,115," + (0.32 * (1 - ph2) * fa) + ")"; ctx.beginPath(); ctx.arc(sxx, sy, s * (0.15 + ph2 * 0.35), 0, 6.2832); ctx.fill(); }
            for (var f = 0; f < 4; f++){ var fx = t.x + (f - 1.5) * s * 0.2, fh = s * (0.45 + 0.2 * Math.abs(Math.sin(T * 8 + f * 1.7))) * fa, fw = s * 0.13, fb = t.y - s * 0.05;
              var gfl = ctx.createLinearGradient(0, fb, 0, fb - fh); gfl.addColorStop(0, "rgba(255,200,60,.95)"); gfl.addColorStop(0.5, "rgba(255,120,30,.9)"); gfl.addColorStop(1, "rgba(220,50,20,.2)");
              ctx.fillStyle = gfl; ctx.beginPath(); ctx.moveTo(fx - fw, fb); ctx.quadraticCurveTo(fx - fw * 1.1, fb - fh * 0.5, fx + Math.sin(T * 6 + f) * fw * 0.6, fb - fh); ctx.quadraticCurveTo(fx + fw * 1.1, fb - fh * 0.5, fx + fw, fb); ctx.closePath(); ctx.fill(); } }
          else if (p.ev === 1){ D.cap(ctx, t.x - s * 0.35, t.y + s * 0.05, t.x + s * 0.3, t.y - s * 0.12, Math.max(2, s * 0.14), "#6b4a2e"); }
          else if (p.ev === 0){ ctx.fillStyle = "#8b6a44"; for (var st2 = -1; st2 <= 1; st2 += 2){ ctx.beginPath(); ctx.ellipse(t.x + st2 * s * 0.2, t.y, s * 0.1, s * 0.05, 0, 0, 6.2832); ctx.fill(); } }
          return; }
        if (a < 5) tree(ctx, t.x, t.y, Math.max(3, s * 0.3 * a / 5 + 3), 0, s);
        else if (a < 30) tree(ctx, t.x + (p.v - 0.5) * s * 0.3, t.y, s * (0.35 + 0.5 * (a - 5) / 25), 1, s);
        else if (a < 80) tree(ctx, t.x + (p.v - 0.5) * s * 0.3, t.y, Math.max(s * 1.1, hgt), 2, s);
        else tree(ctx, t.x, t.y, Math.max(s * 1.5, hgt), 3, s * 1.15);
      });
      /* cartouche : le nombre d'espèces en grand, et la forêt mature (maquette et modèle) */
      var nm = P.filter(function(p){ return p.a > 80; }).length, cnt = rich(d), mature = Math.exp(-d * 80) * 100;
      var cwc = mob ? 188 : 212; D.card(ctx, 10, 10, cwc, 84, {r: 10, stroke: false});
      D.T(ctx, cnt + " espèces sur 10", 20, 30, {s: mob ? 20 : 22, w: 800, c: cnt >= 9 ? "#24775a" : "#b4432f", a: "left"});
      D.T(ctx, "année " + Math.floor(year), 20, 58, {s: 12, w: 800, c: "#3b4757", a: "left"});
      D.T(ctx, "perturbation : " + S.fmt(dd.value, dd.value < 1 ? 1 : 0) + " % par an", 20, 76, {s: 11, w: 700, c: "#5f6b7a", a: "left"});
      /* courbe : nombre d'espèces selon la perturbation */
      var gw = mob ? W - cwc - 26 : 196, gh2 = 100, gx = W - gw - 10, gy = 10;
      D.card(ctx, gx, gy, gw, gh2, {r: 10, stroke: false});
      D.T(ctx, "nombre d'espèces", gx + 9, gy + 13, {s: 11, w: 800, c: "#5f6b7a", a: "left"});
      var L = gx + 12, R = gx + gw - 10, Tt = gy + 42, Bb = gy + gh2 - 20, lx = function(v){ return L + (Math.log(v) - Math.log(0.002)) / (Math.log(0.4) - Math.log(0.002)) * (R - L); }, ly = function(n){ return Bb - n / 10 * (Bb - Tt); };
      ctx.strokeStyle = "#dfe4ea"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L, Bb); ctx.lineTo(R, Bb); ctx.stroke();
      ctx.strokeStyle = "#24775a"; ctx.lineWidth = 2; ctx.beginPath(); var xmax0 = null, xmax1 = null; for (i = 0; i <= 60; i++){ var dv = Math.exp(Math.log(0.002) + (Math.log(0.4) - Math.log(0.002)) * i / 60), rv = rich(dv); if (rv === 10){ if (xmax0 === null) xmax0 = lx(dv); xmax1 = lx(dv); } if (i) ctx.lineTo(lx(dv), ly(rv)); else ctx.moveTo(lx(dv), ly(rv)); } ctx.stroke();
      if (xmax0 !== null) D.T(ctx, "maximum", (xmax0 + xmax1) / 2, ly(10) + 15, {s: 11, w: 800, c: "#24775a"});
      S.draw.glow(c, lx(d), ly(cnt), 12, "#c0321d", 0.4); D.ball(ctx, lx(d), ly(cnt), 4.5, "#c0321d");
      D.T(ctx, "rare", L, Bb + 10, {s: 11, w: 700, c: "#8a95a3", a: "left"}); D.T(ctx, "fréquente", R, Bb + 10, {s: 11, w: 700, c: "#8a95a3", a: "right"});
      /* espèces : légende compacte en deux colonnes, barres d'abondance */
      var sy0 = H - spH - 6, cols = 2, rows = 5, cw = (W - 20) / cols, chh = (spH - 6) / rows;
      D.card(ctx, 10, sy0, W - 20, spH, {r: 10, fill: "rgba(255,255,255,.9)", stroke: false});
      SP.forEach(function(s, q){ var f = frac(d, s[1], s[2]), on = f >= 0.02, x = 10 + Math.floor(q / rows) * cw, y = sy0 + 3 + (q % rows) * chh + chh / 2;
        D.ball(ctx, x + 14, y, 5, on ? s[3] : "#c3cad2");
        var name = mob ? SHORT[q] : (q === 4 ? "Saule, noisetier" : s[0]), bwx = mob ? 48 : 70;
        D.T(ctx, name, x + 25, y, {s: 11, w: 800, c: on ? "#13233a" : "#9aa6b5", a: "left"});
        if (!on) D.cap(ctx, x + 23, y, x + 27 + D.tw(ctx, name, 11, 800), y, 1.2, "rgba(150,160,170,.85)");
        ctx.fillStyle = "#e3e7ed"; D.rr(ctx, x + cw - bwx - 12, y - 3.5, bwx, 7, 3.5); ctx.fill(); ctx.fillStyle = on ? "#3f8a5a" : "#c9d0d8"; D.rr(ctx, x + cw - bwx - 12, y - 3.5, Math.max(3, bwx * Math.min(1, f / 0.6)), 7, 3.5); ctx.fill();
      });
      if (T < 7) D.tag(ctx, mob ? "Glisse : tourner · touche : couper" : "Glisse pour tourner · touche une parcelle pour la couper", W / 2, sy0 - 14, {s: 11});
      var meanA = 1 / d;
      ro.set(0, cnt + " sur " + SP.length); ro.set(1, S.fmt(meanA, 0) + " ans"); ro.set(2, S.fmt(mature, 0) + " %");
      var expl = " Forêt de plus de 80 ans : " + Math.round(nm / 1.44) + " % des parcelles sur cette maquette (tirage au hasard), " + S.fmt(mature, 0) + " % en moyenne d'après le modèle.";
      note.set((cnt >= 9 ? "Perturbations intermédiaires : toutes les classes d'âge sont représentées en assez grande surface, la richesse en espèces est maximale." : mature < 30 ? "Perturbations fréquentes : très peu de parcelles dépassent 80 ans, les espèces des forêts matures se raréfient ou disparaissent." : "Perturbations très rares : la forêt mature domine, les espèces des milieux ouverts et des jeunes stades disparaissent.") + expl, cnt >= 9 ? "ok" : "warn");
    }
    k.draw(render);
    dd.set(0.2); sample();
    var Lp = k.loop(function(dt){ T += dt;
      if (demo){ demo.t += dt; var nx = demo.ph + 1;
        if (nx < DEMO.length && demo.t >= DEMO[nx][0] - 0.9){ var u = D.ease((demo.t - DEMO[nx][0] + 0.9) / 0.9), a0 = Math.log(DEMO[demo.ph][1]), a1 = Math.log(DEMO[nx][1]); dd.set(Math.exp(a0 + (a1 - a0) * u)); if (u >= 1){ demo.ph = nx; dd.set(DEMO[nx][1]); sample(); if (nx === DEMO.length - 1) demo = null; } } }
      var yrs = dt * 2, d = dd.value / 100; year += yrs;
      P.forEach(function(p){ p.a += yrs; if (rng() < d * yrs){ p.a = 0; p.ev = Math.floor(rng() * 3); } });
      if (!drag) yaw += dt * 0.05; render(); });
    Lp.play();
  }
});

})();
