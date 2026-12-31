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
/* Chimie 4e · chapitre 6 · Calculs stœchiométriques */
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
/* C4V : palette des éléments et entités dessinées (lot I, vague 6, 25/12/2026) ; même bloc dans sims-02, 03, 05 et 06, le premier chargé sert */
window.C4V = window.C4V || (function(){
  var X = {};
  /* une seule palette pour tout le lot : C anthracite, H gris clair, O rouge, N bleu, S ocre, Cu cuivre, métaux gris-bleu */
  X.COL = {H:"#d5dbe3", C:"#3b4656", N:"#2f56b3", O:"#d6392f", S:"#c9a227", Cu:"#c8743a", Ca:"#7f8fa6", Fe:"#7f8fa6", Al:"#7f8fa6", Mg:"#7f8fa6", Zn:"#7f8fa6", Pb:"#7f8fa6", Ba:"#7f8fa6", Na:"#8e5bd0", K:"#8e5bd0", Li:"#8e5bd0", Cl:"#3aa36b", F:"#3aa36b", Br:"#a0522d", I:"#6a3d9a", P:"#e08a1e", Au:"#d4a62a", Ag:"#b8c2cc", Mn:"#7f8fa6", Cr:"#7f8fa6"};
  /* réactif limitant : ambre foncé (le rouge reste à l'oxygène) */
  X.LIM = "#b45309";
  /* mode studio (fond nuit) : couleurs dessinées telles quelles, l'hydrogène reste clair et le carbone gris */
  X.NCOL = {H:"#dfe6ef", C:"#8a97aa", N:"#6f95e8", O:"#ff6b5e", Cl:"#5fd39a", S:"#f0cf55", Na:"#b48cf0", Ca:"#a9b8cc", Fe:"#a9b8cc", Al:"#a9b8cc", Mg:"#a9b8cc", Zn:"#a9b8cc", Cu:"#e59a62"};
  X.RAD = {H:0.62, C:0.9, N:0.9, O:0.9, Cl:1.08, S:1.05, Na:1.15, Mg:1.1, Ca:1.15, Fe:1.08, Al:1.05, Zn:1.05, Cu:1.05};
  var HEX = (function(){ var p = [], a = 1.75, i, j; for (i = -5; i <= 5; i++) for (j = -5; j <= 5; j++){ var x = a * (i + j / 2), y = a * j * Math.sqrt(3) / 2; p.push([x, y, Math.hypot(x, y), Math.atan2(y, x)]); } p.sort(function(u, v){ return u[2] - v[2] || u[3] - v[3]; }); return p; })();
  var HAND = {
    H2:[[-0.5, 0, "H"], [0.5, 0, "H"]], O2:[[-0.75, 0, "O"], [0.75, 0, "O"]], N2:[[-0.75, 0, "N"], [0.75, 0, "N"]], Cl2:[[-0.9, 0, "Cl"], [0.9, 0, "Cl"]],
    H2O:[[0, -0.15, "O"], [-0.8, 0.5, "H"], [0.8, 0.5, "H"]], CO2:[[-1.45, 0, "O"], [0, 0, "C"], [1.45, 0, "O"]], HCl:[[-0.45, 0, "Cl"], [0.85, 0, "H"]],
    NH3:[[0, -0.1, "N"], [-0.9, 0.55, "H"], [0.9, 0.55, "H"], [0, -1.05, "H"]], CH4:[[0, 0, "C"], [-0.95, -0.6, "H"], [0.95, -0.6, "H"], [-0.95, 0.6, "H"], [0.95, 0.6, "H"]],
    MgO:[[-0.8, 0, "Mg"], [0.95, 0, "O"]], CaO:[[-0.8, 0, "Ca"], [1, 0, "O"]], FeS:[[-0.85, 0, "Fe"], [1, 0, "S"]],
    C3H8:[[-1.55, 0.25, "C"], [0, -0.25, "C"], [1.55, 0.25, "C"], [-2.5, -0.35, "H"], [-1.9, 1.2, "H"], [-1.2, -0.7, "H"], [0, -1.3, "H"], [0.45, 0.65, "H"], [1.9, 1.2, "H"], [2.5, -0.35, "H"], [1.2, -0.7, "H"]]
  };
  /* liste d'atomes [dx, dy, élément] en unités du rayon de base */
  X.glyph = function(f){
    if (HAND[f]) return HAND[f];
    var c = C4.parse(f); if (!c) return [[0, 0, "C"]];
    var heavy = [], hs = [];
    Object.keys(c).forEach(function(e){ for (var i = 0; i < c[e]; i++) (e === "H" ? hs : heavy).push(e); });
    heavy.sort(function(a, b){ return (c[a] - c[b]) || (a < b ? -1 : 1); });
    return heavy.concat(hs).map(function(e, i){ var p = HEX[i]; return [p[0], p[1], e]; });
  };
  X.size = function(f){ var g = X.glyph(f), m = 0; g.forEach(function(a){ m = Math.max(m, Math.abs(a[0]) + (X.RAD[a[2]] || 1), Math.abs(a[1]) + (X.RAD[a[2]] || 1)); }); return m; };
  X.col = function(D, ctx, el){ var col = X.COL[el] || "#8a95a3"; return D.dk(ctx) ? X.NCOL[el] || col : col; };
  function balls(ctx, D, pts, r){
    var dk = D.dk(ctx);
    function one(p){ var rr = r * (X.RAD[p[2]] || 1) * (p[3] || 1); D.ball(ctx, p[0], p[1], rr, X.col(D, ctx, p[2])); if (p[2] === "H" && !dk){ ctx.strokeStyle = "rgba(19,35,58,.30)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, 6.2832); ctx.stroke(); } }
    if (dk) D.raw(ctx, function(){ pts.forEach(one); }); else pts.forEach(one);
  }
  X.draw = function(ctx, D, f, x, y, r, rot){
    var g = X.glyph(f), cs = Math.cos(rot || 0), sn = Math.sin(rot || 0);
    var pts = g.map(function(a){ return [x + (a[0] * cs - a[1] * sn) * r, y + (a[0] * sn + a[1] * cs) * r, a[2]]; });
    pts.sort(function(a, b){ return (a[2] === "H") - (b[2] === "H"); });
    balls(ctx, D, pts, r);
  };
  /* la même entité qui tourne en 3D autour d'un axe vertical (projection, profondeur) */
  X.draw3d = function(ctx, D, f, x, y, r, ang, tilt){
    var g = f === "NaCl" ? [[-0.95, 0, "Na", 0.62], [0.9, 0, "Cl", 1.18]] : X.glyph(f), ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(tilt || 0.35), st = Math.sin(tilt || 0.35), sz = X.size(f);
    var pts = g.map(function(a){ var px = a[0] * ca, pz = a[0] * sa, py = a[1]; var y2 = py * ct - pz * st, z2 = py * st + pz * ct; var k = (1 + 0.18 * z2 / sz) * (a[3] || 1); return [x + px * r * k / (a[3] || 1), y + y2 * r * k / (a[3] || 1), a[2], k, z2]; });
    pts.sort(function(a, b){ return a[4] - b[4]; });
    balls(ctx, D, pts, r);
  };
  /* formule pour LABC.T : indices en « _{n} » */
  X.f = function(t){ return String(t).replace(/[.•∙]/g, "·").replace(/([A-Za-z)])(\d+)/g, "$1_{$2}"); };
  X.term = function(co, f){ return (co > 1 ? co + " " : "") + X.f(f); };
  /* arrondi à n chiffres significatifs (pour calculer l'affichage à partir des valeurs affichées) */
  X.r3 = function(x, n){ return x === 0 ? 0 : Number(x.toPrecision(n || 3)); };
  X.rd = function(x, d){ var p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
  X.fx = function(x, d){ return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", ","); };
  X.grp = function(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
  return X;
})();
/* <v8 c4-c06-guide> */
(function(){
var D = SFA.LX8;
/* V : matériel du labo épuré (lot C2, 31/12/2026) : ombre, bille, boîtier, afficheur, balance, molécule d'eau */
var V = (function(){
  var X = {};
  X.hs = function(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  X.shadow = function(ctx, x, y, rx, ry, a){ var dk = D.dk(ctx); a = (a == null ? 0.25 : a) * (dk ? 2 : 1); D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = D.rad(ctx, 0, 0, 0, rx, [[0, "rgba(10,16,28," + Math.min(0.6, a) + ")"], [1, "rgba(10,16,28,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); }); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0.3) return; D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.12, [[0, D.shade(col, 0.55)], [0.42, col], [1, D.shade(col, -0.4)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }); };
  X.box = function(ctx, x, y, w, h, r, dkc, lic){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.45)" : "rgba(15,27,45,.2)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? dkc || [[0, "#33425a"], [1, "#1d293b"]] : lic || [[0, "#f6f8fa"], [1, "#d3dae3"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? "rgba(150,180,230,.28)" : "rgba(15,27,45,.2)"; ctx.lineWidth = 1; ctx.stroke(); }); };
  X.lcd = function(ctx, x, y, w, h, txt, s, col){ D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, [[0, "#12201a"], [1, "#1f2f27"]]); ctx.fill(); ctx.strokeStyle = "rgba(160,190,230,.25)"; ctx.lineWidth = 1; ctx.stroke(); D.T(ctx, txt, x + w - 9, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); }); };
  X.metal = function(ctx, x0, x1){ return D.lin(ctx, x0, 0, x1, 0, D.dk(ctx) ? [[0, "#56657c"], [0.4, "#a9b6c8"], [1, "#46546a"]] : [[0, "#9aa5b3"], [0.4, "#f1f4f7"], [1, "#8893a2"]]); };
  /* balance : (cx, yb) milieu du pied, w et h du boîtier, rp demi-largeur du plateau ; renvoie la hauteur du plateau */
  X.balance = function(ctx, cx, yb, w, h, rp){ var by = yb - h, yp = by - 9; X.shadow(ctx, cx, yb + 2, w * 0.56, 7, 0.28); X.box(ctx, cx - w / 2, by, w, h, 8);
    D.raw(ctx, function(){ ctx.fillStyle = X.metal(ctx, cx - 9, cx + 9); ctx.fillRect(cx - 9, yp, 18, by - yp + 1); ctx.fillStyle = D.dk(ctx) ? "#2b384c" : "#7c8898"; ctx.beginPath(); ctx.ellipse(cx, yp + 3, rp, rp * 0.085, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = X.metal(ctx, cx - rp, cx + rp); ctx.beginPath(); ctx.ellipse(cx, yp, rp, rp * 0.085, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke(); }); return yp; };
  X.eau = function(ctx, x, y, r, a, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; [-1, 1].forEach(function(s){ X.ball(ctx, x + Math.cos(a + s * 0.91) * r * 0.98, y + Math.sin(a + s * 0.91) * r * 0.98, r * 0.62, "#e4eaf2"); }); X.ball(ctx, x, y, r, "#d23b30"); ctx.restore(); };
  X.paillasse = function(ctx, W, y, y1){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 11, y - 20, W - 22, y1 - y + 19, 11); ctx.clip(); ctx.fillStyle = dk ? "rgba(120,150,190,.12)" : D.lin(ctx, 0, y, 0, y1, [[0, "#e6eaf0"], [1, "#d6dde6"]]); ctx.fillRect(11, y, W - 22, y1 - y); ctx.restore(); D.line(ctx, [[11, y], [W - 11, y]], dk ? "rgba(160,190,230,.28)" : "#c0c9d5", 1.2); }); };
  /* nombre avec n chiffres significatifs */
  X.sig = function(v, n){ if (!(v > 0)) return "0"; var r = +v.toPrecision(n), e = Math.floor(Math.log10(r) + 1e-12); return D.fx(r, Math.max(0, n - 1 - e)); };
  return X;
})();
/* refonte vague 8 (31/12/2026) : deux étages. En haut on pèse des grammes sur deux balances, en bas on compte des moles en pots ; le calcul descend, traverse avec les coefficients, puis remonte */
var NA = 6.02e23, MAT = {Mg:["m", "#b4bdc8"], MgO:["p", "#eef0ee"], Al:["m", "#c3cbd5"], Al2O3:["p", "#e9ecef"], Fe:["m", "#7f8996"], Fe2O3:["p", "#a9522d"], CaCO3:["p", "#e6dfcf"], CaO:["p", "#f1eee3"], CaCl2:["p", "#e8ecef"], Zn:["m", "#97a4b4"], ZnCl2:["p", "#e8ecef"], MgCl2:["p", "#e8ecef"], S:["p", "#e9c52c"], FeS:["p", "#55524f"], NaN3:["p", "#edefec"], Na:["m", "#c8cdd4"], C6H12O6:["p", "#f6f2e6"], HCl:["l", "#b9d3c2"], H2O:["l", "#7fb7e6"]},
  ATO = {Mg:1, Al:1, Fe:1, Zn:1, S:1, Na:1}, MOLE = {H2O:1, HCl:1, C6H12O6:1}, ECOL = {H:"#dfe6ef", C:"#46525f", N:"#3560bd", O:"#d23b30", Cl:"#2e8b57"}, ERAY = {H:0.62, C:1, N:1, O:0.95, Cl:1.15};
var GEO = {H2:[["H", -0.5, 0], ["H", 0.5, 0]], O2:[["O", -0.72, 0], ["O", 0.72, 0]], N2:[["N", -0.7, 0], ["N", 0.7, 0]], CO2:[["O", -1.35, 0], ["O", 1.35, 0], ["C", 0, 0]], NH3:[["H", -0.95, 0.5], ["H", 0.95, 0.5], ["H", 0, -1.1], ["N", 0, 0]], CH4:[["H", -0.8, -0.75], ["H", 0.8, -0.75], ["H", -0.8, 0.75], ["H", 0.8, 0.75], ["C", 0, 0]],
  C3H8:[["H", -2.2, 0.1], ["H", -1.5, 1.35], ["H", -1.4, -0.75], ["H", -0.4, -1.4], ["H", 0.4, -1.4], ["H", 1.4, -0.75], ["H", 1.5, 1.35], ["H", 2.2, 0.1], ["C", -1.25, 0.35], ["C", 1.25, 0.35], ["C", 0, -0.35]]};
function molec(ctx, f, x, y, s, a){ if (f === "H2O"){ V.eau(ctx, x, y, s, a); return; } var ca = Math.cos(a), sa = Math.sin(a); (GEO[f] || GEO.O2).forEach(function(q){ V.ball(ctx, x + (q[1] * ca - q[2] * sa) * s, y + (q[1] * sa + q[2] * ca) * s, ERAY[q[0]] * s, ECOL[q[0]]); }); }
function etat(f){ return MAT[f] ? MAT[f][0] : "g"; }
function teinte(f){ return MAT[f] ? MAT[f][1] : "#9fb4cc"; }
function entites(f){ return ATO[f] ? "atomes" : MOLE[f] || !MAT[f] ? "molécules" : "entités"; }
/* grains d'un solide dans la forme déjà découpée (clip) */
function grains(ctx, x0, x1, y0, y1, col, metal, sd, g){ var i, n = Math.round((x1 - x0) * (y1 - y0) / (g * g) * 1.5); for (i = 0; i < n; i++){ var x = D.lerp(x0, x1, V.hs(i, sd)), y = D.lerp(y0, y1, V.hs(i, sd + 1)), r = g * (0.42 + 0.3 * V.hs(i, sd + 2)); ctx.fillStyle = D.shade(col, (V.hs(i, sd + 3) - 0.55) * (metal ? 0.75 : 0.34)); ctx.beginPath(); if (metal){ var a = V.hs(i, sd + 4) * 3; ctx.ellipse(x, y, r * 1.25, r * 0.7, a, 0, 6.2832); } else ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); } }
/* contenu d'un récipient : gaz (molécules qui bougent), liquide ou solide, au niveau lv (0 à 1) dans le rectangle [x0 ; x1] × [y0 ; y1] */
function contenu(ctx, f, x0, x1, y0, y1, lv, T, sd, s){ var e = etat(f), w = x1 - x0, h = y1 - y0, i, dk = D.dk(ctx); if (lv <= 0) return;
  if (e === "g"){ var cols = Math.max(2, Math.round(w / (s * 4.6))), rows = Math.max(2, Math.round(h / (s * 4.4))), tot = cols * rows, n = Math.max(1, Math.round(tot * lv)); for (i = 0; i < n; i++){ var c = tot % 7 ? (tot - 1 + i * 7) % tot : tot - 1 - i; var cx = x0 + w * ((c % cols) + 0.5) / cols, cy = y0 + h * (Math.floor(c / cols) + 0.5) / rows; molec(ctx, f, cx + Math.sin(T * 1.7 + i * 2.1 + sd) * w / cols * 0.2, cy + Math.cos(T * 1.4 + i * 1.3 + sd) * h / rows * 0.2, s, T * 0.8 * (i % 2 ? 1 : -1) + i); } return; }
  var yy = y1 - h * lv; D.raw(ctx, function(){ if (e === "l"){ var c2 = teinte(f); ctx.fillStyle = D.lin(ctx, 0, yy, 0, y1, [[0, D.rgba(c2, 0.62)], [1, D.rgba(c2, 0.95)]]); ctx.fillRect(x0 - 3, yy, w + 6, y1 - yy + 3); ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(x0 - 3, yy - 0.6, w + 6, 1.6); }
    else { ctx.save(); ctx.beginPath(); ctx.moveTo(x0 - 3, y1 + 3); ctx.lineTo(x0 - 3, yy + 2); ctx.quadraticCurveTo((x0 + x1) / 2, yy - Math.min(8, h * 0.1), x1 + 3, yy + 2); ctx.lineTo(x1 + 3, y1 + 3); ctx.closePath(); ctx.fillStyle = teinte(f); ctx.fill(); ctx.clip(); grains(ctx, x0 - 2, x1 + 2, yy - 6, y1 + 3, teinte(f), e === "m", sd, e === "m" ? 4.4 : 3.2); ctx.fillStyle = D.lin(ctx, x0, 0, x1, 0, [[0, "rgba(10,20,40,.18)"], [0.3, "rgba(255,255,255,.12)"], [1, "rgba(10,20,40,.2)"]]); ctx.fillRect(x0 - 3, yy - 8, w + 6, y1 - yy + 12); ctx.restore(); } }); }
/* pot fermé d'une quantité de matière donnée */
function pot(ctx, x, yb, w, h, f, lv, lab, T, sd, al){ if (al <= 0) return; var dk = D.dk(ctx), cl = Math.max(7, h * 0.14), y = yb - h; ctx.save(); ctx.globalAlpha *= al; V.shadow(ctx, x, yb + 1, w * 0.6, 3.5, 0.22);
  ctx.save(); D.rr(ctx, x - w / 2, y + cl * 0.7, w, h - cl * 0.7, 6); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(238,244,251,.9)"; ctx.fillRect(x - w / 2, y, w, h); }); contenu(ctx, f, x - w / 2 + 4, x + w / 2 - 4, y + cl + 5, yb - 3, lv, T, sd, w > 48 ? 5 : 3.9); ctx.restore();
  D.raw(ctx, function(){ D.rr(ctx, x - w / 2, y + cl * 0.7, w, h - cl * 0.7, 6); ctx.strokeStyle = dk ? "#9fb0c8" : "#6b7f98"; ctx.lineWidth = 1.6; ctx.stroke(); D.rr(ctx, x - w / 2 - 1.5, y, w + 3, cl, 3); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + cl, dk ? [[0, "#7487a5"], [1, "#41526e"]] : [[0, "#4a5b73"], [1, "#26344a"]]); ctx.fill();
    if (lab){ var t = D.pick(ctx, [lab + " mol", lab], 12.5, 800, w - 12), tw = D.tw(ctx, t, 12.5, 800), s = 12.5; while (tw > w - 8 && s > 11.2){ s -= 0.2; tw = D.tw(ctx, t, s, 800); } D.rr(ctx, x - tw / 2 - 4, yb - h * 0.4 - 8.5, tw + 8, 17, 3); ctx.fillStyle = dk ? "#e9eff8" : "#ffffff"; ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 0.8; ctx.stroke(); D.T(ctx, t, x, yb - h * 0.4 + 0.5, {s:s, w:800, c:"#13233a"}); } }); ctx.restore(); }
/* récipient posé sur la balance : ballon à robinet (gaz), bécher (liquide), coupelle (solide) */
function recipient(ctx, f, cx, yb, h, lv, T){ var e = etat(f), dk = D.dk(ctx), st = dk ? "#9fb0c8" : "#6b7f98", gl = dk ? "rgba(160,190,230,.10)" : "rgba(238,244,251,.85)", r, w;
  if (e === "g"){ r = h * 0.42; var cy = yb - r - 3; D.raw(ctx, function(){ ctx.fillStyle = V.metal(ctx, cx - r * 0.6, cx + r * 0.6); D.rr(ctx, cx - r * 0.55, yb - 7, r * 1.1, 7, 3); ctx.fill(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.fillStyle = gl; ctx.fill(); });
    if (lv > 0){ var n = Math.max(3, Math.round(24 * lv)), i, ms = f === "C3H8" ? 3.8 : 5.4; for (i = 0; i < n; i++){ var q = i * 2.39996 + T * 0.12, d = (r - ms * 2.4) * Math.sqrt((i + 0.5) / n); molec(ctx, f, cx + Math.cos(q) * d + Math.sin(T * 2 + i) * 1.6, cy + Math.sin(q) * d + Math.cos(T * 1.7 + 2 * i) * 1.6, ms, T * 0.9 * (i % 2 ? 1 : -1) + i); } }
    D.raw(ctx, function(){ ctx.strokeStyle = st; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = dk ? "rgba(255,255,255,.25)" : "rgba(255,255,255,.95)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(cx, cy, r - 5, 3.5, 4.3); ctx.stroke(); ctx.fillStyle = V.metal(ctx, cx - 5, cx + 5); ctx.fillRect(cx - 5, cy - r - 11, 10, 12); ctx.fillStyle = dk ? "#7fa6dc" : "#2c5d96"; D.rr(ctx, cx - 11, cy - r - 14, 22, 5, 2.5); ctx.fill(); }); return cy - r * (2 * lv - 1); }
  if (e === "l"){ w = h * 0.86; var y0 = yb - h * 0.94; ctx.save(); D.rr(ctx, cx - w / 2, y0, w, yb - y0, 8); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = gl; ctx.fillRect(cx - w / 2, y0, w, h); }); contenu(ctx, f, cx - w / 2 + 2, cx + w / 2 - 2, y0 + 10, yb - 3, lv, T, 3, 5); ctx.restore();
    D.raw(ctx, function(){ ctx.strokeStyle = st; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(cx - w / 2 - 5, y0 - 2); ctx.quadraticCurveTo(cx - w / 2, y0, cx - w / 2, y0 + 7); ctx.lineTo(cx - w / 2, yb - 8); ctx.quadraticCurveTo(cx - w / 2, yb, cx - w / 2 + 8, yb); ctx.lineTo(cx + w / 2 - 8, yb); ctx.quadraticCurveTo(cx + w / 2, yb, cx + w / 2, yb - 8); ctx.lineTo(cx + w / 2, y0); ctx.stroke(); ctx.lineWidth = 1; ctx.strokeStyle = dk ? "rgba(200,215,235,.4)" : "rgba(19,35,58,.35)"; for (var g = 1; g < 6; g++){ var gy = yb - 3 - (yb - y0 - 13) * g / 5; ctx.beginPath(); ctx.moveTo(cx + w / 2 - 6, gy); ctx.lineTo(cx + w / 2 - (g % 2 ? 13 : 19), gy); ctx.stroke(); } }); return yb - 3 - (yb - y0 - 13) * lv; }
  w = h * 1.12; var hr = 17, yr = yb - hr, hw = w / 2 - 7, hh = (h - hr - 4) * Math.cbrt(lv), ww = hw * (0.42 + 0.58 * Math.cbrt(lv));
  D.raw(ctx, function(){ ctx.fillStyle = dk ? "#4c5a70" : "#b7c2cf"; ctx.beginPath(); ctx.ellipse(cx, yr, w / 2, 8, 0, 0, 6.2832); ctx.fill();
    if (lv > 0){ ctx.save(); ctx.beginPath(); ctx.moveTo(cx - ww, yr + 3); ctx.bezierCurveTo(cx - ww * 0.68, yr - hh * 0.45, cx - ww * 0.42, yr - hh, cx, yr - hh); ctx.bezierCurveTo(cx + ww * 0.42, yr - hh, cx + ww * 0.68, yr - hh * 0.45, cx + ww, yr + 3); ctx.ellipse(cx, yr + 3, ww, 6, 0, 0, Math.PI); ctx.closePath(); ctx.fillStyle = teinte(f); ctx.fill(); ctx.strokeStyle = D.shade(teinte(f), -0.35); ctx.lineWidth = 1; ctx.stroke(); ctx.clip(); grains(ctx, cx - ww, cx + ww, yr - hh, yr + 8, teinte(f), e === "m", 5, e === "m" ? 5 : 3.4); ctx.fillStyle = D.lin(ctx, cx - ww, 0, cx + ww, 0, [[0, "rgba(10,20,40,.16)"], [0.35, "rgba(255,255,255,.16)"], [1, "rgba(10,20,40,.24)"]]); ctx.fillRect(cx - ww, yr - hh - 2, 2 * ww, hh + 14); ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(cx - w / 2, yr); ctx.quadraticCurveTo(cx - w * 0.42, yb, cx - w * 0.28, yb); ctx.lineTo(cx + w * 0.28, yb); ctx.quadraticCurveTo(cx + w * 0.42, yb, cx + w / 2, yr); ctx.ellipse(cx, yr, w / 2, 8, 0, 0, Math.PI); ctx.closePath(); ctx.fillStyle = D.lin(ctx, cx - w / 2, 0, cx + w / 2, 0, dk ? [[0, "#8291a8"], [0.35, "#d5deea"], [1, "#66758c"]] : [[0, "#d3dbe5"], [0.35, "#ffffff"], [1, "#b9c4d1"]]); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 1; ctx.stroke(); }); return yr - hh; }
SFA.sim({
  id:"c4-c06-guide", ch:"c06", tag:"Classique",
  titre:"Le calcul guidé : de la masse à la masse, en passant par les moles",
  resume:"Deux étages : en haut tu pèses des grammes, en bas tu comptes des moles. Descends, traverse avec les coefficients de l'équation, remonte : la deuxième balance donne la réponse.",
  but:"Attrape l'échantillon de gauche et fais-le glisser vers le haut ou vers le bas pour changer sa masse : les pots de moles et la balance de droite suivent. « Étape suivante » refait le calcul pas à pas. Change de réaction, d'espèce connue et d'espèce cherchée.",
  aRetenir:"Méthode : 1) masse → quantité de matière : n = m / M ; 2) rapport des coefficients de l'équation ; 3) quantité de matière de l'espèce cherchée ; 4) quantité de matière → masse : m = n · M (ou volume d'un gaz : V = n · V<sub>m</sub>). Le nombre d'entités vaut N = n · N<sub>A</sub>, avec N<sub>A</sub> = 6,02·10²³ mol⁻¹.",
  piege:"Les coefficients comptent des moles, pas des grammes : on ne multiplie jamais directement les masses par les coefficients. 16 g de CH₄ ne donnent pas 2 × 16 = 32 g d'eau, mais 36 g.",
  build:function(k, S){
    var c = k.canvas(616, {studio:true}), VW = D.view(c, 616), tick = D.clock(), G = {}, TF = 24, fx = D.fx;
    var st = {p:4, but:4, T:0, m:16, drag:null, croix:0, wake:6, mv:0};
    var keys = Object.keys(C4.REAC);
    var rx = k.select("Réaction", keys.map(function(x){ return [x, C4.REAC[x].nom]; }), "ch4", function(){ libre(); remplit(); });
    var gv = k.select("Espèce connue", [["0", "—"]], "0", function(){ libre(); autre(gv, wn); }), wn = k.select("Espèce cherchée", [["0", "—"]], "0", function(){ libre(); autre(wn, gv); });
    var m = k.slider("Masse de l'espèce connue", 0.1, 100, 0.1, 16, "g", function(){ libre(); });
    k.button("Étape suivante ▶", suivante, true);
    var demo = D.demo(k, start), ro = k.readouts(["n connue", "Entités connues", "n cherchée", "Masse cherchée"]), nt = D.note(k);
    function especes(){ var e = C4.REAC[rx.value]; return e.r.concat(e.p); }
    function remplit(){ var sp = especes(); [gv, wn].forEach(function(sel, j){ sel.el.innerHTML = ""; sp.forEach(function(t, i){ var o = document.createElement("option"); o.value = i; o.textContent = (i < C4.REAC[rx.value].r.length ? "réactif " : "produit ") + C4.uni(t[1]); sel.el.appendChild(o); }); sel.el.value = j === 0 ? 0 : sp.length - 1; }); }
    function autre(a, b){ if (a.value === b.value) b.el.value = +a.value === 0 ? 1 : 0; }   /* jamais deux fois la même espèce */
    function libre(){ if (demo.on){ st.p = st.but = 4; m.set(Math.round(m.value * 10) / 10); } demo.stop(); st.croix = 0; st.wake = 6; }
    function suivante(){ libre(); st.but = st.but >= 4 ? 0 : st.but + 1; if (st.but === 0) st.p = 0; else st.p = Math.max(st.p, st.but - 1); }
    function start(){ rx.set("ch4"); remplit(); m.set(16); st.drag = null; drive(0); }
    function vals(){ var sp = especes(), nr = C4.REAC[rx.value].r.length, i = +gv.value, j = +wn.value, g = sp[i], w = sp[j], Mg = C4.M(g[1]), Mw = C4.M(w[1]), mm = +m.value, n = mm / Mg, n2 = n * w[0] / g[0]; return {g:g, w:w, i:i, j:j, gr:i < nr, wr:j < nr, Mg:Mg, Mw:Mw, m:mm, n:n, n2:n2, m2:n2 * Mw, U:C4.uni(g[1]), Y:C4.uni(w[1])}; }
    /* valeur à trois chiffres significatifs, sans zéro inutile, avec « = » si elle est exacte et « ≈ » sinon */
    function q3(v){ var s = V.sig(v, 3); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); }
    function eg(v){ return Math.abs(+v.toPrecision(3) - v) < 1e-9 * Math.max(1, v) ? " = " : " ≈ "; }
    function ms(v){ return v < 0.0995 ? fx(v, 3) : v < 9.995 ? fx(v, 2) : fx(v, 1); }
    function sci(v){ var e = Math.floor(Math.log10(v) + 1e-12), a = v / Math.pow(10, e); if (+a.toFixed(2) >= 10){ a /= 10; e++; } return fx(a, 2) + "·10^{" + e + "}"; }
    function phrase(R){ var a = D.nz(R.m, 1) + " g de " + R.U, b = ms(R.m2) + " g de " + R.Y; return R.gr && !R.wr ? a + " donnent " + b : R.gr ? a + " réagissent avec " + b : R.wr ? "pour former " + a + ", il faut " + b : "avec " + a + ", il se forme " + b; }
    /* ---- démo ---- */
    function drive(t){ st.p = D.u(t, 1.7, 3) + D.u(t, 4.6, 5.6) + D.u(t, 7.1, 8.6) + D.u(t, 9.6, 11); st.but = 4; m.set(16 + 16 * D.ease(D.u(t, 17, 19))); st.croix = Math.min(D.u(t, 13.2, 13.7), 1 - D.u(t, 16.5, 16.8)); }
    function titre(t){ return D.titre(t, [[0, "16 g de CH₄ : combien d'eau ?", ["la balance pèse des grammes, l'équation compte des moles", "l'équation compte des moles"]],
        [1.7, [["16 g de CH₄ = 1 mol", D.BLUE]], ["n = m / M = 16 / 16, soit 6,02·10^{23} molécules", "n = 16 / 16 : 6,02·10^{23} molécules"]],
        [4.6, "1 CH₄ donne 2 H₂O", ["le rapport se lit dans les coefficients de l'équation", "ce sont les coefficients de l'équation"]],
        [7.1, [["2 mol d'eau", D.GREEN]], ["un pot de CH₄, deux pots d'eau"]],
        [9.6, [["36 g d'eau", D.GREEN]], ["m = n × M = 2 × 18 = 36 g"]],
        [13.2, [["2 × 16 = 32 g ? Faux", D.RED]], ["les coefficients comptent des moles, pas des grammes", "on compte des moles, pas des grammes"]],
        [16.9, "Et avec deux fois plus de CH₄ ?", ["les pots se remplissent, l'eau suit"]],
        [19.2, [["32 g de CH₄ donnent 72 g d'eau", D.GREEN]], ["2 mol donnent 4 mol : tout est proportionnel", "2 mol donnent 4 mol"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 6; var p = VW.pt(q), ech = D.inBox(G.ech, p, 6), sv = D.inBox(G.bas, p) || D.inBox(G.bd, p);
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : ech ? "ns-resize" : sv ? "pointer" : "default"; return; }
      if (type === "down"){ if (ech){ libre(); st.p = st.but = 4; st.drag = {y:p.y, m:m.value}; } else if (sv) suivante(); }
      if (type === "drag" && st.drag) m.set(D.clamp(Math.round(st.drag.m + (st.drag.y - p.y) * 0.4), 1, 100));
      if (type === "up") st.drag = null;
      k.redraw(); });
    function disque(ctx, n, x, y, col, al){ ctx.save(); ctx.globalAlpha *= al; D.disc(ctx, x, y, 10, col); D.raw(ctx, function(){ D.T(ctx, n, x, y + 0.5, {s:12.5, w:800, c:D.dk(ctx) ? "#10203a" : "#ffffff"}); }); ctx.restore(); }
    /* unité d'un pot : on garde entre 2 et 6 pots du côté le plus rempli */
    function unite(r){ var d = Math.pow(10, Math.floor(Math.log10(r) + 1e-9)), z = r / d; return z < 2 - 1e-9 ? d / 2 : z <= 6 + 1e-9 ? d : 2 * d; }
    function render(){
      var ctx = c.ctx, W = VW.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, dt = demo.t, R = vals(), p = st.p, i, p1 = D.ease(p), p2 = D.ease(p - 1), p3 = D.clamp(p - 2, 0, 1), p4 = D.ease(p - 3), CA = D.BLUE, CB = D.GREEN, ga = 0.16;
      /* ---- bandeau ---- */
      if (on){ var hh = titre(dt); D.head(ctx, W, hh[1], hh[2]); }
      else if (p < 0.5) D.head(ctx, W, D.nz(R.m, 1) + " g de " + R.U + " : combien de " + R.Y + " ?", ["étape 1 : descends à l'étage des moles", "étape 1 : passe aux moles"]);
      else if (p < 1.5) D.head(ctx, W, [["n(" + R.U + ")" + eg(R.n) + q3(R.n) + " mol", CA]], ["n = m / M = " + D.nz(R.m, 1) + " / " + D.nz(R.Mg, 1) + ", soit " + sci(R.n * NA) + " " + entites(R.g[1]), "n = " + D.nz(R.m, 1) + " / " + D.nz(R.Mg, 1)]);
      else if (p < 2.3) D.head(ctx, W, R.g[0] + " " + R.U + " pour " + R.w[0] + " " + R.Y, ["le rapport des coefficients : on multiplie par " + R.w[0] + "/" + R.g[0], "on multiplie par " + R.w[0] + "/" + R.g[0]]);
      else if (p < 3.3) D.head(ctx, W, [["n(" + R.Y + ")" + eg(R.n2) + q3(R.n2) + " mol", CB]], [q3(R.n) + " mol × " + R.w[0] + "/" + R.g[0] + eg(R.n2) + q3(R.n2) + " mol"]);
      else D.head(ctx, W, [["m(" + R.Y + ")" + (Math.abs(+R.m2.toFixed(R.m2 < 0.0995 ? 3 : R.m2 < 9.995 ? 2 : 1) - R.m2) < 1e-9 ? " = " : " ≈ ") + ms(R.m2) + " g", CB]], [phrase(R)]);
      /* ---- grande carte, équation ---- */
      var y0 = 90, y1 = 606, xL = W * 0.25 + 3, xR = W * 0.75 - 3, bw = Math.min(196, W / 2 - 26), cw = W / 2 - 54, b1 = 316, yS = 532; D.card(ctx, 10, y0, W - 20, y1 - y0);
      var e = C4.REAC[rx.value], seg = [], ix = 0; [e.r, e.p].forEach(function(L, z){ if (z) seg.push([" → ", D.INK]); L.forEach(function(t, j){ var me = ix === R.i ? CA : ix === R.j ? CB : null, show = t[0] > 1 || me && p2 > 0.05; if (j) seg.push([" + ", D.MUT]); if (show) seg.push([t[0] + " ", me || D.MUT, me && p2 > 0.05]); seg.push([C4.uni(t[1]), me || D.MUT]); ix++; }); });
      var s = mob ? 17 : 20; while (s > 12.4 && D.segW(ctx, seg, s) > W - 50) s -= 0.2; var xx = W / 2 - D.segW(ctx, seg, s) / 2, x9 = xx; seg.forEach(function(q){ var w = D.tw(ctx, q[0], s, 800); if (q[2]){ ctx.save(); ctx.globalAlpha = p2; D.disc(ctx, x9 + w / 2 - s * 0.13, y0 + 23.5, s * 0.66, D.rgba(D.ORANGE, dk ? 0.35 : 0.28)); ctx.restore(); } x9 += w; });
      seg.forEach(function(q){ xx += D.T(ctx, q[0], xx, y0 + 24, {s:s, w:800, c:q[1], a:"left"}); });
      /* ---- étage des grammes ---- */
      V.paillasse(ctx, W, b1, b1 + 9); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(110,150,210,.10)" : "#f1f6fc"; D.rr(ctx, 18, 366, W - 36, y1 - 374, 10); ctx.fill(); });
      var bh = 46, hc = mob ? 96 : 104, yp = b1 - bh - 11, lvl = function(v){ return D.clamp(0.14 + 0.86 * Math.sqrt(v / 220), 0, 1); };
      [[xL, R.g[1], R.m, 1, CA, R.U], [xR, R.w[1], R.m2, p4, CB, R.Y]].forEach(function(q, j){ V.balance(ctx, q[0], b1, bw, bh, bw * 0.36); var ys = recipient(ctx, q[1], q[0], yp, hc, q[3] * lvl(q[2]), st.T); if (!j) G.ys = ys;
        var lw = bw * 0.62; V.lcd(ctx, q[0] - lw / 2, b1 - bh + 8, lw, 30, j && p4 <= 0.01 ? "? g" : ms(q[2] * (j ? p4 : 1)) + " g", mob ? 18 : 20); });
      G.ech = [xL - bw / 2, yp - hc - 8, xL + bw / 2, yp + 6]; G.bd = [xR - bw / 2, yp - hc, xR + bw / 2, b1];
      var ya = y0 + 50; ETA = {g:" (gaz)", l:" (liquide)", p:" (solide)", m:" (solide)"}, nx = function(f, u){ return f === "HCl" ? "HCl dissous" : u + ETA[etat(f)]; }; D.T(ctx, nx(R.g[1], R.U), 24, ya, {s:14, w:800, c:CA, a:"left"}); D.T(ctx, nx(R.w[1], R.Y), W - 24, ya, {s:14, w:800, c:CB, a:"right"});
      /* poignée de l'échantillon */
      if (!on){ var hx = xL + bw * 0.42, hy = yp - hc * 0.5; D.line(ctx, [[hx, hy - 26], [hx, hy + 26]], D.MUT, 2); D.arrow(ctx, hx, hy - 12, hx, hy - 30, D.MUT, 2, 8); D.arrow(ctx, hx, hy + 12, hx, hy + 30, D.MUT, 2, 8); D.dot(ctx, hx, hy, D.ORANGE, 7.5); if (!st.drag) D.appel(ctx, hx, hy, 9, D.ORANGE, st.T); }
      /* passage direct : interdit */
      if (st.croix > 0){ ctx.save(); ctx.globalAlpha = st.croix; var xc = W / 2, yc = yp - hc * 0.52, g = W / 2 - bw * 0.6 - 8; D.arrow(ctx, xc - 34, yc, xc + 34, yc, D.RED, 3, 11); D.tag(ctx, "× 2", xc, yc - 22, {s:14, c:D.RED}); D.line(ctx, [[xc - 11, yc - 11], [xc + 11, yc + 11]], D.RED, 4.5); D.line(ctx, [[xc - 11, yc + 11], [xc + 11, yc - 11]], D.RED, 4.5); ctx.restore(); }
      /* ---- escaliers : ÷ M pour descendre, × M pour remonter ---- */
      var xa = Math.max(32, xL - 62), yA = b1 + 14, yB = yA + 34, ml = Math.max(ga, p1), mr = Math.max(ga, p4), o1 = p > 0 ? 1 : 0.45, o4 = p > 3 ? 1 : 0.35;
      ctx.save(); ctx.globalAlpha = o1; D.arrow(ctx, xa + 19, yA, xa + 19, yB, CA, 3, 11); disque(ctx, "1", xa, yA + 16, CA, 1); D.fit(ctx, ["÷ M = " + D.nz(R.Mg, 1) + " g/mol", "÷ " + D.nz(R.Mg, 1) + " g/mol"], xa + 31, yA + 17, W / 2 - xa - 36, {s:14, w:800, c:CA, a:"left"}); ctx.restore();
      ctx.save(); ctx.globalAlpha = o4; D.arrow(ctx, W - xa - 19, yB, W - xa - 19, yA, CB, 3, 11); disque(ctx, "4", W - xa, yA + 16, CB, 1); D.fit(ctx, ["× M = " + D.nz(R.Mw, 1) + " g/mol", "× " + D.nz(R.Mw, 1) + " g/mol"], W - xa - 31, yA + 17, W / 2 - xa - 36, {s:14, w:800, c:CB, a:"right"}); ctx.restore();
      /* ---- étage des moles : des pots ---- */
      D.T(ctx, "1 pot plein = " + D.nz(unite(Math.max(R.n, R.n2)), 6) + " mol", W / 2, 383, {s:13.5, w:800, c:D.MUT});
      G.bas = [18, 366, W - 18, y1 - 8]; var U = unite(Math.max(R.n, R.n2)), nm = Math.max(1, Math.ceil(Math.max(R.n, R.n2) / U - 1e-6)), cols = nm === 1 ? 1 : nm === 2 || nm === 4 ? 2 : 3, rows = Math.ceil(nm / cols), ph = rows > 1 ? 65 : 122, pw = Math.min(82, (cw - (cols - 1) * 6) / cols, ph * 0.8), lab = D.nz(U, 6);
      function vide(x0, n, col, al){ if (al <= 0) return; var N = Math.max(1, Math.ceil(n / U - 1e-6)); ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.strokeStyle = D.nt(ctx, col); ctx.globalAlpha *= 0.45; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]); D.rr(ctx, x0 - 32, yS - 92, 64, 91, 7); ctx.stroke(); }); D.T(ctx, "?", x0, yS - 44, {s:34, w:800, c:D.rgba(col, 0.45)}); ctx.restore(); }
      function rang(x0, n, f, al, dx, dy, sd){ var N = Math.max(1, Math.ceil(n / U - 1e-6)); for (var z = 0; z < N; z++){ var r = Math.floor(z / cols), cc = Math.min(cols, N - r * cols), a = D.ease(D.u(al, z / N * 0.5, z / N * 0.5 + 0.5)), x = x0 + ((z % cols) - (cc - 1) / 2) * (pw + 6), y = yS - r * (ph + 5); pot(ctx, x + dx * (1 - a), y + dy * (1 - a), pw, ph, f, D.clamp(n / U - z, 0.03, 1), a > 0.9 ? lab : "", st.T, sd + z * 3, D.u(a, 0, 0.35)); } }
      D.raw(ctx, function(){ D.line(ctx, [[26, yS + 1], [W - 26, yS + 1]], dk ? "rgba(160,190,230,.35)" : "#aebccd", 2.4); });
      vide(xL, R.n, CA, 1 - 3 * p1); vide(xR, R.n2, CB, 1 - 3 * p3);
      rang(xL, R.n, R.g[1], p1, 0, -90, 11); rang(xR, R.n2, R.w[1], p3, -(xR - xL), 0, 41);
      /* rapport des coefficients */
      ctx.save(); ctx.globalAlpha = Math.max(0.3, p2); var xm = W / 2, ym = yS - 38; D.arrow(ctx, xm - 19, ym + 24, xm + 17, ym + 24, D.OTX, 3.4, 12); if (p2 > 0.02) D.eq(ctx, ["×", {f:[String(R.w[0]), String(R.g[0])]}], xm - 1, ym - 6, {s:18, a:"center", c:D.OTX}); else D.T(ctx, "× ?", xm, ym, {s:16, w:800, c:D.OTX}); disque(ctx, "2", xm, ym - 44, D.OTX, 1); ctx.restore();
      /* quantités, sous les pots */
      if (p1 > 0.6){ ctx.save(); ctx.globalAlpha = D.u(p1, 0.6, 1); D.fit(ctx, ["n" + eg(R.n) + q3(R.n) + " mol"], xL, yS + 20, cw + 34, {s:18, w:800, c:CA}); D.fit(ctx, [sci(R.n * NA) + " " + entites(R.g[1])], xL, yS + 43, cw + 38, {s:14, w:700, c:D.INK}); ctx.restore(); }
      if (p3 > 0.6){ ctx.save(); ctx.globalAlpha = D.u(p3, 0.6, 1); var tn = "n" + eg(R.n2) + q3(R.n2) + " mol", wt = Math.min(cw, D.tw(ctx, tn, 18, 800)); D.fit(ctx, [tn], xR + 9, yS + 20, cw, {s:18, w:800, c:CB}); disque(ctx, "3", xR - wt / 2 - 8, yS + 20, CB, 1); D.fit(ctx, [sci(R.n2 * NA) + " " + entites(R.w[1])], xR, yS + 43, cw + 38, {s:14, w:700, c:D.INK}); ctx.restore(); }
      VW.end();
      /* ---- cases et note ---- */
      ro.set(0, p1 >= 1 ? q3(R.n) + " mol" : "?"); ro.set(1, p1 >= 1 ? sci(R.n * NA).replace("^{", "<sup>").replace("}", "</sup>") : "?"); ro.set(2, p3 >= 1 ? q3(R.n2) + " mol" : "?"); ro.set(3, p4 >= 1 ? ms(R.m2) + " g" : "?");
      var gz = [R.g[1], R.w[1]].filter(function(f){ return !MAT[f]; }), ax = [R.g[1], R.w[1]].indexOf("HCl") >= 0, pt = "Un pot plein = " + lab + " mol, soit " + D.nz(U * R.Mg, 2) + " g de " + R.U + " ou " + D.nz(U * R.Mw, 2) + " g de " + R.Y + ". Les récipients vides sont tarés." + (ax ? " HCl est dissous dans l'eau : on ne compte que la masse de HCl." : "") + " Masses molaires arrondies.";
      if (on && st.croix > 0) nt("Multiplier 16 g par 2 donne 32 g : c'est faux, car une molécule d'eau (18 g/mol) n'a pas la même masse qu'une molécule de CH₄ (16 g/mol). Seul l'étage des moles connaît les coefficients. " + pt, "warn");
      else if (p4 >= 1) nt(phrase(R).replace(/^./, function(z){ return z.toUpperCase(); }) + "." + (C4.GAS[R.w[1]] ? " Volume de ce gaz : V = n · V<sub>m</sub> = " + q3(R.n2) + " × 24 ≈ " + q3(R.n2 * 24) + " L (20 °C, pression atmosphérique)." : "") + " " + pt, "ok");
      else nt("Étage du haut : des grammes, sur les balances. Étage du bas : des moles, rangées en pots. L'équation ne parle que de l'étage du bas. " + pt);
    }
    start(); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.p < st.but){ st.p = Math.min(st.but, st.p + dt / 1.2); st.wake = 6; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 c4-c06-guide> */

SFA.sim({
  id:"c4-c06-methane", ch:"c06", tag:"Graphe",
  titre:"Combustion du méthane : proportionnalité",
  resume:"Allume le brûleur : le méthane brûle, le compteur tourne, et les masses d'O₂ consommé, de CO₂ et d'eau formés suivent trois droites. Réactifs et produits pèsent toujours autant.",
  but:"Choisis la masse de méthane à brûler (curseur ou point du graphe), puis allume le brûleur : la loupe montre la réaction molécule par molécule et les balances comparent réactifs et produits.",
  aRetenir:"CH₄ + 2 O₂ → CO₂ + 2 H₂O. En masse : 16 g de CH₄ réagissent avec 64 g de O₂ pour donner 44 g de CO₂ et 36 g d'eau. Toutes les masses sont proportionnelles à la masse de CH₄ : m(O₂) = 4 × m(CH₄) ; m(CO₂) = 2,75 × m(CH₄) ; m(H₂O) = 2,25 × m(CH₄). Et 16 + 64 = 44 + 36 : la masse se conserve (Lavoisier).",
  piege:"Les coefficients (1, 2, 1, 2) sont des rapports de moles, pas de masses : 1 g de CH₄ ne donne pas 1 g de CO₂. Et l'air ne contient que 21 % de dioxygène en volume : il faut environ 9,5 fois le volume de CH₄ en air.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.72}), g = k.canvas(200), P = S.draw.palette;
    var m = k.slider("Masse de CH₄ à brûler", 1, 200, 1, 16, "g", function(){ burn = null; });
    var ro = k.readouts(["n(CH₄)", "O₂ consommé", "Air nécessaire", "CO₂ formé", "H₂O formée"]);
    var nt = k.note("", "");
    var burn = null, tt = 0;
    var lp = k.loop(function(dt){ tt += dt; if (burn){ burn.p = Math.min(1, burn.p + dt / 3.2); } k.redraw(); });
    lp.play();
    k.button("Allumer le brûleur", function(){ burn = {p:0}; }, true);
    var gx = null;
    g.pointer(function(type, p){ if (!gx || (type !== "down" && type !== "drag")) return; m.set(Math.round(Math.max(1, Math.min(200, gx.ix(p.x))))); burn = null; k.redraw(); });
    function atom(ctx, x, y, r, col){ var gr = ctx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(.35, col); gr.addColorStop(1, col); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    var CC = "#3b4656", OO = "#c23a2f", HH = "#e8ecf1";
    function mol(ctx, kind, x, y, s, a){
      ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0);
      if (kind === "CH4"){ [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function(d){ atom(ctx, d[0] * s * .75, d[1] * s * .75, s * .5, HH); }); atom(ctx, 0, 0, s * .8, CC); }
      else if (kind === "O2"){ atom(ctx, -s * .5, 0, s * .7, OO); atom(ctx, s * .5, 0, s * .7, OO); }
      else if (kind === "CO2"){ atom(ctx, -s * 1.05, 0, s * .7, OO); atom(ctx, s * 1.05, 0, s * .7, OO); atom(ctx, 0, 0, s * .75, CC); }
      else { atom(ctx, -s * .6, s * .45, s * .45, HH); atom(ctx, s * .6, s * .45, s * .45, HH); atom(ctx, 0, 0, s * .72, OO); }
      ctx.restore();
    }
    k.draw(function(){
      var W = c.W, H = c.H, ctx = c.ctx, small = W < 420, x = m.value, f = burn ? burn.p : 0, xb = burn ? x * f : x, n = x / 16;
      C4.bg(c, H - 20);
      /* brûleur + casserole */
      var bx = small ? W * 0.26 : W * 0.2, by = H - 20, z = small ? 1 : 1.35;
      ctx.save(); ctx.translate(bx, by); ctx.scale(z, z); ctx.translate(-bx, -by);
      ctx.fillStyle = "#5f6b7a"; C4.rr(ctx, bx - 40, by - 22, 80, 22, 4); ctx.fill(); ctx.fillStyle = "#2c3a4e"; ctx.fillRect(bx - 22, by - 30, 44, 8);
      var on = burn && f < 1;
      if (on){ for (var j = -3; j <= 3; j++){ var fh = 18 + 6 * Math.sin(tt * 14 + j * 1.7), fx = bx + j * 6;
        var fg = ctx.createLinearGradient(0, by - 30 - fh, 0, by - 30); fg.addColorStop(0, "rgba(120,170,255,0)"); fg.addColorStop(0.6, "rgba(70,120,240,.75)"); fg.addColorStop(1, "rgba(40,80,220,.95)");
        ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(fx - 4, by - 30); ctx.quadraticCurveTo(fx, by - 30 - fh * 1.3, fx + 4, by - 30); ctx.fill(); } }
      ctx.fillStyle = "#8a95a3"; ctx.fillRect(bx - 50, by - 62, 100, 6); ctx.fillStyle = P5cGrad(ctx, by - 110, by - 62); C4.rr(ctx, bx - 44, by - 112, 88, 52, 6); ctx.fill();
      if (on) for (j = 0; j < 4; j++){ var sy = by - 118 - ((tt * 30 + j * 14) % 50); ctx.strokeStyle = "rgba(160,170,185," + (0.5 - ((tt * 30 + j * 14) % 50) / 110).toFixed(2) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 20 + j * 13, sy); ctx.quadraticCurveTo(bx - 14 + j * 13, sy - 8, bx - 20 + j * 13, sy - 16); ctx.stroke(); }
      ctx.restore();
      /* compteur de méthane brûlé */
      S.draw.display(c, S.fmt(xb, 1) + " g", bx, small ? 24 : 28, {w:small ? 98 : 116, h:36, size:15, caption:"CH₄ BRÛLÉ"});
      /* loupe : la réaction molécule par molécule (cycle) */
      var lr = small ? 54 : 86, lx = small ? W - lr - 10 : W * 0.52, ly = lr + (small ? 10 : 18), cyc = (tt % 2.4) / 2.4, s = lr * 0.14;
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.fillStyle = on ? "#fff7e8" : "#f7f9fc"; ctx.fill(); ctx.clip();
      if (on){
        var a = C4.ph(cyc, 0, 0.35), b = C4.ph(cyc, 0.45, 0.8), fade = 1 - C4.ph(cyc, 0.85, 1);
        ctx.globalAlpha = 1 - b;
        mol(ctx, "CH4", C4.lerp(lx - lr * 0.7, lx - s * 1.5, a), ly, s, 0); mol(ctx, "O2", C4.lerp(lx + lr * 0.6, lx + s * 1.6, a), C4.lerp(ly - lr * 0.5, ly - s * 1.6, a), s, 0.5); mol(ctx, "O2", C4.lerp(lx + lr * 0.6, lx + s * 1.6, a), C4.lerp(ly + lr * 0.5, ly + s * 1.6, a), s, -0.5);
        ctx.globalAlpha = b * fade;
        mol(ctx, "CO2", lx, C4.lerp(ly, ly - lr * 0.45, b), s, 0); mol(ctx, "H2O", C4.lerp(lx, lx - lr * 0.5, b), C4.lerp(ly, ly + lr * 0.45, b), s, 0); mol(ctx, "H2O", C4.lerp(lx, lx + lr * 0.5, b), C4.lerp(ly, ly + lr * 0.45, b), s, 0);
        ctx.globalAlpha = 1;
      } else { mol(ctx, "CH4", lx - lr * 0.4, ly, s, 0); mol(ctx, "O2", lx + lr * 0.35, ly - lr * 0.35, s, 0.5); mol(ctx, "O2", lx + lr * 0.35, ly + lr * 0.35, s, -0.5); }
      ctx.restore(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.stroke();
      C4.t(c, "CH₄ + 2 O₂ → CO₂ + 2 H₂O", small ? bx + 10 : lx, small ? 58 : ly + lr + 14, {size:12, color:P.ink});
      /* balances : réactifs consommés / produits formés (barres empilées) */
      var bw = small ? 34 : 44, bh = H * (small ? 0.36 : 0.42), x0 = small ? W * 0.56 : W * 0.75, x1 = x0 + bw + (small ? 30 : 36), yb = H - 26, sc = bh / (5 * x * 1.08);
      [[x0, [[xb, "#3b4656", "CH₄"], [4 * xb, "#2f64c8", "O₂"]], "réactifs"], [x1, [[2.75 * xb, "#c0321d", "CO₂"], [2.25 * xb, "#24775a", "H₂O"]], "produits"]].forEach(function(col){
        var y = yb; col[1].forEach(function(seg){ var h = seg[0] * sc; ctx.fillStyle = seg[1]; ctx.fillRect(col[0], y - h, bw, h); if (h > 14) S.draw.text(c, seg[2], col[0] + bw / 2, y - h / 2, {size:10.5, color:"#fff"}); y -= h; });
        ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1; ctx.strokeRect(col[0], yb - bh, bw, bh);
        C4.t(c, col[2], col[0] + bw / 2, yb + 12, {size:11, color:"#2c3a4e"});
        C4.t(c, S.fmt(5 * xb, 0) + " g", col[0] + bw / 2, Math.max(yb - 5 * xb * sc - 10, yb - bh - 10), {size:11, color:"#2c3a4e"});
      });
      S.draw.text(c, "=", (x0 + bw + x1) / 2, yb - Math.min(bh, 5 * xb * sc) / 2, {size:18, color:P.green});
      /* graphe */
      g.clear();
      gx = S.draw.axes(g, {x0:0, x1:200, y0:0, y1:820, xl:"m(CH₄) en g", yl:"masse en g", l:48});
      [[4, "#2f64c8", "O₂ (×4)"], [2.75, "#c0321d", "CO₂ (×2,75)"], [2.25, "#24775a", "H₂O (×2,25)"]].forEach(function(L, i){
        S.draw.line(g, gx.X(0), gx.Y(0), gx.X(200), gx.Y(200 * L[0]), L[1], 2.6);
        C4.tag(g, L[2], gx.X(small ? 120 : 150) + (i - 1) * 4, gx.Y((small ? 120 : 150) * L[0]) + (i === 2 ? 14 : -12), L[1], 11.5);
        C4.ion(g, gx.X(xb), gx.Y(L[0] * xb), 6, L[1], "", {});
      });
      S.draw.line(g, gx.X(x), gx.Y(0), gx.X(x), gx.Y(820), "#b8c0cc", 1, [3, 3]);
      C4.tag(g, "glisse : choisis m(CH₄)", g.W - 10, 12, "#5f6b7a", 11, "right");
      ro.set(0, S.fmt(n, 3) + " mol"); ro.set(1, S.fmt(4 * x, 0) + " g (" + S.fmt(2 * n * 24, 1) + " L)"); ro.set(2, S.fmt(2 * n * 24 / 0.21, 0) + " L"); ro.set(3, S.fmt(2.75 * x, 1) + " g"); ro.set(4, S.fmt(2.25 * x, 1) + " g");
      nt.set("n(CH₄) = " + S.fmt(x, 0) + " / 16 = " + S.fmt(n, 3) + " mol → n(O₂) = 2n, n(CO₂) = n, n(H₂O) = 2n. Réactifs : " + S.fmt(5 * x, 0) + " g ; produits : " + S.fmt(5 * x, 0) + " g. Volumes à 20 °C et 1 atm (V<sub>m</sub> = 24 L/mol), eau supposée liquide, air à 21 % de O₂.", "");
    });
    function P5cGrad(ctx, y0, y1){ var gg = ctx.createLinearGradient(0, y0, 0, y1); gg.addColorStop(0, "#c9d1dc"); gg.addColorStop(1, "#8a95a3"); return gg; }
  }
});

/* ---------- c4-c06-chaux : le four à chaux, CaCO₃ → CaO + CO₂ (refonte lot I, vague 6, v2 du 25/12/2026) ---------- */
SFA.sim({
  id:"c4-c06-chaux", ch:"c06", tag:"Pureté",
  titre:"Produire de la chaux : calcaire pur ou impur",
  resume:"Dans le four à chaux, le calcaire chauffé se décompose : CaCO₃ → CaO + CO₂. Le CO₂ part par la cheminée, la chaux vive tombe sur une bascule. Les impuretés du calcaire ne réagissent pas : elles restent dans le solide obtenu.",
  but:"Regarde la pierre quitter sa bascule, monter sur le tapis, chauffer dans le four et tomber en chaux vive sur l'autre bascule pendant que le CO₂ s'échappe : à chaque instant, pierre restante + solide obtenu + CO₂ = masse de départ. Règle la masse de pierre (curseur, ou glisse le tas vers le haut ou le bas) et sa pureté en CaCO₃. Le dernier curseur donne la masse de pierre à cuire pour obtenir une masse de CaO choisie.",
  aRetenir:"Masse de CaCO₃ pur = pureté × masse de pierre. n(CaO) = n(CaCO₃) = m / 100 ; m(CaO) = n · 56 ; m(CO₂) = n · 44. Avec 1 tonne de CaCO₃ pur : 560 kg de CaO et 440 kg de CO₂.",
  piege:"Les impuretés (supposées inertes) ne réagissent pas : elles restent dans le solide final. 1 t de pierre à 80 % ne donne pas 560 kg de CaO, mais 448 kg. Et la bascule sous le four pèse CaO + impuretés, pas seulement la chaux. Le CO₂ compté ici vient seulement du calcaire : celui du combustible qui chauffe le four n'est pas compté.",
  build:function(k, S){
    var D = LABC, V = C4V, grp = V.grp;
    var c = k.canvas(580, {studio:true});
    D.adapt(c, function(w){ return 90 + 346 + 10 + (w < 520 ? 150 : 132) + 10; });
    function stop(){ demo.stop(); }
    var m = k.slider("Masse de pierre", 100, 2000, 50, 1000, "kg", function(){ stop(); st.b = 1; });
    var p = k.slider("Pureté en CaCO₃", 60, 100, 1, 85, "%", function(){ stop(); st.b = 1; });
    var obj = k.slider("Objectif : masse de CaO voulue", 50, 1000, 10, 100, "kg", function(){ stop(); });
    var demo = D.demo(k, function(){ st.di = 0; p.set(85); m.set(1000); st.b = 0; st.hold = 0; });
    var ro = k.readouts(["CaCO₃ pur", "CaO obtenu", "CO₂ libéré", "Pierre pour l'objectif"]);
    var nt = k.note("", "");
    var PUR = [85, 100, 70], LIME = ["#d8ccb2", "#c9bb9c", "#e3d9c4"], IMP = ["#8b7d6b", "#76695a"];
    var st = {T:0, b:0, hold:0, di:0, drag:null, hint:true}, G = {};
    var rs = C4.rnd(23), ST = []; for (var i = 0; i < 90; i++) ST.push({u:rs(), s:rs(), r:0.7 + rs() * 0.5, q:rs(), a:rs() * 6.28, t:Math.floor(rs() * 3), sh:[0, 1, 2, 3, 4, 5, 6].map(function(){ return 0.72 + rs() * 0.4; })});
    /* masses affichées à l'instant b, arrondies au kg ; le solide est la différence, pour que restant + solide + CO₂ = masse de départ */
    function dec1(x){ var s = S.fmt(x, 1).split(","); return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (s[1] ? "," + s[1] : ""); }
    /* dans le bilan, chaque masse affichée est un entier, et elles s'additionnent toujours exactement : CaO = solide − impuretés */
    function vals(){ var mi = m.value, pr = p.value / 100, mp = mi * pr, imp = mi - mp, nk = mp / 100, b = st.b;
      /* arrondis au kg répartis par la méthode du plus fort reste : CaO + impuretés + CO₂ = masse de pierre, exactement */
      var ex = [nk * 56, imp, nk * 44], fl = ex.map(function(x){ return Math.floor(x + 1e-9); }), left = mi - fl[0] - fl[1] - fl[2], ord = [0, 1, 2].sort(function(i, j){ return (ex[j] - fl[j]) - (ex[i] - fl[i]); });
      for (var q = 0; q < left; q++) fl[ord[q]]++;
      var cao = fl[0], impD = fl[1], co2 = fl[2], rem, co2b, solid, caob;
      if (b >= 1){ rem = 0; co2b = co2; solid = cao + impD; caob = cao; }
      else { rem = Math.round(mi * (1 - b)); co2b = Math.round(nk * 44 * b); solid = mi - rem - co2b; caob = solid - Math.round(imp * b); }
      return {mi:mi, pr:pr, mp:V.rd(mp, 1), caoX:V.rd(nk * 56, 1), co2X:V.rd(nk * 44, 1), imp:impD, nk:nk, cao:cao, co2:co2, rem:rem, co2b:co2b, solid:solid, caob:caob, need:Math.round(obj.value * 100 / 56 / pr)}; }
    c.pointer(function(type, pt){
      var g = G.g; if (!g) return;
      var onPile = pt.x > g.px0 - 6 && pt.x < g.px1 + 6 && pt.y > g.gy - 80 && pt.y < g.gy + 8, onKiln = Math.abs(pt.x - g.kx) < g.wt / 2 && pt.y > g.kTop && pt.y < g.kBot;
      if (type === "move"){ c.cv.style.cursor = st.drag ? "ns-resize" : onPile ? "ns-resize" : onKiln ? "pointer" : "default"; return; }
      if (type === "down" && onPile){ stop(); st.hint = false; st.drag = {y:pt.y, m:m.value}; st.b = 0; }
      else if (type === "down" && onKiln){ stop(); st.hint = false; st.b = 0; st.hold = 0; }
      if (type === "drag" && st.drag){ m.set(D.clamp(Math.round((st.drag.m - (pt.y - st.drag.y) * 12) / 50) * 50, 100, 2000)); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* pierre : polygone irrégulier, 2 à 3 teintes */
    function stone(ctx, x, y, r, s0, imp, ov){ var col = ov || (imp ? IMP[s0.t % 2] : LIME[s0.t]); ctx.save(); ctx.translate(x, y); ctx.rotate(s0.a);
      ctx.fillStyle = D.lin(ctx, -r, -r, r, r, [[0, D.shade(col, 0.18)], [1, D.shade(col, -0.18)]]); ctx.beginPath();
      for (var j = 0; j < 7; j++){ var an = j / 7 * 6.2832, rr = r * s0.sh[j]; if (j) ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr * 0.85); else ctx.moveTo(Math.cos(an) * rr, Math.sin(an) * rr * 0.85); }
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(60,45,30,.25)"; ctx.lineWidth = 0.8; ctx.stroke(); ctx.restore(); }
    function flame(ctx, x, y, h, dir){ var f = 1 + 0.12 * Math.sin(st.T * 17 + x) + 0.06 * Math.sin(st.T * 29); ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
      ctx.fillStyle = D.lin(ctx, 0, 0, h * f, 0, [[0, "rgba(255,255,255,.98)"], [0.35, "rgba(255,240,170,.95)"], [0.75, "rgba(255,205,90,.6)"], [1, "rgba(255,220,120,0)"]]); ctx.beginPath(); ctx.moveTo(0, -7); ctx.quadraticCurveTo(h * 0.6 * f, -9, h * f, 0); ctx.quadraticCurveTo(h * 0.6 * f, 9, 0, 7); ctx.closePath(); ctx.fill(); ctx.restore(); }
    /* bascule au sol : plateau, colonne, afficheur */
    function bascule(ctx, x0, x1, gy, colX, headX, headY, hw, txt, dk){
      D.shadow(ctx, (x0 + x1) / 2, gy + 2, (x1 - x0) * 0.55, 3, 0.2);
      ctx.fillStyle = D.lin(ctx, 0, gy - 10, 0, gy, [[0, "#d7dde4"], [1, "#9aa4b1"]]); D.rr(ctx, x0, gy - 10, x1 - x0, 10, 2); ctx.fill();
      ctx.fillStyle = "#c3cad3"; ctx.fillRect(x0 + 2, gy - 12, x1 - x0 - 4, 3);
      ctx.fillStyle = D.lin(ctx, colX - 3, 0, colX + 3, 0, [[0, "#7d8796"], [0.5, "#c8d0da"], [1, "#6c7684"]]); ctx.fillRect(colX - 3, headY + 26, 6, gy - 10 - headY - 26);
      D.box(ctx, headX, headY, hw, 30, "#dfe4ea", 5); var ls = 15; while (ls > 12 && D.tw(ctx, txt, ls, 800) > hw - 8 - 15) ls -= 0.5; D.lcd(ctx, headX + 4, headY + 4, hw - 8, 22, txt, ls);
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), v = vals(), j;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : le CaO formé compte avec la bascule ---- */
      var hh = 70; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "CaO formé : " + grp(v.caob) + " kg", 26, 36, {s:mob ? 23 : 26, w:800, c:D.INK, a:"left"});
      D.T(ctx, mob ? grp(v.mi) + " kg de pierre à " + p.value + " % de CaCO₃" : grp(v.mi) + " kg de pierre à " + p.value + " % → " + dec1(v.mp) + " kg de CaCO₃ chauffés", 26, 62, {s:13, w:600, c:D.MUT, a:"left"});
      if (st.b >= 1 && !mob) D.tag(ctx, "attendu : " + grp(v.cao) + " kg", W - 24, 36, {s:14, c:D.GREEN, a:"right"});
      /* ---- scène ---- */
      var sy = 90, sh = 346; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.92)"});
      var gy = sy + sh - 24, wt = Math.max(96, W * 0.22), kx = Math.min(W - 118 - wt / 2, W * 0.6), kTop = sy + 98, kBot = gy - 76, lin = 11;
      G.g = {kx:kx, wt:wt, kTop:kTop, kBot:kBot, gy:gy};
      ctx.fillStyle = dk ? "rgba(120,150,190,.10)" : D.lin(ctx, 0, gy, 0, sy + sh, [[0, "#e4e8ee"], [1, "#d5dbe3"]]); ctx.fillRect(11, gy, W - 22, sy + sh - gy - 1);
      D.line(ctx, [[11, gy], [W - 11, gy]], dk ? "rgba(160,190,230,.25)" : "#c3cbd6", 1.2);
      D.T(ctx, "CaCO_{3} → CaO + CO_{2}", 24, sy + 18, {s:14, w:800, c:D.INK, a:"left"});
      var kL = kx - wt / 2, kR = kx + wt / 2;
      /* cheminée et hotte */
      var chW = wt * 0.3, chTop = sy + 40;
      ctx.fillStyle = D.lin(ctx, kx - chW / 2, 0, kx + chW / 2, 0, [[0, "#6c7684"], [0.5, "#b9c1cc"], [1, "#5d6775"]]); ctx.fillRect(kx - chW / 2, chTop, chW, kTop - chTop);
      ctx.fillStyle = D.lin(ctx, kL, 0, kR, 0, [[0, "#7d8796"], [0.5, "#c8d0da"], [1, "#6c7684"]]); ctx.beginPath(); ctx.moveTo(kx - chW / 2 - 4, kTop - 18); ctx.lineTo(kx + chW / 2 + 4, kTop - 18); ctx.lineTo(kR + 6, kTop + 1); ctx.lineTo(kL - 6, kTop + 1); ctx.closePath(); ctx.fill();
      /* coque d'acier et garnissage réfractaire en terre cuite mate, joints fins */
      ctx.fillStyle = D.lin(ctx, kL - 6, 0, kR + 6, 0, [[0, "#7d8796"], [0.5, "#c3cbd5"], [1, "#6c7684"]]); ctx.fillRect(kL - 6, kTop, wt + 12, kBot - kTop);
      ctx.fillStyle = dk ? "#9a5a45" : "#b97556"; ctx.fillRect(kL, kTop + 3, wt, kBot - kTop - 6);
      ctx.strokeStyle = dk ? "rgba(40,20,12,.35)" : "rgba(110,55,35,.35)"; ctx.lineWidth = 0.8; ctx.beginPath();
      for (var yy = kTop + 10, row = 0; yy < kBot - 4; yy += 8, row++){ ctx.moveTo(kL, yy); ctx.lineTo(kL + lin, yy); ctx.moveTo(kR - lin, yy); ctx.lineTo(kR, yy); var off = row % 2 ? 0 : lin / 2; ctx.moveTo(kL + off + 2, yy - 8); ctx.lineTo(kL + off + 2, yy); ctx.moveTo(kR - off - 2, yy - 8); ctx.lineTo(kR - off - 2, yy); }
      ctx.stroke();
      /* intérieur : le lit de pierres descend, chauffe et devient chaux */
      var iT = kTop + 6, iB = kBot - 6, hz0 = 0.42, hz1 = 0.72, iL = kL + lin, iR = kR - lin;
      ctx.save(); ctx.beginPath(); ctx.rect(iL, iT, iR - iL, iB - iT); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, iT, 0, iB, [[0, "#3b3530"], [hz0, "#5a3524"], [(hz0 + hz1) / 2, "#a8461c"], [hz1, "#6a3a24"], [1, "#3e3833"]]); ctx.fillRect(iL, iT, iR - iL, iB - iT); });
      var sr = Math.max(5.5, (iR - iL) / 8), ncol = Math.max(3, Math.floor((iR - iL - 4) / (2 * sr))), nrow = Math.ceil((iB - iT) / (1.75 * sr)) + 1, spd = st.b < 1 || demo.on ? 0.045 : 0.015;
      for (var rI = 0; rI < nrow; rI++) for (var cI = 0; cI < ncol; cI++){ var s0 = ST[(rI * ncol + cI) % ST.length], ff = ((rI + (s0.s - 0.5) * 0.3) / nrow + st.T * spd) % 1, y = iT + ff * (iB - iT), x = iL + sr * 0.7 + D.clamp((cI + 0.5 + (rI % 2 ? 0.35 : -0.15) + (s0.u - 0.5) * 0.3) / ncol, 0, 1) * (iR - iL - 1.4 * sr), imp = s0.q > v.pr;
        var hot = ff > hz0 && ff < hz1, burnt = ff >= hz1;
        D.raw(ctx, function(){ stone(ctx, x, y, sr * (0.8 + 0.25 * s0.r), s0, imp, imp || ff < hz0 ? null : hot ? ["#e9a173", "#f0b27e", "#e59c6a"][s0.t] : ["#f6f3ec", "#ece8de", "#faf8f3"][s0.t]); }); }
      D.raw(ctx, function(){ D.glow(ctx, kx, iT + (hz0 + hz1) / 2 * (iB - iT), wt * 0.7, "#ff9a3c", 0.3); });
      for (j = 0; j < 7; j++){ var u = (st.T * 0.22 + j / 7) % 1, y2 = iT + (hz0 + 0.1) * (iB - iT) * (1 - u), x2 = kx + Math.sin(j * 2.3 + st.T) * wt * 0.25; V.draw(ctx, D, "CO2", x2, y2, mob ? 3.8 : 4.4, j + st.T * 0.6); }
      ctx.restore();
      /* brûleurs : flammes blanc-jaune */
      var bY = iT + (hz0 + hz1) / 2 * (iB - iT);
      [-1, 1].forEach(function(sd){ var ex = sd < 0 ? kL - 6 : kR + 6; ctx.fillStyle = "#4b5563"; ctx.fillRect(sd < 0 ? ex - 16 : ex, bY - 6, 16, 12); flame(ctx, sd < 0 ? kL + 2 : kR - 2, bY, -sd * Math.min(26, wt * 0.24), 1); });
      /* étiquette de température, hors du four, avec trait de rappel */
      var tzT = "≈ 900 °C", tzX = kR + 26, tzW = D.tagW(ctx, tzT, {s:13});
      D.line(ctx, [[kR - lin - 4, bY - 16], [tzX - 2, bY - 34]], D.rgba("#b4541a", 0.8), 1.4);
      D.tag(ctx, tzT, tzX + tzW / 2, bY - 34, {s:13, c:"#b4541a"});
      /* CO₂ qui sort par la cheminée */
      for (j = 0; j < 6; j++){ var u2 = (st.T * 0.3 + j / 6) % 1, cx2 = kx + u2 * u2 * 60 + Math.sin(j * 1.7 + st.T) * 5, cy2 = chTop - u2 * 22 + 6; if (cy2 > sy + 6){ ctx.save(); ctx.globalAlpha = (1 - u2) * 0.9; V.draw(ctx, D, "CO2", cx2, cy2, mob ? 3.8 : 4.4, j + st.T * 0.4); ctx.restore(); } }
      var co2T = "CO_2 : " + grp(v.co2b) + " kg", ctw = D.tagW(ctx, co2T, {s:15});
      D.tag(ctx, co2T, Math.min(W - 22 - ctw / 2, kx + chW / 2 + 52 + ctw / 2), chTop + 30, {s:15, c:"#0e7f96"});
      /* pieds, trémie de sortie, bascule de la chaux */
      ctx.fillStyle = "#5d6775"; ctx.fillRect(kL - 2, kBot, 7, gy - 12 - kBot); ctx.fillRect(kR - 5, kBot, 7, gy - 12 - kBot);
      ctx.fillStyle = "#7d8796"; ctx.beginPath(); ctx.moveTo(kx - wt * 0.3, kBot); ctx.lineTo(kx + wt * 0.3, kBot); ctx.lineTo(kx + 10, kBot + 14); ctx.lineTo(kx - 10, kBot + 14); ctx.closePath(); ctx.fill();
      /* les deux bascules : colonne au bout du plateau, afficheur dessus, même hauteur */
      var headY = gy - 96, hwO = D.clamp(W - 20 - (kR + 10), 76, 98), headXO = kR + 10, scX0 = kL + 10, scX1 = headXO + hwO - 4, colXO = scX1 - 5;
      bascule(ctx, scX0, scX1, gy, colXO, headXO, headY, hwO, grp(v.solid) + " kg", dk); var headYO = headY;
      if (mob || D.tw(ctx, "CaO + impuretés", 13, 800) > hwO){ D.T(ctx, "CaO +", headXO + hwO / 2, headYO - 26, {s:13, w:800, c:D.MUT}); D.T(ctx, "impuretés", headXO + hwO / 2, headYO - 11, {s:13, w:800, c:D.MUT}); }
      else D.T(ctx, "CaO + impuretés", headXO + hwO, headYO - 11, {s:13, w:800, c:D.MUT, a:"right"});
      var outM = v.solid, pileH = 4 + 36 * Math.cbrt(outM / 2000), pileW = 2 * (kx - scX0 - 3) * (0.5 + 0.5 * Math.cbrt(outM / 2000)), pcx = kx, pY = gy - 12;
      if (outM > 0) D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, pY - pileH, 0, pY, [[0, "#ffffff"], [1, "#d9dde2"]]); ctx.beginPath(); ctx.moveTo(pcx - pileW / 2, pY); ctx.quadraticCurveTo(pcx - pileW * 0.15, pY - pileH * 1.2, pcx, pY - pileH); ctx.quadraticCurveTo(pcx + pileW * 0.18, pY - pileH * 1.15, pcx + pileW / 2, pY); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.2)"; ctx.lineWidth = 1; ctx.stroke();
        var ri = C4.rnd(9); ctx.fillStyle = IMP[0]; for (var q = 0; q < Math.round(30 * (1 - v.pr) * Math.min(1, outM / 300)); q++){ var uu = ri() * 2 - 1, px = pcx + uu * pileW * 0.42, py = pY - 2 - ri() * pileH * (1 - Math.abs(uu)) * 0.85; ctx.beginPath(); ctx.arc(px, py, 1.7, 0, 6.2832); ctx.fill(); } });
      if (st.b > 0 && st.b < 1) D.raw(ctx, function(){ for (var q = 0; q < 5; q++){ var fu = (st.T * 1.6 + q / 5) % 1; ctx.fillStyle = "#f6f4ee"; ctx.beginPath(); ctx.arc(kx + Math.sin(q * 3) * 3, kBot + 14 + fu * (pY - pileH - kBot - 14), 2.2, 0, 6.2832); ctx.fill(); } });
      /* bascule de la pierre : le tas diminue ; pureté en grand près de l'afficheur */
      var hwI = mob ? 80 : 96, px0 = 20, px1 = Math.max(px0 + hwI + 4, Math.min(kL - 56, px0 + 126)), headYI = headY;
      G.g.px0 = px0; G.g.px1 = px1;
      bascule(ctx, px0, px1, gy, px0 + 5, px0, headYI, hwI, grp(v.rem) + " kg", dk);
      /* tapis très incliné (téléphone) : libellés empilés, pour que les pierres ne passent pas dessus */
      var tapisX = px1 - 2 + (kL - px1 - 6) * D.clamp((gy - 30 - (headYI - 11)) / (gy - 44 - kTop), 0, 1) - 14;
      if (px0 + Math.max(D.tw(ctx, "pierre restante", 13, 800), D.tw(ctx, "pureté 100 %", mob ? 15 : 16, 800)) > tapisX){
        D.T(ctx, "pureté", px0, headYI - 66, {s:14, w:800, c:"#a85f0a", a:"left"}); D.T(ctx, p.value + " %", px0, headYI - 47, {s:17, w:800, c:"#a85f0a", a:"left"});
        D.T(ctx, "pierre", px0, headYI - 26, {s:13, w:800, c:D.MUT, a:"left"}); D.T(ctx, "restante", px0, headYI - 11, {s:13, w:800, c:D.MUT, a:"left"});
      } else { D.T(ctx, "pureté " + p.value + " %", px0, headYI - 30, {s:mob ? 15 : 16, w:800, c:"#a85f0a", a:"left"}); D.T(ctx, "pierre restante", px0, headYI - 11, {s:13, w:800, c:D.MUT, a:"left"}); }
      var left = v.rem, ph = 6 + 44 * Math.cbrt(left / 2000), pw = (px1 - px0 - 12) * (0.45 + 0.55 * Math.cbrt(left / 2000)), pcx2 = (px0 + 12 + px1) / 2;
      /* tas empilé : rangées décalées, une pierre n'est posée que si la rangée du dessous la porte ; il fond par les bords */
      if (left > 0){ var rs0 = 5.4, dx = rs0 * 1.5, dy = rs0 * 1.3, sk = [];
        for (var rk = 0; rk * dy + 2 * rs0 <= Math.max(ph, 2 * rs0); rk++){ var hw2 = Math.max(0, (pw / 2 - rs0 * 1.15) * (1 - rk * dy / Math.max(ph, 1)));
          for (var q3 = -14; q3 <= 14; q3++){ var ux = (q3 + (rk % 2 ? 0.5 : 0)) * dx; if (Math.abs(ux) <= hw2) sk.push([ux, rk, (q3 + 14) * 5 + rk * 7]); } }
        sk.sort(function(a, b){ return b[1] - a[1]; }).forEach(function(q){ var s1 = ST[q[2] % ST.length], jx = (s1.u - 0.5) * 1.6, jy = (s1.s - 0.5) * 1.2; D.raw(ctx, function(){ stone(ctx, pcx2 + q[0] + jx, gy - 12 - rs0 * 0.8 - q[1] * dy + jy, rs0 * (0.92 + 0.18 * s1.r), s1, s1.q > v.pr); }); }); }
      /* tapis élévateur : rails, rouleaux, deux chevalets, pierres posées dessus */
      var c0x = px1 - 2, c0y = gy - 30, c1x = kL - 8, c1y = kTop + 14, L2 = Math.hypot(c1x - c0x, c1y - c0y), ux2 = (c1x - c0x) / L2, uy2 = (c1y - c0y) / L2, nx = uy2, ny = -ux2;
      [[0.3, 1], [0.75, 1]].forEach(function(t){ var tx = c0x + (c1x - c0x) * t[0], ty = c0y + (c1y - c0y) * t[0]; D.line(ctx, [[tx - 9, gy - 1], [tx, ty + 4], [tx + 9, gy - 1]], dk ? "#8696ad" : "#5d6775", 2.4); });
      D.line(ctx, [[c0x, c0y + 4], [c1x, c1y + 4]], dk ? "#8696ad" : "#4b5563", 3);
      D.line(ctx, [[c0x, c0y - 1], [c1x, c1y - 1]], dk ? "#5d6b80" : "#6b7584", 2);
      for (j = 0; j <= Math.floor(L2 / 16); j++){ var rx2 = c0x + ux2 * j * 16, ry2 = c0y + uy2 * j * 16 + 1.5; ctx.fillStyle = dk ? "#9fb2cc" : "#9aa4b1"; ctx.beginPath(); ctx.arc(rx2, ry2, 2.2, 0, 6.2832); ctx.fill(); }
      ctx.fillStyle = "#5d6775"; ctx.fillRect(c1x - 2, c1y - 6, kL - c1x + 2, 10);
      if (st.b < 1 || demo.on) for (j = 0; j < 8; j++){ var cu = (st.T * 0.22 + j / 8) % 1, s2 = ST[(j * 7) % ST.length], imp3 = s2.q > v.pr; (function(cu, s2, imp3){ D.raw(ctx, function(){ stone(ctx, c0x + ux2 * cu * L2 + nx * 5, c0y + uy2 * cu * L2 + ny * 5, 4.4, s2, imp3); }); })(cu, s2, imp3); }
      if (st.hint && !demo.on) D.T(ctx, "↕ glisse le tas", px0, gy + 12, {s:13, w:700, c:D.MUT, a:"left"});
      /* ---- bilan de masse ---- */
      var y3 = sy + sh + 10, h3 = H - y3 - 10; D.card(ctx, 10, y3, W - 20, h3);
      D.T(ctx, "bilan : pierre = CaO + impuretés + CO₂", 24, y3 + 17, {s:13, w:800, c:D.MUT, a:"left"});
      var x0 = 24, bw = W - 48, by = y3 + 28, bh = 14, seg = [[v.cao, "CaO", "#24775a"], [v.imp, "impuretés", "#8a8172"], [v.co2, "CO₂", "#0e7f96"]], acc = 0;
      ctx.save(); D.rr(ctx, x0, by, bw, bh, 7); ctx.clip(); seg.forEach(function(s2){ var w2 = s2[0] / v.mi * bw; ctx.fillStyle = s2[2]; ctx.fillRect(x0 + acc, by, w2 + 0.5, bh); acc += w2; }); ctx.restore();
      var items = seg.map(function(s2){ return [s2[1] + " " + grp(s2[0]) + " kg", s2[2]]; }), totW = items.reduce(function(a2, it){ return a2 + D.tw(ctx, it[0], 14, 800) + 30; }, 0), ly = by + bh + 16, lx2 = x0;
      items.forEach(function(it, q){ var w3 = D.tw(ctx, it[0], 14, 800) + 18; if (totW > bw && lx2 + w3 > x0 + bw){ lx2 = x0; ly += 19; } ctx.fillStyle = it[1]; D.rr(ctx, lx2, ly - 6, 12, 12, 3); ctx.fill(); D.T(ctx, it[0], lx2 + 17, ly, {s:14, w:800, c:D.INK, a:"left"}); lx2 += w3 + 12; });
      var oy = ly + 22, ol2 = "pierre = " + grp(obj.value) + " × 100/56 ÷ " + V.fx(v.pr, 2) + " = " + grp(v.need) + " kg", fs = 14;
      while (fs > 12.5 && D.tw(ctx, ol2, fs, 800) > W - 48) fs -= 0.5;
      D.T(ctx, "objectif : " + grp(obj.value) + " kg de CaO", 24, oy, {s:14, w:800, c:D.BLUE, a:"left"});
      D.T(ctx, ol2, 24, oy + 19, {s:fs, w:800, c:D.BLUE, a:"left"});
      D.T(ctx, "à cet instant : " + grp(v.rem) + " + " + grp(v.solid) + " + " + grp(v.co2b) + " = " + grp(v.mi) + " kg", 24, oy + 38, {s:13, w:700, c:D.MUT, a:"left"});
      /* lectures */
      ro.set(0, S.fmt(v.mp, 1) + " kg"); ro.set(1, S.fmt(v.caoX, 1) + " kg"); ro.set(2, S.fmt(v.co2X, 1) + " kg"); ro.set(3, S.fmt(v.need, 0) + " kg");
      nt.set("Impuretés supposées inertes. 56 = M(CaO) ; 100 = M(CaCO₃) ; 44 = M(CO₂) en g/mol. m(CaCO₃) = " + V.fx(v.pr, 2) + " × " + S.fmt(v.mi, 0) + " = " + S.fmt(v.mp, 1) + " kg ; n(CaCO₃) = " + S.fmt(v.mp, 1) + " kg / 100 g/mol = " + S.fmt(v.mp / 100, 3) + " kmol, donc m(CaO) = " + S.fmt(v.mp / 100, 3) + " × 56 ≈ " + S.fmt(v.caoX, 1) + " kg et m(CO₂) ≈ " + S.fmt(v.co2X, 1) + " kg (masses arrondies au kg dans le bilan). « Pierre pour l'objectif » = m(CaO) × 100/56 ÷ pureté.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.b < 1) st.b = Math.min(1, st.b + dt / 6.5);
      else if (demo.on){ st.hold += dt; if (st.hold > 2.6){ st.hold = 0; st.di = (st.di + 1) % PUR.length; p.set(PUR[st.di]); st.b = 0; } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c06-fuite", ch:"c06", tag:"Sécurité",
  titre:"Neutraliser une fuite d'acide",
  resume:"Combien de base faut-il pour neutraliser un acide répandu ? Une quantité exacte, ni trop, ni trop peu : l'indicateur te le dit.",
  but:"Règle la base versée, en pourcentage de la quantité exacte, et suis la couleur de la flaque. La masse de base nécessaire se calcule en trois étapes : n(acide) → rapport des coefficients → masse.",
  aRetenir:"On neutralise quand n(H⁺ apportés) = n(H⁺ captés). Le calcul passe par les moles : n(base) = n(acide) × (rapport des coefficients). Les masses à utiliser sont différentes selon la base choisie.",
  piege:"Avec le bicarbonate (NaHCO₃), du CO₂ se dégage et mousse : on verse lentement. Un excès de base laisse une solution basique, elle aussi dangereuse. Dans la réalité, suivre les consignes de sécurité du laboratoire.",
  build:function(k, S){
    var c = k.canvas(340), P = S.draw.palette;
    var A = [["HCl",1,"HCl",36.5],["H2SO4",2,"H₂SO₄",98],["HNO3",1,"HNO₃",63]];
    var B = [["NaOH",1,"NaOH","Na",1,0],["Ca(OH)2",2,"Ca(OH)₂","Ca",2,0],["NaHCO3",1,"NaHCO₃","Na",1,1]];
    var a = k.select("Acide répandu", A.map(function(x, i){ return [i, x[2]]; }), 1);
    var b = k.select("Base de neutralisation", B.map(function(x, i){ return [i, x[2]]; }), 0);
    var m = k.slider("Masse d'acide pur répandu", 0.1, 20, 0.1, 4.9, "kg");
    var v = k.slider("Base versée (en % de la quantité exacte)", 0, 150, 5, 50, "%");
    var ro = k.readouts(["n(acide)", "Base nécessaire", "Base versée", "État"]);
    var nt = k.note("", "");
    var rd = C4.rnd(6), Bu = []; for (var i = 0; i < 14; i++) Bu.push([rd(), rd()]);
    function model(){
      var ac = A[+a.value], ba = B[+b.value], n = ac[1], mm = ba[1], g = C4.gcd(n, mm), xa = mm / g, yb = n / g;
      var nA = m.value * 1000 / ac[3], nB = nA * yb / xa, mB = nB * C4.M(ba[0]) / 1000;
      var salt = C4.salt(C4.CAT.filter(function(i){ return i.s === ba[3] && i.q === ba[4]; })[0], C4.AN.filter(function(i){ return i.s === (ac[0] === "HCl" ? "Cl" : ac[0] === "H2SO4" ? "SO4" : "NO3"); })[0]).f;
      return {ac:ac, ba:ba, n:n, xa:xa, yb:yb, nA:nA, nB:nB, mB:mB, salt:salt};
    }
    k.draw(function(){
      var d = model(), W = c.W, ctx = c.ctx;
      var target = d.mB * v.value / 100;
      var f = d.mB > 0 ? target / d.mB : 0, shown = f;
      var state = shown < 0.98 ? 0 : shown > 1.02 ? 2 : 1;
      C4.bg(c, 250);
      var eqs = (d.xa > 1 ? d.xa + " " : "") + C4.uni(d.ac[0]) + " + " + (d.yb > 1 ? d.yb + " " : "") + C4.uni(d.ba[0]) + " → " + C4.uni(d.salt) + " + " + d.xa * d.n + " H₂O" + (d.ba[5] ? " + " + d.xa * d.n + " CO₂" : "");
      S.draw.text(c, eqs, W / 2, 18, {size:W < 480 ? 13.5 : 16, color:P.ink, math:true});
      /* indicateur universel */
      var ix = W * 0.1, iw = W * 0.8, iy = 52, gr = ctx.createLinearGradient(ix, 0, ix + iw, 0);
      [[0, "#d8362a"], [.22, "#ee8a2c"], [.38, "#f2cf3a"], [.5, "#4cae5a"], [.68, "#2f86c9"], [.85, "#5b4bc4"], [1, "#7b2f9e"]].forEach(function(q){ gr.addColorStop(q[0], q[1]); });
      ctx.fillStyle = gr; S.draw.rrect(c, ix, iy, iw, 14, 7); ctx.fill();
      var pos = shown <= 1 ? .06 + .44 * Math.pow(shown, 1.6) : .5 + Math.min(.44, (shown - 1) * 1.1);
      var mx = ix + iw * pos; ctx.fillStyle = P.ink; ctx.beginPath(); ctx.moveTo(mx, iy + 16); ctx.lineTo(mx - 6, iy + 26); ctx.lineTo(mx + 6, iy + 26); ctx.closePath(); ctx.fill();
      C4.t(c, "acide", ix + 22, iy - 10, {size:11.5, color:P.red}); C4.t(c, "neutre", ix + iw * .5, iy - 10, {size:11.5, color:P.green}); C4.t(c, "basique", ix + iw - 24, iy - 10, {size:11.5, color:P.violet});
      var col = state === 0 ? C4.mix("#d8362a", "#4cae5a", Math.min(1, shown * .95)) : state === 1 ? "#4cae5a" : C4.mix("#2f86c9", "#7b2f9e", Math.min(1, (shown - 1) * 1.4));
      /* flaque */
      var rx = Math.min(W * 0.3, 54 + 62 * Math.sqrt(d.nA / 220)), fx = W * 0.3, fy = 234;
      ctx.save(); ctx.beginPath(); ctx.ellipse(fx, fy, rx, 20, 0, 0, 7); ctx.fillStyle = S.draw.tint(col.indexOf("#") === 0 ? col : "#4cae5a", .55); if (col.indexOf("rgb") === 0) ctx.fillStyle = col.replace("rgb", "rgba").replace(")", ",.6)"); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
      if (d.ba[5] && shown > 0 && shown < 1.3) for (var i = 0; i < 12; i++) S.draw.dot(c, fx - rx * .7 + Bu[i][0] * rx * 1.4, fy - 6 - ((Date.now() / 30 + i * 21) % 30) - Bu[i][1] * 8, 3 + Bu[i][1] * 2, "rgba(255,255,255,.9)");
      S.draw.label(c, state === 0 ? "milieu acide" : state === 1 ? "neutre" : "milieu basique", fx, fy + 32, {color:state === 1 ? P.green : state === 0 ? P.red : P.violet, size:13});
      /* panneau danger */
      ctx.fillStyle = P.amber; ctx.beginPath(); ctx.moveTo(fx, 112); ctx.lineTo(fx - 22, 150); ctx.lineTo(fx + 22, 150); ctx.closePath(); ctx.fill(); S.draw.text(c, "!", fx, 138, {size:18, color:"#fff"});
      /* seau de base qui verse */
      var tilt = (v.value > 0 ? 1 : 0) * 0.62, bx = W * 0.74, by = 138;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-tilt);
      ctx.beginPath(); ctx.moveTo(-34, -30); ctx.lineTo(34, -30); ctx.lineTo(26, 40); ctx.lineTo(-26, 40); ctx.closePath(); ctx.fillStyle = "#e6ecf3"; ctx.fill(); ctx.strokeStyle = "#6b7889"; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = P.acc; ctx.fillRect(-30, -10, 58, 14); ctx.restore();
      S.draw.text(c, C4.uni(d.ba[0]), bx, by + 5, {size:12.5, color:"#fff"});
      if (tilt > .1){ var th = -tilt, p0 = [bx + (-34) * Math.cos(th) - (-30) * Math.sin(th), by + (-34) * Math.sin(th) + (-30) * Math.cos(th)], p2 = [fx + rx * .45, fy - 4], p1 = [p0[0] - 30, p0[1] + 10]; ctx.save(); ctx.strokeStyle = S.draw.tint(P.acc, .7); ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); for (var t = 0; t <= 1; t += .05){ var q = C4.bez(p0, p1, p2, t); t ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); }
      /* barres de moles */
      var nHb = d.nA * d.n, nOH = shown * nHb;
      C4.t(c, "H⁺ à neutraliser", 12, 290, {align:"left", size:11.5, color:P.red}); C4.t(c, "OH⁻ / base versée", 12, 310, {align:"left", size:11.5, color:P.acc});
      ctx.fillStyle = "#e4e9f0"; ctx.fillRect(W * .46, 285, W * .5, 10); ctx.fillRect(W * .46, 305, W * .5, 10);
      ctx.fillStyle = P.red; ctx.fillRect(W * .46, 285, W * .5 * Math.max(0, 1 - Math.min(1, shown)), 10); ctx.fillStyle = state === 2 ? P.violet : P.acc; ctx.fillRect(W * .46, 305, W * .5 * Math.min(1, shown), 10);
      var mDone = d.mB * shown;
      ro.set(0, S.fmt(d.nA, 1) + " mol"); ro.set(1, S.fmt(d.mB, 2) + " kg"); ro.set(2, S.fmt(mDone, 2) + " kg"); ro.set(3, ["acide restant", "neutralisé", "base en excès"][state]);
      nt.set(state === 1 ? "✅ Neutralisation exacte : tout l'acide a réagi, il ne reste ni acide ni base." : state === 0 ? "Il reste " + S.fmt(d.nA * (1 - f), 1) + " mol d'acide non neutralisé." : "Excès de base : " + S.fmt(d.nB * (f - 1), 1) + " mol de base en trop. Mieux vaut doser que verser trop.", state === 1 ? "ok" : "warn");
    });
    k.loop(function(){ if (!B_anim()) return; k.redraw(); }).play();
    function B_anim(){ return b.value === "2"; }
  }
});
