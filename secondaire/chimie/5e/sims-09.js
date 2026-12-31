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
/* Chapitre 9 · Déplacement d'un équilibre : principe de Le Chatelier */
/* équilibre gazeux : espèces {nu, n0} ; renvoie l'avancement ξ à l'équilibre pour K_p et P_totale */
C5.eqGas = function(nu, n0, Kp, P){
  var lo = 1e-12, hi = 1 - 1e-12, x, i, j;
  for (i = 0; i < 120; i++){
    x = (lo + hi) / 2; var n = [], tot = 0;
    for (j = 0; j < nu.length; j++){ n.push(n0[j] + nu[j] * x); tot += n[j]; }
    var f = -Math.log(Kp);
    for (j = 0; j < nu.length; j++) f += nu[j] * Math.log(P * n[j] / tot);
    if (f < 0) lo = x; else hi = x;
  }
  return (lo + hi) / 2;
};
C5.RX = {
  no2: {n: "N₂O₄ ⇌ 2 NO₂", nu: [-1, 2], n0: [1, 0], dH: 57200, Kref: 0.148, Tref: 298, Tmin: 0, Tmax: 100, T0: 25, Pmin: 0.2, Pmax: 5, Pstep: 0.1, P0: 1, nameP: "NO₂", idx: 1, dn: 1,
        ylab: "taux de dissociation α (%)", Pref: [0.5, 1, 2]},
  nh3: {n: "N₂ + 3 H₂ ⇌ 2 NH₃ (Haber-Bosch)", nu: [-1, -3, 2], n0: [1, 3, 0], dH: -105000, Kref: 1.45e-5, Tref: 773, Tmin: 300, Tmax: 700, T0: 450, Pmin: 1, Pmax: 400, Pstep: 1, P0: 200, nameP: "NH₃", idx: 2, dn: -2,
        ylab: "conversion de N₂ (%)", Pref: [1, 100, 300]},
  hi: {n: "H₂ + I₂ ⇌ 2 HI", nu: [-1, -1, 2], n0: [1, 1, 0], dH: -9400, Kref: 50, Tref: 721, Tmin: 300, Tmax: 500, T0: 450, Pmin: 1, Pmax: 20, Pstep: 1, P0: 1, nameP: "HI", idx: 2, dn: 0,
        ylab: "conversion de H₂ (%)", Pref: [1, 5, 20]}
};
C5.Kp = function(r, tC){ return r.Kref * Math.exp(-r.dH / 8.31 * (1 / (tC + 273) - 1 / r.Tref)); };

SFA.sim({
  id: "c5-c09-perturbation", ch: "c09", tag: "Animation",
  titre: "Perturber un équilibre : le système réagit",
  resume: "À l'équilibre H₂ + I₂ ⇌ 2 HI, ajoute ou retire une espèce et regarde les courbes se réajuster.",
  but: "Le mélange est à l'équilibre. Ajoute un réactif, puis un produit, retire du HI, puis active le catalyseur. Pour chaque action, prévois le sens avant de regarder la courbe.",
  aRetenir: "Principe de Le Chatelier : quand on perturbe un système à l'équilibre, il évolue dans le sens qui s'oppose à la perturbation. Ajout d'un réactif ou retrait d'un produit : déplacement vers la droite. Ajout d'un produit ou retrait d'un réactif : vers la gauche. Après la perturbation Q ≠ K, puis Q rejoint K.",
  piege: "Un catalyseur ne déplace pas l'équilibre : il accélère seulement l'arrivée à l'équilibre (essaie !). Et « déplacé vers la droite » ne veut pas dire que K a changé : à température constante K reste égal à 50 ; c'est Q qui a bougé. Les vitesses de la simulation sont arbitraires.",
  build: function(k, S){
    var pal = S.draw.palette, K = 50;
    var c = k.canvas(390);
    var dose = k.slider("Quantité ajoutée ou retirée", 0.1, 1, 0.1, 0.5, "mol/L");
    var cat = k.toggle("Catalyseur (réactions 20 fois plus rapides)", false);
    var st, hist, tt, marks, fly = [], tm = 0;
    function eq(){ var x = C5.solveX([{nu: -1, c0: 1}, {nu: -1, c0: 1}, {nu: 2, c0: 0}], K); return [1 - x, 1 - x, 2 * x]; }
    function reset(){ st = eq(); tt = 8; hist = []; for (var q = 0; q <= 8; q += 0.5) hist.push([q, st[0], st[1], st[2]]); marks = []; fly = []; }
    function add(i, d, lab){ if (d < 0 && st[i] <= 0.001) return; st[i] = Math.max(0, st[i] + d); marks.push([tt, lab]); fly.push({sp: i, dir: d > 0 ? 1 : -1, t: 0}); }
    k.button("+ H₂", function(){ add(0, dose.value, "+H₂"); }, true); k.button("+ I₂", function(){ add(1, dose.value, "+I₂"); }); k.button("+ HI", function(){ add(2, dose.value, "+HI"); });
    k.button("− HI", function(){ add(2, -dose.value, "−HI"); }); k.button("− H₂", function(){ add(0, -dose.value, "−H₂"); }); k.button("Tout remettre à l'équilibre", function(){ reset(); });
    var ro = k.readouts(["Q", "K", "Sens d'évolution", "[H₂]", "[I₂]", "[HI]"]);
    var nt = k.note("", "");
    reset();
    k.loop(function(dt, t){
      tm = t;
      var kf = 0.5 * (cat.value ? 20 : 1), h = 0.002, n = Math.round(Math.min(dt, 0.05) / h);
      for (var i = 0; i < n; i++){ var r = kf * st[0] * st[1] - (kf / K) * st[2] * st[2]; st[0] = Math.max(0, st[0] - r * h); st[1] = Math.max(0, st[1] - r * h); st[2] += 2 * r * h; tt += h; }
      if (tt - hist[hist.length - 1][0] >= 0.1){ hist.push([tt, st[0], st[1], st[2]]); if (hist.length > 700) hist.shift(); }
      fly.forEach(function(f){ f.t += dt; }); fly = fly.filter(function(f){ return f.t < 0.9; });
      k.redraw();
    }).play();
    k.draw(function(){
      c.clear(); var ctx = c.ctx;
      var sc = 16, bw = Math.min(250, c.W * 0.55), bh = 140, bx = 10, by = 8;
      C5.gasbox(c, bx, by, bw, bh, [
        {n: Math.min(60, st[0] * sc), mol: [[-3.5, 0, 3.6, C5.CPK.H], [3.5, 0, 3.6, C5.CPK.H]]},
        {n: Math.min(60, st[1] * sc), mol: [[-6, 0, 6, "#8a5cc4"], [6, 0, 6, "#8a5cc4"]]},
        {n: Math.min(80, st[2] * sc), mol: [[-4, 0, 3.6, C5.CPK.H], [5, 0, 6, "#8a5cc4"]]}
      ], tm);
      var SPC = [C5.CPK.H, "#8a5cc4", pal.red];
      fly.forEach(function(f){ for (var q = 0; q < 5; q++){ var u = f.t / 0.9, x = bx + 24 + (q * 0.21 + f.sp * 0.3) % 1 * (bw - 48), y = f.dir > 0 ? by - 12 + u * 60 : by + 50 - u * 60; ctx.globalAlpha = 1 - u * 0.7; C5.atom(c, x, y, 5, SPC[f.sp], ""); ctx.globalAlpha = 1; } });
      if (cat.value) S.draw.label(c, "catalyseur", bx + bw - 44, by + bh - 14, {color: pal.violet, size: 11.5});
      var Q = st[2] * st[2] / Math.max(st[0] * st[1], 1e-12), rel = Q / K;
      /* Q/K à droite de l'enceinte */
      var rx = bx + bw + 14, rw = c.W - rx - 8;
      S.draw.panel(c, rx, by, rw, bh, {shadow: false, title: "Q comparé à K"});
      var sens = Math.abs(rel - 1) < 0.01 ? "équilibre" : rel < 1 ? "→ droite" : "← gauche";
      S.draw.display(c, st[0] * st[1] < 1e-9 ? "∞" : S.fmt(Q, Q < 10 ? 2 : 1), rx + rw / 2, by + 60, {w: Math.min(100, rw - 14), h: 46, caption: "Q (K = 50)", size: 19, color: Math.abs(rel - 1) < 0.01 ? "#1e7a46" : "#a02b1c"});
      S.draw.label(c, sens, rx + rw / 2, by + 112, {color: Math.abs(rel - 1) < 0.01 ? pal.green : rel < 1 ? pal.green : pal.amber, size: 13});
      [["#b9c3d1", "H₂ (2 blanches)"], ["#8a5cc4", "I₂ (2 violettes)"], [pal.red, "HI (1 + 1)"]].forEach(function(l, i){ var xx = 10 + i * Math.max(100, (c.W - 20) / 3); S.draw.dot(c, xx + 5, by + bh + 14, 5, l[0]); S.draw.text(c, l[1], xx + 14, by + bh + 14, {size: 11, color: pal.grey, align: "left"}); });
      var ty = by + bh + 44, tmax = Math.max(20, tt + 2), t0 = Math.max(0, tmax - 60), top = Math.max(2, st[0], st[1], st[2]) * 1.1;
      var ax = S.draw.axes(c, {x0: t0, x1: t0 + Math.max(20, tmax - t0), y0: 0, y1: top, xl: "t (s)", l: 40, t: ty, b: 34});
      S.draw.text(c, "concentrations (mol/L)", 46, ty - 8, {size: 12, align: "left", color: pal.grey});
      var cols = [pal.acc, pal.violet, pal.red], lab = ["H₂", "I₂", "HI"];
      for (var s = 0; s < 3; s++){ for (var i = 1; i < hist.length; i++){ if (hist[i][0] < t0) continue; S.draw.line(c, ax.X(hist[i - 1][0]), ax.Y(hist[i - 1][s + 1]), ax.X(hist[i][0]), ax.Y(hist[i][s + 1]), cols[s], s === 1 ? 1.6 : 2.4, s === 1 ? [4, 3] : null); } S.draw.text(c, lab[s], ax.X(ax.x1) - 4, ax.Y(st[s]) - 8, {size: 12, color: cols[s], align: "right"}); }
      marks.forEach(function(m){ if (m[0] >= t0){ S.draw.line(c, ax.X(m[0]), ax.T, ax.X(m[0]), ax.B, pal.grey, 1, [3, 3]); S.draw.text(c, m[1], ax.X(m[0]) + 3, ax.T + 10, {size: 12, color: pal.grey, align: "left"}); } });
      ro.set(0, st[0] * st[1] < 1e-9 ? "→ ∞ (H₂ ou I₂ épuisé)" : S.fmt(Q, Q < 10 ? 2 : 1)); ro.set(1, "50"); ro.set(2, Math.abs(rel - 1) < 0.01 ? "équilibre atteint" : rel < 1 ? "vers la droite" : "vers la gauche");
      ro.set(3, S.fmt(st[0], 3)); ro.set(4, S.fmt(st[1], 3)); ro.set(5, S.fmt(st[2], 3));
      nt.set(Math.abs(rel - 1) < 0.01 ? "Équilibre : Q = K. Perturbe-le pour voir la réaction." : rel < 1 ? "Q < K : on a trop de réactifs (ou pas assez de produits) : le système forme du HI pour s'opposer." : "Q > K : on a trop de produit (ou trop peu de réactif) : le système consomme du HI.", Math.abs(rel - 1) < 0.01 ? "ok" : "");
    });
  }
});

