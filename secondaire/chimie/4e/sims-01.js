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
/* Chimie 4e · bibliothèque commune C4 + chapitre 1 · Nomenclature */
window.C4 = (function(){
  var MM = {H:1,Li:7,C:12,N:14,O:16,F:19,Na:23,Mg:24,Al:27,P:31,S:32,Cl:35.5,K:39,Ca:40,Cr:52,Mn:55,Fe:56,Cu:63.5,Zn:65,Br:80,Ag:108,I:127,Ba:137,Au:197,Pb:207};
  function parseBody(s){
    var i = 0;
    function num(){ var j = i; while (i < s.length && /\d/.test(s[i])) i++; return i > j ? +s.slice(j, i) : 1; }
    function grp(){
      var o = {};
      while (i < s.length){
        var ch = s[i];
        if (ch === "("){ i++; var g = grp(); if (s[i] !== ")") throw 0; i++; var n = num(); for (var k in g) o[k] = (o[k] || 0) + g[k] * n; }
        else if (ch === ")") return o;
        else if (/[A-Z]/.test(ch)){ var el = ch; i++; while (i < s.length && /[a-z]/.test(s[i])){ el += s[i]; i++; } if (!(el in MM)) throw 0; var m = num(); o[el] = (o[el] || 0) + m; }
        else throw 0;
      }
      return o;
    }
    try { var r = grp(); if (i !== s.length || !Object.keys(r).length) return null; return r; } catch (e){ return null; }
  }
  function parse(str){
    str = String(str).replace(/\s+/g, "").replace(/[.•∙]/g, "·");
    var parts = str.split("·"), tot = {};
    for (var p = 0; p < parts.length; p++){
      var m = /^(\d*)(.*)$/.exec(parts[p]), mult = m[1] ? +m[1] : 1, r = parseBody(m[2]);
      if (!r) return null;
      for (var k in r) tot[k] = (tot[k] || 0) + r[k] * mult;
    }
    return tot;
  }
  function M(f){ var c = parse(f); if (!c) return NaN; var s = 0; for (var k in c) s += c[k] * MM[k]; return s; }
  function sub(f){ return String(f).replace(/(\d+)/g, function(m, d, off, s){ return off > 0 && /[A-Za-z)]/.test(s[off - 1]) ? "<sub>" + d + "</sub>" : d; }); }
  var SUBS = "₀₁₂₃₄₅₆₇₈₉";
  function uni(f){ return String(f).replace(/(\d+)/g, function(m, d, off, s){ return off > 0 && /[A-Za-z)]/.test(s[off - 1]) ? d.replace(/\d/g, function(x){ return SUBS[+x]; }) : d; }); }
  function sup(n, plus){ var t = (n > 1 ? String(n) : "") + (plus ? "+" : "−"); return "<sup>" + t.replace("−", "−") + "</sup>"; }
  function gcd(a, b){ return b ? gcd(b, a % b) : a; }
  function lcm(a, b){ return a * b / gcd(a, b); }
  var GAS = {H2:1,O2:1,N2:1,CO2:1,NH3:1,CH4:1,Cl2:1,C3H8:1,C4H10:1,He:1,CO:1};
  /* catalogue de réactions : r = réactifs, p = produits, [coefficient, formule] */
  var REAC = {
    eau:{nom:"synthèse de l'eau", r:[[2,"H2"],[1,"O2"]], p:[[2,"H2O"]]},
    mgo:{nom:"combustion du magnésium", r:[[2,"Mg"],[1,"O2"]], p:[[2,"MgO"]]},
    nh3:{nom:"synthèse de l'ammoniac", r:[[1,"N2"],[3,"H2"]], p:[[2,"NH3"]]},
    ch4:{nom:"combustion du méthane", r:[[1,"CH4"],[2,"O2"]], p:[[1,"CO2"],[2,"H2O"]]},
    c3h8:{nom:"combustion du propane", r:[[1,"C3H8"],[5,"O2"]], p:[[3,"CO2"],[4,"H2O"]]},
    fe:{nom:"rouille du fer", r:[[4,"Fe"],[3,"O2"]], p:[[2,"Fe2O3"]]},
    al:{nom:"oxydation de l'aluminium", r:[[4,"Al"],[3,"O2"]], p:[[2,"Al2O3"]]},
    caco3:{nom:"cuisson du calcaire", r:[[1,"CaCO3"]], p:[[1,"CaO"],[1,"CO2"]]},
    acid:{nom:"calcaire + acide chlorhydrique", r:[[1,"CaCO3"],[2,"HCl"]], p:[[1,"CaCl2"],[1,"H2O"],[1,"CO2"]]},
    zn:{nom:"zinc + acide chlorhydrique", r:[[1,"Zn"],[2,"HCl"]], p:[[1,"ZnCl2"],[1,"H2"]]},
    mghcl:{nom:"magnésium + acide chlorhydrique", r:[[1,"Mg"],[2,"HCl"]], p:[[1,"MgCl2"],[1,"H2"]]},
    fes:{nom:"fer + soufre", r:[[1,"Fe"],[1,"S"]], p:[[1,"FeS"]]},
    azide:{nom:"décomposition de l'azoture de sodium", r:[[2,"NaN3"]], p:[[2,"Na"],[3,"N2"]]},
    gluc:{nom:"combustion du glucose", r:[[1,"C6H12O6"],[6,"O2"]], p:[[6,"CO2"],[6,"H2O"]]}
  };
  function side(a){ return a.map(function(t){ return (t[0] > 1 ? t[0] + " " : "") + sub(t[1]); }).join(" + "); }
  function eq(key){ var e = REAC[key]; return side(e.r) + " → " + side(e.p); }
  function sideU(a){ return a.map(function(t){ return (t[0] > 1 ? t[0] + " " : "") + uni(t[1]); }).join(" + "); }
  function eqU(key){ var e = REAC[key]; return sideU(e.r) + " → " + sideU(e.p); }
  function balanced(key){
    var e = REAC[key], L = {}, R = {};
    function add(o, a){ a.forEach(function(t){ var c = parse(t[1]); for (var k in c) o[k] = (o[k] || 0) + c[k] * t[0]; }); }
    add(L, e.r); add(R, e.p);
    var ks = Object.keys(L).concat(Object.keys(R)), ok = true;
    ks.forEach(function(k){ if ((L[k] || 0) !== (R[k] || 0)) ok = false; });
    return ok;
  }
  var COL = {H:"#9aa5b4", C:"#3b4656", N:"#2f56b3", O:"#c23a2f", Na:"#7b3fb0", Cl:"#2e8b57", S:"#c8a600", Fe:"#8a4b2b", Cu:"#b86a2e", Mg:"#5f8f3a", Ca:"#6a8f8f", Zn:"#6c7d90"};
  /* cadres de dessin */
  function label(c, s, x, y, col, size, align, weight){ S_.draw.text(c, s, x, y, {size:Math.max(12, size || 12), color:col || "#2c3a4e", align:align || "center", weight:weight}); }
  var S_ = window.SFA;
  function rr(ctx, x, y, w, h, r){ ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  /* bécher : x,y = coin haut-gauche ; frac = niveau (0..1) ; col = couleur du liquide */
  function beaker(c, x, y, w, h, frac, col, alpha){
    var ctx = c.ctx; ctx.save();
    if (frac > 0){ ctx.globalAlpha = alpha === undefined ? 0.85 : alpha; ctx.fillStyle = col; ctx.fillRect(x + 1.5, y + h * (1 - frac), w - 3, h * frac - 1.5); ctx.globalAlpha = 1; }
    ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - 4, y - 2); ctx.lineTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 4, y - 2); ctx.stroke();
    ctx.restore();
  }
  function bar(c, x, y, w, h, frac, col, bg){
    var ctx = c.ctx; ctx.save(); ctx.fillStyle = bg || "#edf0f4"; ctx.fillRect(x, y, w, h); ctx.fillStyle = col; ctx.fillRect(x, y, Math.max(0, Math.min(1, frac)) * w, h); ctx.restore();
  }
  function disc(c, x, y, r, col, txt, tcol){ C4.ion(c, x, y, r, col, txt, {tcolor:tcol, size:Math.max(11, r * 0.9)}); }
  function rnd(seed){ var s = seed || 1; return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function sci(x, d){ return window.SFA.sci(x, d); }
  var SUP = {"0":"⁰","1":"¹","2":"²","3":"³","4":"⁴","5":"⁵","6":"⁶","7":"⁷","8":"⁸","9":"⁹","-":"⁻"};
  function supU(n){ return String(n).replace(/[-0-9]/g, function(ch){ return SUP[ch]; }); }
  function sciU(x, d){
    if (!isFinite(x) || x === 0) return window.SFA.fmt(x, d);
    var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
    if (Math.abs(window.SFA.fmt(m, d === undefined ? 2 : d).replace(",", ".")) >= 10){ m /= 10; e += 1; }
    return window.SFA.fmt(m, d === undefined ? 2 : d) + "·10" + supU(e);
  }
  /* étiquette qui reste dans le canvas : ancrée sur x, déplacée si elle déborde */
  function tag(c, s, x, y, col, size, align){
    var ctx = c.ctx; ctx.save(); ctx.font = "700 " + Math.max(12, size || 12) + "px Mulish, system-ui, sans-serif";
    var w = ctx.measureText(s).width; ctx.restore();
    var left = align === "right" ? x - w : align === "center" ? x - w / 2 : x;
    left = Math.max(6, Math.min(c.W - 6 - w, left));
    S_.draw.text(c, s, left, y, {size:Math.max(12, size || 12), color:col || "#2c3a4e", align:"left"});
  }
  return {MM:MM, parse:parse, M:M, sub:sub, uni:uni, sup:sup, gcd:gcd, lcm:lcm, GAS:GAS, REAC:REAC, eq:eq, eqU:eqU, balanced:balanced, side:side, COL:COL, label:label, rr:rr, tag:tag, sciU:sciU, supU:supU, beaker:beaker, bar:bar, disc:disc, rnd:rnd, sci:sci};
})();

