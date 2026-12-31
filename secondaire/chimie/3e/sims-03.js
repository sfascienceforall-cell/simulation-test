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
/* Chapitre 3 · Isotopes et masse atomique */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rr(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r||6); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();} }
function rng(seed){ var a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
var EL = [null,["H","hydrogène"],["He","hélium"],["Li","lithium"],["Be","béryllium"],["B","bore"],["C","carbone"],["N","azote"],["O","oxygène"],["F","fluor"],["Ne","néon"],["Na","sodium"],["Mg","magnésium"],["Al","aluminium"],["Si","silicium"],["P","phosphore"],["S","soufre"],["Cl","chlore"],["Ar","argon"],["K","potassium"],["Ca","calcium"]];
var STAB = [null,[1,2],[3,4],[6,7],[9],[10,11],[12,13],[14,15],[16,17,18],[19],[20,21,22],[23],[24,25,26],[27],[28,29,30],[31],[32,33,34,36],[35,37],[36,38,40],[39,41],[40,42,43,44,46]];
function nota(A,Z){ return "<sup>"+A+"</sup><sub>"+Z+"</sub>"+EL[Z][0]; }

/* ---------- 1 · Carte des nucléides ---------- */
/* <v8 c3-c03-carte> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : le noyau se construit nucléon par nucléon et prend sa place sur la carte (ligne = protons, colonne = neutrons) */
/* noyaux connus (qui tiennent assez longtemps pour exister), nombre de neutrons N ≤ 26, pour Z = 1 à 20 */
function suite(a, b, plus){ var r = []; for (var i = a; i <= b; i++) r.push(i); return r.concat(plus || []); }
var KN = [null, [0, 1, 2], [1, 2, 4, 6], suite(3, 6, [8]), [3].concat(suite(5, 8, [10])), [3].concat(suite(5, 10, [12, 14])), suite(3, 14, [16]), suite(5, 16), suite(5, 16), suite(8, 18, [20, 22]), suite(7, 22, [24]),
  suite(9, 24, [26]), suite(8, 26), suite(9, 26), suite(8, 26), suite(11, 26), suite(11, 26), suite(14, 26), suite(13, 26), suite(16, 26), suite(15, 26)];
var ZM = 20, NM = 26, PR = "#d2453a", NE = "#8496af", OR = "#e0913a";
/* amas compact de billes : chaque nouvelle bille se pose au plus près du centre (suite pseudo-aléatoire fixe) */
var SL = (function(){ var P = [[0, 0, 0]], s = 7, i, j, q; function R(){ s = (s * 16807) % 2147483647; return s / 2147483647; }
  while (P.length < 54){ var c = [0, 0, 0], best = null; P.forEach(function(p){ c[0] += p[0] / P.length; c[1] += p[1] / P.length; c[2] += p[2] / P.length; });
    for (i = 0; i < 260; i++){ var u = 2 * R() - 1, a = 6.2832 * R(), k = Math.sqrt(1 - u * u), d = [k * Math.cos(a), k * Math.sin(a), u], r = 0;
      for (j = 0; j < P.length; j++){ var w = [P[j][0] - c[0], P[j][1] - c[1], P[j][2] - c[2]], b = w[0] * d[0] + w[1] * d[1] + w[2] * d[2], h = b * b - (w[0] * w[0] + w[1] * w[1] + w[2] * w[2] - 1); if (h > 0) r = Math.max(r, b + Math.sqrt(h)); }
      if (!best || r < best[0]) best = [r, d]; }
    q = best[1]; P.push([c[0] + q[0] * best[0], c[1] + q[1] * best[0], c[2] + q[2] * best[0]]); }
  return P; })();
function statut(z, n){ return KN[z].indexOf(n) < 0 ? 0 : STAB[z].indexOf(z + n) >= 0 ? 2 : 1; }
function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
function pl(n, m){ return n + " " + m + (n > 1 ? "s" : ""); }
SFA.sim({
  id: "c3-c03-carte", ch: "c03", tag: "Classique",
  titre: "Construis un noyau et trouve sa place sur la carte",
  resume: "Ajoute des protons et des neutrons : le noyau grossit et change de case. Certains sont stables, d'autres radioactifs, d'autres n'existent pas.",
  but: "Glisse un proton ou un neutron dans l'atome (ou touche + et −), ou clique une case de la carte. Un proton de plus : tu montes d'une ligne, c'est un autre élément. Un neutron de plus : tu avances d'une colonne, c'est un isotope du même élément. Affiche ensuite toute la carte pour voir où sont les noyaux stables.",
  aRetenir: "Le noyau contient Z protons et N neutrons : A = Z + N. Des isotopes ont le même nombre de protons (même ligne, même élément, même chimie) mais un nombre de neutrons différent (tu reverras ce mot en Seconde). Les petits noyaux stables ont à peu près autant de neutrons que de protons (N ≈ Z). Trop loin de cette ligne, un noyau est radioactif ou n'existe pas.",
  piege: "C'est le nombre de protons Z qui fixe l'élément, pas A : le carbone 12 et le carbone 14 sont deux atomes de carbone. Ne confonds pas Z (protons) et A (protons + neutrons). Le noyau est dessiné des milliers de fois trop gros par rapport à l'atome, sinon on ne le verrait pas.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 28, i;
    var st = {Z: 6, N: 6, ap: [], an: [], z: 0, zt: 0, cam: null, rz: 6, rn: 6, ins: 0, T: 0, wake: 7, drag: null, org: null, pose: 1, vu: null, fly: null, br: 0, nz: 1};
    for (i = 0; i < ZM; i++) st.ap.push(0); for (i = 0; i < NM; i++) st.an.push(0);
    var zs = k.slider("Protons Z", 1, ZM, 1, 6, "", function(v){ stop(); choisir(v, st.N); }), ns = k.slider("Neutrons N", 0, NM, 1, 6, "", function(v){ stop(); choisir(st.Z, v); });
    var vue = k.seg("Carte", [["pres", "De près"], ["tout", "Toute la carte"]], "pres", function(v){ stop(); st.zt = v === "tout" ? 1 : 0; });
    var demo = D.demo(k, function(){ st.org = null; drive(0); }), ro = k.readouts(["Noyau", "Élément", "Protons / neutrons", "Le noyau est"]), nt = D.note(k);
    function stop(){ if (!demo.on) return; demo.stop(); st.vu = null; st.fly = null; st.br = 0; st.nz = 1; st.pose = 1; st.zt = st.z > 0.5 ? 1 : 0; vue.set(st.zt ? "tout" : "pres"); zs.set(st.Z); ns.set(st.N); }
    function choisir(z, n){ st.Z = D.clamp(z, 1, ZM); st.N = D.clamp(n, 0, NM); zs.set(st.Z); ns.set(st.N); st.wake = 9; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function pas(t, a, d){ return D.u(t, a, a + (d || 0.55)); }
    function drive(t){ var i, e = D.ease;
      for (i = 0; i < ZM; i++) st.ap[i] = i < 6 ? pas(t, 0.15 + i * 0.17) : i === 6 ? pas(t, 14, 0.7) : 0;
      for (i = 0; i < NM; i++) st.an[i] = i < 6 ? pas(t, 2.3 + i * 0.16) : i === 6 ? pas(t, 6.1, 0.7) : i === 7 ? pas(t, 8.6, 0.7) : i < 15 ? pas(t, 23.5 + (i - 8) * 0.2, 0.5) : 0;
      st.Z = t < 14 ? 6 : 7; st.N = t < 6.1 ? 6 : t < 8.6 ? 7 : t < 23.5 ? 8 : 15;
      st.z = e(D.u(t, 17, 18.7)); st.zt = t < 17 ? 0 : 1; vue.set(st.zt ? "tout" : "pres"); st.fly = null;
      /* étiquettes déjà posées sur la carte : [Z, N, départ, arrivée] */
      st.vu = {L: [[6, 6, 3.7, 4.3], [6, 7, 6.8, 7.3], [6, 8, 9.3, 9.8], [7, 8, 14.7, 15.3]], w: t - 18.5}; st.vu.L.forEach(function(q){ q[4] = D.u(t, q[2], q[3]); });
      var L = st.vu.L, a = L[0]; L.forEach(function(q){ if (t >= q[2]) a = q; }); var u = e(a[4]), b = L[Math.max(0, L.indexOf(a) - 1)]; st.rz = D.lerp(b[0], a[0], u); st.rn = D.lerp(b[1], a[1], u); st.pose = D.u(t, 3.9, 4.3);
      if (t > 23.5) st.rn = D.lerp(8, 15, D.u(t, 23.8, 25.4));
      st.br = Math.min(D.u(t, 11, 11.5), 1 - D.u(t, 13.6, 13.9)); st.nz = D.u(t, 19.9, 20.6);
      var np = 0, nn = 0; st.ap.forEach(function(v){ if (v >= 1) np++; }); st.an.forEach(function(v){ if (v >= 1) nn++; }); st.np = np; st.nn = nn; zs.set(Math.max(1, np)); ns.set(nn);
      st.ins = t > 9.3 && t < 14.4 || t > 24.6 ? 1 : 0; }
    function titre(t){ return D.titre(t, [[0, "Carbone 12, 13, 14 ?", ["on construit leurs noyaux : qu'est-ce qui change ?", "leurs noyaux : qu'est-ce qui change ?"]],
      [1.6, [["6 protons", PR], [" : du carbone", D.INK]], ["le nombre de protons fixe l'élément"]],
      [3.8, [["+ 6 neutrons : carbone 12", D.GREEN]], ["6 + 6 = 12 nucléons ; ce noyau est stable"]],
      [6.9, [["7 neutrons : carbone 13", D.GREEN]], ["toujours 6 protons ; stable lui aussi"]],
      [9.4, [["8 neutrons : carbone 14", D.OTX]], ["toujours 6 protons, mais ce noyau est radioactif", "toujours 6 protons, mais radioactif"]],
      [11.3, "Isotopes : 6, 7 ou 8 neutrons", ["même nombre de protons, donc même élément", "mêmes protons, donc même élément"]],
      [13.9, "Et un proton de plus ?", ["on ne change pas de colonne : on monte d'une ligne", "on monte d'une ligne"]],
      [15.2, [["7 protons", PR], [" : de l'azote", D.INK]], ["azote 15 : un autre élément, stable"]],
      [17.1, "Et tous les autres noyaux ?", ["la carte complète, jusqu'à 20 protons"]],
      [20.1, [["45 noyaux stables", D.GREEN]], ["de l'hydrogène au calcium, ils longent la ligne N = Z", "ils longent tous la ligne N = Z"]],
      [23.4, "Et avec 7 neutrons de plus ?", ["l'azote s'éloigne de la ligne N = Z"]],
      [25.4, [["Azote 22 : radioactif", D.OTX]], ["7 protons, 15 neutrons : trop de neutrons"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), b = null; if (type !== "move") st.wake = 9;
      (G.bt || []).forEach(function(z){ if (Math.hypot(p.x - z.x, p.y - z.y) < 17) b = z; });
      var dansAtome = G.at && Math.hypot(p.x - G.at[0], p.y - G.at[1]) < G.at[2], cs = !b && !dansAtome && G.map && D.inBox(G.map, p) ? G.cell(p) : null, nu = null, tr = null;
      if (!b) (G.tr || []).forEach(function(z){ if (Math.abs(p.x - z.x) < 26 && Math.abs(p.y - z.y) < 19) tr = z; });
      if (!b && !tr && dansAtome) (G.nu || []).forEach(function(z){ if (Math.hypot(p.x - z[0], p.y - z[1]) < G.r * 1.05) nu = z; });
      if (type === "move"){ c.cv.style.cursor = b || cs ? "pointer" : tr || nu ? "grab" : "default"; return; }
      if (type === "down"){
        if (b){ stop(); st.org = null; choisir(st.Z + (b.k === "p" ? b.d : 0), st.N + (b.k === "n" ? b.d : 0)); }
        else if (tr){ stop(); st.drag = {k: tr.k, x: p.x, y: p.y, x0: p.x, y0: p.y, src: "bac"}; }
        else if (nu){ stop(); st.drag = {k: nu[2], x: p.x, y: p.y, x0: p.x, y0: p.y, src: "noyau", pris: false}; }
        else if (cs){ stop(); st.org = null; st.drag = {k: "carte"}; choisir(cs[0], cs[1]); } }
      if (type === "drag" && st.drag){ var d = st.drag; if (d.k === "carte"){ var e = G.cell(p, 1); choisir(e[0], e[1]); }
        else { d.x = p.x; d.y = p.y; if (d.src === "noyau" && !d.pris && Math.hypot(p.x - d.x0, p.y - d.y0) > 7 && (d.k === "n" || st.Z > 1)){ d.pris = true; if (d.k === "p"){ st.ap[st.Z - 1] = 0; choisir(st.Z - 1, st.N); } else { st.an[st.N - 1] = 0; choisir(st.Z, st.N - 1); } } } }
      if (type === "up" && st.drag){ var g = st.drag; st.drag = null; var clic = g.k !== "carte" && Math.hypot(g.x - g.x0, g.y - g.y0) < 7; if (g.k !== "carte" && (g.src === "bac" && (clic || dansAtome) || g.pris && dansAtome)){ st.org = {k: g.k, i: g.k === "p" ? st.Z : st.N, x: g.x, y: g.y}; choisir(st.Z + (g.k === "p" ? 1 : 0), st.N + (g.k === "n" ? 1 : 0)); } }
      k.redraw(); });
    /* ---- dessin ---- */
    function bille(ctx, x, y, r, kd, a){ ctx.save(); if (a != null) ctx.globalAlpha *= a; var col = kd === "p" ? PR : NE;
      ctx.fillStyle = D.rad(ctx, x - r * 0.34, y - r * 0.38, r * 0.05, r * 1.4, [[0, D.shade(col, 0.62)], [0.42, col], [1, D.shade(col, -0.5)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
      if (kd === "p" && r > 6){ var s = r * 0.36; ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = Math.max(1.4, r * 0.17); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.moveTo(x, y - s); ctx.lineTo(x, y + s); ctx.stroke(); } ctx.restore(); }
    function bouton(ctx, x, y, s, col, on){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!on) ctx.globalAlpha *= 0.35; if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1.5; } D.disc(ctx, x, y, 13, dk ? "#22344f" : "#ffffff"); ctx.shadowColor = "transparent"; ctx.strokeStyle = col; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, 13, 0, 6.2832); ctx.stroke(); ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - 5, y); ctx.lineTo(x + 5, y); if (s > 0){ ctx.moveTo(x, y - 5); ctx.lineTo(x, y + 5); } ctx.stroke(); ctx.restore(); }); }
    function tuile(ctx, x, y, s, z, n, sta, lab, a){ var dk = D.dk(ctx), col = sta === 2 ? "#17805f" : sta === 1 ? (dk ? "#c07a2c" : "#f3c78d") : "#97a4b6", g = Math.max(0.7, s * 0.045); D.raw(ctx, function(){ ctx.save(); if (a != null) ctx.globalAlpha *= a; D.rr(ctx, x + g, y + g, s - 2 * g, s - 2 * g, s * 0.16);
        ctx.fillStyle = s > 22 ? D.lin(ctx, 0, y, 0, y + s, [[0, D.shade(col, 0.14)], [1, D.shade(col, -0.08)]]) : col; ctx.fill();
        if (lab) D.T(ctx, "^{" + (z + n) + "}" + EL[z][0], x + s / 2, y + s / 2 + 1.5, {s: Math.min(17, s * 0.4), w: 800, c: sta === 1 && !dk ? "#5d3300" : "#ffffff"}); ctx.restore(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, Z = st.Z, N = st.N, sta = statut(Z, N), z = D.ease(st.z), large = W >= 460, i, j;
      var MUTN = dk ? "#a9b8d0" : "#55667e", RP = dk ? "#ff8a7d" : "#b93328";
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [[maj(EL[Z][1]) + " " + (Z + N), D.INK], [sta === 2 ? " : stable" : sta === 1 ? " : radioactif" : " : n'existe pas", sta === 2 ? D.GREEN : sta === 1 ? D.OTX : D.RED]], [pl(Z, "proton") + " + " + pl(N, "neutron") + " = " + pl(Z + N, "nucléon"), Z + " p + " + N + " n = " + (Z + N) + " nucléons"]);
      D.card(ctx, 10, 90, W - 20, H - 100);
      /* ---- cadrage de la carte : de près ou entière ---- */
      var x0 = 60, yB = 572, xR = W - 20, cp = large ? 40 : 34, cf = large ? Math.min((xR - x0) / 27, 19) : Math.min((xR - x0) / 27, 10.2), s = Math.exp(D.lerp(Math.log(cp), Math.log(cf), z)), yT = D.lerp(368, yB - 20 * cf, z);
      if (z > 0.001 && 27 * cf < xR - x0) x0 += (xR - x0 - 27 * cf) / 2 * z * (large ? 0 : 1);
      var xF = Math.min(xR, x0 + 27 * s), nc = (xR - 60) / cp, nl = (yB - 368) / cp;
      /* fenêtre « de près » : elle suit la case choisie */
      if (on || !st.cam) st.cam = {n: 7.5 - nc / 2, z: 6 - nl / 2};
      else { var cm = st.cam, mg = Math.min(1.2, nl / 4), a = cm.n, b = cm.z; a = Math.min(a, N - mg); a = Math.max(a, N + 1 + mg - nc); b = Math.min(b, Z - 1 - mg); b = Math.max(b, Z + mg - nl); a = D.clamp(a, 0, 27 - nc); b = D.clamp(b, 0, ZM - nl); var su = st.zt ? 1 : 0.14; cm.n += (a - cm.n) * su; cm.z += (b - cm.z) * su; if (Math.abs(a - cm.n) + Math.abs(b - cm.z) > 0.01) st.wake = Math.max(st.wake, 0.2); }
      var kz = cp / cf > 1 ? (s - cf) / (cp - cf) : 0, n0 = st.cam.n * kz, z0 = st.cam.z * kz; function X(n){ return x0 + (n - n0) * s; } function Y(zz){ return yB - (zz - z0) * s; }   /* case (Z, N) : de X(N) à X(N+1), de Y(Z) à Y(Z−1) */
      G.map = [x0, yT, xF, yB]; G.cell = function(p, b){ var n = Math.floor((p.x - x0) / s + n0), zz = Math.floor((yB - p.y) / s + z0) + 1; if (b) return [D.clamp(zz, 1, ZM), D.clamp(n, 0, NM)]; return n >= 0 && n <= NM && zz >= 1 && zz <= ZM ? [zz, n] : null; };
      /* ---- quadrillage, ligne et colonne choisies ---- */
      ctx.save(); ctx.beginPath(); ctx.rect(x0, yT, xF - x0, yB - yT); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1b2b45" : "#f4f6f9"; ctx.fillRect(x0, yT, xF - x0, yB - yT); ctx.strokeStyle = dk ? "rgba(150,180,230,.13)" : "rgba(19,35,58,.075)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = Math.ceil(n0); X(i) <= xF; i++){ ctx.moveTo(X(i), yT); ctx.lineTo(X(i), yB); } for (i = Math.ceil(z0); Y(i) >= yT; i++){ ctx.moveTo(x0, Y(i)); ctx.lineTo(xF, Y(i)); } ctx.stroke();
        if (st.pose > 0){ ctx.globalAlpha = st.pose; ctx.fillStyle = dk ? "rgba(255,120,105,.17)" : "rgba(210,69,58,.13)"; ctx.fillRect(x0, Y(st.rz), xF - x0, s); ctx.fillStyle = dk ? "rgba(150,180,225,.20)" : "rgba(95,120,155,.20)"; ctx.fillRect(X(st.rn), Y(st.rz - 1), s, yB - Y(st.rz - 1)); ctx.globalAlpha = 1; } });
      /* ---- cases des noyaux connus ---- */
      var lab = s >= 27;
      for (i = 1; i <= ZM; i++) KN[i].forEach(function(n){ var x = X(n), y = Y(i), al = 1; if (x > xF || x + s < x0 || y > yB || y + s < yT) return;
        if (st.vu){ al = D.u(st.vu.w, (i + n) * 0.03, (i + n) * 0.03 + 0.25); st.vu.L.forEach(function(q){ if (q[0] === i && q[1] === n && q[4] >= 1) al = 1; }); if (al <= 0) return; }
        var dedans = x >= x0 - 1 && x + s <= xF + 1 && y >= yT - 1 && y + s <= yB + 1; tuile(ctx, x, y, s, i, n, statut(i, n), lab && dedans, al * (lab && !dedans ? 0.55 : 1)); });
      if (st.nz * z > 0.01){ ctx.save(); ctx.globalAlpha = st.nz * z; D.line(ctx, [[X(0.5), Y(-0.5)], [X(20.9), Y(19.9)]], D.INK, 1.8, [6, 5]); ctx.restore(); }
      /* case choisie */
      if (st.pose > 0){ ctx.save(); ctx.globalAlpha = st.pose; var ec = on ? 0 : 1; if (!on && sta === 0) D.raw(ctx, function(){ D.line(ctx, [[X(N) + s * 0.3, Y(Z) + s * 0.3], [X(N) + s * 0.7, Y(Z) + s * 0.7]], RP, 2.4); D.line(ctx, [[X(N) + s * 0.7, Y(Z) + s * 0.3], [X(N) + s * 0.3, Y(Z) + s * 0.7]], RP, 2.4); });
        ctx.strokeStyle = D.INK; ctx.lineWidth = s > 22 ? 3 : 2.4; D.rr(ctx, X(st.rn), Y(st.rz), s, s, s * 0.18); ctx.stroke(); ctx.restore(); }
      if (st.br > 0){ ctx.save(); ctx.globalAlpha = st.br; ctx.strokeStyle = D.BLUE; ctx.lineWidth = 3; D.rr(ctx, X(6) - 5, Y(6) - 5, 3 * s + 10, s + 10, 9); ctx.stroke(); D.tag(ctx, "isotopes du carbone", X(7.5), Y(6) - 19, {s: 14, bg: D.BLUE}); ctx.restore(); }
      ctx.restore();
      if (st.nz > 0 && z > 0.5 && X(20.6) < xF - 24){ ctx.save(); ctx.globalAlpha = st.nz * (z - 0.5) * 2; D.T(ctx, "N = Z", X(20.6), yT - 10, {s: 14, w: 800, halo: true}); ctx.restore(); }
      /* ---- axes ---- */
      D.raw(ctx, function(){ D.line(ctx, [[x0, yT - 4], [x0, yB], [xF, yB]], dk ? "#8a97aa" : "#5f6b7a", 1.5); });
      var pz = s >= 17 ? 1 : 2, pn = s >= 27 ? 1 : s >= 14 ? 2 : 4, bon = st.pose > 0.5; ctx.save();
      for (i = 1; i <= ZM; i++){ var yy = Y(i - 0.5), se = bon && i === Math.round(st.rz); if (yy < yT + (se ? 0 : 5) || yy > yB - (se ? 0 : 4) || !se && (i % pz || bon && Math.abs(yy - Y(Math.round(st.rz) - 0.5)) < 13)) continue; D.T(ctx, i, x0 - 6, yy, {s: se ? 14 : 12.2, w: se ? 800 : 600, c: se ? RP : D.MUT, a: "right"}); D.T(ctx, EL[i][0], x0 - 42, yy, {s: se ? 14 : 12.2, w: 800, c: se ? RP : MUTN, a: "left"}); }
      for (i = 0; i <= NM; i++){ var xx = X(i + 0.5), sn = bon && i === Math.round(st.rn); if (xx < x0 + 3 || xx > xF - 3 || !sn && (i % pn || bon && Math.abs(xx - X(Math.round(st.rn) + 0.5)) < 17)) continue; D.T(ctx, i, xx, yB + 12, {s: sn ? 15 : 12.2, w: sn ? 800 : 600, c: sn ? D.INK : D.MUT}); }
      ctx.restore(); D.T(ctx, "nombre de neutrons N  →", xF, yB + 29, {s: 13, w: 800, c: MUTN, a: "right"}); D.T(ctx, "protons Z  ↑", 20, yB + 29, {s: 13, w: 800, c: RP, a: "left"});
      /* ---- légende : en ligne au-dessus de la carte, ou dans le coin vide de la grande carte ---- */
      var LG = [["stable", 2], ["radioactif", 1], [large ? "n'existe pas" : "aucun", 0]], lx = 24, col = large ? z : 0;
      LG.forEach(function(q, m){ function un(x, y, al){ if (al <= 0.02) return; ctx.save(); ctx.globalAlpha *= al; if (q[1]) tuile(ctx, x, y - 7, 14, 6, 6, q[1], false); else D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(150,180,230,.5)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1.2; D.rr(ctx, x + 1, y - 6, 12, 12, 2); ctx.stroke(); }); D.T(ctx, q[0], x + 19, y, {s: 13, w: 700, a: "left"}); ctx.restore(); }
        un(lx, 353, 1 - col * 2); if (large) un(X(19) + 4, yB - 78 + m * 24, (col - 0.85) / 0.15); lx += 19 + D.tw(ctx, q[0], 13, 700) + 14; });
      /* ---- atome ---- */
      var R = large ? D.lerp(106, 92, z) : 98, ax = large ? D.lerp(W / 2, x0 + 4 + 92, z) : W / 2, ay = large ? D.lerp(204, 199, z) : 199, r = R * 0.133, rot = st.T * 0.45, ph = 0.42, cr = Math.cos(rot), sr = Math.sin(rot), cp2 = Math.cos(ph), sp = Math.sin(ph);
      G.at = [ax, ay, R]; G.r = r;
      D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, ax, ay, 0, R, dk ? [[0, "rgba(90,150,235,.05)"], [0.62, "rgba(90,150,235,.20)"], [0.85, "rgba(90,150,235,.16)"], [1, "rgba(90,150,235,0)"]] : [[0, "rgba(26,95,168,.03)"], [0.62, "rgba(26,95,168,.15)"], [0.85, "rgba(26,95,168,.12)"], [1, "rgba(26,95,168,0)"]]); ctx.beginPath(); ctx.arc(ax, ay, R, 0, 6.2832); ctx.fill(); });
      for (i = 0; i < ZM; i++) if (st.ap[i] > 0){ var re = R * (0.71 + 0.21 * ((i * 0.618) % 1)), an = i * 2.39996 + st.T * 0.55 + 0.25 * Math.sin(st.T * 0.9 + i * 1.7), ex = ax + re * Math.cos(an), ey = ay + re * Math.sin(an); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = st.ap[i]; ctx.fillStyle = D.rad(ctx, ex - 1.4, ey - 1.6, 0.3, 5, dk ? [[0, "#e4f0ff"], [1, "#5fa3f0"]] : [[0, "#a9cdf2"], [1, "#1a5fa8"]]); ctx.beginPath(); ctx.arc(ex, ey, 4.6, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
      /* halo du noyau : vert s'il est stable, orange s'il est radioactif */
      var np = 0, nn = 0; st.ap.forEach(function(v){ np += v; }); st.an.forEach(function(v){ nn += v; }); var RN = r * 1.75 * Math.pow(Math.max(1, np + nn), 1 / 3) + 4, bat = on ? st.vu.L[0][4] > 0 : true, vis = on && t > 23.4 && t < 25.4 ? 1 : sta, comp = Math.abs(np - Z) < 0.01 && Math.abs(nn - N) < 0.01;
      if (bat && comp && vis) D.raw(ctx, function(){ var hc = vis === 2 ? "#17805f" : "#e08a1e"; ctx.fillStyle = D.rad(ctx, ax, ay, RN * 0.6, RN + 17, [[0, D.rgba(hc, 0.5)], [1, D.rgba(hc, 0)]]); ctx.beginPath(); ctx.arc(ax, ay, RN + 17, 0, 6.2832); ctx.fill(); });
      /* bacs de protons et de neutrons */
      var ty = large ? D.lerp(318, 166, z) : 318, xp = large ? D.lerp(68, W - 20 - 152, z) : 66, xn = large ? D.lerp(W - 68, W - 20 - 47, z) : W - 66; G.bt = []; G.tr = [];
      [["p", xp, "protons", Z > 1, Z < ZM, RP], ["n", xn, "neutrons", N > 0, N < NM, MUTN]].forEach(function(q){ D.T(ctx, q[2], q[1], ty - 27, {s: 14, w: 800, c: q[5]}); D.raw(ctx, function(){ D.rr(ctx, q[1] - 47, ty - 17, 94, 34, 17); ctx.fillStyle = dk ? "#20314c" : "#edf1f6"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.10)"; ctx.lineWidth = 1; ctx.stroke(); bille(ctx, q[1] - 9, ty + 2, 9.5, q[0]); bille(ctx, q[1] + 9, ty + 2, 9.5, q[0]); bille(ctx, q[1], ty - 5, 9.5, q[0]); });
        bouton(ctx, q[1] - 33, ty, -1, q[5], q[3]); bouton(ctx, q[1] + 33, ty, 1, q[5], q[4]); G.bt.push({k: q[0], d: -1, x: q[1] - 33, y: ty}, {k: q[0], d: 1, x: q[1] + 33, y: ty}); G.tr.push({k: q[0], x: q[1], y: ty}); if (!on && !st.drag) D.appel(ctx, q[1], ty, 17, q[0] === "p" ? D.RED : D.BLUE, st.T + (q[0] === "p" ? 0 : 0.6)); });
      /* nucléons */
      var B = [], sx = 0, sy = 0, sz = 0, sw = 0, gon = comp && bat && !on ? (sta === 0 ? 1.3 + 0.14 * Math.sin(st.T * 5) : 1) : 1, tr = comp && bat ? (vis === 1 ? 0.9 : sta === 0 && !on ? 2 : 0) : 0;
      function prendre(A, off, kd, tx){ A.forEach(function(v, i){ if (v <= 0) return; var P = SL[2 * i + off], e = D.ease(v), o = st.org && st.org.k === kd && st.org.i === i ? st.org : null; sx += P[0] * e; sy += P[1] * e; sz += P[2] * e; sw += e; B.push({p: P, e: e, k: kd, i: i, ox: o ? o.x : tx, oy: o ? o.y : ty}); }); }
      prendre(st.ap, 0, "p", xp); prendre(st.an, 1, "n", xn); sw = sw || 1;
      B.forEach(function(b){ var x = b.p[0] - sx / sw, y = b.p[1] - sy / sw, q = b.p[2] - sz / sw, x1 = x * cr + q * sr, z1 = -x * sr + q * cr, y1 = y * cp2 - z1 * sp; b.d = y * sp + z1 * cp2; var f = 1.86 * r * gon, w = b.i * 1.7 + (b.k === "p" ? 0 : 3); b.x = D.lerp(b.ox, ax + x1 * f + tr * Math.sin(st.T * 31 + w), b.e); b.y = D.lerp(b.oy, ay + y1 * f + tr * Math.cos(st.T * 27 + w * 1.3), b.e) ; if (b.e < 1) b.d += 9; });
      B.sort(function(a, b){ return a.d - b.d; }); G.nu = B.map(function(b){ return [b.x, b.y, b.k]; }); D.raw(ctx, function(){ B.forEach(function(b){ bille(ctx, b.x, b.y, r * (1 + 0.035 * D.clamp(b.d, -3, 3)), b.k); }); if (st.drag && st.drag.k !== "carte" && (st.drag.src === "bac" || st.drag.pris)) bille(ctx, st.drag.x, st.drag.y, r * 1.12, st.drag.k); });
      /* écriture du noyau : A en haut, Z en bas, symbole */
      var ecr = !on || t > 1.6, cA = on ? st.nn + st.np : Z + N, cZ = on ? st.np : Z; if (ecr){ var gx = 24, w1 = Math.max(D.tw(ctx, String(cA), 18, 800), D.tw(ctx, String(cZ), 18, 800)); D.T(ctx, on && t < 3.8 ? "?" : cA, gx + w1, 113, {s: 18, w: 800, a: "right", c: on && t < 3.8 ? D.MUT : D.INK}); D.T(ctx, cZ, gx + w1, 135, {s: 18, w: 800, c: RP, a: "right"}); D.T(ctx, EL[cZ || 1][0], gx + w1 + 3, 124, {s: 34, w: 800, a: "left"}); }
      /* électrons : autant que de protons */
      var ne = on ? Math.round(np) : Z, le = pl(ne, "électron") + " (−)", yl = large ? D.lerp(326, 306, z) : 318, xl = ax; if (ne > 0) D.T(ctx, le, xl, yl, {s: 13, w: 800, c: D.BLUE, halo: true});
      /* étiquette qui part du noyau vers sa case */
      if (on) st.vu.L.forEach(function(q){ if (q[4] <= 0 || q[4] >= 1) return; var u = D.ease(q[4]), tx = X(q[1]) + s / 2, tyy = Y(q[0]) + s / 2, sz2 = s * D.lerp(1.25, 1, u); tuile(ctx, D.lerp(ax, tx, u) - sz2 / 2, D.lerp(ay, tyy, u) - sz2 / 2, sz2, q[0], q[1], statut(q[0], q[1]), true); });
      V.end(); cases(on, t, sta);
    }
    function cases(on, t, sta){ var Z = on ? st.np : st.Z, N = on ? st.nn : st.N, pr = true;
      if (on) pr = t > 4.3 && t < 6.1 || t > 7.3 && t < 8.6 || t > 9.8 && t < 14 || t > 15.3 && t < 23.5 || t > 25.4;
      ro.set(0, pr ? nota(Z + N, Z) : "?"); ro.set(1, on && t < 1.6 || !Z ? "?" : EL[Z][1]); ro.set(2, on && t < 1.6 ? "?" : Z + " p / " + N + " n"); ro.set(3, pr ? ["inexistant", "radioactif", "stable"][sta] : "?");
      if (on && t < 4.3) nt("Le noyau se construit avec des protons (rouges, +) et des neutrons (gris). Il est dessiné des milliers de fois trop gros par rapport à l'atome.");
      else if (on && !pr) nt("Regarde la case : un neutron de plus décale d'une colonne, un proton de plus fait monter d'une ligne.");
      else { var nm = "<b>" + maj(EL[Z][1]) + " " + (Z + N) + "</b>" + (Z === 1 && N === 1 ? " (deutérium)" : Z === 1 && N === 2 ? " (tritium)" : ""), si = STAB[Z].map(function(a){ return EL[Z][0] + "-" + a; }).join(", "), iso = " Isotope" + (STAB[Z].length > 1 ? "s stables" : " stable") + " de cet élément : " + si + ".", vib = " (Les tremblements du dessin sont une convention.)";
        nt(sta === 2 ? nm + " : noyau stable, il ne change pas avec le temps." + iso : sta === 1 ? nm + " : noyau radioactif, il finit par se désintégrer." + iso + vib : nm + " : aucun noyau connu ne tient avec " + pl(Z, "proton") + " et " + pl(N, "neutron") + ", il se défait aussitôt." + iso + vib, sta === 2 ? "ok" : "warn"); } }
    function suivre(A, n, dt){ var i, v, L = A.length; for (i = 0; i < L; i++){ v = A[i]; if (i < n && v < 1 && (i === 0 || A[i - 1] > 0.22 || A[i - 1] >= 1)) A[i] = Math.min(1, v + dt * 2.4); } for (i = L - 1; i >= n; i--) if (A[i] > 0 && (i === L - 1 || A[i + 1] < 0.8)) A[i] = Math.max(0, A[i] - dt * 3.4); }
    drive(0); k.draw(function(){ st.wake = Math.max(st.wake, 9); render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { suivre(st.ap, st.Z, dt); suivre(st.an, st.N, dt); if (st.org && (st.org.k === "p" ? st.ap : st.an)[st.org.i] >= 1) st.org = null; var e = Math.min(1, dt * 11); st.rz += (st.Z - st.rz) * e; st.rn += (st.N - st.rn) * e; st.z = st.zt > st.z ? Math.min(1, st.z + dt / 1.1) : Math.max(0, st.z - dt / 1.1); }
      render(); }).play();
  }
});
})();
/* </v8 c3-c03-carte> */

