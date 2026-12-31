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
/* Chapitre 8 · Équilibres chimiques et constante K */
SFA.sim({
  id: "c5-c08-boite", ch: "c08", tag: "Animation",
  titre: "Une boîte de particules : A ⇌ B qui ne s'arrête jamais",
  resume: "Chaque particule change de forme au hasard : les courbes se stabilisent, pas les particules.",
  but: "Choisis les vitesses des deux sens et lance la simulation. Observe les nombres de A et de B converger vers des valeurs stables, alors que des particules continuent à passer d'un état à l'autre.",
  aRetenir: "À l'équilibre, les quantités de A et de B ne varient plus, mais la réaction continue : la vitesse de A → B est égale à celle de B → A. C'est un équilibre DYNAMIQUE. Le rapport final B/A est égal à K = k₁/k₂ (ici k₁ : A → B ; k₂ : B → A).",
  piege: "Équilibre ne veut pas dire « moitié-moitié » : B/A = K. Si k₁ = 3·k₂, on a 3 B pour 1 A. Et les petites fluctuations (hasard) sont normales avec peu de particules : plus il y a de particules, plus la courbe est lisse.",
  build: function(k, S){
    var pal = S.draw.palette;
    var c = k.canvas(200), g = k.canvas(190);
    var N = k.slider("Nombre de particules", 20, 300, 10, 100, "", function(){ init(); });
    var k1 = k.slider("k₁ (A → B)", 0.05, 1, 0.05, 0.4, "/s"), k2 = k.slider("k₂ (B → A)", 0.05, 1, 0.05, 0.2, "/s");
    var start = k.seg("Départ", [["A", "tout en A"], ["B", "tout en B"]], "A", function(){ init(); });
    k.button("Relancer", function(){ init(); }, true);
    var ro = k.readouts(["Particules A", "Particules B", "K = k₁/k₂", "B/A mesuré", "A→B (par s)", "B→A (par s)"]);
    var nt = k.note("", "");
    var ps = [], hist = [], tt = 0, ev = [];
    function init(){ ps = []; hist = []; ev = []; tt = 0; for (var i = 0; i < N.value; i++) ps.push({x: Math.random(), y: Math.random(), vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, s: start.value === "A" ? "A" : "B"}); }
    var lp = k.loop(function(dt){
      var h = Math.min(dt, 0.05), a1 = 1 - Math.exp(-k1.value * h), a2 = 1 - Math.exp(-k2.value * h);
      ps.forEach(function(p){
        p.x += p.vx * h; p.y += p.vy * h; if (p.x < 0 || p.x > 1) p.vx *= -1; if (p.y < 0 || p.y > 1) p.vy *= -1; p.x = Math.max(0, Math.min(1, p.x)); p.y = Math.max(0, Math.min(1, p.y));
        p.vx += (Math.random() - 0.5) * 0.4 * h; p.vy += (Math.random() - 0.5) * 0.4 * h;
        if (p.s === "A"){ if (Math.random() < a1){ p.s = "B"; ev.push({t: tt, d: 1}); } } else { if (Math.random() < a2){ p.s = "A"; ev.push({t: tt, d: -1}); } }
      });
      tt += h; while (ev.length && ev[0].t < tt - 4) ev.shift();
      if (!hist.length || tt - hist[hist.length - 1][0] >= 0.25){ var nA = ps.filter(function(p){ return p.s === "A"; }).length; hist.push([tt, nA]); if (hist.length > 400) hist.shift(); }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      c.clear(); g.clear();
      c.ctx.strokeStyle = pal.grey; c.ctx.lineWidth = 2; c.ctx.strokeRect(1, 1, c.W - 2, c.H - 2);
      var nA = 0; ps.forEach(function(p){ if (p.s === "A") nA++; C5.atom(c, 10 + p.x * (c.W - 20), 10 + p.y * (c.H - 20), 5, p.s === "A" ? "#9db8ee" : "#f2a3a3", ""); });
      var nB = ps.length - nA, K = k1.value / k2.value, tot = ps.length, Aeq = tot / (1 + K);
      var tmax = Math.max(40, hist.length ? hist[hist.length - 1][0] * 1.05 : 40), t0 = Math.max(0, tmax - 120);
      var ax = S.draw.axes(g, {x0: t0, x1: Math.max(t0 + 40, tmax), y0: 0, y1: tot, xl: "t (s)", l: 40, t: 20});
      S.draw.text(g, "nombre de particules (A bleu, B rouge)", 46, 10, {size: 12, align: "left", color: pal.grey});
      S.draw.line(g, ax.X(t0), ax.Y(Aeq), ax.X(ax.x1), ax.Y(Aeq), pal.acc, 1.2, [5, 4]); S.draw.line(g, ax.X(t0), ax.Y(tot - Aeq), ax.X(ax.x1), ax.Y(tot - Aeq), pal.red, 1.2, [5, 4]);
      for (var i = 1; i < hist.length; i++){ S.draw.line(g, ax.X(hist[i - 1][0]), ax.Y(hist[i - 1][1]), ax.X(hist[i][0]), ax.Y(hist[i][1]), pal.acc, 2.2); S.draw.line(g, ax.X(hist[i - 1][0]), ax.Y(tot - hist[i - 1][1]), ax.X(hist[i][0]), ax.Y(tot - hist[i][1]), pal.red, 2.2); }
      var win = Math.min(4, Math.max(tt, 0.2)), d1 = ev.filter(function(e){ return e.d === 1; }).length / win, d2 = ev.filter(function(e){ return e.d === -1; }).length / win;
      ro.set(0, nA); ro.set(1, nB); ro.set(2, S.fmt(K, 2)); ro.set(3, nA ? S.fmt(nB / nA, 2) : "—"); ro.set(4, S.fmt(d1, 1)); ro.set(5, S.fmt(d2, 1));
      nt.set("Les pointillés indiquent les valeurs d'équilibre attendues (A : " + S.fmt(Aeq, 0) + ", B : " + S.fmt(tot - Aeq, 0) + "). Regarde les deux dernières cases : à l'équilibre, A → B et B → A ont lieu à la même vitesse, en moyenne.", "");
    });
    init();
  }
});