/* ---------- aides visuelles communes (verrerie, ions, animations) — refonte novembre 2026 ---------- */
(function(){
  var S_ = window.SFA, P = S_.draw.palette, T = S_.draw.tint;
  C4.ease = function(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
  /* sous-phase d'une animation : ph(p, a, b) vaut 0 avant a, 1 après b */
  C4.ph = function(p, a, b){ return C4.ease((p - a) / (b - a)); };
  C4.lerp = function(a, b, t){ return a + (b - a) * t; };
  /* animation 0 → 1 : {p, go(), stop(), loop} ; durée en secondes */
  C4.anim = function(k, dur, onEnd){
    var st = {p:1};
    var lp = k.loop(function(dt){ st.p = Math.min(1, st.p + dt / dur); if (st.p >= 1){ lp.pause(); if (onEnd) onEnd(); } k.redraw(); });
    st.go = function(){ st.p = 0; lp.play(); };
    st.stop = function(){ st.p = 1; lp.pause(); };
    st.running = function(){ return lp.running; };
    st.loop = lp;
    return st;
  };
  /* fond de paillasse : dégradé doux + ligne de table */
  C4.bg = function(c, bench, col){
    var ctx = c.ctx, g = ctx.createLinearGradient(0, 0, 0, c.H);
    g.addColorStop(0, "#f9fbfd"); g.addColorStop(1, col || "#eef2f7");
    ctx.save(); ctx.fillStyle = g; S_.draw.rrect(c, 0, 0, c.W, c.H, 12); ctx.fill();
    if (bench){ ctx.fillStyle = "#e1e7ee"; ctx.fillRect(0, bench, c.W, c.H - bench); ctx.fillStyle = "#cfd7e1"; ctx.fillRect(0, bench, c.W, 2); }
    ctx.restore();
  };
  /* récipient en verre : path = function(ctx) qui trace le contour fermé ; b = {x,y,w,h} boîte englobante ;
     frac = niveau 0..1 (de la boîte) ; col = couleur du liquide ; o = {alpha, ticks, shine} */
  C4.vessel = function(c, path, b, frac, col, o){
    o = o || {}; var ctx = c.ctx; ctx.save();
    ctx.fillStyle = "rgba(235,243,250,.55)"; path(ctx); ctx.fill();
    if (frac > 0){
      ctx.save(); path(ctx); ctx.clip();
      var ly = b.y + b.h * (1 - frac), g = ctx.createLinearGradient(0, ly, 0, b.y + b.h);
      g.addColorStop(0, T(col, (o.alpha || .7) * .8)); g.addColorStop(1, T(col, Math.min(1, (o.alpha || .7) * 1.15)));
      ctx.fillStyle = g; ctx.fillRect(b.x - 2, ly, b.w + 4, b.y + b.h - ly + 2);
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(b.x - 2, ly, b.w + 4, 2);
      ctx.restore();
    }
    ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.strokeStyle = "rgba(78,92,112,.95)"; ctx.lineWidth = 2.4; path(ctx); ctx.stroke();
    if (o.shine !== false){ ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.beginPath(); var sxx = b.x + Math.min(b.w * .13, 9); ctx.moveTo(sxx, b.y + b.h * .2); ctx.lineTo(sxx, b.y + b.h * .62); ctx.stroke(); }
    if (o.ticks){ ctx.strokeStyle = "rgba(78,92,112,.55)"; ctx.lineWidth = 1.2; for (var i = 1; i <= o.ticks; i++){ var yy = b.y + b.h * (1 - i / (o.ticks + 1)); ctx.beginPath(); ctx.moveTo(b.x + b.w, yy); ctx.lineTo(b.x + b.w - (i % 2 ? 7 : 12), yy); ctx.stroke(); } }
    ctx.restore();
  };
  /* bécher : x,y = coin haut-gauche */
  C4.beaker2 = function(c, x, y, w, h, frac, col, o){
    var r = Math.min(10, w / 5);
    C4.vessel(c, function(ctx){ ctx.beginPath(); ctx.moveTo(x - 5, y - 3); ctx.lineTo(x, y); ctx.lineTo(x, y + h - r); ctx.quadraticCurveTo(x, y + h, x + r, y + h); ctx.lineTo(x + w - r, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - r); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 5, y - 3); ctx.lineTo(x + w + 5, y - 3); ctx.lineTo(x + w, y); ctx.closePath(); },
      {x:x, y:y, w:w, h:h}, frac, col, o);
    return {surface:y + h * (1 - frac), x:x, y:y, w:w, h:h};
  };
  /* erlenmeyer : cx = axe, y = haut du goulot */
  C4.flask2 = function(c, cx, y, wn, wb, h, frac, col, o){
    var hn = h * .38;
    C4.vessel(c, function(ctx){ ctx.beginPath(); ctx.moveTo(cx - wn / 2 - 3, y); ctx.lineTo(cx - wn / 2, y + 2); ctx.lineTo(cx - wn / 2, y + hn); ctx.lineTo(cx - wb / 2 + 6, y + h - 8); ctx.quadraticCurveTo(cx - wb / 2, y + h, cx - wb / 2 + 10, y + h); ctx.lineTo(cx + wb / 2 - 10, y + h); ctx.quadraticCurveTo(cx + wb / 2, y + h, cx + wb / 2 - 6, y + h - 8); ctx.lineTo(cx + wn / 2, y + hn); ctx.lineTo(cx + wn / 2, y + 2); ctx.lineTo(cx + wn / 2 + 3, y); ctx.closePath(); },
      {x:cx - wb / 2, y:y, w:wb, h:h}, frac, col, o);
  };
  /* fiole jaugée : bulbe + long col avec trait de jauge ; frac = niveau du liquide (0..1 de la hauteur totale) ; renvoie y du trait */
  C4.volflask = function(c, cx, y, h, frac, col, o){
    o = o || {}; var wn = Math.max(14, h * .1), wb = h * .56, hn = h * .46, rb = wb / 2, yb = y + h - rb;
    var tr = y + hn * .32;
    C4.vessel(c, function(ctx){ ctx.beginPath(); ctx.moveTo(cx - wn / 2 - 3, y); ctx.lineTo(cx - wn / 2, y + 2); ctx.lineTo(cx - wn / 2, y + hn); ctx.bezierCurveTo(cx - wn / 2, y + hn + rb * .45, cx - rb, yb - rb * .55, cx - rb, yb); ctx.arc(cx, yb, rb, Math.PI, 0, true); ctx.bezierCurveTo(cx + rb, yb - rb * .55, cx + wn / 2, y + hn + rb * .45, cx + wn / 2, y + hn); ctx.lineTo(cx + wn / 2, y + 2); ctx.lineTo(cx + wn / 2 + 3, y); ctx.closePath(); },
      {x:cx - rb, y:y, w:wb, h:h}, frac, col, o);
    var ctx = c.ctx; ctx.save(); ctx.strokeStyle = P.red; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - wn / 2 - 4, tr); ctx.lineTo(cx + wn / 2 + 4, tr); ctx.stroke(); ctx.restore();
    return {trait:tr, neck:wn, bulbR:rb, bulbY:yb};
  };
  /* éprouvette / tube : x,y coin haut gauche */
  C4.tube = function(c, x, y, w, h, frac, col, o){
    C4.vessel(c, function(ctx){ ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(x, y + 1); ctx.lineTo(x, y + h - w / 2); ctx.arc(x + w / 2, y + h - w / 2, w / 2, Math.PI, 0, true); ctx.lineTo(x + w, y + 1); ctx.lineTo(x + w + 2, y); ctx.closePath(); }, {x:x, y:y, w:w, h:h}, frac, col, o);
  };
  /* ion : disque en relief, étiquette facultative */
  C4.ion = function(c, x, y, r, col, txt, o){
    o = o || {}; var ctx = c.ctx; ctx.save();
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = col; ctx.fill();
    var g = ctx.createRadialGradient(x - r * .38, y - r * .42, 0, x - r * .38, y - r * .42, r * .62);
    g.addColorStop(0, "rgba(255,255,255,.38)"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill();
    ctx.lineWidth = 1.2; ctx.strokeStyle = o.ring || "rgba(255,255,255,.9)"; ctx.stroke();
    ctx.restore();
    if (txt) S_.draw.text(c, txt, x, y + .5, {size:o.size || Math.max(10.5, r * .95), color:o.tcolor || "#fff", math:false});
  };
  /* étiquette de couleur de pH / indicateur */
  C4.mix = function(a, b, t){
    function p(h){ var m = /^#(..)(..)(..)$/.exec(h); return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)]; }
    var x = p(a), y = p(b); return "rgb(" + x.map(function(v, i){ return Math.round(v + (y[i] - v) * t); }).join(",") + ")";
  };
  /* indice « 2+ » dessiné : texte d'ion en unicode */
  C4.u = function(s){ return C4.uni(s); };
  /* flèche courbe de transfert (pour animations) : point sur une courbe de Bézier quadratique */
  C4.bez = function(p0, p1, p2, t){ var a = (1 - t) * (1 - t), b = 2 * (1 - t) * t, d = t * t; return [a * p0[0] + b * p1[0] + d * p2[0], a * p0[1] + b * p1[1] + d * p2[1]]; };
  /* texte lisible sur mobile : taille mini 12 px */
  C4.t = function(c, s, x, y, o){ o = o || {}; o.size = Math.max(12, o.size || 12.5); S_.draw.text(c, s, x, y, o); };
  /* texte sur plusieurs lignes, centré sur x ; renvoie la hauteur occupée */
  C4.wrap = function(c, txt, x, y, maxW, o){
    o = o || {}; var size = Math.max(12, o.size || 12.5), lh = o.lh || size * 1.35, ctx = c.ctx;
    ctx.save(); ctx.font = (o.weight || 700) + " " + size + "px Mulish, system-ui, sans-serif";
    var words = String(txt).split(" "), lines = [], cur = "";
    words.forEach(function(w){ var t = cur ? cur + " " + w : w; if (cur && ctx.measureText(t).width > maxW){ lines.push(cur); cur = w; } else cur = t; });
    if (cur) lines.push(cur); ctx.restore();
    lines.forEach(function(l, i){ S_.draw.text(c, l, x, y + i * lh, {size:size, color:o.color, align:o.align || "center", weight:o.weight, math:o.math}); });
    return lines.length * lh;
  };
  /* pastille « Défi » : met à jour la note */
  C4.stars = function(n){ var s = ""; for (var i = 0; i < 3; i++) s += i < n ? "★" : "☆"; return s; };
})();

/* ---------- ions ---------- */
C4.CAT = [
  {s:"Na", q:1, nom:"sodium"}, {s:"K", q:1, nom:"potassium"}, {s:"Ag", q:1, nom:"argent"}, {s:"NH4", q:1, nom:"ammonium", poly:1},
  {s:"H", q:1, nom:"hydrogène"},
  {s:"Mg", q:2, nom:"magnésium"}, {s:"Ca", q:2, nom:"calcium"}, {s:"Zn", q:2, nom:"zinc"}, {s:"Ba", q:2, nom:"baryum"},
  {s:"Cu", q:2, nom:"cuivre(II)"}, {s:"Fe", q:2, nom:"fer(II)"}, {s:"Fe", q:3, nom:"fer(III)"}, {s:"Al", q:3, nom:"aluminium"}, {s:"Pb", q:2, nom:"plomb(II)"}
];
C4.AN = [
  {s:"Cl", q:1, nom:"chlorure"}, {s:"OH", q:1, nom:"hydroxyde", poly:1}, {s:"NO3", q:1, nom:"nitrate", poly:1}, {s:"HCO3", q:1, nom:"hydrogénocarbonate", poly:1},
  {s:"O", q:2, nom:"oxyde"}, {s:"S", q:2, nom:"sulfure"}, {s:"SO4", q:2, nom:"sulfate", poly:1}, {s:"SO3", q:2, nom:"sulfite", poly:1}, {s:"CO3", q:2, nom:"carbonate", poly:1},
  {s:"PO4", q:3, nom:"phosphate", poly:1}
];
C4.ionHtml = function(i, plus){ return C4.sub(i.s) + C4.sup(i.q, plus); };
C4.ionUni = function(i, plus){ var t = (i.q > 1 ? ["", "", "²", "³"][i.q] : "") + (plus ? "⁺" : "⁻"); return C4.uni(i.s) + t; };
C4.salt = function(ca, an){
  var g = C4.gcd(ca.q, an.q), x = an.q / g, y = ca.q / g;
  function part(i, n){ if (n === 1) return i.s; return (i.poly ? "(" + i.s + ")" : i.s) + n; }
  var f = part(ca, x) + part(an, y), nom, note = "";
  if (ca.s === "H"){
    var ac = {Cl:"acide chlorhydrique", NO3:"acide nitrique", SO4:"acide sulfurique", SO3:"acide sulfureux", CO3:"acide carbonique", PO4:"acide phosphorique", S:"sulfure d'hydrogène (acide sulfhydrique)", O:"eau (oxyde de dihydrogène)", OH:"eau (oxyde de dihydrogène)", HCO3:"acide carbonique"};
    nom = ac[an.s];
    if (an.s === "OH"){ f = "H2O"; } if (an.s === "HCO3"){ f = "H2CO3"; }
    if (an.s === "Cl") nom += " (chlorure d'hydrogène en solution)";
    note = "Avec H⁺, la formule est celle d'un acide (ou de l'eau).";
  } else {
    var elide = /^[aeiouyéè]/i.test(ca.nom) ? "d'" : "de ";
    nom = an.nom + " " + elide + ca.nom;
  }
  if (ca.s === "NH4" && an.s === "OH"){ note = "NH₄OH n'existe pas vraiment : c'est le gaz NH₃ dissous dans l'eau (ammoniaque)."; }
  if (ca.s === "NH4" && an.s === "O"){ note = "(NH₄)₂O n'existe pas à l'état stable : ce sel est purement théorique."; }
  if (ca.s === "Ag" && an.s === "OH"){ note = "AgOH est instable : il se transforme en oxyde d'argent Ag₂O."; }
  if (ca.s === "Fe" && ca.q === 3 && an.s === "CO3"){ note = "Le carbonate de fer(III) n'existe pas : en solution on obtient plutôt Fe(OH)₃ et du CO₂."; }
  return {f:f, x:x, y:y, nom:nom, note:note, unit:function(){ return f; }};
};

/* hauteur de canevas qui dépend de la largeur (téléphone : scène plus haute) */
C4.adaptH = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
/* ---------- petite 3D faite main sur canevas 2D (refonte décembre 2026) : sphères ombrées, liaisons, ions polyatomiques ---------- */
C4.v3 = (function(){
  function rot(p, a, b){ var ca = Math.cos(a), sa = Math.sin(a), x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1], cb = Math.cos(b), sb = Math.sin(b); return [x, y * cb - z * sb, y * sb + z * cb]; }
  function proj(p, v, sc, cx, cy){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * (v.k == null ? 0.05 : v.k)); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; }
  function hex(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function shade(h, f){ var c = hex(h); function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); } return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")"; }
  function rgba(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  /* sphère en volume : dégradé, bord sombre, reflet */
  function ball(ctx, x, y, r, col, alpha){
    if (!(r > 0.3)) return;
    ctx.save(); if (alpha != null) ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(x - r * .38, y - r * .42, r * .06, x, y, r * 1.04);
    g.addColorStop(0, shade(col, .72)); g.addColorStop(.42, col); g.addColorStop(1, shade(col, -.5));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * .36, y - r * .44, r * .2, r * .13, -0.6, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  /* liaison : petit cylindre (trait sombre + trait clair) */
  function bond(ctx, a, b, w, col){
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = col || "#7d8a9c"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = Math.max(1, w * .35); ctx.beginPath(); ctx.moveTo(a.x - w * .15, a.y - w * .15); ctx.lineTo(b.x - w * .15, b.y - w * .15); ctx.stroke();
    ctx.restore();
  }
  /* liaison simple ou double (deux traits parallèles) */
  function bondN(ctx, a, b, w, col, n){
    if (n !== 2){ bond(ctx, a, b, w, col); return; }
    var dx = b.x - a.x, dy = b.y - a.y, L = Math.sqrt(dx * dx + dy * dy) || 1, ox = -dy / L * w * .62, oy = dx / L * w * .62;
    bond(ctx, {x:a.x + ox, y:a.y + oy}, {x:b.x + ox, y:b.y + oy}, w * .62, col); bond(ctx, {x:a.x - ox, y:a.y - oy}, {x:b.x - ox, y:b.y - oy}, w * .62, col);
  }
  function shadow(ctx, x, y, rx, ry, a){
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? .28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  /* rotation de la vue à la souris : à appeler depuis c.pointer */
  function orbit(v, type, p){
    if (type === "down"){ v.lx = p.x; v.ly = p.y; }
    else if (type === "drag" && v.lx != null){ v.a += (p.x - v.lx) * .012; v.b = Math.max(v.bmin == null ? -1.2 : v.bmin, Math.min(v.bmax == null ? 1.2 : v.bmax, v.b + (p.y - v.ly) * .01)); v.lx = p.x; v.ly = p.y; v.user = 3; }
    else if (type === "up") v.lx = null;
  }
  var s3 = 1 / Math.sqrt(3);
  var TET = [[s3, s3, s3], [s3, -s3, -s3], [-s3, s3, -s3], [-s3, -s3, s3]];
  var TRI = [[0, 0, 1], [Math.sin(2.0944), 0, Math.cos(2.0944)], [Math.sin(4.1888), 0, Math.cos(4.1888)]];
  var PYR = [[0, -.33, .94], [.816, -.33, -.47], [-.816, -.33, -.47]];
  /* couleurs (proches des conventions CPK) et rayons d'affichage (Å, échelle du modèle) */
  var COL = {H:"#eef2f6", C:"#4a5568", N:"#3358cc", O:"#d6392f", S:"#e2b11a", P:"#e8862a", Cl:"#38a852", F:"#8fd16a", Br:"#9a2a1c",
    Na:"#8a4fd0", K:"#a061e0", Li:"#c08cf0", Ag:"#b9c0cb", Mg:"#5f9e3a", Ca:"#4f86b0", Zn:"#7d84b8", Ba:"#2fb8a8", Cu:"#c87a35", Fe:"#d0662f", Al:"#a3adbd", Pb:"#5d6270", NH4:"#3358cc"};
  var RION = {Na:.9, K:1.08, Li:.72, Ag:.98, H:.38, Mg:.74, Ca:.92, Zn:.74, Ba:1.1, Cu:.74, Fe:.72, Al:.64, Pb:1.02, Cl:1.15, O:.95, S:1.15, F:.9, Br:1.22};
  var RAT = {H:.3, C:.5, N:.52, O:.56, S:.6, P:.62, Cl:.66};
  function hAt(o, L){ var n = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]), u = [o[0] / n, o[1] / n, o[2] / n], rf = Math.abs(u[1]) > .9 ? [1, 0, 0] : [0, 1, 0], dd = rf[0] * u[0] + rf[1] * u[1] + rf[2] * u[2], v = [rf[0] - dd * u[0], rf[1] - dd * u[1], rf[2] - dd * u[2]], m = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); v = [v[0] / m, v[1] / m, v[2] / m]; /* angle X–O–H = 105° */ var ca = .2588, sa = .9659; return [o[0] + (ca * u[0] + sa * v[0]) * L, o[1] + (ca * u[1] + sa * v[1]) * L, o[2] + (ca * u[2] + sa * v[2]) * L]; }
  function grp(center, dirs, out, d, hOn, dbl){
    var atoms = [{p:[0, 0, 0], el:center}], bonds = [];
    dirs.forEach(function(u, i){ atoms.push({p:[u[0] * d, u[1] * d, u[2] * d], el:out}); bonds.push([0, i + 1, (dbl || []).indexOf(i) >= 0 ? 2 : 1]); });
    (hOn || []).forEach(function(i){ atoms.push({p:hAt(atoms[i + 1].p, .95), el:"H"}); bonds.push([i + 1, atoms.length - 1]); });
    return {atoms:atoms, bonds:bonds};
  }
  /* un ion (entrée de C4.CAT ou C4.AN) → atomes et liaisons autour de son centre */
  function ion(it){
    var s = it.s, g;
    if (s === "SO4") g = grp("S", TET, "O", 1.3, null, [2, 3]);
    else if (s === "PO4") g = grp("P", TET, "O", 1.32, null, [3]);
    else if (s === "SO3") g = grp("S", PYR, "O", 1.3, null, [0]);
    else if (s === "NO3") g = grp("N", TRI, "O", 1.18, null, [0]);
    else if (s === "CO3") g = grp("C", TRI, "O", 1.2, null, [0]);
    else if (s === "HCO3") g = grp("C", TRI, "O", 1.2, [1], [0]);
    else if (s === "NH4") g = grp("N", TET, "H", .95);
    else if (s === "OH") g = {atoms:[{p:[0, 0, 0], el:"O"}, {p:[.55, .7, 0], el:"H"}], bonds:[[0, 1]]};
    else if (s === "S2") g = {atoms:[{p:[-.95, 0, 0], el:"S"}, {p:[.95, 0, 0], el:"S"}], bonds:[[0, 1]]};
    else if (s === "ClO") g = {atoms:[{p:[-.55, 0, 0], el:"Cl"}, {p:[.95, .2, 0], el:"O"}], bonds:[[0, 1]]};
    else if (it.mol) g = {atoms:it.mol.atoms.map(function(a){ return {p:a.p, el:a.el}; }), bonds:it.mol.bonds};
    else g = {atoms:[{p:[0, 0, 0], el:s, ion:true}], bonds:[]};
    var R = 0;
    g.atoms.forEach(function(a){ a.r = a.ion ? (RION[a.el] || .8) : (RAT[a.el] || .45); a.col = COL[a.el] || "#8a95a3"; R = Math.max(R, Math.sqrt(a.p[0] * a.p[0] + a.p[1] * a.p[1] + a.p[2] * a.p[2]) + a.r); });
    g.R = R; g.poly = g.atoms.length > 1; return g;
  }
  /* positions d'équilibre d'un petit amas d'ions : attraction / répulsion de Coulomb + contact dur */
  function relax(list, seed, flat){
    var n = list.length, P = [], V = [], rnd = C4.rnd(seed || 11), i, j, it;
    if (n === 1) return [[0, 0, 0]];
    for (i = 0; i < n; i++){ P.push([(rnd() - .5) * 4, flat ? 0 : (rnd() - .5) * 4, (rnd() - .5) * 4]); V.push([0, 0, 0]); }
    for (it = 0; it < 700; it++){
      var F = P.map(function(p){ return [-.04 * p[0], -.04 * p[1], -.04 * p[2]]; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){
        var d = [P[j][0] - P[i][0], P[j][1] - P[i][1], P[j][2] - P[i][2]], r = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || .01;
        var r0 = list[i].R + list[j].R + .3 + (list[i].poly && list[j].poly ? .45 : 0), f = 3 * list[i].q * list[j].q / (r * r) + (r < r0 ? 120 * (r0 - r) : 0);
        for (var a = 0; a < 3; a++){ var u = d[a] / r * f; F[i][a] -= u; F[j][a] += u; }
      }
      for (i = 0; i < n; i++){ for (var b = 0; b < 3; b++){ V[i][b] = (V[i][b] + F[i][b] * .02) * .86; P[i][b] += Math.max(-.2, Math.min(.2, V[i][b])); } if (flat){ P[i][1] = 0; V[i][1] = 0; } }
    }
    var cg = [0, 0, 0]; P.forEach(function(p){ cg[0] += p[0] / n; cg[1] += p[1] / n; cg[2] += p[2] / n; });
    return P.map(function(p){ return [p[0] - cg[0], p[1] - cg[1], p[2] - cg[2]]; });
  }
  /* rotation fixe (orientation propre de chaque ion polyatomique) */
  function spin(p, a, b){ return rot(p, a, b); }
  /* garde-fou : un rayon négatif (taille transitoire) ne doit jamais lever d'erreur */
  function safe(ctx){ if (ctx.__safeR) return ctx; ctx.__safeR = true;
    var a = ctx.arc, e = ctx.ellipse, t = ctx.arcTo;
    ctx.arc = function(x, y, r, s, f, ccw){ return a.call(ctx, x, y, Math.max(0, r || 0), s, f, ccw); };
    if (e) ctx.ellipse = function(x, y, rx, ry, rot, s, f, ccw){ return e.call(ctx, x, y, Math.max(0, rx || 0), Math.max(0, ry || 0), rot, s, f, ccw); };
    if (t) ctx.arcTo = function(x1, y1, x2, y2, r){ return t.call(ctx, x1, y1, x2, y2, Math.max(0, r || 0)); };
    return ctx; }
  return {safe:safe, hAt:hAt, rot:rot, proj:proj, shade:shade, rgba:rgba, ball:ball, bond:bond, bondN:bondN, shadow:shadow, orbit:orbit, ion:ion, relax:relax, spin:spin, COL:COL, RAT:RAT, RION:RION, TET:TET, TRI:TRI, PYR:PYR};
})();