/* ---------- 2 · Masse atomique moyenne : la balance ---------- */
var ISO = {
  cl:{n:"Chlore", s:"Cl", m:[35,37], a:75.8, tab:35.45},
  cu:{n:"Cuivre", s:"Cu", m:[63,65], a:69.2, tab:63.55},
  br:{n:"Brome", s:"Br", m:[79,81], a:50.7, tab:79.90},
  b:{n:"Bore", s:"B", m:[10,11], a:19.9, tab:10.81},
  li:{n:"Lithium", s:"Li", m:[6,7], a:7.6, tab:6.94}
};
SFA.sim({
  id:"c3-c03-balance", ch:"c03", tag:"Modèle",
  titre:"La masse atomique, c'est une moyenne : la balance isotopique",
  resume:"Un échantillon de 100 atomes posé sur une balance à fléau graduée en masse : le point d'équilibre est la masse atomique moyenne.",
  but:"Chaque bille est un atome, posée sur la règle à la graduation de sa masse (35 u ou 37 u pour le chlore). Change l'abondance de l'isotope léger (curseur ou barre colorée) : le fléau penche, puis le pivot glisse jusqu'au point d'équilibre, qui donne la masse atomique moyenne. Tu peux aussi déplacer le pivot toi-même et chercher l'équilibre.",
  aRetenir:"Masse atomique moyenne = (abondance₁ × m₁) + (abondance₂ × m₂) avec des abondances exprimées en fractions de 1. Elle est comprise entre les masses des isotopes et n'est en général pas un nombre entier : elle penche vers l'isotope le plus abondant.",
  piege:"Le chlore ne contient pas d'atome de masse 35,5 : aucun atome n'a cette masse. C'est une moyenne sur un grand nombre d'atomes. Ici on utilise les nombres de masse (35 et 37) comme masses des isotopes : l'écart avec la valeur du tableau est inférieur à 0,1 u. Sur la balance, chaque atome compte pour un même poids et sa position sur la règle représente sa masse : c'est un modèle de calcul de moyenne, pas une pesée d'atomes.",
  build:function(k,S){
    var D = LABC, c = k.canvas(500, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? (w >= 440 ? 502 : 492) : 500; });
    var KEYS = Object.keys(ISO), C1 = "#4f78b8", C2 = "#c0645a";
    var st = {xf:null, th:0, om:0, follow:true, fdel:0, drag:null, T:0, dt:0, hint:true, a0:null, M0:null}, G = {};
    function stop(){ demo.stop(); }
    var el = k.select("Élément", KEYS.map(function(i){ return [i, ISO[i].n + " (" + ISO[i].m[0] + " et " + ISO[i].m[1] + ")"]; }), "cl", function(){ stop(); sl.set(ISO[el.value].a); st.follow = true; st.fdel = 0; st.xf = null; });
    var sl = k.slider("Abondance de l'isotope léger", 0, 100, 0.1, 75.8, "%", function(){ stop(); st.follow = true; st.fdel = 1.0; });
    k.button("Valeur naturelle", function(){ stop(); sl.set(ISO[el.value].a); st.follow = true; st.fdel = 1.0; }, true);
    var demo = D.demo(k, function(){ el.set("cl"); st.dt = 0; demoStart(); });
    var ro = k.readouts(["Masse moyenne", "Valeur du tableau", "Écart", "Isotope dominant"]);
    var nt = k.note("", "");
    function fx(v, d){ var t = (Math.round(v * Math.pow(10, d) + (v < 0 ? -1e-7 : 1e-7)) / Math.pow(10, d)).toFixed(d); if (/^-0[.,]?0*$/.test(t)) t = t.slice(1); return t.replace(".", ",").replace("-", "−"); }
    function meanOf(a){ var e = ISO[el.value]; return a / 100 * e.m[0] + (1 - a / 100) * e.m[1]; }
    function mean(){ return meanOf(sl.value); }
    function inR(R, pt){ return R && pt.x >= R.x && pt.x <= R.x + R.w && pt.y >= R.y && pt.y <= R.y + R.h; }
    /* démonstration : on part d'une abondance éloignée, à l'équilibre ; l'abondance change, pivot bloqué : le fléau penche ; puis le pivot glisse */
    function startA(){ var a = ISO[el.value].a; return Math.max(5, Math.min(85, a > 50 ? a - 35 : a + 35)); }
    function demoStart(){ st.a0 = startA(); sl.set(st.a0); st.M0 = meanOf(st.a0); st.xf = st.M0; st.th = 0; st.om = 0; st.follow = false; }
    demoStart();
    c.pointer(function(type, pt){
      var onF = inR(G.fulc, pt), onB = inR(G.bar, pt);
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : onF ? "grab" : onB ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (onF){ stop(); st.drag = "f"; st.follow = false; st.hint = false; } else if (onB){ stop(); st.drag = "b"; st.follow = true; st.fdel = 1.0; } }
      if (type === "drag" && st.drag){ var e = ISO[el.value];
        if (st.drag === "f"){ var v = G.inv(pt.x); v = D.clamp(v, e.m[0], e.m[1]); if (Math.abs(v - mean()) < 0.012) v = mean(); st.xf = v; }
        else { sl.set(Math.round(D.clamp((pt.x - G.bar.x) / G.bar.w, 0, 1) * 1000) / 10); st.fdel = 1.0; }
        render(); }
      if (type === "up") st.drag = null;
    });
    /* tas d'atomes : rangées qui raccourcissent d'une bille toutes les trois rangées */
    function heap(n, rb, w){ var pos = [], N0 = Math.max(4, Math.floor(w / (2 * rb))), j = 0, cnt = 0;
      while (cnt < n){ var cap = Math.max(1, N0 - Math.floor(j / 3)), take = Math.min(cap, n - cnt);
        for (var q = 0; q < take; q++) pos.push([(q - (take - 1) / 2) * 2 * rb, -rb - j * rb * 1.72]);
        cnt += take; j++; }
      return pos; }
    /* rayon des billes : le plus grand pour lequel un tas de 100 atomes tient sous l'étiquette (le même pour les deux plateaux, quelle que soit l'abondance) */
    function heapR(w, hmax){ for (var rb = 6.2; rb > 3; rb -= 0.1){ var H0 = heap(100, rb, w); if (-H0[99][1] + rb <= hmax) return rb; } return 3; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, wide = W >= 440, dk = D.dk(ctx), e = ISO[el.value], m1 = e.m[0], m2 = e.m[1], a = sl.value / 100, M = mean(), i;
      if (st.xf === null) st.xf = M;
      var n1 = Math.round(sl.value), n2 = 100 - n1, bal = Math.abs(st.xf - M) < 0.006 && Math.abs(st.th) < 0.012, moving = st.follow && st.fdel <= 0 && Math.abs(st.xf - M) >= 0.006 || st.drag === "f" || (demo.on && st.dt > 2.6 && st.dt < 4.6);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : un seul chiffre-clé ---- */
      var hh = wide ? 70 : 64, big = "M = " + fx(M, 2) + " u", small = fx(sl.value, 1) + " % de " + e.s + "-" + m1 + " et " + fx(100 - sl.value, 1) + " % de " + e.s + "-" + m2;
      D.head(ctx, 10, 10, W - 20, hh, big, small, {bs:wide ? 26 : 22, ss:wide ? 14 : 12.5});
      var en = e.n.toLowerCase(), ens = wide ? 17 : 14;
      if (D.tw(ctx, big, wide ? 26 : 22, 800) + D.tw(ctx, en, ens, 800) + 60 < W) D.T(ctx, en, W - 26, 10 + hh * 0.38, {s:ens, w:800, a:"right", c:D.BLUE});
      /* ---- balance à fléau ---- */
      var by0 = 10 + hh + 10, bh0 = mob ? 296 : 290; D.card(ctx, 10, by0, W - 20, bh0, {fill:"rgba(255,255,255,.9)"});
      var lo = m1 - 0.4, hi = m2 + 0.4, x0 = 30, x1 = W - 30;
      function X(v){ return x0 + (v - lo) / (hi - lo) * (x1 - x0); }
      G.inv = function(px){ return lo + (px - x0) / (x1 - x0) * (hi - lo); };
      var bench = by0 + bh0 - 32, baseH = 16, colTop = bench - baseH - 2 - 42, pyv = colTop - 14, pxv = X(st.xf);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#2c3849" : D.lin(ctx, 0, bench - 4, 0, bench + 4, [[0, "#c9d1dc"], [1, "#aab4c2"]]); D.rr(ctx, x0 - 6, bench - 3, x1 - x0 + 12, 7, 3); ctx.fill(); });
      D.shadow(ctx, pxv, bench + 3, 44, 5, 0.25);
      D.box(ctx, pxv - 38, bench - baseH - 2, 76, baseH, "#c3cad4", 5);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, pxv - 5, 0, pxv + 5, 0, dk ? [[0, "#3a4658"], [0.5, "#8a97aa"], [1, "#2c3849"]] : [[0, "#8d97a5"], [0.5, "#f3f5f8"], [1, "#7d8796"]]); ctx.fillRect(pxv - 5, colTop, 10, bench - baseH - 2 - colTop); });
      /* fléau gradué : chiffres dans la moitié haute, traits depuis le bas */
      var th = st.th, bTh = 22, sep = (x1 - x0) / (hi - lo);
      ctx.save(); ctx.translate(pxv, pyv); ctx.rotate(th);
      var bl = X(lo) - pxv - 6, br = X(hi) - pxv + 6;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
        ctx.fillStyle = D.lin(ctx, 0, -bTh, 0, 0, dk ? [[0, "#5d6b80"], [0.45, "#3a4658"], [1, "#253041"]] : [[0, "#f7f9fb"], [0.45, "#d8dee6"], [1, "#b3bcc8"]]); D.rr(ctx, bl, -bTh, br - bl, bTh, 4); ctx.fill(); ctx.restore();
        ctx.strokeStyle = dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; D.rr(ctx, bl, -bTh, br - bl, bTh, 4); ctx.stroke(); });
      for (var v = Math.ceil(lo * 10); v <= Math.floor(hi * 10); v++){ var vx = X(v / 10) - pxv, mj = v % 10 === 0, md = v % 5 === 0;
        D.line(ctx, [[vx, 0], [vx, -(mj ? 8 : md ? 5.5 : 3.5)]], "rgba(19,35,58," + (mj ? 0.8 : 0.45) + ")", mj ? 1.4 : 1); }
      for (v = Math.ceil(lo); v <= hi; v++) D.T(ctx, String(v), X(v) - pxv, -bTh + 7.5, {s:11.5, w:800, c:D.INK});
      [[m1, n1, C1], [m2, n2, C2]].forEach(function(g){ var gx = X(g[0]) - pxv, cw = Math.min(150, sep * 0.95), rb = heapR(cw - 10, pyv - bTh - 11 - by0 - 36), gy = -bTh - 2; g.top = -bTh - 11;
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : D.lin(ctx, 0, gy - 10, 0, gy, [[0, "rgba(236,241,247,.95)"], [1, "rgba(196,206,219,.95)"]]); ctx.beginPath(); ctx.moveTo(gx - cw / 2, gy - 9); ctx.lineTo(gx + cw / 2, gy - 9); ctx.lineTo(gx + cw / 2 - 6, gy); ctx.lineTo(gx - cw / 2 + 6, gy); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = dk ? "rgba(150,180,230,.35)" : "rgba(19,35,58,.35)"; ctx.lineWidth = 1.2; ctx.stroke(); });
        heap(g[1], rb, cw - 10).forEach(function(p2){ D.ball(ctx, gx + p2[0], gy - 9 + p2[1] + 1, rb, g[2]); g.top = Math.min(g.top, gy - 9 + p2[1] - rb); }); G["top" + g[0]] = g.top; });
      ctx.restore();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, pyv, 0, colTop + 2, dk ? [[0, "#8a97aa"], [1, "#3a4658"]] : [[0, "#5f6b7a"], [1, "#2e3540"]]); ctx.beginPath(); ctx.moveTo(pxv, pyv); ctx.lineTo(pxv + 9, colTop + 2); ctx.lineTo(pxv - 9, colTop + 2); ctx.closePath(); ctx.fill(); });
      G.fulc = {x:pxv - 40, y:colTop - 18, w:80, h:bench - colTop + 18};
      [[m1, n1, C1], [m2, n2, C2]].forEach(function(g){ var t1 = e.s + "-" + g[0] + " · " + g[1] + " atome" + (g[1] > 1 ? "s" : ""), lw = D.tagW(ctx, t1, {s:11.5}), gx0 = X(g[0]) - pxv, gt = G["top" + g[0]], gx = pxv + gx0 * Math.cos(th) - gt * Math.sin(th), ly = pyv + gx0 * Math.sin(th) + gt * Math.cos(th) - 15;
        D.tag(ctx, t1, D.clamp(gx, 10 + lw / 2 + 4, W - 10 - lw / 2 - 4), Math.max(by0 + 14, ly), {s:11.5, c:g[2]}); });
      var ptxt = bal ? "équilibre : pivot à " + fx(M, 2) + " u" : moving ? "le pivot glisse…" : "le fléau penche", pw2 = D.tagW(ctx, ptxt, {s:12.5});
      D.tag(ctx, ptxt, D.clamp(pxv, 14 + pw2 / 2, W - 14 - pw2 / 2), bench + 17, {s:12.5, c:bal ? D.GREEN : moving ? D.ORANGE : D.RED});
      if (st.hint && !demo.on && !bal){ var ht = "↔ glisse le pivot", rt = pxv < W / 2; D.T(ctx, ht, rt ? pxv + 44 : pxv - 44, bench - baseH - 9, {s:11, w:700, c:D.MUT, a:rt ? "left" : "right"}); }
      /* ---- barre d'abondance + calcul ---- */
      var cy0 = by0 + bh0 + 10, ch0 = H - cy0 - 10; D.card(ctx, 10, cy0, W - 20, ch0);
      var bx = 26, bw = W - 52, byy = cy0 + 26, bhh = 12, sx = bx + bw * a;
      G.bar = {x:bx, y:byy - 14, w:bw, h:bhh + 24};
      D.T(ctx, e.s + "-" + m1 + " : " + fx(sl.value, 1) + " %", bx, cy0 + 13, {s:12, w:800, c:C1, a:"left"});
      D.T(ctx, e.s + "-" + m2 + " : " + fx(100 - sl.value, 1) + " %", bx + bw, cy0 + 13, {s:12, w:800, c:C2, a:"right"});
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, byy, bw, bhh, 6); ctx.clip(); ctx.fillStyle = C1; ctx.fillRect(bx, byy, sx - bx, bhh); ctx.fillStyle = C2; ctx.fillRect(sx, byy, bx + bw - sx, bhh); ctx.restore(); });
      D.grip(ctx, sx, byy + bhh / 2, D.INK, 7.5);
      var f1 = "M = " + fx(a, 3) + " × " + m1 + " + " + fx(1 - a, 3) + " × " + m2 + " = " + fx(M, 2) + " u", fs = wide ? 15 : 13;
      while (fs > 11 && D.tw(ctx, f1, fs, 800) > W - 44) fs -= 0.5;
      D.T(ctx, f1, W / 2, byy + bhh + 20, {s:fs, w:800, c:D.INK});
      var gl2 = fx(sl.value, 1) + " % ≈ " + n1 + " atome" + (n1 > 1 ? "s" : "") + " sur 100 · tableau : " + fx(e.tab, 2) + " u", gls = 11.5; while (gls > 11 && D.tw(ctx, gl2, gls, 600) > W - 40) gls -= 0.5;
      D.T(ctx, gl2, W / 2, byy + bhh + 40, {s:gls, w:600, c:D.MUT});
      /* ---- lectures ---- */
      ro.set(0, fx(M, 2) + " u"); ro.set(1, fx(e.tab, 2) + " u"); ro.set(2, (M - e.tab >= 0 ? "+" : "") + fx(M - e.tab, 2) + " u");
      ro.set(3, a > 0.5 ? e.s + "-" + m1 + " domine" : a < 0.5 ? e.s + "-" + m2 + " domine" : "égalité");
      nt.set("M = " + fx(a, 3) + " × " + m1 + " + " + fx(1 - a, 3) + " × " + m2 + " = <b>" + fx(M, 2) + " u</b>, entre " + m1 + " u et " + m2 + " u, plus près de l'isotope le plus abondant. Valeur du tableau pour " + e.n.toLowerCase() + " : " + fx(e.tab, 2) + " u (abondance naturelle de " + e.s + "-" + m1 + " : " + fx(e.a, 1) + " %)." + (bal ? "" : " Le pivot n'est pas au point d'équilibre : le fléau penche du côté où il y a le plus d'atomes « en levier »."), bal ? "ok" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt; var e = ISO[el.value], M;
      if (demo.on){ st.dt += dt; var tEnd = el.value === "cl" ? 9.6 : 8.6;
        if (st.dt >= 0.3 && st.dt < 0.8) sl.set(Math.round((st.a0 + (e.a - st.a0) * D.ease((st.dt - 0.3) / 0.5)) * 10) / 10);
        else if (st.dt >= 0.8 && Math.abs(sl.value - e.a) > 0.01) sl.set(e.a);
        if (st.dt < 2.6) st.xf = st.M0; else st.xf = D.lerp(st.M0, mean(), D.ease((st.dt - 2.6) / 2));
        if (st.dt > tEnd){ el.set(KEYS[(KEYS.indexOf(el.value) + 1) % KEYS.length]); st.dt = 0; demoStart(); } }
      M = mean();
      if (!demo.on && st.follow && st.drag !== "f" && st.xf !== null){ if (st.fdel > 0) st.fdel -= dt; else { var d = M - st.xf; st.xf += Math.abs(d) < 0.006 ? d : d * Math.min(1, dt * 2.2); } }
      var tgt = D.clamp((M - (st.xf === null ? M : st.xf)) * 0.3, -0.14, 0.14), n = Math.ceil(dt / 0.008), h = dt / n;
      for (var i = 0; i < n; i++){ st.om += (-(st.th - tgt) * 81 - st.om * 4.5) * h; st.th += st.om * h; }
      st.th = D.clamp(st.th, -0.2, 0.2);
      render(); });
    lp.play();
  }
});