/* <v8 c5-c08-constante-k> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux récipients scellés, deux départs différents ; les molécules réagissent dans les deux sens, le rapport final est le même */
var KQ = 50, NM = 20, KD = 3;   /* K à 450 °C environ ; une molécule dessinée = 1/20 = 0,05 mol/L ; vitesse arbitraire */
var CE = ["#a85a00", "#7a3fb5", "#1a5fa8"], NOM = ["H_{2}", "I_{2}", "HI"];
/* équilibre exact : (c + 2x)² = K (a − x)(b − x), racine du second degré comprise entre −c/2 et min(a, b) */
function eqHI(a, b, c){ if (a + b + c <= 0 || (c <= 0 && (a <= 0 || b <= 0))) return 0; var A = KQ - 4, B = -(KQ * (a + b) + 4 * c), C = KQ * a * b - c * c, d = Math.sqrt(Math.max(0, B * B - 4 * A * C)), x = (-B - d) / (2 * A); return D.clamp(x, -c / 2, Math.min(a, b)); }
/* avancement en fonction du temps, calculé une fois par pas de 0,02 s */
function cine(a, b, c, T){ var X = [0], x = 0, h = 0.004, i, j, xe = eqHI(a, b, c); for (i = 1; i <= T * 50; i++){ for (j = 0; j < 5; j++) x += h * KD * ((a - x) * (b - x) - (c + 2 * x) * (c + 2 * x) / KQ); X.push(x); } return {a: a, b: b, c: c, xe: xe, T: T, at: function(t){ if (t <= 0) return 0; var q = t * 50, n = Math.floor(q); if (n >= X.length - 1) return xe; return X[n] + (X[n + 1] - X[n]) * (q - n); }, conc: function(t){ var x = this.at(t); return [this.a - x, this.b - x, this.c + 2 * x]; }}; }
function sg3(v){ return v >= 0.9995 ? D.fx(v, 2) : v >= 0.09995 ? D.fx(v, 3) : v >= 0.009995 ? D.fx(v, 4) : v > 5e-6 ? D.fx(v, 5) : "0"; }
/* ---- gaz dessiné : molécules de deux atomes ; positions dans un carré unité ---- */
function Gaz(graine){ var s = graine, G = {m: [], ev: [], net: 0, gap: 0, dyn: 0, sens: 1}, R0; function al(){ s = (s * 16807) % 2147483647; return s / 2147483647; }
  G.init = function(a, b, c){ var i, L = []; s = graine; for (i = 0; i < Math.round(a * NM); i++) L.push(0); for (i = 0; i < Math.round(b * NM); i++) L.push(1); for (i = 0; i < Math.round(c * NM); i++) L.push(2); for (i = L.length - 1; i > 0; i--){ var j = Math.floor(al() * (i + 1)), z = L[i]; L[i] = L[j]; L[j] = z; }
    var n = L.length, nc = Math.max(1, Math.ceil(Math.sqrt(n * 0.85))), nl = Math.max(1, Math.ceil(n / nc)); G.m = L.map(function(q, i){ var an = al() * 6.283, v = 0.13 + 0.09 * al(); return {s: q, x: (i % nc + 0.5 + 0.5 * (al() - 0.5)) / nc, y: (Math.floor(i / nc) + 0.5 + 0.5 * (al() - 0.5)) / nl, vx: Math.cos(an) * v, vy: Math.sin(an) * v, a: al() * 6.283, w: (al() - 0.5) * 3, e: q === 0 ? [0, 0] : q === 1 ? [1, 1] : [0, 1], z: al(), ev: null}; }); G.ev = []; G.net = 0; G.gap = 0; G.dyn = 0; G.sens = 1; };
  /* sens : +1, H₂ + I₂ → 2 HI ; −1, 2 HI → H₂ + I₂ ; on prend les deux molécules libres les plus proches */
  G.lance = function(sens, asp){ var i, j, best = null, bd = 9; for (i = 0; i < G.m.length; i++){ var p = G.m[i]; if (p.ev || p.s !== (sens > 0 ? 0 : 2)) continue; for (j = 0; j < G.m.length; j++){ var q = G.m[j]; if (q.ev || j === i || q.s !== (sens > 0 ? 1 : 2) || sens < 0 && j < i) continue; var d = Math.hypot(p.x - q.x, (p.y - q.y) * asp); if (d < bd){ bd = d; best = [p, q]; } } }
    if (!best) return false; var e = {p: best[0], q: best[1], s: sens, t: 0, mx: D.clamp((best[0].x + best[1].x) / 2, 0.14, 0.86), my: D.clamp((best[0].y + best[1].y) / 2, 0.12, 0.88), an: al() * 0.8 - 0.4, P: null}; best[0].ev = best[1].ev = e; G.ev.push(e); G.net += sens; return true; };
  /* cible = nombre net de réactions voulu ; stable : à l'équilibre, un aller puis un retour, sans fin */
  G.pas = function(dt, cible, stable, asp){ G.gap -= dt; if (G.gap <= 0 && cible !== G.net){ G.lance(cible > G.net ? 1 : -1, asp); G.gap = 0.1; } else if (stable && cible === G.net && !G.ev.length && G.m.length){ G.dyn -= dt; if (G.dyn <= 0){ G.lance(G.sens, asp) || G.lance(-G.sens, asp); G.sens = -G.sens; G.dyn = 0.7; } } else if (stable && cible !== G.net) G.gap = Math.min(G.gap, 0);
    G.m.forEach(function(m){ if (m.ev) return; m.x += m.vx * dt; m.y += m.vy * dt / asp; m.a += m.w * dt; if (m.x < 0){ m.x = 0; m.vx = Math.abs(m.vx); } if (m.x > 1){ m.x = 1; m.vx = -Math.abs(m.vx); } if (m.y < 0){ m.y = 0; m.vy = Math.abs(m.vy); } if (m.y > 1){ m.y = 1; m.vy = -Math.abs(m.vy); } });
    G.ev.forEach(function(e){ e.t += dt; if (e.t >= 0.95){ e.fini = true; } }); };
  return G; }
