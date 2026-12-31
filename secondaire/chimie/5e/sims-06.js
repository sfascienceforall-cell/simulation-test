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
/* Chapitre 6 · Calorimétrie et pouvoir calorifique */
/* LABC : aides de dessin du style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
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
/* ---------- le calorimètre en coupe : on verse, on agite, la courbe T(t) se trace, on extrapole (refonte lot J, 25/12/2026 : labo épuré) ---------- */
SFA.sim({
  id: "c5-c06-calorimetre", ch: "c06", tag: "Expérience virtuelle",
  titre: "Le calorimètre : mesurer ΔH et corriger les pertes",
  resume: "Un vrai calorimètre en coupe (vase isolant, agitateur, thermomètre) : on y ajoute le réactif, la courbe T(t) se trace, puis on extrapole pour corriger les pertes et on calcule ΔH par mole.",
  but: "Regarde l'expérience : on verse le réactif à t = 60 s, l'agitateur mélange, le thermomètre monte (ou descend) et la courbe se trace. Compare le ΔT lu à l'extremum de la courbe (maximum ou minimum) et le ΔT extrapolé (droite ajustée entre 100 et 220 s, prolongée jusqu'à t = 60 s), puis les deux ΔH avec la valeur de table. Change l'isolation (τ) et la capacité C du calorimètre. Glisse sur le graphe pour revoir un instant, clique sur le calorimètre pour recommencer.",
  aRetenir: "Énergie reçue par la solution et le calorimètre : Q = (m·c + C)·ΔT. Enthalpie molaire de réaction (énergie échangée par mole) : ΔH = −Q / n. Si la température monte, la réaction libère de l'énergie : elle est exothermique, ΔH < 0. Avec des pertes, l'extremum lu (maximum si la réaction est exothermique, minimum si elle est endothermique) sous-estime |ΔT| : on ajuste une droite sur le retour vers la température ambiante et on la prolonge jusqu'à l'instant du mélange.",
  piege: "Oublier la capacité C du calorimètre, ou prendre l'extremum de la courbe sans correction, donne un |ΔH| trop petit. Modèle simplifié : la masse du soluté est négligée devant celle de l'eau, c(solution) = c(eau) = 4,18 J/(g·K), pertes proportionnelles à (T − T<sub>ambiante</sub>) et volontairement exagérées pour être visibles (un calorimètre bien isolé perd beaucoup moins), mélange en ≈ 8 s. Valeurs de table arrondies.",
  build: function(k, S){
    var D = LABC, c = k.canvas(620, {studio:true}), CW = 4.18;
    D.adapt(c, function(w){ return w < 420 ? 600 : 620; });
    var R = {
      neu:["Neutralisation HCl + NaOH", -57, "liq"], naoh:["Dissolution de NaOH(s)", -44, "sol"], cacl2:["Dissolution de CaCl₂(s)", -83, "sol"],
      nh4no3:["Dissolution de NH₄NO₃(s)", 26, "sol"], kno3:["Dissolution de KNO₃(s)", 35, "sol"], nacl:["Dissolution de NaCl(s)", 4, "sol"]
    };
    var rx = k.select("Réaction", Object.keys(R).map(function(x){ return [x, R[x][0] + " (ΔH tabulé " + String(R[x][1]).replace("-", "−") + " kJ/mol)"]; }), "naoh", function(){ demo.stop(); run(); });
    var n = k.slider("Quantité n de réactif limitant", 0.01, 0.10, 0.005, 0.05, "mol", function(){ demo.stop(); run(); });
    var mw = k.slider("Masse d'eau", 50, 250, 10, 100, "g", function(){ demo.stop(); run(); });
    var Cc = k.slider("Capacité du calorimètre C", 0, 60, 5, 20, "J/K", function(){ demo.stop(); run(); });
    var tau = k.slider("Constante de pertes τ (grande = bien isolé)", 100, 3000, 50, 300, "s", function(){ demo.stop(); run(); });
    var useC = k.toggle("Tenir compte de C dans le calcul", true, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.di = 0; rx.set(SEQ[0]); run(); });
    var ro = k.readouts(["ΔT vrai (sans pertes)", "ΔT lu à l'extremum", "ΔT extrapolé", "ΔH (extremum)", "ΔH (extrapolé)", "ΔH tabulé"]);
    var nt = k.note("", "");
    var SEQ = ["naoh", "nh4no3", "neu", "cacl2"], st = {ts:0, hold:0, T:0, di:0, scrub:false}, G = {}, M = null;
    var T0 = 20, t0 = 60, TM = 8, W0 = 40, W1 = 160;
    var ADD = {neu:"ajout de soude NaOH(aq)", naoh:"ajout de NaOH(s)", cacl2:"ajout de CaCl₂(s)", nh4no3:"ajout de NH₄NO₃(s)", kno3:"ajout de KNO₃(s)", nacl:"ajout de NaCl(s)"};
    var rt = (function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; })();
    /* horloge de l'expérience : rapide, sauf autour de l'ajout (55 → 90 s) où elle ralentit */
    function speed(ts){ return ts < 55 ? 50 : ts < 90 ? 10 : 70; }
    function model(){
      var dH = R[rx.value][1] * 1000, C = Cc.value, mc = mw.value * CW + C, dTv = -n.value * dH / mc, tl = tau.value, Ts = [], T = T0, t, sub, tt;
      /* chaleur libérée en ≈ 8 s (source exponentielle, intégrée exactement sur chaque pas : total = ΔT vrai) ; pertes proportionnelles à (T − T0), constante τ */
      for (t = 0; t <= 600; t += 1){ Ts.push(T); for (sub = 0; sub < 4; sub++){ tt = t + sub * 0.25; T += (tt >= t0 ? dTv * (Math.exp(-(tt - t0) / TM) - Math.exp(-(tt + 0.25 - t0) / TM)) : 0) - (T - T0) / tl * 0.25; } }
      var imax = 0; Ts.forEach(function(v, i){ if (Math.abs(v - T0) > Math.abs(Ts[imax] - T0)) imax = i; });
      var xs = [], ys = [], i; for (i = t0 + W0; i <= t0 + W1; i++){ xs.push(i); ys.push(Ts[i]); }
      var mx = xs.reduce(function(a, b){ return a + b; }, 0) / xs.length, my = ys.reduce(function(a, b){ return a + b; }, 0) / ys.length, num = 0, den = 0;
      for (i = 0; i < xs.length; i++){ num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) * (xs[i] - mx); }
      var a = num / den, b0 = my - a * mx, Tex = a * t0 + b0;
      return {Ts:Ts, dTv:dTv, imax:imax, a:a, b0:b0, Tex:Tex, dTex:Tex - T0, dTmax:Ts[imax] - T0, dH:dH, mc:mc};
    }
    function run(){ M = model(); st.ts = 0; st.hold = 0; }
    function Tat(ts){ var i = Math.floor(ts), f = ts - i; if (i >= 600) return M.Ts[600]; return M.Ts[i] + (M.Ts[i + 1] - M.Ts[i]) * f; }
    function f2(v, sg){ return (sg && v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(2).replace(".", ","); }
    function pellet(x, y){ var ctx = c.ctx, dk = D.dk(ctx), f = function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 2; ctx.shadowOffsetY = 1; D.ball(ctx, x, y, 3.3, "#f4f6f9"); ctx.restore(); ctx.save(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(x, y, 3.3, 0, 6.2832); ctx.stroke(); ctx.restore(); }; if (dk) D.raw(ctx, f); else f(); }   /* blancs aussi en studio */
    function f1(v){ return (v < 0 ? "−" : "") + Math.abs(v).toFixed(1).replace(".", ","); }
    c.pointer(function(type, p){
      var g = G.gr, onG = g && p.x > g.l - 8 && p.x < g.r + 8 && p.y > g.t - 8 && p.y < g.b + 14, onC = G.cal && p.x > G.cal.x && p.x < G.cal.x + G.cal.w && p.y > G.cal.y && p.y < G.cal.y + G.cal.h;
      if (type === "move"){ c.cv.style.cursor = onG || st.scrub ? "ew-resize" : onC ? "pointer" : "default"; return; }
      if (type === "down" && onC){ demo.stop(); run(); return; }
      if (type === "down" && onG){ demo.stop(); st.scrub = true; }
      if ((type === "down" || type === "drag") && st.scrub){ st.ts = D.clamp((p.x - g.l) / (g.r - g.l) * 600, 0, 600); st.hold = 0; render(); }
      if (type === "up") st.scrub = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), r = R[rx.value], ts = st.ts, Tn = Tat(ts), exo = M.dTv > 0, i;
      var Cuse = useC.value ? Cc.value : 0, dHm = -(mw.value * CW + Cuse) * M.dTmax / n.value, dHe = -(mw.value * CW + Cuse) * M.dTex / n.value, Qex = (mw.value * CW + Cuse) * M.dTex;
      var tA = t0 + W0, tB2 = t0 + W1, showMax = ts >= M.imax + 3, showEx = ts >= tB2 + 10, fitU = D.clamp((ts - tB2 - 10) / 60, 0, 1), exU = D.clamp((ts - tB2 - 70) / 60, 0, 1), corr = exU >= 1, done = ts >= 600;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête, par étapes : T en direct → ΔT lu → ΔT corrigé → ΔH ---- */
      var hh = 72, big, small, bcol = D.INK; D.card(ctx, 10, 10, W - 20, hh);
      if (done){ big = "ΔH ≈ " + (dHe > 0 ? "+" : "") + f1(dHe / 1000) + " kJ/mol"; small = "Q = (m·c" + (useC.value ? " + C" : "") + ")·ΔT = " + f2(Qex / 1000) + " kJ · ΔH = −Q / n, n = " + n.value.toFixed(3).replace(".", ",") + " mol"; }
      else if (corr){ big = "ΔT corrigé = " + f2(M.dTex, 1) + " K"; small = "droite ajustée entre 100 et 220 s, prolongée jusqu'à t = 60 s"; bcol = D.RED; }
      else if (showMax){ big = "ΔT lu = " + f2(M.dTmax, 1) + " K"; small = "au " + (exo ? "maximum" : "minimum") + " de la courbe : les pertes ne sont pas corrigées"; bcol = D.ORANGE; }
      else { big = "T = " + f2(Tn) + " °C"; small = ADD[rx.value] + " à t = 60 s · n = " + n.value.toFixed(3).replace(".", ",") + " mol"; }
      var bs = mob ? 24 : 28; while (bs > 18 && D.tw(ctx, big, bs, 800) > W - 60 - (mob ? 0 : 130)) bs -= 0.5;
      D.T(ctx, big, 26, 10 + hh * 0.4, {s:bs, w:800, a:"left", c:bcol});
      var chip = exo ? "exothermique" : "endothermique"; if (showMax && 26 + D.tw(ctx, big, bs, 800) + 24 + D.tagW(ctx, chip, {s:12}) < W - 24) D.tag(ctx, chip, W - 26, 10 + hh * 0.4, {s:12, a:"right", c:exo ? D.RED : D.BLUE});
      var ss = mob ? 12 : 13; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5; if (D.tw(ctx, small, ss, 600) > W - 50 && done) small = "Q = " + f2(Qex / 1000) + " kJ · ΔH = −Q / n";
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
      /* ---- calorimètre en coupe ---- */
      var sy0 = 10 + hh + 10, sh = mob ? 262 : 272, cx0 = 10, cw = W - 20; D.card(ctx, cx0, sy0, cw, sh, {fill:"rgba(255,255,255,.9)"});
      var benchY = sy0 + sh - 20; ctx.fillStyle = dk ? "rgba(140,160,190,.12)" : D.lin(ctx, 0, benchY, 0, sy0 + sh, [[0, "#dfe4ea"], [1, "#eef1f5"]]); ctx.fillRect(cx0 + 1, benchY, cw - 2, sy0 + sh - benchY - 1);
      var dw = Math.min(180, cw * 0.44), dh = Math.min(166, sh - 100), dx = cx0 + cw * 0.3 - dw / 2, dy = benchY - dh, wall = 17;
      G.cal = {x:dx - 10, y:dy - 60, w:dw + 20, h:dh + 60};
      D.shadow(ctx, dx + dw / 2, benchY + 2, dw * 0.6, 5, 0.25);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, dx, dy, dw, dh, 14); ctx.fillStyle = dk ? D.lin(ctx, dx, 0, dx + dw, 0, [[0, "#2c3849"], [0.5, "#3a475a"], [1, "#222c3a"]]) : D.lin(ctx, dx, 0, dx + dw, 0, [[0, "#c9d0d8"], [0.45, "#f3f5f8"], [1, "#b7bfc9"]]); ctx.fill(); ctx.restore(); });
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1.2; D.rr(ctx, dx, dy, dw, dh, 14); ctx.stroke();
      var ix = dx + wall, iy = dy + 8, iw = dw - 2 * wall, ih = dh - wall - 8;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, ix - 5, iy - 2, iw + 10, ih + 7, 12); ctx.fillStyle = dk ? "#141c29" : D.lin(ctx, ix - 5, 0, ix + iw + 5, 0, [[0, "#9aa4b1"], [0.15, "#e9edf2"], [0.5, "#ffffff"], [0.85, "#e9edf2"], [1, "#9aa4b1"]]); ctx.fill(); ctx.restore(); });
      ctx.save(); ctx.setLineDash([2, 3]); ctx.strokeStyle = "rgba(91,110,134,.55)"; ctx.lineWidth = 1; D.rr(ctx, ix - 5, iy - 2, iw + 10, ih + 7, 12); ctx.stroke(); ctx.restore();
      /* solution incolore */
      var lvl = 0.42 + 0.4 * (mw.value - 50) / 200, ly = iy + ih - ih * lvl, after = ts - t0;
      ctx.save(); D.rr(ctx, ix, iy, iw, ih, 9); ctx.fillStyle = dk ? "rgba(160,190,230,.06)" : "#f8fafc"; ctx.fill(); ctx.clip(); ctx.fillStyle = dk ? "rgba(180,200,225,.16)" : "rgba(214,226,238,.6)"; ctx.fillRect(ix, ly, iw, iy + ih - ly); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(ix, ly - 0.5, iw, 1.5);
      /* ajout : les grains (ou la soude) passent par l'entonnoir en ≈ 1 s, puis se dissolvent */
      var fx = ix + iw * 0.42, lidY = dy - 16;
      if (r[2] === "sol") for (i = 0; i < 28; i++){ var t1 = 57 + (i % 9) * 1.1 + Math.floor(i / 9) * 0.3, fall = D.clamp((ts - t1) / 4, 0, 1), al = D.clamp(1 - (ts - t1 - 6 - (i % 5) * 2) / 14, 0, 1);
        if (fall > 0 && fall < 1 || (fall >= 1 && al > 0)){ var gy = lidY + 4 + fall * (iy + ih - 10 - lidY - 4), gx = fx + Math.sin(i * 2.3) * (fall > 0.45 ? (fall - 0.45) * 70 : 0); if (gy > ly) gy = Math.min(gy, iy + ih - 8); ctx.globalAlpha = al; pellet(gx, gy); ctx.globalAlpha = 1; } }
      if (r[2] === "liq" && after > -3 && after < 8){ ctx.fillStyle = "rgba(200,225,245,.9)"; ctx.fillRect(fx - 2, lidY + 4, 4, (ly - lidY) * D.clamp((after + 3) / 2, 0, 1)); }
      ctx.restore();
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.6; D.rr(ctx, ix, iy, iw, ih, 9); ctx.stroke();
      D.line(ctx, [[ix + iw - 9, iy + 10], [ix + iw - 9, iy + ih - 12]], dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.95)", 3);
      /* couvercle isolant */
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, dx - 6, lidY, dw + 12, 20, 6); ctx.fillStyle = dk ? D.lin(ctx, 0, lidY, 0, lidY + 20, [[0, "#3b4658"], [1, "#2a3344"]]) : D.lin(ctx, 0, lidY, 0, lidY + 20, [[0, "#ffffff"], [1, "#dfe4ea"]]); ctx.fill(); ctx.restore(); });
      ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; D.rr(ctx, dx - 6, lidY, dw + 12, 20, 6); ctx.stroke();
      /* agitateur */
      var axS = ix + iw * 0.2, rotA = st.T * 9;
      ctx.fillStyle = D.lin(ctx, axS - 2, 0, axS + 2, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(axS - 2, lidY - 30, 4, iy + ih - 18 - (lidY - 30));
      var pwid = Math.abs(Math.cos(rotA)) * 16 + 3; ctx.fillStyle = dk ? "#9aa6b5" : "#6c7682"; D.rr(ctx, axS - pwid, iy + ih - 24, 2 * pwid, 7, 2); ctx.fill();
      D.ball(ctx, axS, lidY - 33, 6, "#2b3442"); D.T(ctx, "agitateur", axS - 10, lidY - 33, {s:11, w:700, a:"right", c:D.MUT});
      /* sonde */
      var pxP = ix + iw * 0.74; ctx.fillStyle = D.lin(ctx, pxP - 3, 0, pxP + 3, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(pxP - 2.5, lidY - 34, 5, iy + ih - 20 - (lidY - 34)); D.ball(ctx, pxP, iy + ih - 20, 3.6, "#8a939e");
      /* entonnoir et étiquette de l'ajout */
      ctx.fillStyle = dk ? "rgba(160,190,230,.15)" : "rgba(230,238,246,.95)"; ctx.beginPath(); ctx.moveTo(fx - 15, lidY - 28); ctx.lineTo(fx + 15, lidY - 28); ctx.lineTo(fx + 3, lidY - 9); ctx.lineTo(fx + 3, lidY + 4); ctx.lineTo(fx - 3, lidY + 4); ctx.lineTo(fx - 3, lidY - 9); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.stroke();
      if (r[2] === "sol") for (i = 0; i < 10; i++){ var tg = 55 + i * 1.1, fz = D.clamp((ts - tg) / 2, 0, 1); if (ts > tg - 3 && fz < 1){ var gy2 = lidY - 36 + fz * 34 + (i % 3) * 2; pellet(fx - 6 + (i * 5) % 12, gy2); } }
      if (ts > 45 && ts < 95){ var la = D.clamp(Math.min((ts - 45) / 5, (95 - ts) / 5), 0, 1), aw = D.tagW(ctx, ADD[rx.value], {s:13}); ctx.save(); ctx.globalAlpha = la; D.tag(ctx, ADD[rx.value], D.clamp(fx, cx0 + 8 + aw / 2, cx0 + cw - 8 - aw / 2), sy0 + 16, {s:13, c:D.ORANGE}); ctx.restore(); }
      D.T(ctx, "vase isolant (vide entre deux parois)", dx + dw / 2, benchY + 10, {s:11, w:700, c:D.MUT});
      /* thermomètre numérique */
      var tw = mob ? 118 : 138, th2 = 78, tx = cx0 + cw - tw - 14, ty = sy0 + 30;
      D.box(ctx, tx, ty, tw, th2, "#e9edf2", 10); D.lcd(ctx, tx + 10, ty + 10, tw - 20, 36, f2(Tn) + " °C", mob ? 17 : 20);
      D.T(ctx, "t = " + Math.round(ts) + " s", tx + tw / 2, ty + th2 - 14, {s:12, w:800, c:D.MUT});
      ctx.save(); ctx.strokeStyle = dk ? "#8a97aa" : "#3a3f47"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(pxP, lidY - 34); ctx.bezierCurveTo(pxP + 2, lidY - 46, tx - 40, ty + th2 * 0.6, tx, ty + th2 * 0.6); ctx.stroke(); ctx.restore();
      var iso = tau.value < 800 ? "modèle : pertes exagérées" : "modèle : pertes faibles";
      var lines = [["n = " + n.value.toFixed(3).replace(".", ",") + " mol", D.INK], ["m(eau) = " + mw.value + " g", D.MUT], ["C = " + Cc.value + " J/K", D.MUT], [iso, D.MUT]];
      lines.forEach(function(L, j){ D.T(ctx, L[0], tx + tw, ty + th2 + 22 + j * 18, {s:j === 3 && mob ? 11 : 12, w:j ? 700 : 800, a:"right", c:L[1]}); });
      /* ---- courbe T(t) ---- */
      var gy0 = sy0 + sh + 10, gh = H - gy0 - 10; D.card(ctx, cx0, gy0, cw, gh);
      var gl = cx0 + 46, gr = cx0 + cw - 18, gt = gy0 + 30, gb = gy0 + gh - 34;
      var lo = Math.min(T0, T0 + M.dTv, M.Tex), hi = Math.max(T0, T0 + M.dTv, M.Tex), fr = 24 / (gb - gt), pad = Math.max(1, fr * (hi - lo + 1) / (1 - fr));   /* au moins 24 px du côté du point corrigé, pour son étiquette */
      if (exo){ lo -= 1; hi += pad; } else { lo -= pad; hi += 1; } if (hi - lo < 4){ lo -= 1.5; hi += 1.5; }
      function X(t){ return gl + t / 600 * (gr - gl); } function Y(v){ return gb - (v - lo) / (hi - lo) * (gb - gt); }
      G.gr = {l:gl, r:gr, t:gt, b:gb};
      D.T(ctx, "T (°C)", cx0 + 14, gy0 + 13, {s:11, w:800, a:"left", c:D.INK}); D.T(ctx, "t (s)", gr, gb + 24, {s:11, w:800, a:"right", c:D.INK});
      D.T(ctx, mob ? "↔ glisse pour revoir" : "↔ glisse sur la courbe pour revoir un instant", cx0 + cw - 14, gy0 + 13, {s:11, w:700, a:"right", c:D.MUT});
      var stp = (hi - lo) > 30 ? 10 : (hi - lo) > 12 ? 4 : (hi - lo) > 6 ? 2 : 1;
      for (var v = Math.ceil(lo / stp) * stp; v <= hi; v += stp){ D.line(ctx, [[gl, Y(v)], [gr, Y(v)]], "rgba(19,35,58,.07)", 1); D.T(ctx, String(v), gl - 6, Y(v), {s:11, w:700, a:"right", c:D.MUT}); }
      for (var tt = 0; tt <= 600; tt += 100) D.T(ctx, String(tt), X(tt), gb + 12, {s:11, w:700, c:D.MUT});
      D.line(ctx, [[gl, gt], [gl, gb], [gr, gb]], "rgba(19,35,58,.35)", 1.2);
      D.line(ctx, [[X(t0), gt], [X(t0), gb]], "rgba(19,35,58,.15)", 1, [3, 3]);
      /* fenêtre d'ajustement 100-220 s, légèrement surlignée */
      if (showEx){ ctx.save(); ctx.globalAlpha = Math.min(1, fitU * 3); ctx.fillStyle = dk ? "rgba(255,122,122,.13)" : "rgba(200,55,45,.08)"; ctx.fillRect(X(tA), gt, X(tB2) - X(tA), gb - gt); ctx.restore(); }
      var pts = []; for (i = 0; i <= Math.floor(ts); i += 2) pts.push([X(i), Y(M.Ts[i])]); pts.push([X(ts), Y(Tn)]);
      D.line(ctx, pts, D.BLUE, 2.6);
      /* droite ajustée : trait plein sur sa fenêtre, puis prolongée en pointillés jusqu'à t = 60 s ; décalée de 3 px pour rester lisible sur la courbe */
      if (showEx){ var offY = exo ? -3 : 3, LY = function(t){ return Y(M.a * t + M.b0) + offY; }, xf = D.lerp(tB2, tA, fitU), wh = dk ? "rgba(22,36,58,.9)" : "rgba(255,255,255,.95)";
        D.line(ctx, [[X(tB2), LY(tB2)], [X(xf), LY(xf)]], wh, 6); D.line(ctx, [[X(tB2), LY(tB2)], [X(xf), LY(xf)]], D.RED, 3);
        if (exU > 0){ var xe = D.lerp(tA, t0, exU); D.line(ctx, [[X(tA), LY(tA)], [X(xe), LY(xe)]], wh, 6); D.line(ctx, [[X(tA), LY(tA)], [X(xe), LY(xe)]], D.RED, 3, [5, 5]); }
        if (!corr){ var lt = exU > 0 ? "droite prolongée jusqu'à t = 60 s" : "droite ajustée : 100 à 220 s", lw = D.tw(ctx, lt, 12, 800);
          D.T(ctx, lt, D.clamp(X(t0) + 12, gl + 4, gr - 4 - lw), Y(M.Tex) + (exo ? -15 : 15), {s:12, w:800, a:"left", c:D.RED, halo:dk ? null : "rgba(255,255,255,.92)"}); } }
      if (corr){ var xa = X(t0) - 9, y0a = Y(T0), y1a = Y(M.Tex); D.arrow(ctx, xa, (y0a + y1a) / 2, xa, y1a + (exo ? 1 : -1), D.RED, 2, 7); D.arrow(ctx, xa, (y0a + y1a) / 2, xa, y0a + (exo ? -1 : 1), D.RED, 2, 7);
        if (xa - 26 > gl) D.T(ctx, "ΔT", xa - 5, (y0a + y1a) / 2, {s:13, w:800, a:"right", c:D.RED});
        D.ball(ctx, X(t0), Y(M.Tex), 5, D.RED); D.tag(ctx, "corrigé : " + f2(M.dTex, 1) + " K", X(t0) + 12, Y(M.Tex) + (exo ? -15 : 15), {s:14, a:"left", c:D.RED}); }
      if (showMax){ D.ball(ctx, X(M.imax), Y(M.Ts[M.imax]), 5.5, D.ORANGE);
        var ymx = Y(M.Ts[M.imax]), lyM = exo ? ymx + Math.max(42, (gb - ymx) * 0.7) : ymx - Math.max(42, (ymx - gt) * 0.7), lxM = X(M.imax) + 28;
        D.line(ctx, [[X(M.imax) + 3, ymx + (exo ? 4 : -4)], [lxM - 3, lyM + (exo ? -7 : 7)]], D.ORANGE, 1.2, [3, 3]);
        D.T(ctx, (exo ? "max" : "min") + " : " + f2(M.dTmax, 1) + " K", lxM, lyM, {s:14, w:800, a:"left", c:D.ORANGE, halo:dk ? null : "rgba(255,255,255,.92)"}); }
      D.T(ctx, "ajout à t = 60 s", X(t0) + 5, exo ? gb - 9 : gt + 9, {s:11, w:700, a:"left", c:D.MUT});
      D.ball(ctx, X(ts), Y(Tn), 4.5, D.BLUE);
      /* lectures */
      ro.set(0, f2(M.dTv, 1) + " K"); ro.set(1, f2(M.dTmax, 1) + " K"); ro.set(2, f2(M.dTex, 1) + " K");
      ro.set(3, (dHm > 0 ? "+" : "") + f1(dHm / 1000) + " kJ/mol"); ro.set(4, (dHe > 0 ? "+" : "") + f1(dHe / 1000) + " kJ/mol"); ro.set(5, (r[1] > 0 ? "+" : "") + String(r[1]).replace("-", "−") + " kJ/mol");
      var dr = Math.abs(dHe / 1000 - r[1]) / Math.abs(r[1]);
      nt.set((exo ? "Température qui monte : réaction exothermique (ΔH < 0). " : "Température qui baisse : réaction endothermique (ΔH > 0). ") + (!useC.value && Cc.value > 0 ? "Tu ne comptes pas C : les deux ΔH sont trop petits en valeur absolue." : "Le point orange est le " + (exo ? "maximum" : "minimum") + " lu sur la courbe ; le point rouge est l'extrapolation à t = 60 s (droite ajustée entre 100 et 220 s, puis prolongée) : elle se rapproche du ΔT vrai (sans pertes) quand l'isolation est meilleure (τ grand).") + " Écart de ΔH extrapolé par rapport à la table : " + S.fmt(dr * 100, 0) + " %.", !useC.value && Cc.value > 0 ? "warn" : "ok");
    }
    k.draw(function(){ if (!M) M = model(); render(); });
    var lp = k.loop(function(){
      var dt = rt(); st.T += dt;
      if (!st.scrub){ if (st.ts < 600) st.ts = Math.min(600, st.ts + dt * speed(st.ts)); else { st.hold += dt; if (st.hold > 3.5){ if (demo.on){ st.di = (st.di + 1) % SEQ.length; rx.set(SEQ[st.di]); } run(); } } }
      render();
    });
    run(); lp.play();
  }
});