/* <v8 c5-c09-temperature-pression> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un cylindre à piston sur une plaque chauffante ; on chauffe, on comprime, les molécules réagissent et l'équilibre se déplace */
var INF = {
  no2: {nf: 12, sp: ["n2o4", "no2"], nom: ["N_{2}O_{4}", "NO_{2}"], eq: "N_{2}O_{4} ⇌ 2 NO_{2}", quoi: "N₂O₄ dissocié", prod: "NO₂"},
  nh3: {nf: 8, sp: ["n2", "h2", "nh3"], nom: ["N_{2}", "H_{2}", "NH_{3}"], eq: "N_{2} + 3 H_{2} ⇌ 2 NH_{3}", quoi: "N₂ transformé", prod: "NH₃"},
  hi: {nf: 12, sp: ["h2", "i2", "hi"], nom: ["H_{2}", "I_{2}", "HI"], eq: "H_{2} + I_{2} ⇌ 2 HI", quoi: "H₂ transformé", prod: "HI"}
};
var AC = {N: ["#2f5fd0", 0.62], O: ["#d63a2f", 0.6], H: ["#e2e9f2", 0.44], I: ["#8a4cc7", 1.1]};
var FORM = {   /* géométrie projetée (Å) : NO₂ coudé (134°), N₂O₄ plan, NH₃ en pyramide vue de dessus */
  no2: [["O", -1.1, 0.33], ["O", 1.1, 0.33], ["N", 0, -0.14]], n2o4: [["O", -1.35, -1.1], ["O", -1.35, 1.1], ["O", 1.35, -1.1], ["O", 1.35, 1.1], ["N", -0.88, 0], ["N", 0.88, 0]], n2: [["N", -0.55, 0], ["N", 0.55, 0]], h2: [["H", -0.37, 0], ["H", 0.37, 0]],
  nh3: [["H", 0, -0.94], ["H", -0.81, 0.47], ["H", 0.81, 0.47], ["N", 0, 0]], i2: [["I", -1.33, 0], ["I", 1.33, 0]], hi: [["H", -1.05, 0], ["I", 0.4, 0]]};
var LIENS = {no2: [[0, 2], [1, 2]], n2o4: [[0, 4], [1, 4], [2, 5], [3, 5], [4, 5]], n2: [], h2: [], nh3: [], i2: [], hi: []};
/* ---- gaz dessiné : rencontre des réactifs, éclat, sortie des produits ---- */
function Cuve(graine){ var s = graine, G = {m: [], ev: [], net: 0, gap: 0, dyn: 0, sens: 1, r: null}; function al(){ s = (s * 16807) % 2147483647; return s / 2147483647; }
  function mol(i, x, y){ var a = al() * 6.283, v = 0.16 + 0.1 * al(); return {s: i, x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, a: al() * 6.283, w: (al() - 0.5) * 2.4, ev: null, n: 1}; }
  G.init = function(r, f, x){ var L = [], i, j; s = graine; G.r = r; G.net = Math.round(x * f.nf); r.nu.forEach(function(nu, i){ for (j = 0; j < Math.round(r.n0[i] * f.nf + nu * G.net); j++) L.push(i); }); for (i = L.length - 1; i > 0; i--){ j = Math.floor(al() * (i + 1)); var z = L[i]; L[i] = L[j]; L[j] = z; } var n = L.length, nc = Math.ceil(Math.sqrt(n)), nl = Math.ceil(n / nc); G.m = L.map(function(q, i){ return mol(q, (i % nc + 0.3 + 0.4 * al()) / nc, (Math.floor(i / nc) + 0.3 + 0.4 * al()) / nl); }); G.ev = []; G.gap = 0; G.dyn = 0.4; };
  G.lance = function(sens){ var bes = [], r = G.r, i, j; r.nu.forEach(function(nu, i){ var n = -nu * sens; for (j = 0; j < n; j++) bes.push(i); }); var lib = G.m.filter(function(m){ return !m.ev; }), pr = lib.filter(function(m){ return m.s === bes[0]; }), p = pr[Math.floor(al() * pr.length)]; if (!p) return false; var pris = [p]; for (i = 1; i < bes.length; i++){ var b = null, bd = 9; lib.forEach(function(m){ if (m.s !== bes[i] || pris.indexOf(m) >= 0) return; var d = Math.hypot(m.x - p.x, m.y - p.y); if (d < bd){ bd = d; b = m; } }); if (!b) return false; pris.push(b); }
    var e = {ins: pris, s: sens, t: 0, x: 0, y: 0, ok: false}; pris.forEach(function(m){ e.x += m.x / pris.length; e.y += m.y / pris.length; }); e.x = D.clamp(e.x, 0.1, 0.9); e.y = D.clamp(e.y, 0.1, 0.9); pris.forEach(function(m){ m.ev = e; m.x0 = m.x; m.y0 = m.y; }); G.ev.push(e); G.net += sens; return true; };
  G.pas = function(dt, cible, vit, rapide){ var gapMin = 0.13; G.gap -= dt; if (cible !== G.net && G.gap <= 0){ G.lance(cible > G.net ? 1 : -1); G.gap = gapMin; } else if (cible === G.net && !G.ev.length){ G.dyn -= dt; if (G.dyn <= 0){ if (!G.lance(G.sens)) G.lance(-G.sens); G.sens = -G.sens; G.dyn = rapide ? 0.12 : 1; } }
    G.m.forEach(function(m){ if (m.ev) return; m.n = Math.min(1, m.n + dt * 3); m.x += m.vx * dt * vit; m.y += m.vy * dt * vit; m.a += m.w * dt * vit; if (m.x < 0){ m.x = 0; m.vx = Math.abs(m.vx); } if (m.x > 1){ m.x = 1; m.vx = -Math.abs(m.vx); } if (m.y < 0){ m.y = 0; m.vy = Math.abs(m.vy); } if (m.y > 1){ m.y = 1; m.vy = -Math.abs(m.vy); } });
    G.ev.forEach(function(e){ e.t += dt; var u = D.ease(D.u(e.t, 0, 0.34)); if (!e.ok) e.ins.forEach(function(m){ m.x = D.lerp(m.x0, e.x, u * 0.94); m.y = D.lerp(m.y0, e.y, u * 0.94); });
      if (e.t >= 0.36 && !e.ok){ e.ok = true; G.m = G.m.filter(function(m){ return e.ins.indexOf(m) < 0; }); var out = []; G.r.nu.forEach(function(nu, i){ for (var j = 0; j < nu * e.s; j++) out.push(i); }); var a0 = al() * 6.283; out.forEach(function(i, j){ var m = mol(i, e.x, e.y), a = a0 + j * 6.283 / out.length, v = Math.hypot(m.vx, m.vy); m.vx = Math.cos(a) * v; m.vy = Math.sin(a) * v; m.n = 0.4; m.x += Math.cos(a) * 0.035; m.y += Math.sin(a) * 0.035; G.m.push(m); }); } }); G.ev = G.ev.filter(function(e){ return e.t < 0.6; }); };
  return G; }