SFA.sim({
  id: "c5-c08-constante-k", ch: "c08", tag: "Classique",
  titre: "Deux départs différents, la même constante K",
  resume: "H₂ + I₂ ⇌ 2 HI dans deux récipients : les molécules réagissent dans les deux sens, les quantités finales diffèrent, pas K.",
  but: "À gauche, on part des réactifs. À droite, c'est toi qui choisis : fais glisser les trois poignées du graphe de droite (ou les curseurs) pour changer les concentrations de départ. Attends l'équilibre, puis compare les deux rapports [HI]²/([H₂]·[I₂]).",
  aRetenir: "K = [HI]² / ([H₂]·[I₂]) à l'équilibre (concentrations en mol/L, à température donnée). K ne dépend pas des concentrations de départ : il ne dépend que de la réaction et de la température. Ici K ≈ 50 à environ 450 °C. L'équilibre chimique est au programme de Terminale.",
  piege: "K n'est pas une concentration et ne se lit pas sur les mélanges de départ : on utilise les concentrations à l'ÉQUILIBRE. K > 1 ne veut pas dire « réaction complète » : ici, même en partant de 1,0 mol/L de chaque réactif, il reste 0,22 mol/L de chacun. Les corps solides et le solvant ne figurent pas dans K.",
  build: function(k, S){
    var c = k.canvas(612, {studio: true}), V = D.view(c, 612), tick = D.clock(), U = {}, TF = 27.5, TX = 6, T2 = 15.2;
    var st = {T: 0, tg: 0, td: 0, d: [0, 0, 1], drag: -1, on2: false}, A = cine(1, 1, 0, TX + 3), B = cine(0, 0, 1, TX + 3), gA = Gaz(4711), gB = Gaz(90210);
    var s0 = k.slider("À droite, [H₂] de départ", 0, 1, 0.05, 0, "mol/L", function(v){ regle(0, v); }), s1 = k.slider("À droite, [I₂] de départ", 0, 1, 0.05, 0, "mol/L", function(v){ regle(1, v); }), s2 = k.slider("À droite, [HI] de départ", 0, 1, 0.05, 1, "mol/L", function(v){ regle(2, v); }), SL = [s0, s1, s2];
    k.button("1,0 HI seul", function(){ stop(); droite([0, 0, 1]); }); k.button("0,2 H₂ + 1,0 I₂", function(){ stop(); droite([0.2, 1, 0]); }); k.button("0,5 de chaque", function(){ stop(); droite([0.5, 0.5, 0.5]); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["À droite, [H₂]", "À droite, [I₂]", "À droite, [HI]", "Sens de l'évolution à droite", "K, récipient de gauche", "K, récipient de droite"]), nt = D.note(k);
    function regle(i, v){ stop(); var d = st.d.slice(); d[i] = Math.round(v * 20) / 20; droite(d); }
    function droite(d){ st.d = d; SL.forEach(function(q, i){ q.set(d[i]); }); B = cine(d[0], d[1], d[2], TX + 3); gB.init(d[0], d[1], d[2]); st.td = 0; }
    function gauche(){ gA.init(1, 1, 0); st.tg = 0; }
    function stop(){ demo.stop(); }
    function start(){ st.drag = -1; st.on2 = false; gauche(); droite([0, 0, 1]); }
    function titre(t){ return D.titre(t, [[0, "Deux départs : même équilibre ?", ["H_{2} + I_{2} ⇌ 2 HI, vers 450 °C, récipients fermés", "H_{2} + I_{2} ⇌ 2 HI, vers 450 °C"]],
        [1.6, "Les réactifs, ou le produit", ["à gauche H_{2} et I_{2}, à droite HI seul"]],
        [3.4, "Ça réagit dans les deux sens", ["H_{2} + I_{2} donne 2 HI, et 2 HI redonne H_{2} + I_{2}", "aller : 2 HI ; retour : H_{2} + I_{2}"]],
        [6.9, "Équilibre : les courbes sont plates", ["les molécules réagissent encore, autant dans un sens que dans l'autre", "aller et retour se compensent"]],
        [8.8, "Les quantités sont différentes", ["[HI] = 1,56 mol/L à gauche, 0,780 mol/L à droite", "[HI] : 1,56 à gauche, 0,780 à droite"]],
        [11, [["K ≈ 50 des deux côtés", D.GREEN]], ["le même rapport [HI]^{2} / ([H_{2}]·[I_{2}])"]],
        [15, "Un autre départ, à droite", ["0,20 mol/L de H_{2} et 1,0 mol/L de I_{2}"]],
        [21.2, [["Encore K ≈ 50", D.GREEN]], ["il ne reste presque plus de H_{2}, mais le rapport est le même", "presque plus de H_{2}, mais même rapport"]],
        [24, "K ne dépend pas du départ", ["il ne dépend que de la réaction et de la température", "seulement de la réaction et de T"]]]); }
    /* ---- gestes : poignées des concentrations de départ, à droite ---- */
    c.pointer(function(type, q){ var p = V.pt(q), i, bd = 1e9, h = -1; if (!U.ax) return;
      if (type === "down" || type === "move") for (i = 0; i < 3; i++){ var d = Math.abs(p.x - U.px[i]) + Math.abs(p.y - U.ax.Y(st.d[i])) * 0.6; if (Math.abs(p.x - U.px[i]) < 13 && p.y > U.ax.T - 16 && p.y < U.ax.B + 14 && d < bd){ bd = d; h = i; } }
      if (type === "down" && h >= 0){ stop(); st.drag = h; pose(p); } else if (type === "drag" && st.drag >= 0) pose(p); else if (type === "up") st.drag = -1; else if (type === "move") c.cv.style.cursor = h >= 0 ? "ns-resize" : ""; });
    function pose(p){ var v = D.clamp(Math.round(U.ax.iy(p.y) * 20) / 20, 0, 1); if (v !== st.d[st.drag] || st.td > 0.3){ var d = st.d.slice(); d[st.drag] = v; droite(d); } }
    /* ---- dessin ---- */
    /* atomes en volume, dessinés une fois puis recopiés (fluide sur téléphone) */
    var IM = {}; function atome(ctx, x, y, r, e){ var key = e + "|" + r.toFixed(2), m = IM[key], n = 4, R = r + 1.5; if (!m){ m = IM[key] = document.createElement("canvas"); m.width = m.height = Math.ceil(2 * R * n); var g = m.getContext("2d"), o = m.width / 2; g.fillStyle = D.rad(g, o - r * n * 0.35, o - r * n * 0.4, r * n * 0.05, r * n * 1.1, e ? [[0, "#d9b8f5"], [0.4, "#8a4cc7"], [1, "#4c2380"]] : [[0, "#ffffff"], [0.5, "#dfe7f1"], [1, "#8796ab"]]); g.beginPath(); g.arc(o, o, r * n, 0, 6.2832); g.fill(); g.strokeStyle = e ? "rgba(50,20,90,.5)" : "rgba(50,70,100,.55)"; g.lineWidth = 0.8 * n; g.stroke(); } var w = m.width / n; ctx.drawImage(m, x - w / 2, y - w / 2, w, w); }
    function gaz(ctx, g, R, q){ var w = R[2] - R[0], h = R[3] - R[1], rH = 4.5 * q, rI = 7 * q, RA = [rH, rI], LL = [7.4 * q, 12.4 * q, 10.6 * q], O = [];
      function at(m){ var L = LL[m.s] / 2, X = R[0] + m.x * w, Y = R[1] + m.y * h, cx = Math.cos(m.a) * L, sy = Math.sin(m.a) * L, f = m.s === 2 ? 0.75 : 1; return [[X - cx * (m.s === 2 ? 1.25 : 1), Y - sy * (m.s === 2 ? 1.25 : 1)], [X + cx * f, Y + sy * f]]; }
      g.m.forEach(function(m){ if (!m.ev) O.push([m.z, function(){ var p = at(m); atome(ctx, p[0][0], p[0][1], RA[m.e[0]], m.e[0]); atome(ctx, p[1][0], p[1][1], RA[m.e[1]], m.e[1]); }]); });
      g.ev.forEach(function(e){ /* trapèze H H (à gauche) et I I (à droite) : les liaisons verticales deviennent horizontales, ou l'inverse */
        var X = R[0] + e.mx * w, Y = R[1] + e.my * h, hH = LL[0] / 2, hI = LL[1] / 2, dx = Math.sqrt(LL[2] * LL[2] - (hI - hH) * (hI - hH)) / 2 * 1.12, C = [[-dx, -hH, 0], [-dx, hH, 0], [dx, -hI, 1], [dx, hI, 1]].map(function(z){ return [X + z[0] * Math.cos(e.an) - z[1] * Math.sin(e.an), Y + z[0] * Math.sin(e.an) + z[1] * Math.cos(e.an), z[2]]; });
        if (!e.P){ var a = at(e.p), b = at(e.q); if (e.s > 0){ if (a[0][1] > a[1][1]) a.reverse(); if (b[0][1] > b[1][1]) b.reverse(); e.P = [a[0], a[1], b[0], b[1]]; } else { if (a[0][1] + a[1][1] > b[0][1] + b[1][1]){ var z = a; a = b; b = z; z = e.p; e.p = e.q; e.q = z; } e.P = [a[0], b[0], a[1], b[1]]; } }
        var u = D.ease(D.u(e.t, 0, 0.5)), Q = C.map(function(z, i){ return [D.lerp(e.P[i][0], z[0], u), D.lerp(e.P[i][1], z[1], u), z[2]]; });
        if (e.fini){ /* deux nouvelles molécules, là où sont leurs atomes */ var P1 = e.s > 0 ? [Q[0], Q[2]] : [Q[0], Q[1]], P2 = e.s > 0 ? [Q[1], Q[3]] : [Q[2], Q[3]]; [[e.p, P1, e.s > 0 ? 2 : 0, -1], [e.q, P2, e.s > 0 ? 2 : 1, 1]].forEach(function(z){ var m = z[0], a = z[1][0], b = z[1][1], f = z[2] === 2 ? 0.375 : 0.5, v = Math.hypot(m.vx, m.vy), n = e.an + (e.s > 0 ? z[3] * Math.PI / 2 : z[3] < 0 ? Math.PI : 0); m.s = z[2]; m.e = [a[2], b[2]]; m.a = Math.atan2(b[1] - a[1], b[0] - a[0]); m.x = (a[0] + (b[0] - a[0]) * (z[2] === 2 ? 0.625 : 0.5) - R[0]) / w; m.y = (a[1] + (b[1] - a[1]) * (z[2] === 2 ? 0.625 : 0.5) - R[1]) / h; m.vx = Math.cos(n) * v; m.vy = Math.sin(n) * v; m.ev = null; }); }
        O.push([2, function(){ var gl = Math.min(D.u(e.t, 0.3, 0.55), 1 - D.u(e.t, 0.7, 0.95)); if (gl > 0){ ctx.fillStyle = D.rad(ctx, X, Y, 0, 24 * q, [[0, "rgba(244,170,60," + (0.6 * gl).toFixed(3) + ")"], [1, "rgba(244,170,60,0)"]]); ctx.beginPath(); ctx.arc(X, Y, 24 * q, 0, 6.2832); ctx.fill(); } Q.forEach(function(z){ atome(ctx, z[0], z[1], RA[z[2]], z[2]); }); }]); });
      g.ev = g.ev.filter(function(e){ return !e.fini; }); O.sort(function(a, b){ return a[0] - b[0]; }); O.forEach(function(z){ z[1](); }); }
    /* récipient en verre scellé, posé sur une plaque chauffante ; teinte violette = diiode */
    function vase(ctx, x, y, w, h, ci){ var dk = D.dk(ctx), xm = x + w / 2; D.raw(ctx, function(){
        D.rr(ctx, x + 4, y + h + 3, w - 8, 11, 4); ctx.fillStyle = D.lin(ctx, 0, y + h + 3, 0, y + h + 14, dk ? [[0, "#5b6b85"], [1, "#38465e"]] : [[0, "#8d99a9"], [1, "#5f6b7a"]]); ctx.fill(); D.rr(ctx, x + 14, y + h + 1.5, w - 28, 4, 2); ctx.fillStyle = "#f08a3c"; ctx.fill();
        function forme(){ D.rr(ctx, x, y, w, h, 26); }
        ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4; } forme(); ctx.fillStyle = dk ? "#1b2b45" : "#f8fbfe"; ctx.fill(); ctx.restore();
        forme(); ctx.fillStyle = "rgba(140,70,200," + (0.30 * Math.min(1, ci)).toFixed(3) + ")"; ctx.fill();
        D.rr(ctx, xm - 9, y - 13, 18, 15, 6); ctx.fillStyle = dk ? "#2a3d5e" : "#dfe9f4"; ctx.fill(); ctx.strokeStyle = dk ? "#8fb0dc" : "#8ba6c4"; ctx.lineWidth = 1.6; ctx.stroke(); }); }
    function reflet(ctx, x, y, w, h){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 26); ctx.strokeStyle = dk ? "#8fb0dc" : "#8ba6c4"; ctx.lineWidth = 2.4; ctx.stroke(); D.line(ctx, [[x + 8, y + 32], [x + 8, y + h * 0.62]], dk ? "rgba(255,255,255,.22)" : "rgba(255,255,255,.95)", 3.4); }); }
    function rap(q){ return q[0] * q[1] > 1e-12 ? q[2] * q[2] / (q[0] * q[1]) : NaN; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, w2 = (W - 30) / 2, xg = [10, 20 + w2], tps = [st.tg, st.td], CI = [A, B], qs = [A.conc(tps[0]), B.conc(tps[1])], rr = qs.map(rap), fin = [tps[0] >= TX, tps[1] >= TX], i, vide = st.d[0] + st.d[1] + st.d[2] <= 0, bloque = !vide && st.d[2] <= 0 && (st.d[0] <= 0 || st.d[1] <= 0);
      var rev = [!on ? fin[0] : t >= 11, !on ? fin[1] : t >= 11 && t < 15.4 || t >= 21.2];
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (vide) D.head(ctx, W, "Récipient de droite vide", ["remonte une des trois poignées pour y mettre du gaz", "remonte une des trois poignées"]);
      else if (bloque) D.head(ctx, W, "À droite, rien ne réagit", [(st.d[0] <= 0 ? "il manque H_{2}" : "il manque I_{2}") + " : sans lui, pas de réaction possible"]);
      else if (rev[0] && rev[1]) D.head(ctx, W, [["K ≈ 50 des deux côtés", D.GREEN]], ["départs différents, même rapport [HI]^{2} / ([H_{2}]·[I_{2}])", "départs différents, même rapport"]);
      else D.head(ctx, W, "En route vers l'équilibre", [B.xe > 0 ? "à droite, il se forme plus de HI qu'il n'en disparaît" : B.xe < 0 ? "à droite, il disparaît plus de HI qu'il ne s'en forme" : "à droite, le mélange est déjà à l'équilibre"]);
      /* ---- les deux récipients ---- */
      for (i = 0; i < 2; i++){ var x = xg[i], g = i ? gB : gA, dd = i ? st.d : [1, 1, 0]; D.card(ctx, x, 90, w2, 224); var dep = dd.map(function(v, j){ return v > 0 ? D.fx(v, Math.abs(v * 10 - Math.round(v * 10)) < 1e-6 ? 1 : 2) + " " + NOM[j] : ""; }).filter(function(z){ return z; }).join(" + ") || "vide";
        D.T(ctx, "départ (mol/L)", x + 12, 105, {s: 12.6, w: 700, c: D.MUT, a: "left"}); D.fit(ctx, [dep, dep.replace(/ /g, "\u2009")], x + 12, 122, w2 - 22, {s: mob ? 14 : 16, w: 800, a: "left"});
        var vx = x + (mob ? 9 : 14), vw = w2 - (mob ? 18 : 28), vy = 148, vh = 146; vase(ctx, vx, vy, vw, vh, qs[i][1]); var q = (mob ? 0.86 : 1.12) * (g.m.length > 46 ? 0.88 : 1), mr = 13 * q; D.raw(ctx, function(){ gaz(ctx, g, [vx + mr, vy + mr, vx + vw - mr, vy + vh - mr], q); }); reflet(ctx, vx, vy, vw, vh); }
      /* ---- concentrations au cours du temps ---- */
      var ym = Math.max(2, Math.ceil((Math.max(qs[1][2], B.c + 2 * B.xe, 1.6) + 0.1) * 2) / 2), Tt = 338, Bb = 470;
      for (i = 0; i < 2; i++){ x = xg[i]; D.card(ctx, x, 322, w2, 176); var gu = i ? (mob ? 58 : 74) : (mob ? 32 : 40), L = x + gu, Rr = x + w2 - (mob ? 34 : 44), yt = []; for (var v = 0; v <= ym + 1e-9; v += ym > 2.5 ? 1 : 0.5) yt.push([v, i ? null : D.nz(v, 1)]);
        var ax = D.plot(ctx, {L: L, R: Rr, T: Tt, B: Bb, x0: 0, x1: TX, y0: 0, y1: ym, xt: [], yt: yt}); D.T(ctx, "temps", Rr + (mob ? 28 : 34), Bb + 13, {s: 12.4, w: 700, c: D.MUT, a: "right"}); D.T(ctx, "mol/L", L + 6, Tt - 4, {s: 12.4, w: 700, c: D.MUT, a: "left"});
        var C = CI[i], te = Math.min(TX, tps[i]), Yl = [];
        [0, 1, 2].forEach(function(j){ if (i && vide) return; var P = [], n = Math.max(1, Math.round(te * 14)), z; for (z = 0; z <= n; z++) P.push([ax.X(te * z / n), ax.Y(C.conc(te * z / n)[j])]); D.line(ctx, P, CE[j], j === 1 ? 2.6 : 3, j === 1 && Math.abs(C.a - C.b) < 0.02 ? [7, 6] : null); D.disc(ctx, P[n][0], P[n][1], 3.6, CE[j]); Yl.push([j, P[n][1]]); });
        /* noms au bout des courbes, écartés si besoin */
        Yl.sort(function(a, b){ return a[1] - b[1]; }); for (var z = 0; z < 3; z++) for (var n = 1; n < Yl.length; n++) if (Yl[n][1] - Yl[n - 1][1] < 15){ var m = (Yl[n][1] + Yl[n - 1][1]) / 2; Yl[n - 1][1] = m - 7.6; Yl[n][1] = m + 7.6; } var ds = Yl.length ? Math.max(0, Yl[Yl.length - 1][1] - (Bb - 10)) : 0;
        Yl.forEach(function(q){ D.T(ctx, NOM[q[0]], ax.X(te) + 8, q[1] - ds, {s: 13.5, w: 800, c: CE[q[0]], a: "left", halo: true}); });
        if (i){ U.ax = ax; U.px = [0, 1, 2].map(function(j){ return L - (mob ? 47 : 59) + j * (mob ? 17 : 21); }); U.px.forEach(function(px, j){ D.raw(ctx, function(){ D.line(ctx, [[px, ax.Y(0)], [px, ax.Y(1)]], dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.13)", 4); }); D.line(ctx, [[px, ax.Y(0)], [px, ax.Y(st.d[j])]], CE[j], 4); D.dot(ctx, px, ax.Y(st.d[j]), CE[j], mob ? 6 : 7); if (!on && st.drag < 0) D.appel(ctx, px, ax.Y(st.d[j]), 8, CE[j], st.T + j * 0.3); }); D.T(ctx, "départ", U.px[1], Bb + 18, {s: 12.4, w: 700, c: D.MUT}); } }
      /* ---- le rapport ---- */
      for (i = 0; i < 2; i++){ x = xg[i]; D.card(ctx, x, 506, w2, 96); var Q = qs[i], ok = !isNaN(rr[i]) && !(i && (vide || bloque)), rv = rev[i] && ok; D.eq(ctx, ["[HI]^{2} / ([H_{2}]·[I_{2}])"], x + w2 / 2, 524, {s: mob ? 13 : 15, a: "center", c: D.MUT, mx: w2 - 8});
        if (!ok){ if (i && (vide || bloque)) D.T(ctx, "pas défini", x + w2 / 2, 562, {s: 14.5, w: 800, c: D.MUT}); else { var qui = Q[0] <= 1e-9 && Q[1] <= 1e-9 ? "HI seul" : Q[0] <= 1e-9 ? "pas de H_{2}" : "pas de I_{2}"; D.T(ctx, qui + " :", x + w2 / 2, 553, {s: 14.5, w: 800, c: D.MUT}); D.fit(ctx, ["pas encore calculable"], x + w2 / 2, 573, w2 - 16, {s: 14.5, w: 800, c: D.MUT}); } continue; }
        var res = rv ? " ≈ 50" : on ? " = ?" : rr[i] > 995 ? " ≫ 50" : " ≈ " + (rr[i] < 99.5 ? D.fx(rr[i], rr[i] < 9.95 ? 1 : 0) : D.fx(Math.round(rr[i] / 10) * 10, 0)); D.eq(ctx, [{f: [[[sg3(Q[2]) + "^{2}", CE[2]]], [[sg3(Q[0]), CE[0]], " × ", [sg3(Q[1]), CE[1]]]]}, [res, rv ? D.GREEN : D.INK]], x + w2 / 2, 566, {s: mob ? 16 : 20, a: "center", mx: w2 - 14}); }
      V.end();
      /* ---- cases et note ---- */
      var u = " mol/L"; [0, 1, 2].forEach(function(j){ ro.set(j, sg3(qs[1][j]) + u); }); ro.set(3, vide || bloque ? "aucune évolution" : fin[1] || Math.abs(B.xe) < 1e-9 ? "équilibre" : B.xe > 0 ? "sens direct (HI se forme)" : "sens inverse (HI disparaît)"); ro.set(4, rev[0] ? "≈ 50" : "?"); ro.set(5, vide || bloque ? "pas défini" : rev[1] ? "≈ 50" : "?");
      if (on) nt(t < 11 ? "Une molécule dessinée vaut 0,05 mol/L. Halo orange : deux molécules se rencontrent et échangent un atome. La teinte violette est celle du diiode I₂. Durées arbitraires." : t < 15 ? "Les concentrations finales ne sont pas les mêmes, mais [HI]²/([H₂]·[I₂]) l'est : c'est la constante d'équilibre K." : t < 21.2 ? "On vide le récipient de droite et on recommence avec d'autres quantités. Que va devenir le rapport ?" : "Trois départs, trois équilibres différents, une seule valeur de K à cette température.", t >= 11 && t < 15 || t >= 21.2 ? "ok" : "");
      else if (vide) nt("Le récipient de droite est vide : choisis des concentrations de départ.", "warn"); else if (bloque) nt("Il manque un réactif et il n'y a pas de HI : aucune réaction n'est possible et le rapport n'est pas défini. Ajoute un peu de l'espèce manquante.", "warn");
      else if (rev[1]) nt("À droite : " + sg3(qs[1][2]) + "² / (" + sg3(qs[1][0]) + " × " + sg3(qs[1][1]) + ") ≈ 50. Change le départ : l'équilibre change, pas K. Les molécules réagissent encore, autant dans un sens que dans l'autre.", "ok");
      else nt("Le rapport se calcule à chaque instant ; il ne vaut K qu'une fois l'équilibre atteint. Une molécule dessinée vaut 0,05 mol/L ; durées arbitraires."); }
    function avance(dt){ var asp = 146 / Math.max(120, (V.W - 30) / 2 - 20), h = dt, d; while (h > 0){ d = Math.min(h, 0.05); h -= d; st.tg += d; st.td += d; gA.pas(d, Math.round(A.at(st.tg) * NM), st.tg > 5, asp); gB.pas(d, Math.round(B.at(st.td) * NM), st.td > 5, asp); } }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else if (demo.t >= T2 && !st.on2){ st.on2 = true; droite([0.2, 1, 0]); } }
      avance(st.drag >= 0 ? Math.min(dt, 0.02) : dt); if (demo.on && demo.t < 0.9){ st.tg = st.td = 0; } render(); }).play();
  }
});
})();
/* </v8 c5-c08-constante-k> */