/* ---------- 3 · Spectromètre de masse ---------- */
var SM = {
  cl:{n:"Chlore", s:"Cl", iso:[[35,75.8],[37,24.2]]},
  br:{n:"Brome", s:"Br", iso:[[79,50.7],[81,49.3]]},
  cu:{n:"Cuivre", s:"Cu", iso:[[63,69.2],[65,30.8]]},
  ne:{n:"Néon", s:"Ne", iso:[[20,90.5],[21,0.3],[22,9.2]]},
  mg:{n:"Magnésium", s:"Mg", iso:[[24,79.0],[25,10.0],[26,11.0]]}
};
SFA.sim({
  id:"c3-c03-spectro", ch:"c03", tag:"Original",
  titre:"Spectromètre de masse : mesurer les isotopes",
  resume:"Des ions sont déviés par un champ magnétique : fais varier le champ pour amener chaque isotope sur le détecteur.",
  but:"Fais varier le champ magnétique (ou lance le balayage). Chaque isotope arrive sur le détecteur pour une valeur précise du champ : la hauteur du pic donne l'abondance.",
  aRetenir:"Plus un ion est lourd, moins il est dévié et plus il atterrit loin. Le spectre de masse a un pic par isotope ; la hauteur du pic mesure l'abondance. On en déduit la masse atomique moyenne, comme dans la balance.",
  piege:"Le spectromètre mesure des ions, pas des atomes neutres (ils sont ionisés avant). Ici le détecteur est fixe et c'est le champ qui varie ; les hauteurs sont des abondances relatives, pas des masses. Modèle simplifié : la relation masse–champ est de la forme m ∝ B², et l'écart entre trajectoires est amplifié sur le schéma.",
  build:function(k,S){
    var c = k.canvas(380);
    var el = k.select("Élément analysé", Object.keys(SM).map(function(i){return [i,SM[i].n];}), "cl", function(){ setup(); });
    var bs = k.slider("Champ magnétique B (unités relatives)", 0.9, 1.1, 0.0005, 1, "");
    var ro = k.readouts(["Masse qui arrive au détecteur","Signal","Isotope détecté","Masse atomique moyenne"]);
    var nt = k.note("","");
    var seen={}, mc=36, bmin=0.9, bmax=1.1;
    function setup(){ var e=SM[el.value], ms=e.iso.map(function(p){return p[0];}), mn=Math.min.apply(null,ms), mx=Math.max.apply(null,ms);
      mc=Math.round((mn+mx)/2); bmin=Math.sqrt((mn-2)/mc); bmax=Math.sqrt((mx+2)/mc);
      var r=bs.el; r.min=bmin; r.max=bmax; r.step=0.0005; bs.set((bmin+bmax)/2); seen={}; }
    function sig(m){ var s=0; SM[el.value].iso.forEach(function(p){ s+=p[1]*Math.exp(-0.5*Math.pow((m-p[0])/0.28,2)); }); return s; }
    setup();
    var bf=0, sweeping=false;
    var lp = k.loop(function(dt){ bf+=(bmax-bmin)*dt/7; if(bf>=bmax){ bf=bmax; sweeping=false; lp.pause(); } bs.set(bf); k.redraw(); });
    k.button("Balayage automatique", function(){ seen={}; bf=bmin; bs.set(bmin); sweeping=true; lp.play(); }, true);
    k.button("Effacer le spectre", function(){ seen={}; });
    bs.el.addEventListener("input", function(){ sweeping=false; lp.pause(); });
    var ICOL=[P.acc,P.red,P.green,P.amber], ions=[];
    var lp2 = k.loop(function(dt,t){ if(Math.random()<dt*9) ions.push({i:Math.floor(Math.random()*1e6),u:0}); ions.forEach(function(q){ q.u+=dt*0.9; }); ions=ions.filter(function(q){ return q.u<1; }); k.redraw(); });
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, e=SM[el.value], B=bs.value, md=mc*B*B;
      CH.bg(c);
      var yTop=H*0.5, xs=44, K=4, fmax=Math.sqrt(Math.max.apply(null,e.iso.map(function(p){return p[0];}))/mc)/bmin, rref=(W-90)/2/(1+K*(fmax-1)), xd=xs+2*rref;
      seen[Math.round(B*4000)]=[md,sig(md)];
      /* champ magnétique : croix sur la zone */
      g.save(); g.fillStyle="rgba(31,75,158,.10)"; g.beginPath(); g.rect(xs-8,24,W-xs-8,yTop-24); g.fill(); g.restore();
      for(var gx=xs+6;gx<W-18;gx+=22) for(var gy=34;gy<yTop-8;gy+=22) D.text(c,"×",gx,gy,{size:11,color:"rgba(31,75,158,.28)"});
      D.label(c,"champ B (entrant)",W-8,14,{align:"right",size:10.5,color:P.acc});
      g.save(); g.lineCap="round"; D.line(c,xs-30,yTop,W-8,yTop,"#5b6677",3.5); g.restore();
      CH.rr(c,6,yTop-12,34,24,"#5b6677",null,0,5); D.text(c,"source",23,yTop+20,{size:10.5,color:P.grey}); D.glow(c,40,yTop,14,P.yellow,.6);
      var hit=-1, arcs=[];
      e.iso.forEach(function(p,i){ var r=rref*(1+K*(Math.sqrt(p[0]/mc)/B-1)), land=xs+2*r, dm=Math.abs(md-p[0]), onD=dm<0.35; if(onD) hit=i;
        arcs.push({r:r,land:land,col:ICOL[i%4],on:onD,m:p[0]});
        g.save(); g.strokeStyle=onD?ICOL[i%4]:"rgba(138,149,163,.55)"; g.lineWidth=onD?3.2:1.6; g.setLineDash(onD?[]:[5,5]); g.beginPath(); g.arc(xs+r,yTop,r,Math.PI,0); g.stroke(); g.restore();
        D.label(c,String(p[0]),land,yTop-12,{size:11,color:onD?ICOL[i%4]:P.grey}); });
      /* ions en vol */
      ions.forEach(function(q){ var ar=arcs[q.i%arcs.length], a=Math.PI+q.u*Math.PI; CH.ball(c,xs+ar.r+ar.r*Math.cos(a),yTop+ar.r*Math.sin(a),4,ar.col,"",{lw:.6}); });
      CH.rr(c,xd-9,yTop-5,18,10,hit>=0?ICOL[hit%4]:P.red,"#fff",1.5,3); if(hit>=0) D.glow(c,xd,yTop,26,ICOL[hit%4],.6); D.text(c,"détecteur",xd,yTop+20,{size:11,color:P.red});
      /* spectre */
      var gx0=44,gx1=W-14,gy0=H-30,gy1=yTop+50, ms=e.iso.map(function(p){return p[0];}), lo=Math.min.apply(null,ms)-2, hi=Math.max.apply(null,ms)+2, ymax=100;
      var X=function(m){ return gx0+(m-lo)/(hi-lo)*(gx1-gx0); }, Y=function(s){ return gy0-(s/ymax)*(gy0-gy1); };
      D.line(c,gx0,gy0,gx1,gy0,"#8a95a3",1.4); D.line(c,gx0,gy0,gx0,gy1,"#8a95a3",1.4);
      for(var m=Math.ceil(lo);m<=hi;m++){ D.line(c,X(m),gy0,X(m),gy0+4,P.grey,1); if((hi-lo)<10||m%2===0) T(c,String(m),X(m),gy0+14,{size:11,color:P.grey}); }
      T(c,"masse (u) →",gx1,H-5,{size:11.5,color:P.ink,align:"right"}); T(c,"signal (%)",gx0+4,gy1-10,{size:11.5,color:P.ink,align:"left"});
      var keys=Object.keys(seen).map(Number).sort(function(a,b){return a-b;});
      g.save(); g.strokeStyle=P.acc; g.lineWidth=2.2; g.lineJoin="round"; g.beginPath(); keys.forEach(function(kk,i){ var q=seen[kk]; if(i&&kk-keys[i-1]<=8) g.lineTo(X(q[0]),Y(q[1])); else g.moveTo(X(q[0]),Y(q[1])); }); g.stroke();
      g.lineTo(X(seen[keys[keys.length-1]][0]),gy0); g.lineTo(X(seen[keys[0]][0]),gy0); g.fillStyle="rgba(31,75,158,.14)"; g.fill(); g.restore();
      D.dot(c,X(md),Y(sig(md)),6,hit>=0?ICOL[hit%4]:P.red);
      var mean=0; e.iso.forEach(function(p){ mean+=p[0]*p[1]/100; });
      ro.set(0,F(md,2)+" u"); ro.set(1,F(sig(md),0)+" %"); ro.set(2,hit>=0?e.s+"-"+e.iso[hit][0]:"aucun"); ro.set(3,F(mean,2)+" u");
      var nseen=keys.length;
      nt.set(hit>=0?"Un pic ! L'isotope de masse "+e.iso[hit][0]+" arrive au détecteur ; sa hauteur est proportionnelle à son abondance (≈ "+F(e.iso[hit][1],1)+" %).":(nseen<6?"Fais varier B ou lance le balayage pour construire le spectre.":"Entre deux pics, aucun ion n'arrive : le signal retombe à zéro."), hit>=0?"ok":"");
    });
    lp2.play(); seen={}; bf=bmin; bs.set(bmin); sweeping=true; lp.play();
  }
});