SFA.sim({
  id: "c5-c09-temperature-pression", ch: "c09", tag: "Montage",
  titre: "Température et pression : qui pousse l'équilibre où ?",
  resume: "Un gaz sous un piston : on chauffe, on comprime, les molécules réagissent et l'équilibre se déplace. Trois équilibres à comparer.",
  but: "Choisis un équilibre. Fais glisser le curseur rouge du thermomètre, puis le piston, et regarde les molécules et le rendement. Compare : lequel réagit à la pression ? Dans quel sens agit la température ? Ajoute un catalyseur : que change-t-il ?",
  aRetenir: "Si on élève T, l'équilibre se déplace dans le sens ENDOTHERMIQUE (et K change). Si on élève P, il se déplace dans le sens qui diminue le nombre de moles de gaz (K ne change pas). H₂ + I₂ ⇌ 2 HI : même nombre de moles de gaz de chaque côté, la pression n'a aucun effet.",
  piege: "Un catalyseur ne change pas le rendement d'équilibre : il fait seulement arriver plus vite. Et la pression ne modifie jamais K : seul T le fait. Modèle simplifié : gaz parfaits (en vrai, N₂O₄ devient liquide sous 21 °C à 1 bar), ΔH constant, mélange de départ stœchiométrique ; K<sub>p</sub>(T) par la loi de van't Hoff avec R = 8,31 J/(mol·K).",
  build: function(k, S){
    var RX = C5.RX, c = k.canvas(612, {studio: true}), V = D.view(c, 612), tick = D.clock(), U = {}, TF = 28;
    var st = {id: "no2", Tc: 0, P: 1, tl: 0, th: 0, pl: 1, ph: 1, T: 0, drag: null, act: "", y0: null}, g = Cuve(7351);
    var rx = k.select("Équilibre", Object.keys(RX).map(function(x){ return [x, RX[x].n]; }), "no2", function(v){ stop(); choisir(v, RX[v].T0, RX[v].P0); });
    var sT = k.slider("Température", 0, 100, 5, 0, "°C", function(v){ stop(); poseT(v); }), sP = k.slider("Pression totale", 0.2, 5, 0.1, 1, "bar", function(v){ stop(); poseP(v); });
    var cat = k.toggle("Catalyseur", false, function(){ stop(); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["ΔH de la réaction directe", "K<sub>p</sub> à cette température", "Rendement à l'équilibre", "Produit dans le mélange", "Si T monte…", "Si P monte…"]), nt = D.note(k);
    function rend(r, T, P){ return C5.eqGas(r.nu, r.n0, C5.Kp(r, T), P); }
    function bornes(){ var r = RX[st.id]; sT.el.min = r.Tmin; sT.el.max = r.Tmax; sP.el.min = r.Pmin; sP.el.max = r.Pmax; sP.el.step = r.Pstep; }
    function choisir(id, T, P){ st.id = id; if (rx.value !== id) rx.set(id); bornes(); st.Tc = st.tl = st.th = T; st.P = st.pl = st.ph = P; sT.set(T); sP.set(P); st.act = ""; g.init(RX[id], INF[id], rend(RX[id], T, P)); }
    function poseT(v){ var r = RX[st.id]; v = D.clamp(Math.round(v / 5) * 5, r.Tmin, r.Tmax); if (v !== st.Tc) st.act = v > st.Tc ? "T+" : "T-"; st.Tc = v; st.tl = Math.min(st.tl, v); st.th = Math.max(st.th, v); sT.set(v); }
    function poseP(v){ var r = RX[st.id], p = r.Pstep; v = D.clamp(Math.round(v / p) * p, r.Pmin, r.Pmax); if (Math.abs(v - st.P) > 1e-9) st.act = v > st.P ? "P+" : "P-"; st.P = v; st.pl = Math.min(st.pl, v); st.ph = Math.max(st.ph, v); sP.set(v); }
    function stop(){ if (demo.on){ var r = RX[st.id]; st.Tc = Math.round(st.Tc / 5) * 5; st.P = D.clamp(Math.round(st.P / r.Pstep) * r.Pstep, r.Pmin, r.Pmax); st.tl = Math.min(st.tl, st.Tc); st.th = Math.max(st.th, st.Tc); st.pl = Math.min(st.pl, st.P); st.ph = Math.max(st.ph, st.P); sT.set(st.Tc); sP.set(st.P); } demo.stop(); }
    function start(){ st.drag = null; cat.set(false); choisir("no2", 25, 1); }
    /* ---- démo : le réglage se déduit du temps t ---- */
    function drive(t){ var id = t < 8 ? "no2" : t < 20.4 ? "nh3" : "hi", e = D.ease; if (st.id !== id) choisir(id, 450, 1);
      if (id === "no2"){ st.Tc = 25 + 75 * e(D.u(t, 1.4, 5)); st.tl = 25; st.th = st.Tc; } else if (id === "nh3"){ st.P = 1 + 299 * e(D.u(t, 9.2, 11.4)); st.pl = 1; st.ph = st.P; st.Tc = 450 + 200 * e(D.u(t, 15.4, 17.4)); st.th = st.Tc; } else { st.P = 1 + 19 * e(D.u(t, 21.6, 23.4)); st.pl = 1; st.ph = st.P; }
      sT.set(Math.round(st.Tc / 5) * 5); sP.set(id === "no2" ? st.P : Math.round(st.P)); }
    function titre(t){ return D.titre(t, [[0, "Chauffer, comprimer : quel effet ?", ["N_{2}O_{4}, incolore ⇌ 2 NO_{2}, brun ; piston à 1 bar", "N_{2}O_{4}, incolore ⇌ 2 NO_{2}, brun"]],
        [1.6, "On chauffe : le gaz brunit", ["N_{2}O_{4} se coupe en deux : il se forme du NO_{2}, brun", "N_{2}O_{4} se coupe en deux NO_{2}, bruns"]],
        [5.2, [["Rendement : 19 % → 89 %", D.RED]], ["chauffer favorise le sens endothermique"]],
        [8, "Et la pression ? L'ammoniac", ["N_{2} + 3 H_{2} ⇌ 2 NH_{3} : 4 molécules en donnent 2", "4 molécules en donnent 2"]],
        [9.6, "On comprime à 450 °C", ["il se forme de l'ammoniac NH_{3}"]],
        [11.5, [["Rendement : 0,4 % → 47 %", D.BLUE]], ["comprimer favorise le côté qui a le moins de molécules de gaz", "vers le côté qui a le moins de molécules"]],
        [15.2, "On chauffe l'ammoniac", ["sa formation est exothermique : elle libère de l'énergie", "sa formation est exothermique"]],
        [17.6, [["Rendement : 47 % → 15 %", D.RED]], ["chauffer favorise encore le sens endothermique : le retour", "encore le sens endothermique : le retour"]],
        [20.4, "Même nombre des deux côtés ?", ["H_{2} + I_{2} ⇌ 2 HI : 2 molécules en donnent 2"]],
        [22, [["Comprimer : aucun effet", D.BLUE]], ["2 molécules de gaz de chaque côté : rien à gagner", "2 molécules de gaz de chaque côté"]],
        [25, "Deux règles à retenir", ["chauffer : sens endothermique ; comprimer : moins de molécules de gaz", "T : endothermique ; P : moins de molécules"]]]); }
    /* ---- gestes ---- */
    function vise(p){ if (!U.cy) return null; if (Math.abs(p.x - U.th[0]) < 24 && p.y > U.th[1] - 20 && p.y < U.th[2] + 26) return "T"; if (p.x > U.cy[0] - 6 && p.x < U.cy[1] + 6 && p.y > 92 && p.y < U.yp + 26) return "P"; if (D.inBox([U.g1.L - 4, U.g1.T - 10, U.g1.R + 8, U.g1.B + 8], p)) return "GT"; if (D.inBox([U.g2.L - 4, U.g2.T - 10, U.g2.R + 8, U.g2.B + 8], p)) return "GP"; return null; }
    c.pointer(function(type, q){ var p = V.pt(q); if (type === "down"){ var h = vise(p); if (!h) return; stop(); st.drag = h; st.y0 = h === "P" ? p.y - U.yp : 0; tire(p); k.redraw(); } else if (type === "drag" && st.drag){ tire(p); k.redraw(); } else if (type === "up") st.drag = null; else if (type === "move"){ var v = vise(p); c.cv.style.cursor = v === "T" || v === "P" ? "ns-resize" : v ? "ew-resize" : ""; } });
    function tire(p){ var r = RX[st.id]; if (st.drag === "T") poseT(r.Tmin + (U.th[2] - p.y) / (U.th[2] - U.th[1]) * (r.Tmax - r.Tmin)); else if (st.drag === "GT") poseT(U.g1.ix(p.x)); else if (st.drag === "GP") poseP(U.g2.ix(p.x)); else { var u = D.clamp((p.y - st.y0 - Y0) / (Y1 - Y0), 0, 1); poseP(r.Pmin * Math.pow(r.Pmax / r.Pmin, u)); } }
    /* ---- dessin ---- */
    var Y0 = 142, Y1 = 256, YB = 358, IM = {};   /* piston en haut (P la plus basse), en bas (P la plus haute), fond du cylindre */
    function boule(g, x, y, r, col){ g.fillStyle = D.rad(g, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.1, [[0, D.shade(col, 0.65)], [0.42, col], [1, D.shade(col, -0.42)]]); g.beginPath(); g.arc(x, y, r, 0, 6.2832); g.fill(); g.strokeStyle = "rgba(25,40,65,.45)"; g.lineWidth = r * 0.12; g.stroke(); }
    function image(id, sc){ var key = id + "|" + sc.toFixed(1), m = IM[key], n = 3, w = 6 * sc; if (!m){ m = IM[key] = document.createElement("canvas"); m.width = m.height = Math.ceil(w * n); var q = m.getContext("2d"), o = m.width / 2, F = FORM[id]; LIENS[id].forEach(function(l){ var a = F[l[0]], b = F[l[1]]; q.strokeStyle = "#51617a"; q.lineWidth = sc * n * 0.3; q.beginPath(); q.moveTo(o + a[1] * sc * n, o + a[2] * sc * n); q.lineTo(o + b[1] * sc * n, o + b[2] * sc * n); q.stroke(); }); F.forEach(function(a){ boule(q, o + a[1] * sc * n, o + a[2] * sc * n, AC[a[0]][1] * sc * n, AC[a[0]][0]); }); } return m; }
    function molecule(ctx, id, x, y, a, sc, z){ var m = image(id, sc), w = 6 * sc * (z || 1); ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.drawImage(m, -w / 2, -w / 2, w, w); ctx.restore(); }
    /* teinte du gaz, d'après la concentration de l'espèce colorée (NO₂ brun, I₂ violet), vue de côté */
    function teinte(id, x, r, T, P){ var n = r.n0.map(function(a, i){ return a + r.nu[i] * x; }), tot = n.reduce(function(a, b){ return a + b; }, 0); if (id === "no2") return ["#a4501a", 1 - Math.exp(-362 * n[1] / tot * P / (T + 273))]; if (id === "hi") return ["#8038b8", 1 - Math.exp(-90 * n[1] / tot * P / (T + 273))]; return ["#9fc3e6", 0.12]; }
    function pct(v){ return D.fx(100 * v, 100 * v < 9.95 ? 1 : 0); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, r = RX[st.id], f = INF[st.id], x = rend(r, st.Tc, st.P), kp = C5.Kp(r, st.Tc), i, NR = Math.round(x * f.nf), nb = r.nu.map(function(nu, i){ return Math.round(r.n0[i] * f.nf + nu * NR); }), tot = nb.reduce(function(a, b){ return a + b; }, 0), uT = (st.Tc - r.Tmin) / (r.Tmax - r.Tmin), uP = Math.log(st.P / r.Pmin) / Math.log(r.Pmax / r.Pmin), dT = on ? st.id === "no2" ? t >= 5.2 : st.id === "nh3" ? t >= 17.6 : false : st.th - st.tl >= 0.15 * (r.Tmax - r.Tmin), dP = on ? st.id === "nh3" ? t >= 11.5 : st.id === "hi" && t >= 23.4 : st.ph / st.pl >= 2;
      var tP = D.nz(st.P, st.id === "no2" ? 1 : 0) + " bar", tT = Math.round(st.Tc) + " °C", A = st.act;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else D.head(ctx, W, [["Rendement ≈ " + pct(x) + " %", A.charAt(0) === "T" ? D.RED : A ? D.BLUE : D.INK]], cat.value ? ["catalyseur : équilibre atteint plus vite, même rendement", "catalyseur : plus vite, même rendement"] : A === "T+" ? ["plus chaud : l'équilibre va dans le sens endothermique", "plus chaud : sens endothermique"] : A === "T-" ? ["plus froid : l'équilibre va dans le sens exothermique", "plus froid : sens exothermique"] : A && !r.dn ? ["2 molécules de gaz de chaque côté : P ne change rien", "la pression ne change rien ici"] : A === "P+" ? ["comprimé : il va vers le côté qui a le moins de molécules", "vers le côté qui a le moins de molécules"] : A === "P-" ? ["détendu : il va vers le côté qui a le plus de molécules", "vers le côté qui a le plus de molécules"] : ["glisse le piston ou le curseur rouge du thermomètre", "glisse le piston ou le thermomètre"]);
      /* ---- scène ---- */
      D.card(ctx, 10, 90, W - 20, 306); ctx.save(); D.rr(ctx, 11, 91, W - 22, 304, 11); ctx.clip();
      var cd = mob ? 112 : 146, xt = mob ? 41 : 58, cl = mob ? 80 : 116, cr = W - cd - 14, cw = cr - cl, cm = (cl + cr) / 2, yp = D.lerp(Y0, Y1, uP), tn = teinte(st.id, x, r, st.Tc, st.P); U.cy = [cl, cr]; U.yp = yp;
      D.raw(ctx, function(){ /* plaque : bleue vers 0 °C, grise à 25 °C, puis orange et rouge quand elle chauffe */
        var tc = st.Tc, ch = tc < 25 ? D.mix("#5b9bd8", "#aeb9c6", tc / 25) : tc < 60 ? D.mix("#aeb9c6", "#f3a43c", (tc - 25) / 35) : D.mix("#f3a43c", "#dd3a24", (tc - 60) / 560); ctx.fillStyle = D.rad(ctx, cm, YB + 10, 0, cw * 0.62, [[0, D.rgba(ch, 0.5)], [1, D.rgba(ch, 0)]]); ctx.fillRect(cl - 40, YB - 50, cw + 80, 80);
        D.rr(ctx, cl - 12, YB + 9, cw + 24, 20, 6); ctx.fillStyle = D.lin(ctx, 0, YB + 9, 0, YB + 29, dk ? [[0, "#5b6b85"], [1, "#344157"]] : [[0, "#96a2b1"], [1, "#5b6776"]]); ctx.fill(); D.rr(ctx, cl - 2, YB + 6, cw + 4, 5, 2.5); ctx.fillStyle = ch; ctx.fill();
        /* corps du cylindre, gaz, molécules */
        D.rr(ctx, cl, 108, cw, YB + 5 - 108, 10); ctx.fillStyle = dk ? "#1b2b45" : "#f6fafe"; ctx.fill();
        ctx.save(); D.rr(ctx, cl + 3, yp, cw - 6, YB - yp, 6); ctx.clip(); ctx.fillStyle = D.rgba(tn[0], Math.min(0.92, tn[1] * (dk ? 0.85 : 0.8)).toFixed(3)); ctx.fillRect(cl, yp, cw, YB - yp + 4); ctx.fillStyle = D.lin(ctx, cl, 0, cr, 0, [[0, "rgba(255,255,255,.28)"], [0.25, "rgba(255,255,255,0)"], [0.85, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.10)"]]); ctx.fillRect(cl, yp, cw, YB - yp + 4);
        if (cat.value){ ctx.strokeStyle = dk ? "#b9c7dc" : "#6d7a8c"; ctx.lineWidth = 1.6; ctx.beginPath(); for (i = -2; i < cw / 9 + 2; i++){ ctx.moveTo(cl + i * 9, YB); ctx.lineTo(cl + i * 9 + 16, YB - 16); ctx.moveTo(cl + i * 9 + 16, YB); ctx.lineTo(cl + i * 9, YB - 16); } ctx.stroke(); D.line(ctx, [[cl, YB - 16], [cr, YB - 16]], dk ? "#b9c7dc" : "#6d7a8c", 2.4); }
        var sc = (st.id === "nh3" ? 7.6 : 7.2) * (mob ? 0.92 : 1.2), mg = 2.3 * sc, bx = cl + 3 + mg * 0.8, by = yp + mg * 0.8, bw = cw - 6 - mg * 1.6, bh = YB - (cat.value ? 16 : 0) - yp - mg * 1.6;
        g.ev.forEach(function(e){ var gl = Math.min(D.u(e.t, 0.2, 0.36), 1 - D.u(e.t, 0.4, 0.6)); if (gl > 0){ var X = bx + e.x * bw, Y = by + e.y * bh; ctx.fillStyle = D.rad(ctx, X, Y, 0, 26, [[0, "rgba(255,196,80," + (0.8 * gl).toFixed(3) + ")"], [1, "rgba(255,196,80,0)"]]); ctx.beginPath(); ctx.arc(X, Y, 26, 0, 6.2832); ctx.fill(); } });
        g.m.forEach(function(m){ molecule(ctx, f.sp[m.s], bx + m.x * bw, by + m.y * bh, m.a, sc, 0.6 + 0.4 * m.n); }); ctx.restore();
        /* piston et tige */
        ctx.save(); ctx.fillStyle = D.lin(ctx, cm - 9, 0, cm + 9, 0, [[0, "#8a97a8"], [0.35, "#e8edf3"], [1, "#76839a"]]); ctx.fillRect(cm - 9, 90, 18, yp - 18 - 90); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } D.rr(ctx, cl + 3, yp - 20, cw - 6, 20, 4); ctx.fillStyle = D.lin(ctx, cl, 0, cr, 0, [[0, "#6f7d91"], [0.3, "#c9d2de"], [0.7, "#9aa7b8"], [1, "#5f6c80"]]); ctx.fill(); ctx.restore(); D.line(ctx, [[cl + 4, yp - 5.5], [cr - 4, yp - 5.5]], "#3b4656", 2.4);
        for (i = -1; i <= 1; i++) D.line(ctx, [[cm - 14, yp - 13 + i * 3.2], [cm + 14, yp - 13 + i * 3.2]], "rgba(40,52,70,.55)", 1.3);
        /* paroi en verre */
        ctx.strokeStyle = dk ? "#8fb0dc" : "#7f9cbd"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cl + 1, 104); ctx.lineTo(cl + 1, YB - 4); ctx.quadraticCurveTo(cl + 1, YB + 4, cl + 9, YB + 4); ctx.lineTo(cr - 9, YB + 4); ctx.quadraticCurveTo(cr - 1, YB + 4, cr - 1, YB - 4); ctx.lineTo(cr - 1, 104); ctx.stroke(); D.line(ctx, [[cl + 8, yp + 14], [cl + 8, YB - 26]], "rgba(255,255,255,.55)", 3); });
      if (!on && !st.drag) D.appel(ctx, cm, yp - 10, 15, D.BLUE, st.T);
      /* pression : flèche qui pousse le piston */
      var la = 16 + 20 * uP; D.arrow(ctx, cm - (mob ? 34 : 48), yp - 24 - Math.min(la, yp - 24 - 97), cm - (mob ? 34 : 48), yp - 22, D.BLUE, 4, 12); D.arrow(ctx, cm + (mob ? 34 : 48), yp - 24 - Math.min(la, yp - 24 - 97), cm + (mob ? 34 : 48), yp - 22, D.BLUE, 4, 12);
      /* thermomètre */
      var ta = 146, tb = 330, tk = D.lerp(tb, ta, uT); U.th = [xt, ta, tb]; D.T(ctx, tT, xt, 110, {s: mob ? 15 : 17, w: 800, c: D.RED}); D.raw(ctx, function(){ D.rr(ctx, xt - 7, ta - 10, 14, tb - ta + 26, 7); ctx.fillStyle = dk ? "#223554" : "#eef3f9"; ctx.fill(); ctx.strokeStyle = dk ? "#8fb0dc" : "#9db2ca"; ctx.lineWidth = 1.6; ctx.stroke(); var cr2 = D.nt(ctx, D.RED); ctx.fillStyle = cr2; ctx.fillRect(xt - 3, tk, 6, tb + 14 - tk); D.disc(ctx, xt, tb + 22, 12, cr2); D.disc(ctx, xt - 4, tb + 18, 3, "rgba(255,255,255,.55)"); for (i = 0; i <= 4; i++) D.line(ctx, [[xt + 9, D.lerp(tb, ta, i / 4)], [xt + 14, D.lerp(tb, ta, i / 4)]], dk ? "#8a97aa" : "#8794a6", 1.3); });
      D.dot(ctx, xt, tk, D.RED, 8.5); if (!on && !st.drag) D.appel(ctx, xt, tk, 10, D.RED, st.T + 0.6);
      /* compte des molécules */
      var xc = cr + 14, xd = W - 20; D.T(ctx, tP, (xc + xd) / 2, 110, {s: mob ? 16 : 18, w: 800, c: D.BLUE}); D.fit(ctx, ["pression", "P"], (xc + xd) / 2, 128, xd - xc, {s: 12.6, w: 700, c: D.MUT});
      var nl = f.sp.length, dy = nl > 2 ? 44 : 54, yl = nl > 2 ? 162 : 168; for (i = 0; i < nl; i++){ var pr = r.nu[i] > 0; D.raw(ctx, function(){ molecule(ctx, f.sp[i], xc + (mob ? 12 : 20), yl + i * dy, 0, (mob ? 5.8 : 9) * (st.id === "hi" ? 0.76 : 1)); }); D.T(ctx, f.nom[i], xc + (mob ? 26 : 44), yl + i * dy, {s: mob ? 13.5 : 16, w: 800, a: "left", c: pr ? D.GREEN : D.INK}); D.T(ctx, nb[i], xd, yl + i * dy, {s: mob ? 17 : 21, w: 800, a: "right", c: pr ? D.GREEN : D.INK}); }
      var ys = yl + nl * dy - 20; D.raw(ctx, function(){ D.line(ctx, [[xc, ys], [xd, ys]], dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.4); }); D.T(ctx, tot, xd, ys + 19, {s: mob ? 19 : 23, w: 800, a: "right"}); D.T(ctx, "total", xc, ys + 19, {s: 13.5, w: 700, a: "left", c: D.MUT}); D.fit(ctx, ["molécules dessinées", "molécules"], (xc + xd) / 2, ys + 41, xd - xc, {s: 12.6, w: 700, c: D.MUT});
      ctx.restore();
      /* ---- rendement selon T, puis selon P ---- */
      var w2 = (W - 30) / 2; [0, 1].forEach(function(j){ var x0 = j ? 20 + w2 : 10; D.card(ctx, x0, 404, w2, 198); D.fit(ctx, j ? ["rendement (%) selon P, à " + tT, "rendement selon P, à " + tT, "selon P, à " + tT] : ["rendement (%) selon T, à " + tP, "rendement selon T, à " + tP, "selon T, à " + tP], x0 + 12, 421, w2 - 22, {s: 13.2, w: 800, a: "left"});
        var v0 = j ? 0 : r.Tmin, v1 = j ? r.Pmax : r.Tmax, pas = D.nice((v1 - v0) / (mob ? 2.4 : 4.4)), xt2 = [], v; for (v = Math.ceil(v0 / pas) * pas; v <= v1 + 1e-9; v += pas) xt2.push([v, D.nz(v, 1)]);
        var ax = D.plot(ctx, {L: x0 + 38, R: x0 + w2 - 30, T: 444, B: 562, x0: v0, x1: v1, y0: -10, y1: 100, xt: xt2, yt: [[0, "0"], [50, "50"], [100, "100"]]}); if (j) U.g2 = ax; else U.g1 = ax; D.T(ctx, j ? "P (bar)" : "T (°C)", ax.R + 12, 590, {s: 12.6, w: 700, c: D.MUT, a: "right"});
        var a = j ? st.pl : st.tl, b = j ? st.ph : st.th, P = [], n = 46, z, col = j ? D.BLUE : D.RED; if (b - a > (v1 - v0) * 0.004){ for (z = 0; z <= n; z++){ var q = a + (b - a) * (j ? (z / n) * (z / n) : z / n); P.push([ax.X(q), ax.Y(100 * (j ? rend(r, st.Tc, q) : rend(r, q, st.P)))]); } D.line(ctx, P, col, 3.2); }
        var gx = ax.X(j ? st.P : st.Tc), gy = ax.Y(100 * x); D.line(ctx, [[ax.L, gy], [gx, gy], [gx, ax.B]], col, 1.2, [3, 4]); D.dot(ctx, gx, gy, col, 7); var tx = pct(x) + " %", wt = D.tw(ctx, tx, 15.5, 800), yh = Math.max(gy - 15, ax.T - 5), CA = [[gx + 11, yh], [gx - 11 - wt, yh], [Math.min(gx - 7, x0 + w2 - 12 - wt), yh - 4], [x0 + w2 - 12 - wt, yh - 10], [gx + 11, gy + 16], [gx - 11 - wt, gy + 16]], ch = CA[0], best = 1e9;   /* à côté du point, là où la courbe ne passe pas */
        CA.forEach(function(q, n){ var pen = n + (q[0] < ax.L + 3 || q[0] + wt > x0 + w2 - 12 ? 1000 : 0) + (q[1] > ax.B - 8 ? 200 : 0); if (P.some(function(z){ return z[0] > q[0] - 3 && z[0] < q[0] + wt + 3 && Math.abs(z[1] - q[1]) < 10; })) pen += 100; if (pen < best){ best = pen; ch = q; } }); D.T(ctx, tx, ch[0], ch[1], {s: 15.5, w: 800, c: col, a: "left", halo: true}); });
      V.end();
      /* ---- cases et note ---- */
      var sT1 = r.dH > 0 ? "plus de produit (K ↑)" : "moins de produit (K ↓)", sP1 = r.dn > 0 ? "moins de produit" : r.dn < 0 ? "plus de produit" : "aucun effet", nn = r.n0.map(function(a, i){ return a + r.nu[i] * x; }), nt0 = nn.reduce(function(a, b){ return a + b; }, 0);
      ro.set(0, (r.dH > 0 ? "+" : "−") + D.nz(Math.abs(r.dH) / 1000, 1) + " kJ/mol"); ro.set(1, S.sci(kp, 3)); ro.set(2, D.fx(100 * x, 1) + " %"); ro.set(3, D.fx(100 * nn[r.idx] / nt0, 1) + " % de " + f.prod); ro.set(4, dT ? sT1 : "?"); ro.set(5, dP ? sP1 : "?");
      if (on) nt(t < 8 ? "Rendement : part de N₂O₄ dissociée à l'équilibre. Halo clair : une réaction, dans un sens ou dans l'autre. La course du piston n'est pas à l'échelle." : t < 20.4 ? "Rendement : part de N₂ transformée à l'équilibre, en partant de 1 N₂ pour 3 H₂. Compte les molécules de gaz, à droite du cylindre." : "Autant de molécules de gaz de chaque côté : comprimer rapproche les molécules, mais ne favorise aucun sens.");
      else if (cat.value) nt("Le catalyseur (grille au fond) est actif : les échanges sont plus rapides dans les deux sens, mais le rendement d'équilibre est exactement le même, " + D.fx(100 * x, 1) + " %.", "ok");
      else if (A.charAt(0) === "P") nt(!r.dn ? "Autant de molécules de gaz de chaque côté : la pression ne change pas le rendement." : r.dn < 0 ? "4 molécules de gaz en donnent 2 : comprimer favorise la formation de NH₃. K<sub>p</sub> ne change pas : seule la température le modifie." : "1 molécule de gaz en donne 2 : comprimer favorise le retour vers N₂O₄. Compte les NO₂ : il y en a moins quand P monte, même si le gaz comprimé, plus concentré, paraît plus foncé. K<sub>p</sub> ne change pas.");
      else if (A.charAt(0) === "T") nt((r.dH > 0 ? "La réaction directe est endothermique (ΔH > 0) : chauffer favorise la formation de " + f.prod + " et K<sub>p</sub> augmente." : "La réaction directe est exothermique (ΔH < 0) : chauffer favorise le retour vers les réactifs et K<sub>p</sub> diminue.") + (st.id === "hi" ? " L'effet est faible, car ΔH est petit." : ""));
      else nt("Rendement : part de " + f.quoi.replace(" dissocié", " dissociée").replace(" transformé", " transformée") + " à l'équilibre. Les courbes se tracent là où tu passes ; la course du piston n'est pas à l'échelle."); }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(), d, h, r; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      r = RX[st.id]; h = dt; while (h > 0){ d = Math.min(h, 0.05); h -= d; g.pas(d, Math.round(rend(r, st.Tc, st.P) * INF[st.id].nf), 0.75 + 0.75 * (st.Tc - r.Tmin) / (r.Tmax - r.Tmin), cat.value); } render(); }).play();
  }
});
})();
/* </v8 c5-c09-temperature-pression> */

