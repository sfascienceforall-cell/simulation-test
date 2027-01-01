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
/* Chimie 4e · chapitre 9 · pH, acides et bases */
/* <v8 c4-c09-titrage> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la paillasse du titrage (burette sur potence, grand bécher sur agitateur, pH-mètre) et la courbe qui se trace dessous */
var Q = D.Q, H = 620, CB = 0.1, KW = 1e-14;
var IND = {bbt:["bleu de bromothymol", 6.0, 7.6, ["#f2c62e", "#5fae55", "#2f6fd6"], "jaune", "bleu"], php:["phénolphtaléine", 8.2, 10, ["#d8ebf7", "#f0a4cf", "#e0358f"], "incolore", "rose"], hel:["hélianthine", 3.1, 4.4, ["#e5483c", "#f08a34", "#f5c63c"], "rouge", "jaune"]};
SFA.sim({
  id:"c4-c09-titrage", ch:"c09", tag:"Classique",
  titre:"Titrer un acide fort par la soude",
  resume:"La paillasse du titrage en maquette : burette de soude à 0,100 mol/L, grand bécher d'acide sur agitateur, pH-mètre et indicateur coloré. Verse, suis la courbe, repère le saut de pH et calcule la concentration.",
  but:"Garde le doigt sur le robinet pour verser la soude, ou utilise les boutons. Ralentis quand le pH commence à monter. Au saut de pH, note le volume équivalent V_eq et lis la concentration de l'acide. Glisse la maquette pour la tourner, glisse le point sur la courbe pour changer le volume versé.",
  aRetenir:"À l'équivalence, n(HO⁻ versés) = n(H₃O⁺ initiaux) : c_a · V_a = c_b · V_eq. Pour un acide fort et une base forte, pH = 7 à l'équivalence (à 25 °C) et le saut de pH est très raide ; la zone de virage de l'indicateur doit tomber dans ce saut. Près de l'équivalence, on verse goutte à goutte.",
  piege:"Le virage de l'indicateur n'est pas exactement le point d'équivalence, mais il doit tomber dans le saut de pH. Un indicateur qui vire loin de 7 (hélianthine, 3,1 à 4,4) reste acceptable ici, mais avec un acide faible il donnerait un V_eq faux. Et verser trop vite fait dépasser l'équivalence.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.4, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), Y0 = 440, hid = 0.1, veq = null, verse = false, drag = false, flux = 0, jet = 0, acc = 0;
    var mode = k.seg("Concentration de l'acide", [["libre", "connue"], ["inc", "inconnue"]], "libre", function(){ if (mode.value === "inc") hid = 0.06 + 0.005 * Math.floor(Math.random() * 25); ca.el.closest(".ctl").style.display = mode.value === "inc" ? "none" : ""; neuf(); });
    var ca = k.slider("c_a de l'acide (HCl)", 0.05, 0.20, 0.005, 0.1, "mol/L", neuf), va = k.slider("Volume d'acide V_a", 10, 20, 1, 20, "mL", neuf), ind = k.select("Indicateur", Object.keys(IND).map(function(x){ return [x, IND[x][0]]; }), "bbt", function(){ demo.stop(); }), vb = k.slider("Volume de soude versé V_b", 0, 50, 0.05, 0, "mL", function(){ demo.stop(); });
    var th = k.toggle("Afficher la courbe théorique", false);
    k.button("Verser 1 mL", function(){ ajoute(1); }, true); k.button("Verser une goutte (0,05 mL)", function(){ ajoute(0.05); });
    k.button("Noter V_eq = V_b", function(){ demo.stop(); veq = vb.value; }); k.button("Recommencer (bécher neuf)", neuf);
    var demo = D.demo(k, function(){ orb.remet(); mode.set("libre"); ca.el.closest(".ctl").style.display = ""; ca.set(0.1); va.set(20); ind.set("bbt"); drive(0); }), ro = k.readouts(["pH mesuré", "V_b versé", "V_eq noté", "c_a calculée"]), nt = D.note(k);
    function neuf(){ demo.stop(); veq = null; vb.set(0); verse = false; }
    function ajoute(d){ demo.stop(); var v = vb.value; vb.set(Math.min(50, Math.round((v + d) * 100) / 100)); if (vb.value > v) jet = d > 0.5 ? 0.7 : 0.5; }
    function CA(){ return mode.value === "inc" ? hid : ca.value; }
    function pH(v){ var d = (CA() * va.value - CB * v) / (va.value + v), h = (d + Math.sqrt(d * d + 4 * KW)) / 2; if (d < 0) h = KW / ((-d + Math.sqrt(d * d + 4 * KW)) / 2); return -Math.log10(h); }
    /* ---- démo : tout l'état vient du temps ---- */
    var PL = [[0.5, 0], [5.2, 17], [7.0, 19], [8.5, 19.95], [8.7, 19.95], [9.3, 20], [13.5, 20], [14.1, 20.05], [16.4, 20.05], [20.6, 40]];
    function va2(t){ var i, r = PL[0][1]; for (i = 1; i < PL.length; i++) if (t > PL[i - 1][0]) r = D.lerp(PL[i - 1][1], PL[i][1], D.u(t, PL[i - 1][0], PL[i][0])); return r; }
    function drive(t){ var v = va2(t); flux = (va2(t + 0.05) - va2(t - 0.05)) / 0.1; vb.set(Math.round(v * 20) / 20); veq = t >= 9.2 ? 20 : null; }
    var TI = [[0, "Quelle concentration d'acide ?"],
      [3.2, "Le pH bouge à peine"],
      [6.4, "On ralentit : goutte à goutte"],
      [9.2, [["Équivalence à "], ["20,0 mL", "#0f7a5c"]], ["autant de base que d'acide : pH 7"]],
      [13.9, [["Une goutte de plus : "], ["pH 10", "#1a5fa8"]]],
      [16.7, "Ensuite, trop de soude"],
      [19.6, [["Acide : "], ["0,100 mol/L", "#0f7a5c"]], ["0,100 mol/L × 20,0 mL ÷ 20,0 mL", "0,100 × 20,0 ÷ 20,0"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, t = G.tap && Math.hypot(p.x - G.tap[0], p.y - G.tap[1]) < 27, h = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 12 && p.y < A.B + 20; if (orb.geste(type, p, t || h || p.y > Y0 - 4)) return; if (type === "move"){ c.cv.style.cursor = t ? "pointer" : h ? "ew-resize" : p.y < Y0 ? "grab" : "default"; return; }
      if (type === "down"){ if (t){ demo.stop(); verse = true; acc = 0; } else if (h) drag = true; } if (drag && (type === "down" || type === "drag")){ demo.stop(); vb.set(D.clamp(Math.round(A.ix(p.x) * 10) / 10, 0, 50)); } if (type === "up") verse = drag = false; });
    /* ---- dessin ---- */
    var BA = -0.16, BB = 0.06, CS = 0.145, RB = 0.285, HB = 0.44, ZT = 1.50, ZB = 0.80;
    function gl(W){ return W.n ? "rgba(190,215,245,.9)" : "rgba(52,92,136,.85)"; }
    /* teinte sensible au milieu de la zone de virage : vert franc à pH 7 pour le bleu de bromothymol */
    function mel(L, u){ u = D.clamp(u, 0, 1); return u < 0.35 ? D.mix(L[0], L[1], u / 0.35) : u < 0.65 ? L[1] : D.mix(L[1], L[2], (u - 0.65) / 0.35); }
    function teinte(p){ var I = IND[ind.value]; return mel(I[3], (p - I[1]) / (I[2] - I[1])); }
    function souple(x, W, P, col, e){ var i, L = P.map(function(p){ return W.I(p[0], p[1], p[2]); }); x.save(); x.lineCap = x.lineJoin = "round"; x.strokeStyle = col; x.lineWidth = e; x.beginPath(); x.moveTo(L[0][0], L[0][1]); for (i = 1; i < L.length - 1; i++) x.quadraticCurveTo(L[i][0], L[i][1], (L[i][0] + L[i + 1][0]) / 2, (L[i][1] + L[i + 1][1]) / 2); x.lineTo(L[L.length - 1][0], L[L.length - 1][1]); x.stroke(); x.restore(); }
    function decor(x, W){ var n = W.n; W.socle(x, SA[0], SA[1], SB[0], SB[1], {sol:"carrelage", pas:0.23, ep:0.12});
      /* potence */
      W.ombre(x, BA, -0.36, 0.2, 0.18); W.boite(x, BA - 0.20, -0.50, 0, 0.40, 0.22, 0.04, n ? "#42566f" : "#77879b"); W.tige(x, [BA, -0.37, 0.04], [BA, -0.37, 1.50], 0.036, n ? "#9fb2ca" : "#a9b6c5"); [1.36, 0.96].forEach(function(z){ W.tige(x, [BA, -0.37, z], [BA, BB - 0.06, z], 0.03, n ? "#7f93ad" : "#8291a5"); W.boite(x, BA - 0.035, -0.405, z - 0.035, 0.07, 0.07, 0.07, n ? "#c2453a" : "#d2503f"); });
      /* flacon de soude */
      W.ombre(x, -0.72, 0.10, 0.16, 0.24); W.cyl(x, -0.72, 0.10, 0, 0.145, 0.30, n ? "#31578a" : "#9ccbee"); W.cyl(x, -0.72, 0.10, 0.30, 0.10, 0.05, n ? "#31578a" : "#9ccbee"); W.cyl(x, -0.72, 0.10, 0.35, 0.065, 0.07, n ? "#a04438" : "#d2503f"); var p = W.I(-0.72, 0.10, 0.15), e = 0.145 * W.rx, f = 0.145 * W.ry, hh = 0.075 * W.vz; x.fillStyle = n ? "#c9d6e6" : "#ffffff"; x.beginPath(); x.ellipse(p[0], p[1] - hh, e, f, 0, 0.35, Math.PI - 0.35); x.ellipse(p[0], p[1] + hh, e, f, 0, Math.PI - 0.35, 0.35, true); x.closePath(); x.fill(); D.T(x, "NaOH", p[0], p[1] + f * 0.98, {s:Math.max(12, W.S * 0.098), w:800, c:"#1b3558"}); }
    function agitateur(x, W){ var n = W.n; W.ombre(x, BA + 0.03, BB + 0.03, 0.36, 0.24); W.boite(x, BA - 0.32, BB - 0.32, 0, 0.64, 0.64, 0.115, n ? "#56708f" : ["#f4f7fa", "#d5dde7", "#bcc7d4"]); W.cyl(x, BA, BB, 0.115, 0.30, 0.03, n ? "#2a3a52" : "#5b6b80"); W.plan(x, [BA - 0.32, BB + 0.32, 0.115], [0.64, 0, 0], [0, 0, -0.115], function(y){ y.fillStyle = n ? "#1c2c42" : "#4a5a6e"; y.beginPath(); y.ellipse(0.74, 0.52, 0.048, 0.27, 0, 0, 6.2832); y.fill(); y.fillStyle = "#2fbf7a"; y.beginPath(); y.ellipse(0.87, 0.52, 0.018, 0.10, 0, 0, 6.2832); y.fill(); }); }
    function becher(x, W, p, deb){ var nv = 0.11 + 0.25 * (va.value + vb.value) / 70, col = teinte(p), I = IND[ind.value]; if (W.n) col = D.mix(col, "#101a2b", 0.18);
      W.verre(x, BA, BB, CS, RB, HB, nv, col, function(y){ var q = W.I(BA, BB, CS + nv), rx = RB * 0.94 * W.rx, ry = RB * 0.94 * W.ry, i, a = T0 * 7, m = W.I(BA, BB, CS + 0.02); y.save(); y.globalAlpha *= 0.85; y.strokeStyle = "#ffffff"; y.lineCap = "round"; y.lineWidth = W.S * 0.045; y.beginPath(); y.moveTo(m[0] - Math.cos(a) * 0.10 * W.rx, m[1] - Math.sin(a) * 0.10 * W.ry); y.lineTo(m[0] + Math.cos(a) * 0.10 * W.rx, m[1] + Math.sin(a) * 0.10 * W.ry); y.stroke(); y.restore();
        /* là où la soude tombe, l'indicateur vire un instant avant d'être mélangé */
        if (deb > 0){ y.save(); y.beginPath(); y.ellipse(q[0], q[1], rx, ry, 0, 0, 6.2832); y.clip(); for (i = 0; i < 5; i++){ var z = i * 0.5, g = a * 0.55 - z; y.globalAlpha = deb * (0.62 - 0.11 * i); D.disc(y, q[0] + Math.cos(g) * rx * 0.09 * i, q[1] + Math.sin(g) * ry * 0.09 * i, W.S * (0.055 - 0.004 * i), W.n ? D.mix(I[3][2], "#101a2b", 0.1) : I[3][2]); } y.restore(); }
        y.save(); y.strokeStyle = "rgba(255,255,255,.6)"; y.lineWidth = 1.5; y.lineCap = "round"; for (i = 0; i < 3; i++){ y.beginPath(); y.ellipse(q[0], q[1], rx * (0.30 + 0.24 * i), ry * (0.30 + 0.24 * i), 0, a * (0.6 - 0.14 * i) + i * 2, a * (0.6 - 0.14 * i) + i * 2 + 1.5); y.stroke(); } y.restore();
        /* graduations du bécher */
        for (i = 0; i < 4; i++){ var g0 = W.I(BA, BB, CS + 0.09 + i * 0.08); y.strokeStyle = W.n ? "rgba(220,235,255,.8)" : "rgba(30,60,100,.55)"; y.lineWidth = 1.3; y.beginPath(); y.ellipse(g0[0], g0[1], RB * W.rx, RB * W.ry, 0, 2.15, 2.15 + (i % 2 ? 0.26 : 0.42)); y.stroke(); } }); return CS + nv; }
    function electrode(x, W){ var a = BA + 0.195, b = BB + 0.02, n = W.n; W.tige(x, [a, b, 0.235], [a, b, 0.72], 0.052, n ? "#b9cbe0" : "#dfe8f1"); W.tige(x, [a, b, 0.60], [a, b, 0.76], 0.062, n ? "#22344a" : "#33455c"); W.bille(x, a, b, 0.225, 0.028, n ? "#8fb8dd" : "#9ccbee"); }
    function burette(x, W, ouv, deb, zs){ var n = W.n, A = W.I(BA, BB, ZT), B = W.I(BA, BB, ZB), h = 0.054 * W.rx, hy = 0.054 * W.ry, i, zl = ZT - 0.03 - (ZT - ZB - 0.05) * vb.value / 50, L = W.I(BA, BB, zl), sd = n ? "#4f86c4" : "#7fbdec";
      /* jet ou gouttes de soude */
      var bt = W.I(BA, BB, 0.635), su = W.I(BA, BB, zs); if (deb > 0){ x.fillStyle = x.strokeStyle = n ? "#8fc2ee" : "#4d9fdd"; if (flux > 2.2 || verse && !demo.on || !demo.on && jet > 0.5){ x.save(); x.globalAlpha *= 0.85; x.lineWidth = W.S * 0.020; x.lineCap = "round"; x.beginPath(); x.moveTo(bt[0], bt[1]); x.lineTo(su[0], su[1]); x.stroke(); x.restore(); } else { var u = (T0 * 1.9) % 1, y = D.lerp(bt[1] + 2, su[1], u * u); x.beginPath(); x.ellipse(bt[0], y, W.S * 0.020, W.S * 0.032, 0, 0, 6.2832); x.fill(); } }
      /* pointe et robinet */
      W.tige(x, [BA, BB, ZB], [BA, BB, 0.64], 0.030, n ? "#9db7d3" : "#c3d8ea"); var R = W.I(BA, BB, 0.735); W.tige(x, [BA - 0.045, BB, 0.735], [BA + 0.05, BB, 0.735], 0.060, n ? "#8fa3bd" : "#dce5ee"); x.save(); x.translate(R[0], R[1]); x.rotate(ouv ? Math.PI / 2 : 0.5); x.fillStyle = ouv ? "#17a06f" : n ? "#c2453a" : "#d2503f"; D.rr(x, -W.S * 0.10, -W.S * 0.025, W.S * 0.20, W.S * 0.05, W.S * 0.02); x.fill(); x.restore(); D.disc(x, R[0], R[1], W.S * 0.020, "#ffffff"); G.tap = R;
      /* tube gradué */
      x.save(); x.fillStyle = n ? "rgba(160,200,240,.16)" : "rgba(255,255,255,.72)"; x.beginPath(); x.ellipse(A[0], A[1], h, hy, 0, Math.PI, 0); x.lineTo(B[0] + h, B[1]); x.ellipse(B[0], B[1], h, hy, 0, 0, Math.PI); x.closePath(); x.fill(); x.fillStyle = D.lin(x, A[0] - h, 0, A[0] + h, 0, [[0, D.shade(sd, -0.05)], [0.35, D.shade(sd, 0.35)], [1, D.shade(sd, -0.2)]]); x.beginPath(); x.moveTo(L[0] - h * 0.86, L[1]); x.lineTo(B[0] - h * 0.86, B[1]); x.ellipse(B[0], B[1], h * 0.86, hy * 0.86, 0, Math.PI, 0, true); x.lineTo(L[0] + h * 0.86, L[1]); x.closePath(); x.fill(); x.fillStyle = D.shade(sd, 0.45); x.beginPath(); x.ellipse(L[0], L[1], h * 0.86, hy * 0.86, 0, 0, 6.2832); x.fill();
      x.strokeStyle = gl(W); x.lineWidth = 1.6; x.beginPath(); x.moveTo(A[0] - h, A[1]); x.lineTo(B[0] - h, B[1]); x.ellipse(B[0], B[1], h, hy, 0, Math.PI, 0, true); x.lineTo(A[0] + h, A[1]); x.stroke(); x.beginPath(); x.ellipse(A[0], A[1], h, hy, 0, 0, 6.2832); x.stroke(); x.strokeStyle = n ? "rgba(225,238,255,.9)" : "rgba(25,55,95,.8)"; x.lineWidth = 1.1; for (i = 0; i <= 50; i += 5){ var z = W.I(BA, BB, ZT - 0.03 - (ZT - ZB - 0.05) * i / 50); x.beginPath(); x.moveTo(z[0] + h, z[1]); x.lineTo(z[0] + h * (i % 10 ? 0.45 : -0.1), z[1]); x.stroke(); } x.restore();
      for (i = 0; i <= 50; i += 10){ var y2 = W.I(BA, BB, ZT - 0.03 - (ZT - ZB - 0.05) * i / 50); D.T(x, String(i), y2[0] + h + 5, y2[1], {s:12.2, w:800, c:n ? "#dbe7f7" : "#1b3558", a:"left", halo:n ? "rgba(16,26,43,.7)" : "rgba(255,255,255,.75)", hw:3}); } }
    function phmetre(x, W, p){ var n = W.n, a0 = 0.34, a1 = 0.84, b0 = -0.12, b1 = 0.34, z0 = 0.07, z1 = 0.27, k1 = n ? "#2c4468" : "#2c5d96", k2 = n ? "#22344f" : "#244e80", k0 = n ? "#3f5f8c" : "#3f79b8"; W.ombre(x, 0.60, 0.13, 0.30, 0.22); W.poly(x, [[a0, b1, 0], [a1, b1, 0], [a1, b1, z0], [a0, b1, z0]], k1); W.poly(x, [[a1, b0, 0], [a1, b1, 0], [a1, b1, z0], [a1, b0, z1]], k2); W.poly(x, [[a0, b0, z1], [a1, b0, z1], [a1, b1, z0], [a0, b1, z0]], k0);
      var db = b1 - b0, dz = z0 - z1, pt = function(u, v){ return [D.lerp(a0, a1, u), b0 + db * v, z1 + dz * v]; }, quad = function(u0, v0, u1, v1, c0){ W.poly(x, [pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1)], c0); }; quad(0.08, 0.10, 0.92, 0.66, n ? "#8fa3bd" : "#dfe8f1"); quad(0.11, 0.135, 0.89, 0.625, n ? "#0d1b15" : "#1d2f27"); [0.16, 0.40, 0.64].forEach(function(u, i){ quad(u, 0.75, u + 0.18, 0.90, i ? (n ? "#8fa3bd" : "#dfe8f1") : "#17a06f"); });
      W.plan(x, pt(0.11, 0.135), [(a1 - a0) * 0.78, 0, 0], [0, db * 0.49, dz * 0.49], function(y){ var l = 100, hh = 62; y.scale(1 / l, 1 / hh); y.font = "800 " + (p < 9.995 ? 40 : 33) + "px Mulish, system-ui, sans-serif"; y.textAlign = "center"; y.textBaseline = "middle"; y.fillStyle = "#9ff0b8"; y.fillText(D.fx(p, 2), l / 2, hh / 2 + 3); }); }
    /* cadrage : la maquette remplit la place entre le titre et la carte ; une fois tournée, elle y reste */
    var SA = [-0.92, 0.92], SB = [-0.54, 0.44], BORD = [[SA[0], SB[0], 0], [SA[1], SB[0], -0.18], [SA[0], SB[1], -0.18], [SA[1], SB[1], -0.18], [BA, -0.37, 1.53], [BA, BB, ZT + 0.05]];
    function cadre(W, dk){ var h0 = 80, h1 = Y0 - 10, ht = 1.53 - 0.5 * (BA - 0.37), hb = 0.5 * (SA[1] + SB[1] + 0.1) + 0.12, s = Math.min((W - 10) / (0.866 * (SA[1] - SA[0] + SB[1] - SB[0] + 0.2)), (h1 - h0) / (ht + hb)); return Q.cadre(s, W / 2 - (SA[0] + SA[1] - SB[0] - SB[1]) / 2 * 0.866 * s, h1 - hb * s - (h1 - h0 - (ht + hb) * s) * 0.4, dk, orb, BORD, W, h0, h1); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, mob = W < 420, h = D.titre(t, TI), dk = D.dk(ctx), v = vb.value, p = pH(v), Ve = CA() * va.value / CB, inc = mode.value === "inc", I = IND[ind.value], n0 = CA() * va.value, nb = CB * v, eqv = Math.abs(v - Ve) < 0.049, deb = on ? (flux > 0.01 ? 1 : 0) : verse && v < 50 ? 1 : D.clamp(jet * 3, 0, 1), cp = p < 6.5 ? "#c8372d" : p > 7.5 ? "#1a5fa8" : "#0f7a5c", f2 = function(z){ return D.fx(z, 2); };
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else Q.head(ctx, W, eqv ? [["Équivalence : "], ["pH 7", "#0f7a5c"]] : [["pH " + f2(p), cp], [v < Ve ? " : solution acide" : " : solution basique"]], inc && veq === null ? [f2(v) + " mL versés ; note le volume au moment du saut", f2(v) + " mL versés"] : eqv ? ["autant de HO⁻ versés que de H₃O⁺ au départ : " + f2(n0) + " mmol", "HO⁻ versés = H₃O⁺ au départ"] : v < Ve ? [f2(v) + " mL versés ; il reste " + f2(n0 - nb) + " mmol de H₃O⁺", "il reste " + f2(n0 - nb) + " mmol de H₃O⁺"] : [f2(v) + " mL versés ; " + f2(nb - n0) + " mmol de HO⁻ en excès", f2(nb - n0) + " mmol de HO⁻ en excès"]);
      var Y = cadre(W, dk), I3 = Y.I;
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d", function(x){ decor(x, Y); }); var zs = CS;
        Y.trie(ctx, [[BA, BB, function(){ agitateur(ctx, Y); zs = becher(ctx, Y, p, deb); electrode(ctx, Y); burette(ctx, Y, on ? flux > 0.01 : verse || jet > 0, deb, zs); }], [0.60, 0.12, function(){ phmetre(ctx, Y, p); }]]);
        souple(ctx, Y, [[BA + 0.195, BB + 0.02, 0.75], [BA + 0.24, BB + 0.02, 0.84], [0.30, 0.0, 0.80], [0.46, -0.10, 0.48], [0.50, -0.12, 0.25]], dk ? "#8fa3bd" : "#33455c", Math.max(2, Y.S * 0.020)); });
      if (!on && !verse) D.raw(ctx, function(){ D.appel(ctx, G.tap[0], G.tap[1] + 2, 9, dk ? "#7fe0b4" : "#0f7a5c", T0); });
      /* étiquettes */
      var pb = I3(BA, BB, 1.20), pm = I3(0.60, 0.02, 0.24), pc2 = I3(BA, BB, CS + 0.2); Q.tag(ctx, Math.max(pb[0] - (mob ? 80 : 104), 66), pb[1] - 18, [["soude", "#1a5fa8", 14.5], [f2(v) + " mL", "#10305c", mob ? 14.5 : 16]], pb[0] - 0.054 * Y.rx - 2, pb[1], W);
      Q.tag(ctx, Math.min(Math.max(pm[0] + 20, pc2[0] + RB * Y.rx + 52), W - 58), pm[1] - (mob ? 74 : 84), [["pH " + f2(p), cp, mob ? 17 : 19]], pm[0], pm[1] - 4, W);
      if (!SFA.studio) orb.conseil(ctx, 94, Y0 - 18, T0);
      /* carte : courbe de titrage, zone de virage, équivalence */
      Q.carte(ctx, 14, Y0, W - 28, H - Y0 - 12); var A = G.A = D.plot(ctx, {L:54, R:W - 32, T:Y0 + 32, B:H - 53, x0:0, x1:50, y0:0, y1:14, xt:[0, 10, 20, 30, 40, 50].map(function(z){ return [z, null]; }), yt:[[0, null], [7, null], [14, null]]}); [0, 10, 20, 30, 40, 50].forEach(function(z){ D.T(ctx, String(z), A.X(z), A.B + 14, {s:14, w:700, c:D.MUT}); }); [0, 7, 14].forEach(function(z){ D.T(ctx, String(z), A.L - 11, A.Y(z), {s:14, w:700, c:D.MUT, a:"right"}); }); D.T(ctx, "pH", 28, Y0 + 16, {s:14.5, w:800, c:D.INK, a:"left"}); D.T(ctx, mob ? "soude (mL)" : "volume de soude versé (mL)", A.R, H - 22, {s:14, w:700, c:D.MUT, a:"right"});
      D.raw(ctx, function(){ var ya = A.Y(I[2]), yb = A.Y(I[1]), x; ctx.save(); ctx.globalAlpha *= dk ? 0.5 : 0.42; ctx.fillStyle = D.lin(ctx, 0, yb, 0, ya, [[0, I[3][0]], [0.5, I[3][1]], [1, I[3][2]]]); ctx.fillRect(A.L, ya, A.R - A.L, yb - ya); ctx.restore(); });
      D.T(ctx, mob ? I[4] + " → " + I[5] : I[0] + " : " + I[4] + " → " + I[5], A.R, Y0 + 16, {s:14, w:700, c:D.MUT, a:"right"});
      function courbe(b, co, e, da){ var K = [], z; for (z = 0; z < b; z += Math.abs(z - Ve) < 1.2 ? 0.02 : 0.25) K.push([A.X(z), A.Y(pH(z))]); K.push([A.X(b), A.Y(pH(b))]); if (K.length > 1) D.line(ctx, K, co, e, da); }
      if (th.value && !(inc && veq === null)) courbe(50, D.MUT, 2, [5, 4]); if (v > 0.02) courbe(v, "#1a5fa8", 3);
      if (veq !== null){ var xv = A.X(veq), dr = veq > 30; D.line(ctx, [[xv, A.B], [xv, A.T]], D.GREEN, 2, [5, 4]); D.T(ctx, "V_{eq} = " + f2(veq) + " mL", xv + (dr ? -8 : 8), A.Y(p < 5 && v < veq + 14 ? 11.3 : 2.4), {s:15, w:800, c:D.GREEN, a:dr ? "right" : "left", halo:true}); }
      var px = A.X(v), py = A.Y(p); if (!on && v > 2) D.appel(ctx, px, py, 9, "#1a5fa8", T0); D.dot(ctx, px, py, cp, 7);
      /* point vert à l'équivalence notée, gardé quand on verse encore */
      if (veq !== null && v > veq - 1e-6) D.disc(ctx, A.X(veq), A.Y(pH(veq)), 7, D.GREEN); V.end();
      /* cases et note */
      var f = veq === null || !veq ? null : CB * veq / va.value, et = f2(v) + " mL versés : "; ro.set(0, f2(p)); ro.set(1, f2(v) + " mL"); ro.set(2, veq === null ? "—" : f2(veq) + " mL"); var fd = f !== null && f < 0.0995 ? 4 : 3; ro.set(3, f === null ? "—" : D.fx(f, fd) + " mol/L");
      nt(f !== null ? "c_a = c_b·V_eq/V_a = 0,100 × " + f2(veq) + " / " + D.fx(va.value, 0) + D.sg(f, fd) + D.fx(f, fd) + " mol/L" + (on ? "." : inc ? " ; valeur réelle : " + D.fx(hid, 3) + " mol/L (écart de " + D.nz(Math.abs(f - hid) / hid * 100, 1) + " %)." : " ; valeur réglée : " + D.fx(ca.value, 3) + " mol/L.") : inc ? "Acide inconnu, V_a = " + D.fx(va.value, 0) + " mL. Verse jusqu'au saut de pH, puis appuie sur « Noter V_eq »." : et + (eqv ? "équivalence, tous les ions H₃O⁺ ont réagi. Note V_eq." : v < Ve ? "il reste de l'acide (pH < 7). Ralentis quand le pH commence à monter." : "la soude est en excès (pH > 7). L'équivalence était à " + f2(Ve) + " mL."), f !== null ? "ok" : ""); }
    k.draw(render); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { flux = 0; jet = Math.max(0, jet - dt); if (verse){ acc += dt * 1.2; var n = Math.floor(acc / 0.05); acc -= n * 0.05; if (n) vb.set(Math.min(50, Math.round((vb.value + 0.05 * n) * 100) / 100)); } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 c4-c09-titrage> */

SFA.sim({
  id:"c4-c09-dilution-infinie", ch:"c09", tag:"Original",
  titre:"Diluer indéfiniment un acide : le pH ne dépasse jamais 7",
  resume:"Dilue un acide fort ×10, encore ×10… L'indicateur universel tend vers le vert sans jamais passer au bleu : à la loupe, les ions de l'eau finissent par dominer ceux de l'acide.",
  but:"Dilue la solution (bouton ×10, curseur, ou point du graphe). L'indicateur universel montre le pH réel ; la loupe compare les ions H₃O⁺ apportés par l'acide (rouges) à ceux que fournit l'eau elle-même (orange), avec les OH⁻ (bleus). Défis : atteins les pH demandés.",
  aRetenir:"pH = −log [H₃O⁺]. Pour un acide fort, pH ≈ −log c tant que c ≫ 10⁻⁷ mol/L. Mais l'eau fournit elle-même des ions H₃O⁺ et OH⁻ (10⁻⁷ mol/L chacun dans l'eau pure à 25 °C) : quand l'acide devient plus rare que ces ions-là, le pH tend vers 7 sans jamais le dépasser. Même chose pour une base, par le haut.",
  piege:"Dire qu'une solution de HCl à 10⁻⁸ mol/L a pH = 8 est impossible : un acide, même très dilué, ne rend jamais une solution basique. Le pH réel vaut environ 6,98.",
  build:function(k, S){
    var c = k.canvas(260), g = k.canvas(200), P = S.draw.palette, KW = 1e-14;
    var md = k.seg("Soluté", [["a","Acide fort (HCl)"],["b","Base forte (NaOH)"]], "a");
    var pc = k.slider("pc = −log c (chaque unité = dilution ×10)", 0, 9, 0.1, 1, "");
    var ro = k.readouts(["c", "pH naïf (−log c)", "pH réel", "Part des H₃O⁺ venant de l'acide"]);
    var nt = k.note("", "");
    var DEF = [["a", "obtiens un pH réel de 6,0 avec l'acide", function(r){ return Math.abs(r.pr - 6) <= 0.02; }], ["a", "trouve le premier pc (au dixième) où le pH naïf se trompe de plus de 0,1", function(r){ return r.err >= 0.1 && r.err <= 0.13; }], ["b", "obtiens un pH réel de 7,5 avec la base", function(r){ return Math.abs(r.pr - 7.5) <= 0.05; }]], di = -1, won = [0, 0, 0];
    k.button("Diluer ×10", function(){ if (pc.value <= 8){ an = {t:0, from:pc.value}; lp.play(); } }, true);
    k.button("Défi suivant", function(){ di = (di + 1) % 3; md.set(DEF[di][0]); pc.set(1); an = null; });
    var an = null, tt = 0;
    var lp = k.loop(function(dt){ tt += dt; if (an){ an.t += dt / 1.6; if (an.t >= 1){ pc.set(Math.min(9, Math.round((an.from + 1) * 10) / 10)); an = null; } } k.redraw(); });
    lp.play();
    var gx = null;
    g.pointer(function(type, p){ if (!gx || (type !== "down" && type !== "drag")) return; pc.set(Math.round(Math.max(0, Math.min(9, gx.ix(p.x))) * 10) / 10); an = null; k.redraw(); });
    function real(pcv, acid){ var cc = Math.pow(10, -pcv), h = acid ? (cc + Math.sqrt(cc * cc + 4 * KW)) / 2 : 2 * KW / (cc + Math.sqrt(cc * cc + 4 * KW)); return -Math.log10(h); }
    function uni(pH){ var st = [[0, "#d7263d"], [2, "#e8562a"], [4, "#f2a53a"], [5.5, "#e9d84a"], [7, "#4caf50"], [8.5, "#2a9d8f"], [10, "#2f6fcf"], [12, "#4a3fb5"], [14, "#5b2a86"]];
      for (var i = 0; i < st.length - 1; i++) if (pH <= st[i + 1][0]){ var f = (pH - st[i][0]) / (st[i + 1][0] - st[i][0]); return C4.mix(st[i][1], st[i + 1][1], Math.max(0, Math.min(1, f))); } return st[st.length - 1][1]; }
    function seed(i){ var x = Math.sin(i * 78.233) * 43758.5453; return x - Math.floor(x); }
    k.draw(function(){
      var W = c.W, H = c.H, ctx = c.ctx, ac = md.value === "a", small = W < 420;
      var pcv = pc.value, cc = Math.pow(10, -pcv), pr = real(pcv, ac), pn = ac ? pcv : 14 - pcv, h = Math.pow(10, -pr), oh = KW / h;
      C4.bg(c, H - 18);
      /* bécher avec indicateur universel */
      var bw = small ? 86 : 110, bh = small ? 96 : 130, bx = small ? 18 : 40, by = H - 18 - bh;
      C4.beaker2(c, bx, by, bw, bh, 0.72, uni(pr), {alpha:.8, ticks:4});
      S.draw.display(c, pr.toFixed(2).replace(".", ","), bx + bw / 2, small ? 26 : 30, {w:small ? 84 : 100, h:small ? 40 : 46, caption:"pH RÉEL"});
      C4.t(c, (ac ? "HCl" : "NaOH") + " " + C4.sciU(cc, 1) + " mol/L", bx + bw / 2, by - 12, {size:11.5, color:"#2c3a4e"});
      /* animation de dilution : pipette 10 mL → fiole complétée à 100 mL */
      if (an){ var p = an.t, px = C4.lerp(bx + bw / 2, bx + bw + (small ? 60 : 90), C4.ph(p, 0.15, 0.55)), py = by - 30 + 30 * Math.sin(Math.PI * C4.ph(p, 0.15, 0.55));
        ctx.fillStyle = "rgba(235,243,250,.9)"; ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.5; ctx.fillRect(px - 3, py - 50, 6, 60); ctx.strokeRect(px - 3, py - 50, 6, 60);
        ctx.fillStyle = uni(real(an.from, ac)); ctx.fillRect(px - 2, py - 10, 4, 18 * (1 - C4.ph(p, 0.55, 0.75)));
        C4.label(c, "×10", px, py - 62, P.violet, 12); }
      /* loupe */
      var lr = small ? 62 : Math.min(98, H * 0.42), lx = small ? W - lr - 10 : bx + bw + 60 + lr, ly = small ? H / 2 + 6 : H / 2;
      S.draw.line(c, bx + bw * 0.7, by + bh * 0.6, lx - lr * 0.8, ly + lr * 0.4, "rgba(15,27,45,.3)", 1.4, [4, 4]);
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.fillStyle = "#f2f8fd"; ctx.fill(); ctx.clip();
      /* 14 H₃O⁺ dessinés (ou 14 OH⁻ pour la base) ; on répartit selon l'origine */
      var N = 14, nA, nW, nOH;
      if (ac){ nA = Math.round(N * cc / h); nW = N - nA; nOH = Math.round(N * oh / h); }
      else { nOH = N; nW = Math.round(N * h / oh); nA = 0; }
      var list = [], i;
      for (i = 0; i < nA; i++) list.push(["#c0321d", "H₃O⁺"]);
      for (i = 0; i < nW; i++) list.push(["#f08c2a", "H₃O⁺ (eau)"]);
      for (i = 0; i < nOH; i++) list.push([ac ? "#2f64c8" : (i < Math.round(N * cc / oh) ? "#1f3f8f" : "#6fa0e8"), "OH⁻"]);
      list.forEach(function(q, j){ var x = lx + (seed(j + 1) - .5) * lr * 1.5 + Math.sin(tt * 1.3 + j) * 4, y = ly + (seed(j + 50) - .5) * lr * 1.5 + Math.cos(tt * 1.1 + j) * 4; C4.ion(c, x, y, small ? 6 : 7.5, q[0], "", {}); });
      ctx.restore(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.stroke();
      var lgd = ac ? [["#c0321d", "H₃O⁺ de l'acide"], ["#f08c2a", "H₃O⁺ de l'eau"], ["#2f64c8", "OH⁻"]] : [["#1f3f8f", "OH⁻ de la base"], ["#6fa0e8", "OH⁻ de l'eau"], ["#f08c2a", "H₃O⁺"]];
      lgd.forEach(function(q, j){ var yy = small ? 14 + j * 16 : ly - lr + 6 + j * 18, xx = small ? W - 128 : lx + lr + 14; if (!small && xx + 110 > W) xx = W - 118; C4.ion(c, xx, yy, 5.5, q[0], "", {}); S.draw.text(c, q[1], xx + 10, yy, {size:11, align:"left", color:"#2c3a4e"}); });
      C4.t(c, "loupe (proportions)", lx, Math.min(H - 8, ly + lr + 12), {size:11, color:"#5f6b7a", weight:600});
      /* graphe */
      g.clear();
      gx = S.draw.axes(g, {x0:0, x1:9, y0:0, y1:14, xl:"pc = −log c", yl:"pH", stepX:1, stepY:2, l:36});
      S.draw.fn(g, gx, function(x){ return ac ? x : 14 - x; }, "#b8c0cc", 2, [6, 4]);
      S.draw.fn(g, gx, function(x){ return real(x, ac); }, P.acc, 3);
      S.draw.line(g, gx.X(0), gx.Y(7), gx.X(9), gx.Y(7), P.green, 1.4, [4, 4]); C4.tag(g, "pH 7 (eau pure)", gx.X(9) - 4, gx.Y(7) + (ac ? -11 : 12), P.green, 11, "right");
      C4.tag(g, "gris : pH naïf · bleu : pH réel", gx.X(0.7), ac ? 14 : g.H - 48, "#2c3a4e", 11, "left");
      if (di === 0) S.draw.line(g, gx.X(0), gx.Y(6), gx.X(9), gx.Y(6), P.amber, 1.4, [3, 3]);
      if (di === 2) S.draw.line(g, gx.X(0), gx.Y(7.5), gx.X(9), gx.Y(7.5), P.amber, 1.4, [3, 3]);
      S.draw.dot(g, gx.X(pcv), gx.Y(pn), 5, "#8a95a3"); C4.ion(g, gx.X(pcv), gx.Y(pr), 7.5, uni(pr), "", {ring:"#13233a"});
      var err = Math.abs(pr - pn);
      ro.set(0, C4.sciU(cc, 2) + " mol/L"); ro.set(1, S.fmt(pn, 2)); ro.set(2, S.fmt(pr, 2));
      ro.set(3, ac ? S.fmt(100 * cc / h, cc / h < 0.1 ? 1 : 0) + " %" : "—");
      if (di >= 0){ var D = DEF[di], okk = md.value === D[0] && D[2]({pr:pr, err:err}); if (okk) won[di] = 1;
        nt.set("<b>Défi " + (di + 1) + "/3</b> : " + D[1] + ". " + (md.value !== D[0] ? "Change de soluté." : okk ? "✅ Réussi à pc = " + S.fmt(pcv, 1) + " (c = " + C4.sciU(cc, 2) + " mol/L) : pH réel " + S.fmt(pr, 2) + ", pH naïf " + S.fmt(pn, 2) + "." : "Ici pH réel = " + S.fmt(pr, 2) + " (écart avec le pH naïf : " + S.fmt(err, 2) + ").") + " · " + (won[0] + won[1] + won[2]) + "/3 réussis.", okk ? "ok" : "");
      } else nt.set(err > 0.1 ? "Le pH naïf (" + S.fmt(pn, 1) + ") est faux" + ((ac ? pn > 7 : pn < 7) ? " : il passerait de l'autre côté de 7, ce qui est impossible." : " : il s'écarte du pH réel.") + " Les ions de l'eau ne sont plus négligeables : pH réel = " + S.fmt(pr, 2) + ". Hypothèses : 25 °C, K<sub>w</sub> = 10<sup>−14</sup>." : "À cette concentration, la formule simple est très bonne (écart < 0,1) : presque tous les H₃O⁺ viennent " + (ac ? "de l'acide." : "de l'eau, mais les OH⁻ viennent de la base."), "");
    });
  }
});

/* <v8 c4-c09-echelle> */
(function(){
var D = SFA.LX8;
/* verrerie et pH-mètre (dessins repris du labo épuré SFA, vagues 6 et 7) */
function ombre(ctx, x, y, rx, ry, a){ D.raw(ctx, function(){ a = D.dk(ctx) ? Math.min(0.6, a * 2.2) : a; ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = D.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + a + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
function vInt(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x + 2, y); ctx.lineTo(x + 2, y + h - 9); ctx.quadraticCurveTo(x + 2, y + h - 2, x + 9, y + h - 2); ctx.lineTo(x + w - 9, y + h - 2); ctx.quadraticCurveTo(x + w - 2, y + h - 2, x + w - 2, y + h - 9); ctx.lineTo(x + w - 2, y); ctx.closePath(); }
/* bécher en volume : (x, y) = coin haut gauche ; lvl = part remplie ; dedans(ly) se dessine dans le liquide, sous le verre */
function becher(ctx, x, y, w, h, lvl, fill, dedans, ticks){ var ly = y + h - (h - 4) * lvl, dk = D.dk(ctx); ombre(ctx, x + w / 2, y + h + 3, w * 0.6, 6, 0.24);
  D.raw(ctx, function(){ vInt(ctx, x, y, w, h); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(160,190,230,.12)"], [0.5, "rgba(160,190,230,.04)"], [1, "rgba(160,190,230,.12)"]] : [[0, "rgba(206,220,236,.55)"], [0.5, "rgba(250,252,255,.30)"], [1, "rgba(206,220,236,.55)"]]); ctx.fill();
    ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = fill; ctx.fillRect(x, ly, w, y + h - ly); ctx.fillStyle = D.lin(ctx, 0, ly, 0, y + h, dk ? [[0, "rgba(255,255,255,.10)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.18)"]] : [[0, "rgba(255,255,255,.35)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.12)"]]); ctx.fillRect(x, ly, w, y + h - ly); ctx.fillStyle = dk ? "rgba(230,240,255,.35)" : "rgba(255,255,255,.85)"; ctx.fillRect(x, ly - 0.5, w, 1.6); ctx.fillStyle = dk ? "rgba(0,0,0,.15)" : "rgba(10,40,80,.07)"; ctx.fillRect(x, ly + 1.1, w, 1.4); ctx.restore(); });
  if (dedans){ ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); dedans(ly); ctx.restore(); }
  D.raw(ctx, function(){ ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(120,145,175,.16)"; ctx.fillRect(x, y + h - 6, w, 6); ctx.restore();
    ctx.strokeStyle = dk ? "rgba(220,235,255,.14)" : "rgba(255,255,255,.75)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 4, y + 9); ctx.lineTo(x + 4, y + h - 11); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 5, y - 3); ctx.quadraticCurveTo(x, y - 1, x, y + 6); ctx.lineTo(x, y + h - 9); ctx.quadraticCurveTo(x, y + h, x + 9, y + h); ctx.lineTo(x + w - 9, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 9); ctx.lineTo(x + w, y - 1); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
    if (ticks) for (var i = 1; i <= 4; i++){ var gy = y + h - i * (h - 8) / 5.2; ctx.strokeStyle = dk ? "rgba(200,215,235,.4)" : "rgba(19,35,58,.34)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w - 7, gy); ctx.lineTo(x + w - (i % 2 ? 13 : 18), gy); ctx.stroke(); } });
  return ly; }
/* sonde de pH-mètre : du capuchon y0 au bulbe y1 ; e = échelle de largeur */
function sonde(ctx, x, y0, y1, e){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.translate(x, 0); ctx.scale(e, 1); var yc = y0 + 15;
  ctx.fillStyle = D.lin(ctx, -9, 0, 9, 0, dk ? [[0, "rgba(190,215,245,.5)"], [0.4, "rgba(230,240,255,.25)"], [1, "rgba(190,215,245,.5)"]] : [[0, "rgba(176,200,226,.95)"], [0.4, "rgba(246,250,254,.95)"], [1, "rgba(176,200,226,.95)"]]); D.rr(ctx, -8.5, yc - 2, 17, y1 - yc - 8, 3); ctx.fill(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = "rgba(90,150,215,.42)"; ctx.fillRect(-7.2, yc + 10, 14.4, y1 - yc - 22); ctx.strokeStyle = "#7b8794"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, yc); ctx.lineTo(0, y1 - 10); ctx.stroke();
  ctx.fillStyle = D.rad(ctx, -4, y1 - 12, 1, 12, [[0, "#ffffff"], [0.5, "rgba(190,220,248,.97)"], [1, "rgba(120,165,212,.97)"]]); ctx.beginPath(); ctx.arc(0, y1 - 9, 9.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#c5d6ee" : "#44607f"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = D.lin(ctx, -11, 0, 11, 0, [[0, "#1f3f6d"], [0.45, "#5d8bc4"], [1, "#19335a"]]); D.rr(ctx, -11, y0, 22, 20, 5); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(-11, y0 + 13, 22, 1.5); ctx.restore(); }); }
/* boîtier du pH-mètre, écran vert pâle ; v = texte affiché, vif = mesure stable */
function boitier(ctx, x, y, w, h, v, vif, s){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.rr(ctx, x, y, w, h, 9); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#4b5e7e"], [1, "#2c3b56"]] : [[0, "#f6f8fb"], [1, "#cdd6e1"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#6d80a0" : "#9aa8ba"; ctx.lineWidth = 1; D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 9); ctx.stroke();
  D.rr(ctx, x + 6, y + 6, w - 12, h - 12, 5); ctx.fillStyle = D.lin(ctx, 0, y + 6, 0, y + h - 6, dk ? [[0, "#0d2a24"], [1, "#123a31"]] : [[0, "#c6dccb"], [1, "#dcecdc"]]); ctx.fill(); ctx.strokeStyle = dk ? "#0a1f1b" : "#7f9486"; ctx.stroke();
  var ink = dk ? "#8df0c4" : "#12352a"; D.T(ctx, "pH", x + 13, y + h / 2, {s:Math.max(12.2, s * 0.58), w:800, c:ink, a:"left"}); D.T(ctx, v, x + w - 13, y + h / 2, {s:s, w:800, c:ink, a:"right"}); }); }
function cable(ctx, x0, y0, x1, y1, m){ D.raw(ctx, function(){ ctx.strokeStyle = D.dk(ctx) ? "#8a97aa" : "#2b333d"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0, y0 + m, x1, y1 - m, x1, y1); ctx.stroke(); }); }
/* dessins des produits (repris de l'échelle de pH SFA, vague 7) : base au milieu en (x, yb), hauteur ≈ 110·s */
function produit(ctx, p, x, yb, s, mini){ D.raw(ctx, function(){ ctx.save(); ctx.translate(x, yb); ctx.scale(s, s); ctx.lineJoin = "round"; ctx.lineCap = "round"; var L = function(x0, x1, a, b, c){ return D.lin(ctx, x0, 0, x1, 0, [[0, a], [0.45, b], [1, c]]); }, ol = "rgba(40,55,80,.55)", lw = mini ? 2.6 : 1.4, K = p.d; ctx.strokeStyle = ol; ctx.lineWidth = lw;
  if (!mini){ ctx.save(); ctx.scale(1, 0.16); ctx.fillStyle = D.rad(ctx, 0, 0, 0, 52, [[0, "rgba(15,20,30,.28)"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, 52, 0, 6.2832); ctx.fill(); ctx.restore(); }
  function lab(t, y, w, h, bg, fg, sz){ D.rr(ctx, -w / 2, y - h / 2, w, h, 3); ctx.fillStyle = bg || "#ffffff"; ctx.fill(); ctx.strokeStyle = "rgba(40,55,80,.25)"; ctx.lineWidth = 1; ctx.stroke(); if (!mini) D.T(ctx, t, 0, y, {s:Math.max(sz || 12, 11.2 / s), w:800, c:fg || "#13233a"}); ctx.strokeStyle = ol; ctx.lineWidth = lw; }
  function FS(f){ ctx.fillStyle = f; ctx.fill(); ctx.stroke(); }
  if (K === "citron"){ ctx.beginPath(); ctx.moveTo(-50, -40); ctx.bezierCurveTo(-44, -46, -36, -78, 0, -78); ctx.bezierCurveTo(30, -78, 38, -58, 44, -48); ctx.bezierCurveTo(52, -44, 52, -32, 44, -30); ctx.bezierCurveTo(36, -14, 24, -2, 0, -2); ctx.bezierCurveTo(-34, -2, -44, -32, -50, -40); ctx.closePath(); FS(D.rad(ctx, -12, -54, 4, 62, [[0, "#fff3a0"], [0.5, "#f7d93c"], [1, "#d9a916"]])); ctx.beginPath(); ctx.arc(26, -20, 21, 0, 6.2832); FS("#f4d02f"); ctx.beginPath(); ctx.arc(26, -20, 17.5, 0, 6.2832); ctx.fillStyle = "#fffbe0"; ctx.fill(); for (var i = 0; i < 8; i++){ var a = i * 0.7854; ctx.beginPath(); ctx.moveTo(26 + Math.cos(a + 0.39) * 3, -20 + Math.sin(a + 0.39) * 3); ctx.arc(26, -20, 15.5, a + 0.08, a + 0.70); ctx.closePath(); ctx.fillStyle = "#f7e06a"; ctx.fill(); } }
  else if (K === "cafe"){ ctx.beginPath(); ctx.ellipse(0, -5, 50, 8, 0, 0, 6.2832); FS(D.lin(ctx, 0, -13, 0, 3, [[0, "#ffffff"], [1, "#cfd6df"]])); ctx.beginPath(); ctx.arc(33, -40, 13, 0, 6.2832); ctx.lineWidth = 7; ctx.strokeStyle = "#8d9aab"; ctx.stroke(); ctx.lineWidth = 4.6; ctx.strokeStyle = "#f2f5f8"; ctx.stroke(); ctx.strokeStyle = ol; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(-34, -62); ctx.bezierCurveTo(-34, -28, -24, -10, 0, -10); ctx.bezierCurveTo(24, -10, 34, -28, 34, -62); ctx.closePath(); FS(L(-34, 34, "#dfe5ec", "#ffffff", "#bfc8d3")); ctx.beginPath(); ctx.ellipse(0, -62, 34, 8.5, 0, 0, 6.2832); FS("#f2f5f8"); ctx.beginPath(); ctx.ellipse(0, -61, 29, 6.2, 0, 0, 6.2832); ctx.fillStyle = "#4a2a18"; ctx.fill(); if (!mini){ ctx.strokeStyle = "rgba(140,155,175,.55)"; ctx.lineWidth = 2.4; [-10, 8].forEach(function(q){ ctx.beginPath(); ctx.moveTo(q, -76); ctx.bezierCurveTo(q - 7, -86, q + 7, -92, q, -104); ctx.stroke(); }); } }
  else if (K === "savon"){ D.rr(ctx, -46, -44, 92, 44, 15); FS(D.lin(ctx, 0, -44, 0, 0, [[0, "#f7c9d6"], [1, "#d98aa4"]])); D.rr(ctx, -34, -36, 68, 24, 9); ctx.strokeStyle = "rgba(160,70,100,.45)"; ctx.stroke(); if (!mini) D.T(ctx, "savon", 0, -24, {s:14, w:800, c:"#9a3f5f"}); [[-24, -60, 11], [4, -72, 15], [28, -58, 8]].forEach(function(q){ ctx.beginPath(); ctx.arc(q[0], q[1], q[2], 0, 6.2832); ctx.fillStyle = "rgba(205,228,247,.65)"; ctx.fill(); ctx.strokeStyle = "rgba(90,140,190,.7)"; ctx.stroke(); }); }
  else if (K === "javel"){ ctx.beginPath(); ctx.moveTo(-8, -98); ctx.lineTo(-8, -88); ctx.quadraticCurveTo(-34, -80, -34, -58); ctx.lineTo(-34, -6); ctx.quadraticCurveTo(-34, 0, -28, 0); ctx.lineTo(28, 0); ctx.quadraticCurveTo(34, 0, 34, -6); ctx.lineTo(34, -58); ctx.quadraticCurveTo(34, -84, 10, -88); ctx.lineTo(10, -98); ctx.closePath(); ctx.moveTo(14, -74); ctx.quadraticCurveTo(26, -72, 26, -58); ctx.lineTo(26, -52); ctx.lineTo(18, -52); ctx.lineTo(18, -60); ctx.quadraticCurveTo(18, -66, 12, -67); ctx.closePath(); ctx.fillStyle = L(-34, 34, "#d8d98a", "#f6f6c0", "#bfc06c"); ctx.fill("evenodd"); ctx.stroke(); D.rr(ctx, -12, -114, 26, 18, 4); FS("#1a5fa8"); lab("Javel", -28, 54, 30, "#1a5fa8", "#ffffff", 16); }
  else if (K === "verre"){ var dc = p.dc || p.c; ctx.beginPath(); ctx.moveTo(-28, -84); ctx.lineTo(-21, -4); ctx.quadraticCurveTo(-20, 0, -16, 0); ctx.lineTo(16, 0); ctx.quadraticCurveTo(20, 0, 21, -4); ctx.lineTo(28, -84); ctx.closePath(); ctx.fillStyle = "rgba(225,236,246,.7)"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = L(-28, 28, D.shade(dc, -0.1), D.shade(dc, 0.22), D.shade(dc, -0.16)); ctx.fillRect(-30, -68, 60, 64); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(-30, -69, 60, 2); ctx.restore(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-19, -74); ctx.lineTo(-14, -12); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.restore(); }); }
/* pH des échantillons (exemples), H₃O⁺ comparés par puissances de dix */
var PR = [
  {n:"Jus de citron", s:"citron", l:"jus de citron", de:"le jus de citron", dc:"le citron", ph:2, c:"#f6ec9a", d:"citron"},
  {n:"Café", s:"café", de:"le café", dc:"le café", ph:5, c:"#5b3a26", d:"cafe"},
  {n:"Eau pure", s:"eau pure", de:"l'eau pure", dc:"l'eau", ph:7, c:"#cde3f5", d:"verre", dcl:"#bcdcf4"},
  {n:"Eau savonneuse", s:"savon", l:"eau + savon", de:"l'eau savonneuse", dc:"le savon", ph:10, c:"#dfe3ee", d:"savon"},
  {n:"Eau de Javel", s:"Javel", l:"eau de Javel", de:"l'eau de Javel", dc:"la Javel", ph:12.5, c:"#e8edb4", d:"javel"}
];
SFA.sim({
  id:"c4-c09-echelle", ch:"c09", tag:"Échelle",
  titre:"L'échelle logarithmique du pH",
  resume:"Le pH-mètre plonge dans du citron, du café, du savon : chaque produit se range sur l'échelle, et chaque unité de pH vaut un facteur 10 sur les ions H₃O⁺.",
  but:"Attrape la sonde et plonge-la dans un bécher : le produit se range sur l'échelle de pH. Glisse ensuite A et B sur l'échelle, et compare le nombre d'ions H₃O⁺ dans un même volume des deux solutions.",
  aRetenir:"[H₃O⁺] = 10<sup>−pH</sup> mol/L. Une unité de pH en moins : 10 fois plus d'ions H₃O⁺ ; deux unités : 100 fois ; trois unités : 1\u202f000 fois. À 25 °C : solution acide si pH < 7, neutre si pH = 7, basique si pH > 7, et [H₃O⁺] × [HO⁻] = 10<sup>−14</sup> (HO⁻ s'écrit aussi OH⁻).",
  piege:"pH 3 n'est pas « un peu plus acide » que pH 4 : c'est 10 fois plus de H₃O⁺. Et le pH n'est pas limité à 0–14 : un acide concentré peut avoir un pH négatif.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 25, N = PR.length, BL = "#2456a6", LO = -1, HI = 15;
    var st = {T:0, x:0, dep:0, lcd:null, fly:[0, 0, 0, 0, 0], pas:1, pts:1, drag:null, sx:0, et:0, wake:7};
    var pa = k.slider("pH de A (dans le bécher de la sonde)", LO, HI, 0.1, 5, "", function(){ stop(); }), pb = k.slider("pH de B (pour comparer)", LO, HI, 0.1, 2, "", function(){ stop(); });
    var demo = D.demo(k, function(){ drive(0); });
    var ro = k.readouts(["[H₃O⁺] de A", "[H₃O⁺] de B", "[HO⁻] de A", "Rapport des [H₃O⁺]"]), nt = D.note(k);
    function stop(){ if (demo.on){ var i = D.clamp(Math.round(st.x), 0, N - 1); if (demo.t < 1.7 || st.dep < 0.5) pa.set(PR[i].ph); } demo.stop(); st.wake = 7; for (var j = 0; j < N; j++) st.fly[j] = Math.max(st.fly[j], 0.001); st.pas = 1; st.pts = 1; }
    function idx(v){ for (var i = 0; i < N; i++) if (Math.abs(PR[i].ph - v) < 0.05) return i; return -1; }
    /* démo : visites [bécher, sonde posée, départ], tout l'état vient de t */
    var VI = [[0, 1.15, 3.2], [1, 4, 12.1], [2, 12.9, 15.1], [3, 15.9, 18], [4, 18.8, 99]], LU = [1.7, 4.3, 13.2, 16.2, 19.1];
    function drive(t){ var i = 0, v, w, u; while (i < VI.length - 1 && t >= VI[i][2]) i++; v = VI[i]; w = i ? VI[i - 1] : null;
      if (!w){ st.x = 0; st.dep = D.ease(D.u(t, 0.25, v[1])); } else { u = D.u(t, w[2], v[1]); st.x = D.lerp(w[0], v[0], D.ease((u - 0.26) / 0.48)); st.dep = u < 0.26 ? 1 - D.ease(u / 0.26) : D.ease((u - 0.74) / 0.26); }
      st.et = i; st.lcd = st.dep > 0.9 ? PR[i].ph + (i ? 1 : 1.6) * Math.exp(-Math.max(0, t - v[1]) / 0.11) : null; if (st.lcd != null && Math.abs(st.lcd - PR[i].ph) < 0.05) st.lcd = PR[i].ph;
      for (var j = 0; j < N; j++) st.fly[j] = D.u(t, LU[j] + 0.15, LU[j] + 0.95);
      var vu = -1; for (j = 0; j < N; j++) if (t >= LU[j]) vu = j; if (vu >= 0 && pa.value !== PR[vu].ph) pa.set(PR[vu].ph); if (vu < 0 && pa.value !== 7) pa.set(7); if (pb.value !== 2) pb.set(2);
      st.pas = t < 5.9 ? 0 : t < 12.1 ? D.u(t, 6, 7.5) : t < LU[2] + 1 ? 0 : t < 15.1 ? D.u(t, LU[2] + 1, LU[2] + 1.5) : t < LU[3] + 1 ? 0 : t < 18 ? D.u(t, LU[3] + 1, LU[3] + 1.5) : D.u(t, LU[4] + 1, LU[4] + 1.5);
      st.pts = t < 7.8 ? 0 : t < 12.1 ? D.u(t, 7.8, 8.7) : t < LU[2] ? 0 : t > 15.1 && t < LU[3] || t > 18 && t < LU[4] ? 0 : 1; }
    function titre(t){ return D.titre(t, [[0, [["Citron ou café : quel écart ?"]], ["combien de fois plus d'ions H₃O⁺ ?"]],
        [1.7, [["Jus de citron : ", D.INK], ["pH 2,0", D.RED]], ["acide : il se range à gauche de l'échelle", "acide : à gauche de l'échelle"]],
        [4.3, [["Café : ", D.INK], ["pH 5,0", D.RED]], ["acide lui aussi, plus près du milieu"]],
        [5.9, [["3 unités de pH d'écart"]], ["une unité de moins : 10 fois plus d'ions H₃O⁺", "une unité : 10 fois plus de H₃O⁺"]],
        [7.8, [["1\u202f000 fois plus de H₃O⁺", D.RED]], ["dans le citron que dans le café : 10 × 10 × 10"]],
        [12.1, [["Et les autres produits ?"]], ["la sonde continue, B reste le citron"]],
        [13.2, [["Eau pure : ", D.INK], ["pH 7,0, neutre", D.GREEN]], ["100\u202f000 fois moins de H₃O⁺ que le citron"]],
        [16.2, [["Eau savonneuse : ", D.INK], ["pH 10,0", BL]], ["basique : 10^{8} fois moins de H₃O⁺ que le citron"]],
        [19.1, [["Eau de Javel : ", D.INK], ["pH 12,5", BL]], ["basique : ≈ 3,2·10^{10} fois moins que le citron"]],
        [21.6, [["1 unité de pH = un facteur 10"]], ["l'échelle compte les puissances de dix"]]]); }
    /* ---- gestes : sonde, béchers, poignées A et B ---- */
    c.pointer(function(type, q){ st.wake = 7; var p = V.pt(q), h = null, i, v;
      if (G.b){ if (Math.abs(p.x - G.sx) < 20 && p.y > G.rail - 8 && p.y < G.by) h = "sonde"; else if (p.y > G.rail && p.y < G.by + 26){ for (i = 0; i < N; i++) if (Math.abs(p.x - G.b[i]) < G.pas / 2) h = i; }
        else if (p.y > G.bar - 46 && p.y < G.bar + 34) h = Math.abs(p.x - G.xa) <= Math.abs(p.x - G.xb) ? "A" : "B"; }
      if (type === "move"){ c.cv.style.cursor = h === "sonde" ? "grab" : h === "A" || h === "B" ? "ew-resize" : h != null ? "pointer" : "default"; return; }
      if (type === "down" && h != null){ stop(); if (typeof h === "number") pa.set(PR[h].ph); else { st.drag = h; if (h === "sonde") st.sx = p.x; } }
      if ((type === "drag" || type === "down") && (st.drag === "A" || st.drag === "B")){ v = D.clamp(Math.round(G.ix(p.x) * 10) / 10, LO, HI); for (i = 0; i < N; i++) if (Math.abs(PR[i].ph - v) < 0.26) v = PR[i].ph; (st.drag === "A" ? pa : pb).set(v); }
      if (type === "drag" && st.drag === "sonde") st.sx = p.x;
      if (type === "up"){ if (st.drag === "sonde"){ i = D.clamp(Math.round((st.sx - G.b[0]) / G.pas), 0, N - 1); pa.set(PR[i].ph); } st.drag = null; }
      k.redraw(); });
    /* ---- nombres ---- */
    function sci(v){ var e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); if (+m.toFixed(1) >= 10){ m /= 10; e++; } if (e === 0 || e === 1) return D.fx(v, 1); return D.fx(m, 1) + "·10<sup>" + String(e).replace("-", "−") + "</sup>"; }
    function fois(d){ var f = Math.pow(10, d), e = Math.floor(d + 1e-9), it = Math.abs(d - Math.round(d)) < 1e-6; if (it) return d <= 5.01 ? D.fx(f, 0) : "10^{" + Math.round(d) + "}"; if (d < 1) return "≈ " + D.fx(f, 1); if (d < 5){ var p = Math.pow(10, e - 1); return "≈ " + D.fx(Math.round(f / p) * p, 0); } return "≈ " + D.fx(f / Math.pow(10, e), 1) + "·10^{" + e + "}"; }
    function html(s){ return s.replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>"); }
    function p1(v){ return D.fx(v, 1); }
    function coul(v){ return Math.abs(v - 7) < 0.05 ? D.GREEN : v < 7 ? D.RED : BL; }
    function nat(v){ return Math.abs(v - 7) < 0.05 ? "neutre" : v < 7 ? "acide" : "basique"; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, A = Math.round(pa.value * 10) / 10, B = Math.round(pb.value * 10) / 10, ia = idx(A), ib = idx(B), i, d = Math.abs(A - B), eg = d < 0.05;
      function nm(v, j, L, z){ return j >= 0 ? PR[j][z || "de"] : (L === "A" ? "A" : "B") + " (pH " + p1(v) + ")"; }
      var acA = A <= B, hi = {v:acA ? A : B, i:acA ? ia : ib, L:acA ? "A" : "B"}, lo = {v:acA ? B : A, i:acA ? ib : ia, L:acA ? "B" : "A"};
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (eg) D.head(ctx, W, [["Même pH, autant de H₃O⁺"]], ["plonge la sonde dans un autre bécher"]);
      else { var un = D.nz(d, 1) + (d < 1.95 ? " unité" : " unités"); D.head(ctx, W, [[fois(d) + " fois plus de H₃O⁺", D.RED]], ["dans " + nm(hi.v, hi.i, hi.L) + " que dans " + nm(lo.v, lo.i, lo.L) + " : " + un + " d'écart", "dans " + nm(hi.v, hi.i, hi.L) + " que dans " + nm(lo.v, lo.i, lo.L), "dans " + nm(hi.v, hi.i, hi.L, "dc") + " que dans " + nm(lo.v, lo.i, lo.L, "dc")]); }
      /* ---- scène : pH-mètre, rail, cinq béchers ---- */
      var sy = 90, sh = 268, by = sy + 234, bh = 96, byt = by - bh, rail = sy + 64, pas = (W - 32) / N, bw = Math.min(82, pas - (mob ? 11 : 18)), xb = function(j){ return 16 + pas * (j + 0.5); }; D.card(ctx, 10, sy, W - 20, sh);
      G.b = []; for (i = 0; i < N; i++) G.b.push(xb(i)); G.pas = pas; G.rail = rail; G.by = by;
      var sx = st.drag === "sonde" ? D.clamp(st.sx, xb(0), xb(N - 1)) : 16 + pas * (st.x + 0.5), cap = D.lerp(rail + 6, byt + 12, st.dep), tip = cap + 70, ici = st.dep > 0.02 && st.drag !== "sonde" ? D.clamp(Math.round(st.x), 0, N - 1) : -1, se = mob ? 0.86 : 1.05; G.sx = sx;
      var bxw = mob ? 128 : 164, mes = st.lcd != null, stab = mes && ici >= 0 && Math.abs(st.lcd - PR[ici].ph) < 0.01, tx = 22 + bxw + 14;
      /* rail et paillasse */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, rail - 3, 0, rail + 3, dk ? [[0, "#7f8ca1"], [1, "#46536a"]] : [[0, "#e3e8ee"], [0.5, "#aab5c3"], [1, "#7d8a9b"]]); D.rr(ctx, 20, rail - 3, W - 40, 6, 3); ctx.fill(); D.line(ctx, [[20, by + 1.5], [W - 20, by + 1.5]], dk ? "#3a4c6b" : "#b9c6d6", 2.4); });
      if (sx > 0) cable(ctx, 22 + bxw * 0.72, sy + 8 + 44, sx, cap + 2, 34);
      boitier(ctx, 22, sy + 8, bxw, 46, mes ? p1(st.lcd) : "–,–", stab, mob ? 25 : 28);
      if (stab){ var q = PR[ici]; D.fit(ctx, [q.n, q.s], tx, sy + 22, W - 24 - tx, {s:mob ? 15 : 17, w:800, a:"left"}); D.T(ctx, nat(q.ph), tx, sy + 43, {s:mob ? 14 : 15.5, w:800, a:"left", c:coul(q.ph)}); }
      else { D.fit(ctx, on ? ["la sonde mesure…"] : ia >= 0 || st.drag === "sonde" ? ["la sonde se déplace"] : ["aucun bécher à pH " + p1(A), "pH " + p1(A) + " : pas de bécher"], tx, sy + 22, W - 24 - tx, {s:mob ? 13.5 : 15, w:700, a:"left", c:D.MUT}); if (!on && ia < 0) D.fit(ctx, ["choisis un produit, ou garde ce pH", "choisis un produit"], tx, sy + 42, W - 24 - tx, {s:13, w:600, a:"left", c:D.MUT}); }
      /* béchers */
      for (i = 0; i < N; i++) (function(j){ var p = PR[j], x = xb(j) - bw / 2, foc = ici === j, ly;
        if (p.d === "cafe") D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(200,212,230,.35)" : "rgba(130,145,165,.45)"; ctx.lineWidth = 2; ctx.lineCap = "round"; [-0.24, 0.26].forEach(function(z, q){ var xx = xb(j) + z * bw, s = Math.sin(st.T * 1.6 + q * 2) * 3; ctx.beginPath(); ctx.moveTo(xx, byt + 24); ctx.bezierCurveTo(xx - 5 + s, byt + 14, xx + 5 - s, byt + 8, xx + s, byt - 4); ctx.stroke(); }); });
        ly = becher(ctx, x, byt, bw, bh, 0.68, D.rgba(p.c, dk ? 0.86 : 0.93), function(yl){
          if (p.d === "citron") D.raw(ctx, function(){ ctx.fillStyle = "rgba(255,255,240,.75)"; for (var q = 0; q < 7; q++){ ctx.beginPath(); ctx.ellipse(x + 8 + (q * 0.618 % 1) * (bw - 16), yl + 10 + (q * 0.37 % 1) * 36 + Math.sin(st.T + q) * 1.5, 3.2, 1.3, q, 0, 6.2832); ctx.fill(); } });
          if (foc) sonde(ctx, sx, cap, tip, se);
          if (p.d === "savon") D.raw(ctx, function(){ for (var q = 0; q < 13; q++){ var r = 3 + (q * 0.71 % 1) * 3.6, xx = x + 5 + q * (bw - 10) / 12, yy = yl - 2 - (q % 3) * 3.4 + Math.sin(st.T * 0.9 + q * 1.7) * 0.7; if (foc && Math.abs(xx - sx) < 10 * se + r) continue; ctx.beginPath(); ctx.arc(xx, yy, r, 0, 6.2832); ctx.fillStyle = dk ? "rgba(214,230,247,.5)" : "rgba(255,255,255,.88)"; ctx.fill(); ctx.strokeStyle = "rgba(105,140,180,.6)"; ctx.lineWidth = 0.9; ctx.stroke(); } });
        }, true);
        if (foc){ ctx.save(); ctx.beginPath(); ctx.rect(0, rail, W, ly - rail); ctx.clip(); sonde(ctx, sx, cap, tip, se); ctx.restore(); }
        var act = stab && foc; D.fit(ctx, mob ? [p.s] : [p.l || p.s], xb(j), by + 18, pas - 4, {s:mob ? 13 : 14, w:800, c:act ? coul(p.ph) : D.INK}); })(i);
      if (ici < 0) sonde(ctx, sx, cap, tip, se);
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#8793a4"; ctx.lineWidth = 3.4; D.line(ctx, [[sx, rail], [sx, cap + 1]], dk ? "#8a97aa" : "#8793a4", 3.4); ctx.fillStyle = D.lin(ctx, 0, rail - 7, 0, rail + 7, [[0, "#5d8bc4"], [1, "#1f3f6d"]]); D.rr(ctx, sx - 12, rail - 7, 24, 14, 4); ctx.fill(); });
      if (!on && st.drag !== "sonde") D.appel(ctx, sx, cap + 10, 14, D.ORANGE, st.T);
      /* ---- échelle ---- */
      var ey = 364, eh = 126, L = mob ? 24 : 32, R = W - L, bar = ey + 93, X = function(v){ return L + (v - LO) / (HI - LO) * (R - L); }, u1 = X(1) - X(0); G.bar = bar; G.ix = function(x){ return LO + (x - L) / (R - L) * (HI - LO); }; D.card(ctx, 10, ey, W - 20, eh);
      D.raw(ctx, function(){ var g = [[0, "#b3261e"], [0.25, "#e07a55"], [0.42, "#f0d6ae"], [0.5, "#dcebdc"], [0.58, "#b5d8e0"], [0.75, "#5b97cf"], [1, "#2b3f8f"]]; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.rr(ctx, L, bar - 7, R - L, 14, 7); ctx.fillStyle = D.lin(ctx, X(0), 0, X(14), 0, g); ctx.fill(); ctx.restore(); for (i = 0; i <= 14; i++) D.line(ctx, [[X(i), bar + 8], [X(i), bar + (i === 7 ? 14 : 12)]], dk ? "#8a97aa" : "#5f6b7a", i === 7 ? 2 : 1); });
      for (i = 0; i <= 14; i++) D.T(ctx, i, X(i), bar + 23, {s:12.4, w:i === 7 ? 800 : 600, c:i === 7 ? D.GREEN : D.MUT});
      var np = Math.floor(d + 1e-6), rs = d - np, ps = st.pas, tot = np + (rs > 0.04 ? 1 : 0), leg = eg || ps <= 0 ? null : ps < 1 ? "une unité : × 10" : np && rs < 0.04 ? np + " fois × 10 = × " + fois(d) : "écart " + D.nz(d, 1) + " : " + fois(d) + " fois";
      if (!leg) D.fit(ctx, [on && t < 1.7 ? "échelle de pH, à 25 °C" : "échelle de pH, à 25 °C : chaque produit à sa place", "échelle de pH, à 25 °C"], L - 2, ey + 14, W - 60, {s:13.5, w:800, a:"left"});
      else { var wl = D.T(ctx, leg, W - L + 2, ey + 14, {s:mob ? 13.5 : 14.5, w:800, a:"right", c:D.OTX}); D.fit(ctx, ["échelle de pH, à 25 °C", "échelle de pH", "pH"], L - 2, ey + 14, W - 2 * L - wl - 14, {s:13.5, w:800, a:"left"}); }
      /* pas de × 10 : du moins acide vers le plus acide */
      if (!eg && ps > 0) for (i = 0; i < tot; i++){ var e = D.u(ps * tot, i, i + 1); if (e <= 0) continue; var x0 = X(lo.v - i), x1 = X(i < np ? lo.v - i - 1 : hi.v), ya = ey + 48, hh = 10, z, P = []; for (z = 0; z <= 12; z++){ var uu = e * z / 12; P.push([D.lerp(x0, x1, uu), ya - 4 * hh * uu * (1 - uu)]); } D.line(ctx, P, D.OTX, 2.2); if (e >= 1){ ctx.fillStyle = D.OTX; ctx.beginPath(); ctx.moveTo(x1, ya + 2); ctx.lineTo(x1 + 1.2, ya - 6.5); ctx.lineTo(x1 + 7.2, ya - 3); ctx.closePath(); ctx.fill(); if (!mob && i < np && u1 > 26) D.T(ctx, "×10", (x0 + x1) / 2, ya - hh - 6, {s:12.2, w:800, c:D.OTX}); } }
      /* produits sur l'échelle : chacun quitte son bécher et se pose à son pH */
      for (i = 0; i < N; i++){ var f = st.fly[i]; if (f <= 0) continue; var ee = D.ease(f), xx = D.lerp(xb(i), X(PR[i].ph), ee), yy = bar - 11 - 7 * Math.sin(Math.PI * ee), sc = 0.285 * (mob ? 0.92 : 1); ctx.save(); ctx.globalAlpha = Math.min(1, f * 5); produit(ctx, PR[i].d === "verre" ? {d:"verre", c:PR[i].c, dc:PR[i].dcl} : PR[i], xx, yy, sc, true); ctx.restore(); }
      /* poignées A et B */
      var xa = X(A), xbb = X(B), dx = 21 - Math.abs(xa - xbb); if (dx > 0){ var sg = acA ? -1 : 1; if (eg) sg = 1; xa += sg * dx / 2; xbb -= sg * dx / 2; } G.xa = xa; G.xb = xbb; var voirA = !on || t >= 5.9 && (t < 12.1 || t > LU[2] + 1), voirB = !on || t >= 5.9;
      function poignee(x, l, v){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1.5; D.disc(ctx, x, bar, 10, "#ffffff"); ctx.restore(); ctx.strokeStyle = D.nt(ctx, v); ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, bar, 10, 0, 6.2832); ctx.stroke(); D.T(ctx, l, x, bar + 0.5, {s:13, w:800, c:"#13233a"}); }); }
      if (voirB) poignee(xbb, "B", coul(B)); if (voirA) poignee(xa, "A", coul(A)); if (!on && !st.drag) D.appel(ctx, xa, bar, 11, D.ORANGE, st.T + 0.5);
      /* ---- même volume, ions H₃O⁺ ---- */
      var cy = 496, ch = 114, fw = (W - 20 - 36) / 2, fy = cy + 27, fh = 56, xg = 22, xd = W - 22 - fw; D.card(ctx, 10, cy, W - 20, ch);
      D.fit(ctx, ["ions H₃O⁺ dans un même volume de chaque solution", "ions H₃O⁺ dans un même volume"], 22, cy + 14, W - 44, {s:13.5, w:800, a:"left"});
      var f10 = Math.pow(10, d), base = f10 < 9.99 ? 10 : 1, nh = Math.round(base * f10), nl = base, vis = on ? st.pts : 1, r = mob ? 1.25 : 1.6;
      [[xg, hi, nh, 0], [xd, lo, nl, 1]].forEach(function(q){ var x = q[0], n = q[2], o = q[1], m = Math.min(1000, n), a = q[3] ? (vis > 0 ? 1 : 0) : vis;
        D.raw(ctx, function(){ D.rr(ctx, x, fy, fw, fh, 9); ctx.fillStyle = D.lin(ctx, 0, fy, 0, fy + fh, dk ? [[0, "#22395a"], [1, "#1a2c48"]] : [[0, "#f0f6fc"], [1, "#dbe8f5"]]); ctx.fill(); ctx.strokeStyle = dk ? "#4b628a" : "#a9bed6"; ctx.lineWidth = 1.4; ctx.stroke(); });
        if (vis <= 0){ D.T(ctx, "?", x + fw / 2, fy + fh / 2 + 1, {s:24, w:800, c:D.MUT}); D.fit(ctx, on && t < 12.1 ? [q[3] ? "café" : "citron"] : [q[3] ? "…" : "citron"], x + fw / 2, fy + fh + 15, fw, {s:13.5, w:800, c:D.MUT}); return; }
        var col = D.nt(ctx, D.RED); D.raw(ctx, function(){ ctx.fillStyle = col; ctx.beginPath(); var mm = Math.round(m * a), z, rr = n <= 13 ? r * 1.9 : n <= 120 ? r * 1.5 : r;
          for (z = 0; z < mm; z++){ var px, py; if (m >= 1000){ px = x + 6 + ((z + 1) * 0.7548776662 % 1) * (fw - 12) + Math.sin(st.T * 1.3 + z * 1.7) * 0.6; py = fy + 6 + ((z + 1) * 0.5698402910 % 1) * (fh - 12) + Math.cos(st.T * 1.1 + z * 2.3) * 0.6; } else { px = x + 9 + ((z + 1) * 0.754878 % 1) * (fw - 18) + Math.sin(st.T * 1.3 + z * 1.7) * 1.6; py = fy + 9 + ((z + 1) * 0.569840 % 1) * (fh - 18) + Math.cos(st.T * 1.1 + z * 2.3) * 1.6; if (n === 1){ px = x + fw / 2 + Math.sin(st.T * 0.9) * 6; py = fy + fh / 2 + Math.cos(st.T * 0.7) * 4; } } ctx.moveTo(px + rr, py); ctx.arc(px, py, rr, 0, 6.2832); } ctx.fill(); });
        if (n === 1){ ctx.strokeStyle = D.rgba(D.RED, 0.45); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x + fw / 2 + Math.sin(st.T * 0.9) * 6, fy + fh / 2 + Math.cos(st.T * 0.7) * 4, 9, 0, 6.2832); ctx.stroke(); }
        if (n > 1000){ var cd = d - 3, tc = Math.abs(cd - Math.round(cd)) < 1e-6 && cd <= 5.01 ? D.fx(Math.pow(10, cd), 0) : fois(cd); D.tag(ctx, D.pick(ctx, ["il faudrait " + tc + " cadres pleins", tc + " cadres pleins", tc + " cadres"], 13.8, 800, fw - 30), x + fw / 2, fy + fh / 2, {s:13.8, c:D.RED}); }
        var no = o.i >= 0 ? PR[o.i].s : o.L + ", pH " + p1(o.v), tn = n === 1 ? "1 ion" : Math.abs(f10 * base - n) < 1e-3 * n && d < 5.01 ? D.fx(n, 0) + " ions" : (d < 5 ? "≈ " + D.fx(+n.toPrecision(2), 0) : fois(d)) + " ions"; if (q[3] && base === 10) tn = "10 ions";
        D.fit(ctx, [(o.i >= 0 ? PR[o.i].n : no) + " : " + tn, no + " : " + tn, tn], x + fw / 2, fy + fh + 15, fw + 8, {s:mob ? 13.5 : 14.5, w:800, c:q[3] ? D.INK : D.RED}); });
      V.end();
      /* ---- cases et note ---- */
      var kA = !on || t >= 1.7, kB = !on || t >= 5.9, kR = !on || t >= 7.8 && (t < 12.1 || t >= 13.2);
      ro.set(0, kA ? sci(Math.pow(10, -A)) + " mol/L" : "?"); ro.set(1, kB ? sci(Math.pow(10, -B)) + " mol/L" : "?"); ro.set(2, kA ? sci(Math.pow(10, A - 14)) + " mol/L" : "?"); ro.set(3, kR ? eg ? "1" : html(fois(d)) : "?");
      var ex = " <i>Échantillons d'exemple, ramenés à 25 °C : le pH d'un vrai produit varie un peu. On rince la sonde entre deux béchers (non montré).</i>";
      if (on) nt(t < 7.8 ? "La sonde plonge dans chaque produit, puis le produit se range à son pH." + ex : t < 12.1 ? "Un seul ion H₃O⁺ à droite, 1\u202f000 à gauche, pour le même volume : c'est ce que disent trois unités de pH." + ex : "Attention : ne mélange jamais l'eau de Javel avec un acide (citron, vinaigre, détartrant), il se dégage du dichlore, un gaz toxique." + ex);
      else if (Math.min(A, B) < 0 || Math.max(A, B) > 14) nt("pH hors de 0–14 : possible pour un acide ou une base très concentrés (plus de 1 mol/L)." + ex, "warn");
      else nt("A est " + (nat(A) === "neutre" ? "neutre : [H₃O⁺] = [HO⁻] = 10<sup>−7</sup> mol/L. Neutre ne veut pas dire « sans ions »." : nat(A) === "acide" ? "acide (pH < 7) : [H₃O⁺] > [HO⁻]." : "basique (pH > 7) : [HO⁻] > [H₃O⁺].") + (ia === 4 || ib === 4 ? " Ne mélange jamais l'eau de Javel avec un acide : il se dégage du dichlore, un gaz toxique." : "") + ex, "ok");
    }
    drive(0); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = Math.min(tick(), 0.4), j; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { var ia = idx(pa.value), dx; for (j = 0; j < N; j++) st.fly[j] = Math.min(1, st.fly[j] + dt * 1.8);
        if (st.drag === "sonde"){ st.dep = Math.max(0, st.dep - dt * 6); st.x = D.clamp((st.sx - G.b[0]) / G.pas, 0, N - 1); st.lcd = null; }
        else if (ia < 0){ st.dep = Math.max(0, st.dep - dt * 4); st.lcd = null; }
        else { dx = ia - st.x; if (Math.abs(dx) > 0.02){ st.dep = Math.max(0, st.dep - dt * 5); if (st.dep <= 0) st.x += D.clamp(dx, -dt * 5, dt * 5); st.lcd = null; } else { st.x = ia; st.dep = Math.min(1, st.dep + dt * 3.4); if (st.dep > 0.9){ if (st.lcd == null) st.lcd = PR[ia].ph + 1; st.lcd = PR[ia].ph + (st.lcd - PR[ia].ph) * Math.exp(-dt / 0.12); if (Math.abs(st.lcd - PR[ia].ph) < 0.05) st.lcd = PR[ia].ph; } } } }
      render(); }).play();
  }
});
})();
/* </v8 c4-c09-echelle> */