SFA.sim({
  id:"c4-c01-atelier", ch:"c01", tag:"Classique",
  titre:"L'atelier de formules",
  resume:"Attrape des ions dans les bocaux et assemble-les sur le plateau : quand la balance des charges est d'aplomb, la formule, le nom et la masse molaire apparaissent.",
  but:"Choisis un cation et un anion, puis fais glisser des ions d'un bocal vers le plateau (ou utilise les boutons). La balance des charges penche tant que le total n'est pas nul ; quand elle est d'aplomb, l'assemblage est neutre et sa formule s'affiche. Fais tourner l'assemblage à la souris ; clique sur un ion pour le renvoyer dans son bocal.",
  aRetenir:"La formule d'un composé ionique se trouve par neutralité : (nombre de cations × charge) = (nombre d'anions × charge), avec les plus petits nombres possibles. Le nom se lit « anion de cation » : sulfate d'aluminium, Al₂(SO₄)₃. La masse molaire est la somme des masses molaires des atomes de la formule.",
  piege:"Les indices de la formule dépendent des charges, pas de l'ordre alphabétique. Un ion polyatomique (SO₄²⁻, HO⁻…) reste un bloc : on met des parenthèses dès qu'il en faut plus d'un, comme dans Ca(OH)₂. Deux Ca²⁺ et deux SO₄²⁻ font un ensemble neutre, mais la formule s'écrit avec les plus petits nombres : CaSO₄.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    /* l'ion hydroxyde s'écrit HO⁻ (la formule garde « OH » : NaOH, Ca(OH)₂) */
    function ionU(i, plus){ return i.s === "OH" ? "HO⁻" : C4.ionUni(i, plus); }
    function ionH(i, plus){ return i.s === "OH" ? "HO<sup>−</sup>" : C4.ionHtml(i, plus); }
    var c = k.canvas(450); C4.v3.safe(c.ctx);
    var ca = k.select("Cation", C4.CAT.map(function(i, n){ return [n, ionU(i, 1) + " — " + i.nom]; }), 12, function(){ restart(); });
    var an = k.select("Anion", C4.AN.map(function(i, n){ return [n, ionU(i, 0) + " — " + i.nom]; }), 6, function(){ restart(); });
    k.button("+ 1 cation", function(){ stopAuto(); add("c"); });
    k.button("+ 1 anion", function(){ stopAuto(); add("a"); });
    k.button("Vider le plateau", function(){ stopAuto(); clearAll(); });
    var autoT = k.toggle("Assemblage automatique (démonstration)", true, function(v){ st.auto = v; if (v){ clearAll(); st.tick = .5; } });
    var ro = k.readouts(["Formule", "Charge totale", "Masse molaire"]);
    var nm = k.note("", "ok");
    var st = {ions:[], back:[], v:{a:.55, b:.6, k:.05, bmin:.3, bmax:1.05, user:0}, auto:true, tick:.75, hold:0, t:0, carry:null, down:null, scr:[], tilt:0, sc:30, seed:1, off:0};
    var gC, gA;
    function cur(){ return [C4.CAT[+ca.value], C4.AN[+an.value]]; }
    function geo(){ var it = cur(); gC = V3.ion(it[0]); gA = V3.ion(it[1]); }
    function counts(){ var nc = 0, na = 0; st.ions.forEach(function(o){ if (o.kind === "c") nc++; else na++; }); return [nc, na]; }
    function charge(){ var it = cur(), n = counts(); return n[0] * it[0].q - n[1] * it[1].q; }
    function layout(){
      var it = cur(), list = st.ions.map(function(o){ var g = o.kind === "c" ? gC : gA; return {q:o.kind === "c" ? it[0].q : -it[1].q, R:g.R, poly:g.poly}; });
      if (!list.length) return;
      list.forEach(function(l){ l.R += l.poly ? .25 : .45; });
      var n = counts(), Pp = V3.relax(list, 5 + n[0] * 31 + n[1] * 17, true);
      /* chaque ion est posé sur le plateau (y = 0) : son atome le plus bas touche le plateau */
      st.ions.forEach(function(o, i){ var g = o.kind === "c" ? gC : gA, mn = 1e9; g.atoms.forEach(function(a){ mn = Math.min(mn, V3.spin(a.p, o.ang[0], o.ang[1])[1] - a.r); }); o.tgt = [Pp[i][0], -mn, Pp[i][2]]; if (!o.pos) o.pos = o.tgt.slice(); });
    }
    function jars(){ var W = c.W, H = c.H, jw = Math.min(108, W * (W < 460 ? .19 : .21)), jh = Math.min(150, H * .33), yb = H - 34, dy = (st.sink || 0) * (jh + 6); return {c:{x:10, y:yb - jh + 4 + dy, w:jw, h:jh}, a:{x:W - 10 - jw, y:yb - jh + 4 + dy, w:jw, h:jh}, yb:yb}; }
    function add(kind, from){
      if (st.ions.length >= 12){ nm.set("Le plateau est plein (12 ions) : vide-le ou retire des ions en cliquant dessus.", "warn"); return; }
      var J = jars()[kind], f = from || {x:J.x + J.w / 2, y:J.y + 10};
      st.seed++; var r = C4.rnd(st.seed * 7919);
      st.ions.push({kind:kind, pos:null, fly:{x:f.x, y:f.y, t:0}, ang:[r() * 6.28, r() * 6.28]});
      layout(); k.redraw();
    }
    function remove(i){ var o = st.ions[i], s = st.scr[i]; if (s) st.back.push({kind:o.kind, x:s.x, y:s.y, t:0, ang:o.ang}); st.ions.splice(i, 1); layout(); }
    function clearAll(){ st.ions.forEach(function(o, i){ var s = st.scr[i]; if (s) st.back.push({kind:o.kind, x:s.x, y:s.y, t:0, ang:o.ang}); }); st.ions = []; st.scr = []; st.hold = 0; }
    function restart(){ geo(); st.ions = []; st.back = []; st.scr = []; st.hold = 0; st.tick = .75; }
    function stopAuto(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    function inJar(p){ var J = jars(); if (p.x > J.c.x && p.x < J.c.x + J.c.w && p.y > J.c.y - 10 && p.y < J.yb) return "c"; if (p.x > J.a.x && p.x < J.a.x + J.a.w && p.y > J.a.y - 10 && p.y < J.yb) return "a"; return null; }
    function hitIon(p){ var best = -1, bd = 1e9; st.scr.forEach(function(s, i){ var d = Math.hypot(p.x - s.x, p.y - s.y); if (d < Math.max(14, s.r) && d < bd){ bd = d; best = i; } }); return best; }
    c.pointer(function(type, p){
      if (type === "move"){ c.cv.style.cursor = inJar(p) ? "grab" : (hitIon(p) >= 0 ? "pointer" : "move"); return; }
      if (type === "down"){ st.down = {x:p.x, y:p.y, moved:false}; var j = inJar(p); if (j){ stopAuto(); st.carry = {kind:j, x:p.x, y:p.y}; return; } V3.orbit(st.v, type, p); return; }
      if (type === "drag"){ if (st.carry){ st.carry.x = p.x; st.carry.y = p.y; return; } if (st.down && Math.hypot(p.x - st.down.x, p.y - st.down.y) > 5) st.down.moved = true; V3.orbit(st.v, type, p); return; }
      if (type === "up"){
        if (st.carry){ var J = jars(), mid = p.x > J.c.x + J.c.w && p.x < J.a.x && p.y < J.yb; if (mid) add(st.carry.kind, {x:p.x, y:p.y}); else st.back.push({kind:st.carry.kind, x:p.x, y:p.y, t:0, ang:[0, 0]}); st.carry = null; }
        else if (st.down && !st.down.moved){ var h = hitIon(p); if (h >= 0){ stopAuto(); remove(h); } }
        st.down = null; V3.orbit(st.v, type, p);
      }
    });
    geo();
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null){ st.v.a += dt * .35; st.v.b += ((c.W < 460 ? .62 : .5) - st.v.b) * Math.min(1, dt * 2); }
      var nn = counts(), sl = cur(), sNeu = st.ions.length > 0 && charge() === 0 && nn[0] === C4.salt(sl[0], sl[1]).x && !st.carry;
      st.sink = (st.sink || 0) + ((sNeu ? 1 : 0) - (st.sink || 0)) * Math.min(1, dt * 3);
      st.ions.forEach(function(o){ if (o.tgt) for (var i = 0; i < 3; i++) o.pos[i] += (o.tgt[i] - o.pos[i]) * Math.min(1, dt * 5); if (o.fly){ o.fly.t += dt * 2.2; if (o.fly.t >= 1) o.fly = null; } });
      st.back.forEach(function(b){ b.t += dt * 2.4; }); st.back = st.back.filter(function(b){ return b.t < 1; });
      if (st.auto){
        var q = charge(), n = st.ions.length;
        if (n && q === 0){ st.hold += dt; if (st.hold > 3.4){ clearAll(); st.tick = .35; } }
        else { st.tick += dt; if (st.tick > .75){ st.tick = 0; add(q <= 0 ? "c" : "a"); } }
      }
      k.redraw();
    });
    function drawGroup(ctx, g, ang, cx, cy, sc, alpha){
      var items = g.atoms.map(function(a){ var w = V3.spin(a.p, ang[0], ang[1]); var p = V3.proj(w, st.v, sc, cx, cy); return {p:p, a:a}; });
      g.bonds.forEach(function(b){ V3.bondN(ctx, items[b[0]].p, items[b[1]].p, Math.max(1.5, sc * .18), "#8d99aa", b[2]); });
      items.slice().sort(function(x, y){ return x.p.z - y.p.z; }).forEach(function(it){ V3.ball(ctx, it.p.x, it.p.y, it.a.r * sc * it.p.s, it.a.col, alpha); });
    }
    function bg(){
      var ctx = c.ctx, W = c.W, H = c.H, J = jars(), yb = J.yb;
      var g = ctx.createLinearGradient(0, 0, 0, yb); g.addColorStop(0, "#f4f7fb"); g.addColorStop(1, "#dde6f0"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, yb);
      ctx.strokeStyle = "rgba(120,140,165,.12)"; ctx.lineWidth = 1;
      for (var y = 24; y < yb; y += 36){ ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); for (var x = (y / 36 % 2) * 30; x < W; x += 60){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, Math.min(yb, y + 36)); ctx.stroke(); } }
      var gb = ctx.createLinearGradient(0, yb, 0, yb + 9); gb.addColorStop(0, "#5b6778"); gb.addColorStop(1, "#465264"); ctx.fillStyle = gb; ctx.fillRect(0, yb, W, 9);
      var gf = ctx.createLinearGradient(0, yb + 9, 0, H); gf.addColorStop(0, "#2c3646"); gf.addColorStop(1, "#1d2532"); ctx.fillStyle = gf; ctx.fillRect(0, yb + 9, W, H - yb - 9);
      ctx.fillStyle = "rgba(255,255,255,.18)"; ctx.fillRect(0, yb, W, 1.5);
    }
    function jar(J, it, g, kind){
      var ctx = c.ctx, x = J.x, y = J.y, w = J.w, h = J.h;
      V3.shadow(ctx, x + w / 2, J.y + h - 2, w * .62, 7, .3);
      ctx.save(); ctx.beginPath(); C4.rr(ctx, x, y + 10, w, h - 12, 12); ctx.fillStyle = "rgba(225,236,247,.55)"; ctx.fill(); ctx.restore();
      var r = C4.rnd(kind === "c" ? 3 : 9), sc = Math.min(10, w / 10), nI = g.poly ? 9 : 12;
      for (var i = 0; i < nI; i++){ var xx = x + w * (.2 + .6 * r()), yy = y + 74 + (h - 84) * r() + Math.sin(st.t * 1.6 + i * 1.7) * 2; drawGroup(ctx, g, [i * 1.3, i * .8], xx, yy, sc, .95); }
      ctx.save(); ctx.beginPath(); C4.rr(ctx, x, y + 10, w, h - 12, 12); ctx.strokeStyle = "rgba(78,92,112,.9)"; ctx.lineWidth = 2.2; ctx.stroke();
      var gs = ctx.createLinearGradient(x + 4, 0, x + 20, 0); gs.addColorStop(0, "rgba(255,255,255,0)"); gs.addColorStop(.5, "rgba(255,255,255,.75)"); gs.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = gs; ctx.fillRect(x + 4, y + 18, 16, h - 30);
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(x + w - 9, y + 22, 3, h - 40);
      var lg = ctx.createLinearGradient(0, y, 0, y + 14); lg.addColorStop(0, "#8b98aa"); lg.addColorStop(1, "#5d6a7c"); ctx.fillStyle = lg; C4.rr(ctx, x - 3, y + 2, w + 6, 12, 4); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.95)"; C4.rr(ctx, x + 6, y + 24, w - 12, 40, 6); ctx.fill(); ctx.strokeStyle = kind === "c" ? "#1f4b9e" : "#c0321d"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.restore();
      S.draw.text(c, ionU(it, kind === "c"), x + w / 2, y + 38, {size:Math.min(17, w / 4.6), color:kind === "c" ? "#1f4b9e" : "#c0321d"});
      S.draw.text(c, kind === "c" ? "cations" : "anions", x + w / 2, y + 55, {size:12, color:"#5f6b7a", weight:700});
    }
    function balance(Q, qp, qm){
      var ctx = c.ctx, W = c.W, cx = W / 2, L = Math.min(240, W * .58), py = 34;
      st.tilt += (Math.max(-.22, Math.min(.22, Q * .05)) - st.tilt) * .12;
      var ang = -st.tilt, dx = Math.cos(ang) * L / 2, dy = Math.sin(ang) * L / 2;
      ctx.save(); ctx.strokeStyle = "#5d6a7c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, py); ctx.stroke();
      var bg = ctx.createLinearGradient(0, py - 4, 0, py + 5); bg.addColorStop(0, "#b8c3d1"); bg.addColorStop(1, "#6b788b");
      ctx.strokeStyle = bg; ctx.lineWidth = 7; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx - dx, py - dy); ctx.lineTo(cx + dx, py + dy); ctx.stroke(); ctx.restore();
      V3.ball(ctx, cx, py, 6, "#8b98aa");
      var ok = Q === 0 && st.ions.length > 0;
      [[-1, qp, "#1f4b9e", "+"], [1, qm, "#c0321d", "−"]].forEach(function(s){
        var ex = cx + s[0] * dx, ey = py + s[0] * dy, pw = Math.min(78, W * .19), panY = ey + 38;
        ctx.save(); ctx.strokeStyle = "rgba(93,106,124,.8)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(ex - pw / 2 + 4, panY); ctx.moveTo(ex, ey); ctx.lineTo(ex + pw / 2 - 4, panY); ctx.stroke();
        var pg = ctx.createLinearGradient(0, panY, 0, panY + 12); pg.addColorStop(0, "#d5dde7"); pg.addColorStop(1, "#7f8c9e"); ctx.fillStyle = pg;
        ctx.beginPath(); ctx.moveTo(ex - pw / 2, panY); ctx.quadraticCurveTo(ex, panY + 22, ex + pw / 2, panY); ctx.closePath(); ctx.fill(); ctx.restore();
        var n = Math.min(s[1], 12), cols = Math.min(6, Math.max(1, n)), rr = Math.min(5.5, pw / 14);
        for (var i = 0; i < n; i++){ var row = Math.floor(i / 6), col = i % 6, nr = Math.min(6, n - row * 6); V3.ball(ctx, ex + (col - (nr - 1) / 2) * rr * 2.1, panY - rr - row * rr * 1.9, rr, s[2]); }
        S.draw.text(c, s[1] ? s[3] + s[1] : "0", ex, panY + 22, {size:13, color:s[2]});
      });
    }
    k.draw(function(){
      if (!gC) return;
      var it = cur(), s = C4.salt(it[0], it[1]), ctx = c.ctx, W = c.W, H = c.H, J = jars(), yb = J.yb;
      var n = counts(), Q = charge(), qp = n[0] * it[0].q, qm = n[1] * it[1].q, neutral = st.ions.length > 0 && Q === 0, minimal = neutral && n[0] === s.x && n[1] === s.y;
      c.clear(); bg();
      balance(Q, qp, qm);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, yb); ctx.clip(); jar(J.c, it[0], gC, "c"); jar(J.a, it[1], gA, "a"); ctx.restore();
      /* plateau vu dans la même projection que les ions ; l'amas, posé dessus, est cadré pour occuper l'espace libre */
      var cx = W / 2, top = 128, neu = st.ions.length > 0 && Q === 0;
      var Rp = 3.4; st.ions.forEach(function(o){ var tt = o.tgt || [0, 0, 0], g = o.kind === "c" ? gC : gA; Rp = Math.max(Rp, Math.sqrt(tt[0] * tt[0] + tt[2] * tt[2]) + g.R * .7 + .15); });
      var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
      function ext2(pt, r){ var q = V3.proj(pt, st.v, 1, 0, 0); bx0 = Math.min(bx0, q.x - r); bx1 = Math.max(bx1, q.x + r); by0 = Math.min(by0, q.y - r); by1 = Math.max(by1, q.y + r); }
      for (var di = 0; di < 24; di++){ var an0 = di / 24 * 6.2832; ext2([Math.cos(an0) * Rp, 0, Math.sin(an0) * Rp], 0); }
      st.ions.forEach(function(o){ var tt = o.tgt || [0, 0, 0], g = o.kind === "c" ? gC : gA; g.atoms.forEach(function(a2){ var w = V3.spin(a2.p, o.ang[0], o.ang[1]); ext2([tt[0] + w[0], tt[1] + w[1], tt[2] + w[2]], a2.r); }); });
      var sk = st.sink || 0, availW = C4.lerp(W - 2 * J.c.w - 24, W - 24, sk), availH = yb - top - 14;
      var fitS = Math.min(availW / Math.max(1, bx1 - bx0), availH / Math.max(1, by1 - by0)) * .94;
      st.sc += (fitS - st.sc) * .15; var sc = st.sc, cyc = 0;
      var dpts = [], dbot = -1e9, dtop = 1e9; for (var dj = 0; dj < 40; dj++){ var an = dj / 40 * 6.2832; dpts.push([Math.cos(an) * Rp, 0, Math.sin(an) * Rp]); }
      dpts.forEach(function(pt){ var q = V3.proj(pt, st.v, sc, 0, 0); dbot = Math.max(dbot, q.y); });
      st.off += ((yb - 22) - dbot - st.off) * .2; cyc = st.off;
      cx = W / 2 - (bx0 + bx1) / 2 * sc;
      var dpp = dpts.map(function(pt){ return V3.proj(pt, st.v, sc, cx, cyc); }), cxy = V3.proj([0, 0, 0], st.v, sc, cx, cyc);
      V3.shadow(ctx, cxy.x, cxy.y + 10, Rp * sc * 1.05, Math.max(6, (dbot - cxy.y + 6) * .9), .32);
      ctx.fillStyle = "#56627a"; ctx.beginPath(); dpp.forEach(function(pp, j){ if (j) ctx.lineTo(pp.x, pp.y + 6); else ctx.moveTo(pp.x, pp.y + 6); }); ctx.closePath(); ctx.fill();
      var tg2 = ctx.createLinearGradient(cx - Rp * sc, 0, cx + Rp * sc, 0); tg2.addColorStop(0, "#8c98aa"); tg2.addColorStop(.45, "#e8edf3"); tg2.addColorStop(1, "#7a879a");
      ctx.fillStyle = tg2; ctx.beginPath(); dpp.forEach(function(pp, j){ if (j) ctx.lineTo(pp.x, pp.y); else ctx.moveTo(pp.x, pp.y); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1.2; ctx.stroke();
      /* ombres de contact de chaque ion sur le plateau */
      st.ions.forEach(function(o){ if (o.fly) return; var g = o.kind === "c" ? gC : gA, q = V3.proj([o.pos[0], 0, o.pos[2]], st.v, sc, cx, cyc); V3.shadow(ctx, q.x, q.y, g.R * sc * .8, g.R * sc * .8 * Math.max(.25, Math.sin(st.v.b)), .35); });
      /* assemblage : tous les atomes triés en profondeur */
      var items = [], scr = [], bottom = -1e9;
      st.ions.forEach(function(o, i){
        var g = o.kind === "c" ? gC : gA, pts = g.atoms.map(function(a){ var w = V3.spin(a.p, o.ang[0], o.ang[1]); return V3.proj([o.pos[0] + w[0], o.pos[1] + w[1], o.pos[2] + w[2]], st.v, sc, cx, cyc); });
        var ctr = V3.proj(o.pos, st.v, sc, cx, cyc), fl = o.fly ? C4.ease(o.fly.t) : 1;
        if (o.fly){ var dxo = (o.fly.x - ctr.x) * (1 - fl), dyo = (o.fly.y - ctr.y) * (1 - fl) - Math.sin(fl * Math.PI) * 40; pts.forEach(function(p){ p.x += dxo; p.y += dyo; }); ctr = {x:ctr.x + dxo, y:ctr.y + dyo, z:ctr.z + 3 * (1 - fl), s:ctr.s}; pts.forEach(function(p){ p.z += 3 * (1 - fl); }); }
        scr[i] = {x:ctr.x, y:ctr.y, r:g.R * sc * ctr.s * .8, lab:ionU(o.kind === "c" ? it[0] : it[1], o.kind === "c"), fly:!!o.fly, poly:g.poly, rr:g.atoms[0].r * sc * ctr.s};
        if (!o.fly) pts.forEach(function(p, j){ bottom = Math.max(bottom, p.y + g.atoms[j].r * sc * p.s); });
        g.bonds.forEach(function(b){ items.push({z:(pts[b[0]].z + pts[b[1]].z) / 2 - .05, bond:[pts[b[0]], pts[b[1]]], n:b[2]}); });
        g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, p:pts[j], a:a, lab:!g.poly ? ionU(o.kind === "c" ? it[0] : it[1], o.kind === "c") : null}); });
      });
      st.scr = scr;
      items.sort(function(x, y){ return x.z - y.z; }).forEach(function(q){
        if (q.bond) V3.bondN(ctx, q.bond[0], q.bond[1], Math.max(2, sc * .2), "#8d99aa", q.n);
        else V3.ball(ctx, q.p.x, q.p.y, q.a.r * sc * q.p.s, q.a.col);
      });
      /* étiquettes des ions assemblés (au-dessus de tout) */
      scr.forEach(function(s2){ if (s2.poly ? !s2.fly : s2.fly) return; S.draw.text(c, s2.lab, s2.x, s2.poly ? s2.y - s2.rr - 9 : s2.y - s2.rr - 10, {size:Math.max(12, Math.min(14, sc * .48)), color:"#fff", weight:800, bg:"rgba(22,32,48,.72)"}); });
      /* l'amas se pose sur le plateau */
      /* ions qui retournent au bocal, ion porté à la souris */
      st.back.forEach(function(b){ var Jb = J[b.kind], e = C4.ease(b.t), x = C4.lerp(b.x, Jb.x + Jb.w / 2, e), y = C4.lerp(b.y, Jb.y + 12, e) - Math.sin(e * Math.PI) * 50; drawGroup(ctx, b.kind === "c" ? gC : gA, b.ang, x, y, sc * (1 - .5 * e), 1 - .6 * e); });
      if (st.carry){ drawGroup(ctx, st.carry.kind === "c" ? gC : gA, [st.t, .4], st.carry.x, st.carry.y, sc, .95); }
      if (!st.ions.length && !st.carry && !st.auto){ S.draw.text(c, "Fais glisser des ions d'un bocal vers le plateau", cx, cyc, {size:13, color:"#5f6b7a", bg:"rgba(255,255,255,.85)"}); }
      /* plaque de la formule, en haut entre les plateaux de la balance */
      var fx = s.x, fy = s.y, userF = (function(){ function part(i, m){ if (m === 1) return i.s; return (i.poly ? "(" + i.s + ")" : i.s) + m; } return n[0] && n[1] ? part(it[0], n[0]) + part(it[1], n[1]) : ""; })();
      var l1 = !st.ions.length ? "plateau vide" : neutral ? (minimal ? C4.uni(s.f) : C4.uni(userF) + " → " + C4.uni(s.f)) : "charge " + (Q > 0 ? "+" : "−") + Math.abs(Q);
      var l2 = !st.ions.length ? "glisse des ions" : neutral ? (minimal ? "neutre" : "neutre, à simplifier") : (Q > 0 ? "ajoute des anions" : "ajoute des cations");
      var fs1 = neutral ? (W < 460 ? 21 : 25) : 17; ctx.save(); ctx.font = "800 " + fs1 + "px Mulish, system-ui, sans-serif"; var pw1 = Math.min(W * .4, Math.max(96, ctx.measureText(l1).width + 26)); ctx.restore();
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; ctx.fillStyle = "#26303f"; C4.rr(ctx, cx - pw1 / 2, 70, pw1, 50, 10); ctx.fill(); ctx.restore();
      S.draw.text(c, l1, cx, 90, {size:fs1, color:neutral ? "#f4efe4" : "#ffd9a0", weight:800});
      S.draw.text(c, l2, cx, 110, {size:11.5, color:neutral ? "#8fbf9f" : "#c9d3df", weight:700});
      var m = C4.M(s.f);
      ro.set(0, neutral ? (minimal ? C4.sub(s.f) : C4.sub(userF) + " → " + C4.sub(s.f)) : "pas encore neutre");
      ro.set(1, (Q > 0 ? "+" : Q < 0 ? "−" : "") + Math.abs(Q) + " (+" + qp + " / " + (qm ? "−" + qm : "0") + ")");
      ro.set(2, minimal && !isNaN(m) ? S.fmt(m, 1) + " g/mol" : "—");
      if (minimal) nm.set("<b>" + s.nom + "</b> : " + fx + " × (+" + it[0].q + ") = +" + fx * it[0].q + " et " + fy + " × (−" + it[1].q + ") = −" + fy * it[1].q + ". M = " + massTxt(s.f) + " = " + S.fmt(m, 1) + " g/mol." + (s.note ? "<br>" + s.note : ""), s.note && /n'existe|instable/.test(s.note) ? "warn" : "ok");
      else if (neutral) nm.set("L'ensemble est neutre, mais pas avec les plus petits nombres possibles : divise les deux nombres par " + (n[0] / s.x) + ". La formule s'écrit <b>" + C4.sub(s.f) + "</b>.", "warn");
      else nm.set(st.ions.length ? "Il manque " + (Q > 0 ? "des charges − : ajoute un anion " + ionH(it[1], 0) : "des charges + : ajoute un cation " + ionH(it[0], 1)) + "." : "Glisse des ions d'un bocal vers le plateau, ou laisse la démonstration les assembler.", "");
    });
    function massTxt(f){ var cmp = C4.parse(f), out = Object.keys(cmp).map(function(e){ return [e, cmp[e]]; }); return out.map(function(o){ return (o[1] > 1 ? o[1] + " × " : "") + S.fmt(C4.MM[o[0]], 1); }).join(" + "); }
    lp.play();
  }
});