/* <v8 c5-c06-combustibles> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : quatre brûleurs, quatre béchers d'eau identiques ; même masse, même volume ou même énergie ; le CO₂ de chaque flamme est recueilli dessous */
var TF = 27, CE = 4.18, T0 = 20, EV = 50;
/* énergie de combustion (kJ/mol, eau formée liquide), masse molaire (g/mol), nombre de C, masse volumique (g/mL), type de brûleur, couleur, noms */
var F = {
  bois: {dh: 2820, M: 162, nC: 6, r: 0.45, b: "s", col: "#9a6a3c", n: ["bois sec"], nh: ["bois humide", "bois hum."], d: "du bois"},
  charbon: {dh: 394, M: 12, nC: 1, r: 0.85, b: "s", col: "#4a4f58", n: ["charbon"], d: "du charbon"},
  ethanol: {dh: 1367, M: 46, nC: 2, r: 0.79, b: "l", col: "#7fb2dc", n: ["éthanol"], d: "de l'éthanol"},
  essence: {dh: 5470, M: 114, nC: 8, r: 0.70, b: "l", col: "#e0b04a", n: ["essence"], d: "de l'essence"},
  butane: {dh: 2877, M: 58, nC: 4, r: 0.58, b: "g", col: "#2f6fbd", n: ["butane"], d: "du butane"},
  methane: {dh: 890, M: 16, nC: 1, r: 16 / 24000, b: "g", col: "#2f8f6b", n: ["méthane"], d: "du méthane"},
  h2: {dh: 286, M: 2, nC: 0, r: 2 / 24000, b: "g", col: "#c0503f", n: ["dihydrogène", "gaz H₂"], d: "du dihydrogène"}
};
var ORD = ["bois", "charbon", "ethanol", "essence", "butane", "methane", "h2"], SETS = {u: ["bois", "ethanol", "butane", "h2"], f: ["charbon", "essence", "butane", "methane"], c: ["ethanol", "essence", "methane", "h2"]}, PLEIN = {g: 4, mL: 3.4, e: 6};
SFA.sim({
  id: "c5-c06-combustibles", ch: "c06", tag: "Comparaison",
  titre: "Quel combustible chauffe le plus ? Et le CO₂ ?",
  resume: "Un gramme de bois, d'éthanol, de butane ou de dihydrogène sous le même bécher d'eau : la température monte plus ou moins, le CO₂ aussi.",
  but: "Quatre brûleurs chauffent quatre béchers d'eau identiques. Glisse la poignée du bas pour brûler peu à peu les combustibles, clique un poste pour changer de combustible. Compare à même masse, à même volume, puis à même énergie : regarde la température de l'eau et le CO₂ recueilli.",
  aRetenir: "Le pouvoir calorifique est l'énergie libérée par la combustion complète de 1 kg de combustible (1 kJ/g = 1 MJ/kg) : bois sec ≈ 17, éthanol ≈ 30, butane ≈ 50, dihydrogène ≈ 143 MJ/kg (eau formée liquide ; si elle reste en vapeur, on trouve moins : environ 120 MJ/kg pour le dihydrogène). L'énergie libérée se calcule par E = m × PC ; l'eau s'échauffe de ΔT = E / (m<sub>eau</sub> × c<sub>eau</sub>). À énergie égale, un combustible contenant du carbone libère plus ou moins de CO₂ ; le dihydrogène n'en libère pas en brûlant.",
  piege: "Le classement change avec l'unité : par gramme, le dihydrogène gagne ; par millilitre de gaz, il est loin derrière. Et « zéro CO₂ à la combustion » ne veut pas dire zéro CO₂ : il faut aussi compter la fabrication du dihydrogène. Le bois, lui, rend du CO₂ que l'arbre avait pris à l'air. Du bois humide chauffe moins : l'eau qu'il contient ne brûle pas, et l'évaporer coûte de l'énergie (cette perte n'est pas comptée ici).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, st = {q: 0, md: "g", f: SETS.u.slice(), T: 0, au: 0, drag: 0, hv: -1};
    var seg = k.seg("À comparer", [["g", "1 g de chacun"], ["mL", "1 mL de chacun"], ["e", "50 kJ de chacun"]], "g", function(v){ stop(); st.md = v; allume(); });
    var sel = k.select("Combustibles", [["u", "Bois, éthanol, butane, H₂"], ["f", "Quatre fossiles, dont le charbon"], ["c", "Éthanol, essence, méthane, H₂"], ["p", "Ton choix : clique un poste"]], "u", function(v){ stop(); if (SETS[v]) st.f = SETS[v].slice(); allume(); });
    var sq = k.slider("Part déjà brûlée", 0, 100, 1, 0, "%", function(v){ stop(); st.q = v / 100; }), sm = k.slider("Masse d'eau dans chaque bécher", 500, 1000, 50, 500, "g", function(){ stop(); }), sh = k.slider("Eau contenue dans le bois", 0, 60, 5, 0, "%", function(){ stop(); });
    k.button("Rallumer les brûleurs", function(){ stop(); allume(); }, true);
    var demo = D.demo(k, function(){ st.f = SETS.u.slice(); sel.set("u"); sm.set(500); sh.set(0); st.au = 0; drive(0); });
    var ro = k.readouts(["L'eau chauffe le plus", "L'eau chauffe le moins", "Le plus de CO₂", "Le moins de CO₂"]), nt = D.note(k);
    function stop(){ demo.stop(); st.au = 0; }
    function allume(){ st.q = 0; st.au = 1; }
    function data(id){ var f = F[id], h = id === "bois" ? sh.value / 100 : 0, e = f.dh / f.M * (1 - h), m = st.md === "g" ? 1 : st.md === "mL" ? f.r : EV / e; return {id: id, f: f, e: e, m: m, E: m * e, dT: m * e / (sm.value / 1000 * CE), co2: m * (1 - h) * f.nC * 44 / f.M, h: h, n: h > 0 ? f.nh : f.n}; }
    /* nombres : assez de chiffres pour ne jamais afficher zéro à tort */
    function dg(v){ return (v < 0.0005 ? "+0" : "+" + (v < 0.095 ? D.fx(v, 3) : D.fx(v, 1))) + " °C"; }
    function gr(v){ return (v === 0 ? "0" : v < 0.0005 ? "< 0,001" : v < 0.095 ? D.fx(v, v < 0.00095 ? 4 : 3) : D.fx(v, 2)) + " g"; }
    function kj(v){ return (v < 0.0005 ? "0" : v < 0.95 ? D.fx(v, 3) : D.fx(v, 1)) + " kJ"; }
    function mg(v){ return v === 0 ? "0 g" : v < 0.01 ? D.fx(v * 1000, v < 0.001 ? 3 : 2) + " mg" : D.fx(v, 2) + " g"; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var m = t < 15.8 ? "g" : "e"; if (st.md !== m || seg.value !== m){ st.md = m; seg.set(m); } st.q = m === "g" ? D.u(t, 1.5, 7.8) : D.u(t, 17, 21.4); }
    function titre(t){ return D.titre(t, [[0, "1 g : qui chauffe le plus ?", ["quatre combustibles, même masse, même eau", "même masse brûlée, même eau"], -1],
      [1.5, "On brûle 1 g de chacun", ["chaque flamme chauffe 500 g d'eau"], -1],
      [8, [["Dihydrogène : +68,4 °C", D.RED]], ["butane +23,7 ; éthanol +14,2 ; bois +8,3 °C"], 3],
      [12, [["1 g de butane : 3,0 g de CO₂", D.INK]], ["l'oxygène du CO₂ vient de l'air ; dihydrogène : 0 g", "l'oxygène du CO₂ vient de l'air"], 2],
      [15.8, "Et pour la même énergie ?", ["50 kJ chacun : on adapte la masse brûlée"], -1],
      [21.6, [["CO₂ : bois 4,7 g, butane 3,1 g", D.INK]], ["même échauffement, +23,9 °C ; dihydrogène : 0 g", "même échauffement ; dihydrogène : 0 g"], 0]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), t = G.tr, on = t && p.y > t.y - 26 && p.y < t.y + 18 && p.x > t.a - 16 && p.x < t.b + 16, j = G.cw && p.y > 90 && p.y < 552 ? Math.floor((p.x - 10) / G.cw) : -1; if (j < 0 || j > 3) j = -1;
      if (type === "move"){ st.hv = j; c.cv.style.cursor = on ? "ew-resize" : j >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (on){ stop(); st.drag = 1; } else if (j >= 0){ stop(); if (st.q < 1 && st.q > 0) st.q = 1; var i = ORD.indexOf(st.f[j]); do { i = (i + 1) % ORD.length; } while (st.f.indexOf(ORD[i]) >= 0); st.f[j] = ORD[i]; sel.set("p"); allume(); } }
      if ((type === "down" || type === "drag") && st.drag) st.q = D.clamp((p.x - t.a) / (t.b - t.a), 0, 1);
      if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- dessins ---- */
    function flamme(ctx, x, y, h, w, ty, s){ if (h < 3) return; var T = st.T, a = Math.sin(T * 9 + s) * 0.1 + Math.sin(T * 15.3 + s * 2) * 0.06, hh = h * (1 + a * 0.7), dx = w * 0.35 * Math.sin(T * 6.1 + s), C = {g: [["rgba(70,130,235,.62)", "rgba(110,170,250,.16)"], ["rgba(190,220,255,.95)", "rgba(110,165,250,.5)"]], h: [["rgba(150,180,235,.34)", "rgba(170,195,245,.07)"], ["rgba(215,228,255,.65)", "rgba(165,190,245,.22)"]], l: [["rgba(236,120,30,.72)", "rgba(245,170,60,.16)"], ["rgba(255,228,130,.98)", "rgba(250,170,60,.55)"]]}[ty];
      function goutte(k1, col){ var b = hh * k1, z = w * k1; ctx.fillStyle = D.lin(ctx, 0, y, 0, y - b, [[0, col[0]], [1, col[1]]]); ctx.beginPath(); ctx.moveTo(x - z * 0.32, y); ctx.bezierCurveTo(x - z * 1.05, y - b * 0.34, x - z * 0.2 + dx * 0.4, y - b * 0.62, x + dx * k1, y - b); ctx.bezierCurveTo(x + z * 0.3 + dx * 0.4, y - b * 0.6, x + z * 1.05, y - b * 0.32, x + z * 0.32, y); ctx.closePath(); ctx.fill(); }
      D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, x, y - hh * 0.4, 0, h * 0.95, ty === "l" ? [[0, "rgba(250,170,70,.3)"], [1, "rgba(250,170,70,0)"]] : [[0, "rgba(110,160,250,.22)"], [1, "rgba(110,160,250,0)"]]); ctx.beginPath(); ctx.arc(x, y - hh * 0.4, h * 0.95, 0, 6.2832); ctx.fill(); goutte(1, C[0]); goutte(0.56, C[1]); }); }
    function metal(ctx, x0, x1){ return D.lin(ctx, x0, 0, x1, 0, D.dk(ctx) ? [[0, "#4c5c76"], [0.4, "#9fb0c8"], [1, "#3f4e66"]] : [[0, "#77859a"], [0.4, "#dfe6ee"], [1, "#68768b"]]); }
    function bruleur(ctx, d, x, yb, q, bw){ var f = d.f, dk = D.dk(ctx), i; D.raw(ctx, function(){ ctx.save(); ctx.lineJoin = ctx.lineCap = "round";
        if (f.b === "l"){   /* lampe à mèche : le liquide baisse */
          var rx = Math.min(23, bw * 0.34), ry = 17, cy = yb - ry - 1; ctx.fillStyle = metal(ctx, x - 7, x + 7); ctx.fillRect(x - 2, yb - 51, 4, 12); D.rr(ctx, x - 7, yb - 42, 14, 8, 2); ctx.fill();
          ctx.save(); ctx.beginPath(); ctx.ellipse(x, cy, rx, ry, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(170,200,240,.13)" : "rgba(233,241,249,.95)"; ctx.fill(); ctx.clip(); var ly = cy + ry - 2 * ry * D.lerp(0.78, 0.2, q); ctx.fillStyle = D.rgba(f.col, 0.75); ctx.fillRect(x - rx, ly, 2 * rx, ry * 2); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(x - rx, ly, 2 * rx, 1.4); ctx.restore();
          D.line(ctx, [[x, yb - 34], [x + 2, yb - 14], [x - 5, yb - 6]], dk ? "#c9bfa6" : "#b9ab8a", 2.4); ctx.strokeStyle = dk ? "#9fb6d8" : "#6f86a3"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(x, cy, rx, ry, 0, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.ellipse(x, cy, rx - 5, ry - 5, 0, 3.5, 4.4); ctx.stroke(); }
        else if (f.b === "g"){   /* bec à gaz et son tuyau de couleur */
          ctx.strokeStyle = D.shade(f.col, dk ? 0.12 : 0); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 4, yb - 13); ctx.bezierCurveTo(x + bw * 0.26, yb - 13, x + bw * 0.24, yb - 3, x + bw * 0.5, yb - 3); ctx.stroke(); ctx.fillStyle = metal(ctx, x - 5, x + 5); ctx.fillRect(x - 5, yb - 50, 10, 42); D.rr(ctx, x - 7, yb - 26, 14, 9, 2); ctx.fillStyle = metal(ctx, x - 7, x + 7); ctx.fill(); ctx.strokeStyle = "rgba(40,55,80,.35)"; ctx.lineWidth = 1; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x - 7, yb - 9); ctx.lineTo(x + 7, yb - 9); ctx.lineTo(x + 18, yb); ctx.lineTo(x - 18, yb); ctx.closePath(); ctx.fillStyle = metal(ctx, x - 18, x + 18); ctx.fill(); }
        else {   /* coupelle : bûchettes ou morceaux, qui se consument */
          ctx.fillStyle = metal(ctx, x - 4, x + 4); ctx.fillRect(x - 3, yb - 28, 6, 22); D.rr(ctx, x - 15, yb - 6, 30, 6, 3); ctx.fill(); var rs = 1 - 0.55 * q, sol = yb - 35;
          if (d.id === "bois"){ [[-0.3, 5, -0.12], [0.3, 5, 0.1], [0, 12, 0.32]].forEach(function(z, i){ ctx.save(); ctx.translate(x + z[0] * 8, sol - z[1] * rs * 0.9 + 1); ctx.rotate(z[2]); var L = 34 * (1 - 0.25 * q), hh = 6.5 * rs, cc = D.mix(f.col, "#3c3a38", q * 0.85); D.rr(ctx, -L / 2, -hh / 2, L, hh, 2); ctx.fillStyle = D.lin(ctx, 0, -hh / 2, 0, hh / 2, [[0, D.shade(cc, 0.28)], [1, D.shade(cc, -0.28)]]); ctx.fill(); ctx.restore(); }); }
          else [[-11, 4, 7], [0, 4, 7.5], [11, 4, 7], [-5, 13, 6.5], [6, 13, 6.5]].forEach(function(z, i){ var r = z[2] * rs, X = x + z[0] * (0.6 + 0.4 * rs), Y = sol - z[1] * rs; ctx.beginPath(); for (var a = 0; a < 6; a++){ var u = a * 1.047 + i, v = r * (0.85 + 0.2 * Math.sin(a * 2.3 + i)); ctx[a ? "lineTo" : "moveTo"](X + v * Math.cos(u), Y + v * Math.sin(u)); } ctx.closePath(); var br = q > 0 && q < 1 ? 0.45 + 0.2 * Math.sin(st.T * 4 + i * 2) : 0; ctx.fillStyle = D.rad(ctx, X - r * 0.3, Y - r * 0.3, 0, r * 1.3, [[0, D.mix(dk ? "#8a95a6" : "#767d88", "#f58a3a", br)], [1, D.mix(dk ? "#3a4250" : "#2b2f36", "#c63a18", br)]]); ctx.fill(); });
          ctx.beginPath(); ctx.moveTo(x - 24, yb - 36); ctx.quadraticCurveTo(x - 20, yb - 27, x - 10, yb - 27); ctx.lineTo(x + 10, yb - 27); ctx.quadraticCurveTo(x + 20, yb - 27, x + 24, yb - 36); ctx.closePath(); ctx.fillStyle = metal(ctx, x - 24, x + 24); ctx.fill(); }
        ctx.restore(); }); return f.b === "l" ? yb - 50 : f.b === "g" ? yb - 50 : yb - 42; }
    function becher(ctx, d, x, bw, q, y0, y1){ var dk = D.dk(ctx), dT = d.dT * q, T = T0 + dT, h = y1 - y0, ly = y1 - h * (0.5 + 0.4 * (sm.value - 500) / 500), l = x - bw / 2, i, ch = D.clamp(dT / 70, 0, 1); D.raw(ctx, function(){ ctx.save();
        D.rr(ctx, l, y0, bw, h, 8); ctx.fillStyle = dk ? "rgba(170,200,240,.07)" : "rgba(240,246,252,.8)"; ctx.fill(); ctx.save(); D.rr(ctx, l + 1, y0, bw - 2, h - 1, 8); ctx.clip();
        var e0 = D.mix(dk ? "#3f78b5" : "#a9d2f2", dk ? "#b5563f" : "#f3a48f", ch), e1 = D.mix(dk ? "#2b578a" : "#7db8e6", dk ? "#8f3a28" : "#e57b62", ch); ctx.fillStyle = D.lin(ctx, 0, ly, 0, y1, [[0, D.rgba(e0, 0.8)], [1, D.rgba(e1, 0.9)]]); ctx.fillRect(l, ly, bw, y1 - ly); ctx.fillStyle = "rgba(255,255,255,.65)"; ctx.fillRect(l, ly - 0.6, bw, 1.6);
        /* petites bulles d'air quand l'eau chauffe */
        if (dT > 5) for (i = 0; i < Math.min(9, dT / 6); i++){ var u = (st.T * (0.25 + 0.05 * (i % 4)) + i * 0.37) % 1, bx = l + bw * (0.14 + 0.72 * ((i * 0.41) % 1)); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(bx + Math.sin(st.T * 3 + i) * 1.5, y1 - 6 - u * (y1 - ly - 8), 1.4 + (i % 3) * 0.6, 0, 6.2832); ctx.stroke(); }
        ctx.restore();
        ctx.strokeStyle = dk ? "#9fb6d8" : "#6f86a3"; ctx.lineWidth = 1.7; ctx.beginPath(); ctx.moveTo(l - 3, y0 - 1); ctx.quadraticCurveTo(l, y0, l, y0 + 6); ctx.lineTo(l, y1 - 8); ctx.arcTo(l, y1, l + 8, y1, 8); ctx.lineTo(l + bw - 8, y1); ctx.arcTo(l + bw, y1, l + bw, y1 - 8, 8); ctx.lineTo(l + bw, y0 + 6); ctx.quadraticCurveTo(l + bw, y0, l + bw + 3, y0 - 1); ctx.stroke(); for (i = 1; i < 5; i++) D.line(ctx, [[l + 1.5, y1 - h * i * 0.19], [l + (i % 2 ? 7 : 10), y1 - h * i * 0.19]], dk ? "rgba(190,210,240,.55)" : "rgba(80,105,140,.55)", 1); D.line(ctx, [[l + bw - 5, y0 + 14], [l + bw - 5, y1 - 14]], "rgba(255,255,255," + (dk ? 0.22 : 0.85) + ")", 2.4);
        /* thermomètre : de 0 à 100 °C */
        var tx = x + bw * 0.08, tb = y1 - 13, tt = y0 - 12, Y = function(v){ return tb - 9 - v / 100 * (tb - 9 - tt - 7); }; D.rr(ctx, tx - 5, tt, 10, tb - tt, 5); ctx.fillStyle = dk ? "#22344f" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#a9bcd8" : "#56687f"; ctx.lineWidth = 1.3; ctx.stroke(); for (i = 0; i <= 100; i += 10) D.line(ctx, [[tx + 5, Y(i)], [tx + (i % 50 ? 8 : 11), Y(i)]], dk ? "#a9bcd8" : "#56687f", 1.1);
        ctx.fillStyle = "#d93a2b"; ctx.fillRect(tx - 2.2, Y(T), 4.4, tb - Y(T)); D.line(ctx, [[tx - 9, Y(T0)], [tx - 5, Y(T0)]], dk ? "#8fc0ff" : "#1a5fa8", 2.2); D.disc(ctx, tx, tb, 7.5, dk ? "#a9bcd8" : "#56687f"); D.disc(ctx, tx, tb, 6.3, "#d93a2b"); D.disc(ctx, tx - 2, tb - 2, 1.8, "rgba(255,255,255,.6)");
        ctx.restore(); }); }
    /* CO₂ recueilli dans un cylindre à piston : hauteur proportionnelle à la masse, une molécule dessinée pour 0,25 g */
    function cylindre(ctx, x, yb, w, h, m, plein, s){ var dk = D.dk(ctx), hg = h * Math.min(1, m / plein), n = m > 0 ? Math.max(1, Math.round(m / 0.25)) : 0, yp = yb - hg; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x - w / 2, yb - h - 6, w, h + 6, 5); ctx.fillStyle = dk ? "rgba(170,200,240,.07)" : "rgba(238,243,249,.9)"; ctx.fill(); if (hg > 0.5){ ctx.fillStyle = dk ? "rgba(150,165,190,.25)" : "rgba(120,132,150,.2)"; ctx.fillRect(x - w / 2 + 1, yp, w - 2, hg); }
        if (hg > 7){ var nc = Math.max(2, Math.floor(w / 17)), nr = Math.ceil(n / nc), i; for (i = 0; i < n; i++){ var r = Math.floor(i / nc), u = r === nr - 1 ? n - r * nc : nc, X = x - w / 2 + w * ((i % nc) + 0.5) / u + 1.6 * Math.sin(st.T * 2.3 + i * 1.7 + s), Y = yb - hg * (r + 0.5) / nr + 1 * Math.cos(st.T * 2.9 + i * 2.1), a = 0.5 * Math.sin(st.T * 0.9 + i * 1.3 + s), cx = 4.3 * Math.cos(a), sy = Math.min(3, hg / nr / 4) * Math.sin(a) * 1.4; D.disc(ctx, X - cx, Y - sy, 2.7, "#d63a2f"); D.disc(ctx, X + cx, Y + sy, 2.7, "#d63a2f"); D.disc(ctx, X, Y, 2.8, dk ? "#aab6c8" : "#4b5566"); } }
        ctx.strokeStyle = dk ? "#9fb6d8" : "#6f86a3"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - w / 2, yb - h - 6); ctx.lineTo(x - w / 2, yb); ctx.lineTo(x + w / 2, yb); ctx.lineTo(x + w / 2, yb - h - 6); ctx.stroke(); D.rr(ctx, x - w / 2 + 1, yp - 5, w - 2, 5, 2); ctx.fillStyle = metal(ctx, x - w / 2, x + w / 2); ctx.fill(); ctx.restore(); }); }
    function nom(d, i){ var s = d.n[i || 0] || d.n[0]; return s.charAt(0).toUpperCase() + s.slice(1); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, q = st.q, md = st.md, fin = q >= 0.9995, A = st.f.map(data), cw = (W - 20) / 4, j, h, hi = -1, x;
      var par = A.slice().sort(function(a, b){ return b.dT - a.dT; }), pc = A.slice().sort(function(a, b){ return b.co2 - a.co2; }), me = D.fx(sm.value, 0) + " g d'eau", deux = mob || A.some(function(z){ return D.tw(ctx, mg(z.m) + " · " + kj(z.E), 13.5, 800) > cw - 12; }); G.cw = cw;
      /* ---- bandeau ---- */
      if (on){ h = titre(t); hi = h[3]; }
      else if (fin && md === "e") h = [0, "CO₂ : de " + (pc[3].co2 ? D.fx(pc[3].co2, 1) : "0") + " à " + D.fx(pc[0].co2, 1) + " g", ["50 kJ partout : " + me + " gagnent " + dg(A[0].dT).slice(1), "50 kJ partout : l'eau gagne " + dg(A[0].dT).slice(1)]];
      else if (fin){ hi = st.f.indexOf(par[0].id); h = [0, [[nom(par[0]) + " : " + dg(par[0].dT), D.RED]], md === "mL" && par[3].f.r < 0.01 ? [par[3].n[0] + " gazeux : " + dg(par[3].dT) + " seulement", par[3].n[0] + " : " + dg(par[3].dT)] : ["pour 1 " + md + " brûlé sous " + me + " ; " + par[3].n[0] + " : " + dg(par[3].dT), "1 " + md + " brûlé, " + me]]; }
      else h = [0, md === "e" ? D.fx(EV * q, 1) + " kJ libérés partout" : D.fx(q, 2) + " " + md + " brûlé de chacun", st.au ? ["quelle eau va chauffer le plus ?"] : ["glisse la poignée jusqu'au bout"]]; if (!on && !fin && md === "e" && st.au) h[2] = ["même chaleur : et le CO₂ ?"];
      D.head(ctx, W, h[1], h[2]);
      /* ---- les quatre postes ---- */
      var y0 = 90, y1 = 426, yb = 366, bh0 = 148, bh1 = 258; D.card(ctx, 10, y0, W - 20, y1 - y0); D.card(ctx, 10, 432, W - 20, 120);
      if (hi >= 0) D.raw(ctx, function(){ [[y0 + 4, y1 - y0 - 8], [436, 112]].forEach(function(z){ D.rr(ctx, 10 + hi * cw + 3, z[0], cw - 6, z[1], 10); ctx.fillStyle = dk ? "rgba(244,197,66,.10)" : "rgba(224,138,30,.10)"; ctx.fill(); }); });
      D.raw(ctx, function(){ D.rr(ctx, 16, yb, W - 32, 7, 3.5); ctx.fillStyle = D.lin(ctx, 0, yb, 0, yb + 7, dk ? [[0, "#4a5f80"], [1, "#2c3d58"]] : [[0, "#d5dde7"], [1, "#aebccd"]]); ctx.fill(); });
      for (j = 0; j < 4; j++){ var d = A[j], bw = Math.min(100, cw - 18), dT = d.dT * q; x = 10 + (j + 0.5) * cw;
        D.T(ctx, dg(dT), x, 107, {s: mob ? 15 : 19, w: 800, c: q > 0 ? D.RED : D.MUT}); D.T(ctx, (mob ? "" : "eau à ") + D.fx(T0 + dT, 1) + " °C", x, 125, {s: mob ? 12.4 : 13.5, w: 700, c: D.MUT});
        /* support : trépied et toile */
        D.raw(ctx, function(){ var cc = dk ? "#8ea1bf" : "#5d6d84"; D.line(ctx, [[x - bw * 0.42, bh1 + 6], [x - bw * 0.5, yb]], cc, 3); D.line(ctx, [[x + bw * 0.42, bh1 + 6], [x + bw * 0.5, yb]], cc, 3); });
        var yf = bruleur(ctx, d, x, yb, q, bw), pw = q > 0 && q < 1 ? D.u(q, 0, 0.03) * D.u(1 - q, 0, 0.03) : 0, P = d.E / (md === "e" ? 50 : 60), hf = (yf - bh1 - 6) * D.clamp(0.45 + 0.6 * Math.sqrt(P), 0.45, 1.02);
        if (d.E < 1) hf = 9; flamme(ctx, x, yf + 1, hf * pw, Math.min(20, bw * 0.24) * (d.E < 1 ? 0.4 : 1), d.id === "h2" ? "h" : d.f.b === "g" ? "g" : "l", j * 1.9);
        D.raw(ctx, function(){ D.rr(ctx, x - bw * 0.5, bh1 + 2, bw, 5, 2.5); ctx.fillStyle = metal(ctx, x - bw / 2, x + bw / 2); ctx.fill(); });
        becher(ctx, d, x, bw, q, bh0, bh1);
        /* nom (cliquable), masse brûlée, énergie libérée */
        var sz = mob ? 12.2 : 14.5, no = D.pick(ctx, d.n, sz, 800, cw - 8), wn = Math.min(cw - 3, D.tw(ctx, no, sz, 800) + 13), yn = deux ? 376 : 378; D.raw(ctx, function(){ D.rr(ctx, x - wn / 2, yn, wn, 19, 9.5); ctx.fillStyle = dk ? "#22344f" : j === st.hv ? "#dfe9f5" : "#edf2f8"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.4)" : "rgba(26,95,168,.32)"; ctx.lineWidth = 1; ctx.stroke(); }); D.T(ctx, no, x, yn + 10, {s: sz, w: 800, c: D.BLUE});
        if (deux){ D.T(ctx, mg(d.m * q), x, 403, {s: 12.6, w: 800}); D.T(ctx, kj(d.E * q), x, 416.5, {s: 12.6, w: 800, c: D.OTX}); } else D.fit(ctx, [mg(d.m * q) + " · " + kj(d.E * q)], x, 410, cw - 6, {s: 13.5, w: 800, c: D.INK});
        cylindre(ctx, x, 528, Math.min(70, cw - 22), 56, d.co2 * q, PLEIN[md], j * 2.1);
        D.T(ctx, gr(d.co2 * q), x, 541, {s: mob ? 13.5 : 15, w: 800, c: d.co2 > 0 ? D.INK : D.GREEN}); }
      D.T(ctx, "CO₂ produit par chaque flamme", 22, 449, {s: 13.5, w: 800, a: "left"});
      /* ---- poignée : quantité brûlée ---- */
      D.card(ctx, 10, 560, W - 20, 50); var a = 28, b = W - 28, ty = 594, xq = D.lerp(a, b, q); G.tr = {a: a, b: b, y: ty}; D.fit(ctx, md === "e" ? ["énergie libérée par chaque flamme : " + D.fx(EV * q, 1) + " kJ", "énergie libérée : " + D.fx(EV * q, 1) + " kJ"] : ["quantité brûlée de chaque combustible : " + D.fx(q, 2) + " " + md, "brûlé, pour chacun : " + D.fx(q, 2) + " " + md], 22, 573, W - 44, {s: 13.5, w: 700, a: "left"});
      D.raw(ctx, function(){ D.line(ctx, [[a, ty], [b, ty]], dk ? "#33465f" : "#d3dce7", 6); if (q > 0) D.line(ctx, [[a, ty], [xq, ty]], dk ? "#f0a04a" : "#e08a1e", 6); }); if (!on && !st.drag && !st.au) D.appel(ctx, xq, ty, 9, D.ORANGE, st.T); D.dot(ctx, xq, ty, D.OTX, 7.5);
      V.end();
      sq.set(Math.round(q * 100)); function ega(L, ky){ return Math.abs(L[0][ky] - L[3][ky]) < 1e-9; }
      var vu = fin && !(on && t < 8), vc = fin && !(on && t < 12) && !(on && t > 15.8 && t < 21.6); if (on && t > 15.8 && t < 21.6) vu = false;
      ro.set(0, !vu ? "?" : md === "e" ? "égalité : " + dg(A[0].dT) : nom(par[0]) + " : " + dg(par[0].dT)); ro.set(1, !vu ? "?" : md === "e" ? "égalité : " + dg(A[0].dT) : nom(par[3]) + " : " + dg(par[3].dT)); ro.set(2, !vc ? "?" : nom(pc[0]) + " : " + gr(pc[0].co2)); ro.set(3, !vc ? "?" : nom(pc[3]) + " : " + gr(pc[3].co2));
      var mod = "Modèle : toute l'énergie va à l'eau, au départ à 20 °C ; en vrai, une grande partie chauffe l'air et le récipient. Combustions complètes, eau formée liquide.", txt;
      if (!vu) txt = "Regarde les thermomètres et les cylindres de CO₂ pendant la combustion. " + mod;
      else if (md === "g") txt = "Pouvoirs calorifiques : " + A.map(function(z){ return z.n[0] + " " + D.fx(z.e, 1); }).join(" ; ") + " kJ/g, c'est-à-dire en MJ/kg. " + mod;
      else if (md === "mL") txt = "Un gaz est très peu dense : 1 mL de gaz contient très peu de matière (24 L/mol à 20 °C). " + (st.f.indexOf("butane") >= 0 ? "Le butane est ici liquide, comme dans sa bouteille. " : "") + "Masses volumiques arrondies, valeurs d'exemple. " + mod;
      else txt = "À énergie égale, on brûle " + A.map(function(z){ return mg(z.m) + " " + (z.h > 0 ? "de bois humide" : z.f.d.replace(/^du /, "de ").replace(/^de l'/, "d'")); }).join(", ") + ". " + mod;
      if (st.f.indexOf("bois") >= 0 && vu) txt += " Bois : modélisé par la cellulose" + (sh.value > 0 ? ", " + sh.value + " % de sa masse est de l'eau, qui ne brûle pas." : "."); if (st.f.indexOf("essence") >= 0 && vu) txt += " Essence : modélisée par l'octane."; if (st.f.indexOf("charbon") >= 0 && vu) txt += " Charbon : modélisé par du carbone pur.";
      nt(txt, vu ? "ok" : "");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.au){ st.q = Math.min(1, st.q + dt / 4.5); if (st.q >= 1) st.au = 0; } render(); }).play();
  }
});
})();
/* </v8 c5-c06-combustibles> */