SFA.sim({
  id: "c5-c08-quotient", ch: "c08", tag: "Méthode",
  titre: "Q ou K ? Dans quel sens évolue le système",
  resume: "Compare le quotient Q au K ; lance l'évolution et regarde Q rejoindre K.",
  but: "Règle les concentrations actuelles, calcule Q = [HI]²/([H₂][I₂]) et compare à K = 50. Prévois le sens, puis lance l'évolution pour vérifier.",
  aRetenir: "Q a la même forme que K mais avec les concentrations du moment. Q < K : le système évolue vers la droite (plus de produits). Q > K : vers la gauche. Q = K : équilibre. Au cours de l'évolution, Q s'approche de K et l'atteint.",
  piege: "Q et K ne sont égaux qu'à l'équilibre. Q > K ne veut pas dire que la réaction a « fini » : cela veut dire qu'il y a trop de produits par rapport à l'équilibre : la réaction inverse prend le dessus. Les vitesses de la simulation sont arbitraires (seul le résultat final compte).",
  build: function(k, S){
    var pal = S.draw.palette, K = 50, KF = 0.5;
    var c = k.canvas(300), g = k.canvas(190);
    var a = k.slider("[H₂]", 0, 1.5, 0.05, 0.5, "mol/L", function(){ reset(); }), b = k.slider("[I₂]", 0, 1.5, 0.05, 0.5, "mol/L", function(){ reset(); }), d = k.slider("[HI]", 0, 2, 0.05, 1.5, "mol/L", function(){ reset(); });
    var run = false, st = [0.5, 0.5, 1.5], hist = [], tt = 0, speed = 1, tStop = 20, tm = 0, touched = false;
    function step(s, h){ var r = KF * s[0] * s[1] - (KF / K) * s[2] * s[2]; s[0] = Math.max(0, s[0] - r * h); s[1] = Math.max(0, s[1] - r * h); s[2] = Math.max(0, s[2] + 2 * r * h); }
    /* temps (simulé) nécessaire pour atteindre Q = K à 1 % près : règle la vitesse d'animation pour que Q rejoigne K quelles que soient les concentrations */
    function tConv(){
      var s = [a.value, b.value, d.value], t = 0, i;
      for (i = 0; i < 500000; i++){
        if (s[2] === 0 && (s[0] === 0 || s[1] === 0)) return 0;
        if (s[0] * s[1] > 1e-12 && Math.abs(Math.log(s[2] * s[2] / (s[0] * s[1]) / K)) < 0.01) return t;
        step(s, 0.02); t += 0.02;
      }
      return t;
    }
    function reset(){ run = false; tt = 0; st = [a.value, b.value, d.value]; hist = [[0, st[0], st[1], st[2]]]; var tc = tConv(); speed = Math.max(1, tc / 6); tStop = Math.max(20, tc * 1.3); }
    k.button("Laisser évoluer", function(){ reset(); run = true; }, true);
    k.button("Revenir au départ", function(){ reset(); });
    var ro = k.readouts(["Q = [HI]² / ([H₂][I₂])", "K", "Comparaison", "Le système évolue…"]);
    var nt = k.note("", "");
    var tilt = 0;
    k.loop(function(dt, t){
      tm = t;
      if (run){
        var simdt = Math.min(dt, 0.05) * speed, n = Math.max(1, Math.ceil(simdt / 0.02)), h = simdt / n, i;
        for (i = 0; i < n; i++){ step(st, h); tt += h; }
        if (tt - hist[hist.length - 1][0] >= Math.max(0.1, tStop / 300)) hist.push([tt, st[0], st[1], st[2]]);
        if (tt >= tStop) run = false;
      }
      k.redraw();
    }).play();
    k.draw(function(){
      c.clear(); g.clear(); var ctx = c.ctx;
      var H2 = st[0], I2 = st[1], HI = st[2];
      var Q = HI * HI / Math.max(H2 * I2, 1e-12), noReact = (HI === 0 && (H2 === 0 || I2 === 0)), qinf = H2 * I2 <= 1e-9 && HI > 0;
      /* enceinte : les nombres de particules suivent les concentrations */
      var bw = Math.min(230, c.W * 0.5), bh = 150, bx = 10, by = 10, sc = 14;
      C5.gasbox(c, bx, by, bw, bh, [
        {n: Math.min(40, H2 * sc), mol: [[-3.5, 0, 3.6, C5.CPK.H], [3.5, 0, 3.6, C5.CPK.H]]},
        {n: Math.min(40, I2 * sc), mol: [[-6, 0, 6, "#8a5cc4"], [6, 0, 6, "#8a5cc4"]]},
        {n: Math.min(60, HI * sc), mol: [[-4, 0, 3.6, C5.CPK.H], [5, 0, 6, "#8a5cc4"]]}
      ], tm);
      S.draw.legend(c, [["#b9c3d1", "H₂ (petites billes blanches)"], ["#8a5cc4", "I₂ (billes violettes)"], [pal.red, "HI = une blanche + une violette"]], bx, by + bh + 10, {box: false});
      /* balançoire Q / K */
      var rx = bx + bw + 18, rw = c.W - rx - 10, pcx = rx + rw / 2, py = 96;
      var tl = noReact ? 0 : qinf ? 1 : Math.max(-1, Math.min(1, Math.log(Q / K) / Math.LN10 / 2));
      tilt += (tl - tilt) * 0.2; var ang = tilt * 0.32, Lh = Math.min(70, rw / 2 - 12);
      S.draw.panel(c, rx - 6, by, rw + 2, bh, {shadow: false, title: "Balance Q / K"});
      var lx = pcx - Math.cos(ang) * Lh, ly = py + 14 + Math.sin(ang) * Lh * 0.9, rx2 = pcx + Math.cos(ang) * Lh, ry2 = py + 14 - Math.sin(ang) * Lh * 0.9;
      ctx.fillStyle = "#8e9aab"; ctx.beginPath(); ctx.moveTo(pcx, py + 14); ctx.lineTo(pcx - 12, py + 56); ctx.lineTo(pcx + 12, py + 56); ctx.closePath(); ctx.fill();
      S.draw.line(c, lx, ly, rx2, ry2, "#2c3a4e", 5);
      C5.atom(c, lx, ly - 4, 14, pal.red, "Q", "#ffffff"); C5.atom(c, rx2, ry2 - 4, 14, "#8a95a3", "K", "#ffffff");
      S.draw.text(c, noReact ? "Q indéfini" : "Q = " + (qinf ? "∞" : S.fmt(Q, Q < 10 ? 2 : 1)), pcx, by + 34, {size: 13, color: pal.red}); 
      /* sens de la réaction */
      var sens = noReact ? "aucune réaction" : Math.abs(Math.log(Q / K)) < 0.02 && !qinf ? "reste à l'équilibre" : (Q < K && !qinf) ? "vers la droite" : "vers la gauche";
      var yy = by + bh + 44;
      S.draw.label(c, sens === "vers la droite" ? "H₂ + I₂ → 2 HI  (sens direct)" : sens === "vers la gauche" ? "H₂ + I₂ ← 2 HI  (sens inverse)" : noReact ? "pas de réaction" : "H₂ + I₂ ⇌ 2 HI  (équilibre)", c.W / 2, yy, {color: sens === "vers la droite" ? pal.green : sens === "vers la gauche" ? pal.amber : pal.acc, size: 14});
      /* échelle logarithmique */
      var x0 = 30, x1 = c.W - 30, y = yy + 56, mid = (x0 + x1) / 2, lg = function(v){ return Math.max(-2, Math.min(2, Math.log(v / K) / Math.LN10)); }, X = function(l){ return mid + l / 2 * (x1 - x0) / 2; };
      ctx.fillStyle = "#cfe4d8"; ctx.fillRect(x0, y - 9, mid - x0, 18); ctx.fillStyle = "#f6d9a8"; ctx.fillRect(mid, y - 9, x1 - mid, 18);
      S.draw.text(c, "Q < K : droite →", (x0 + mid) / 2, y - 22, {size: 11.5, color: pal.green}); S.draw.text(c, "← Q > K : gauche", (mid + x1) / 2, y - 22, {size: 11.5, color: pal.amber});
      S.draw.line(c, mid, y - 14, mid, y + 14, pal.ink, 2); S.draw.text(c, "Q = K", mid, y + 26, {size: 12});
      var xm = noReact ? mid : qinf ? x1 : X(lg(Math.max(Q, 1e-12)));
      S.draw.dot(c, xm, y, 10, pal.red); S.draw.text(c, "Q", xm, y, {size: 11, color: "#ffffff"});
      var ax = S.draw.axes(g, {x0: 0, x1: Math.max(5, tt * 1.1), y0: 0, y1: Math.max(1.6, a.value, b.value, d.value, st[2] * 1.1), xl: "t (unités arbitraires)", l: 40, t: 20});
      S.draw.text(g, "concentrations (mol/L)", 46, 10, {size: 12, align: "left", color: pal.grey});
      var cols = [pal.acc, pal.violet, pal.red], lab = ["H₂", "I₂", "HI"];
      for (var s = 0; s < 3; s++){ for (var i = 1; i < hist.length; i++) S.draw.line(g, ax.X(hist[i - 1][0]), ax.Y(hist[i - 1][s + 1]), ax.X(hist[i][0]), ax.Y(hist[i][s + 1]), cols[s], 2.4); S.draw.dot(g, ax.X(tt), ax.Y(st[s]), 4.5, cols[s]); S.draw.text(g, lab[s], ax.X(ax.x1) - 4, ax.Y(st[s]) - 8, {size: 12, color: cols[s], align: "right"}); }
      ro.set(0, noReact ? "—" : qinf ? "→ ∞ (un réactif absent)" : S.fmt(Q, Q < 10 ? 2 : 1)); ro.set(1, "50"); ro.set(2, noReact ? "—" : (Math.abs(Math.log(Q / K)) < 0.02 && !qinf) ? "Q = K" : (Q < K && !qinf) ? "Q < K" : "Q > K"); ro.set(3, sens);
      nt.set(noReact ? "Sans HI et sans l'un des réactifs, rien ne peut se produire." : run ? "Observe Q se rapprocher de K : la balance se remet à l'horizontale." : "Prévois : " + sens + ". Puis appuie sur « Laisser évoluer » pour vérifier.", "");
    });
    reset();
  }
});

