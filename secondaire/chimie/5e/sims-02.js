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
/* Chapitre 2 · Liaisons covalente, ionique et métallique */
SFA.sim({
  id: "c5-c02-delta-en", ch: "c02", tag: "Classique",
  titre: "ΔEN : quelle liaison entre ces deux atomes ?",
  resume: "Deux atomes au choix : la différence d'électronégativité donne le type de liaison.",
  but: "Choisis deux atomes. Regarde le nuage d'électrons se déplacer vers l'atome le plus électronégatif et lis le type de liaison. Essaie Na–Cl, H–Cl, C–H, Cl–Cl, H–F.",
  aRetenir: "ΔEN < 0,5 : covalente apolaire. 0,5 ≤ ΔEN < 1,7 : covalente polaire (δ⁺ sur l'atome le moins électronégatif, δ⁻ sur l'autre). ΔEN ≥ 1,7 avec un métal : liaison ionique. Deux métaux : liaison métallique.",
  piege: "Les seuils 0,5 et 1,7 sont conventionnels : il n'y a pas deux catégories étanches mais un passage progressif. H–F (ΔEN = 1,8) dépasse 1,7 mais HF est une vraie molécule covalente très polaire, sans ions. Et les valeurs d'électronégativité sont arrondies (échelle de Pauling).",
  build: function(k, S){
    var pal = S.draw.palette, EN = C5.EN;
    var metals = {Li: 1, Be: 1, Na: 1, Mg: 1, Al: 1, K: 1, Ca: 1};
    var names = ["H","Li","Be","B","C","N","O","F","Na","Mg","Al","Si","P","S","Cl","K","Ca","Br","I"];
    var opts = names.map(function(x){ return [x, x + " (" + S.fmt(EN[x], 1) + ")"]; });
    var c = k.canvas(360);
    var a = k.select("Atome A", opts, "Na"), b = k.select("Atome B", opts, "Cl");
    var ro = k.readouts(["EN de A", "EN de B", "ΔEN", "Type de liaison"]);
    var nt = k.note("", "");
    var cibles = [
      {t: "Trouve une liaison covalente apolaire entre deux atomes DIFFÉRENTS (ΔEN < 0,5).", ok: function(r){ return r.type === "covalente apolaire" && r.A !== r.B; }},
      {t: "Trouve une liaison covalente polaire (0,5 ≤ ΔEN < 1,7).", ok: function(r){ return r.type === "covalente polaire"; }},
      {t: "Trouve une liaison ionique (métal + non-métal, ΔEN ≥ 1,7).", ok: function(r){ return r.type === "ionique"; }},
      {t: "Trouve une liaison entre deux non-métaux avec ΔEN ≥ 1,7 (indice : le fluor).", ok: function(r){ return !r.any && r.d >= 1.7; }}
    ], ci = -1;
    var dn = k.note("Appuie sur « Défi suivant » pour une mission, ou explore librement.", "");
    k.button("Défi suivant", function(){ ci = (ci + 1) % cibles.length; }, true);
    var T = 0; var lp = k.loop(function(dt, t){ T = t; k.redraw(); }); lp.play();
    var rnd = C5.rng(11), pts = []; for (var i = 0; i < 70; i++){ var u = rnd() || 0.5, v = rnd(); pts.push({gx: Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v), gy: Math.sqrt(-2 * Math.log(u)) * Math.sin(6.2832 * v), ph: rnd() * 6.28}); }
    var cobj = function(x){ return metals[x] ? "#c9d2de" : C5.CPK[x] || "#cfe4d8"; };
    k.draw(function(){
      var A = a.value, B = b.value, eA = EN[A], eB = EN[B], d = Math.round(Math.abs(eA - eB) * 10) / 10;
      var both = metals[A] && metals[B], any = metals[A] || metals[B], type;
      if (both) type = "métallique"; else if (d < 0.5) type = "covalente apolaire"; else if (d < 1.7) type = "covalente polaire"; else type = any ? "ionique" : "covalente très polaire";
      c.clear(); var ctx = c.ctx, cx = c.W / 2, cy = 105;
      var left = eA <= eB ? A : B, right = eA <= eB ? B : A, ionic = type === "ionique";
      var rr = Math.min(40, c.W / 9), dist = Math.min(170, c.W * 0.42) + (ionic ? 20 : 0), xl = cx - dist / 2, xr = cx + dist / 2;
      var rl = ionic ? rr * 0.72 : rr, rrr = ionic ? rr * 1.2 : rr;
      /* nuage électronique : points qui vibrent, décalés vers l'atome le plus électronégatif */
      var s = both ? 0 : ionic ? 1 : Math.min(1, d / 2.0);
      var ccx = both ? cx : ionic ? xr : cx + s * dist * 0.4;
      S.draw.glow(c, xl, cy, rl * 2, ionic || d < 0.5 && !both ? "#9fb4d6" : pal.acc, 0.25 + (1 - s) * 0.1);
      C5.atom(c, xl, cy, rl, cobj(left), left); C5.atom(c, xr, cy, rrr, cobj(right), right);
      if (!both){
        for (var i = 0; i < pts.length; i++){
          var p = pts[i], sig = ionic ? rrr * 0.55 : 22 + (1 - s) * 22;
          var px = ccx + p.gx * sig * (ionic ? 1 : 1.5) + Math.sin(T * 3 + p.ph) * 2, py = cy + p.gy * sig * 0.75 + Math.cos(T * 2.6 + p.ph) * 2;
          S.draw.dot(c, px, py, 2.3, "rgba(31,75,158,.8)");
        }
      } else {
        for (var j = 0; j < 40; j++){ var q = pts[j], mx = xl - dist * 0.55 + ((q.ph * 40 + T * 40 + j * 9) % (dist * 2.1)), my = cy - rr - 6 + ((j * 37) % 100) / 100 * (2 * rr + 12); S.draw.dot(c, mx, my, 2.3, "rgba(31,75,158,.7)"); }
      }
      /* charges partielles ou ions */
      if (ionic){ S.draw.label(c, "+", xl, cy - rl - 18, {color: pal.red, size: 15}); S.draw.label(c, "−", xr, cy - rrr - 18, {color: pal.acc, size: 15}); }
      else if (!both && d >= 0.5){ S.draw.label(c, "δ⁺", xl, cy - rl - 18, {color: pal.red, size: 14}); S.draw.label(c, "δ⁻", xr, cy - rrr - 18, {color: pal.acc, size: 14}); }
      S.draw.text(c, "EN " + S.fmt(EN[left], 1), xl, cy + rl + 16, {size: 12, color: pal.grey}); S.draw.text(c, "EN " + S.fmt(EN[right], 1), xr, cy + rrr + 16, {size: 12, color: pal.grey});
      var cap = both ? "électrons de valence partagés par tous les atomes du métal" : ionic ? "l'électron a été transféré : cation + anion" : d < 0.5 ? "nuage centré : pas de charges partielles" : "nuage attiré vers l'atome le plus électronégatif";
      S.draw.text(c, cap, cx, cy + 92, {size: 12.5, color: pal.ink});
      if (!both && d >= 0.5 && !ionic) S.draw.arrow(c, xl, cy - rl - 42, xr, cy - rl - 42, pal.ink, 2);
      /* échelle de ΔEN */
      var bx0 = 24, bx1 = c.W - 24, by = 250, X = function(v){ return bx0 + v / 3.3 * (bx1 - bx0); };
      S.draw.panel(c, 8, by - 40, c.W - 16, 100, {shadow: false});
      var zones = [[0, 0.5, "#dfe5ee", "apolaire"], [0.5, 1.7, "#cfe9db", "polaire"], [1.7, 3.3, "#f7dcae", "ionique (métal + non-métal)"]];
      zones.forEach(function(z){ ctx.fillStyle = z[2]; ctx.fillRect(X(z[0]), by, X(z[1]) - X(z[0]), 14); S.draw.text(c, z[3], (X(z[0]) + X(z[1])) / 2, by + 28, {size: 12, color: pal.grey}); });
      [0, 0.5, 1.7, 3.3].forEach(function(v){ S.draw.text(c, S.fmt(v, 1), X(v), by + 46, {size: 11, color: pal.grey}); });
      S.draw.dot(c, X(Math.min(d, 3.3)), by + 7, 9, pal.red); S.draw.label(c, "ΔEN = " + S.fmt(d, 1), Math.min(bx1 - 40, Math.max(bx0 + 40, X(d))), by - 17, {color: pal.red});
      ro.set(0, S.fmt(eA, 1)); ro.set(1, S.fmt(eB, 1)); ro.set(2, S.fmt(d, 1)); ro.set(3, type);
      if ((A === "H" && B === "F") || (A === "F" && B === "H")) nt.set("ΔEN = 1,8 ≥ 1,7, mais ce sont deux non-métaux : HF est une molécule covalente très polaire, pas un cristal d'ions.", "warn");
      else if (type === "métallique") nt.set("Deux métaux : les électrons de valence sont délocalisés dans tout le solide.", "");
      else if (ionic) nt.set("Le métal cède son électron, le non-métal le capte : cation (plus petit) + anion (plus gros), attirés par la force électrique.", "");
      else if (A === B) nt.set("Deux atomes identiques : ΔEN = 0, les électrons sont partagés également (ex. Cl₂, H₂).", "ok");
      else nt.set(type === "covalente apolaire" ? "ΔEN petit : le nuage reste quasi centré." : "Le nuage est attiré vers l'atome le plus électronégatif : charges partielles δ⁺ et δ⁻.", "");
      if (ci >= 0){ var r = {type: type, A: A, B: B, d: d, any: any}, good = cibles[ci].ok(r); dn.set("<b>Défi.</b> " + cibles[ci].t + (good ? " ✔ Réussi : " + A + "–" + B + ", ΔEN = " + S.fmt(d, 1) + "." : ""), good ? "ok" : ""); }
    });
  }
});