/* <v8 c5-c06-hess> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux groupes de molécules quittent le même niveau d'énergie, l'un va droit au but, l'autre fait un détour ; ils arrivent au même niveau */
var MN = "\u2212", TF = 27;
var COL = {C: "#5a6577", O: "#d63a2f", H: "#e9edf3"}, RAY = {C: 0.74, O: 0.74, H: 0.5};
var GEO = {   /* formes, en unités u ; [atomes], [liaisons i, j, ordre] */
  at: [[[0, 0]], []], o2: [[[-0.95, 0], [0.95, 0]], [[0, 1, 2]]], o2v: [[[0, -0.95], [0, 0.95]], [[0, 1, 2]]], h2: [[[-0.72, 0], [0.72, 0]], [[0, 1, 1]]],
  co: [[[-1, 0], [1, 0]], [[0, 1, 3]]], co2: [[[0, 0], [-2, 0], [2, 0]], [[0, 1, 2], [0, 2, 2]]], h2o: [[[0, -0.5], [-1.15, 0.39], [1.15, 0.39]], [[0, 1, 1], [0, 2, 1]]], ch4: [null, [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]]]};
var ATS = [["at", 0.9, 1.15, [0]], ["at", -1.7, -1.2, [1]], ["at", -2.6, 1.15, [2]], ["at", 1.7, -1.2, [3]], ["at", 2.6, 1.15, [4]], ["at", -3.4, -1.2, [5]], ["at", 0, -1.2, [6]], ["at", -0.9, 1.15, [7]], ["at", 3.4, -1.2, [8]]],
  MET = [["ch4", -2.3, 0.42, [0, 1, 2, 3, 4]], ["o2", 2.35, -1.15, [5, 6]], ["o2", 2.35, 1.15, [7, 8]]], BRU = [["co2", 0, -1.15, [0, 5, 6]], ["h2o", -2.1, 1.2, [7, 1, 2]], ["h2o", 2.1, 1.2, [8, 3, 4]]], ELE = [["at", -3.4, 0, [0]], ["h2", -0.9, -1.15, [1, 2]], ["h2", -0.9, 1.15, [3, 4]], ["o2", 2.5, -1.15, [5, 6]], ["o2", 2.5, 1.15, [7, 8]]];