SFA.sim({
  id: "c5-c09-haber", ch: "c09", tag: "Procédé industriel",
  titre: "Le procédé Haber-Bosch : trouver le bon compromis",
  resume: "Une usine d'ammoniac : règle la pression et la température du réacteur, regarde N₂ et H₂ entrer, NH₃ sortir, et lis le rendement.",
  but: "Tourne les cadrans du réacteur (manomètre et thermomètre) ou touche la carte pour choisir T et P. Observe le mélange dans le réacteur et le débit de l'usine. Lis le rendement d'équilibre, la vitesse (avec catalyseur) et le coût de compression. Défi : au moins 30 % de NH₃, une vitesse relative ≥ 0,2 et P ≤ 250 bar.",
  aRetenir: "Haber-Bosch : exothermique et diminution du nombre de moles de gaz (4 → 2). Le rendement est meilleur à basse température et haute pression. Mais à basse température, c'est trop lent : on compromet ≈ 400–500 °C avec un catalyseur au fer, et ≈ 150–300 bar (limite de coût et de sécurité). On recycle les réactifs non convertis.",
  piege: "Le rendement maximal d'équilibre ne se trouve pas à la température où la réaction est la plus rapide. Un catalyseur permet de réagir à plus basse température (meilleur rendement) : il ne déplace pas l'équilibre. Modèle simplifié (ΔH constant, mélange stœchiométrique, K_p(500 °C) ≈ 1,45·10⁻⁵ bar⁻²).",
  build: function(k, S){
    var pal = S.draw.palette, r = C5.RX.nh3, R = 8.31;
    var sc = k.canvas(0, {ratio: 0.62}); Object.defineProperty(sc, "ratio", {get: function(){ var w = Math.max(260, sc.cv.parentNode ? sc.cv.parentNode.clientWidth : 600); return w < 460 ? 1.0 : 0.64; }, configurable: true}); sc.resize();
    var c = k.canvas(280);
    var T = k.slider("Température", 300, 700, 5, 450, "°C"), P = k.slider("Pression", 1, 400, 1, 200, "bar");
    var cat = k.toggle("Catalyseur au fer (Eₐ = 100 au lieu de 230 kJ/mol)", true);
    var ro = k.readouts(["NH₃ dans le mélange (équilibre)", "Conversion de N₂", "Vitesse relative", "Coût de compression relatif", "Défi"]);
    var nt = k.note("", "");
    var cache = null;
    function yv(tC, p){ return C5.eqGas(r.nu, r.n0, C5.Kp(r, tC), p); }
    function frac(tC, p){ var x = yv(tC, p); return 2 * x / (4 - 2 * x); }
    function rate(tC){ var Ea = cat.value ? 100000 : 230000, ref = Math.exp(-100000 / R * (1 / 723)); return Math.exp(-Ea / R / (tC + 273)) / ref; }
    function heat(ax){
      if (cache && cache.w === c.W && cache.h === c.H) return cache.cv;
      var cv = document.createElement("canvas"); cv.width = Math.round(ax.R - ax.L); cv.height = Math.round(ax.B - ax.T); var g = cv.getContext("2d");
      var nx = 50, ny = 36, cw = cv.width / nx, ch = cv.height / ny;
      for (var i = 0; i < nx; i++) for (var j = 0; j < ny; j++){
        var t = 300 + (i + 0.5) / nx * 400, p = 1 + (1 - (j + 0.5) / ny) * 399, y = Math.min(0.7, frac(t, p)) / 0.7;
        g.fillStyle = "rgb(" + Math.round(245 - 205 * y) + "," + Math.round(248 - 150 * y) + "," + Math.round(255 - 70 * y) + ")"; g.fillRect(i * cw, j * ch, cw + 1, ch + 1);
      }
      cache = {w: c.W, h: c.H, cv: cv}; return cv;
    }
    /* ---------- l'usine : réservoirs, compresseur, réacteur, condenseur ---------- */
    var tm = 0, rnd = (function(s){ return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(53), G = {}, dial = null, made = 0;
    var TOK = {}, INS = [];
    for (var ii = 0; ii < 26; ii++) INS.push({x: rnd(), y: rnd(), vx: rnd() * 2 - 1, vy: rnd() * 2 - 1, a: rnd() * 6, b: rnd() * 6});
    function lin(ctx, x0, y0, x1, y1, st){ var gg = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(q){ gg.addColorStop(q[0], q[1]); }); return gg; }
    function hexRGB(h){ var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [150, 150, 150]; }
    function mix(h, f){ return "rgb(" + hexRGB(h).map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; }
    function ball(ctx, x, y, r, hex){ var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.06, x, y, r * 1.04); g.addColorStop(0, mix(hex, 0.8)); g.addColorStop(0.45, hex); g.addColorStop(1, mix(hex, -0.48)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
    /* molécules en 3D (Å) : N₂, H₂, NH₃ (pyramide, 107°) */
    var GEO = {N2: [[-0.55, 0, 0, 0.62, "#4f7be0"], [0.55, 0, 0, 0.62, "#4f7be0"]], H2: [[-0.37, 0, 0, 0.42, "#eef1f6"], [0.37, 0, 0, 0.42, "#eef1f6"]], NH3: [[0, 0.2, 0, 0.62, "#4f7be0"]]};
    for (var hh = 0; hh < 3; hh++){ var an = hh * 2.0944; GEO.NH3.push([0.94 * 0.94 * Math.cos(an), 0.2 - 0.94 * 0.38, 0.94 * 0.94 * Math.sin(an), 0.42, "#eef1f6"]); }
    function mol3(ctx, type, x, y, s, ya, pi){
      var at = GEO[type].map(function(q){ var r = C5.rot ? C5.rot([q[0], q[1], q[2]], ya, pi) : [q[0], q[1], q[2]]; return [x + r[0] * s, y - r[1] * s, r[2], q[3] * s, q[4]]; });
      at.sort(function(p, q){ return p[2] - q[2]; }); at.forEach(function(q){ ball(ctx, q[0], q[1], q[3], q[4]); });
    }
    function pathLen(P){ var L = 0; for (var i = 1; i < P.length; i++) L += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return L; }
    function pathAt(P, f){ var L = pathLen(P) * f; for (var i = 1; i < P.length; i++){ var d = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (L <= d){ var t = d ? L / d : 0; return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t]; } L -= d; } return P[P.length - 1]; }
    function pipe(ctx, P, w){ ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.strokeStyle = "#7d8899"; ctx.lineWidth = w + 3; ctx.beginPath(); P.forEach(function(q, i){ i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.strokeStyle = "#dfe5ec"; ctx.lineWidth = w; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = w * 0.25; ctx.stroke(); ctx.restore(); }
    function gauge(ctx, x, y, r, f, txt, cap, col){
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.15)"; ctx.beginPath(); ctx.arc(x + 2, y + 3, r + 3, 0, 6.2832); ctx.fill();
      ctx.fillStyle = lin(ctx, x - r, y - r, x + r, y + r, [[0, "#e9edf2"], [1, "#9aa6b5"]]); ctx.beginPath(); ctx.arc(x, y, r + 3, 0, 6.2832); ctx.fill();
      ctx.fillStyle = "#fbfcfd"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
      var a0 = Math.PI * 0.75, a1 = Math.PI * 2.25;
      ctx.lineWidth = r * 0.16; ctx.strokeStyle = "rgba(36,119,90,.35)"; ctx.beginPath(); ctx.arc(x, y, r * 0.78, a0, a0 + (a1 - a0) * 0.5); ctx.stroke(); ctx.strokeStyle = "rgba(192,50,29,.4)"; ctx.beginPath(); ctx.arc(x, y, r * 0.78, a0 + (a1 - a0) * 0.75, a1); ctx.stroke();
      ctx.strokeStyle = "#51627a"; ctx.lineWidth = 1; for (var t = 0; t <= 10; t++){ var aa = a0 + (a1 - a0) * t / 10; ctx.beginPath(); ctx.moveTo(x + Math.cos(aa) * r * 0.9, y + Math.sin(aa) * r * 0.9); ctx.lineTo(x + Math.cos(aa) * r * (t % 5 ? 0.8 : 0.7), y + Math.sin(aa) * r * (t % 5 ? 0.8 : 0.7)); ctx.stroke(); }
      var an = a0 + (a1 - a0) * Math.max(0, Math.min(1, f)); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - Math.cos(an) * r * 0.15, y - Math.sin(an) * r * 0.15); ctx.lineTo(x + Math.cos(an) * r * 0.82, y + Math.sin(an) * r * 0.82); ctx.stroke();
      ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(x, y, r * 0.1, 0, 6.2832); ctx.fill();
      ctx.font = "700 " + Math.round(Math.max(9, r * 0.32)) + "px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = col; ctx.fillText(txt, x, y + r * 0.48);
      ctx.restore();
      S.draw.text(sc, cap, x, y + r + 13, {size: 10.5, color: pal.ink, weight: 800, halo: true});
    }
    sc.pointer(function(type, p){
      if (type === "down"){ dial = null; ["P", "T"].forEach(function(kd){ var d = G[kd]; if (d && Math.hypot(p.x - d.x, p.y - d.y) < d.r + 10) dial = kd; }); }
      if ((type === "down" || type === "drag") && dial){ var d = G[dial], an = Math.atan2(p.y - d.y, p.x - d.x), a0 = Math.PI * 0.75; var rel = an - a0; while (rel < -0.5) rel += 2 * Math.PI; var f = Math.max(0, Math.min(1, rel / (Math.PI * 1.5)));
        if (dial === "P") P.set(Math.round(1 + f * 399)); else T.set(Math.round((300 + f * 400) / 5) * 5); k.redraw(); }
      if (type === "up") dial = null;
    });
    k.loop(function(dt, t){ tm = t;
      var rt = rate(T.value), v = Math.max(0, Math.min(0.9, 0.35 * (1 + 0.35 * Math.log(Math.max(rt, 1e-12)) / Math.LN10)));
      G.v = v; Object.keys(TOK).forEach(function(kk){ TOK[kk].forEach(function(q){ q.s = (q.s + v * dt * 120 / Math.max(60, q.L || 100)) % 1; }); });
      var ag = 0.5 * Math.sqrt((T.value + 273) / 723);
      INS.forEach(function(m){ m.x += m.vx * ag * dt; m.y += m.vy * ag * dt; if (m.x < 0 || m.x > 1) m.vx = -m.vx; if (m.y < 0 || m.y > 1) m.vy = -m.vy; m.x = Math.max(0, Math.min(1, m.x)); m.y = Math.max(0, Math.min(1, m.y)); m.a += dt * ag * 3; });
      made = (made + v * dt * 0.025 * Math.max(0.05, frac(T.value, P.value))) % 1;
      k.redraw();
    }).play();
    function tokens(key, n, mixer){ if (!TOK[key]){ TOK[key] = []; for (var i = 0; i < n; i++) TOK[key].push({s: i / n + rnd() * 0.04, u: rnd(), a: rnd() * 6, L: 100}); } TOK[key].forEach(function(q){ q.type = mixer(q.u); }); return TOK[key]; }
    function drawScene(x, f){
      var ctx = sc.ctx, W = sc.W, H = sc.H, u = Math.min(W / 540, H / 345), phn = W < 460, tC = T.value, Pv = P.value;
      sc.clear();
      ctx.fillStyle = lin(ctx, 0, 0, 0, H, [[0, "#dfeaf6"], [0.85, "#f4f7fb"], [0.851, "#c9d1dc"], [1, "#b5bfcc"]]); ctx.fillRect(0, 0, W, H);
      var yG = H * 0.85;
      ctx.fillStyle = "rgba(120,135,160,.18)"; [[0.05, 0.42, 0.08], [0.14, 0.5, 0.06], [0.9, 0.38, 0.07]].forEach(function(q){ ctx.fillRect(W * q[0], H * q[1], W * q[2], yG - H * q[1]); });
      var xN = W * (phn ? 0.11 : 0.1), yN = H * 0.3, yH2 = H * 0.66, tw = W * (phn ? 0.17 : 0.14), th = H * 0.13;
      var xc = W * 0.3, yc = H * 0.58, cw = W * 0.1, ch = H * 0.16, xr = W * 0.52, rw = W * (phn ? 0.2 : 0.17), rt0 = H * 0.13, rb = yG - 4, xd = W * 0.74, xt = W * (phn ? 0.89 : 0.9), yt = H * 0.72;
      /* conduites */
      var pN = [[xN + tw / 2, yN], [W * 0.21, yN], [W * 0.21, yc], [xc - cw / 2, yc]], pH = [[xN + tw / 2, yH2], [W * 0.21, yH2], [W * 0.21, yc], [xc - cw / 2, yc]];
      var pIn = [[xc + cw / 2, yc], [xr - rw / 2, yc]], pOut = [[xr + rw / 2, H * 0.3], [xd, H * 0.3], [xd, H * 0.36]], pLiq = [[xd, H * 0.74], [xd, yt], [xt - W * 0.05, yt]], pRec = [[xd, H * 0.36], [xd, H * 0.06], [xc, H * 0.06], [xc, yc - ch / 2]];
      [pRec, pN, pH, pIn, pOut, pLiq].forEach(function(q){ pipe(ctx, q, Math.max(6, 9 * u)); });
      /* molécules dans les conduites */
      var fr = f, ms = 5.2 * u;
      function flow(key, Pth, n, mixer){ var L = pathLen(Pth), arr = tokens(key, n, mixer); arr.forEach(function(q){ q.L = L; var pt = pathAt(Pth, q.s); mol3(ctx, q.type, pt[0], pt[1], ms, q.a + tm * 0.8, 0.4); }); }
      var ny = Math.max(0, Math.min(1, (2 * x) / (4 - 2 * x)));
      flow("N", pN, 4, function(){ return "N2"; }); flow("H", pH, 6, function(){ return "H2"; });
      flow("in", pIn, 4, function(r){ return r < 0.25 ? "N2" : "H2"; });
      flow("out", pOut, 4, function(r){ return r < ny ? "NH3" : r < ny + (1 - ny) * 0.25 ? "N2" : "H2"; });
      flow("rec", pRec, 7, function(r){ return r < 0.25 ? "N2" : "H2"; }); flow("liq", pLiq, 3, function(){ return "NH3"; });
      /* réservoirs */
      [[yN, "N₂", "azote (air)", "#4f7be0"], [yH2, "H₂", "hydrogène", "#8a97a8"]].forEach(function(q){
        ctx.save(); ctx.fillStyle = "rgba(15,27,45,.12)"; ctx.beginPath(); ctx.ellipse(xN, q[0] + th / 2 + 5, tw * 0.5, 4, 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = lin(ctx, 0, q[0] - th / 2, 0, q[0] + th / 2, [[0, "#f4f6f9"], [0.4, "#ffffff"], [1, "#a9b4c2"]]); S.draw.rrect(sc, xN - tw / 2, q[0] - th / 2, tw, th, th / 2); ctx.fill(); ctx.strokeStyle = "#8a97a8"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = q[3]; ctx.fillRect(xN - tw * 0.32, q[0] - th * 0.12, tw * 0.64, th * 0.24); ctx.fillStyle = "#6b7787"; ctx.fillRect(xN - tw * 0.3, q[0] + th / 2, 4, 6); ctx.fillRect(xN + tw * 0.3 - 4, q[0] + th / 2, 4, 6); ctx.restore();
        S.draw.text(sc, q[1], xN, q[0], {size: Math.max(11, 13 * u), color: "#fff", weight: 800}); S.draw.text(sc, q[2], xN, q[0] - th / 2 - 9, {size: 10.5, color: pal.grey, halo: true});
      });
      /* compresseur */
      ctx.save(); ctx.fillStyle = lin(ctx, xc - cw / 2, 0, xc + cw / 2, 0, [[0, "#5b6678"], [0.5, "#8994a6"], [1, "#475264"]]); S.draw.rrect(sc, xc - cw / 2, yc - ch / 2, cw, ch, 6); ctx.fill();
      var fr2 = Math.min(cw, ch) * 0.34; ctx.translate(xc, yc); ctx.rotate(tm * (1 + Pv / 60)); ctx.fillStyle = "#dfe5ec"; for (var bl = 0; bl < 4; bl++){ ctx.rotate(Math.PI / 2); ctx.beginPath(); ctx.ellipse(fr2 * 0.5, 0, fr2 * 0.5, fr2 * 0.18, 0, 0, 6.2832); ctx.fill(); } ctx.fillStyle = "#2c3a4e"; ctx.beginPath(); ctx.arc(0, 0, fr2 * 0.18, 0, 6.2832); ctx.fill(); ctx.restore();
      S.draw.text(sc, "compresseur", xc, yc + ch / 2 + 10, {size: 10.5, color: pal.grey, halo: true});
      /* réacteur : cuve d'acier, hublot sur le lit de catalyseur */
      var hot = (tC - 300) / 400;
      S.draw.glow(sc, xr, (rt0 + rb) / 2, rw * 1.6, "#ff7a2a", 0.12 + 0.3 * hot);
      ctx.save(); ctx.fillStyle = lin(ctx, xr - rw / 2, 0, xr + rw / 2, 0, [[0, "#6e7a8b"], [0.35, "#d9dfe7"], [0.6, "#aab4c1"], [1, "#5d6878"]]);
      S.draw.rrect(sc, xr - rw / 2, rt0, rw, rb - rt0, rw * 0.45); ctx.fill(); ctx.strokeStyle = "#4a5568"; ctx.lineWidth = 1; ctx.stroke();
      ctx.strokeStyle = "rgba(60,70,85,.45)"; ctx.lineWidth = 2; [0.08, 0.92].forEach(function(q){ var yy = rt0 + (rb - rt0) * q; ctx.beginPath(); ctx.moveTo(xr - rw / 2 + 2, yy); ctx.lineTo(xr + rw / 2 - 2, yy); ctx.stroke(); });
      var wx = xr - rw * 0.36, wy = rt0 + (rb - rt0) * 0.15, ww = rw * 0.72, wh = (rb - rt0) * 0.5;
      ctx.fillStyle = "#3a4558"; S.draw.rrect(sc, wx - 4, wy - 4, ww + 8, wh + 8, 10); ctx.fill();
      ctx.save(); S.draw.rrect(sc, wx, wy, ww, wh, 8); ctx.clip();
      ctx.fillStyle = lin(ctx, 0, wy, 0, wy + wh, [[0, "rgb(" + Math.round(255) + "," + Math.round(235 - 60 * hot) + "," + Math.round(205 - 120 * hot) + ")"], [1, "rgb(" + Math.round(250) + "," + Math.round(200 - 80 * hot) + "," + Math.round(150 - 110 * hot) + ")"]]); ctx.fillRect(wx, wy, ww, wh);
      for (var lb = 0; lb < 3; lb++){ var ly = wy + wh * (0.3 + lb * 0.3); ctx.fillStyle = "rgba(70,78,92,.55)"; for (var pp = 0; pp < 9; pp++){ ctx.beginPath(); ctx.arc(wx + 4 + pp * (ww - 8) / 8, ly + (pp % 2) * 2, 3.2 * u, 0, 6.2832); ctx.fill(); } }
      var nT = INS.length, nN2 = Math.round(nT * (1 - x) / (4 - 2 * x)), nNH3 = Math.round(nT * 2 * x / (4 - 2 * x)), ms2 = 6.6 * u;
      INS.forEach(function(m, i){ var ty = i < nNH3 ? "NH3" : i < nNH3 + nN2 ? "N2" : "H2"; mol3(ctx, ty, wx + 10 + m.x * (ww - 20), wy + 10 + m.y * (wh - 20), ms2, m.a, m.b); });
      ctx.restore();
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(wx + 6, wy + 10); ctx.lineTo(wx + 6, wy + wh * 0.45); ctx.stroke();
      ctx.restore();
      S.draw.text(sc, "réacteur (catalyseur au fer)", xr, rb + 9, {size: 10.5, color: pal.grey, halo: true});
      /* condenseur et cuve d'ammoniac liquide */
      ctx.save(); var dw = W * 0.07, dt0 = H * 0.36, db = H * 0.74;
      ctx.fillStyle = lin(ctx, xd - dw / 2, 0, xd + dw / 2, 0, [[0, "#8fb4d8"], [0.5, "#e6f1fb"], [1, "#7fa6cc"]]); S.draw.rrect(sc, xd - dw / 2, dt0, dw, db - dt0, 8); ctx.fill(); ctx.strokeStyle = "#5c7fa3"; ctx.lineWidth = 1; ctx.stroke();
      ctx.strokeStyle = "#2f7fd1"; ctx.lineWidth = 2; ctx.beginPath(); for (var cz = 0; cz <= 40; cz++){ var yy2 = dt0 + 8 + cz / 40 * (db - dt0 - 16), xx2 = xd + Math.sin(cz * 0.8 + tm * 2) * dw * 0.3; cz ? ctx.lineTo(xx2, yy2) : ctx.moveTo(xx2, yy2); } ctx.stroke(); ctx.restore();
      S.draw.text(sc, phn ? "condenseur" : "condenseur (froid)", xd, db + 10, {size: 10.5, color: pal.grey, halo: true});
      var tkw = W * 0.1, tkh = H * 0.24, lvl = 0.25 + 0.6 * made;
      ctx.save(); ctx.fillStyle = "rgba(230,240,250,.6)"; S.draw.rrect(sc, xt - tkw / 2, yt - tkh * 0.35, tkw, tkh, 8); ctx.fill(); ctx.save(); S.draw.rrect(sc, xt - tkw / 2, yt - tkh * 0.35, tkw, tkh, 8); ctx.clip();
      ctx.fillStyle = "rgba(122,170,232,.75)"; ctx.fillRect(xt - tkw / 2, yt - tkh * 0.35 + tkh * (1 - lvl), tkw, tkh * lvl); ctx.restore(); ctx.strokeStyle = "#51627a"; ctx.lineWidth = 1.6; S.draw.rrect(sc, xt - tkw / 2, yt - tkh * 0.35, tkw, tkh, 8); ctx.stroke(); ctx.restore();
      S.draw.text(sc, "NH₃ liquide", xt, yt + tkh * 0.65 + 9, {size: 10.5, color: pal.ink, weight: 800, halo: true});
      S.draw.text(sc, phn ? "recyclage N₂ + H₂" : "recyclage de N₂ + H₂ non convertis", (xc + xr) / 2, H * 0.06 + 14, {size: 10.5, color: pal.grey, halo: true});
      /* cadrans (on les tourne à la souris) et rendement */
      var gr = Math.max(19, 27 * u);
      G.P = {x: xc, y: H * 0.3, r: gr}; G.T = {x: xr, y: rt0 + (rb - rt0) * 0.79, r: Math.min(gr, rw * 0.3)};
      gauge(ctx, G.P.x, G.P.y, gr, (Pv - 1) / 399, Pv + " bar", "PRESSION", pal.acc);
      gauge(ctx, G.T.x, G.T.y, G.T.r, (tC - 300) / 400, tC + " °C", "TEMPÉRATURE", pal.red);
      var dW = Math.max(92, 118 * u); S.draw.display(sc, S.fmt(100 * f, 1) + " %", W - dW / 2 - 10, H * 0.15, {w: dW, h: Math.max(34, 40 * u), caption: "NH₃ À L'ÉQUILIBRE", size: Math.round(Math.max(14, 18 * u)), screen: f >= 0.3 ? "#dff3e6" : "#e8f3ec", color: f >= 0.3 ? pal.green : "#13233a"});
      if (G.v < 0.02) S.draw.label(sc, "réaction quasi à l'arrêt : trop lent", xr, H * 0.94, {color: pal.red, size: 12});
      else S.draw.text(sc, "tourne les cadrans · débit ∝ vitesse de réaction", W / 2, H * 0.95, {size: 10.5, color: pal.ink, halo: true});
    }
    var ax0 = null;
    c.pointer(function(type, p){ if ((type === "down" || type === "drag") && ax0){ T.set(Math.max(300, Math.min(700, Math.round(ax0.ix(p.x) / 5) * 5))); P.set(Math.max(1, Math.min(400, Math.round(ax0.iy(p.y))))); k.redraw(); } });
    k.draw(function(){
      c.clear();
      var ax = S.draw.axes(c, {x0: 300, x1: 700, y0: 1, y1: 400, xl: "T (°C)", stepX: 50, stepY: 50, grid: false, l: 48, t: 20}); ax0 = ax;
      c.ctx.drawImage(heat(ax), ax.L, ax.T);
      ax = S.draw.axes(c, {x0: 300, x1: 700, y0: 1, y1: 400, xl: "T (°C)", stepX: 50, stepY: 50, grid: false, l: 48, t: 20});
      S.draw.text(c, "P (bar) · plus foncé = plus de NH₃ à l'équilibre", 50, 10, {size: 12, align: "left", color: pal.grey});
      /* limites du défi : vitesse ≥ 0,2 (avec catalyseur), P ≤ 250 */
      var tmin = 300; for (var t = 300; t <= 700; t++){ if (rate(t) >= 0.2){ tmin = t; break; } }
      c.ctx.save(); c.ctx.strokeStyle = pal.green; c.ctx.lineWidth = 2; c.ctx.setLineDash([6, 4]);
      c.ctx.beginPath(); c.ctx.moveTo(ax.X(tmin), ax.T); c.ctx.lineTo(ax.X(tmin), ax.B); c.ctx.moveTo(ax.L, ax.Y(250)); c.ctx.lineTo(ax.R, ax.Y(250)); c.ctx.stroke(); c.ctx.restore();
      S.draw.text(c, cat.value ? "vitesse ≥ 0,2 →" : "(sans catalyseur : trop lent partout)", ax.X(tmin) + 4, ax.B - 12, {size: 12, color: pal.green, align: "left"}); S.draw.text(c, "P ≤ 250 bar ↓", ax.R - 4, ax.Y(250) + 12, {size: 12, color: pal.green, align: "right"});
      S.draw.dot(c, ax.X(T.value), ax.Y(P.value), 8, pal.red); c.ctx.strokeStyle = "#fff"; c.ctx.lineWidth = 2; c.ctx.beginPath(); c.ctx.arc(ax.X(T.value), ax.Y(P.value), 8, 0, 6.3); c.ctx.stroke();
      var x = yv(T.value, P.value), f = 2 * x / (4 - 2 * x), rt = rate(T.value);
      drawScene(x, f);
      ro.set(0, S.fmt(100 * f, 1) + " %"); ro.set(1, S.fmt(100 * x, 1) + " %"); ro.set(2, rt < 0.001 && !cat.value ? "≈ 0 (pas de catalyseur)" : S.sci(rt, 2)); ro.set(3, S.fmt(P.value / 200, 2) + " (200 bar = 1)");
      var win = f >= 0.30 && rt >= 0.2 && P.value <= 250;
      ro.set(4, win ? "réussi" : "à chercher");
      nt.set(win ? "Défi réussi : " + S.fmt(100 * f, 1) + " % de NH₃ avec une vitesse de " + S.sci(rt, 2) + " et " + P.value + " bar." : "Défi : NH₃ ≥ 30 %, vitesse ≥ 0,2, P ≤ 250 bar. Indice : plus froid = meilleur rendement mais plus lent ; la pression coûte cher.", win ? "ok" : "");
    });
  }
});

SFA.sim({
  id: "c5-c09-gaz-dissous", ch: "c09", tag: "Pour aller plus loin",
  titre: "Boisson gazeuse et plongeur : le gaz dissous suit la pression",
  resume: "Loi de Henry : plus la pression est grande, plus de gaz est dissous. On ouvre, on remonte : il sort.",
  but: "Boisson : règle T et la pression, ouvre la bouteille et regarde le CO₂ s'échapper. Plongeur : choisis la profondeur de séjour puis fais remonter : combien de gaz dissous en excès ?",
  aRetenir: "CO₂(g) ⇌ CO₂(aq) : à l'équilibre, la quantité de gaz dissous est proportionnelle à la pression partielle (loi de Henry : c = k_H·p). Ouvrir la bouteille fait chuter la pression : l'équilibre se déplace vers le gaz, le CO₂ sort. Un liquide chaud dissout moins de gaz qu'un liquide froid. Même principe pour l'azote du plongeur.",
  piege: "Pression et température n'agissent pas dans le même sens sur la solubilité d'un gaz : plus P ↑, plus de gaz dissous ; plus T ↑, MOINS de gaz dissous. Le dégazage n'est pas instantané (l'équilibre est atteint lentement). Pour le plongeur, le modèle suppose des tissus saturés (séjour long) ; en pratique ils ne le sont pas toujours, d'où l'importance des paliers de décompression.",
  build: function(k, S){
    var pal = S.draw.palette, KH20 = 0.034;   /* mol/(L·atm) à 25 °C */
    var c = k.canvas(330), g = k.canvas(160);
    var mode = k.seg("Situation", [["b", "Boisson gazeuse"], ["d", "Plongeur"]], "b");
    var T = k.slider("Température du liquide", 2, 30, 1, 8, "°C");
    var P = k.slider("Pression de CO₂ dans la bouteille", 1, 5, 0.1, 3, "atm");
    var open = k.toggle("Bouteille ouverte", false);
    var D = k.slider("Profondeur du séjour", 10, 60, 5, 40, "m"), d = k.slider("Profondeur actuelle", 0, 60, 1, 40, "m");
    var tm = 0, cNow = null, tOpen = 0, lastOpen = false;
    function kH(t){ return KH20 * Math.exp(2400 * (1 / (t + 273) - 1 / 298)); }
    var lp = k.loop(function(dt, t){ tm = t; k.redraw(); }); lp.play();
    var ro = k.readouts(["Grandeur", "Grandeur", "Grandeur", "Grandeur"]);
    var nt = k.note("", "");
    var rows = ro, labs = k.ctrl.querySelectorAll(".ro small");
    c.pointer(function(type, p){ if (mode.value === "d" && (type === "down" || type === "drag")){ d.set(Math.max(0, Math.min(60, Math.round((p.y - 24) / (280 / 60))))); k.redraw(); } });
    k.draw(function(){
      c.clear(); g.clear(); var ctx = c.ctx, M = mode.value;
      var L = M === "b" ? ["Constante de Henry k_H", "CO₂ dissous", "Masse de CO₂ par litre", "Gaz libérable"] : ["Pression au fond", "N₂ dissous au fond", "Excès à cette profondeur", "Volume de gaz libérable"];
      for (var q = 0; q < 4; q++) labs[q].textContent = L[q];
      for (q = 1; q <= 5; q++) k.ctrl.children[q].style.display = ((q <= 3) === (M === "b")) ? "" : "none";
      if (M === "b"){
        var cEq = kH(T.value) * P.value, cOut = kH(T.value) * 0.0004;
        if (open.value !== lastOpen){ lastOpen = open.value; tOpen = tm; }
        var tau = 8 * Math.exp(-(T.value - 20) / 20);   /* minutes de simulation ÷ 10 pour l'animation */
        var cShow = open.value ? cOut + (cEq - cOut) * Math.exp(-(tm - tOpen) / 5) : cEq;
        var bx = c.W / 2 - 56, byy = 62, bw2 = 112, bh2 = 214, lvl = byy + 34;
        C5.bench(c, byy + bh2 + 2);
        var bp = function(){ ctx.beginPath(); ctx.moveTo(bx, byy + 44); ctx.quadraticCurveTo(bx, byy + 22, bx + 34, byy + 14); ctx.lineTo(bx + 34, byy - 22); ctx.lineTo(bx + bw2 - 34, byy - 22); ctx.lineTo(bx + bw2 - 34, byy + 14); ctx.quadraticCurveTo(bx + bw2, byy + 22, bx + bw2, byy + 44); ctx.lineTo(bx + bw2, byy + bh2 - 12); ctx.quadraticCurveTo(bx + bw2, byy + bh2, bx + bw2 - 14, byy + bh2); ctx.lineTo(bx + 14, byy + bh2); ctx.quadraticCurveTo(bx, byy + bh2, bx, byy + bh2 - 12); ctx.closePath(); };
        ctx.save(); bp(); ctx.fillStyle = "rgba(225,238,250,.45)"; ctx.fill(); ctx.clip();
        var lg = ctx.createLinearGradient(0, lvl, 0, byy + bh2); lg.addColorStop(0, "#f8d78c"); lg.addColorStop(1, "#d99a2b"); ctx.fillStyle = lg; ctx.fillRect(bx, lvl, bw2, byy + bh2 - lvl);
        ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(bx, lvl, bw2, 2);
        var nb = Math.round(46 * cShow / (kH(2) * 5));
        for (var i = 0; i < nb; i++){ var ph = (tm * (0.35 + (i % 4) * 0.12) + i * 0.173) % 1, bxp = bx + 10 + ((i * 0.618) % 1) * (bw2 - 20) + Math.sin(ph * 8 + i) * 2, byp = byy + bh2 - 10 - ph * (byy + bh2 - 10 - lvl), br = 1.8 + (i % 3) * 1.2; ctx.beginPath(); ctx.arc(bxp, byp, br, 0, 6.3); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill(); ctx.strokeStyle = "rgba(160,100,20,.5)"; ctx.lineWidth = 0.8; ctx.stroke(); }
        if (open.value) for (var f = 0; f < 14; f++){ ctx.beginPath(); ctx.arc(bx + 10 + f * 7.5, lvl - 1 + Math.sin(tm * 4 + f) * 1.5, 4.5 + (f % 3), 0, 6.3); ctx.fillStyle = "rgba(255,255,255," + Math.min(0.95, 0.2 + (cShow - cOut) / (cEq + 1e-9)) + ")"; ctx.fill(); }
        ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(bx + 10, byy + 60); ctx.lineTo(bx + 10, byy + bh2 - 24); ctx.stroke();
        ctx.restore(); ctx.save(); bp(); ctx.strokeStyle = "#51627a"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore();
        if (!open.value){ ctx.fillStyle = pal.red; S.draw.rrect(c, bx + 30, byy - 32, bw2 - 60, 12, 4); ctx.fill(); }
        else for (var pf = 0; pf < 5; pf++){ var u = (tm * 0.7 + pf * 0.2) % 1; ctx.globalAlpha = (1 - u) * Math.min(1, (cShow - cOut) / (cEq * 0.3 + 1e-9)); S.draw.text(c, "CO₂", bx + bw2 / 2 + Math.sin(pf * 2.3 + tm) * 16, byy - 30 - u * 34, {size: 12, color: pal.grey}); ctx.globalAlpha = 1; }
        S.draw.display(c, open.value ? "≈ 0,0004 atm" : S.fmt(P.value, 1) + " atm", c.W - 54, byy + 8, {w: 92, h: 46, caption: "p(CO₂) au-dessus", size: 15});
        S.draw.text(c, open.value ? "ouverte : p(CO₂) = 0,0004 atm" : "fermée : p(CO₂) = " + S.fmt(P.value, 1) + " atm", c.W / 2, 14, {size: 12});
        S.draw.text(c, "liquide à " + T.value + " °C", c.W / 2, byy + bh2 + 16, {size: 12, color: pal.grey});
        var ax = S.draw.axes(g, {x0: 0, x1: 6, y0: 0, y1: 0.4, xl: "p(CO₂) (atm)", stepX: 1, stepY: 0.1, l: 48, t: 22});
        S.draw.text(g, "CO₂ dissous (mol/L) à l'équilibre", 52, 10, {size: 12, align: "left", color: pal.grey});
        S.draw.fn(g, ax, function(p){ return kH(T.value) * p; }, pal.acc, 2.6); S.draw.fn(g, ax, function(p){ return kH(4) * p; }, pal.grey, 1.6, [5, 4]); S.draw.text(g, "pointillés : à 4 °C", ax.X(5.9), ax.Y(kH(4) * 5.9) + 14, {size: 12, color: pal.grey, align: "right"});
        S.draw.dot(g, ax.X(open.value ? 0.0004 : P.value), ax.Y(open.value ? cOut : cEq), 7, pal.red);
        rows.set(0, S.fmt(kH(T.value), 4) + " mol/(L·atm)"); rows.set(1, S.fmt(cShow, 4) + " mol/L"); rows.set(2, S.fmt(cShow * 44, 2) + " g/L");
        rows.set(3, S.fmt(Math.max(0, cShow - cOut) * 24, 2) + " L de gaz par L de boisson");
        nt.set(open.value ? "Ouverte : la pression chute, le CO₂ dissous (" + S.fmt(cEq, 3) + " mol/L) retourne vers le gaz : la quantité dissoute décroît vers " + S.fmt(cOut, 5) + " mol/L (la boisson devient plate)." : "À " + T.value + " °C : k_H = " + S.fmt(kH(T.value), 4) + " ; plus chaud ⇒ k_H plus petit ⇒ moins de CO₂ dissous (d'où la mousse d'une boisson tiède).", open.value ? "" : "");
      } else {
        var kN = 5.2e-4, Pd = 1 + D.value / 10, dd = Math.min(d.value, D.value), Pa = 1 + dd / 10, excess = kN * 0.79 * (Pd - Pa), vol = excess * 25 * 1000;
        var t0 = 24, hh = 280, sc2 = hh / 60, dyy = t0 + dd * sc2, dx = c.W / 2 + 20;
        var sea = ctx.createLinearGradient(0, t0, 0, t0 + hh); sea.addColorStop(0, "#c6ecfb"); sea.addColorStop(1, "#1d4a82"); ctx.fillStyle = sea; ctx.fillRect(10, t0, c.W - 20, hh);
        ctx.fillStyle = "#e9f6fc"; ctx.fillRect(10, t0 - 10, c.W - 20, 10); S.draw.line(c, 10, t0, c.W - 10, t0, "#ffffff", 2);
        for (var dm0 = 0; dm0 <= 60; dm0 += 10){ var yy = t0 + dm0 * sc2; S.draw.line(c, 10, yy, 26, yy, "rgba(255,255,255,.8)", 1.4); S.draw.text(c, dm0 + " m", 30, yy - (dm0 === 0 ? -8 : 0), {size: 11, color: dm0 > 30 ? "#e6f1fb" : "#33506f", align: "left"}); }
        var yD = t0 + D.value * sc2; S.draw.line(c, 70, yD, c.W - 14, yD, "rgba(255,230,120,.9)", 1.6, [6, 4]); S.draw.text(c, "séjour : " + D.value + " m", c.W - 16, yD - 9, {size: 11.5, color: "#ffe27a", align: "right"});
        /* plongeur : bouteille, corps, palmes, masque */
        ctx.save(); ctx.translate(dx, dyy);
        ctx.fillStyle = "#e8c630"; S.draw.rrect(c, -18, -12, 11, 28, 5); ctx.fill();
        ctx.fillStyle = "#1c2433"; ctx.beginPath(); ctx.ellipse(0, 4, 16, 10, 0, 0, 6.3); ctx.fill(); ctx.fillStyle = "#2a3d63"; ctx.beginPath(); ctx.ellipse(-2, 5, 12, 7, 0, 0, 6.3); ctx.fill();
        ctx.fillStyle = "#f3c99b"; ctx.beginPath(); ctx.arc(16, -2, 7, 0, 6.3); ctx.fill(); ctx.fillStyle = "#8fd3e0"; ctx.fillRect(18, -6, 6, 6);
        ctx.strokeStyle = "#1c2433"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-14, 8); ctx.lineTo(-30, 14); ctx.stroke(); ctx.fillStyle = "#1c2433"; ctx.beginPath(); ctx.moveTo(-30, 14); ctx.lineTo(-40, 8); ctx.lineTo(-40, 22); ctx.closePath(); ctx.fill();
        ctx.restore();
        var nb2 = Math.round(Math.min(34, vol / 1.6 + 3));
        for (var j = 0; j < nb2; j++){ var ph2 = (tm * (0.4 + (j % 4) * 0.12) + j * 0.21) % 1, by2 = dyy - 12 - ph2 * Math.min(dyy - t0 - 6, 130); if (by2 < t0) continue; ctx.beginPath(); ctx.arc(dx + 14 + Math.sin(ph2 * 9 + j) * 6, by2, 1.8 + (j % 3) * 1.2, 0, 6.3); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 0.8; ctx.stroke(); }
        S.draw.display(c, dd + " m", c.W - 58, t0 + 36, {w: 92, h: 42, caption: "profondeur", size: 16});
        S.draw.text(c, "glisse le plongeur vers le haut ou le bas", c.W / 2, t0 + hh + 14, {size: 12, color: pal.grey});
        var ax2 = S.draw.axes(g, {x0: 0, x1: 60, y0: 0, y1: Math.max(60, kN * 0.79 * 6 * 25 * 1000 + 5), xl: "profondeur actuelle (m)", stepX: 10, l: 48, t: 22});
        S.draw.text(g, "gaz libérable (mL de N₂ par L de tissu)", 52, 10, {size: 12, align: "left", color: pal.grey});
        S.draw.fn(g, ax2, function(x){ return x > D.value ? 0 : kN * 0.79 * (Pd - (1 + x / 10)) * 25 * 1000; }, pal.red, 2.6); S.draw.dot(g, ax2.X(dd), ax2.Y(vol), 7, pal.ink);
        rows.set(0, S.fmt(Pd, 1) + " atm à " + D.value + " m"); rows.set(1, S.fmt(kN * 0.79 * Pd * 1000, 2) + " mmol/L de N₂ dissous"); rows.set(2, S.fmt(excess * 1000, 2) + " mmol/L en excès");
        rows.set(3, S.fmt(vol, 0) + " mL de gaz par L de tissu");
        nt.set(dd >= D.value ? "Au fond, tout est en équilibre : rien n'est en excès." : "En remontant, la pression baisse mais l'azote reste dissous : il est en excès et peut former des bulles. Remonte par paliers (lentement) pour le laisser s'échapper par les poumons.", dd >= D.value ? "ok" : "warn");
      }
    });
  }
});