/* <v8 c5-c02-energie-liaison> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux atomes qu'on écarte à la souris ; le noyau de droite est toujours à la verticale du point du graphe, le creux d'énergie se trace, la liaison casse */
var LI = {
  HH: {n: "H–H", o: 1, a: "H", b: "H", r0: 74, D: 436}, ClCl: {n: "Cl–Cl", o: 1, a: "Cl", b: "Cl", r0: 199, D: 243}, HCl: {n: "H–Cl", o: 1, a: "H", b: "Cl", r0: 127, D: 431}, O2: {n: "O=O", o: 2, a: "O", b: "O", r0: 121, D: 498},
  N2: {n: "N≡N", o: 3, a: "N", b: "N", r0: 110, D: 945}, CC: {n: "C–C", o: 1, a: "C", b: "C", r0: 154, D: 348}, CdC: {n: "C=C", o: 2, a: "C", b: "C", r0: 134, D: 614}, CtC: {n: "C≡C", o: 3, a: "C", b: "C", r0: 120, D: 839}
};
var AT = {H: ["#dfe8f3", 29, "#13233a"], C: ["#3f4a59", 44, "#ffffff"], N: ["#2f5fd0", 40, "#ffffff"], O: ["#d63a2f", 41, "#ffffff"], Cl: ["#3f9b57", 58, "#ffffff"]};   /* couleur, rayon dessiné (pm), couleur du symbole */
var AM = 0.02, TRIO = [["CC", D.GREEN], ["CdC", D.OTX], ["CtC", D.RED]];   /* pm⁻¹ : même paramètre pour toutes les liaisons (modèle simplifié) */
function EN(b, x){ var u = Math.exp(-AM * (x - b.r0)); return b.D * ((1 - u) * (1 - u) - 1); }
function rMin(b){ return b.r0 - 40; }          /* plus près, la répulsion est trop forte : l'énergie dépasse 0,5 fois D */
function rMax(b){ return Math.ceil((b.r0 + 270) / 10) * 10; }   /* là, il reste moins de 1 % de l'énergie de liaison */
SFA.sim({
  id: "c5-c02-energie-liaison", ch: "c02", tag: "Graphe",
  titre: "Écarte deux atomes : combien coûte la liaison ?",
  resume: "Tire sur un atome : le creux d'énergie se trace, puis la liaison casse. Longueur et énergie de liaison se lisent au fond du creux.",
  but: "Attrape l'atome de droite et déplace-le : le point du graphe le suit et trace la courbe d'énergie. Trouve la distance où l'énergie est la plus basse, puis écarte les atomes jusqu'à casser la liaison. Compare ensuite les liaisons simple, double et triple entre carbones.",
  aRetenir: "Il existe une distance où l'énergie est minimale : c'est la longueur de liaison. La profondeur du creux est l'énergie de liaison : c'est l'énergie à FOURNIR pour séparer les atomes. Plus la liaison est multiple, plus elle est courte et plus elle est forte.",
  piege: "Casser une liaison COÛTE de l'énergie (elle ne s'en libère pas) ; c'est la formation d'une liaison qui en libère. L'énergie de liaison n'est pas l'enthalpie d'une réaction. La courbe est un modèle simplifié (type Morse) ; les longueurs et les énergies de liaison sont des moyennes arrondies.",
  build: function(k, S){
    var c = k.canvas(600, {studio: true}), V = D.view(c, 600), tick = D.clock(), G = {}, TF = 26.8;
    var st = {id: "HH", r: 350, lo: 350, hi: 350, cmp: false, al: [1, 1, 1], four: 1, T: 0, drag: null, rel: 0, v: 0, wake: 6};
    var sel = k.select("Liaison", Object.keys(LI).map(function(x){ return [x, LI[x].n]; }), "HH", function(v){ stop(); st.cmp = false; cmp.set(false); choisir(v, st.r); });
    var sl = k.slider("Distance entre les noyaux r", 34, 350, 1, 350, "pm", function(v){ stop(); st.cmp = false; cmp.set(false); st.rel = 0; bouge(v); });
    var cmp = k.toggle("Comparer C–C, C=C et C≡C", false, function(v){ stop(); st.cmp = v; st.rel = 0; st.al = [1, 1, 1]; });
    k.button("Lâcher l'atome", function(){ stop(); if (st.cmp){ st.cmp = false; cmp.set(false); } st.rel = 1; st.v = 0; }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["Énergie E(r)", "Longueur de liaison", "Énergie de liaison", "Situation"]), nt = D.note(k);
    function bornes(){ var b = LI[st.id]; sl.el.min = rMin(b); sl.el.max = rMax(b); }
    /* on garde la distance, ramenée dans les bornes de la nouvelle liaison ; la courbe est à retracer */
    function choisir(id, r){ st.id = id; sel.set(id); bornes(); st.rel = 0; var b = LI[id]; st.r = D.clamp(r, rMin(b), rMax(b)); st.lo = st.hi = st.r; sl.set(Math.round(st.r)); }
    function bouge(r){ var b = LI[st.id]; st.r = D.clamp(r, rMin(b), rMax(b)); st.lo = Math.min(st.lo, st.r); st.hi = Math.max(st.hi, st.r); sl.set(Math.round(st.r)); }
    function trouve(){ return st.lo <= LI[st.id].r0 + 1 && st.hi >= LI[st.id].r0 - 1; }
    function stop(){ if (demo.on){ st.al = [1, 1, 1]; st.r = Math.round(st.r); st.lo = Math.min(st.lo, st.r); } demo.stop(); st.four = 1; }
    function start(){ st.id = "HH"; sel.set("HH"); bornes(); st.rel = 0; st.drag = null; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var r, e = D.ease, q; st.cmp = t >= 14.6; if (cmp.value !== st.cmp) cmp.set(st.cmp);
      if (t < 3.7) r = D.lerp(350, 74, e(D.u(t, 0.4, 3.7))); else if (t < 5.4) r = D.lerp(74, 40, e(D.u(t, 3.7, 4.6)));
      else if (t < 7.7){ q = t - 5.4; r = 74 - 34 * Math.exp(-q * 5.5) * Math.cos(q * 13); if (q > 1.2) r = 74; } else r = D.lerp(74, 350, e(D.u(t, 7.7, 10.5)));
      st.r = r; st.hi = 350; st.lo = t < 3.7 ? r : t < 4.6 ? Math.min(74, r) : 40; st.four = D.u(t, 7.7, 8);
      st.al = [D.u(t, 16.1, 16.6), D.u(t, 18.1, 18.6), D.u(t, 20.1, 20.6)]; sl.set(Math.round(r)); }
    function titre(t){ return D.titre(t, [[0, "Que vaut une liaison H–H ?", ["deux atomes d'hydrogène, d'abord loin l'un de l'autre", "deux atomes d'hydrogène, d'abord loin"]],
        [1.5, [["Ils s'attirent : l'énergie baisse", D.GREEN]], ["se lier libère de l'énergie"]],
        [3.9, [["Trop près : ils se repoussent", D.RED]], ["l'énergie remonte très vite"]],
        [5.7, [["Le creux est à 74 pm", D.GREEN]], ["c'est la longueur de la liaison H–H (1 pm = 10^{−12} m)", "c'est la longueur de la liaison H–H"]],
        [7.7, "On tire : l'énergie remonte", ["pour écarter les atomes, il faut en fournir"]],
        [10.4, [["Casser H–H coûte 436 kJ/mol", D.RED]], ["c'est l'énergie de liaison : du fond du creux jusqu'à 0", "l'énergie de liaison : du creux jusqu'à 0"]],
        [14.6, "Et une liaison multiple ?", ["trois liaisons entre deux carbones, sur le même graphe", "trois liaisons entre deux carbones"]],
        [16.1, [["C–C : 154 pm, 348 kJ/mol", D.GREEN]], ["un doublet partagé : liaison simple"]],
        [18.1, [["C=C : 134 pm, 614 kJ/mol", D.OTX]], ["deux doublets partagés : liaison double"]],
        [20.1, [["C≡C : 120 pm, 839 kJ/mol", D.RED]], ["trois doublets partagés : liaison triple"]],
        [22.3, "Multiple : plus courte, plus forte", ["mais C=C ne vaut pas deux C–C : 614 < 2 × 348", "mais 614 < 2 × 348 : pas le double"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), i; if (type !== "move") st.wake = 6;
      if (type === "down"){ if (st.cmp){ for (i = 0; i < 3; i++) if (Math.abs(p.y - G.rang[i]) < 31 && p.y < 292){ stop(); st.cmp = false; cmp.set(false); choisir(TRIO[i][0], LI[TRIO[i][0]].r0); k.redraw(); return; } return; }
        var d = Math.hypot(p.x - G.bx, p.y - G.by); if (d < G.br + 14) st.drag = p.x - G.bx; else if (p.y > 300 && p.x > G.L - 6 && Math.abs(p.x - G.bx) < 40) st.drag = p.x - G.bx; else if (p.y > 300 && p.x > G.L - 6) st.drag = 0; else return;
        stop(); st.rel = 0; if (p.y > 300) bouge(Math.round((p.x - st.drag - G.L) / G.sc)); k.redraw(); }
      else if (type === "drag" && st.drag !== null){ bouge(Math.round((p.x - st.drag - G.L) / G.sc)); k.redraw(); }
      else if (type === "up") st.drag = null;
      else if (type === "move") c.cv.style.cursor = st.cmp ? (p.y > 90 && p.y < 292 ? "pointer" : "") : Math.hypot(p.x - G.bx, p.y - G.by) < G.br + 14 || p.y > 300 && Math.abs(p.x - G.bx) < 24 ? "grab" : ""; });
    /* ---- dessin ---- */
    function boule(ctx, x, y, r, col, t, tc){ D.raw(ctx, function(){ ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 4; }
        ctx.fillStyle = D.rad(ctx, x - r * 0.34, y - r * 0.4, r * 0.06, r * 1.12, [[0, D.shade(col, 0.62)], [0.42, col], [1, D.shade(col, -0.4)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
        ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s: Math.max(14, Math.min(26, r * 0.82)), w: 800, c: tc}); }); }
    /* nuage électronique : plus dense entre les noyaux quand la liaison est formée */
    function nuage(ctx, x, y, r, al){ var col = D.dk(ctx) ? "#7db4f5" : "#3f7fc9"; D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x, y, 0, r, [[0, D.rgba(col, 0.42 * al)], [0.55, D.rgba(col, 0.24 * al)], [1, D.rgba(col, 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }); }
    /* doublets liants : o traits ; s = force de la liaison (0 à 1), br = rupture (0 à 1) */
    function lien(ctx, x0, x1, y, o, s, br, w){ var i, g = w * 1.75, L = x1 - x0; if (L < 2) return; D.raw(ctx, function(){ for (i = 0; i < o; i++){ var yy = y + (i - (o - 1) / 2) * g, ww = w * (0.28 + 0.72 * s), col = D.mix(D.dk(ctx) ? "#cfe0f8" : "#33465f", "#e08a1e", D.u(s, 0.75, 0.2)), m = L / 2;
          if (br <= 0) D.line(ctx, [[x0, yy], [x1, yy]], col, ww); else if (br < 1){ var h = m * (1 - br) * 0.92; ctx.save(); ctx.globalAlpha *= 1 - br * 0.7; D.line(ctx, [[x0, yy], [x0 + h, yy]], col, ww); D.line(ctx, [[x1 - h, yy], [x1, yy]], col, ww); ctx.restore(); } } }); }
    /* autres liaisons d'un carbone (amorces) */
    function amorces(ctx, x, y, r, o, sg){ var A = o === 1 ? [-1.92, 1.92, 2.75] : o === 2 ? [-2.09, 2.09] : [Math.PI]; D.raw(ctx, function(){ A.forEach(function(a){ var cx = -Math.cos(a) * sg, sy = Math.sin(a), col = D.dk(ctx) ? "#8fa3c2" : "#7a8799", x1 = x - cx * r * 1.75, y1 = y + sy * r * 1.75; ctx.save(); ctx.strokeStyle = D.lin(ctx, x - cx * r * 0.8, y + sy * r * 0.8, x1, y1, [[0, D.rgba(col, 0.95)], [1, D.rgba(col, 0)]]); ctx.lineWidth = Math.max(3, r * 0.17); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }); }); }
    function num(v){ return D.fx(Math.abs(v) < 0.5 ? 0 : v, 0); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, b = LI[st.id], r = st.r, E = EN(b, r), s = D.clamp(-E / b.D, 0, 1), loin = r > b.r0 && s < 0.01, pile = Math.abs(r - b.r0) < 1.5, vu = trouve(), i;
      var L = mob ? 72 : 90, R = W - (mob ? 50 : 66), xm = st.cmp ? 420 : rMax(b), sc = (R - L) / xm, X = function(v){ return L + v * sc; }; G.L = L; G.sc = sc;
      /* bandeau */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (st.cmp) D.head(ctx, W, "Multiple : plus courte, plus forte", ["clique une des trois liaisons pour l'étirer toi-même", "clique une liaison pour l'étirer"]);
      else if (pile) D.head(ctx, W, [["Le creux est à " + b.r0 + " pm", D.GREEN]], ["énergie la plus basse : c'est la longueur de la liaison " + b.n, "c'est la longueur de la liaison " + b.n]);
      else if (loin) D.head(ctx, W, vu ? [["Casser " + b.n + " coûte " + b.D + " kJ/mol", D.RED]] : "Atomes séparés : E ≈ 0", vu ? ["c'est l'énergie de liaison : du fond du creux jusqu'à 0", "l'énergie de liaison : du creux jusqu'à 0"] : ["rapproche-les : l'énergie va baisser"]);
      else D.head(ctx, W, [[(Math.abs(E - Math.round(E)) < 1e-9 ? "E = " : "E ≈ ") + num(E) + " kJ/mol", r < b.r0 ? D.RED : D.INK]], r < b.r0 ? ["trop près : les atomes se repoussent"] : [vu ? "les atomes s'attirent : les écarter coûte de l'énergie" : "les atomes s'attirent, l'énergie peut encore baisser", vu ? "ils s'attirent : les écarter coûte de l'énergie" : "ils s'attirent, l'énergie peut baisser"]);
      /* ---- scène : les deux atomes, à l'échelle du graphe ---- */
      D.card(ctx, 10, 90, W - 20, 202); ctx.save(); D.rr(ctx, 11, 91, W - 22, 200, 11); ctx.clip();
      if (st.cmp) trio(ctx, W, mob, X, sc); else {
        var ya = 186, ka = Math.max(sc, mob ? 0.72 : 0), ra = Math.min(AT[b.a][1] * ka, mob ? 33 : 48), rb = Math.min(AT[b.b][1] * ka, mob ? 33 : 48), xa = X(0), xb = X(r), br = r > b.r0 ? D.u(s, 0.07, 0.02) : 0; G.bx = xb; G.by = ya; G.br = rb;
        var na = Math.min(ra * 2.05, 84), nb = Math.min(rb * 2.05, 84); nuage(ctx, xa, ya, na, 1); nuage(ctx, xb, ya, nb, 1); if (s > 0.02){ var mx = (xa + xb) / 2, rx = (xb - xa) * 0.42 + 6; ctx.save(); ctx.translate(mx, ya); ctx.scale(1, Math.min(1.2, na * 0.62 / rx)); nuage(ctx, 0, 0, rx, 0.95 * s); ctx.restore(); }
        if (b.a === "C"){ amorces(ctx, xa, ya, ra, b.o, -1); amorces(ctx, xb, ya, rb, b.o, 1); }
        lien(ctx, xa, xb, ya, b.o, s, br, mob ? 6 : 8.5);
        if (st.drag === null && !on && !st.rel) D.appel(ctx, xb, ya, rb + 4, D.ORANGE, st.T);
        boule(ctx, xa, ya, ra, AT[b.a][0]); boule(ctx, xb, ya, rb, AT[b.b][0]); D.raw(ctx, function(){ [[xa, ra, b.a], [xb, rb, b.b]].forEach(function(z){ D.T(ctx, z[2], z[0], ya + 0.5, {s: Math.max(14, Math.min(26, z[1] * 0.82)), w: 800, c: AT[z[2]][2]}); }); });
        /* forces : sens et importance (dérivée de l'énergie) */
        var u = Math.exp(-AM * (r - b.r0)), f = 4 * u * (1 - u), lf = Math.min(1, Math.abs(f)) * (mob ? 40 : 58), yf = 118; if (lf > 4 && !loin){ var att = f > 0, cf = att ? D.GREEN : D.RED, dA = att ? 1 : -1; D.arrow(ctx, xa, yf, xa + dA * Math.min(lf, att ? (xb - xa) / 2 - 3 : L - 18), yf, cf, 3.6, 11); D.arrow(ctx, xb, yf, xb - dA * lf, yf, cf, 3.6, 11);
          D.T(ctx, att ? "attraction" : "répulsion", att && xb - xa > 200 ? (xa + xb) / 2 : xb + (att ? 14 : lf + 12), att && xb - xa > 200 ? yf - 0.5 : yf, {s: 14.5, w: 800, c: cf, a: att && xb - xa > 200 ? "center" : "left", halo: true}); }
        if (loin) D.T(ctx, on && t < 3 ? "atomes séparés" : vu ? "liaison rompue" : "atomes séparés", (xa + xb) / 2, yf, {s: 15, w: 800, c: on && t < 3 || !vu ? D.MUT : D.RED});
        /* cote r, sous les atomes */
        var yc = 270, tr = "r = " + Math.round(r) + " pm", wr = D.tw(ctx, tr, 16, 800), large = xb - xa > wr + 34; D.line(ctx, [[xa, ya + ra + 5], [xa, yc + 6]], D.MUT, 1.2, [3, 4]);
        if (large){ D.arrow(ctx, (xa + xb) / 2 - wr / 2 - 7, yc, xa + 1, yc, D.INK, 1.8, 8); D.arrow(ctx, (xa + xb) / 2 + wr / 2 + 7, yc, xb - 1, yc, D.INK, 1.8, 8); } else { D.arrow(ctx, (xa + xb) / 2, yc, xa + 1, yc, D.INK, 1.8, 7); D.arrow(ctx, (xa + xb) / 2, yc, xb - 1, yc, D.INK, 1.8, 7); }
        D.T(ctx, tr, large ? (xa + xb) / 2 : xb + 12, yc, {s: 16, w: 800, a: large ? "center" : "left"}); }
      ctx.restore();
      /* ---- graphe de l'énergie ---- */
      D.card(ctx, 10, 300, W - 20, 290); var DM = st.cmp ? 839 : b.D, pas = D.nice(DM * 1.7 / 5), yt = [], y0 = -1.24 * DM, y1 = (st.cmp ? 0.3 : 0.56) * DM, v; for (v = Math.ceil(y0 / pas) * pas; v <= y1; v += pas) yt.push([v, D.fx(v, 0)]); var xt = []; for (v = 0; v <= xm; v += 100) xt.push([v, String(v)]);
      var a = D.plot(ctx, {L: L, R: R, T: 338, B: 550, x0: 0, x1: xm, y0: y0, y1: y1, xt: xt, yt: yt}), col = D.BLUE;
      D.T(ctx, "énergie E (kJ/mol)", 22, 318, {s: 13.5, w: 800, a: "left"}); D.T(ctx, "distance r entre les noyaux (pm)", R, 577, {s: 13, w: 700, a: "right", c: D.MUT});
      D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], D.MUT, 1.4, [5, 4]); (function(){ var j, tl = ["0 : atomes séparés", "atomes séparés", "0"], xg = a.X(r), w; for (j = 0; j < 2; j++){ w = D.tw(ctx, tl[j], 12.6, 700); if (st.cmp || xg < R + 14 - w - 9 || xg > R + 12){ D.T(ctx, tl[j], R + 14, a.Y(0) - 17, {s: 12.6, w: 700, c: D.MUT, a: "right"}); return; } if (xg - 11 - w > L + 7){ D.T(ctx, tl[j], xg - 11, a.Y(0) - 17, {s: 12.6, w: 700, c: D.MUT, a: "right"}); return; } } })();
      function trace(b, x0, x1, col, w){ var P = [], n = Math.max(2, Math.ceil((x1 - x0) / 3)), j; for (j = 0; j <= n; j++){ var x = x0 + (x1 - x0) * j / n; P.push([a.X(x), a.Y(EN(b, x))]); } if (!st.cmp){ D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(L, a.Y(0), R - L, a.B - a.Y(0)); ctx.clip(); ctx.beginPath(); ctx.moveTo(P[0][0], a.Y(0)); P.forEach(function(q){ ctx.lineTo(q[0], q[1]); }); ctx.lineTo(P[P.length - 1][0], a.Y(0)); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, a.Y(0), 0, a.B, dk ? [[0, "rgba(110,170,240,.05)"], [1, "rgba(110,170,240,.32)"]] : [[0, "rgba(26,95,168,.03)"], [1, "rgba(26,95,168,.24)"]]); ctx.fill(); ctx.restore(); }); } D.line(ctx, P, col, w); }
      if (st.cmp){ G.rang = [128, 190, 252]; TRIO.forEach(function(q, j){ var z = LI[q[0]], al = st.al[j]; if (al <= 0) return; ctx.save(); ctx.globalAlpha = al; trace(z, rMin(z) + (z.D > 700 ? 5 : 0), D.lerp(rMin(z) + 8, 420, al), q[1], 3); var xl = [212, 184, 163][j]; D.dot(ctx, a.X(z.r0), a.Y(-z.D), q[1], 5.5); D.fit(ctx, [z.n + " : −" + z.D + " kJ/mol", "−" + z.D + " kJ/mol"], a.X(xl), a.Y(-z.D) + (j ? 4 : 6), W - 18 - a.X(xl), {s: 14.5, w: 800, c: q[1], a: "left", halo: true}); ctx.restore(); }); }
      else {
        /* l'énergie fournie : du fond du creux au point */
        var px = a.X(r), py = a.Y(E), pm = a.Y(-b.D), don = E + b.D; if (vu && (!on || t >= 5.7)){ D.line(ctx, [[L, pm], [Math.max(a.X(b.r0) + 14, px + 8), pm]], D.GREEN, 1.6, [5, 4]); if (st.lo < b.r0 && st.hi > b.r0 || pile) D.T(ctx, "creux : " + b.r0 + " pm", a.X(b.r0) + 13, pm + 16, {s: 14, w: 800, c: D.GREEN, a: "left"}); }
        trace(b, st.lo, st.hi, col, 3.2);
        D.line(ctx, [[px, px < 32 + D.tw(ctx, "énergie E (kJ/mol)", 13.5, 800) ? 329 : 293], [px, py - 8]], D.MUT, 1.2, [3, 4]);
        if (vu && st.four > 0 && don > b.D * 0.03 && !pile){ ctx.save(); ctx.globalAlpha = st.four; D.arrow(ctx, px, pm, px, loin ? a.Y(0) : py + 6, D.RED, 3.6, 12); var n1 = num(don) + " kJ/mol", lb = loin ? ["énergie de liaison : " + b.D + " kJ/mol", "à fournir : " + b.D + " kJ/mol", b.D + " kJ/mol"] : ["fournie : " + n1, n1], o = {s: 15.5, w: 800, c: D.RED, halo: true}, x1 = a.X(b.r0 + 88), w1 = D.tw(ctx, lb[lb.length - 1], 15.5, 800);
          if (r < b.r0){ o.a = "left"; D.fit(ctx, lb, x1, a.Y(-b.D * 0.45), W - 18 - x1, o); } else if (px - 14 - x1 >= w1){ o.a = "right"; D.fit(ctx, lb, px - 14, a.Y(-b.D * 0.5), px - 14 - x1, o); }
          else if (px - 14 - a.X(b.r0 + 36) >= w1){ o.a = "right"; D.fit(ctx, lb, px - 14, pm - 17, px - 14 - a.X(b.r0 + 36), o); } else { o.a = "left"; D.fit(ctx, lb, px + 13, Math.min(pm - 17, Math.max(py + 22, a.Y(-b.D * 0.5))), W - 18 - px - 13, o); } ctx.restore(); }
        D.dot(ctx, px, py, pile ? D.GREEN : col, 7.5); }
      V.end(); lectures(on, t, b, r, E, loin, pile, vu); }
    /* trois liaisons entre carbones, à l'échelle du graphe */
    function trio(ctx, W, mob, X, sc){ var ra = mob ? 19 : 24; TRIO.forEach(function(q, j){ var z = LI[q[0]], y = [128, 190, 252][j], xa = X(0), xb = X(z.r0), al = 0.22 + 0.78 * st.al[j], xt = X(154) + ra + 22; ctx.save(); ctx.globalAlpha = al; ctx.save(); ctx.translate((xa + xb) / 2, y); ctx.scale(1, 28 / ((xb - xa) / 2 + ra)); nuage(ctx, 0, 0, (xb - xa) / 2 + ra, 1.1); ctx.restore(); amorces(ctx, xa, y, ra, z.o, -1); amorces(ctx, xb, y, ra, z.o, 1); lien(ctx, xa, xb, y, z.o, 1, 0, mob ? 4.6 : 6); boule(ctx, xa, y, ra, AT.C[0], "C", AT.C[2]); boule(ctx, xb, y, ra, AT.C[0], "C", AT.C[2]); ctx.restore();
        ctx.save(); if (st.al[j] > 0){ ctx.globalAlpha = st.al[j]; D.T(ctx, z.n + " : " + z.r0 + " pm", xt, y - 11, {s: mob ? 15 : 18, w: 800, c: q[1], a: "left"}); D.T(ctx, z.D + " kJ/mol", xt, y + 11, {s: mob ? 15 : 18, w: 800, c: q[1], a: "left"}); } else D.T(ctx, z.n + " : ?", xt, y, {s: mob ? 15 : 18, w: 800, c: D.MUT, a: "left"}); ctx.restore(); }); }
    function lectures(on, t, b, r, E, loin, pile, vu){
      if (st.cmp){ var v = function(p){ return TRIO.map(function(q, j){ return on && st.al[j] <= 0 ? "?" : LI[q[0]][p]; }).join(" · "); }; ro.set(0, "—"); ro.set(1, v("r0") + " pm"); ro.set(2, v("D") + " kJ/mol"); ro.set(3, "C–C · C=C · C≡C");
        nt(on && t < 22.3 ? "Dans l'ordre : liaison simple, double, triple entre deux carbones. Compare la place et la profondeur des creux." : "De C–C à C≡C, le creux se décale vers les petites distances (liaison plus courte) et devient plus profond (liaison plus forte). Valeurs moyennes arrondies ; les traits gris sont les autres liaisons des carbones.", on && t < 22.3 ? "" : "ok"); return; }
      var cr = on ? t >= 5.7 : vu, cd = on ? t >= 10.4 : vu; ro.set(0, loin ? "≈ 0 kJ/mol" : (Math.abs(E - Math.round(E)) < 1e-9 ? "" : "≈ ") + num(E) + " kJ/mol"); ro.set(1, cr ? b.r0 + " pm" : "?"); ro.set(2, cd ? b.D + " kJ/mol" : "?"); ro.set(3, loin ? "atomes séparés" : pile ? "énergie minimale" : r < b.r0 ? "répulsion" : "attraction");
      if (on && t < 10.4) nt("Le noyau de droite est toujours à la verticale du point du graphe. Suis le point : où l'énergie est-elle la plus basse ?");
      else if (loin && vu) nt("Atomes séparés : l'énergie est revenue à 0. Depuis le creux, il a fallu fournir l'énergie de liaison, " + b.D + " kJ pour une mole de liaisons " + b.n + ". Quand la liaison se forme, la même énergie est libérée.", "ok");
      else if (!vu) nt("La courbe se trace là où tu passes. " + (r > b.r0 ? "Rapproche" : "Écarte") + " les atomes jusqu'à trouver le creux : l'énergie y est la plus basse.");
      else if (pile) nt("Fond du creux : les atomes y restent. Pour casser la liaison " + b.n + ", il faut fournir " + b.D + " kJ/mol.", "ok");
      else nt(r < b.r0 ? "Plus près que " + b.r0 + " pm, les noyaux se repoussent : l'énergie remonte brutalement. Lâche l'atome : il revient vers le creux." : "Plus loin que " + b.r0 + " pm, les atomes s'attirent. Lâche l'atome : il revient vers le creux. Ou continue à tirer jusqu'à casser la liaison."); }
    start(); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(), n; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      /* atome lâché : l'attraction (ou la répulsion) le ramène au creux, où il oscille puis s'arrête (durées arbitraires) */
      else if (st.rel){ var b = LI[st.id]; st.wake = 6; for (n = 0; n < 12; n++){ var h = Math.min(dt, 0.1) / 12, u = Math.exp(-AM * (st.r - b.r0)), f = -(u > 1 ? u : Math.max(u, 0.13)) * (1 - u); if (st.r < b.r0) f = Math.min(f, 0.9); st.v += (f * 7200 - st.v * 4.2) * h; st.r += st.v * h; }
        if (Math.abs(st.r - b.r0) < 0.6 && Math.abs(st.v) < 6){ st.r = b.r0; st.rel = 0; } bouge(st.r); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 c5-c02-energie-liaison> */

SFA.sim({
  id: "c5-c02-octet", ch: "c02", tag: "Pour aller plus loin",
  titre: "Quand l'octet ne tient plus : XFₙ",
  resume: "Un atome central, n atomes de fluor : l'octet est-il respecté, incomplet ou dépassé ?",
  but: "Choisis l'atome central X et le nombre de liaisons n avec le fluor. Compte les électrons autour de X (liaisons + doublets non liants) et lis le verdict. Essaie BF₃, CF₄, SF₆, PF₅.",
  aRetenir: "Chaque liaison F–X apporte 1 électron de X. Reste (v − n) électrons, soit (v − n)/2 doublets non liants. Électrons autour de X = 2n + (v − n) = n + v. Au-delà de la période 2, l'octet peut être dépassé (SF₆ : 12 électrons) ; en période 2, il ne peut pas l'être.",
  piege: "La règle de l'octet est un guide, pas une loi : BF₃ (6 électrons) et BeF₂ (4) sont incomplets ; PF₅ et SF₆ dépassent l'octet. Mais jamais plus de 8 électrons pour C, N, O, F : il n'y a pas de sous-couche d dans la période 2. Les F gardent, eux, leur octet.",
  build: function(k, S){
    var pal = S.draw.palette;
    var X = {Be: {v: 2, p: 2}, B: {v: 3, p: 2}, C: {v: 4, p: 2}, N: {v: 5, p: 2}, O: {v: 6, p: 2}, P: {v: 5, p: 3}, S: {v: 6, p: 3}};
    var c = k.canvas(360);
    var x = k.select("Atome central X", Object.keys(X).map(function(q){ return [q, q + " (" + X[q].v + " e⁻ de valence)"]; }), "S");
    var n = k.slider("Nombre de liaisons X–F", 1, 6, 1, 6, "");
    var ro = k.readouts(["Doublets non liants", "Électrons autour de X", "Verdict"]);
    var nt = k.note("", "");
    var cibles = ["octet incomplet", "octet dépassé", "octet respecté"], ci = -1, dn = k.note("Appuie sur « Défi suivant » : trouve une molécule XFₙ qui correspond au verdict demandé.", "");
    k.button("Défi suivant", function(){ ci = (ci + 1) % cibles.length; }, true);
    var T = 0; k.loop(function(dt, t){ T = t; k.redraw(); }).play();
    k.draw(function(){
      var xa = x.value, v = X[xa].v, per = X[xa].p, nn = n.value; c.clear();
      var rest = v - nn, e = nn + v, cx = c.W / 2, cy = 150, R = Math.min(105, c.W / 3.4);
      var invalid = rest < 0, radical = !invalid && rest % 2 !== 0, lp = invalid ? 0 : Math.floor(rest / 2), ctx = c.ctx;
      var verdict, kind;
      if (invalid){ verdict = "impossible"; kind = "warn"; }
      else if (per === 2 && e > 8){ verdict = "impossible (période 2)"; kind = "warn"; }
      else if (radical){ verdict = "radical (électron seul)"; kind = "warn"; }
      else if (e < 8){ verdict = "octet incomplet"; kind = "warn"; }
      else if (e === 8){ verdict = "octet respecté"; kind = "ok"; }
      else { verdict = "octet dépassé"; kind = "warn"; }
      S.draw.text(c, xa + "F" + C5.sub(nn), 12, 16, {size: 17, align: "left", math: true});
      if (invalid){
        S.draw.text(c, "X n'a que " + v + " e⁻ de valence :", cx, cy - 10, {size: 14, color: pal.red}); S.draw.text(c, "il ne peut pas former " + nn + " liaisons", cx, cy + 12, {size: 14, color: pal.red});
        ro.set(0, "—"); ro.set(1, "—"); ro.set(2, verdict);
        nt.set("X n'a que " + v + " électron(s) de valence à partager : il ne peut pas former " + nn + " liaisons simples (n ≤ v).", "warn");
      } else {
        var ang = [], i;
        for (i = 0; i < nn; i++) ang.push(-Math.PI / 2 + 2 * Math.PI * i / nn);
        /* couche de valence de X (cercle) */
        ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = e > 8 ? pal.amber : e === 8 ? pal.green : pal.grey; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(cx, cy, 30, 0, 2 * Math.PI); ctx.stroke(); ctx.restore();
        for (i = 0; i < nn; i++){
          var ax = cx + R * Math.cos(ang[i]), ay = cy + R * Math.sin(ang[i]);
          S.draw.line(c, cx, cy, ax, ay, "#2c3a4e", 4); S.draw.line(c, cx, cy, ax, ay, "#e8eef6", 1.4);
          C5.atom(c, ax, ay, 15, C5.CPK.F, "F");
        }
        C5.atom(c, cx, cy, 22, C5.CPK[xa] || "#cfe4d8", xa, "#0f1b2d");
        var gap = 2 * Math.PI / nn;
        for (i = 0; i < lp; i++){
          var a2 = nn === 1 ? Math.PI / 2 + i * 0.9 - (lp - 1) * 0.45 : ang[i % nn] + gap / 2 + (i >= nn ? 0.4 : 0);
          var rx = cx + 48 * Math.cos(a2), ry = cy + 48 * Math.sin(a2);
          ctx.save(); ctx.translate(rx, ry); ctx.rotate(a2); ctx.fillStyle = "rgba(232,89,74,.22)"; ctx.strokeStyle = pal.red; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(0, 0, 15, 8, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); ctx.restore();
          S.draw.dot(c, rx - 5 * Math.cos(a2), ry - 5 * Math.sin(a2), 2.6, pal.red); S.draw.dot(c, rx + 5 * Math.cos(a2), ry + 5 * Math.sin(a2), 2.6, pal.red);
        }
        if (radical) S.draw.dot(c, cx, cy + 46, 3.2, pal.red);
        /* jauge d'électrons autour de X */
        var gx = (c.W - 12 * 22) / 2, gy = c.H - 38;
        S.draw.panel(c, 8, gy - 26, c.W - 16, 64, {shadow: false});
        S.draw.text(c, e + " électrons autour de " + xa, c.W / 2, gy - 11, {size: 13, color: kind === "ok" ? pal.green : pal.amber});
        for (i = 0; i < 12; i++){ var gxx = gx + i * 22 + 11; ctx.beginPath(); ctx.arc(gxx, gy + 12, 7, 0, 2 * Math.PI); ctx.fillStyle = i < e ? (i >= 8 ? pal.amber : kind === "ok" ? pal.green : pal.acc) : "#e3e7ed"; ctx.fill(); }
        ctx.strokeStyle = pal.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(gx + 8 * 22, gy + 1); ctx.lineTo(gx + 8 * 22, gy + 23); ctx.stroke();
        S.draw.text(c, "8 (octet)", gx + 8 * 22, gy + 31, {size: 11, color: pal.grey});
        ro.set(0, radical ? lp + " + 1 électron seul" : lp); ro.set(1, e); ro.set(2, verdict);
        var msg;
        if (per === 2 && e > 8) msg = "Période 2 : il n'y a que 4 orbitales (2s et 2p), donc 8 électrons au maximum autour de " + xa + ".";
        else if (radical) msg = "Nombre impair d'électrons de valence restants : un électron reste seul (espèce très réactive, un radical).";
        else if (e < 8) msg = xa + " a " + e + " électrons seulement : octet incomplet, " + (xa === "B" ? "typique du bore (BF₃ réagit avidement avec les doublets d'autres molécules)." : xa === "Be" ? "typique du béryllium." : "peu stable.");
        else if (e === 8) msg = "Les " + e + " électrons autour de " + xa + " forment un octet.";
        else msg = "Période 3 : la couche n = 3 possède aussi des orbitales 3d vides ; l'octet peut être dépassé (" + e + " électrons).";
        nt.set(msg, kind);
      }
      if (ci >= 0){ var good = verdict === cibles[ci]; dn.set("<b>Défi.</b> Trouve une molécule XFₙ avec « " + cibles[ci] + " »." + (good ? " ✔ " + xa + "F" + C5.sub(nn) + " convient." : ""), good ? "ok" : ""); }
    });
  }
});

SFA.sim({
  id: "c5-c02-couches", ch: "c02", tag: "Animation",
  titre: "Décaler une couche d'atomes : métal ou cristal ionique ?",
  resume: "On glisse une moitié du cristal sur l'autre : le métal se déforme, le sel se brise. Et le courant ?",
  but: "Glisse la rangée du haut et observe la force entre les couches. Compare métal et cristal ionique, puis branche la pile pour voir si un courant circule.",
  aRetenir: "Métal : les électrons délocalisés « collent » les cations quelle que soit leur position → malléable, ductile, bon conducteur. Cristal ionique : un glissement d'un cran met face à face des ions de même signe → répulsion → fragile ; solide, il ne conduit pas (ions bloqués).",
  piege: "Un cristal ionique n'est pas conducteur à l'état solide : les ions existent, mais ils ne bougent pas. Il conduit fondu ou dissous. Le modèle de cohésion de la simulation (cos de s·π) est qualitatif.",
  build: function(k, S){
    var pal = S.draw.palette;
    var c = k.canvas(270);
    var kind = k.seg("Solide", [["met", "Métal (cuivre)"], ["ion", "Cristal ionique (NaCl)"]], "met");
    var s = k.slider("Glissement de la rangée du haut (en espacements ioniques)", 0, 2, 0.05, 0, "");
    var pile = k.toggle("Brancher une pile", false);
    var ro = k.readouts(["Force entre les couches", "Courant"]);
    var nt = k.note("", "");
    var els = []; for (var i = 0; i < 16; i++) els.push({x: Math.random(), y: Math.random(), vx: Math.random() - 0.5, vy: Math.random() - 0.5});
    var cols = 7, rows = 4, t0 = 0;
    var lp = k.loop(function(dt){
      els.forEach(function(e){ e.vx += (Math.random() - 0.5) * 0.6 * dt * 8; e.vy += (Math.random() - 0.5) * 0.6 * dt * 8;
        var sp = Math.hypot(e.vx, e.vy); if (sp > 0.5){ e.vx *= 0.5 / sp; e.vy *= 0.5 / sp; }
        e.x += (e.vx + (pile.value && kind.value === "met" ? 0.6 : 0)) * dt * 0.5; e.y += e.vy * dt * 0.5;
        if (e.x > 1) e.x -= 1; if (e.x < 0) e.x += 1; if (e.y < 0 || e.y > 1){ e.vy *= -1; e.y = Math.max(0, Math.min(1, e.y)); } });
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      c.clear();
      var a = Math.min(46, (c.W - 90) / (cols + 1)), gx = (c.W - a * (cols - 1)) / 2 - a * 0.5, gy = 70, ion = kind.value === "ion", sh = s.value * a;
      var bx0 = gx - a * 0.6, bw = a * (cols + 0.2);
      for (var r = 0; r < rows; r++){
        for (var q = 0; q < cols; q++){
          var top = r < 2, x = gx + q * a + (top ? sh : 0), y = gy + r * a, sign = ((q + r) % 2 === 0) ? 1 : -1;
          if (!top) {}
          if (ion) C5.atom(c, x, y, a * 0.34, sign > 0 ? "#f6c6c6" : "#c6d6f6", sign > 0 ? "+" : "−");
          else C5.atom(c, x, y, a * 0.3, "#f6c6c6", "+");
        }
      }
      if (!ion){
        c.ctx.save(); c.ctx.beginPath(); c.ctx.rect(gx - a * 0.7, gy - a * 0.7, a * (cols + 0.6), a * (rows + 0.2)); c.ctx.clip();
        els.forEach(function(e){ S.draw.dot(c, gx - a * 0.7 + e.x * a * (cols + 0.6), gy - a * 0.7 + e.y * a * (rows + 0.2), 3.2, pal.acc); });
        c.ctx.restore();
      }
      S.draw.line(c, gx - a * 0.7, gy + a * 1.5, c.W - 10, gy + a * 1.5, pal.grey, 1, [4, 4]);
      S.draw.text(c, "plan de glissement", c.W - 8, gy + a * 1.5 + 12, {size: 12, align: "right", color: pal.grey});
      /* pile */
      if (pile.value){
        S.draw.text(c, "pile branchée → courant " + (ion ? "nul" : "d'électrons vers la droite"), 10, c.H - 14, {size: 13, align: "left", color: ion ? pal.red : pal.green});
        if (!ion) S.draw.arrow(c, c.W - 120, c.H - 16, c.W - 30, c.H - 16, pal.acc, 2.4);
      }
      var coh = ion ? Math.cos(Math.PI * s.value) : 1;
      var bar = c.W - 40; c.ctx.fillStyle = "#e3e7ed"; c.ctx.fillRect(20, 28, bar, 10); c.ctx.fillStyle = coh >= 0 ? pal.green : pal.red;
      c.ctx.fillRect(20 + bar / 2, 28, coh * bar / 2, 10);
      S.draw.text(c, "répulsion", 20, 18, {size: 12, align: "left", color: pal.grey}); S.draw.text(c, "attraction", c.W - 20, 18, {size: 12, align: "right", color: pal.grey});
      var fs = coh > 0.6 ? "forte attraction" : coh > 0 ? "attraction faible" : coh > -0.6 ? "répulsion" : "forte répulsion";
      ro.set(0, ion ? fs : "attraction constante"); ro.set(1, pile.value ? (ion ? "aucun (ions bloqués)" : "oui (électrons libres)") : "—");
      if (ion && coh < 0) nt.set("Des ions de même signe se font face : le cristal éclate (clivage). C'est pour ça qu'un sel est dur mais cassant.", "warn");
      else if (ion && (s.value === 0 || s.value === 2)) nt.set("Chaque ion est entouré d'ions de signe contraire : attraction maximale.", "ok");
      else if (ion) nt.set("Glissement partiel : l'attraction diminue, le cristal se contraint.", "warn");
      else nt.set("Les cations glissent les uns sur les autres : le nuage d'électrons suit et garde la cohésion. Le métal se déforme sans se casser.", "ok");
    });
  }
});