SFA.sim({
  id:"c4-c01-quiz", ch:"c01", tag:"Exploration",
  titre:"Nom, formule : juste ou fausse ?",
  resume:"Une formule est proposée dans le cahier : ses ions se posent un à un sur le plateau, le compteur additionne les charges, puis la correction ajoute ou retire des ions jusqu'à la formule juste.",
  but:"Choisis un composé et une formule proposée (ou laisse défiler la démonstration). Les ions de la proposition se posent sur le plateau et le compteur fait la somme de leurs charges : une formule juste donne 0 avec les plus petits nombres possibles. Clique sur « Comparer avec la formule juste » pour voir les ions arriver ou repartir jusqu'à la bonne formule. Fais tourner le plateau à la souris.",
  aRetenir:"Pour écrire ou contrôler une formule : 1) repère les ions et leurs charges, 2) prends autant de cations et d'anions qu'il faut pour que la somme des charges soit nulle, 3) garde les plus petits nombres possibles. Le nom se lit « anion de cation » : sulfate d'aluminium = Al₂(SO₄)₃.",
  piege:"Ca₂SO₄ ou Al₂SO₄ semblent « normaux » mais les charges ne s'annulent pas. Et Ca₂(SO₄)₂ est neutre, mais pas simplifié : la formule s'écrit CaSO₄. Un ion polyatomique reste un bloc : parenthèses dès qu'il en faut plus d'un, comme dans Ca(OH)₂ (CaOH₂ voudrait dire un seul O et deux H).",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var c = k.canvas(500); V3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 530; });
    function cat(s, q){ return C4.CAT.filter(function(i){ return i.s === s && (!q || i.q === q); })[0]; }
    function ani(s){ return C4.AN.filter(function(i){ return i.s === s; })[0]; }
    var LIST = [[cat("Al"), ani("SO4")], [cat("Na"), ani("Cl")], [cat("Al"), ani("O")], [cat("Ca"), ani("Cl")], [cat("Ca"), ani("OH")], [cat("Na"), ani("PO4")], [cat("Mg"), ani("NO3")],
      [cat("Fe", 3), ani("O")], [cat("NH4"), ani("SO4")], [cat("Na"), ani("CO3")], [cat("Ca"), ani("SO4")], [cat("Ca"), ani("PO4")]];
    function ionU(i, plus){ return i.s === "OH" ? "HO⁻" : C4.ionUni(i, plus); }
    function ionH(i, plus){ return i.s === "OH" ? "HO<sup>−</sup>" : C4.ionHtml(i, plus); }
    function du(nom, art){ return (/^[aeiouyéèh]/i.test(nom) ? (art === "du " ? "de l'" : "l'") : art) + nom; }
    function part(i, n){ if (n === 1) return i.s; return (i.poly ? "(" + i.s + ")" : i.s) + n; }
    function form(p, x, y){ return part(p[0], x) + part(p[1], y); }
    /* propositions : la juste et les erreurs les plus fréquentes */
    function cands(p){
      var s = C4.salt(p[0], p[1]), x = s.x, y = s.y, out = [], seen = {};
      function add(a, b, why){ if (a < 1 || b < 1 || a > 6 || b > 6) return; var f = form(p, a, b); if (seen[f]) return; seen[f] = 1; out.push({x:a, y:b, f:f, why:why}); }
      if (x === 1 && y === 1){ add(2, 1, "un cation de trop"); add(1, 2, "un anion de trop"); }
      else {
        if (y > 1) add(x, 1, "il manque des anions"); else add(1, y, "il manque des cations");
        if (x !== y) add(y, x, "indices inversés");
        if (out.length < 2) add(1, 1, "un ion de chaque, par réflexe");
      }
      add(2 * x, 2 * y, "neutre, mais pas simplifiée");
      if (out.length < 3) add(1, 1, "un ion de chaque, par réflexe");
      add(x, y, "juste");
      return out;
    }
    var st = {ions:[], phase:"build", pt:0, auto:true, t:0, v:{a:0, b:.58, k:.04, bmin:.38, bmax:.95, user:0}, sc:20, seed:1, cand:[], ci:0};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    var cmp = k.select("Composé", LIST.map(function(p, i){ return [i, C4.salt(p[0], p[1]).nom]; }), 0, function(){ user(); geom(); fillCands(); start(); });
    var prop = k.select("Formule proposée", [["0", "…"]], "0", function(){ user(); start(); });
    k.button("Comparer avec la formule juste", function(){ user(); if (st.phase !== "fix" && st.phase !== "done"){ st.phase = "fix"; st.pt = .3; } }, true);
    k.button("Reposer la proposition", function(){ user(); start(); });
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; if (v) start(); });
    var ro = k.readouts(["Charge sur le plateau", "Diagnostic", "Formule juste"]);
    var nt = k.note("", "");
    function pair(){ return LIST[+cmp.value]; }
    function fillCands(){
      st.cand = cands(pair()); var el = prop.el; el.innerHTML = "";
      st.cand.forEach(function(q, i){ var o = document.createElement("option"); o.value = i; o.textContent = C4.uni(q.f); el.appendChild(o); });
      /* proposition de départ : la première erreur de la liste */
      prop.set("0");
    }
    function cur(){ return st.cand[+prop.value] || st.cand[0]; }
    /* nouvelle proposition : on vide d'abord le plateau (ions marqués « old ») ; le compteur ne repart de zéro qu'une fois le plateau vide */
    function start(){ st.ions.forEach(function(o){ o.leave = o.leave || 0.001; o.old = true; }); st.phase = "build"; st.pt = -.35; }
    function clearing(){ return st.ions.some(function(o){ return o.old; }); }
    function counts(){ var n = [0, 0]; st.ions.forEach(function(o){ if (!o.leave) n[o.kind]++; }); return n; }
    function charge(){ var p = pair(), n = counts(); return n[0] * p[0].q - n[1] * p[1].q; }
    var geo = [null, null];
    /* un petit cation (Al³⁺, Fe³⁺…) est affiché à une taille lisible, comme les autres cations */
    function big(g){ if (!g.poly && g.R < .84){ g.atoms[0].r = .84; g.R = .84; } return g; }
    function geom(){ var p = pair(); geo = [big(V3.ion(p[0])), big(V3.ion(p[1]))]; }
    function addIon(kind){ st.seed++; var r = C4.rnd(st.seed * 7919); st.ions.push({kind:kind, pos:null, tgt:null, app:0, leave:0, ang:[.3 + r() * .5, .2 + r() * .4], g:geo[kind]}); layout(); }
    /* ions réellement posés sur le plateau : c'est eux que le compteur additionne */
    function landed(){ var n = [0, 0]; st.ions.forEach(function(o){ if (!o.leave && o.app >= 1) n[o.kind]++; }); return n; }
    function dropIon(kind){ for (var i = st.ions.length - 1; i >= 0; i--){ var o = st.ions[i]; if (o.kind === kind && !o.leave){ o.leave = .001; layout(); return; } } }
    function layout(){
      var p = pair(), live = st.ions.filter(function(o){ return !o.leave; });
      if (!live.length) return;
      /* deux rangées : les cations derrière, les anions devant, régulièrement espacés */
      var R = Math.max(geo[0].R, geo[1].R), dx = 2 * R + .55, dz = 2 * R + 1.4, rows = [[], []];
      live.forEach(function(o){ rows[o.kind].push(o); });
      var per = c.W < 460 ? 3 : 4, rC = Math.ceil(rows[0].length / per), rA = Math.ceil(rows[1].length / per), tr = Math.max(1, rC + rA); st.nrows = tr;
      rows.forEach(function(row, k2){ row.forEach(function(o, i){ var mn = 1e9; o.g.atoms.forEach(function(a){ mn = Math.min(mn, V3.spin(a.p, o.ang[0], o.ang[1])[1] - a.r); });
        var ri = Math.floor(i / per), inRow = Math.min(per, row.length - ri * per), j = i % per, rowIdx = (k2 ? rC : 0) + ri;
        o.tgt = [(j - (inRow - 1) / 2) * dx, -mn, (rowIdx - (tr - 1) / 2) * dz]; if (!o.pos) o.pos = [o.tgt[0], o.tgt[1] + 5, o.tgt[2]]; }); });
    }
    geom(); fillCands(); start();
    c.pointer(function(type, p){ if (type === "move"){ c.cv.style.cursor = "grab"; return; } V3.orbit(st.v, type, p); });
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null){ st.v.a = .32 * Math.sin(st.t * .35); st.v.b += (.58 - st.v.b) * Math.min(1, dt * 2); }
      st.ions.forEach(function(o){ if (o.tgt) for (var i = 0; i < 3; i++) o.pos[i] += (o.tgt[i] - o.pos[i]) * Math.min(1, dt * 5); o.app = Math.min(1, o.app + dt * 3); if (o.leave) o.leave += dt * 1.8; });
      st.ions = st.ions.filter(function(o){ return !o.leave || o.leave < 1; });
      var q = cur(), p = pair(), s = C4.salt(p[0], p[1]), n = counts();
      st.pt += dt;
      if (st.phase === "build" && st.pt > .45 && st.ions.some(function(o){ return !o.leave && o.app < 1; })) st.pt = .3;
      if (st.phase === "build"){
        if (clearing()) st.pt = Math.min(st.pt, .2);
        else if (st.pt > .45){ st.pt = 0; if (n[0] < q.x) addIon(0); else if (n[1] < q.y) addIon(1); else if (!st.ions.some(function(o){ return o.leave; })){ st.phase = "verdict"; st.pt = 0; } }
      } else if (st.phase === "verdict"){
        if (st.auto && st.pt > 2.2){ st.phase = "fix"; st.pt = 0; }
      } else if (st.phase === "fix"){
        if (st.pt > .5){ st.pt = 0; if (n[0] > s.x) dropIon(0); else if (n[1] > s.y) dropIon(1); else if (n[0] < s.x) addIon(0); else if (n[1] < s.y) addIon(1); else { st.phase = "done"; st.pt = 0; } }
      } else if (st.phase === "done"){
        if (st.auto && st.pt > 3){ var ni = +prop.value + 1; if (ni >= st.cand.length){ cmp.set(String((+cmp.value + 1) % LIST.length)); geom(); fillCands(); } else prop.set(String(ni)); start(); }
      }
      k.redraw();
    });
    function lay(){ var W = c.W, H = c.H, mob = W < 460; return {W:W, H:H, mob:mob, nb:mob ? {x:12, y:10, w:W - 24, h:150} : {x:16, y:14, w:W * .56, h:160}, ct:mob ? {x:12, y:170, w:W - 24, h:66} : {x:W * .6 + 6, y:16, w:W * .4 - 22, h:158}, top:mob ? 246 : 184, yb:mob ? H - 92 : H - 20}; }
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, p = pair(), s = C4.salt(p[0], p[1]), q = cur(), n = landed(), Q = n[0] * p[0].q - n[1] * p[1].q;
      var neutral = Q === 0 && n[0] + n[1] > 0, simplest = neutral && n[0] === s.x && n[1] === s.y, juste = q.x === s.x && q.y === s.y;
      var showV = st.phase !== "build";
      c.clear();
      /* bureau en bois, mur clair */
      var gw = ctx.createLinearGradient(0, 0, 0, H); gw.addColorStop(0, "#d9c3a2"); gw.addColorStop(1, "#b8986f"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(110,75,40,.16)"; ctx.lineWidth = 1.2; var rg = C4.rnd(5); for (var i = 0; i < 18; i++){ var gy = rg() * H; ctx.beginPath(); ctx.moveTo(0, gy); ctx.bezierCurveTo(W * .3, gy + (rg() - .5) * 14, W * .7, gy + (rg() - .5) * 14, W, gy + (rg() - .5) * 8); ctx.stroke(); }
      /* ---- plateau tournant : un disque large, vu en légère plongée ---- */
      var Rm = Math.max(geo[0].R, geo[1].R), need = 3 * Rm, sb = Math.sin(st.v.b), cb = Math.cos(st.v.b), thick = 12;
      st.ions.forEach(function(o){ var tt = o.tgt || [0, 0, 0]; if (!o.leave) need = Math.max(need, Math.sqrt(tt[0] * tt[0] + tt[2] * tt[2]) + o.g.R + .45); });
      st.need = st.need ? st.need + (need - st.need) * .1 : need; need = st.need;
      var legH = 26, availH = L.yb - L.top - legH - 8, Pr = W * .41, sc = Math.min(Pr / need, 40 / Rm);
      /* hauteur occupée : bord arrière du disque (ou sommet des ions du fond) jusqu'au bord avant et à l'épaisseur */
      var zb = 0; st.ions.forEach(function(o){ if (!o.leave && o.tgt) zb = Math.min(zb, o.tgt[2]); });
      var hUse = Pr * sb + Math.max(Pr * sb, (-zb * sb + 2 * Rm * cb) * sc) + thick;
      if (hUse > availH){ var fk = availH / hUse; Pr *= fk; sc *= fk; }
      st.Pr = st.Pr ? st.Pr + (Pr - st.Pr) * .12 : Pr; st.sc += (sc - st.sc) * .12; Pr = st.Pr; sc = st.sc;
      var Rpl = Pr / sc, cx = W / 2, cy = L.yb - 10 - thick - Pr * sb;
      var rim = [], rimB = [];
      for (var ai = 0; ai <= 72; ai++){ var th = ai / 72 * 6.2832; rim.push(V3.proj([Rpl * Math.cos(th), 0, Rpl * Math.sin(th)], st.v, sc, cx, cy)); }
      rim.forEach(function(pp){ rimB.push({x:pp.x, y:pp.y + thick}); });
      var c0 = V3.proj([0, 0, 0], st.v, sc, cx, cy);
      V3.shadow(ctx, c0.x, c0.y + thick + 6, Pr * 1.06, Pr * sb * 1.05 + 6, .34);
      function poly(pts){ ctx.beginPath(); pts.forEach(function(pp, j){ if (j) ctx.lineTo(pp.x, pp.y); else ctx.moveTo(pp.x, pp.y); }); ctx.closePath(); }
      /* tranche du disque : on ne dessine que la moitié avant */
      var gsd = ctx.createLinearGradient(cx - Pr, 0, cx + Pr, 0); gsd.addColorStop(0, "#3e4859"); gsd.addColorStop(.5, "#6e7b8f"); gsd.addColorStop(1, "#353e4d");
      ctx.fillStyle = gsd; ctx.beginPath(); ctx.ellipse(cx, c0.y + thick, Pr, Pr * sb, 0, 0, Math.PI); ctx.lineTo(cx - Pr, c0.y); ctx.ellipse(cx, c0.y, Pr, Pr * sb, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
      var tg = ctx.createRadialGradient(cx - Pr * .3, c0.y - Pr * sb * .5, Pr * .05, cx, c0.y, Pr * 1.05); tg.addColorStop(0, "#f6f8fb"); tg.addColorStop(.55, "#c9d1dc"); tg.addColorStop(1, "#8794a8");
      ctx.fillStyle = tg; ctx.beginPath(); ctx.ellipse(cx, c0.y, Pr, Pr * sb, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1.5; ctx.stroke();
      /* sillons concentriques : on voit le plateau tourner */
      ctx.save(); ctx.strokeStyle = "rgba(70,82,100,.13)"; ctx.lineWidth = 1; for (var ring = .35; ring < .97; ring += .2){ ctx.beginPath(); ctx.ellipse(cx, c0.y, Pr * ring, Pr * sb * ring, 0, 0, 6.2832); ctx.stroke(); }
      var mk = V3.proj([Rpl * .9, 0, 0], st.v, sc, cx, cy); ctx.fillStyle = "rgba(70,82,100,.35)"; ctx.beginPath(); ctx.ellipse(mk.x, mk.y, 5, 5 * sb, 0, 0, 6.2832); ctx.fill(); ctx.restore();
      /* ions : ombres puis atomes triés en profondeur */
      var items = [], labs = [];
      st.ions.forEach(function(o){
        var g = o.g, ap = C4.ease(o.app), lv = o.leave ? C4.ease(o.leave) : 0, lift = (1 - ap) * 4 + lv * 5, al = Math.min(ap, 1 - lv);
        var base = [o.pos[0], o.pos[1] + lift, o.pos[2]];
        if (al > .05){ var sq = V3.proj([o.pos[0], 0, o.pos[2]], st.v, sc, cx, cy); V3.shadow(ctx, sq.x, sq.y, g.R * sc * .95, g.R * sc * .95 * sb, .24 * al); V3.shadow(ctx, sq.x, sq.y, g.R * sc * .5, g.R * sc * .5 * sb, .5 * al); /* ombre de contact */ }
        var pts = g.atoms.map(function(a){ var w = V3.spin(a.p, o.ang[0], o.ang[1]); return V3.proj([base[0] + w[0], base[1] + w[1], base[2] + w[2]], st.v, sc, cx, cy); });
        g.bonds.forEach(function(b){ items.push({z:(pts[b[0]].z + pts[b[1]].z) / 2 - .05, bond:[pts[b[0]], pts[b[1]]], n:b[2], al:al}); });
        g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, p:pts[j], a:a, al:al}); });
        var ctr = V3.proj(base, st.v, sc, cx, cy), first = st.ions.filter(function(o2){ return o2.kind === o.kind && !o2.leave; })[0] === o; if (false) labs.push({x:ctr.x, y:ctr.y - (g.poly ? g.R * sc * .75 : g.atoms[0].r * sc * ctr.s) - 10, t:ionU(o.kind ? p[1] : p[0], !o.kind), leave:o.leave});
      });
      items.sort(function(a1, b1){ return a1.z - b1.z; }).forEach(function(it){ if (it.bond){ ctx.save(); ctx.globalAlpha = it.al; V3.bondN(ctx, it.bond[0], it.bond[1], Math.max(2, sc * .2), "#8d99aa", it.n); ctx.restore(); } else V3.ball(ctx, it.p.x, it.p.y, it.a.r * sc * it.p.s, it.a.col, it.al); });
      /* ---- cahier et compteur : dessinés APRÈS les ions, qui tombent donc derrière eux ---- */
      function panels(){
      /* cahier */
      var nb = L.nb; ctx.save(); ctx.translate(nb.x + nb.w / 2, nb.y + nb.h / 2); ctx.rotate(-.012); ctx.shadowColor = "rgba(40,25,10,.3)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; ctx.fillStyle = "#fdfdf8"; ctx.fillRect(-nb.w / 2, -nb.h / 2, nb.w, nb.h); ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(90,140,200,.22)"; ctx.lineWidth = 1; for (var gx = -nb.w / 2 + 8; gx < nb.w / 2; gx += 8){ ctx.beginPath(); ctx.moveTo(gx, -nb.h / 2); ctx.lineTo(gx, nb.h / 2); ctx.stroke(); } for (var gy2 = -nb.h / 2 + 8; gy2 < nb.h / 2; gy2 += 8){ ctx.beginPath(); ctx.moveTo(-nb.w / 2, gy2); ctx.lineTo(nb.w / 2, gy2); ctx.stroke(); }
      ctx.strokeStyle = "rgba(210,60,60,.55)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-nb.w / 2 + 26, -nb.h / 2); ctx.lineTo(-nb.w / 2 + 26, nb.h / 2); ctx.stroke(); ctx.restore();
      var ink = "#1f3a8f", grey = "#7d8796", x0 = nb.x + 36, dim = showV && !juste;
      S.draw.text(c, s.nom.charAt(0).toUpperCase() + s.nom.slice(1) + " :", x0, nb.y + 22, {size:L.mob ? 15 : 16, color:ink, align:"left", weight:700});
      var fsz = L.mob ? 28 : 32, fy = nb.y + (L.mob ? 54 : 60);
      ctx.save(); ctx.font = "700 " + fsz + "px Mulish, system-ui, sans-serif"; var fw = ctx.measureText(C4.uni(q.f)).width; ctx.restore();
      S.draw.text(c, C4.uni(q.f), x0 + 6, fy, {size:fsz, color:dim ? grey : ink, align:"left", weight:700});
      if (dim) S.draw.line(c, x0 + 2, fy + 1, x0 + fw + 10, fy + 1, grey, 1.4);
      if (st.phase === "done" || (showV && juste)){
        if (juste) S.draw.text(c, "c'est la formule du composé", x0 + 6, nb.y + nb.h - (L.mob ? 26 : 30), {size:15, color:ink, align:"left", weight:700});
        else { var ft = "→ " + C4.uni(s.f), fz = L.mob ? 22 : 26; ctx.save(); ctx.font = "700 " + fz + "px Mulish, system-ui, sans-serif"; var fw2 = ctx.measureText(ft).width; ctx.restore(); fz = Math.max(14, Math.min(fz, fz * (nb.w - 50) / fw2));
          S.draw.text(c, ft, x0 + 6, nb.y + nb.h - (L.mob ? 26 : 30), {size:fz, color:ink, align:"left", weight:700}); }
      }
      var why = showV ? (juste ? "neutre, plus petits nombres" : q.why) : "";
      if (why) S.draw.text(c, why, x0 + 6, nb.y + (L.mob ? 88 : 98), {size:L.mob ? 13 : 14, color:"#4a5568", align:"left", weight:700});
      /* ---- compteur de charges ---- */
      var ct = L.ct; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = "#26303f"; C4.rr(ctx, ct.x, ct.y, ct.w, ct.h, 12); ctx.fill(); ctx.restore();
      var plus = n[0] * p[0].q, minus = n[1] * p[1].q, empty = n[0] + n[1] === 0, clr = clearing();
      /* pas de « +0 » ni de « −0 » ; plateau vide ou en train de se vider : ni « neutre », ni vert */
      function sg(v, sgn){ return v === 0 ? "0" : sgn + v; }
      var l1 = n[0] + " × (+" + p[0].q + ") = " + sg(plus, "+"), l2 = n[1] + " × (−" + p[1].q + ") = " + sg(minus, "−");
      var qT = clr ? "…" : (Q > 0 ? "+" : Q < 0 ? "−" : "") + Math.abs(Q), qC = clr || empty ? "#c9d2de" : Q === 0 ? "#8fe0ae" : "#ffd27a";
      var stT = clr ? "on vide le plateau…" : empty ? "plateau vide" : Q === 0 ? (simplest ? "neutre, simplifiée" : "neutre") : "pas neutre";
      if (L.mob){
        /* deux lignes, comme sur ordinateur */
        if (clr) S.draw.text(c, stT, ct.x + 16, ct.y + ct.h / 2, {size:14, color:"#c9d2de", weight:800, align:"left"});
        else { S.draw.text(c, l1, ct.x + 16, ct.y + 22, {size:14, color:"#9cc3ff", weight:800, align:"left"});
          S.draw.text(c, l2, ct.x + 16, ct.y + 45, {size:14, color:"#ffb3a6", weight:800, align:"left"}); }
        S.draw.text(c, "somme", ct.x + ct.w - 86, ct.y + ct.h / 2 + 1, {size:13, color:"#8a96a8", weight:800, align:"right"});
        S.draw.text(c, qT, ct.x + ct.w - 18, ct.y + ct.h / 2 + 1, {size:34, color:qC, weight:800, align:"right", mono:true});
      } else {
        S.draw.text(c, "COMPTEUR DE CHARGES", ct.x + ct.w / 2, ct.y + 18, {size:12, color:"#8a96a8", weight:800});
        if (!clr){ S.draw.text(c, l1, ct.x + ct.w / 2, ct.y + 42, {size:14, color:"#9cc3ff", weight:800});
          S.draw.text(c, l2, ct.x + ct.w / 2, ct.y + 62, {size:14, color:"#ffb3a6", weight:800}); }
        S.draw.text(c, "somme", ct.x + 18, ct.y + 106, {size:12, color:"#8a96a8", weight:800, align:"left"});
        S.draw.text(c, qT, ct.x + ct.w - 20, ct.y + 106, {size:44, color:qC, weight:800, align:"right", mono:true});
        S.draw.text(c, stT, ct.x + ct.w / 2, ct.y + ct.h - 14, {size:12, color:clr || empty ? "#c9d2de" : Q === 0 ? "#8fbf9f" : "#ffd27a", weight:700});
      }
      }
      panels();
      /* une étiquette par rangée, à gauche de la rangée */
      /* légende : rangée du fond = cations, rangée de devant = anions (ions posés) */
      var lgF = L.mob ? 14 : 15, lgy = L.top + 12, lgT = [0, 1].map(function(kd){ return n[kd] + " × " + ionU(kd ? p[1] : p[0], !kd); });
      ctx.save(); ctx.font = "800 " + lgF + "px Mulish, system-ui, sans-serif"; var lgW = lgT.map(function(t){ return ctx.measureText(t).width; }); ctx.restore();
      var lgx = W / 2 - (lgW[0] + lgW[1] + 2 * 22 + 28) / 2;
      ctx.save(); ctx.fillStyle = "rgba(255,250,240,.88)"; C4.rr(ctx, lgx - 10, lgy - 14, lgW[0] + lgW[1] + 2 * 22 + 28 + 20, 28, 14); ctx.fill(); ctx.restore();
      [0, 1].forEach(function(kd){ V3.ball(ctx, lgx + 8, lgy, 8, geo[kd].atoms[0].col); S.draw.text(c, lgT[kd], lgx + 22, lgy + .5, {size:lgF, color:kd ? "#9b2a17" : "#1f4b9e", weight:800, align:"left"});
        lgx += lgW[kd] + 22; if (!kd){ S.draw.text(c, "·", lgx + 14, lgy, {size:lgF, color:"#6b5a44", weight:800}); lgx += 28; } });
      /* ---- lectures ---- */
      ro.set(0, clearing() ? "…" : (Q > 0 ? "+" : Q < 0 ? "−" : "") + Math.abs(Q) + " (" + n[0] + " × " + (p[0].q > 1 ? "+" + p[0].q : "+1") + ", " + n[1] + " × −" + p[1].q + ")");
      ro.set(1, st.phase === "build" ? "pose des ions…" : juste ? "neutre, plus petits nombres" : q.why);
      ro.set(2, showV ? C4.sub(s.f) : "…");
      var expl = q.x + " × (+" + p[0].q + ") + " + q.y + " × (−" + p[1].q + ") = " + (q.x * p[0].q - q.y * p[1].q > 0 ? "+" : "") + (q.x * p[0].q - q.y * p[1].q).toString().replace("-", "−");
      if (st.phase === "build") nt.set("Proposition « " + C4.sub(q.f) + " » pour " + du(s.nom, "le ") + " : les ions " + ionH(p[0], 1) + " et " + ionH(p[1], 0) + " se posent sur le plateau.", "");
      else if (juste) nt.set("<b>" + C4.sub(q.f) + "</b> : " + expl + ", et " + q.x + " et " + q.y + " n'ont pas de diviseur commun autre que 1. C'est la formule " + du(s.nom, "du ") + ".", "");
      else nt.set("<b>" + C4.sub(q.f) + "</b> (" + q.why + ") : " + expl + (q.x * p[0].q === q.y * p[1].q ? ", c'est neutre, mais " + q.x + " et " + q.y + " se divisent par " + C4.gcd(q.x, q.y) : "") + ". La formule juste est <b>" + C4.sub(s.f) + "</b> : " + s.x + " × (+" + p[0].q + ") + " + s.y + " × (−" + p[1].q + ") = 0." + (st.phase === "done" ? "" : " Clique sur « Comparer avec la formule juste » pour voir les ions changer."), "");
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c01-charges", ch:"c01", tag:"Exploration",
  titre:"Équilibrer les charges avec les indices",
  resume:"Une grande balance à fléau où les « poids » sont des charges : des cations en 3D d'un côté, des anions de l'autre. Le fléau se met d'aplomb quand la somme des charges est nulle, et la formule s'écrit.",
  but:"Choisis deux ions, puis règle x et y (curseurs, boutons − et + sous les plateaux, ou clic sur un plateau pour y ajouter un ion). Le plateau le plus chargé descend : ajoute des ions de l'autre côté jusqu'à ce que le fléau soit d'aplomb. La formule s'affiche quand les charges s'annulent ; elle est juste quand x et y sont aussi les plus petits possibles. Fais glisser le fond pour faire tourner les ions.",
  aRetenir:"Neutralité : x × (charge du cation) + y × (charge de l'anion) = 0, où x et y sont les indices de la formule. On prend les plus petits entiers possibles : si x et y ont un diviseur commun, on simplifie. Pour Al³⁺ et O²⁻ : 2 × (+3) = +6 et 3 × (−2) = −6, la somme est nulle, d'où Al₂O₃. Un ion polyatomique répété se met entre parenthèses : Ca₃(PO₄)₂.",
  piege:"Ne confonds pas indice et charge : dans Al₂O₃, le « 2 » compte les ions Al³⁺, il ne change pas leur charge. Et une balance d'aplomb ne suffit pas : Ca₂O₂ est neutre, mais la formule s'écrit CaO, avec les plus petits nombres. Enfin, la balance compare le nombre de charges + et − (des charges opposées ne pèsent pas) : ce n'est pas la masse des ions qu'elle mesure.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var c = k.canvas(470); V3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 480; });
    var cations = C4.CAT.filter(function(i){ return i.s !== "H"; });
    function ionU(i, plus){ return i.s === "OH" ? "HO⁻" : C4.ionUni(i, plus); }
    var st = {ang:0, w:0, t:0, auto:true, step:0, wait:1.2, hold:0, pre:0, v:{a:.4, b:.42, k:.05, user:0}, hits:[], pull:[0, 0], drag:null};
    function user(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    var ca = k.select("Cation", cations.map(function(i, n){ return [n, ionU(i, 1) + " — " + i.nom]; }), 11, function(){ user(); geo(); });
    var an = k.select("Anion", C4.AN.map(function(i, n){ return [n, ionU(i, 0) + " — " + i.nom]; }), 4, function(){ user(); geo(); });
    var X = k.slider("x (nombre de cations)", 1, 6, 1, 1, "", user), Y = k.slider("y (nombre d'anions)", 1, 6, 1, 1, "", user);
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; st.wait = .8; st.hold = 0; });
    var ro = k.readouts(["Charges +", "Charges −", "Somme des charges", "Formule écrite"]);
    var nt = k.note("", "");
    /* couples de la démonstration : [cation, anion] (indices des listes) */
    function ci(s, q){ for (var i = 0; i < cations.length; i++) if (cations[i].s === s && cations[i].q === q) return i; return 0; }
    function ai(s){ for (var i = 0; i < C4.AN.length; i++) if (C4.AN[i].s === s) return i; return 0; }
    var PRE = [[ci("Al", 3), ai("O")], [ci("Ca", 2), ai("Cl")], [ci("Fe", 3), ai("SO4")], [ci("Na", 1), ai("PO4")], [ci("Ca", 2), ai("PO4")], [ci("NH4", 1), ai("SO4")], [ci("Mg", 2), ai("NO3")]];
    var gC, gA;
    /* un petit cation (Al³⁺, Fe³⁺, Mg²⁺…) est affiché à une taille lisible, comme les autres cations */
    function big(g){ if (!g.poly && g.R < .84){ g.atoms[0].r = .84; g.R = .84; } return g; }
    function geo(){ gC = big(V3.ion(cations[+ca.value])); gA = big(V3.ion(C4.AN[+an.value])); }
    geo();
    function lay(){
      var W = c.W, H = c.H, mob = W < 460, yB = mob ? H - 84 : H - 46, py = mob ? 196 : 166, hl = mob ? W * .32 : Math.min(200, W * .33), drop = mob ? 150 : 128;
      return {W:W, H:H, mob:mob, yB:yB, px:W / 2, py:py, hl:hl, drop:drop, pw:mob ? Math.min(124, W * .36 - 8) : 168, board:{x:W / 2 - (mob ? W / 2 - 10 : 190), y:10, w:mob ? W - 20 : 380, h:mob ? 104 : 92}};
    }
    function ends(L){ var a = st.ang; return [{x:L.px - L.hl * Math.cos(a), y:L.py - L.hl * Math.sin(a)}, {x:L.px + L.hl * Math.cos(a), y:L.py + L.hl * Math.sin(a)}]; }
    c.pointer(function(type, p){
      var L = lay();
      if (type === "move"){ var on = st.hits.some(function(h){ return p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h; }); c.cv.style.cursor = on ? "pointer" : "grab"; return; }
      if (type === "down"){
        for (var i = 0; i < st.hits.length; i++){ var h = st.hits[i]; if (p.x > h.x && p.x < h.x + h.w && p.y > h.y && p.y < h.y + h.h){ user(); var s = h.side ? Y : X; s.set(Math.max(1, Math.min(6, s.value + h.d))); st.pull[h.side] = 1; k.redraw(); return; } }
        st.drag = true; V3.orbit(st.v, type, p); return;
      }
      if (type === "drag" && st.drag){ V3.orbit(st.v, type, p); st.v.b = Math.max(.15, Math.min(.9, st.v.b)); return; }
      if (type === "up"){ st.drag = null; V3.orbit(st.v, type, p); }
    });
    var lp = k.loop(function(dt){
      st.t += dt;
      var A = cations[+ca.value], B = C4.AN[+an.value], x = X.value, y = Y.value, Pc = x * A.q, N = y * B.q;
      /* fléau : oscillation amortie vers l'inclinaison imposée par l'écart de charges */
      var dq = N - Pc, tg = dq === 0 ? 0 : (dq > 0 ? 1 : -1) * Math.max(.16, Math.min(.3, Math.abs(dq) * .07)); st.w += (-(st.ang - tg) * 26 - st.w * 4.2) * dt; st.ang += st.w * dt;
      st.pull = st.pull.map(function(v){ return Math.max(0, v - dt * 3); });
      if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a += dt * .45;
      if (st.auto){
        if (Pc !== N){ st.wait -= dt; if (st.wait <= 0){ st.wait = 1.15; if (Pc < N){ X.set(x + 1); st.pull[0] = 1; } else { Y.set(y + 1); st.pull[1] = 1; } } }
        else { st.hold += dt; if (st.hold > 3.4){ st.hold = 0; st.pre = (st.pre + 1) % PRE.length; ca.set(PRE[st.pre][0]); an.set(PRE[st.pre][1]); geo(); X.set(1); Y.set(1); st.wait = 1.2; } }
      }
      k.redraw();
    });
    /* un ion en 3D à l'écran */
    function drawIon(ctx, g, cx, cy, sc, spin){
      var v = {a:st.v.a + spin, b:st.v.b, k:.05};
      var pts = g.atoms.map(function(a){ return V3.proj(a.p, v, sc, cx, cy); });
      var items = [];
      g.bonds.forEach(function(b){ items.push({z:(pts[b[0]].z + pts[b[1]].z) / 2 - .05, b:b}); });
      g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, j:j}); });
      items.sort(function(p, q){ return p.z - q.z; }).forEach(function(it){
        if (it.b) V3.bondN(ctx, pts[it.b[0]], pts[it.b[1]], Math.max(2, sc * .2), "#8d99aa", it.b[2]);
        else V3.ball(ctx, pts[it.j].x, pts[it.j].y, g.atoms[it.j].r * sc * pts[it.j].s, g.atoms[it.j].col);
      });
    }
    /* plateau suspendu : n ions rangés par rangées de 3 ; une anse rectangulaire garde les fils loin des ions */
    function pan(ctx, L, e, n, g, side, col){
      var pw = L.pw, cx = e.x, top = e.y, py = e.y + L.drop + st.pull[side] * 6, barY = top + 22;
      /* rayon affiché : 3 ions tiennent dans la coupelle ; un ion simple garde sa taille relative, sans devenir minuscule */
      var rMax = Math.min(25, pw * .9 / 6.3), rpx = g.poly ? rMax : rMax * Math.max(.75, Math.min(1, g.R / 1.15)), sc = rpx / g.R;
      /* suspente : crochet, barre, puis deux tiges verticales jusqu'au bord de la coupelle */
      ctx.save(); ctx.strokeStyle = "rgba(80,92,110,.8)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx, top + 4); ctx.lineTo(cx, barY); ctx.moveTo(cx - pw * .48, barY); ctx.lineTo(cx - pw * .48, py - 1); ctx.moveTo(cx + pw * .48, barY); ctx.lineTo(cx + pw * .48, py - 1); ctx.stroke();
      var gbar = ctx.createLinearGradient(0, barY - 3, 0, barY + 3); gbar.addColorStop(0, "#d9e0e8"); gbar.addColorStop(1, "#6b7788"); ctx.strokeStyle = gbar; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(cx - pw * .48, barY); ctx.lineTo(cx + pw * .48, barY); ctx.stroke(); ctx.restore();
      V3.ball(ctx, cx, top + 3, 5, "#8b98aa");
      /* ions (rangée du haut d'abord, posée dans les creux de la rangée du bas) */
      var per = 3, cell = rpx * 2.1, list = [];
      for (var i = 0; i < n; i++){ var r = Math.floor(i / per), inRow = Math.min(per, n - r * per), cI = i % per; list.push({x:cx + (cI - (inRow - 1) / 2) * cell * (1 - r * .08), y:py - rpx * .9 - r * cell * .66, r:r, i:i}); }
      list.sort(function(p, q){ return q.r - p.r; }).forEach(function(o){ if (!o.r){ V3.shadow(ctx, o.x, py - 1, rpx * .95, 3.5, .3); V3.shadow(ctx, o.x, py - 1, rpx * .45, 2, .45); } drawIon(ctx, g, o.x, o.y, sc, o.i * 1.3 + side * .7); });
      /* coupelle en métal (devant les ions) */
      var gp = ctx.createLinearGradient(cx - pw / 2, 0, cx + pw / 2, 0); gp.addColorStop(0, "#8793a3"); gp.addColorStop(.45, "#eef2f6"); gp.addColorStop(1, "#77839a");
      ctx.fillStyle = gp; ctx.beginPath(); ctx.moveTo(cx - pw / 2, py); ctx.quadraticCurveTo(cx, py + 26, cx + pw / 2, py); ctx.quadraticCurveTo(cx, py + 8, cx - pw / 2, py); ctx.fill();
      ctx.strokeStyle = "rgba(60,72,90,.5)"; ctx.lineWidth = 1; ctx.stroke();
      return py;
    }
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, A = cations[+ca.value], B = C4.AN[+an.value], x = X.value, y = Y.value;
      var Pc = x * A.q, N = y * B.q, g = C4.gcd(x, y), neutral = Pc === N, simplest = g === 1, s = C4.salt(A, B);
      var f = (x === 1 ? A.s : (A.poly ? "(" + A.s + ")" : A.s) + x) + (y === 1 ? B.s : (B.poly ? "(" + B.s + ")" : B.s) + y);
      c.clear();
      /* laboratoire : mur, paillasse */
      var gw = ctx.createLinearGradient(0, 0, 0, L.yB); gw.addColorStop(0, "#f4f7fb"); gw.addColorStop(1, "#dde6f0"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, L.yB);
      ctx.strokeStyle = "rgba(120,140,165,.12)"; ctx.lineWidth = 1; for (var yy = 24; yy < L.yB; yy += 36){ ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); for (var xx = (yy / 36 % 2) * 30; xx < W; xx += 60){ ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, Math.min(L.yB, yy + 36)); ctx.stroke(); } }
      var gb = ctx.createLinearGradient(0, L.yB, 0, H); gb.addColorStop(0, "#5b6778"); gb.addColorStop(.15, "#3f4a5b"); gb.addColorStop(1, "#232b37"); ctx.fillStyle = gb; ctx.fillRect(0, L.yB, W, H - L.yB);
      ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, L.yB, W, 1.5);
      /* tableau : bilan des charges et formule */
      var bd = L.board; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = "#26303f"; C4.rr(ctx, bd.x, bd.y, bd.w, bd.h, 12); ctx.fill(); ctx.restore();
      var sum = Pc - N, sumT = sum > 0 ? "+" + sum : sum < 0 ? "−" + (-sum) : "0";
      S.draw.text(c, x + " × (+" + A.q + ") + " + y + " × (−" + B.q + ") = " + sumT, bd.x + bd.w / 2, bd.y + 22, {size:L.mob ? 15 : 16, color:neutral ? "#8fe0ae" : "#ffd27a", weight:800});
      var big = neutral ? (simplest ? C4.uni(f) : C4.uni(f) + " → " + C4.uni(s.f)) : Pc + " charge" + (Pc > 1 ? "s" : "") + " + contre " + N + " charge" + (N > 1 ? "s" : "") + " −";
      S.draw.text(c, big, bd.x + bd.w / 2, bd.y + (L.mob ? 56 : 54), {size:neutral ? (L.mob ? 28 : 30) : (L.mob ? 19 : 22), color:neutral ? (simplest ? "#f4efe4" : "#ffd27a") : "#ffd27a", weight:800});
      S.draw.text(c, neutral ? (simplest ? "neutre, plus petits indices : formule juste" : "neutre, mais à simplifier (÷ " + g + ")") : (Pc > N ? "trop de charges + : ajoute des anions" : "trop de charges − : ajoute des cations"), bd.x + bd.w / 2, bd.y + bd.h - (L.mob ? 15 : 13), {size:13, color:neutral ? "#8fbf9f" : "#c9d3df", weight:700});
      /* pied et fléau */
      var px = L.px, py = L.py, E = ends(L);
      V3.shadow(ctx, px, L.yB + 2, 70, 8, .35);
      var gpl = ctx.createLinearGradient(px - 60, 0, px + 60, 0); gpl.addColorStop(0, "#5c6778"); gpl.addColorStop(.45, "#a9b4c2"); gpl.addColorStop(1, "#4b5565"); ctx.fillStyle = gpl; C4.rr(ctx, px - 62, L.yB - 18, 124, 18, 5); ctx.fill();
      var gc = ctx.createLinearGradient(px - 9, 0, px + 9, 0); gc.addColorStop(0, "#6b7788"); gc.addColorStop(.4, "#dfe5ec"); gc.addColorStop(1, "#5a6576"); ctx.fillStyle = gc; ctx.fillRect(px - 8, py, 16, L.yB - 18 - py);
      /* aiguille et cadran */
      ctx.save(); ctx.fillStyle = "rgba(255,255,255,.92)"; ctx.beginPath(); ctx.moveTo(px - 34, py + 58); ctx.arc(px, py + 58, 34, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(60,72,90,.5)"; ctx.lineWidth = 1; ctx.stroke();
      for (var tI = -3; tI <= 3; tI++){ var ta = -Math.PI / 2 + tI * .25; ctx.beginPath(); ctx.moveTo(px + Math.cos(ta) * 28, py + 58 + Math.sin(ta) * 28); ctx.lineTo(px + Math.cos(ta) * 33, py + 58 + Math.sin(ta) * 33); ctx.strokeStyle = tI === 0 ? "#24775a" : "rgba(60,72,90,.6)"; ctx.lineWidth = tI === 0 ? 2.5 : 1; ctx.stroke(); }
      ctx.restore();
      var na = -Math.PI / 2 + st.ang * 2.2; S.draw.line(c, px, py + 58, px + Math.cos(na) * 30, py + 58 + Math.sin(na) * 30, neutral ? "#24775a" : "#c0321d", 2.5);
      var gbe = ctx.createLinearGradient(0, py - 6, 0, py + 6); gbe.addColorStop(0, "#d9e0e8"); gbe.addColorStop(.5, "#8a96a6"); gbe.addColorStop(1, "#56616f");
      ctx.save(); ctx.strokeStyle = gbe; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(E[0].x, E[0].y); ctx.lineTo(E[1].x, E[1].y); ctx.stroke(); ctx.restore();
      V3.ball(ctx, px, py, 9, neutral ? "#3aa06b" : "#8b98aa");
      /* plateaux */
      var py0 = pan(ctx, L, E[0], x, gC, 0, "#1f4b9e"), py1 = pan(ctx, L, E[1], y, gA, 1, "#c0321d");
      /* étiquettes sous les plateaux, boutons − et + */
      st.hits = [];
      [[E[0], py0, x, A, 1, "#1f4b9e", Pc, 0], [E[1], py1, y, B, 0, "#c0321d", N, 1]].forEach(function(o){
        var e = o[0], ly = o[1] + 30, side = o[7];
        S.draw.text(c, o[2] + " × " + ionU(o[3], o[4]), e.x, ly, {size:L.mob ? 15 : 16, color:o[5], weight:800, bg:"rgba(255,255,255,.92)"});
        S.draw.text(c, (side ? "−" : "+") + o[6], e.x, ly + 26, {size:L.mob ? 18 : 20, color:o[5], weight:800});
        [[-1, e.x - 44], [1, e.x + 44]].forEach(function(bt){ var bx = bt[1], by = ly + 26; st.hits.push({side:side, d:bt[0], x:bx - 15, y:by - 15, w:30, h:30});
          ctx.save(); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bx, by, 10, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore();
          S.draw.text(c, bt[0] < 0 ? "−" : "+", bx, by + 1, {size:14, color:"#5f6b7a", weight:800}); });
        st.hits.push({side:side, d:1, x:e.x - L.pw / 2, y:o[1] - 70, w:L.pw, h:84});
      });
      /* lectures */
      ro.set(0, "+" + Pc); ro.set(1, "−" + N); ro.set(2, (Pc - N > 0 ? "+" : Pc - N < 0 ? "−" : "") + Math.abs(Pc - N)); ro.set(3, neutral && !simplest ? C4.sub(f) + " → " + C4.sub(s.f) : C4.sub(f));
      if (!neutral) nt.set(x + (x > 1 ? " ions " : " ion ") + C4.ionHtml(A, 1) + (x > 1 ? " portent +" : " porte +") + Pc + ", " + y + (y > 1 ? " ions " : " ion ") + (B.s === "OH" ? "HO<sup>−</sup>" : C4.ionHtml(B, 0)) + (y > 1 ? " portent −" : " porte −") + N + " : la somme vaut " + (Pc > N ? "+" : "−") + Math.abs(Pc - N) + ", le plateau " + (Pc > N ? "des cations" : "des anions") + " descend. Ajoute " + (Pc > N ? "des anions." : "des cations."), "warn");
      else if (!simplest) nt.set("Les charges s'annulent (+" + Pc + " − " + N + " = 0), mais x et y se divisent tous les deux par " + g + " : la formule s'écrit <b>" + C4.sub(s.f) + "</b> (" + s.nom + ").", "warn");
      else nt.set("Neutre avec les plus petits indices : " + x + " × (+" + A.q + ") = +" + Pc + " et " + y + " × (−" + B.q + ") = −" + N + ", somme nulle. Formule <b>" + C4.sub(f) + "</b> : " + s.nom + "." + (s.note ? " " + s.note : ""), "ok");
    });
    lp.play();
  }
});

