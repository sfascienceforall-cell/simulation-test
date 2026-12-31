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
/* Chimie 4e · chapitre 8 · Concentration, dilution */
SFA.sim({
  id:"c4-c08-preparation", ch:"c08", tag:"Classique",
  titre:"Préparer une solution dans une fiole jaugée",
  resume:"Pèse un soluté, dissous-le, complète jusqu'au trait : la concentration se déduit de n et du volume de la fiole.",
  but:"Choisis un soluté, une masse et une fiole jaugée, puis lance la préparation : pesée, dissolution, ajustage au trait. Défi : calcule la masse pour obtenir la concentration visée.",
  aRetenir:"c = n / V avec n = m / M et V le volume de la solution (celui de la fiole). Concentration massique c_m = m / V = c · M.",
  piege:"Le volume de la fiole est le volume de la solution, pas celui de l'eau versée : on dissout dans un peu d'eau, puis on complète jusqu'au trait de jauge. Pense aussi à convertir les mL en L.",
  build:function(k, S){
    var c = k.canvas(360), P = S.draw.palette;
    var SO = {NaCl:["NaCl",58.5,"sel de cuisine",null,360], CuSO4:["CuSO4.5H2O",249.5,"sulfate de cuivre hydraté",[30,110,210],320], KMnO4:["KMnO4",158,"permanganate de potassium",[130,20,160],64], glu:["C6H12O6",180,"glucose",null,900]};
    var st = {defi:false, goal:null, checked:true, score:0, n:0};
    function hex(a){ return "#" + a.map(function(v){ return ("0" + v.toString(16)).slice(-2); }).join(""); }
    var so = k.select("Soluté", Object.keys(SO).map(function(x){ return [x, SO[x][2]]; }), "CuSO4", function(){ st.checked = !st.defi; });
    var m = k.slider("Masse de soluté pesée", 0.1, 20, 0.05, 6.2, "g", function(){ if (st.defi){ st.checked = false; an.stop(); } });
    var fi = k.seg("Fiole jaugée", [[50,"50 mL"],[100,"100 mL"],[250,"250 mL"],[500,"500 mL"],[1000,"1 L"]], 250, function(){ if (st.defi){ st.checked = false; } });
    var ro = k.readouts(["n", "c (mol/L)", "c_m (g/L)"]);
    var nt = k.note("", "");
    var an = C4.anim(k, 5.5, function(){ st.checked = true; });
    k.button("▶ Préparer la solution", function(){ an.go(); if (st.defi) st.checked = false; }, true);
    k.button("🎯 Défi : concentration visée", function(){
      var keys = Object.keys(SO), t = 0, kk, V, cc, mm;
      do { kk = keys[Math.floor(Math.random() * 4)]; V = [100, 250, 500][Math.floor(Math.random() * 3)]; cc = [0.02, 0.05, 0.1, 0.2][Math.floor(Math.random() * 4)]; mm = cc * V / 1000 * SO[kk][1]; t++; } while ((mm < 0.3 || mm > 19 || (kk === "KMnO4" && cc > .05)) && t < 60);
      so.set(kk); fi.set(V); st.goal = {c:cc, V:V, m:mm, k:kk}; st.defi = true; st.checked = false; st.n++; m.set(1); an.stop();
    });
    k.button("Mode libre", function(){ st.defi = false; st.checked = true; });
    k.draw(function(){
      var s = SO[so.value], Mm = s[1], V = +fi.value / 1000, n = m.value / Mm, cm = n / V, cg = m.value / V, W = c.W, ctx = c.ctx, p = an.p, ph = C4.ph;
      C4.bg(c, 258);
      var ref = so.value === "KMnO4" ? 0.015 : 0.18, al = Math.min(.8, .1 + cm / ref * .7);
      var col = s[3] ? hex(s[3]) : "#9cc7e8", inten = s[3] ? al : .28;
      /* balance */
      var bx = 64, by = 150;
      ctx.fillStyle = "#c9d2de"; S.draw.rrect(c, bx - 54, by + 40, 108, 46, 10); ctx.fill(); ctx.fillStyle = "#dfe5ed"; S.draw.rrect(c, bx - 54, by + 40, 108, 14, 8); ctx.fill();
      ctx.fillStyle = "#aab4c1"; ctx.beginPath(); ctx.ellipse(bx, by + 38, 46, 9, 0, 0, 7); ctx.fill();
      var mShown = m.value * (p >= 1 ? 1 : ph(p, 0, .25)) * (p >= 1 ? 1 : 1);
      var moved = ph(p, .25, .45), pile = (1 - moved) * (p >= 1 ? 0 : 1);
      if (p < 1 || true){ var amt = p >= 1 ? .6 : (p < .25 ? ph(p, 0, .25) : 1 - moved); ctx.fillStyle = s[3] ? hex(s[3]) : "#f2f4f7"; ctx.strokeStyle = "#9aa5b4"; if (amt > .02){ ctx.beginPath(); ctx.ellipse(bx, by + 30, 8 + 16 * amt, 3 + 11 * amt, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
      S.draw.display(c, S.fmt(p >= 1 ? m.value : mShown * (1 - moved), 2) + " g", bx, by + 66, {w:90, h:38, size:15});
      C4.t(c, "balance", bx, by + 100, {size:12, color:P.grey, weight:700});
      var stp = p >= 1 ? -1 : p < .45 ? 0 : p < .72 ? 1 : 2;
      ["1  Peser le soluté", "2  Dissoudre dans un peu d'eau", "3  Compléter jusqu'au trait"].forEach(function(t, i){ S.draw.label(c, t, 12, 22 + i * 28, {align:"left", size:12, color:stp === i ? P.amber : P.grey, fill:stp === i ? "rgba(194,106,12,.16)" : "rgba(255,255,255,.7)"}); });
      /* fiole jaugée */
      var fh = 120 + 70 * (Math.log10(+fi.value / 50) / Math.log10(20)), fx = W * 0.62, fy = 250 - fh;
      var full = .8528, lvl = p >= 1 ? full : (p < .45 ? 0 : p < .72 ? .3 * ph(p, .45, .6) : .3 + (full - .3) * ph(p, .72, 1));
      var dis = p >= 1 ? 1 : ph(p, .5, .75);
      var info = C4.volflask(c, fx, fy, fh, lvl, col, {alpha:inten * (p >= 1 ? 1 : .15 + .85 * dis)});
      if (p < 1 && p > .3 && p < .5){ var tt = ph(p, .3, .5); ctx.fillStyle = s[3] ? hex(s[3]) : "#e7ebf0"; for (var q = 0; q < 6; q++){ var pt = C4.bez([bx, by + 22], [(bx + fx) / 2, fy - 50], [fx + (q - 3) * 2, fy + 8], Math.min(1, tt * 1.1 - q * .02)); ctx.beginPath(); ctx.arc(pt[0], pt[1], 2.6, 0, 7); ctx.fill(); } }
      if (p >= .72 && p < 1){ S.draw.line(c, fx + 36, fy - 20, fx + 6, fy + 2, "#7fb4de", 4); ctx.fillStyle = "#cfe3f3"; S.draw.rrect(c, fx + 34, fy - 36, 40, 22, 6); ctx.fill(); C4.t(c, "eau", fx + 54, fy - 25, {size:11.5, color:P.blue}); }
      C4.t(c, "trait de jauge", fx + info.neck / 2 + 12, info.trait, {align:"left", size:11.5, color:P.red, weight:700});
      S.draw.text(c, S.fmt(V * 1000, 0) + " mL", fx, 270, {size:14, color:P.ink});
      /* calcul */
      var cy0 = 292;
      C4.t(c, "n = m / M = " + S.fmt(m.value, 2) + " / " + S.fmt(Mm, 1) + " = " + S.fmt(n, 4) + " mol", 12, cy0, {align:"left", size:13, color:P.ink});
      var showC = !st.defi || st.checked;
      C4.t(c, showC ? "c = n / V = " + S.fmt(n, 4) + " / " + S.fmt(V, 3) + " = " + S.fmt(cm, 3) + " mol/L" : "c = n / V = ? (lance « Préparer » pour vérifier)", 12, cy0 + 24, {align:"left", size:13.5, color:P.acc});
      C4.t(c, C4.uni(s[0].replace(".", "·")) + "   ·   M = " + S.fmt(Mm, 1) + " g/mol", 12, cy0 + 46, {align:"left", size:12, color:P.grey});
      ro.set(0, S.fmt(n, 4) + " mol"); ro.set(1, showC ? S.fmt(cm, 3) + " mol/L" : "?"); ro.set(2, showC ? S.fmt(cg, 1) + " g/L" : "?");
      if (st.defi && st.goal){
        var g = st.goal;
        if (!st.checked) nt.set("🎯 Défi : prépare <b>" + S.fmt(g.V, 0) + " mL</b> de solution de " + SO[g.k][2] + " à <b>" + S.fmt(g.c, 3) + " mol/L</b>. Calcule n = c · V puis m = n · M (M = " + S.fmt(SO[g.k][1], 1) + " g/mol), règle la masse, puis lance la préparation.", "");
        else { var ok = Math.abs(cm - g.c) <= 0.04 * g.c; nt.set(ok ? "✅ c = " + S.fmt(cm, 3) + " mol/L : c'est la concentration visée (" + S.fmt(g.c, 3) + " mol/L). La masse exacte était " + S.fmt(g.m, 2) + " g." : "c = " + S.fmt(cm, 3) + " mol/L, la cible est " + S.fmt(g.c, 3) + " mol/L : " + (cm < g.c ? "trop dilué, pèse plus de soluté." : "trop concentré, pèse moins de soluté.") + " (m attendue ≈ " + S.fmt(g.m, 2) + " g)", ok ? "ok" : "warn"); }
      } else nt.set(cg > s[4] ? "Au-delà de la solubilité (≈ " + s[4] + " g/L à 20 °C) : tout le soluté ne se dissoudrait pas." : "Solubilité approximative à 20 °C : ≈ " + s[4] + " g/L ; tu es en dessous, tout se dissout.", cg > s[4] ? "warn" : "");
    });
  }
});

SFA.sim({
  id:"c4-c08-dilution", ch:"c08", tag:"Animation",
  titre:"Diluer : la quantité de soluté ne change pas",
  resume:"Prélève un volume de solution mère et complète : la solution fille est plus pâle, mais contient les mêmes particules.",
  but:"Règle la concentration de la mère, celle de la fille et le volume voulu, puis clique sur « Diluer » : la pipette prélève V₁, les particules rouges passent dans la fiole, on complète au trait. Compte-les : elles ne changent pas !",
  aRetenir:"n(mère prélevée) = n(fille) : c₁ · V₁ = c₂ · V₂. Facteur de dilution F = c₁ / c₂ = V₂ / V₁. Concentration divisée par F, mêmes particules, volume multiplié par F.",
  piege:"Il faut compléter jusqu'au trait de jauge, pas ajouter V₂ d'eau : V₂ est le volume total de la solution fille.",
  build:function(k, S){
    var c = k.canvas(380), P = S.draw.palette;
    var c1 = k.slider("c₁ (solution mère)", 1, 5, 0.5, 2, "mol/L");
    var c2 = k.slider("c₂ (solution fille voulue)", 0.05, 1, 0.05, 0.2, "mol/L");
    var v2 = k.slider("V₂ (volume de fille)", 50, 1000, 50, 250, "mL");
    var ro = k.readouts(["V₁ à prélever", "Facteur F", "n transféré"]);
    var nt = k.note("", "");
    var an = C4.anim(k, 6.5);
    k.button("▶ Diluer", function(){ if (c2.value < c1.value) an.go(); }, true); k.button("↺ Remettre", function(){ an.stop(); });
    var rnd = C4.rnd(5), J = []; for (var i = 0; i < 160; i++) J.push([rnd(), rnd()]);
    var DOT = 1 / 8;
    function rgba(a){ return "rgba(47,127,209," + a + ")"; }
    k.draw(function(){
      var C1 = c1.value, C2 = c2.value, V2 = v2.value, V1 = C2 * V2 / C1, F = C1 / C2, n = C2 * V2 / 1000, W = c.W, ctx = c.ctx, p = an.p, ph = C4.ph, ok = C2 < C1;
      C4.bg(c, 330);
      var K = Math.max(1, Math.round(n * 1000 * DOT));
      var mw = Math.min(100, W * .26), mx = 14, my = 190, mh = 130, mcx = mx + mw / 2;
      var fcx = W - Math.min(80, W * .2) - 6, fy = 150, fh = 175;
      /* bécher mère */
      var nMd = Math.min(90, Math.round(C1 * 100 * DOT)), mLvl = .8 - (p < 1 ? .06 * ph(p, .1, .25) * (1 - ph(p, .5, .6)) : 0);
      C4.beaker2(c, mx, my, mw, mh, mLvl, "#2f7fd1", {alpha:.12 + .5 * C1 / 5, ticks:0});
      for (var i = 0; i < nMd; i++) S.draw.dot(c, mx + 8 + J[i][0] * (mw - 16), my + mh * (1 - mLvl) + 8 + J[i][1] * (mh * mLvl - 16), 2.2, "rgba(31,75,158,.7)");
      S.draw.text(c, "mère", mcx, my + mh + 18, {size:13, color:P.ink}); C4.t(c, S.fmt(C1, 1) + " mol/L", mcx, my + mh + 36, {size:12.5, color:P.acc});
      /* pipette : position selon la phase */
      var ptx, pty, fill = 0;
      var down = ph(p, 0, .15), up = ph(p, .15, .3), move = ph(p, .32, .5), out = ph(p, .5, .62), back = ph(p, .64, .72);
      if (p >= 1){ ptx = W * .5; pty = 40; fill = 0; }
      else {
        ptx = mcx + (fcx - mcx) * move; if (p > .64) ptx = fcx + (W * .5 - fcx) * back;
        pty = p < .15 ? 20 + 84 * down : p < .3 ? 104 - 84 * up : 20; fill = p < .3 ? up : (p < .5 ? 1 : 1 - out);
      }
      var pw = 13, ph0 = 130, py0 = pty + 24;
      var pipePath = function(cx){ return function(cc){ cc.beginPath(); cc.moveTo(cx - pw / 2 - 2, py0); cc.lineTo(cx - pw / 2, py0 + 2); cc.lineTo(cx - pw / 2, py0 + ph0 - 14); cc.lineTo(cx, py0 + ph0 + 8); cc.lineTo(cx + pw / 2, py0 + ph0 - 14); cc.lineTo(cx + pw / 2, py0 + 2); cc.lineTo(cx + pw / 2 + 2, py0); cc.closePath(); }; };
      C4.vessel(c, pipePath(ptx), {x:ptx - pw / 2, y:py0, w:pw, h:ph0 + 8}, .62 * fill, "#2f7fd1", {alpha:.12 + .5 * C1 / 5, shine:false});
      var kd = Math.min(8, Math.max(2, Math.round(K * .6)));
      if (fill > .05) for (i = 0; i < Math.min(K, 9); i++) S.draw.dot(c, ptx - 2 + (J[i][0] - .5) * 7, py0 + ph0 - 6 - fill * 62 * (.15 + J[i][1] * .8), 2.5, P.red);
      C4.t(c, "pipette " + S.fmt(V1, V1 < 10 ? 2 : 1) + " mL", ptx + 12, py0 + 36, {align:"left", size:12, color:P.red});
      /* fiole fille */
      var full = .8528, lvl = p >= 1 ? full : p < .5 ? 0 : p < .64 ? .1 * out : .1 + (full - .1) * ph(p, .7, 1);
      var fcol = "#2f7fd1", fal = .16 + .5 * C2 / 5;
      var info = C4.volflask(c, fcx, fy, fh, lvl, fcol, {alpha:p >= 1 ? fal : (p < .7 ? .12 + .5 * C1 / 5 : C4.lerp(.12 + .5 * C1 / 5, fal, ph(p, .7, 1)))});
      var shownK = (p >= 1 || p > .5) ? K : 0, sp = p >= 1 ? 1 : ph(p, .7, 1);
      for (i = 0; i < shownK; i++){
        var R = info.bulbR * .82, ang = J[i + 40][0] * 6.283, rr = Math.sqrt(J[i + 40][1]) * R, tx = fcx + Math.cos(ang) * rr, ty = info.bulbY + Math.sin(ang) * rr;
        var bx = fcx + (J[i + 40][0] - .5) * info.bulbR * .7, by = info.bulbY + info.bulbR * .72 - J[i + 40][1] * 10;
        var xx = C4.lerp(bx, tx, sp), yy = C4.lerp(by, ty, sp); if (p < .5) continue;
        S.draw.dot(c, xx, yy, 2.5, P.red);
      }
      S.draw.text(c, "fille", fcx, fy + fh + 18, {size:13, color:P.ink}); C4.t(c, S.fmt(C2, 2) + " mol/L · " + S.fmt(V2, 0) + " mL", fcx, fy + fh + 36, {size:12.5, color:P.acc});
      /* compte de particules */
      S.draw.label(c, "● " + K + " particules transférées (rouges)", W / 2, 16, {color:P.red, size:12.5});
      if (p >= 1 && ok) C4.t(c, "mêmes " + K + " ●, volume × " + S.fmt(F, 1), W / 2, 36, {size:12, color:P.grey, weight:700});
      if (!ok) S.draw.label(c, "c₂ doit être plus petite que c₁", W / 2, 60, {color:P.red, size:13});
      ro.set(0, S.fmt(V1, 2) + " mL"); ro.set(1, S.fmt(F, 1)); ro.set(2, S.fmt(n * 1000, 1) + " mmol");
      nt.set(C2 >= C1 ? "c₂ ≥ c₁ : ce n'est pas une dilution (on ne peut pas diluer pour concentrer)." : V1 > V2 ? "Volume à prélever supérieur à V₂ : impossible." : "Prélève " + S.fmt(V1, 2) + " mL de mère, place-les dans une fiole de " + S.fmt(V2, 0) + " mL et complète jusqu'au trait avec de l'eau. Il y a " + S.fmt(F, 1) + " fois moins de particules par litre. (1 point rouge = 8 mmol, dessin qualitatif.)", C2 >= C1 ? "warn" : "");
    });
  }
});

SFA.sim({
  id:"c4-c08-teinte", ch:"c08", tag:"Étalonnage",
  titre:"Échelle de teinte : trouver une concentration inconnue",
  resume:"Une solution bleue de concentration cachée : compare sa couleur et son absorbance à celles d'une gamme étalon.",
  but:"Observe la gamme étalon et l'absorbance de l'inconnue. Déplace le curseur sur la droite d'étalonnage pour lire sa concentration, puis vérifie.",
  aRetenir:"Dans le domaine de linéarité, l'absorbance est proportionnelle à la concentration : A = k · c (loi de Beer-Lambert). On lit c sur la droite d'étalonnage à l'absorbance mesurée.",
  piege:"Modèle simplifié (A = 10 L/mol × c pour 1 cm de cuve) : au-delà de A ≈ 1, la proportionnalité n'est plus fiable, il vaut mieux diluer l'échantillon.",
  build:function(k, S){
    var c = k.canvas(330), K = 10, st = {cx:0.05, rev:false};
    var cl = k.slider("Concentration lue sur la droite", 0, 0.12, 0.001, 0.05, "mol/L");
    var ro = k.readouts(["A de l'inconnue", "A à la valeur lue", "c lue"]);
    var nt = k.note("Place le curseur pour que l'absorbance de la droite égale celle de l'inconnue.", "");
    k.button("Révéler", function(){ st.rev = true; }, true); k.button("Nouvelle inconnue", function(){ st.cx = Math.round((0.012 + Math.random() * 0.08) * 1000) / 1000; st.rev = false; cl.set(0.05); });
    st.cx = 0.047;
    function colr(A){ var f = Math.min(1, A / 1.2); return "rgb(" + Math.round(255 - f * 215) + "," + Math.round(255 - f * 125) + "," + Math.round(255 - f * 40) + ")"; }
    k.draw(function(){
      var Ax = K * st.cx, cc = cl.value, Ac = K * cc;
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx, ref = [0, 0.02, 0.04, 0.06, 0.08, 0.10], tw = (W - 40) / 7;
      ref.concat([null]).forEach(function(v, i){
        var x = 14 + i * (tw + 2), A = v === null ? Ax : K * v;
        ctx.fillStyle = colr(A); ctx.fillRect(x, 30, tw - 8, 70); ctx.strokeStyle = v === null ? "#c0321d" : "#5f6b7a"; ctx.lineWidth = v === null ? 3 : 2; ctx.strokeRect(x, 30, tw - 8, 70);
        C4.label(c, v === null ? "?" : S.fmt(v, 2), x + (tw - 8) / 2, 114, v === null ? "#c0321d" : "#2c3a4e", 12);
      });
      C4.label(c, "gamme étalon (mol/L) et solution inconnue", W / 2, 14, "#5f6b7a", 12);
      var g = {x0:0, x1:0.12, y0:0, y1:1.2}, L = 48, R = W - 16, T = 140, B = 300;
      var X = function(x){ return L + x / g.x1 * (R - L); }, Y = function(y){ return B - y / g.y1 * (B - T); };
      ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke();
      for (var a = 0; a <= 1.2; a += 0.2){ C4.label(c, S.fmt(a, 1), L - 5, Y(a), "#5f6b7a", 11, "right"); }
      for (var q = 0; q <= 0.12; q += 0.02){ C4.label(c, S.fmt(q, 2), X(q), B + 12, "#5f6b7a", 11); }
      C4.label(c, "c (mol/L)", R, B + 26, "#2c3a4e", 12, "right"); C4.label(c, "A", L + 6, T - 8, "#2c3a4e", 12, "left");
      S.draw.line(c, X(0), Y(0), X(0.12), Y(1.2), "#1f4b9e", 2.5);
      ref.forEach(function(v){ S.draw.dot(c, X(v), Y(K * v), 5, "#1f4b9e"); });
      S.draw.line(c, L, Y(Ax), R, Y(Ax), "#c0321d", 1.5, [5, 4]); C4.tag(c, "A inconnue = " + S.fmt(Ax, 3), R, Y(Ax) - 10, "#c0321d", 12, "right");
      S.draw.line(c, X(cc), B, X(cc), Y(Ac), "#24775a", 2); S.draw.dot(c, X(cc), Y(Ac), 6, "#24775a");
      ro.set(0, S.fmt(Ax, 3)); ro.set(1, S.fmt(Ac, 3)); ro.set(2, S.fmt(cc, 3) + " mol/L");
      if (st.rev) nt.set("Concentration réelle : " + S.fmt(st.cx, 3) + " mol/L. Ton résultat : " + S.fmt(cc, 3) + " mol/L (écart " + S.fmt(Math.abs(cc - st.cx) / st.cx * 100, 1) + " %).", Math.abs(cc - st.cx) / st.cx < 0.05 ? "ok" : "warn");
      else nt.set(Ax > 1 ? "Absorbance trop élevée (> 1) : dilue l'échantillon avant de mesurer." : "Place le curseur vert pour que A(curseur) = A(inconnue), puis clique sur « Révéler ».", Ax > 1 ? "warn" : "");
    });
  }
});

/* <v8 c4-c08-mer> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un litre d'eau de mer dans un cristallisoir, sur une balance, sous une lampe chauffante ; 1 point = 1 g de sel dissous, 1 cube = 1 g de sel solide */
/* m : g de sel pour 1 L (valeurs usuelles arrondies) ; rho : masse de 1 L en g ; sat : concentration maximale en g/L (NaCl à 20 °C, environ 320 g par litre de solution) */
var MERS = [
  {n: "Baltique", de: "de Baltique", m: 8, rho: 1005},
  {n: "Océan", de: "d'océan", m: 35, rho: 1025},
  {n: "Méditerranée", de: "de Méditerranée", m: 38, rho: 1028},
  {n: "Rouge", de: "de mer Rouge", m: 40, rho: 1029},
  {n: "Morte", de: "de mer Morte", m: 340, rho: 1240}], NMX = 340, SAT = 320, EAU = "#3f8fc4", SEL = "#1a5fa8";
/* état physique pour une part f d'eau évaporée (0 à 1) */
function etat(q, f){ var w = q.rho - q.m, e = w * f, dead = q.m > SAT, V, d, s = dead ? q.m : SAT, vs = q.m / s * 1000;
  if (dead){ V = 1000 * (1 - f); d = q.m * (1 - f); }                      /* déjà saturée : elle dépose dès le début, à concentration constante */
  else { V = 1000 - e; d = q.m; if (V < vs){ var ws = w - (1000 - vs); V = vs * (w - e) / ws; d = s * V / 1000; } }
  return {w: w, e: e, V: V, d: d, dep: q.m - d, c: V > 0.5 ? d / V * 1000 : null, M: q.rho - e, sat: dead || q.m - d >= 0.5, sec: f >= 0.9995, fs: dead ? 0 : (1000 - vs) / w, s: s}; }
SFA.sim({
  id: "c4-c08-mer", ch: "c08", tag: "Évaporation",
  titre: "Évaporer un litre d'eau de mer : combien de sel ?",
  resume: "L'eau s'évapore, le sel reste : la concentration monte jusqu'à la saturation, puis le sel cristallise. On compare cinq mers, de la Baltique à la mer Morte.",
  but: "Un litre d'eau de mer dans un cristallisoir, sur une balance, sous une lampe chauffante. Glisse la poignée du niveau pour évaporer l'eau, ou clique une mer en bas pour recommencer avec elle. Un point = 1 g de sel dissous ; un cube = 1 g de sel déposé.",
  aRetenir: "Concentration en masse : c<sub>m</sub> = m / V. Quand l'eau s'évapore, la masse de sel dissous ne change pas et V diminue, donc c<sub>m</sub> augmente. Quand elle atteint sa valeur maximale (environ 320 g par litre de solution pour le sel de cuisine à 20 °C), le sel en trop cristallise.",
  piege: "L'eau s'évapore, pas le sel : la concentration change, la masse totale de sel non. Et ne confonds pas « 320 g par litre de solution » avec « 360 g par litre d'eau » : c'est la même limite, mais 1 L d'eau salée à saturation contient moins de 1 L d'eau.",
  build: function(k, S){
    var c = k.canvas(600, {studio: true}), V = D.view(c, 600), tick = D.clock(), G = {}, TF = 28, st = {i: 1, f: 0, T: 0, wake: 5, drag: false, run: false, tub: [0, 0, 0, 0, 0], chaud: 0};
    var se = k.select("Eau prélevée : 1 litre", MERS.map(function(q, i){ return [i, (i === 1 ? "océan" : "mer " + q.n) + " (≈ " + q.m + " g/L)"]; }), 1, function(v){ choisir(+v, false); });
    var sl = k.slider("Part de l'eau évaporée", 0, 100, 1, 0, "%", function(v){ stop(); st.run = false; st.f = v / 100; });
    k.button("Évaporer", function(){ stop(); if (st.f >= 0.999) st.f = 0; st.run = true; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Volume de solution", "Concentration c", "Sel dissous", "Sel déposé"]), nt = D.note(k);
    /* points et cubes : places tirées une fois pour toutes */
    function hs(i, j){ var v = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return v - Math.floor(v); }
    var PT = []; for (var z = 0; z < NMX; z++) PT.push([Math.sqrt((0.3 + z * 0.8191725) % 1) * 0.93, ((0.5 + z * 0.6710436) % 1) * 6.2832, 0.04 + 0.9 * ((0.7 + z * 0.5497005) % 1), hs(z, 4) * 6.28]);
    function stop(){ if (demo.on){ demo.stop(); st.f = Math.round(st.f * 100) / 100; } for (var i = 0; i < 5; i++) st.tub[i] = 1; se.set(st.i); sl.set(Math.round(st.f * 100)); }
    function start(){ drive(0); }
    function choisir(i, lance){ stop(); st.i = i; se.set(i); st.f = 0; st.run = lance; sl.set(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    var E = [[1, 1.0, 8.9, 9.4], [0, 13.3, 14.6, 14.9], [2, 14.9, 16.2, 16.5], [3, 16.5, 17.8, 18.1], [4, 18.3, 23.0, 23.4]];
    function drive(t){ var i, a = E[0]; E.forEach(function(z){ if (t >= z[1] - (z[0] === 1 ? 9 : z[0] === 4 ? 0.2 : 0.0)) a = z; }); st.i = a[0]; var u = D.u(t, a[1] + (a[0] === 4 ? 1.1 : 0), a[2]);
      if (a[0] === 1){ var fs = etat(MERS[1], 0).fs; st.f = t < 6.3 ? fs * Math.pow(D.u(t, 1, 6.3), 1.02) : fs + (1 - fs) * D.u(t, 7.0, 8.9); } else st.f = u;
      for (i = 0; i < 5; i++) st.tub[i] = 0; E.forEach(function(z){ st.tub[z[0]] = D.ease(D.u(t, z[2] + 0.02, z[3] + 0.3)); }); st.run = false; sl.set(Math.round(st.f * 100)); se.set(st.i); }
    function titre(t){ var n = MERS[st.i].n; return D.titre(t, [[0, "Combien de sel dans la mer ?", ["on évapore 1 L d'océan, on pèse ce qui reste", "on évapore 1 L d'océan"]],
        [1.6, "L'eau s'en va, le sel reste", ["autant de points dans moins d'eau : la concentration monte", "même sel, moins d'eau : c augmente", "la concentration augmente"]],
        [6.3, [["Saturée : le sel cristallise", D.OTX]], ["c a atteint sa valeur maximale, environ 320 g/L", "c est maximale : environ 320 g/L"]],
        [8.9, [["1 L d'océan : ≈ 35 g de sel", SEL]], ["sa concentration en masse au départ : c ≈ 35 g/L", "au départ : c ≈ 35 g/L"]],
        [13.3, "Et les autres mers ?", ["même manipulation, avec 1 L " + MERS[st.i === 1 ? 0 : st.i].de, "1 L " + MERS[st.i === 1 ? 0 : st.i].de]],
        [18.1, "Et la mer Morte ?", ["déjà saturée : le sel se dépose dès le début", "déjà saturée : dépôt immédiat"]],
        [23.0, [["Mer Morte : ≈ 340 g par litre", D.RED]], ["presque dix fois plus que l'océan", "presque 10 fois l'océan"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = G.hd && Math.hypot(p.x - G.hd[0], p.y - G.hd[1]) < 24 || D.inBox(G.cuve, p, 4), g = -1; if (type !== "move") st.wake = 5; (G.tb || []).forEach(function(b, j){ if (D.inBox(b, p)) g = j; });
      if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : g >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ stop(); st.run = false; st.drag = true; st.dy = Math.hypot(p.x - G.hd[0], p.y - G.hd[1]) < 24 ? p.y - G.hd[1] : 0; } else if (g >= 0) choisir(g, true); }
      if (st.drag && (type === "drag" || type === "down" && st.dy === 0)){ st.f = D.clamp((p.y - st.dy - G.y1) / (G.yb - G.y1), 0, 1); st.f = Math.round(st.f * 100) / 100; sl.set(Math.round(st.f * 100)); }
      if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    function cube(ctx, x, y, a, P){ var b = a * 0.5, h = a * 0.52; ctx.fillStyle = P[0]; ctx.beginPath(); ctx.moveTo(x, y - h - b); ctx.lineTo(x + a * 0.87, y - h); ctx.lineTo(x, y - h + b); ctx.lineTo(x - a * 0.87, y - h); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P[1]; ctx.beginPath(); ctx.moveTo(x - a * 0.87, y - h); ctx.lineTo(x, y - h + b); ctx.lineTo(x, y + h); ctx.lineTo(x - a * 0.87, y + h - b); ctx.closePath(); ctx.fill();
      ctx.fillStyle = P[2]; ctx.beginPath(); ctx.moveTo(x + a * 0.87, y - h); ctx.lineTo(x, y - h + b); ctx.lineTo(x, y + h); ctx.lineTo(x + a * 0.87, y + h - b); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = P[3]; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(x, y - h - b); ctx.lineTo(x + a * 0.87, y - h); ctx.lineTo(x + a * 0.87, y + h - b); ctx.lineTo(x, y + h); ctx.lineTo(x - a * 0.87, y + h - b); ctx.lineTo(x - a * 0.87, y - h); ctx.closePath(); ctx.stroke(); }
    function ell(ctx, x, y, a, b){ ctx.beginPath(); ctx.ellipse(x, y, a, b, 0, 0, 6.2832); }
    function lampe(ctx, x, y, w, al, dk){ D.raw(ctx, function(){
        var g = D.lin(ctx, 0, y + 20, 0, y + 118, [[0, "rgba(255,150,60," + 0.34 * al + ")"], [1, "rgba(255,150,60,0)"]]); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w * 0.42, y + 24); ctx.lineTo(x + w * 0.42, y + 24); ctx.lineTo(x + w * 0.86, y + 118); ctx.lineTo(x - w * 0.86, y + 118); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(x - 15, y - 12); ctx.lineTo(x + 15, y - 12); ctx.bezierCurveTo(x + 20, y + 4, x + w * 0.42, y + 8, x + w * 0.46, y + 24); ctx.lineTo(x - w * 0.46, y + 24); ctx.bezierCurveTo(x - w * 0.42, y + 8, x - 20, y + 4, x - 15, y - 12); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - w * 0.46, 0, x + w * 0.46, 0, dk ? [[0, "#2c3a52"], [0.35, "#71839f"], [1, "#263348"]] : [[0, "#77859a"], [0.32, "#eef2f7"], [0.6, "#b9c4d2"], [1, "#66748a"]]); ctx.fill();
        ell(ctx, x, y + 24, w * 0.46, 6); ctx.fillStyle = D.lin(ctx, x - w * 0.4, 0, x + w * 0.4, 0, [[0, "#8c3a14"], [0.5, D.mix("#a8501e", "#ffc27a", al)], [1, "#8c3a14"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8fa1bd" : "#5b687b"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = dk ? "#52637f" : "#5b687b"; D.rr(ctx, x - 17, y - 22, 34, 11, 3); ctx.fill(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), q = MERS[st.i], s = etat(q, st.f), on = demo.on, t = demo.t, i;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (s.sec) D.head(ctx, W, [["1 L " + q.de + " : ≈ " + q.m + " g de sel", st.i === 4 ? D.RED : SEL]], ["toute l'eau est partie ; au départ, c ≈ " + q.m + " g/L", "au départ, c ≈ " + q.m + " g/L"]);
      else if (st.f < 0.005) D.head(ctx, W, [["1 L " + q.de + " : c ≈ " + q.m + " g/L"]], st.i === 4 ? ["déjà saturée : glisse le niveau, le sel se dépose aussitôt", "déjà saturée : glisse le niveau"] : ["glisse le niveau vers le bas : l'eau s'évapore", "glisse le niveau vers le bas"]);
      else if (s.sat) D.head(ctx, W, [["Saturée : le sel cristallise", D.OTX]], ["≈ " + D.fx(s.dep, 0) + " g déposés, ≈ " + D.fx(q.m - Math.round(s.dep), 0) + " g encore dissous dans " + D.fx(s.V, 0) + " mL", "déposé ≈ " + D.fx(s.dep, 0) + " g, dissous ≈ " + D.fx(q.m - Math.round(s.dep), 0) + " g"]);
      else D.head(ctx, W, [["c = m / V ≈ " + D.fx(s.c, 0) + " g/L"]], ["toujours ≈ " + q.m + " g de sel, mais dans " + D.fx(s.V, 0) + " mL", "≈ " + q.m + " g de sel dans " + D.fx(s.V, 0) + " mL"]);
      /* ---- la manipulation ---- */
      var y0 = 90, hc = 330; D.card(ctx, 10, y0, W - 20, hc); var gw = mob ? 78 : 104, cx = 10 + (W - 20 - gw) / 2 + 4, rx = Math.min(150, (W - 20 - gw) / 2 - (mob ? 24 : 34)), ry = rx * 0.17, haut = 106, yb = y0 + hc - 99, yh = yb - haut, y1 = yb - 78, lv = Math.max(0, 78 * s.V / 1000), ys = yb - lv;
      D.fit(ctx, ["1 L " + q.de, st.i === 1 ? "1 L d'océan" : st.i === 2 ? q.n : "mer " + q.n], 22, y0 + 19, cx - 44, {s: 15, w: 800, a: "left", c: SEL});
      /* balance */
      D.raw(ctx, function(){ var yp = yb + ry + 5, bw = rx * 1.5, yc = yp + 13; ctx.fillStyle = dk ? "rgba(0,0,0,.35)" : "rgba(15,27,45,.13)"; ell(ctx, cx, yc + 47, bw * 0.56, 5); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, yc, 0, yc + 46, dk ? [[0, "#3b4d6c"], [1, "#22304a"]] : [[0, "#f3f6fa"], [1, "#c6d0dd"]]); D.rr(ctx, cx - bw / 2, yc, bw, 46, 9); ctx.fill(); ctx.strokeStyle = dk ? "#5b7196" : "#94a3b6"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = dk ? "#6f83a3" : "#8b98aa"; ctx.fillRect(cx - 9, yp + 4, 18, 11); ell(ctx, cx, yp + 3, rx * 1.1, ry * 0.62); ctx.fillStyle = dk ? "#4a5d7d" : "#8d9bad"; ctx.fill(); ell(ctx, cx, yp - 0.5, rx * 1.1, ry * 0.62); ctx.fillStyle = D.lin(ctx, cx - rx, 0, cx + rx, 0, dk ? [[0, "#4b5f80"], [0.4, "#9db0cd"], [1, "#43556f"]] : [[0, "#a3b0c1"], [0.4, "#fbfcfe"], [1, "#93a1b4"]]); ctx.fill();
        var lw = Math.min(136, bw * 0.62); var lx = mob ? cx - lw / 2 : cx + bw / 2 - 10 - lw; D.rr(ctx, lx, yc + 9, lw, 29, 5); ctx.fillStyle = "#13233a"; ctx.fill(); D.T(ctx, D.fx(s.M, 0) + " g", lx + lw - 10, yc + 24, {s: 20, w: 800, c: "#8df0c2", a: "right"}); G.yc = yc; G.bw = bw; G.lw = lw; });
      if (!mob) D.T(ctx, "tare faite", cx + G.bw / 2 - G.lw - 17, G.yc + 24, {s: 12.2, w: 700, c: D.MUT, a: "right"});
      /* lampe et pied */
      var ly = y0 + 42; D.raw(ctx, function(){ D.line(ctx, [[cx, ly - 20], [cx, y0 + 1]], dk ? "#5b6d89" : "#8593a6", 5); }); lampe(ctx, cx, ly, rx * 1.05, st.chaud, dk);
      /* cristallisoir : fond, eau, points, cubes, verre */
      var nd = Math.round(s.dep), nl = q.m - nd, r0 = rx - 3, rf = r0 - 1;
      D.raw(ctx, function(){ var i, x, y, C = dk ? ["#ffffff", "#9fb1cb", "#6f85a6", "#4b6080"] : ["#ffffff", "#b4c3d4", "#8497af", "#5f748e"], a = rx > 110 ? 6 : 5.1;
        ell(ctx, cx, yb, rx, ry); ctx.fillStyle = dk ? "rgba(150,180,225,.16)" : "rgba(196,212,230,.55)"; ctx.fill();
        ell(ctx, cx, yh, rx, ry); ctx.fillStyle = dk ? "rgba(150,180,225,.06)" : "rgba(214,226,240,.28)"; ctx.fill();
        var al = Math.min(1, lv / 3); if (lv > 0.05){ ctx.save(); ctx.globalAlpha = al; ctx.beginPath(); ctx.ellipse(cx, yb, r0, ry, 0, 0, Math.PI); ctx.lineTo(cx - r0, ys); ctx.ellipse(cx, ys, r0, ry, 0, Math.PI, 0, true); ctx.closePath(); var cw = D.mix("#a9d6ee", "#7fbfe2", D.u(s.c || 0, 0, 320)); ctx.fillStyle = D.lin(ctx, cx - r0, 0, cx + r0, 0, dk ? [[0, "#24507a"], [0.35, "#35699a"], [1, "#1f466c"]] : [[0, D.shade(cw, -0.08)], [0.35, D.shade(cw, 0.35)], [1, D.shade(cw, -0.12)]]); ctx.fill(); ctx.restore(); }
        /* cubes déposés : au fond d'abord, couche par couche */
        var parC = Math.max(1, Math.floor(rf * ry * 3.1416 / (a * a * 2.05))), L = []; for (i = 0; i < nd; i++){ var cc = Math.floor(i / parC), rk = i % parC, nb = Math.min(parC, q.m - cc * parC), rr = Math.sqrt((rk + 0.5) / nb) * 0.93, an = rk * 2.39996 + cc; L.push([cx + rr * rf * Math.cos(an), yb + rr * ry * Math.sin(an) - cc * a * 1.05, cc]); }
        L.sort(function(m, n){ return m[2] - n[2] || m[1] - n[1]; }); L.forEach(function(p){ cube(ctx, p[0], p[1], a, C); });
        /* points dissous */
        ctx.fillStyle = dk ? "#dcecff" : SEL; var rp = nl > 120 ? 1.9 : 2.6; for (i = 0; i < nl; i++){ var p = PT[i], w = st.T * 0.5 + p[3]; x = cx + r0 * p[0] * Math.cos(p[1] + 0.05 * Math.sin(w)) * 0.98; y = yb - Math.max(1.5, lv * D.clamp(p[2] + 0.02 * Math.sin(w * 1.7), 0.02, 0.97)) + ry * 0.92 * p[0] * Math.sin(p[1]); ctx.beginPath(); ctx.arc(x, y, rp, 0, 6.2832); ctx.fill(); }
        if (lv > 0.05){ ctx.save(); ctx.globalAlpha = al; ell(ctx, cx, ys, r0, ry); ctx.fillStyle = dk ? "rgba(140,195,245,.20)" : "rgba(255,255,255,.30)"; ctx.fill(); ctx.strokeStyle = dk ? "#8cc3f0" : EAU; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); }
        /* verre */
        ctx.strokeStyle = dk ? "rgba(190,212,245,.75)" : "#7f95b0"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(cx - rx, yh); ctx.lineTo(cx - rx, yb); ctx.ellipse(cx, yb, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(cx + rx, yh); ctx.stroke(); ell(ctx, cx, yh, rx, ry); ctx.lineWidth = 2.6; ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.16 : 0.6) + ")"; D.rr(ctx, cx - rx * 0.86, yh + ry * 0.75, 7, haut - ry * 0.55, 4); ctx.fill();
        /* vapeur */
        if (!s.sec && st.chaud > 0.02) for (i = 0; i < 6; i++){ var u = (st.T * 0.42 + i / 6) % 1, vx = cx + (hs(i, 7) - 0.5) * rx * 1.35, a0 = Math.sin(u * 3.1416) * 0.55 * st.chaud, yy = yh + 14 - u * 62; ctx.strokeStyle = dk ? "rgba(200,220,250," + a0 + ")" : "rgba(110,150,190," + a0 + ")"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(vx, yy + 16); ctx.bezierCurveTo(vx + 7, yy + 9, vx - 7, yy + 3, vx + 2 * Math.sin(st.T + i), yy - 8); ctx.stroke(); } });
      G.y1 = y1; G.yb = yb; G.cuve = [cx - rx, y1 - 12, cx + rx, yb + ry];
      /* poignée du niveau */
      var hx = cx + rx; if (!on || t < 9.4 || t > 13.3){ D.line(ctx, [[hx - 1, ys], [hx + 5, ys]], EAU, 2.4); D.dot(ctx, hx + 12, ys, EAU, 7.5); G.hd = [hx + 12, ys]; if (!on && !st.run && !st.drag) D.appel(ctx, hx + 12, ys, 9, EAU, st.T); } else G.hd = [hx + 12, ys];
      /* jauge de concentration */
      var gx = W - (mob ? 34 : 40), ga = y0 + 66, gb = yb + ry + 8, Yc = function(v){ return gb - v / 400 * (gb - ga); }; D.T(ctx, "c (g/L)", W - 22, y0 + 19, {s: 13.5, w: 800, a: "right"});
      D.raw(ctx, function(){ D.rr(ctx, gx, ga, 12, gb - ga, 6); ctx.fillStyle = dk ? "#0f1a2c" : "#e6ecf4"; ctx.fill(); }); if (s.c != null){ ctx.save(); D.rr(ctx, gx, ga, 12, gb - ga, 6); ctx.clip(); ctx.fillStyle = s.sat ? D.ORANGE : SEL; ctx.fillRect(gx, Yc(s.c), 12, gb - Yc(s.c)); ctx.restore(); }
      [0, 100, 200, 300, 400].forEach(function(v){ D.line(ctx, [[gx - 5, Yc(v)], [gx - 1, Yc(v)]], D.MUT, 1.2); if (Math.abs(Yc(v) - Yc(s.s)) > 13 || v !== 300) D.T(ctx, v, gx - 8, Yc(v), {s: 12.2, w: 600, c: D.MUT, a: "right"}); });
      D.line(ctx, [[gx - 6, Yc(s.s)], [gx + 17, Yc(s.s)]], D.OTX, 2.2); D.T(ctx, st.i === 4 ? "max" : mob ? "320" : "max 320", gx - 9, Yc(s.s), {s: 12.4, w: 800, c: D.OTX, a: "right"}); if (s.c != null) D.arrow(ctx, gx + 25, Yc(s.c), gx + 13, Yc(s.c), s.sat ? D.OTX : SEL, 2.4, 9);
      /* légende */
      var lyx = G.yc + 12, lx0 = Math.max(cx + G.bw / 2 + 16, W - 122); D.raw(ctx, function(){ D.disc(ctx, lx0, lyx, 3, dk ? "#dcecff" : SEL); cube(ctx, lx0, lyx + 21, 5.1, dk ? ["#ffffff", "#9fb1cb", "#6f85a6", "#4b6080"] : ["#ffffff", "#b4c3d4", "#8497af", "#5f748e"]); }); D.T(ctx, "1 g dissous", lx0 + 10, lyx, {s: 12.4, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "1 g solide", lx0 + 10, lyx + 20, {s: 12.4, w: 700, c: D.MUT, a: "left"});
      /* ---- le sel de chaque mer, dans cinq éprouvettes identiques ---- */
      var ya = y0 + hc + 8, hb = 590 - ya, base = 590 - 31, Hm = hb - 72, Yt = function(m){ return m / 400 * Hm; }; D.card(ctx, 10, ya, W - 20, hb); D.fit(ctx, ["sel laissé par 1 L, dans cinq éprouvettes identiques", "sel laissé par 1 L de chaque mer"], 22, ya + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      var P = [58, 45, 91, 50, 50], tot = 294, x = 20, ec = (W - 40) / tot; G.tb = []; for (i = 0; i < 5; i++){ var m = MERS[i], pw = P[i] * ec, xc = x + pw / 2, tw = Math.min(34, 26 * ec), hh = Yt(m.m) * st.tub[i], sel = i === st.i, yt = base - Hm - 4; G.tb.push([x, ya + 26, x + pw, 590]); x += pw;
        D.raw(ctx, function(){ if (sel){ D.rr(ctx, xc - pw / 2 + 2, ya + 28, pw - 4, hb - 32, 8); ctx.fillStyle = dk ? "rgba(90,150,220,.18)" : "rgba(26,95,168,.09)"; ctx.fill(); }
          ctx.fillStyle = dk ? "rgba(160,190,235,.08)" : "rgba(214,226,240,.45)"; ctx.fillRect(xc - tw / 2, yt, tw, base - yt); if (hh > 0.3){ ctx.fillStyle = D.lin(ctx, xc - tw / 2, 0, xc + tw / 2, 0, dk ? [[0, "#aebdd3"], [0.35, "#ffffff"], [1, "#8b9dba"]] : [[0, "#aebccd"], [0.35, "#ffffff"], [1, "#9dadc1"]]); ctx.fillRect(xc - tw / 2 + 1, base - hh, tw - 2, hh); D.line(ctx, [[xc - tw / 2 + 1, base - hh], [xc + tw / 2 - 1, base - hh]], dk ? "#ffffff" : "#6d8098", 1.3); }
          ctx.strokeStyle = dk ? "rgba(180,204,240,.6)" : "#8ea1b8"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(xc - tw / 2 - 2, yt); ctx.lineTo(xc - tw / 2, yt + 2); ctx.lineTo(xc - tw / 2, base); ctx.lineTo(xc + tw / 2, base); ctx.lineTo(xc + tw / 2, yt + 2); ctx.lineTo(xc + tw / 2 + 2, yt); ctx.stroke(); D.line(ctx, [[xc - tw / 2 - 5, base + 1.5], [xc + tw / 2 + 5, base + 1.5]], dk ? "#8fa5c6" : "#7f93ab", 3); });
        var lab = st.tub[i] > 0.6 ? "≈ " + m.m + " g" : "?", yl = i === 4 && st.tub[i] > 0.6 ? base - hh * 0.5 : base - hh - 12; if (i === 4 && st.tub[i] > 0.6){ D.raw(ctx, function(){ D.T(ctx, "≈ 340 g", xc, yt - 9, {s: 14, w: 800, c: D.nt(ctx, D.RED)}); }); } else D.T(ctx, lab, xc, yl, {s: 14, w: 800, c: lab === "?" ? D.MUT : D.INK, halo: true});
        D.fit(ctx, i === 1 || W < 420 ? [m.n] : [["mer Baltique", "Baltique"], 0, ["Méditerranée"], ["mer Rouge", "Rouge"], ["mer Morte", "Morte"]][i], xc, base + 16, pw - 6, {s: 12.8, w: sel ? 800 : 700, c: sel ? SEL : D.INK}); }
      V.end();
      /* ---- cases et note ---- */
      var cach = on && (t < 8.9 || t >= 13.3 && t < 23 && st.f < 1), tx = function(v){ return "≈ " + D.fx(v, 0); };
      ro.set(0, (st.f < 0.001 ? "1 000" : s.sec ? "0" : D.fx(s.V, 0)) + " mL"); ro.set(1, s.c == null ? "plus d'eau" : cach && !(s.c > 319.5 && st.i !== 4) ? "?" : tx(s.c) + " g/L"); ro.set(2, cach ? "?" : s.sec ? "0 g" : tx(q.m - Math.round(s.dep)) + " g"); ro.set(3, s.dep < 0.5 ? "0 g" : tx(s.dep) + " g");
      var src = " Valeurs usuelles arrondies, modèle simplifié (sel compté comme du chlorure de sodium).";
      if (st.i === 4) nt("La mer Morte est un lac sans sortie : l'eau s'y évapore, le sel s'accumule. Déjà saturée en sel de cuisine, elle dépose des cristaux dès qu'on l'évapore." + (cach ? "" : " Ses sels sont surtout du chlorure de magnésium, c'est pourquoi c dépasse un peu 320 g/L. Selon l'année et la profondeur, les sources donnent de 275 à plus de 400 g/L ; ici 340 g/L.") + " Modèle simplifié.");
      else if (on && t >= 6.3 && t < 8.9) nt("La solution est saturée : elle ne peut pas dissoudre plus de sel. L'eau continue de partir, alors des points deviennent des cubes : le sel cristallise." + src);
      else if (on && t < 8.9) nt("Compte les points : leur nombre ne change pas tant que l'eau s'évapore, ils se serrent. Un point = 1 g de sel dissous. La balance baisse : seule l'eau s'en va." + src);
      else if (cach) nt("Même volume de départ, 1 L, mais pas la même masse de sel : c'est ce que dit la concentration en masse c = m / V." + src);
      else if (s.sec) nt("La balance n'affiche plus que le sel : ≈ " + q.m + " g pour 1 L d'eau de mer, donc c = m / V ≈ " + q.m + " g/L au départ." + src, "ok");
      else if (s.sat) nt("La solution est saturée : c reste à environ 320 g/L. Chaque fois que de l'eau s'en va, du sel se dépose. " + D.fx(Math.round(s.dep), 0) + " g déposés + " + D.fx(q.m - Math.round(s.dep), 0) + " g dissous = " + q.m + " g." + src, "warn");
      else nt("c = m / V ≈ " + q.m + " g / " + D.nz(s.V / 1000, 3) + " L ≈ " + D.fx(s.c, 0) + " g/L. " + (st.f < 0.005 ? "Combien d'eau faut-il évaporer pour voir le premier cube ?" : "La masse de sel dissous n'a pas changé, le volume si.") + src);
    }
    start(); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; var av = st.f;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (st.run){ st.f = Math.min(1, st.f + dt / 6); sl.set(Math.round(st.f * 100)); if (st.f >= 1) st.run = false; st.wake = 5; }
      var chaud = demo.on ? (st.f > 0 && st.f < 1 ? 1 : 0.25) : st.f < 1 ? (st.run || st.drag || st.f > 0 ? 1 : 0.45) : 0.15; st.chaud += (chaud - st.chaud) * Math.min(1, dt * 4);
      render(); }).play();
  }
});
})();
/* </v8 c4-c08-mer> */