var R = {
  co: {at: "CCOOOO", hw: 2.92, um: 14.3, d: -394, a: -111, b: -283, unk: 1, bu: [0.8, 0.8, -0.8, 0, -0.8, 0], S: [[["at", -2.15, -1.15, [0]], ["o2", 1.2, -1.15, [2, 3]], ["at", -2.15, 1.15, [1]], ["o2", 1.2, 1.15, [4, 5]]], [["co", -1.1, -1.15, [0, 2]], ["co", -1.1, 1.15, [1, 4]], ["o2v", 2, 0, [3, 5]]], [["co2", 0, -1.15, [0, 2, 3]], ["co2", 0, 1.15, [1, 4, 5]]]],
    L: ["C + O₂", "CO + ½ O₂", "CO₂"], q: ["C + O₂ → CO₂", "C + ½ O₂ → CO", "CO + ½ O₂ → CO₂"], via: ["Chemin 2 : passer par CO", "Chemin 2 : par CO"],
    nt: "Énergies pour 1 mol de carbone (graphite), à 25 °C, arrondies au kJ. On dessine 2 C et 2 O₂ pour ne pas couper une molécule en deux.", ex: ["seule, l'étape 1 est difficile à mesurer : il se forme aussi du CO₂", "l'étape 1 seule : il se forme aussi du CO₂", "l'étape 1 seule se mesure mal"]},
  li: {at: "CHHHHOOOO", hw: 4.2, um: 16, d: -810, a: 2648, b: -3458, unk: 0, S: [MET, ATS, BRU],
    L: ["CH₄ + 2 O₂", "C + 4 H + 4 O", "CO₂ + 2 H₂O"], q: ["CH₄ + 2 O₂ → CO₂ + 2 H₂O", ["rompre 4 C–H et 2 O=O : 4 × 413 + 2 × 498", "4 × 413 + 2 × 498 = 2\u202f648"], ["former 2 C=O et 4 O–H : 2 × 803 + 4 × 463", "2 × 803 + 4 × 463 = 3\u202f458"]], via: ["Chemin 2 : les atomes isolés", "Chemin 2 : atomes"],
    nt: "Énergies de liaison moyennes (kJ/mol) : C–H 413, O=O 498, C=O dans CO₂ 803, O–H 463 ; toutes les espèces sont des gaz. Le résultat est une estimation : la mesure donne environ " + MN + "802 kJ/mol.", ex: ["énergie des liaisons rompues moins énergie des liaisons formées", "liaisons rompues moins liaisons formées"]},
  ch: {at: "CHHHHOOOO", hw: 4.2, um: 16, d: -76, a: -966, b: 890, unk: 0, pale: [5, 6, 7, 8], S: [ELE, BRU, MET],
    L: ["C + 2 H₂ + 2 O₂", "CO₂ + 2 H₂O", "CH₄ + 2 O₂"], q: ["C + 2 H₂ → CH₄", ["brûler C et 2 H₂ : " + MN + "394 + 2 × (" + MN + "286)", MN + "394 + 2 × (" + MN + "286) = " + MN + "966"], ["combustion de CH₄ à l'envers : " + MN + "890 devient +890", "sens inverse : " + MN + "890 devient +890"]], via: ["Chemin 2 : par les combustions", "Chemin 2 : détour"],
    nt: "Combustions, eau liquide, 25 °C : C " + MN + "394, H₂ " + MN + "286, CH₄ " + MN + "890 kJ/mol. On inverse une équation : ΔH change de signe. Valeurs arrondies : on trouve " + MN + "76, une table donne environ " + MN + "75 kJ/mol. Chemin 1 : O₂ (pâle) n'intervient pas.", ex: ["la réaction directe ne se mesure pas : on passe par trois combustions", "on ne mesure que les combustions"]}
};
function nb(v){ return (v < 0 ? MN : "+") + D.fx(Math.abs(v), 0); }
function somme(a, b){ return nb(a) + (b < 0 ? " + (" + nb(b) + ")" : " + " + D.fx(b, 0)); }
SFA.sim({
  id: "c5-c06-hess", ch: "c06", tag: "Deux chemins",
  titre: "Loi de Hess : deux chemins, la même énergie",
  resume: "Le carbone brûle d'un coup, ou en passant par CO : les molécules descendent par deux chemins et arrivent au même niveau d'énergie.",
  but: "Deux groupes de molécules partent du même niveau d'énergie. Attrape la poignée d'un plateau et fais-le glisser jusqu'à l'arrivée, ou clique dans une colonne pour lancer l'étape suivante. Compare l'énergie du chemin direct et la somme des deux étapes. Change ensuite de réaction.",
  aRetenir: "À pression constante, l'énergie échangée ne dépend que de l'état initial et de l'état final, pas du chemin : ΔH(direct) = ΔH(étape 1) + ΔH(étape 2). On peut donc calculer une étape qu'on ne sait pas mesurer. En Première, c'est ce qui justifie le calcul de l'énergie molaire de réaction (notée E<sub>r</sub>) : énergie des liaisons rompues moins énergie des liaisons formées, en passant par les atomes isolés.",
  piege: "Quand on inverse une équation, ΔH change de signe ; quand on la multiplie, ΔH est multiplié aussi. Niveau plus bas à l'arrivée : ΔH est négatif, la réaction libère de l'énergie (exothermique).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {};
    var st = {s1: 0, s2: 0, g1: null, g2: null, inc: 0, T: 0, drag: 0, id: "co", at: 0};
    var sel = k.select("Réaction", [["co", "Combustion du carbone, par CO"], ["li", "Combustion du méthane, par les atomes isolés"], ["ch", "Formation du méthane, par les combustions"]], "co", function(v){ stop(); st.id = v; auto(); });
    var sa = k.slider("Avancement du chemin 1", 0, 100, 1, 0, "%", function(v){ stop(); st.s1 = v / 100; }), sb = k.slider("Avancement du chemin 2", 0, 100, 1, 0, "%", function(v){ stop(); st.s2 = v / 50; });
    var tg = k.toggle("Cacher une valeur, pour la calculer", false, function(v){ var a = st.at; stop(); st.at = a; if (v){ st.at = 0; st.s1 = 1; st.s2 = 2; } st.inc = v ? 1 : 0; });
    k.button("Refaire les deux chemins", function(){ stop(); auto(); }, true);
    var demo = D.demo(k, function(){ st.id = "co"; sel.set("co"); st.at = 0; st.g1 = st.g2 = null; drive(0); });
    var ro = k.readouts(["Chemin 1, direct", "Chemin 2, étape 1", "Chemin 2, étape 2", "Chemin 2, total"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.inc = 0; tg.set(false); } demo.stop(); st.g1 = st.g2 = null; st.at = 0; }
    function auto(){ st.s1 = st.s2 = 0; st.at = 1e-6; st.inc = 0; tg.set(false); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.s1 = D.ease(D.u(t, 1.7, 4.1)); st.s2 = D.ease(D.u(t, 6.5, 8.4)) + D.ease(D.u(t, 9, 10.9)); st.inc = t >= 15.4 && t < 21.6 ? 1 : 0; if (tg.value !== !!st.inc) tg.set(!!st.inc); }
    function titre(t){ return D.titre(t, [[0, "Deux chemins, même énergie ?", ["brûler du carbone : d'un coup, ou en deux étapes", "carbone : d'un coup, ou en deux étapes ?"]],
      [1.6, "Chemin 1 : d'un seul coup", ["C + O₂ → CO₂ : les molécules descendent en énergie", "C + O₂ → CO₂"]],
      [4.2, [["Direct : " + nb(-394) + " kJ/mol", D.RED]], ["1 mol de carbone libère 394 kJ en brûlant"]],
      [6.4, "Chemin 2 : d'abord CO", ["C + ½ O₂ → CO : une première marche", "C + ½ O₂ → CO"]],
      [8.9, "Puis CO brûle à son tour", ["CO + ½ O₂ → CO₂ : une deuxième marche", "CO + ½ O₂ → CO₂"]],
      [11, [[MN + "111 " + MN + " 283 = " + MN + "394 kJ/mol", D.RED]], ["même départ, même arrivée : même énergie", "même départ, même arrivée"]],
      [15.4, "Et si une marche est inconnue ?", ["C → CO se mesure mal : il se forme aussi du CO₂", "C → CO se mesure mal"]],
      [18.6, "? = " + MN + "394 " + MN + " (" + MN + "283)", ["les deux chemins ont le même total", "les deux chemins ont le même total"]],
      [21.6, [[MN + "111 kJ/mol, sans la mesurer", D.GREEN]], ["la loi de Hess : l'énergie ne dépend pas du chemin", "loi de Hess : peu importe le chemin"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y, h = 0; if (!Y) return;
            var col = p.y > 92 && p.y < 508 && p.x > 12 && p.x < G.W - 12 ? (p.x < G.mi ? 1 : 2) : 0; if (col && p.y > G["b" + col][1] - 8 && p.y < G["b" + col][3] + 12) h = col;   /* à la hauteur du plateau : on l'attrape */
      if (type === "move"){ c.cv.style.cursor = h ? "ns-resize" : col ? "pointer" : "default"; return; }
      if (type === "down"){ if (h){ stop(); st.drag = h; st.off = p.y - G["b" + h][3]; st.seg = st.s2 >= 1 ? 1 : 0; } else if (col){ stop(); if (col === 1) st.g1 = st.s1 >= 1 ? 0 : 1; else st.g2 = st.s2 >= 2 ? 0 : st.s2 >= 1 ? 2 : 1; if (col === 1 && st.s1 >= 1) st.s1 = 0; if (col === 2 && st.s2 >= 2) st.s2 = 0; } }
      if (type === "drag" && st.drag){ var y = p.y - st.off - 5, u1 = (y - Y[0]) / (Y[2] - Y[0]), ua = (y - Y[0]) / (Y[1] - Y[0]), ub = (y - Y[1]) / (Y[2] - Y[1]), mono = (Y[1] - Y[0]) * (Y[2] - Y[1]) > 0;
        if (st.drag === 1) st.s1 = D.clamp(u1, 0, 1); else { if (mono) st.seg = ua >= 1 ? 1 : 0; else if (ua >= 1) st.seg = 1; st.s2 = st.seg ? 1 + D.clamp(ub, 0, 1) : D.clamp(ua, 0, 1); } }
      if (type === "up") st.drag = 0; if (type !== "move") k.redraw(); });
    /* ---- molécules ---- */
    function place(M, n, T){ var P = [], B = []; M.forEach(function(m){ var g = GEO[m[0]], a = g[0]; if (m[0] === "ch4"){ a = [[0, 0, 0], [0, -1.55, 0]]; for (var j = 0; j < 3; j++){ var f = T * 0.7 + j * 2.0944; a.push([1.461 * Math.cos(f), 0.517, 1.461 * Math.sin(f)]); } }
        m[3].forEach(function(id, i){ P[id] = [m[1] + a[i][0], m[2] + a[i][1], a[i][2] || 0]; }); g[1].forEach(function(b){ B.push([m[3][b[0]], m[3][b[1]], b[2]]); }); }); return {P: P, B: B}; }
    function mol(ctx, r, i, j, w, x, y, u, al, pale, gh){   /* de l'état i à l'état j, avancement w ; (x, y) = centre du groupe */
      var A = place(r.S[i], 9, st.T), Z = place(r.S[j], 9, st.T), e = D.ease(w), n = r.at.length, P = [], dk = D.dk(ctx), fd = dk ? "#16243a" : "#ffffff", ord = [], q; for (q = 0; q < n; q++){ var b = r.bu ? r.bu[q] * Math.sin(Math.PI * e) * (j === 2 ? 1 : 0) : 0; P.push([x + u * D.lerp(A.P[q][0], Z.P[q][0], e), y + u * (D.lerp(A.P[q][1], Z.P[q][1], e) + b), D.lerp(A.P[q][2], Z.P[q][2], e)]); ord.push(q); }
      function al1(id){ return pale && pale.indexOf(id) >= 0 ? 0.33 : 1; }
      D.raw(ctx, function(){ ctx.save(); ctx.lineCap = "butt"; [[A, 1 - D.u(w, 0, 0.3)], [Z, D.u(w, 0.72, 1)]].forEach(function(z){ if (z[1] <= 0) return; z[0].B.forEach(function(b){ var p = P[b[0]], s = P[b[1]], dx = s[0] - p[0], dy = s[1] - p[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, o = b[2]; ctx.globalAlpha = al * z[1] * al1(b[0]); ctx.strokeStyle = gh ? D.mix(fd, "#7b8798", gh) : dk ? "#9fb0c8" : "#7b8798"; ctx.lineWidth = Math.max(1.6, u * (o === 1 ? 0.2 : 0.15)); for (var m = 0; m < o; m++){ var h = (m - (o - 1) / 2) * u * 0.34; ctx.beginPath(); ctx.moveTo(p[0] + nx * h, p[1] + ny * h); ctx.lineTo(s[0] + nx * h, s[1] + ny * h); ctx.stroke(); } }); });
        ord.sort(function(a, b){ return P[a][2] - P[b][2]; }).forEach(function(q){ var el = r.at[q], rr = u * RAY[el] * (1 + P[q][2] * 0.07), cc = el === "C" && dk ? "#8492a8" : COL[el], p = P[q]; if (gh){ D.disc(ctx, p[0], p[1], rr, D.mix(fd, cc, gh)); ctx.strokeStyle = D.mix(fd, "#46556e", gh * 0.9); ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, 6.2832); ctx.stroke(); return; } ctx.globalAlpha = al * al1(q); ctx.fillStyle = D.rad(ctx, p[0] - rr * 0.32, p[1] - rr * 0.36, rr * 0.05, rr * 1.35, [[0, D.shade(cc, 0.6)], [0.4, cc], [1, D.shade(cc, -0.34)]]); ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = el === "H" ? "rgba(70,85,110,.6)" : "rgba(15,27,45,.28)"; ctx.lineWidth = 0.9; ctx.stroke(); }); ctx.restore(); }); }
    function plateau(ctx, r, i, j, w, x, yb, u, pale, sens, on){ var hw = r.hw * u, gh = 3.9 * u, dk = D.dk(ctx), cy = yb - 11 - gh / 2, act = w > 0.02 && w < 0.98 ? Math.sin(Math.PI * w) : 0;
      if (act > 0) D.raw(ctx, function(){ var cg = sens < 0 ? "#f0932b" : "#4a90e2", rg = hw * 1.35; ctx.save(); ctx.translate(x, cy); ctx.scale(1, Math.min(1, gh / hw / 1.7)); ctx.fillStyle = D.rad(ctx, 0, 0, 0, rg, [[0, D.rgba(cg, 0.55 * act)], [0.55, D.rgba(cg, 0.28 * act)], [1, D.rgba(cg, 0)]]); ctx.beginPath(); ctx.arc(0, 0, rg, 0, 6.2832); ctx.fill(); ctx.restore(); });
      mol(ctx, r, i, j, w, x, cy, u, 1, pale);
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.rr(ctx, x - hw - 5, yb - 7, 2 * hw + 10, 7, 3.5); ctx.fillStyle = D.lin(ctx, 0, yb - 7, 0, yb, dk ? [[0, "#7f93b3"], [1, "#4d6080"]] : [[0, "#8496b0"], [1, "#4c6180"]]); ctx.fill(); ctx.restore(); });
      if (on) D.appel(ctx, x, yb - 3.5, 8, D.ORANGE, st.T); D.dot(ctx, x, yb - 3.5, D.OTX, 6);
      return [x - hw - 5, yb - gh - 12, x + hw + 5, yb + 5]; }
    function render(){
      var ctx = c.ctx, W = V.begin(), r = R[st.id], on = demo.on, t = demo.t, dk = D.dk(ctx), s1 = st.s1, s2 = st.s2, f1 = s1 >= 0.999, fa = s2 >= 0.999, f2 = s2 >= 1.999, inc = st.inc, ud = inc && r.unk === 0, ua = inc && r.unk === 1, h;
      /* ---- bandeau ---- */
      if (on) h = titre(t); else if (inc) h = [0, ud ? "ΔH direct = ?" : "ΔH de l'étape 1 = ?", ["les deux chemins ont le même total : calcule-la", "même total des deux côtés : calcule-la"]];
      else if (f1 && f2) h = [0, [[somme(r.a, r.b) + " = " + nb(r.d) + " kJ/mol", D.RED]], ["même départ, même arrivée : même énergie", "même départ, même arrivée"]];
      else if (f1) h = [0, [["Direct : " + nb(r.d) + " kJ/mol", D.RED]], fa ? ["chemin 2 : encore une étape"] : st.at ? ["et par le chemin 2 ?"] : ["et par le chemin 2 ? fais glisser l'autre plateau", "et par le chemin 2 ?"]];
      else if (f2) h = [0, [["Chemin 2 : " + nb(r.a + r.b) + " kJ/mol", D.RED]], ["et le chemin direct ? fais glisser l'autre plateau", "et le chemin direct ?"]];
      else h = [0, "Deux chemins, même énergie ?", st.at ? ["d'abord le chemin direct, puis le détour", "le chemin direct, puis le détour"] : ["fais glisser un plateau jusqu'à l'arrivée", "fais glisser un plateau"]];
      D.head(ctx, W, h[1], h[2]);
      /* ---- niveaux d'énergie ---- */
      var y0 = 90, y1 = 506, x0 = 36, x1 = W - 20, mi = (x0 + x1) / 2, cw = mi - x0, mob = W < 420, tw = mob ? 58 : r.hw > 4 ? 104 : 124, u = Math.min(r.um, (cw - tw - 8) / (2 * r.hw)), gh = 3.9 * u + 12, E = [0, r.a, r.d], mx = Math.max.apply(0, E), mn = Math.min.apply(0, E), yt = 150 + gh, yf = 458, Y = E.map(function(e){ return yt + (mx - e) / (mx - mn) * (yf - yt); });
      G.W = W; G.Y = Y; G.mi = mi; D.card(ctx, 10, y0, W - 20, y1 - y0);
      D.fit(ctx, ["Chemin 1 : direct"], x0 + cw / 2, y0 + 18, cw - 8, {s: 14.5, w: 800}); D.fit(ctx, r.via, mi + cw / 2 + 2, y0 + 18, cw - 6, {s: 14.5, w: 800});
      D.arrow(ctx, 24, yf + 8, 24, y0 + 34, D.MUT, 1.8, 9); ctx.save(); ctx.translate(24, (y0 + 34 + yf) / 2); ctx.rotate(-Math.PI / 2); D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(-32, -9, 64, 18); }); D.T(ctx, "énergie", 0, 0, {s: 13, w: 700, c: D.MUT}); ctx.restore();
      var lv = dk ? "#7f93b3" : "#4c6180"; D.raw(ctx, function(){ D.line(ctx, [[x0, Y[0]], [x1, Y[0]]], lv, 2.6); D.line(ctx, [[x0, Y[2]], [x1, Y[2]]], lv, 2.6); D.line(ctx, [[mi + 8, Y[1]], [x1, Y[1]]], lv, 2.6); });
      /* plateaux : positions */
      var hw = r.hw * u, g1 = x0 + 6 + hw + (cw - tw - 8 - 2 * hw) / 2, g2 = g1 + cw, w1 = s1, sg = s2 < 1 ? 0 : 1, w2 = s2 - sg, yb1 = D.lerp(Y[0], Y[2], s1), yb2 = sg ? D.lerp(Y[1], Y[2], w2) : D.lerp(Y[0], Y[1], w2);
      function boite(x, y){ return [x - hw - 6, y - gh - 4, x + hw + 6, y + 6]; } var B1 = boite(g1, yb1), B2 = boite(g2, yb2);
      /* étiquettes des niveaux : elles s'effacent quand un plateau passe devant */
      function lab(L, x, y, mxw, o){ var s = o.s || 14.5, tx = D.pick(ctx, L, s, 800, mxw), w; while (s > 12.2 && D.tw(ctx, tx, s, 800) > mxw) s -= 0.2; w = D.tw(ctx, tx, s, 800) / 2; var a = 1; [B1, B2].forEach(function(b){ var ox = Math.min(b[2], x + w) - Math.max(b[0], x - w); if (ox < -2) return; var dv = Math.max(b[1] - (y + 9), (y - 9) - b[3]); a = Math.min(a, D.clamp((dv + 5) / 6, 0, 1)); }); if (a <= 0.02) return; ctx.save(); ctx.globalAlpha *= a; D.T(ctx, tx, x, y, {s: s, w: 800, c: o.c || D.INK, halo: true}); ctx.restore(); }
      var serre = Math.abs(Y[2] - Y[0]) < 40;
      lab(["départ : " + r.L[0]], mi, Y[0] - gh - 17, cw * 1.7, {c: D.BLUE}); lab(["arrivée : " + r.L[2]], mi, Y[2] + (serre ? 42 : 17), cw * 1.7, {c: D.GREEN});
      if (r.a > 0) lab([r.L[1]], g2, Y[1] - gh - 16, cw - 8, {}); else lab([r.L[1]], g2 + (r.a < r.d ? 8 : 0), Y[1] + 16, 2 * hw + 24, {s: 14});
      /* traces laissées au départ */
      function trace(x, w, i){ if (w > 0.52 && !serre) mol(ctx, r, i, i, 0, x, Y[i] - 11 - 3.9 * u / 2, u, 1, null, 0.2 * D.u(w, 0.5, 1)); }
      if (Math.abs(Y[2] - Y[0]) > gh + 6) trace(g1, s1, 0); if (Math.abs(Y[1] - Y[0]) > gh + 2) trace(g2, sg ? 1 : w2, 0); if (sg && Math.abs(Y[1] - Y[2]) > gh + 6) trace(g2, w2, 1);
      /* flèches d'énergie : rouge, énergie libérée ; bleu, énergie reçue */
      var ax1 = x0 + cw - tw / 2, ax2 = mi + cw - tw / 2, dbl = (Y[1] - Y[0]) * (Y[2] - Y[1]) < 0, sp = dbl ? (mob ? 13 : 22) : 0, ts = mob ? 14.5 : 16, un = mob || dbl ? "" : " kJ/mol"; ax2 -= 2;
      function fl(x, ya, yb, w, v, fin, inco, tx, ys){ if (w <= 0.01) return; var ye = D.lerp(ya, yb, w), cc = v < 0 ? D.RED : D.BLUE, bw = mob ? 22 : 38; D.raw(ctx, function(){ var q = D.nt(ctx, inco && fin ? D.OTX : cc), ch = v < 0 ? [[0, D.rgba(q, 0.1)], [1, D.rgba(q, 0.3)]] : [[0, D.rgba(q, 0.1)], [1, D.rgba(q, 0.3)]]; ctx.fillStyle = D.lin(ctx, 0, ya, 0, ye, ch); ctx.fillRect(x - bw / 2, Math.min(ya, ye), bw, Math.abs(ye - ya)); }); if (inco && fin){ D.line(ctx, [[x, ya], [x, yb]], D.OTX, 3, [6, 5]); } else D.arrow(ctx, x, ya, x, ye, cc, 4.5, Math.min(15, Math.abs(ye - ya) * 0.75)); if (fin) TG.push([inco ? "?" : nb(v) + un, tx, ys, {s: ts, c: inco ? D.OTX : cc}]); } var TG = [];
      function tx(v, x){ var q = D.tagW(ctx, nb(v) + un, ts) / 2; return D.clamp(x, 0, x1 - q + 4); }
      fl(ax1, Y[0], Y[2], s1, r.d, f1, ud, ax1, serre ? Y[2] + 17 : (Y[0] + Y[2]) / 2 - 2);
      fl(ax2 - sp, Y[0], Y[1], sg ? 1 : w2, r.a, fa, ua, tx(r.a, ax2 - sp * 0.15), dbl ? D.lerp(Y[0], Y[1], r.a > 0 ? 0.3 : 0.42) : (Y[0] + Y[1]) / 2); fl(ax2 + sp, Y[1], Y[2], sg ? w2 : 0, r.b, f2, 0, tx(r.b, ax2 + sp), dbl ? D.lerp(Y[1], Y[2], r.a > 0 ? 0.26 : 0.3) : (Y[1] + Y[2]) / 2);
      TG.forEach(function(g){ D.tag(ctx, g[0], g[1], g[2], g[3]); });
      /* plateaux chargés de molécules */
      var libre = !on && !st.drag && !st.at && st.g1 == null && st.g2 == null; G.b1 = plateau(ctx, r, 0, 2, w1, g1, yb1, u, r.pale, r.d, libre && !f1); G.b2 = plateau(ctx, r, sg, sg + 1, w2, g2, yb2, u, null, sg ? r.b : r.a, libre && !f2);
      /* légende des atomes */
      var lx = x0 + 6, ly = y1 - 14, els = st.id === "co" ? [["C", "carbone"], ["O", "oxygène"]] : [["C", "carbone"], ["O", "oxygène"], ["H", "hydrogène"]]; D.raw(ctx, function(){ els.forEach(function(e){ var cc = e[0] === "C" && dk ? "#8492a8" : COL[e[0]], rr = e[0] === "H" ? 4.5 : 5.5; ctx.fillStyle = D.rad(ctx, lx + 3, ly - 2, 0.5, rr * 1.4, [[0, D.shade(cc, 0.6)], [0.45, cc], [1, D.shade(cc, -0.3)]]); ctx.beginPath(); ctx.arc(lx + 5, ly, rr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(70,85,110,.5)"; ctx.lineWidth = 0.8; ctx.stroke(); lx += 15 + D.T(ctx, e[1], lx + 14, ly, {s: 12.4, w: 600, c: dk ? "#a9b8d0" : D.MUT, a: "left"}) + 12; }); });
      /* ---- bilan ---- */
      D.card(ctx, 10, 514, W - 20, 96); var q1 = f1 ? (ud ? "?" : nb(r.d) + " kJ/mol") : "?", q2 = ua ? (f2 ? "? + (" + nb(r.b) + ") = " + nb(r.d) + " kJ/mol" : "?") : f2 ? somme(r.a, r.b) + " = " + nb(r.d) + " kJ/mol" : fa ? nb(r.a) + " + ?" : "?", ms = W < 420 ? 15 : 17, lw = D.tw(ctx, "Chemin 2 :", ms, 800) + 32;
      D.T(ctx, "Chemin 1 :", 24, 534, {s: ms, w: 800, a: "left"}); D.fit(ctx, [q1], lw, 534, W - lw - 22, {s: ms, w: 800, a: "left", c: ud ? D.OTX : f1 ? D.RED : D.MUT});
      D.T(ctx, "Chemin 2 :", 24, 560, {s: ms, w: 800, a: "left"}); D.fit(ctx, [q2], lw, 560, W - lw - 22, {s: ms, w: 800, a: "left", c: ua ? D.OTX : fa ? D.RED : D.MUT});
      var mv1 = s1 > 0 && !f1, l3 = inc ? r.ex : f1 && f2 ? (on && t >= 21.6 ? ["étape 1 = " + MN + "394 " + MN + " (" + MN + "283) = " + MN + "111 kJ/mol"] : ["le total ne dépend que du départ et de l'arrivée", "seuls comptent le départ et l'arrivée"]) : s2 > 0 && !f2 && !(mv1 && !st.at) ? [].concat(r.q[sg || fa ? 2 : 1]) : f2 ? [].concat(r.q[2]) : s1 > 0 ? [].concat(r.q[0]) : ["même départ, même arrivée, deux chemins"];
      D.fit(ctx, l3, 24, 589, W - 48, {s: 14, w: 700, a: "left", c: D.INK});
      V.end();
      sa.set(Math.round(s1 * 100)); sb.set(Math.round(s2 * 50));
      ro.set(0, f1 && !ud ? nb(r.d) + " kJ/mol" : "?"); ro.set(1, fa && !ua ? nb(r.a) + " kJ/mol" : "?"); ro.set(2, f2 ? nb(r.b) + " kJ/mol" : "?"); ro.set(3, f2 && !ua ? nb(r.a + r.b) + " kJ/mol" : "?");
      nt((inc ? "Les deux chemins ont le même total. Écris l'égalité, isole la valeur cachée, puis décoche la case pour vérifier. " : f1 && f2 ? "Les deux plateaux sont au même niveau : " + somme(r.a, r.b) + " = " + nb(r.d) + " kJ/mol. " : "Flèche rouge vers le bas : énergie libérée. Flèche bleue vers le haut : énergie reçue. ") + (f1 && f2 || st.id === "co" ? r.nt : ""), f1 && f2 && !inc ? "ok" : "");
    }
    drive(0); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { if (st.at){ st.at += dt; var a = st.at; st.s1 = D.ease(D.u(a, 0.4, 2.6)); st.s2 = D.ease(D.u(a, 3.2, 5.2)) + D.ease(D.u(a, 5.8, 7.8)); if (a > 7.9) st.at = 0; }
        if (st.g1 != null){ st.s1 = Math.min(st.g1, st.s1 + dt * 0.5); if (st.s1 >= st.g1) st.g1 = null; } if (st.g2 != null){ st.s2 = Math.min(st.g2, st.s2 + dt * 0.5); if (st.s2 >= st.g2) st.g2 = null; } }
      render(); }).play();
  }
});
})();
/* </v8 c5-c06-hess> */