SFA.sim({
  id: "c5-c08-no2", ch: "c08", tag: "Pour aller plus loin",
  titre: "N₂O₄ ⇌ 2 NO₂ : la couleur d'un équilibre",
  resume: "Le gaz brun NO₂ et le gaz incolore N₂O₄ : température et pression changent la couleur.",
  but: "Monte la température : le mélange brunit. Puis change la pression et observe la couleur et la valeur de K. Quelle grandeur modifie K ?",
  aRetenir: "N₂O₄ (incolore) ⇌ 2 NO₂ (brun) est endothermique (ΔH ≈ +57 kJ/mol) : plus chaud → plus de NO₂, K augmente. Une pression plus grande favorise le côté qui a le moins de molécules de gaz (N₂O₄), mais K ne change pas : seule la température modifie K.",
  piege: "Pression et température n'agissent pas pareil : la pression déplace l'équilibre sans changer K ; la température change K lui-même. Modèle simplifié : gaz parfaits, ΔH constant, départ de N₂O₄ pur ; K_p(25 °C) ≈ 0,15 (en bar).",
  build: function(k, S){
    var pal = S.draw.palette, R = 8.31, DH = 57200, K298 = 0.148;
    var c = k.canvas(230), g = k.canvas(170);
    var T = k.slider("Température", 0, 100, 1, 25, "°C");
    var P = k.slider("Pression totale", 0.2, 5, 0.1, 1, "bar");
    var ro = k.readouts(["K_p à cette température", "Taux de dissociation α", "Fraction de NO₂ dans le gaz", "Couleur"]);
    var nt = k.note("", "");
    function Kp(t){ return K298 * Math.exp(DH / R * (1 / 298 - 1 / (t + 273))); }
    function alpha(t, p){ var kp = Kp(t); return Math.sqrt(kp / (kp + 4 * p)); }
    var tm = 0, lp = k.loop(function(dt, t){ tm = t; k.redraw(); }); lp.play();
    var rnd = C5.rng(11), seeds = []; for (var i = 0; i < 24; i++) seeds.push([rnd(), rnd(), rnd() * 6.28, rnd()]);
    k.draw(function(){
      c.clear(); g.clear();
      var al = alpha(T.value, P.value), xn = 2 * al / (1 + al), kp = Kp(T.value), ctx = c.ctx;
      var br = Math.round(255 - xn * 120), gg = Math.round(255 - xn * 175), bl = Math.round(255 - xn * 245);
      ctx.fillStyle = "rgb(" + br + "," + gg + "," + bl + ")"; ctx.fillRect(10, 10, c.W - 20, c.H - 20); ctx.strokeStyle = pal.ink; ctx.lineWidth = 2.5; ctx.strokeRect(10, 10, c.W - 20, c.H - 20);
      var nN2O4 = Math.round(12 * (1 - al)), nNO2 = Math.round(24 * al), idx = 0;
      for (var a = 0; a < nN2O4; a++, idx++){ var s = seeds[idx % 24], x = 30 + ((s[0] + Math.sin(tm * 0.6 + s[2]) * 0.05 + 1) % 1) * (c.W - 60), y = 30 + ((s[1] + Math.cos(tm * 0.5 + s[2]) * 0.05 + 1) % 1) * (c.H - 60);
        S.draw.line(c, x - 6, y, x + 6, y, pal.ink, 3); C5.atom(c, x - 8, y, 6, "#d6dde8", ""); C5.atom(c, x + 8, y, 6, "#d6dde8", ""); }
      for (var b = 0; b < nNO2; b++, idx++){ var s2 = seeds[(idx + 7) % 24], x2 = 30 + ((s2[0] + 0.37 * b / 24 + Math.sin(tm * 0.7 + s2[2]) * 0.06 + 2) % 1) * (c.W - 60), y2 = 30 + ((s2[1] + 0.21 * b / 24 + Math.cos(tm * 0.6 + s2[2]) * 0.06 + 2) % 1) * (c.H - 60); C5.atom(c, x2, y2, 6.5, "#b5651d", ""); }
      S.draw.text(c, "▬ N₂O₄ (incolore)    ● NO₂ (brun)", c.W / 2, c.H - 4 - 8, {size: 12, color: pal.ink, bg: "rgba(255,255,255,.7)"});
      var ax = S.draw.axes(g, {x0: 0, x1: 100, y0: 0, y1: 1, xl: "T (°C)", stepX: 20, stepY: 0.25, l: 44, t: 22});
      S.draw.text(g, "α (dissociation) à la pression choisie", 48, 10, {size: 12, align: "left", color: pal.grey});
      S.draw.fn(g, ax, function(t){ return alpha(t, P.value); }, pal.red, 2.6); S.draw.dot(g, ax.X(T.value), ax.Y(al), 7, pal.ink);
      ro.set(0, S.sci(kp, 3) + " bar"); ro.set(1, S.fmt(al * 100, 1) + " %"); ro.set(2, S.fmt(xn * 100, 0) + " %"); ro.set(3, xn < 0.1 ? "presque incolore" : xn < 0.4 ? "jaune-brun pâle" : xn < 0.75 ? "brun" : "brun foncé");
      nt.set("Kp = 4α²·P/(1 − α²) = " + S.sci(kp, 3) + " : K dépend de T seulement. À P = " + S.fmt(P.value, 1) + " bar, α = " + S.fmt(al * 100, 1) + " %.", "");
    });
  }
});