/* <v8 c4-c01-neutralisation> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : on verse l'acide à gauche et la base à droite ; chaque H⁺ (orange) trouve un HO⁻ (bleu) et donne H₂O (vert), les autres ions restent : le sel */
var M = D.M, H = 620;
SFA.sim({
  id:"c4-c01-neutralisation", ch:"c01", tag:"Sels",
  titre:"Acide + base → sel + eau",
  resume:"Verse un acide et une base : chaque ion H⁺ trouve un ion HO⁻ et forme de l'eau, les autres ions donnent le sel. L'équation s'équilibre sous tes yeux.",
  but:"Choisis un acide et une base, puis touche les flacons pour verser. Combien faut-il de chaque pour que tous les H⁺ et tous les HO⁻ soient associés ? Les coefficients de l'équation suivent ce que tu verses.",
  aRetenir:"Acide + base → sel + eau. Chaque ion H⁺ cédé par l'acide s'associe à un ion HO⁻ apporté par la base : H⁺ + HO⁻ → H₂O. Le sel garde le cation de la base et l'anion de l'acide. Les coefficients se trouvent en égalant le nombre de H⁺ et le nombre de HO⁻.",
  piege:"Le sel formé n'est pas toujours le sel de table : NaCl n'est que l'un des sels possibles. L'eau n'est pas un sel. Et un acide à deux H⁺ (H₂SO₄) demande deux fois plus de HO⁻ qu'un acide à un seul H⁺ (HCl). Dans une formule, l'ion HO⁻ s'écrit OH : NaOH, Ca(OH)₂. Sur le dessin, les ions du sel sont rapprochés pour qu'on les compte : dans l'eau, les ions d'un sel dissous restent séparés.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28.6, T0 = 0, G = {}, wake = 5; function maxi(q){ return q === 3 ? 2 : 3; }
    var acides = [["HCl", "Cl", 1, "acide chlorhydrique"], ["HNO3", "NO3", 1, "acide nitrique"], ["H2SO4", "SO4", 2, "acide sulfurique"], ["H3PO4", "PO4", 3, "acide phosphorique"]], bases = [["NaOH", "Na", 1, "hydroxyde de sodium"], ["KOH", "K", 1, "hydroxyde de potassium"], ["Mg(OH)2", "Mg", 2, "hydroxyde de magnésium"], ["Ca(OH)2", "Ca", 2, "hydroxyde de calcium"], ["Al(OH)3", "Al", 3, "hydroxyde d'aluminium"]];
    var As = k.select("Acide", acides.map(function(a, i){ return [i, C4.uni(a[0]) + " — " + a[3]]; }), 2, melange), Bs = k.select("Base", bases.map(function(a, i){ return [i, C4.uni(a[0]) + " — " + a[3]]; }), 3, melange);
    k.button("▶ Mélanger", melange, true); k.button("↺ Vider le bécher", function(){ demo.stop(); E = {a:+As.value, b:+Bs.value, A:[], B:[]}; T = 0; P = {}; wake = 5; render(); });
    var demo = D.demo(k, function(){ P = {}; drive(0); }), ro = k.readouts(["Sel formé", "H₂O formées", "H⁺ et HO⁻ comptés"]), nt = D.note(k), E = {a:2, b:3, A:[], B:[]}, T = 0, P = {};
    function info(a, b){ var x = acides[a], y = bases[b], g = C4.gcd(x[2], y[2]), cat = C4.CAT.filter(function(i){ return i.s === y[1] && i.q === y[2]; })[0], an = C4.AN.filter(function(i){ return i.s === x[1]; })[0]; return {n:x[2], m:y[2], xa:y[2] / g, yb:x[2] / g, cat:cat, an:an, sel:C4.salt(cat, an)}; }
    function melange(){ demo.stop(); var d = info(+As.value, +Bs.value), i, A = [], B = []; for (i = 0; i < d.xa; i++) A.push(0.5 + i * pas(d.n)); for (i = 0; i < d.yb; i++) B.push(1.1 + d.xa * pas(d.n) + i * pas(d.m)); E = {a:+As.value, b:+Bs.value, A:A, B:B}; T = 0; P = {}; wake = 20; render(); }
    /* ---- démo : tout l'état vient du temps ---- */
    var CAS = [[0, {a:2, b:3, A:[0.9], B:[5.5]}], [14.2, {a:0, b:3, A:[14.4, 21.1], B:[15.6]}]];
    function drive(t){ var q = CAS[0]; CAS.forEach(function(z){ if (t >= z[0]) q = z; }); E = q[1]; T = t; if (+As.value !== E.a) As.set(E.a); if (+Bs.value !== E.b) Bs.set(E.b); }
    var TI = [[0, "Acide + base : que se passe-t-il ?"],
      [3.2, [["L'acide apporte "], ["H^{+}", "OR"], [", la base "], ["HO^{−}", "BL"]]],
      [8.6, [["2 H^{+}", "OR"], [" + "], ["2 HO^{−}", "BL"], [" → "], ["2 H_{2}O", "VE"]]],
      [11.2, [["Résultat : "], ["de l'eau", "VE"], [" et un sel"]]],
      [14.2, [["Et avec "], ["H", "OR"], ["Cl"], [" ?"]]],
      [17.9, [["Un "], ["HO^{−}", "BL"], [" reste "], ["seul", "RO"]], ["il manque de l'acide"]],
      [23.5, [["Il faut 2 "], ["H", "OR"], ["Cl"], [" pour un "], ["Ca"], ["(OH)_{2}", "BL"]], ["autant de H⁺ que de HO⁻"]]];
    /* ---- gestes : toucher un flacon verse une entité de plus ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = D.inBox(G.fa, p, 8) ? "A" : D.inBox(G.fb, p, 8) ? "B" : null; if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; }
      if (type === "down" && h){ var f = function(L){ return L.filter(function(t){ return t <= T; }); }; if (demo.on){ demo.stop(); E = {a:E.a, b:E.b, A:f(E.A), B:f(E.B)}; } if (E[h].length < maxi(h === "A" ? acides[E.a][2] : bases[E.b][2])) E[h].push(Math.max(T, E[h].length ? E[h][E[h].length - 1] + pas(h === "A" ? acides[E.a][2] : bases[E.b][2]) : 0)); wake = 9; render(); } });
    function mk(f){ return f.replace(/(\d+)/g, "_{$1}"); } function ch(q, sg){ return "^{" + (q > 1 ? q : "") + sg + "}"; }
    function seuil(t, d){ return T >= t + d; }
    /* les ions tombent un par un, nom écrit : écart entre deux ions d'une même entité, puis durée du versement */
    function ecart(n){ return n > 2 ? 0.44 : 0.5; } function dure(n){ return Math.max(0.75, 0.3 + n * ecart(n)); } function pas(n){ return 0.5 + n * ecart(n); }
    /* dessin d'un flacon incliné : le bec reste fixe, la surface du liquide reste horizontale */
    function flacon(ctx, x, y, s, th, niv, col){ var w = 74, h = 66; function forme(z){ z.beginPath(); z.moveTo(s * 5, -2); z.lineTo(0, 3); z.lineTo(0, h - 7); z.arcTo(0, h, -s * 7, h, 7); z.lineTo(-s * (w - 7), h); z.arcTo(-s * w, h, -s * w, h - 7, 7); z.lineTo(-s * w, 0); }
      D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.rotate(s * th); forme(ctx); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.clip(); ctx.rotate(-s * th); ctx.fillStyle = M.col(ctx, M.pale(ctx, col, 0.84)); var ly = D.lerp(h * (1 - niv), 4, D.clamp(th / 0.95, 0, 1)); ctx.fillRect(-140, ly, 280, 220); ctx.restore(); M.line(ctx, [], "EN", 1); ctx.save(); ctx.translate(x, y); ctx.rotate(s * th); forme(ctx); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2.1; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke(); ctx.restore(); }); }
    function rond(ctx, x, y, r, t, col, plein, al){ D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = M.col(ctx, plein ? M.pale(ctx, col, 0.86) : "FD"); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = 2; ctx.stroke(); }); if (t && (al == null || al > 0.02)){ ctx.save(); if (al != null) ctx.globalAlpha *= al; M.T(ctx, t, x, y, {s:Math.max(14, r * 0.82), c:col, a:"center", mx:r * (r < 20 ? 1.86 : 1.68)}); ctx.restore(); } }
    /* molécule d'eau : un H vient de l'acide, l'autre et l'oxygène de la base */
    function eau(ctx, x, y, r){ var q = r * 0.50, d = r * 0.98; [[-0.92, "OR"], [0.92, "BL"]].forEach(function(z){ D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x + Math.sin(z[0]) * d, y + Math.cos(z[0]) * d, q, 0, 6.2832); ctx.fillStyle = M.col(ctx, M.pale(ctx, z[1], 0.72)); ctx.fill(); ctx.strokeStyle = M.col(ctx, z[1]); ctx.lineWidth = 1.8; ctx.stroke(); }); }); rond(ctx, x, y, r * 0.88, "H_{2}O", "VE", 1); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, h = D.titre(t, TI), d = info(E.a, E.b), ac = acides[E.a], ba = bases[E.b], i, j;
      M.page(ctx, W, H); var nA = E.A.filter(function(z){ return seuil(z, 1.5); }).length, nB = E.B.filter(function(z){ return seuil(z, 1.5); }).length, hp = [], ho = [], sp = [];
      E.A.forEach(function(z, n){ for (j = 0; j < d.n; j++) hp.push(z + 0.05 + j * ecart(d.n)); sp.push([z + 0.05 + d.n * ecart(d.n), 0, n]); }); E.B.forEach(function(z, n){ for (j = 0; j < d.m; j++) ho.push(z + 0.05 + j * ecart(d.m)); sp.push([z + 0.05 + d.m * ecart(d.m), 1, n]); });
      var nh = nA * d.n, no = nB * d.m, paires = Math.min(hp.length, ho.length), tm = [], der = -1, faites = 0; for (i = 0; i < paires; i++){ var z = Math.max(hp[i], ho[i], i ? tm[i - 1] - 1.25 : 0) + 1.6; tm.push(z); der = Math.max(der, z + 0.7); if (T >= z + 0.7) faites++; }
      var calme = faites === Math.min(nh, no) && E.A.length === nA && E.B.length === nB, neutre = calme && nh === no && nh > 0, K = neutre ? nA / d.xa : 1, se = mk(d.sel.f), fa = [[mk(ac[0].replace(ac[1], "")), "OR"], [mk(ac[1]), "EN"]], fb = [[ba[1], "EN"], [mk(ba[0].replace(ba[1], "")), "BL"]];
      if (on) M.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else if (!nh && !no) M.head(ctx, W, "Verse l'acide et la base", ["touche un flacon pour verser", "touche un flacon"]); else if (!calme) M.head(ctx, W, E.A.length > nA ? [["On verse l'acide", "OR"]] : E.B.length > nB ? [["On verse la base", "BL"]] : [["H^{+}", "OR"], [" et "], ["HO^{−}", "BL"], [" se rencontrent"]], "");
      else if (neutre) M.head(ctx, W, [["Bilan : "], [se], [" + "], [(nh > 1 ? nh + " " : "") + "H_{2}O", "VE"]], K > 1 ? ["proportions simplifiées par " + K + " dans l'équation de départ", "on peut simplifier par " + K] : [d.sel.nom + " et eau", d.sel.nom]);
      else M.head(ctx, W, nh > no ? [["Il reste "], [(nh - no) + " H^{+}", "OR"], [" : acide"]] : [["Il reste "], [(no - nh) + " HO^{−}", "BL"], [" : basique"]], nh > no ? ["verse encore de la base"] : ["verse encore de l'acide"]);
      /* équation : les coefficients sont ce que tu as versé */
      var co = function(n){ return n > 1 ? n + " " : ""; }, att = function(n, F){ return n ? [[co(n), "EN"]].concat(F) : F.map(function(z){ return [z[0], M.pale(ctx, z[1], 0.55)]; }); }, es = {s:mob ? 31 : 37, mx:W - 40};
      /* la flèche et le « ? » sont au bout de la première ligne, qui ne bouge plus ; les produits s'écrivent dessous */
      M.eq(ctx, att(nA, fa).concat([[" + ", "EN"]], att(nB, fb), [["  →  ", "EN"], ["?", neutre ? "=rgba(0,0,0,0)" : "RO"]]), W / 2, 110, es); if (neutre) M.eq(ctx, [[co(K) + se, "EN"], [" + ", "EN"], [co(nh) + "H_{2}O", "VE"]], W / 2, 153, es);
      /* flacons */
      var ys = 242, xa = W / 2 - 34, xb = W / 2 + 34, th = [E.A, E.B].map(function(L, n){ var q = dure(n ? d.m : d.n); return L.reduce(function(a, z){ return Math.max(a, Math.min(D.ease(D.u(T, z - 0.45, z)), 1 - D.ease(D.u(T, z + q, z + q + 0.55)))); }, 0); });
      /* bécher */
      var bw = Math.min(W - 44, 440), x0 = (W - bw) / 2, x1 = x0 + bw, y0 = 326, y1 = 570, nv = 352 - 5 * Math.min(3, (nA + nB) * 0.5), teinte = calme && nh !== no ? (nh > no ? "OR" : "BL") : neutre ? "VE" : "CL";
      function forme(z){ z.moveTo(x0, y0); z.lineTo(x0, y1 - 14); z.arcTo(x0, y1, x0 + 14, y1, 14); z.lineTo(x1 - 14, y1); z.arcTo(x1, y1, x1, y1 - 14, 14); z.lineTo(x1, y0); }
      M.zone(ctx, function(z){ z.moveTo(x0, nv); z.lineTo(x0, y1 - 14); z.arcTo(x0, y1, x0 + 14, y1, 14); z.lineTo(x1 - 14, y1); z.arcTo(x1, y1, x1, y1 - 14, 14); z.lineTo(x1, nv); }, teinte, teinte === "CL" ? 0.30 : 0.11); M.line(ctx, [[x0 + 2, nv], [x1 - 2, nv]], "GR", 1.2);
      for (i = 0; i < 4; i++) M.line(ctx, [[x1 - 2, 384 + i * 42], [x1 - (i % 2 ? 9 : 15), 384 + i * 42]], "GR", 1.2);
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.moveTo(x0 - 9, y0 - 5); ctx.lineTo(x0, y0 + 3); ctx.lineTo(x0, y1 - 14); ctx.arcTo(x0, y1, x0 + 14, y1, 14); ctx.lineTo(x1 - 14, y1); ctx.arcTo(x1, y1, x1, y1 - 14, 14); ctx.lineTo(x1, y0 - 3); ctx.strokeStyle = M.col(ctx, "EN"); ctx.lineWidth = 2.4; ctx.lineJoin = ctx.lineCap = "round"; ctx.stroke(); ctx.restore(); });
      /* filets versés, puis flacons */
      [[E.A, xa, "OR"], [E.B, xb, "BL"]].forEach(function(z, n){ z[0].forEach(function(a){ var o = Math.min(D.u(T, a - 0.02, a + 0.1), 1 - D.u(T, a + dure(n ? d.m : d.n) - 0.1, a + dure(n ? d.m : d.n) + 0.05)); if (o > 0){ ctx.save(); ctx.globalAlpha *= o; M.line(ctx, [[z[1] + (n ? -4 : 4), ys], [z[1] + (n ? -9 : 9), ys + 16], [z[1] + (n ? -11 : 11), nv]], M.pale(ctx, z[2], 0.45), 4); ctx.restore(); } }); });
      flacon(ctx, xa, ys, 1, th[0] * 1.15, 0.74 - 0.13 * nA, "OR"); flacon(ctx, xb, ys, -1, th[1] * 1.15, 0.74 - 0.13 * nB, "BL");
      [[xa - 37, th[0], "acide", fa, "OR", E.A.length], [xb + 37, th[1], "base", fb, "BL", E.B.length]].forEach(function(z, n){ var o = 1 - D.clamp(z[1] * 3, 0, 1); if (o <= 0) return; ctx.save(); ctx.globalAlpha *= o; M.T(ctx, z[2], n ? z[0] + 63 : z[0] - 63, ys + (on ? 36 : 12), {s:18, st:"i", c:z[4], a:"center"}); M.eq(ctx, z[3], z[0], ys + 42, {s:20, mx:66}); if (!on && z[5] < maxi(n ? d.m : d.n)){ var xx = n ? z[0] + 64 : z[0] - 64, yy = ys + 42; M.poi(ctx, xx, yy, z[4], 12, !calme || neutre ? null : (nh > no) === !!n ? T0 : null); M.line(ctx, [[xx - 5, yy], [xx + 5, yy]], z[4], 2.4); M.line(ctx, [[xx, yy - 5], [xx, yy + 5]], z[4], 2.4); } ctx.restore(); });
      G.fa = [xa - 130, ys - 24, xa + 6, ys + 72]; G.fb = [xb - 6, ys - 24, xb + 130, ys + 72];
      /* places dans le bécher : H⁺ et HO⁻ en haut, ions du sel en bas */
      var cl = Math.max(2, d.n * d.xa, hp.length, ho.length), zx = (bw - 30) / cl, r = Math.min(34, zx * 0.43), yh = 392, yo = 392 + Math.max(2 * r + 6, 66);
      function place(i, bas){ return [x0 + 15 + (i + 0.5) * zx + Math.sin(T0 * 0.9 + i * 2.1 + bas) * Math.min(6, zx * 0.04), (bas ? yo : yh) + Math.cos(T0 * 1.1 + i * 1.7 + bas * 2) * 3]; }
      function chute(a, p, s, xs, lat){ var u = D.u(T, a, a + 1); return [D.lerp(lat > 0.75 && cl % 2 === 0 ? D.lerp(xs + s * 7, W / 2, D.ease(u / 0.5)) : xs + s * 7, p[0], D.ease((u - lat) / (1 - lat))), D.lerp(ys + 4, p[1], u * u * (1.6 - 0.6 * u))]; }
      function lisse(id, p){ if (on){ delete P[id]; return p; } var o = P[id]; if (!o) return (P[id] = p.slice()); o[0] += (p[0] - o[0]) * 0.4; o[1] += (p[1] - o[1]) * 0.4; return o; }
      var g = neutre ? D.ease(D.u(T, der + 0.9, der + 1.9)) : 0, ns = Math.max(sp.length, d.xa + d.yb), rs = Math.min(29, (bw - 30) / ns * 0.45), ord = [], ia = 0, ib = 0, SA = sp.filter(function(z){ return !z[1]; }), SB = sp.filter(function(z){ return z[1]; }); while (ia < SA.length || ib < SB.length){ if (ib < SB.length) ord.push(["b" + ib, SB[ib++]]); if (ia < SA.length) ord.push(["a" + ia, SA[ia++]]); }
      ord.forEach(function(z, n){ if (T < z[1][0]) return; var rg = Math.min(rs, (bw - 78) / (ord.length * 2.06)), rr = D.lerp(rs, rg, g), tot = Math.max(ord.length, d.xa + d.yb), xl = x0 + 17 + (n + 0.5) * (bw - 34) / tot, xg = W / 2 - 30 + (n - (ord.length - 1) / 2) * rg * 2.06, p = [D.lerp(xl + Math.sin(T0 * 0.8 + n * 3) * 4 * (1 - g), xg, g), 533 + Math.cos(T0 + n * 2) * 2 * (1 - g)], q = lisse(z[0], chute(z[1][0], p, z[1][1] ? -1 : 1, z[1][1] ? xb : xa, 0.78)), I = z[1][1] ? d.cat : d.an; var fs = D.u(T, z[1][0], z[1][0] + 0.6); rond(ctx, q[0], q[1], rr * D.lerp(0.72, 1, fs), mk(I.s) + ch(I.q, z[1][1] ? "+" : "−"), "EN", 0); });
      if (g > 0.95){ ctx.save(); ctx.globalAlpha *= D.u(T, der + 1.85, der + 2.3); M.T(ctx, "le sel", W / 2 - 30 + ord.length * Math.min(rs, (bw - 78) / (ord.length * 2.06)) * 1.03 + 10, 533, {s:19, st:"i"}); ctx.restore(); }
      /* paires : H⁺ au-dessus, HO⁻ en face ; place vide en pointillé */
      function vide(x, y, rr, col, seul){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= 0.8; ctx.setLineDash([6, 5]); ctx.strokeStyle = M.col(ctx, M.pale(ctx, col, 0.35)); ctx.lineWidth = 1.7; ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.2832); ctx.stroke(); ctx.restore(); }); if (seul) M.T(ctx, "?", x, y, {s:22, c:col, a:"center"}); }
      var pos = sp.every(function(z){ return T < z[0] || T >= z[0] + 1; }), arH = hp.filter(function(z){ return T >= z; }).length, arO = ho.filter(function(z){ return T >= z; }).length;
      for (i = 0; i < cl; i++){ var a = i < arH, b = i < arO, lie = i < paires, pl = place(i, 0), pm = place(i, 1), u = lie ? D.ease(D.u(T, tm[i], tm[i] + 0.7)) : 0, xm = (pl[0] + pm[0]) / 2, ym = (pl[1] + pm[1]) / 2; if (lie && u >= 1){ var q = lisse("e" + i, [xm, ym]), v = D.u(T, tm[i] + 0.7, tm[i] + 1.4); eau(ctx, q[0], q[1] - r * 0.16, r * Math.min(1.16, zx / (2.56 * r)) * (1 + 0.14 * Math.sin(Math.PI * v))); if (v < 1){ ctx.save(); ctx.globalAlpha *= 0.7 * (1 - v); M.cercle(ctx, q[0], q[1], r * (1.2 + 0.7 * v), "VE", 2.2); ctx.restore(); } continue; }
        if (!b && i < nh && pos) vide(pm[0], pm[1], r, "BL", 1); if (!a && i < no && pos) vide(pl[0], pl[1], r * 0.9, "OR", 1);
        var seul = function(x, y, rr){ M.cercle(ctx, x, y, rr + 5 + 2 * Math.sin(T0 * 5), "RO", 2); };
        if (b){ var gb = D.lerp(0.72, 1, D.u(T, ho[i], ho[i] + 0.6)), tb = 1 - D.u(u, 0.35, 0.6), cb = chute(ho[i], pm, -1, xb, 0.72), cc = lisse("o" + i, [D.lerp(cb[0], xm, u), D.lerp(cb[1], ym + r * 0.35, u)]); if (i >= hp.length && calme || on && i >= arH && T > ho[i] + 1.8) seul(cc[0], cc[1], r); rond(ctx, cc[0], cc[1], r * gb, "HO^{−}", "BL", 1, tb); }
        if (a){ var ga = D.lerp(0.72, 1, D.u(T, hp[i], hp[i] + 0.6)), ta = 1 - D.u(u, 0.88, 1), ca = chute(hp[i], pl, 1, xa, 0.6), cd = lisse("h" + i, [D.lerp(ca[0], xm, u), D.lerp(ca[1], ym - r * 0.5, u)]); if (!on && calme && i >= ho.length) seul(cd[0], cd[1], r * 0.9); rond(ctx, cd[0], cd[1], r * 0.9 * ga, "H^{+}", "OR", 1, ta); } }
      /* décompte vivant, qui sert de légende */
      var pose = function(L){ return L.filter(function(z){ return T >= z + 0.9; }).length; }, lh = Math.max(0, pose(hp) - faites), lo = Math.max(0, pose(ho) - faites); M.leg(ctx, W, H - 24, [["H^{+} : " + lh, "OR"], ["HO^{−} : " + lo, "BL"], ["H_{2}O : " + faites, "VE"], ["en noir : le sel", "EN"]], mob ? 16.5 : 19); V.end();
      ro.set(0, neutre ? C4.sub(d.sel.f) : "?"); ro.set(1, String(faites)); ro.set(2, nh + " H⁺ " + (nh === no ? "=" : "≠") + " " + no + " HO⁻"); var pl2 = function(n, s, p){ return n + " " + (n > 1 ? p || s + "s" : s); };
      nt(neutre ? "<b>" + d.sel.nom.charAt(0).toUpperCase() + d.sel.nom.slice(1) + "</b> : " + nh + " H⁺ + " + no + " HO⁻ → " + nh + " H₂O. " + pl2(ord.length - SB.length, "anion") + " " + C4.ionHtml(d.an, 0) + " et " + pl2(SB.length, "cation") + " " + C4.ionHtml(d.cat, 1) + " ne changent pas : c'est le sel. On compte ici les H⁺ cédés et les HO⁻ apportés." : !nh && !no ? "Chaque flacon verse une entité : " + C4.uni(ac[0]) + " apporte " + d.n + " H⁺, " + C4.uni(ba[0]) + " apporte " + d.m + " HO⁻." : !calme ? "L'acide a apporté " + nh + " H⁺, la base " + no + " HO⁻." : nh > no ? "Il reste " + (nh - no) + " H⁺ : la solution est encore acide, il manque de la base." : "Il reste " + (no - nh) + " HO⁻ : la solution est basique, il manque de l'acide.", neutre ? "ok" : ""); }
    k.draw(function(){ if (!demo.on && (+As.value !== E.a || +Bs.value !== E.b)) return melange(); wake = Math.max(wake, 1); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else T += dt; render(); }).play(); drive(0);
  }
});
})();
/* </v8 c4-c01-neutralisation> */