SFA.sim({
  id: "c5-c06-canette", ch: "c06", tag: "Pour aller plus loin",
  titre: "Une calorie alimentaire : brûler un aliment sous une canette",
  resume: "On brûle un aliment sous une canette d'eau : combien d'énergie dans 1 g ? Et que perd-on ?",
  but: "Choisis un aliment, la masse brûlée, l'eau de la canette et le rendement du montage. Calcule l'énergie mesurée et compare-la à la valeur réelle : qu'est-ce qui change quand tu améliores le rendement ?",
  aRetenir: "Q reçue par l'eau = m(eau)·c·ΔT. Énergie par gramme mesurée = Q / m(aliment brûlé). 1 kcal = 4,18 kJ. Une partie de la chaleur s'échappe dans l'air : la valeur mesurée est toujours INFÉRIEURE à la valeur réelle (rendement η = Q reçue / Q libérée).",
  piege: "Ne divise pas par la masse de l'aliment avant brûlage, mais par la masse effectivement brûlée (différence de pesée). Le rendement d'un montage « canette » est faible (20 à 50 %). Les valeurs énergétiques sont des valeurs de tables arrondies (± quelques %).",
  build: function(k, S){
    var pal = S.draw.palette, CW = 4.18;
    var A = {
      cac: ["Cacahuète", 24, "#c9a06a"], noix: ["Noix", 27, "#a97d52"], choc: ["Chocolat noir", 23, "#5a3a2a"], sucre: ["Sucre", 17, "#f2efe6"], pain: ["Pain", 11, "#d9b57a"], huile: ["Huile", 38, "#e8c840"]
    };
    var c = k.canvas(352), g = k.canvas(190);
    var al = k.select("Aliment", Object.keys(A).map(function(x){ return [x, A[x][0] + " (≈ " + A[x][1] + " kJ/g)"]; }), "cac", function(){ rerun(); });
    var dm = k.slider("Masse d'aliment brûlée", 0.2, 2, 0.1, 0.8, "g", function(){ rerun(); });
    var mw = k.slider("Eau dans la canette", 100, 300, 10, 200, "g");
    var eta = k.slider("Rendement du montage η", 10, 70, 5, 30, "%");
    var burn = {p: 0, on: true};
    function rerun(){ burn.p = 0; burn.on = true; }
    k.button("Allumer l'aliment (relancer)", rerun, true);
    var ro = k.readouts(["Énergie libérée (réelle)", "Énergie reçue par l'eau", "ΔT de l'eau", "Valeur mesurée", "Valeur réelle"]);
    var nt = k.note("", "");
    var tm = 0;
    k.loop(function(dt, t){ tm = t; if (burn.on){ burn.p += dt / 6; if (burn.p >= 1){ burn.p = 1; burn.on = false; } } k.redraw(); }).play();
    k.draw(function(){
      var e = A[al.value][1], Qr = e * dm.value, Qe = Qr * eta.value / 100, dT = Qe * 1000 / (mw.value * CW), emes = Qe / dm.value, p = burn.p, ctx = c.ctx;
      c.clear(); g.clear();
      var cx = c.W / 2 + 14, base = 276, Tnow = 20 + dT * p;
      C5.bench(c, base);
      /* potence */
      ctx.fillStyle = "#5b6678"; ctx.fillRect(cx - 120, 20, 7, base - 20); S.draw.rrect(c, cx - 138, base - 8, 44, 10, 4); ctx.fill(); ctx.fillRect(cx - 120, 22, 86, 6);
      /* canette (coupe) : eau qui se réchauffe */
      var hot = Math.min(1, Math.max(0, (Tnow - 20) / 60)), wc = "rgb(" + Math.round(190 + 50 * hot) + "," + Math.round(224 - 30 * hot) + "," + Math.round(246 - 70 * hot) + ")";
      C5.beaker(c, cx - 62, 30, 124, 138, wc, 0.84, {taper: 0});
      S.draw.text(c, "canette : " + mw.value + " g d'eau", cx, 18, {size: 12, color: pal.grey});
      C5.thermo(c, cx + 36, 44, 96, Tnow, 15, 100, S.fmt(Tnow, 1) + " °C");
      /* aliment + flamme */
      var left = Math.max(0, 1 - p), fl = (burn.on || p < 1) ? (30 + 28 * dm.value) * (0.55 + 0.45 * left) : 0;
      ctx.fillStyle = "#6b7686"; ctx.fillRect(cx - 2, base - 22, 4, 22); ctx.beginPath(); ctx.moveTo(cx - 16, base); ctx.lineTo(cx + 16, base); ctx.lineTo(cx, base - 8); ctx.closePath(); ctx.fillStyle = "#4a5568"; ctx.fill();
      ctx.beginPath(); ctx.ellipse(cx, base - 30, 13 * (0.4 + 0.6 * left), 8 * (0.4 + 0.6 * left), 0, 0, 6.3); ctx.fillStyle = left > 0.02 ? A[al.value][2] : "#33302c"; ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.4)"; ctx.stroke();
      if (fl > 2){
        var wob = Math.sin(tm * 9) * 2.5;
        S.draw.glow(c, cx, base - 30 - fl / 2, 46 + fl * 0.4, "#ffb23a", 0.35);
        ctx.fillStyle = "rgba(255,120,30,.8)"; C5.flame(ctx, cx, base - 34, fl, 12 + fl * 0.08, wob); ctx.fill();
        ctx.fillStyle = "rgba(255,210,70,.9)"; C5.flame(ctx, cx, base - 34, fl * 0.7, 7 + fl * 0.04, wob * 0.7); ctx.fill();
        ctx.fillStyle = "rgba(80,110,255,.8)"; C5.flame(ctx, cx, base - 34, fl * 0.25, 4, 0); ctx.fill();
      }
      S.draw.text(c, A[al.value][0], cx, base + 16, {size: 12, color: pal.grey});
      /* flux d'énergie : utile (vert) et perdue (rouge) */
      var fu = 10 + 60 * eta.value / 100, fp = 10 + 60 * (1 - eta.value / 100);
      S.draw.arrow(c, cx + 2, base - 34 - fl - 4, cx + 2, 176, pal.green, 3.4);
      S.draw.label(c, S.fmt(Qe, 1) + " kJ utiles", cx + 12, 186, {color: pal.green, align: "left", size: 12});
      S.draw.arrow(c, cx - 22, base - 70, cx - 22 - fp * 0.8, base - 100, pal.red, 3); S.draw.arrow(c, cx + 24, base - 70, cx + 24 + fp * 0.8, base - 100, pal.red, 3);
      S.draw.label(c, "perdu : " + S.fmt(Qr - Qe, 1) + " kJ", cx - 32, base - 78, {color: pal.red, align: "right", size: 12});
      /* balance */
      S.draw.display(c, S.fmt(dm.value + 0.6 - dm.value * p, 2) + " g", 62, base - 30, {w: 98, h: 46, caption: "balance (aliment)", size: 18});
      /* bilan : part utile / perdue */
      var bw = c.W - 40, yb = base + 36;
      ctx.fillStyle = pal.red; ctx.fillRect(20, yb, bw, 12); ctx.fillStyle = pal.green; ctx.fillRect(20, yb, bw * eta.value / 100, 12);
      S.draw.text(c, "η = " + eta.value + " % reçus par l'eau", 24, yb + 22, {size: 11.5, color: pal.green, align: "left"}); S.draw.text(c, (100 - eta.value) + " % perdus", c.W - 24, yb + 22, {size: 11.5, color: pal.red, align: "right"});
      var ax = S.draw.axes(g, {x0: 0, x1: 2, y0: 0, y1: 120, xl: "masse brûlée (g)", yl: "ΔT (K)", stepX: 0.5, stepY: 20, l: 50});
      S.draw.fn(g, ax, function(x){ return e * x * eta.value / 100 * 1000 / (mw.value * CW); }, pal.acc, 2.6);
      S.draw.line(g, ax.X(0), ax.Y(80), ax.X(2), ax.Y(80), pal.red, 1, [3, 4]); S.draw.dot(g, ax.X(dm.value), ax.Y(Math.min(dT, 120)), 6, pal.red);
      ro.set(0, S.fmt(Qr, 1) + " kJ"); ro.set(1, S.fmt(Qe, 1) + " kJ"); ro.set(2, "+" + S.fmt(dT, 1) + " K"); ro.set(3, S.fmt(emes, 1) + " kJ/g = " + S.fmt(emes / 4.18, 1) + " kcal/g"); ro.set(4, e + " kJ/g = " + S.fmt(e / 4.18, 1) + " kcal/g");
      nt.set(dT > 80 ? "L'eau approcherait de l'ébullition (20 + " + S.fmt(dT, 0) + " > 100 °C) : le modèle n'est plus valable. Augmente la masse d'eau ou brûle moins." : "Valeur mesurée = " + S.fmt(emes, 1) + " kJ/g : seulement " + eta.value + " % de la valeur réelle. Un meilleur montage (η plus grand) rapproche la mesure de " + e + " kJ/g.", dT > 80 ? "warn" : "");
    });
  }
});