/* <v8 c4-c09-fort-faible> */
(function(){
var D = SFA.LX8;
/* verrerie et pH-mètre (dessins repris du labo épuré SFA, vagues 6 et 7) */
function ombre(ctx, x, y, rx, ry, a){ D.raw(ctx, function(){ a = D.dk(ctx) ? Math.min(0.6, a * 2.2) : a; ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = D.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + a + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
function vInt(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x + 2, y); ctx.lineTo(x + 2, y + h - 9); ctx.quadraticCurveTo(x + 2, y + h - 2, x + 9, y + h - 2); ctx.lineTo(x + w - 9, y + h - 2); ctx.quadraticCurveTo(x + w - 2, y + h - 2, x + w - 2, y + h - 9); ctx.lineTo(x + w - 2, y); ctx.closePath(); }
/* bécher en volume : (x, y) = coin haut gauche ; lvl = part remplie ; dedans(ly) se dessine dans le liquide, sous le verre */
function becher(ctx, x, y, w, h, lvl, fill, dedans, ticks){ var ly = y + h - (h - 4) * lvl, dk = D.dk(ctx); ombre(ctx, x + w / 2, y + h + 3, w * 0.6, 6, 0.24);
  D.raw(ctx, function(){ vInt(ctx, x, y, w, h); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(160,190,230,.12)"], [0.5, "rgba(160,190,230,.04)"], [1, "rgba(160,190,230,.12)"]] : [[0, "rgba(206,220,236,.55)"], [0.5, "rgba(250,252,255,.30)"], [1, "rgba(206,220,236,.55)"]]); ctx.fill();
    ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = fill; ctx.fillRect(x, ly, w, y + h - ly); ctx.fillStyle = D.lin(ctx, 0, ly, 0, y + h, dk ? [[0, "rgba(255,255,255,.10)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.18)"]] : [[0, "rgba(255,255,255,.35)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.12)"]]); ctx.fillRect(x, ly, w, y + h - ly); ctx.fillStyle = dk ? "rgba(230,240,255,.35)" : "rgba(255,255,255,.85)"; ctx.fillRect(x, ly - 0.5, w, 1.6); ctx.fillStyle = dk ? "rgba(0,0,0,.15)" : "rgba(10,40,80,.07)"; ctx.fillRect(x, ly + 1.1, w, 1.4); ctx.restore(); });
  if (dedans){ ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); dedans(ly); ctx.restore(); }
  D.raw(ctx, function(){ ctx.save(); vInt(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(120,145,175,.16)"; ctx.fillRect(x, y + h - 6, w, 6); ctx.restore();
    ctx.strokeStyle = dk ? "rgba(220,235,255,.14)" : "rgba(255,255,255,.75)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x + 4, y + 9); ctx.lineTo(x + 4, y + h - 11); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 5, y - 3); ctx.quadraticCurveTo(x, y - 1, x, y + 6); ctx.lineTo(x, y + h - 9); ctx.quadraticCurveTo(x, y + h, x + 9, y + h); ctx.lineTo(x + w - 9, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 9); ctx.lineTo(x + w, y - 1); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
    if (ticks) for (var i = 1; i <= 4; i++){ var gy = y + h - i * (h - 8) / 5.2; ctx.strokeStyle = dk ? "rgba(200,215,235,.4)" : "rgba(19,35,58,.34)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + w - 7, gy); ctx.lineTo(x + w - (i % 2 ? 13 : 18), gy); ctx.stroke(); } });
  return ly; }
/* sonde de pH-mètre : du capuchon y0 au bulbe y1 ; e = échelle de largeur */
function sonde(ctx, x, y0, y1, e){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.translate(x, 0); ctx.scale(e, 1); var yc = y0 + 15;
  ctx.fillStyle = D.lin(ctx, -9, 0, 9, 0, dk ? [[0, "rgba(190,215,245,.5)"], [0.4, "rgba(230,240,255,.25)"], [1, "rgba(190,215,245,.5)"]] : [[0, "rgba(176,200,226,.95)"], [0.4, "rgba(246,250,254,.95)"], [1, "rgba(176,200,226,.95)"]]); D.rr(ctx, -8.5, yc - 2, 17, y1 - yc - 8, 3); ctx.fill(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = "rgba(90,150,215,.42)"; ctx.fillRect(-7.2, yc + 10, 14.4, y1 - yc - 22); ctx.strokeStyle = "#7b8794"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, yc); ctx.lineTo(0, y1 - 10); ctx.stroke();
  ctx.fillStyle = D.rad(ctx, -4, y1 - 12, 1, 12, [[0, "#ffffff"], [0.5, "rgba(190,220,248,.97)"], [1, "rgba(120,165,212,.97)"]]); ctx.beginPath(); ctx.arc(0, y1 - 9, 9.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#c5d6ee" : "#44607f"; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = D.lin(ctx, -11, 0, 11, 0, [[0, "#1f3f6d"], [0.45, "#5d8bc4"], [1, "#19335a"]]); D.rr(ctx, -11, y0, 22, 20, 5); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(-11, y0 + 13, 22, 1.5); ctx.restore(); }); }
/* boîtier du pH-mètre, écran vert pâle ; v = texte affiché, vif = mesure stable */
function boitier(ctx, x, y, w, h, v, vif, s){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } D.rr(ctx, x, y, w, h, 9); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#4b5e7e"], [1, "#2c3b56"]] : [[0, "#f6f8fb"], [1, "#cdd6e1"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#6d80a0" : "#9aa8ba"; ctx.lineWidth = 1; D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 9); ctx.stroke();
  D.rr(ctx, x + 6, y + 6, w - 12, h - 12, 5); ctx.fillStyle = D.lin(ctx, 0, y + 6, 0, y + h - 6, dk ? [[0, "#0d2a24"], [1, "#123a31"]] : [[0, "#c6dccb"], [1, "#dcecdc"]]); ctx.fill(); ctx.strokeStyle = dk ? "#0a1f1b" : "#7f9486"; ctx.stroke();
  var ink = dk ? "#8df0c4" : "#12352a"; D.T(ctx, "pH", x + 13, y + h / 2, {s:Math.max(12.2, s * 0.58), w:800, c:ink, a:"left"}); D.T(ctx, v, x + w - 13, y + h / 2, {s:s, w:800, c:ink, a:"right"}); }); }
function cable(ctx, x0, y0, x1, y1, m){ D.raw(ctx, function(){ ctx.strokeStyle = D.dk(ctx) ? "#8a97aa" : "#2b333d"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0, y0 + m, x1, y1 - m, x1, y1); ctx.stroke(); }); }
/* acide fort, acide faible : 100 molécules d'acide prises dans chaque bécher ; loupe, sondes de pH, lampe */
var KA = 1.8e-5, NB = 100;
/* molécules en 3D (Å), centrées : [élément, x, y, z], liaisons [i, j, ordre] ; longueurs et angles usuels */
var COL = {H:"#f4f6f9", O:"#d8392e", C:"#4a5361", Cl:"#2f9e58"}, RAY = {H:0.36, O:0.52, C:0.54, Cl:0.72};
var MOLS = {
  hcl:{a:[["Cl", -0.35, 0, 0], ["H", 0.92, 0, 0]], b:[[0, 1, 1]]},
  cl:{a:[["Cl", 0, 0, 0]], b:[]},
  h3o:{a:[["O", 0, 0.08, 0], ["H", 0.93, -0.24, 0], ["H", -0.465, -0.24, 0.805], ["H", -0.465, -0.24, -0.805]], b:[[0, 1, 1], [0, 2, 1], [0, 3, 1]]},
  ac:{a:[["C", -1.35, 0, 0], ["C", 0.15, 0, 0], ["O", 0.84, 0.99, 0], ["O", 0.78, -1.21, 0], ["H", 1.73, -1.02, 0], ["H", -1.71, 1.03, 0], ["H", -1.71, -0.51, 0.89], ["H", -1.71, -0.51, -0.89]], b:[[0, 1, 1], [1, 2, 2], [1, 3, 1], [3, 4, 1], [0, 5, 1], [0, 6, 1], [0, 7, 1]]},
  aco:{a:[["C", -1.3, 0, 0], ["C", 0.23, 0, 0], ["O", 0.8, 1.12, 0], ["O", 0.8, -1.12, 0], ["H", -1.67, 1.03, 0], ["H", -1.67, -0.51, 0.89], ["H", -1.67, -0.51, -0.89]], b:[[0, 1, 1], [1, 2, 1.5], [1, 3, 1.5], [0, 4, 1], [0, 5, 1], [0, 6, 1]]}
};
/* molécule en bâtonnets et boules ; e = px par Å, (a, b) = orientation */
function molecule(ctx, id, x, y, e, a, b){ var m = MOLS[id], ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), P = m.a.map(function(q){ var X1 = q[1] * ca - q[2] * sa, Y1 = q[1] * sa + q[2] * ca, Y2 = Y1 * cb - q[3] * sb, Z2 = Y1 * sb + q[3] * cb; return [x + X1 * e, y - Y2 * e, Z2, q[0]]; });
  D.raw(ctx, function(){ ctx.lineCap = "round"; m.b.forEach(function(l){ var p = P[l[0]], q = P[l[1]], dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1, ox = -dy / n * e * 0.15, oy = dx / n * e * 0.15; ctx.strokeStyle = "#7d8896";
      if (l[2] === 1){ ctx.lineWidth = e * 0.24; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }
      else { ctx.lineWidth = e * 0.13; ctx.beginPath(); ctx.moveTo(p[0] + ox, p[1] + oy); ctx.lineTo(q[0] + ox, q[1] + oy); ctx.stroke(); if (l[2] === 1.5) ctx.setLineDash([e * 0.18, e * 0.2]); ctx.beginPath(); ctx.moveTo(p[0] - ox, p[1] - oy); ctx.lineTo(q[0] - ox, q[1] - oy); ctx.stroke(); ctx.setLineDash([]); } });
    P.slice().sort(function(p, q){ return p[2] - q[2]; }).forEach(function(p){ var r = RAY[p[3]] * e; ctx.fillStyle = D.rad(ctx, p[0] - r * 0.35, p[1] - r * 0.4, r * 0.05, r * 1.05, [[0, D.shade(COL[p[3]], 0.6)], [0.45, COL[p[3]]], [1, D.shade(COL[p[3]], -0.35)]]); ctx.beginPath(); ctx.arc(p[0], p[1], r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = Math.max(0.6, e * 0.045); ctx.stroke(); }); }); }
/* pastilles : molécule intacte (grise, avec son H), ion négatif (vert, −), H₃O⁺ (rouge, +) */
var FO = "#1a5fa8", FA = "#a85a00";   /* acide fort, acide faible */
var CI = "#8592a5", CN = "#0f7a5c", CP = "#c8372d";
function signe(ctx, x, y, r, plus){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = Math.max(1.1, r * 0.34); ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x - r * 0.55, y); ctx.lineTo(x + r * 0.55, y); if (plus){ ctx.moveTo(x, y - r * 0.55); ctx.lineTo(x, y + r * 0.55); } ctx.stroke(); }
function boule(ctx, x, y, r, col){ ctx.fillStyle = D.shade(col, -0.28); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x - r * 0.1, y - r * 0.12, r * 0.84, 0, 6.2832); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.arc(x - r * 0.34, y - r * 0.38, r * 0.26, 0, 6.2832); ctx.fill(); }
function intacte(ctx, x, y, r, a){ boule(ctx, x, y, r, CI); boule(ctx, x + Math.cos(a) * r * 1.15, y - Math.sin(a) * r * 1.15, r * 0.55, "#f1f4f8"); ctx.strokeStyle = "rgba(60,75,95,.55)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * 1.15, y - Math.sin(a) * r * 1.15, r * 0.55, 0, 6.2832); ctx.stroke(); }
function anion(ctx, x, y, r){ boule(ctx, x, y, r, CN); signe(ctx, x, y, r, 0); }
function oxonium(ctx, x, y, r){ boule(ctx, x, y, r, CP); signe(ctx, x, y, r, 1); }
SFA.sim({
  id:"c4-c09-fort-faible", ch:"c09", tag:"Comparaison",
  titre:"Acide fort ou acide faible : même concentration, pH différent",
  resume:"Deux béchers à la même concentration : dans l'acide chlorhydrique, les 100 molécules ont réagi avec l'eau ; dans l'acide éthanoïque, une seule. Le pH-mètre et la lampe le confirment.",
  but:"Promène la loupe dans les deux béchers et cherche les molécules qui ont réagi avec l'eau. Règle ensuite la concentration, la même des deux côtés, et compare le nombre d'ions, les deux pH et la lumière des lampes.",
  aRetenir:"Acide fort : toutes les molécules réagissent avec l'eau, [H₃O⁺] = c. Acide faible : seule une petite partie réagit, [H₃O⁺] est bien plus petite que c. À même concentration, l'acide faible donne moins d'ions H₃O⁺ : son pH est plus élevé.",
  piege:"« Acide fort » ne veut pas dire « acide concentré ». Fort ou faible : quelle part des molécules réagit avec l'eau. Concentré ou dilué : quelle quantité est dissoute par litre. Et plus on dilue un acide faible, plus la part qui réagit est grande.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}), V = D.view(c, 610), tick = D.clock(), G = {}, TF = 27;
    var st = {T:0, r:[1, 1], lx:0.5, ly:0.5, lb:0, so:1, la:1, drag:null, wake:7, nf:0, vu:1};
    var lg = k.slider("Concentration c, la même dans les deux béchers", -3, 0, 0.1, -1, "", function(){ stop(); lire(); }), out = lg.el.parentNode.querySelector("output"); lg.el.setAttribute("aria-label", "Concentration, en puissances de dix");
    k.button("Diluer 10 fois", function(){ stop(); lg.set(Math.max(-3, lg.value - 1)); lire(); }, true);
    var demo = D.demo(k, function(){ drive(0); });
    var ro = k.readouts(["Concentration c", "Acide éthanoïque : part qui a réagi", "pH, acide chlorhydrique", "pH, acide éthanoïque"]), nt = D.note(k);
    function lire(){ out.innerHTML = conc(Math.pow(10, lg.value)) + " <i>mol/L</i>"; }
    function stop(){ demo.stop(); st.r = [1, 1]; st.so = 1; st.la = 1; st.vu = 1; st.wake = 7; }
    function acide(cc){ var h = (-KA + Math.sqrt(KA * KA + 4 * KA * cc)) / 2; return {hF:cc, hf:h, al:h / cc, pF:-Math.log10(cc), pf:-Math.log10(h), n:Math.round(h / cc * NB)}; }
    function conc(v){ var d = v >= 0.995 ? 1 : v >= 0.0995 ? 2 : v >= 0.00995 ? 3 : 4; return D.fx(v, d); }
    function pct(a){ var p = a * 100; return D.fx(p, p < 0.995 ? 2 : p < 9.95 ? 1 : 0); }
    /* place des 100 molécules : suite régulière, hors des électrodes et de la sonde ; o = ordre de réaction, a = orientation */
    var M = []; for (var i0 = 0; i0 < NB; i0++) M.push({u:(i0 % 10 + 0.5 + 0.34 * Math.sin(i0 * 12.9898)) / 10, v:(Math.floor(i0 / 10) + 0.5 + 0.34 * Math.sin(i0 * 78.233 + 1)) / 10, o:(i0 * 37 + 65) % 100, a:i0 * 2.39996});
    var IE = 0; M.forEach(function(m, i){ if (m.o === 0) IE = i; }); M.forEach(function(m, i){ var q = M[IE], dx = m.u - q.u, dy = m.v - q.v, d = Math.hypot(dx, dy); if (i !== IE && d < 0.16){ m.u += dx / d * 0.035; m.v += dy / d * 0.035; } });   /* celle qui réagit la première dans l'acide faible */
    /* démo : tout l'état vient de t */
    function drive(t){ var cc = t < 19.6 ? -1 : D.lerp(-1, -3, D.ease(D.u(t, 19.6, 21.8))); if (Math.abs(lg.value - cc) > 1e-6){ lg.set(cc); lire(); }
      st.r = [D.u(t, 1.8, 4.1), D.u(t, 8.4, 9.1)]; st.so = D.ease(D.u(t, 10.6, 11.4)); st.la = D.u(t, 15.2, 15.7); st.vu = 1;
      var m = M[IE], e; if (t < 6.1){ st.lb = 0; st.lx = 0.46 + 0.2 * Math.sin(t * 0.85 - 0.5); st.ly = 0.54 + 0.12 * Math.sin(t * 1.25); }
      else { e = D.ease(D.u(t, 6.1, 6.9)); st.lb = e; var a0 = 0.46 + 0.2 * Math.sin(6.1 * 0.85 - 0.5), b0 = 0.54 + 0.12 * Math.sin(6.1 * 1.25), g = D.ease(D.u(t, 7.4, 8.4)), wx = D.lerp(a0, 0.3, e), wy = D.lerp(b0, 0.7, e); st.lx = D.lerp(wx, m.u, g); st.ly = D.lerp(wy, m.v, g); } }
    function titre(t){ return D.titre(t, [[0, [["Même concentration, même pH ?"]], ["0,10 mol/L d'acide dans chaque bécher"]],
        [1.8, [["HCl", D.INK], [" réagit avec l'eau", D.INK]], ["chaque molécule donne un ion H₃O⁺ (ralenti)", "chaque molécule donne un H₃O⁺"]],
        [4.1, [["Acide fort : ", D.INK], ["100 sur 100", FO]], ["toutes les molécules de HCl ont réagi"]],
        [6.4, [["Et l'acide éthanoïque ?"]], ["la loupe ne voit que des molécules intactes", "des molécules intactes partout"]],
        [8.6, [["Acide faible : ", D.INK], ["≈ 1 sur 100", FA]], ["une seule molécule a réagi avec l'eau"]],
        [11.4, [["pH 1,00", FO], [" contre ", D.INK], ["pH 2,88", FA]], ["même concentration, mais ≈ 75 fois moins de H₃O⁺", "≈ 75 fois moins d'ions H₃O⁺"]],
        [15.2, [["Peu d'ions : lampe éteinte"]], ["ce sont les ions qui conduisent le courant"]],
        [19.4, [["Et si on dilue 100 fois ?"]], ["c passe de 0,10 à 0,0010 mol/L"]],
        [21.8, [["Acide faible : ", D.INK], ["≈ 13 sur 100", FA]], ["dilué, il réagit davantage, sans devenir fort", "dilué, il réagit davantage"]],
        [24.6, [["Fort ne veut pas dire concentré"]], ["fort : tout réagit ; faible : une petite partie"]]]); }
    /* ---- gestes : la loupe ---- */
    c.pointer(function(type, q){ st.wake = 7; var p = V.pt(q); if (!G.R) return; var on = Math.hypot(p.x - G.lx, p.y - G.ly) < G.R + 4, b = p.y > G.y0 && p.y < G.y1 ? (p.x < G.mid ? 0 : 1) : -1;
      if (type === "move"){ c.cv.style.cursor = on ? "grab" : b >= 0 ? "pointer" : "default"; return; }
      if (type === "down" && (on || b >= 0)){ stop(); st.drag = on ? [p.x - G.lx, p.y - G.ly] : [0, 0]; }
      if (type !== "up" && st.drag){ var x = p.x - st.drag[0], y = p.y - st.drag[1]; st.lb = x < G.mid ? 0 : 1; var B = G.B[st.lb]; st.lx = D.clamp((x - B[0]) / B[2], 0.02, 0.98); st.ly = D.clamp((y - B[1]) / B[3], 0.02, 0.98); }
      if (type === "up") st.drag = null; k.redraw(); });
    function lampe(ctx, x, y, r, b){ D.raw(ctx, function(){ var dk = D.dk(ctx);
        if (b > 0.004){ var R = r * (1.5 + 2.1 * b); ctx.fillStyle = D.rad(ctx, x, y, r * 0.3, R, [[0, "rgba(255,205,70," + (0.85 * Math.min(1, b * 1.4)).toFixed(3) + ")"], [0.45, "rgba(255,205,70," + (0.32 * Math.min(1, b * 1.4)).toFixed(3) + ")"], [1, "rgba(255,205,70,0)"]]); ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.fill(); }
        ctx.fillStyle = D.lin(ctx, x - r * 0.5, 0, x + r * 0.5, 0, [[0, "#6d7a8c"], [0.4, "#dfe5ec"], [1, "#58647a"]]); D.rr(ctx, x - r * 0.48, y + r * 0.8, r * 0.96, r * 0.75, 2); ctx.fill(); ctx.strokeStyle = "rgba(20,30,45,.4)"; ctx.lineWidth = 1; [1.05, 1.3].forEach(function(z){ ctx.beginPath(); ctx.moveTo(x - r * 0.48, y + r * z); ctx.lineTo(x + r * 0.48, y + r * (z - 0.07)); ctx.stroke(); });
        ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = D.rad(ctx, x - r * 0.3, y - r * 0.35, r * 0.1, r * 1.1, [[0, D.mix(dk ? "#5a6c8c" : "#ffffff", "#fffbe2", b)], [1, D.mix(dk ? "#31415e" : "#dbe5f0", "#ffd24d", Math.min(1, b * 1.3))]]); ctx.fill(); ctx.strokeStyle = dk ? "#9fb0c8" : "#6d7f97"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.strokeStyle = D.mix(dk ? "#a9b8d0" : "#6b7686", "#ff8a00", Math.min(1, b * 2)); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - r * 0.22, y + r * 0.8); ctx.lineTo(x - r * 0.4, y); for (var z = 0; z < 5; z++) ctx.lineTo(x - r * 0.4 + r * 0.2 * (z + 0.5), y + (z % 2 ? 0.14 : -0.2) * r); ctx.lineTo(x + r * 0.4, y); ctx.lineTo(x + r * 0.22, y + r * 0.8); ctx.stroke(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, cc = Math.pow(10, lg.value), Q = acide(cc), i;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [["pH " + D.fx(Q.pF, 2), FO], [" contre ", D.INK], ["pH " + D.fx(Q.pf, 2), FA]], ["c = " + conc(cc) + " mol/L des deux côtés : " + rap(Q) + " fois plus de H₃O⁺ dans le fort", "à " + conc(cc) + " mol/L : " + rap(Q) + " fois plus de H₃O⁺ à gauche", rap(Q) + " fois plus de H₃O⁺ à gauche"]);
      /* ---- scène ---- */
      var sy = 90, sh = 412, gap = mob ? 10 : 18, bw = (W - 20 - 24 - gap) / 2, bh = 218, by = sy + 366, byt = by - bh, X0 = [22, 22 + bw + gap], LV = 0.86, yl = by - (bh - 4) * LV; D.card(ctx, 10, sy, W - 20, sh);
      D.raw(ctx, function(){ D.line(ctx, [[20, by + 1.5], [W - 20, by + 1.5]], dk ? "#3a4c6b" : "#b9c6d6", 2.4); });
      var NM = [["acide chlorhydrique", "HCl", FO], ["acide éthanoïque", "CH₃COOH", FA]], z = 3, R = mob ? 50 : 66; G.B = []; G.mid = W / 2; G.y0 = yl; G.y1 = by; G.R = R;
      var rp = mob ? 4.3 : 5.4, mol = [];
      [0, 1].forEach(function(b){ var x = X0[b], xm = x + bw / 2, n = b ? Q.n : NB, al = b ? Q.al : 1, ion = b ? Q.hf : Q.hF, pH = b ? Q.pf : Q.pF, B = [x + 12, yl + 14, bw - 24, by - 14 - yl - 14]; G.B.push(B);
        /* lampe et électrodes : le courant passe par les ions */
        var iy = sy + 78, xl = x + (mob ? 24 : 34), r = mob ? 14 : 17, xe = [x + (mob ? 15 : 20), x + (mob ? 33 : 48)], be = yl + 42, I = ion / (ion + 0.01), br = st.la * I * I, xs = x + bw - (mob ? 22 : 30), lw = mob ? 88 : 104, lx0 = x + bw - lw;
        D.raw(ctx, function(){ var fil = dk ? "#8a97aa" : "#2b333d"; D.line(ctx, [[xl - r * 0.4, iy + r * 1.5], [xe[0], iy + r * 1.5 + 9], [xe[0], byt + 8]], fil, 2); D.line(ctx, [[xl + r * 0.4, iy + r * 1.5], [xe[1], iy + r * 1.5 + 9], [xe[1], byt + 8]], fil, 2); });
        ctx.save(); D.rr(ctx, 11, sy + 1, W - 22, sh - 2, 12); ctx.clip(); lampe(ctx, xl, iy, r, br); ctx.restore();
        D.fit(ctx, [NM[b][0]], xm, sy + 17, bw, {s:mob ? 14.5 : 17, w:800, c:NM[b][2]}); D.fit(ctx, [(mob ? "c = " : NM[b][1] + ", ") + conc(cc) + " mol/L"], xm, sy + 37, bw, {s:mob ? 13.5 : 14.5, w:700});
        var ca = D.lerp(byt - 26, byt + 8, st.so), ti = ca + 78;
        cable(ctx, x + bw - lw * 0.5, iy + 16, xs, ca + 2, 14); boitier(ctx, lx0, iy - 20, lw, 38, st.so > 0.95 ? D.fx(pH, 2) : "–,–", 0, mob ? 18 : 24);
        /* molécules */
        var L = []; for (i = 0; i < NB; i++){ var m = M[i], sp = 1 + (i % 3) * 0.25, wx = Math.sin(st.T * 0.8 * sp + i * 1.9) * 3.2, wy = Math.cos(st.T * 0.7 * sp + i * 2.7) * 3.2, px = B[0] + m.u * B[2] + wx, py = B[1] + m.v * B[3] + wy, rg = m.o + 0.5, u = m.o < n ? D.clamp((st.r[b] * (n + 6) - m.o) / 6, 0, 1) : 0; L.push([px, py, u, m.a + st.T * 0.25 * (i % 2 ? 1 : -1), i]); } mol.push(L);
        becher(ctx, x, byt, bw, bh, LV, dk ? "rgba(70,118,178,.42)" : "rgba(205,226,245,.92)", function(){
          D.raw(ctx, function(){ xe.forEach(function(q){ ctx.fillStyle = D.lin(ctx, q - 4, 0, q + 4, 0, [[0, "#3a424d"], [0.4, "#8b95a3"], [1, "#2b323b"]]); D.rr(ctx, q - 4, byt + 6, 8, be - byt - 6, 2); ctx.fill(); }); });
          sonde(ctx, xs, ca, ti, mob ? 0.8 : 1);
          D.raw(ctx, function(){ L.forEach(function(q){ var u = D.ease(q[2]), s = rp * 0.98; if (u <= 0) intacte(ctx, q[0], q[1], rp, q[3]); else { var d = s * (0.6 + 0.55 * u); anion(ctx, q[0] - Math.cos(q[3]) * d, q[1] + Math.sin(q[3]) * d, rp * (0.8 + 0.15 * u)); oxonium(ctx, q[0] + Math.cos(q[3]) * d, q[1] - Math.sin(q[3]) * d, rp * (0.55 + 0.4 * u)); } }); }); }, false);
        ctx.save(); ctx.beginPath(); ctx.rect(x - 8, byt - 40, bw + 16, 40); ctx.clip(); if (ca < byt) sonde(ctx, xs, ca, ti, mob ? 0.8 : 1); ctx.restore();
        /* bilan sous le bécher */
        var fini = !on || (b ? t >= 8.6 : t >= 4.1), nb = b ? (n < 1 ? "≈ " + D.fx(al * 1000, 0) + " sur 1\u202f000 ont réagi" : "≈ " + n + " sur 100 " + (n > 1 ? "ont" : "a") + " réagi") : "100 sur 100 ont réagi"; if (on && b && t > 19.4 && t < 21.8) nb = "≈ ? sur 100"; D.fit(ctx, [fini ? nb : "? sur 100"], xm, by + 22, bw + 4, {s:mob ? 14 : 17, w:800, c:fini ? NM[b][2] : D.MUT});
      });
      /* ---- loupe ---- */
      var B0 = G.B[0], B1 = G.B[1], ax = D.lerp(B0[0] + st.lx * B0[2], B1[0] + st.lx * B1[2], st.lb), ay = B0[1] + st.ly * B0[3], cx = D.clamp(ax, 14 + R, W - 14 - R), cy = D.clamp(ay, yl + R * 0.4, by - R * 0.95), LL = mol[st.lb < 0.5 ? 0 : 1], idb = st.lb < 0.5 ? 0 : 1; G.lx = cx; G.ly = cy;
      D.raw(ctx, function(){ var an = 0.72, hx = cx + Math.cos(an) * R, hy = cy + Math.sin(an) * R, L1 = R * 0.62; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; D.line(ctx, [[hx, hy], [hx + Math.cos(an) * L1, hy + Math.sin(an) * L1]], "#2b3b55", mob ? 9 : 11); D.disc(ctx, cx, cy, R + 3, dk ? "#c5d2e6" : "#41546f"); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.clip(); ctx.fillStyle = D.rad(ctx, cx - R * 0.3, cy - R * 0.4, R * 0.1, R * 1.5, dk ? [[0, "#27456d"], [1, "#182c48"]] : [[0, "#fbfdff"], [1, "#d3e4f4"]]); ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
        var e = mob ? 7.6 : 9.4;
        LL.forEach(function(q){ var X1 = cx + (q[0] - ax) * z, Y1 = cy + (q[1] - ay) * z, u = D.ease(q[2]), a = q[3], dd = e * (1.15 + 0.95 * u); if (Math.hypot(X1 - cx, Y1 - cy) > R + e * 4.4) return;
          if (u < 0.5) molecule(ctx, idb ? "ac" : "hcl", X1, Y1, e, a, 0.5 + Math.sin(st.T * 0.5 + q[4]) * 0.5);
          else { var xa = X1 - Math.cos(a) * dd, ya = Y1 + Math.sin(a) * dd, xb = X1 + Math.cos(a) * dd, yb = Y1 - Math.sin(a) * dd, rh = e * (idb ? 2.05 : 1.25);
            D.disc(ctx, xa, ya, rh, "rgba(15,122,92,.2)"); D.disc(ctx, xb, yb, e * 1.55, "rgba(200,55,45,.2)"); molecule(ctx, idb ? "aco" : "cl", xa, ya, e, a + 3.1416, 0.5); molecule(ctx, "h3o", xb, yb, e, a, 0.7);
            D.disc(ctx, xa - rh * 0.72, ya - rh * 0.72, e * 0.62, CN); signe(ctx, xa - rh * 0.72, ya - rh * 0.72, e * 0.62, 0); D.disc(ctx, xb + e * 1.15, yb - e * 1.15, e * 0.62, CP); signe(ctx, xb + e * 1.15, yb - e * 1.15, e * 0.62, 1); } });
        ctx.fillStyle = D.lin(ctx, cx - R, cy - R, cx + R * 0.4, cy + R * 0.2, [[0, "rgba(255,255,255,.30)"], [0.5, "rgba(255,255,255,.04)"], [1, "rgba(255,255,255,0)"]]); ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R); ctx.restore();
        ctx.strokeStyle = dk ? "#e8eef8" : "#ffffff"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(cx, cy, R - 0.4, 0, 6.2832); ctx.stroke(); });
      if (!on && !st.drag) D.appel(ctx, cx, cy, R + 4, D.ORANGE, st.T);
      /* ---- équations, avec les pastilles : c'est la légende ---- */
      var ey = 508, eh = 92; D.card(ctx, 10, ey, W - 20, eh); eqn(ctx, W, ey + 30, 0, mob, dk); D.raw(ctx, function(){ D.line(ctx, [[22, ey + 47], [W - 22, ey + 47]], dk ? "rgba(130,160,210,.18)" : "rgba(19,35,58,.09)", 1); }); eqn(ctx, W, ey + 75, 1, mob, dk);
      V.end();
      /* ---- cases et note ---- */
      var kA = !on || t >= 8.6 && !(t > 19.4 && t < 21.8), kP = !on || t >= 11.4;
      ro.set(0, conc(cc) + " mol/L"); ro.set(1, kA ? "≈ " + pct(Q.al) + " %" : "?"); ro.set(2, kP ? D.fx(Q.pF, 2) : "?"); ro.set(3, kP ? D.fx(Q.pf, 2) : "?");
      var ex = " <i>On dessine 100 molécules d'acide prises dans chaque bécher, sans l'eau. pH de l'acide éthanoïque calculé avec K<sub>a</sub> = 1,8·10<sup>−5</sup> à 25 °C (hors programme, sert au calcul). Lampe : modèle simplifié.</i>";
      if (on && t < 8.6) nt("Les deux béchers contiennent la même quantité d'acide par litre. La loupe cherche les molécules qui ont réagi avec l'eau." + ex);
      else if (on && t >= 19.4 && t < 21.8) nt("On ajoute de l'eau : la concentration baisse de la même façon des deux côtés." + ex);
      else nt("[H₃O⁺] : " + mM(Q.hF) + " mmol/L dans l'acide chlorhydrique, ≈ " + mM(Q.hf) + " mmol/L dans l'acide éthanoïque. " + (Q.n < 1 ? "À cette concentration, moins d'une molécule d'acide éthanoïque sur 100 a réagi : ici, tu n'en verras aucune." : lg.value <= -2 ? "Plus l'acide éthanoïque est dilué, plus la part qui réagit est grande ; il reste un acide faible, car il ne réagit pas en entier." : "L'acide éthanoïque est aussi concentré que l'autre, mais il réagit peu : c'est cela, un acide faible.") + ex, "ok");
    }
    function mM(v){ v *= 1000; return D.nz(v, v < 0.995 ? 2 : v < 99.5 ? 1 : 0); }
    function rap(Q){ var q = Q.hF / Q.hf; return "≈ " + D.nz(q, q < 9.95 ? 1 : 0); }
    /* une équation : [texte, pastille] ; flèche simple (réaction totale) ou double (partielle) */
    function eqn(ctx, W, y, b, mob, dk){ var s = mob ? 13.4 : 16.5, r = mob ? 5 : 6.4, F = b ? ["CH₃COOH", "CH₃COO⁻"] : ["HCl", "Cl⁻"], L = [["p", 0], [F[0]], [" + H₂O "], ["f"], ["p", 1], [F[1]], ["  +  "], ["p", 2], ["H₃O⁺"]], fl = mob ? 30 : 46, w, x;
      function lar(q){ return q[0] === "p" ? r * (q[1] ? 2.7 : 3.4) : q[0] === "f" ? fl + 8 : D.tw(ctx, q[0], s, 800); } do { w = L.reduce(function(a, q){ return a + lar(q); }, 0); s -= 0.2; } while (w > W - 46 && s > 12.3);
      x = Math.max(22, W / 2 - w / 2); L.forEach(function(q){ var l = lar(q); if (q[0] === "f") D.T(ctx, b ? "partielle" : "totale", x + 4 + fl / 2, y - 17, {s:mob ? 13 : 14, w:800, c:b ? FA : FO}); if (q[0] === "p") D.raw(ctx, function(){ if (!q[1]) intacte(ctx, x + r, y, r, 0.5); else (q[1] === 1 ? anion : oxonium)(ctx, x + r, y, r); });
        else if (q[0] === "f"){ if (b){ D.line(ctx, [[x + 4, y - 3], [x + 4 + fl, y - 3], [x + fl - 3, y - 8]], D.INK, 1.8); D.line(ctx, [[x + 4 + fl, y + 3], [x + 4, y + 3], [x + 11, y + 8]], D.INK, 1.8); } else D.arrow(ctx, x + 4, y, x + 4 + fl, y, D.INK, 2.2, 8); }
        else D.T(ctx, q[0], x, y, {s:s, w:800, a:"left"}); x += l; });
}
    lire(); drive(0); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = Math.min(tick(), 0.4); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 c4-c09-fort-faible> */