/* ---------- 4 · Désintégrations : demi-vie ---------- */
var RAD = {
  c14:{n:"Carbone 14", u:"ans", T:5730, ex:"datation des restes organiques"},
  cs137:{n:"Césium 137", u:"ans", T:30, ex:"déchets nucléaires"},
  i131:{n:"Iode 131", u:"jours", T:8, ex:"médecine nucléaire"},
  u238:{n:"Uranium 238", u:"milliards d'années", T:4.47, ex:"âge de la Terre"}
};
SFA.sim({
  id:"c3-c03-demivie", ch:"c03", tag:"Aperçu",
  titre:"Demi-vie : des atomes qui se désintègrent au hasard",
  resume:"200 noyaux radioactifs se désintègrent au hasard : la courbe moyenne s'écrase d'un facteur 2 à chaque demi-vie.",
  but:"Lance la simulation. Aucun atome ne sait « quand » il se désintégrera, mais le groupe suit une loi : toutes les demi-vies, il en reste la moitié. Compare la courbe simulée à la courbe théorique.",
  aRetenir:"La demi-vie T est la durée au bout de laquelle la moitié des noyaux radioactifs d'un échantillon s'est désintégrée. Il en reste 1/2 après 1 T, 1/4 après 2 T, 1/8 après 3 T. On peut dater un objet en mesurant la fraction restante.",
  piege:"La demi-vie n'est pas une horloge : à chaque instant, chaque atome a la même probabilité de se désintégrer, quel que soit son âge. Après 2 demi-vies, il reste 1/4 (pas 0) de l'échantillon. Avec peu d'atomes, la courbe fluctue autour de la théorie.",
  build:function(k,S){
    var c = k.canvas(380);
    var el = k.select("Noyau radioactif", Object.keys(RAD).map(function(i){return [i,RAD[i].n+" (T = "+F(RAD[i].T,RAD[i].T%1===0?0:2)+" "+RAD[i].u+")"];}), "c14", function(){ init(); });
    var sp = k.slider("Vitesse", 0.2, 2, 0.1, 0.6, "demi-vies/s");
    var ro = k.readouts(["Temps écoulé","Noyaux restants","Fraction restante","Âge d'après la fraction"]);
    var nt = k.note("","");
    var N0=200, R=rng(5), alive, t, hist, tmax=8, dead={};
    function init(){ dead={}; alive=[]; for(var i=0;i<N0;i++) alive.push(true); t=0; hist=[[0,N0]]; }
    init();
    var lp = k.loop(function(dt){
      if(t>=tmax){ lp.pause(); return; }
      var dh=dt*sp.value; t+=dh; var p=1-Math.pow(2,-dh);
      for(var i=0;i<N0;i++) if(alive[i]&&R()<p){ alive[i]=false; dead[i]=t; }
      var cnt=0; alive.forEach(function(a){ if(a) cnt++; }); hist.push([t,cnt]); k.redraw();
    });
    k.button("Lancer / pause", function(){ if(t>=tmax) init(); if(lp.running) lp.pause(); else lp.play(); }, true);
    k.button("Recommencer", function(){ init(); lp.play(); });
    lp.play();
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, r=RAD[el.value];
      var cols=20, rows=10, gs=Math.min((W-20)/cols,16), gx=(W-gs*cols)/2, gy=8;
      for(var i=0;i<N0;i++){ var cx=gx+(i%cols+0.5)*gs, cy=gy+(Math.floor(i/cols)+0.5)*gs, ag=t-(dead[i]||-9); if(alive[i]) CH.ball(c,cx,cy,gs*0.4,P.acc,"",{lw:.5}); else { if(ag<0.4) D.glow(c,cx,cy,gs*(1.1-ag*.5),P.amber,.4*(1-ag/0.4)); circ(c,cx,cy,gs*0.3,"#e4e9f0","#cfd7e2",1); } }
      var cnt=alive.filter(function(a){return a;}).length;
      var ax=D.axes(c,{x0:0,x1:tmax,y0:0,y1:100,xl:"temps (en demi-vies)",yl:"% restant",stepX:1,stepY:25,l:46,t:gy+rows*gs+10,b:30});
      D.fn(c,ax,function(x){ return 100*Math.pow(2,-x); },P.amber,2.2,[6,4]);
      g.save(); g.strokeStyle=P.acc; g.lineWidth=2.2; g.beginPath(); hist.forEach(function(h,i){ var x=ax.X(h[0]), y=ax.Y(h[1]/N0*100); if(i) g.lineTo(x,y); else g.moveTo(x,y); }); g.stroke(); g.restore();
      T(c,"théorie",ax.X(1.6),ax.Y(100*Math.pow(2,-1.6))-12,{size:12,color:P.amber,align:"left"});
      var frac=cnt/N0;
      ro.set(0,F(t,2)+" T = "+F(t*r.T,r.T>100?0:2)+" "+(r.u==="milliards d'années"?"Ga":r.u)); ro.set(1,cnt+" / "+N0); ro.set(2,F(frac*100,1)+" %");
      ro.set(3,cnt>0&&t>0?F(Math.log(N0/cnt)/Math.LN2*r.T,r.T>100?0:2)+" "+(r.u==="milliards d'années"?"Ga":r.u):"—");
      nt.set(t>=tmax?"Fin : après 8 demi-vies, il reste en théorie 100 ÷ 256 ≈ 0,4 % des noyaux. Utilisation : "+r.ex+".":"Laisse tourner et regarde : à t = 1 la courbe passe près de 50 %, à t = 2 près de 25 %.","");
    });
  }
});
})();
