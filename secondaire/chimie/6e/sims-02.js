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
/* Chapitre 2 · Estérification, hydrolyse et saponification */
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
/* MOL3 : molécules en boules et bâtons, 3D faite à la main sur un canevas 2D (lot refonte-chim-k, 13/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.MOL3 = window.MOL3 || (function(){
  var M = {};
  M.COL = {C:"#3b4452", H:"#eef1f5", O:"#d63a2f", N:"#2f5fd0", Cl:"#2fa84f", F:"#7cc95a", Na:"#8a5cd6", S:"#d9b92b"};
  M.NCOL = {C:"#7d889a", H:"#e9edf3", O:"#ff6b5e", N:"#6f9bff", Cl:"#4fd07a", F:"#9be27c", Na:"#b69cff", S:"#f0d45a"};   /* teintes du mode studio */
  M.RAD = {C:0.38, H:0.24, O:0.40, N:0.38, Cl:0.56, F:0.36, Na:0.5, S:0.5};
  M.add = function(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; };
  M.sub = function(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
  M.mul = function(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; };
  M.dot = function(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  M.cross = function(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  M.len = function(a){ return Math.sqrt(M.dot(a, a)); };
  M.nrm = function(a){ var l = M.len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  M.lerp = function(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; };
  /* rotation de la vue : a autour de l'axe vertical, b autour de l'axe horizontal ; perspective légère */
  M.rot = function(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; };
  M.proj = function(p, v, sc, cx, cy){ var r = M.rot(p, v.a, v.b), s = 1 / (1 - r[2] * 0.04); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; };
  function shade(h, f){ var n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255]; return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; }
  M.shade = shade;
  /* atomes {el, p:[x,y,z], hl (couleur d'anneau), a (opacité), r (rayon imposé, Å)} ; liaisons {i, j, o (ordre), a} ; o : {sc, cx, cy, night, bond} */
  M.draw = function(ctx, atoms, bonds, v, o){
    var sc = o.sc, pr = atoms.map(function(at){ return M.proj(at.p, v, sc, o.cx, o.cy); }), items = [], night = !!o.night, BC = night ? "#8a97aa" : (o.bond || "#7d8796");
    bonds.forEach(function(b){
      var p = pr[b.i], q = pr[b.j]; if (!p || !q) return;
      items.push({z:Math.min(p.z, q.z) - 0.05, f:function(){
        var dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l, w = Math.max(2, sc * 0.11), offs = b.o === 2 ? [-w * 0.85, w * 0.85] : b.o === 3 ? [-w * 1.4, 0, w * 1.4] : [0];
        ctx.save(); ctx.globalAlpha = (b.a == null ? 1 : b.a) * (o.alpha == null ? 1 : o.alpha); ctx.lineCap = "round";
        offs.forEach(function(of){
          var lw = b.o > 1 ? w * 0.62 : w;
          ctx.strokeStyle = night ? "#2a3446" : "rgba(40,48,60,.55)"; ctx.lineWidth = lw + 1.6; ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke();
          ctx.strokeStyle = b.col || BC; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke();
        });
        ctx.restore(); }});
    });
    atoms.forEach(function(at, i){
      var p = pr[i]; at._r = Math.max(at.el === "H" ? 3.2 : 5, (at.r || M.RAD[at.el] || 0.4) * sc * 0.9 * p.s); p.r = at._r;
      items.push({z:p.z, f:function(){
        var r = at._r, col = (night ? M.NCOL : M.COL)[at.el] || at.col || "#888888";
        ctx.save(); ctx.globalAlpha = (at.a == null ? 1 : at.a) * (o.alpha == null ? 1 : o.alpha);
        var g = ctx.createRadialGradient(p.x - r * 0.38, p.y - r * 0.42, r * 0.06, p.x, p.y, r * 1.04);
        g.addColorStop(0, shade(col, 0.7)); g.addColorStop(0.45, col); g.addColorStop(1, shade(col, -0.5));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = night ? "rgba(0,0,0,.35)" : "rgba(20,28,40,.28)"; ctx.lineWidth = 1; ctx.stroke();
        if (at.hl){ ctx.globalAlpha = 1; ctx.strokeStyle = at.hl; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(p.x, p.y, r + 3.5, 0, 6.2832); ctx.stroke(); }
        if (at.lab){ ctx.globalAlpha = 1; ctx.fillStyle = at.el === "H" ? "#1c2533" : "#ffffff"; ctx.font = "800 " + Math.round(Math.max(11, Math.min(15, r * 0.8))) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(at.lab, p.x, p.y + 0.5); }
        ctx.restore(); }});
    });
    items.sort(function(a, b){ return a.z - b.z; }).forEach(function(it){ it.f(); });
    return pr;
  };
  /* rayon englobant (Å) autour de l'origine */
  M.extent = function(atoms){ var r = 0; atoms.forEach(function(at){ r = Math.max(r, M.len(at.p) + (M.RAD[at.el] || 0.4)); }); return r; };
  M.center = function(atoms){ var c = [0, 0, 0], n = 0; atoms.forEach(function(at){ if (at.el !== "H"){ c = M.add(c, at.p); n++; } }); c = M.mul(c, 1 / Math.max(1, n)); atoms.forEach(function(at){ at.p = M.sub(at.p, c); }); return atoms; };
  /* directions tétraédriques : deux liaisons e1, e2 déjà posées → deux directions libres (au-dessus / au-dessous du plan) */
  M.tet2 = function(e1, e2){ var b = M.nrm(M.mul(M.add(e1, e2), -1)), n = M.nrm(M.cross(e1, e2)), h = 54.75 * Math.PI / 180; return [M.add(M.mul(b, Math.cos(h)), M.mul(n, Math.sin(h))), M.add(M.mul(b, Math.cos(h)), M.mul(n, -Math.sin(h)))]; };
  return M;
})();
(function(){
var K = 4;   /* constante d'équilibre d'estérification (alcool primaire), valeur arrondie */
function xeq(a, b, f){
  /* K (a-x)(b-x) = x^2 (1-f)  avec f = fraction de l'eau formée retirée */
  var A = K - (1 - f), B = -K * (a + b), C = K * a * b;
  return (-B - Math.sqrt(B * B - 4 * A * C)) / (2 * A);
}
/* <v8 c6-c02-equilibre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la réaction en formules topologiques, deux flèches où passent les molécules, et les courbes qui s'arrêtent avant la fin */
var M = D.M, H = 620;
SFA.sim({
  id:"c6-c02-equilibre", ch:"c02", tag:"Classique",
  titre:"Estérification : une réaction qui s'arrête à un équilibre",
  resume:"Acide + alcool ⇌ ester + eau : les courbes s'arrêtent à 67 % alors que les deux réactions continuent, parce que Q a rejoint K = 4.",
  but:"Regarde l'ester se former, puis les courbes devenir plates à 67 %. Sur le graphe, glisse le point bleu (acide) ou le point vert (alcool) pour changer les quantités de départ. Ajoute de l'alcool en cours de route : la réaction repart.",
  aRetenir:"L'estérification est limitée (≈ 67 % de rendement avec des quantités égales d'acide et d'alcool primaire) : la réaction inverse, l'hydrolyse, se produit en même temps. À l'équilibre, Q = [ester][eau] / ([acide][alcool]) = K.",
  piege:"Un rendement de 67 % ne veut pas dire que la réaction est « ratée » ou qu'elle s'arrête faute de temps : à l'équilibre, la composition ne change plus parce que les deux réactions se compensent. Un catalyseur (H⁺) accélère, il ne change pas K.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.8, T0 = 0, G = {}, drag = null, KE = 4, FEN = 16;
    var a = k.slider("n(acide) au départ", 0.1, 3, 0.1, 1, "mol", neuf), b = k.slider("n(alcool) au départ", 0.1, 3, 0.1, 1, "mol", neuf);
    var EV = [{u:0, a:1, b:1, x:0}], u = 0, attend = 0;      /* EV : départ, puis ajouts d'alcool ; u = temps de réaction (unités arbitraires) */
    k.button("↺ Relancer la réaction", function(){ demo.stop(); depart(); }, true);
    k.button("+ 0,5 mol d'alcool", function(){ var s = etat(u), n = EV[EV.length - 1]; if (demo.on){ demo.stop(); EV = EV.filter(function(e){ return e.u <= u; }); n = EV[EV.length - 1]; } if (n.b >= 5.999) return; EV.push({u:u, a:n.a, b:Math.min(6, n.b + 0.5), x:s.x}); });
    var demo = D.demo(k, function(){ a.set(1); b.set(1); drive(0); }), ro = k.readouts(["Q = [ester][eau] / ([acide][alcool])", "K", "n(ester)", "Rendement"]), nt = D.note(k);
    function neuf(){ demo.stop(); depart(); } function depart(){ EV = [{u:0, a:+a.value, b:+b.value, x:0}]; u = 0; attend = 0.5; PT = []; }
    /* vitesse directe k(a − x)(b − x), inverse k·x²/K : solution exacte par les deux racines ; k réglé pour que l'équilibre vienne en 5 unités environ */
    function rac(A, B){ var p = 1 - 1 / KE, q = A + B, d = Math.sqrt(q * q - 4 * p * A * B); return [(q - d) / (2 * p), (q + d) / (2 * p), d]; }
    function etat(z){ var e = EV[0], i, r, y, x, kk = 1 / rac(EV[0].a, EV[0].b)[2]; for (i = 1; i < EV.length; i++) if (EV[i].u <= z) e = EV[i]; r = rac(e.a, e.b); y = (e.x - r[0]) / (e.x - r[1]) * Math.exp(-kk * r[2] * Math.max(0, z - e.u)); x = (r[0] - y * r[1]) / (1 - y); return {a:e.a, b:e.b, x:Math.max(0, x), xe:r[0], d:z - e.u}; }
    /* ---- démo ---- */
    function drive(t){ /* après l'ajout d'alcool, tout reste figé 1,5 s : on lit Q = 1 avant que la réaction reparte */
      var z = t < 1 ? 0 : t < 7.6 ? (t - 1) / 1.1 : t < 14.6 ? 6 + (t - 7.6) * 0.4 : t < 16.1 ? 8.8 : t < 21 ? 8.8 + (t - 16.1) * 1.05 : Math.min(16, 13.945 + (t - 21) * 0.35); EV = [{u:0, a:1, b:1, x:0}]; if (t >= 14.6) EV.push({u:8.8, a:1, b:2, x:etat(8.8).x}); u = z; }
    var TI = [[0, "Jusqu'où va la réaction ?"],
      [3.2, [["L'ester", "OR"], [" se forme, puis ça ralentit"]]],
      [7.6, [["Ça s'arrête à "], ["67 %", "RO"]], ["il reste un tiers des réactifs"]],
      [11.2, [["Et pourtant, ça réagit encore"]], ["autant d'ester formé que détruit"]],
      [14.6, [["On ajoute "], ["1 mol d'alcool", "VE"]], ["*Q* tombe à 1 : ça repart"]],
      [18.22, [["Le rendement monte à "], ["85 %", "RO"]]],
      [21.6, [["*Q* est revenu à "], ["*K* = 4", "RO"]], ["le rendement a changé, pas la constante *K*"]]];
    /* ---- gestes : les deux points de départ du graphe ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, m = null; if (!A) return; if (G.ha && Math.hypot(p.x - G.ha[0], p.y - G.ha[1]) < 19) m = "a"; if (G.hb && Math.hypot(p.x - G.hb[0], p.y - G.hb[1]) < Math.min(19, G.ha ? Math.hypot(p.x - G.ha[0], p.y - G.ha[1]) + 0.01 : 19)) m = "b";
      if (type === "move"){ c.cv.style.cursor = m ? "ns-resize" : "default"; return; } if (type === "down" && m){ drag = m; demo.stop(); depart(); G.y1 = G.A.m; }
      if (type === "drag" && drag){ (drag === "a" ? a : b).set(D.clamp(Math.round(A.iy(p.y) * 10) / 10, 0.1, 3)); depart(); } if (type === "up") drag = null; });
    /* ---- molécules qui passent sur les deux flèches, autant que la vitesse de chaque sens ---- */
    var PT = [], ac = [0, 0]; function freq(v, v0){ return v < 1e-4 * v0 ? 0 : 7 * Math.pow(v / v0, 0.6); }
    function passe(dt, s){ var e0 = EV[0], v0 = e0.a * e0.b, v = [(s.a - s.x) * (s.b - s.x), s.x * s.x / KE]; if (!u) v = [0, 0]; v.forEach(function(w, i){ ac[i] += Math.min(7, freq(w, v0)) * dt; while (ac[i] >= 1){ ac[i] -= 1; PT.push({d:i, s:0}); } }); PT.forEach(function(p){ p.s += dt / 1.1; }); PT = PT.filter(function(p){ return p.s < 1; }); }
    /* ---- formules topologiques : l = longueur d'une liaison ---- */
    function dbl(ctx, x0, y0, x1, y1, col){ var e = 2.3; M.line(ctx, [[x0 - e, y0], [x1 - e, y1]], col, 2); M.line(ctx, [[x0 + e, y0], [x1 + e, y1]], col, 2); }
    function topo(ctx, tp, x, y, l, col){ var P = function(i, j){ return [x + i * 0.866 * l, y + j * l]; }, s = l * 0.84, n = function(a0, b0, r0, r1){ var d = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]), ux = (b0[0] - a0[0]) / d, uy = (b0[1] - a0[1]) / d; M.line(ctx, [[a0[0] + ux * r0, a0[1] + uy * r0], [b0[0] - ux * r1, b0[1] - uy * r1]], col, 2.1); }, ro = s * 0.60;
      if (tp === "al"){ n(P(0, -0.1), P(1, 0.4), 0, 0); n(P(1, 0.4), P(2, -0.1), 0, ro); M.T(ctx, "OH", P(2, 0)[0] - s * 0.38, P(2, -0.1)[1], {s:s, c:col}); return; }
      n(P(0, 0.4), P(1, -0.1), 0, 0); dbl(ctx, P(1, 0)[0], P(1, -0.1)[1], P(1, 0)[0], P(1, -1.1)[1] + ro * 1.05, col); M.T(ctx, "O", P(1, 0)[0], P(1, -1.1)[1], {s:s, c:col, a:"center"}); n(P(1, -0.1), P(2, 0.4), 0, ro);
      if (tp === "ac"){ M.T(ctx, "OH", P(2, 0)[0] - s * 0.38, P(2, 0.4)[1], {s:s, c:col}); return; } M.T(ctx, "O", P(2, 0)[0], P(2, 0.4)[1], {s:s, c:col, a:"center"}); n(P(2, 0.4), P(3, -0.1), ro, 0); n(P(3, -0.1), P(4, 0.4), 0, 0); }
    function qn(v){ return v < 0.01 ? D.nz(v, 4) : D.nz(v, 2); } function n3(v){ return v > 0 && v < 0.01 ? D.fx(v, 5) : D.fx(v, 3); }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, s = etat(u), x = s.x, A0 = s.a - x, B0 = s.b - x, Qq = A0 * B0 > 1e-12 ? x * x / (A0 * B0) : 0, mx = Math.min(s.a, s.b), eq = Math.abs(x - s.xe) < 0.0035 * mx, q = eq ? KE : Qq, re = (eq ? s.xe : x) / mx, pc = D.fx(re * 100, 0) + " %";
      M.page(ctx, W, H); if (on) M.head(ctx, W, h[1], h[2], h[0] ? D.u(t, h[0], h[0] + 0.3) : 1); else M.head(ctx, W, eq ? [["Rendement : "], [pc, "RO"]] : x ? [["L'ester", "OR"], [EV.length > 1 ? " se forme à nouveau" : " se forme"]] : "Jusqu'où va la réaction ?", eq ? ["il reste " + qn(s.a - s.xe) + " mol d'acide et " + qn(s.b - s.xe) + " mol d'alcool"] : x ? ["*Q* est plus petit que *K* : la réaction directe l'emporte", "*Q* < *K* : le sens direct l'emporte"] : [D.nz(s.a, 1) + " mol d'acide éthanoïque et " + D.nz(s.b, 1) + " mol d'éthanol", D.nz(s.a, 1) + " mol d'acide, " + D.nz(s.b, 1) + " mol d'alcool"]);
      /* 1. la réaction, avec les quantités du moment */
      var f = Math.min(1.08, (W - 40) / 424), l = 23 * f, yr = 136, xx = (W - 424 * f) / 2, CO = [], sg = 26 * f; function bloc(tp, w, col, nom, n){ if (tp === "eau") M.T(ctx, "H_{2}O", xx + w / 2, yr + l * 0.15, {s:l * 0.96, c:col, a:"center"}); else topo(ctx, tp, xx + 3, yr, l, col); M.T(ctx, nom, xx + w / 2, yr + 36, {s:mob ? 15 : 16.5, st:"i", c:col, a:"center"}); M.T(ctx, n + (mob ? "" : " mol"), xx + w / 2, yr + 58, {s:mob ? 17 : 18, c:col, a:"center"}); CO.push(xx + w / 2); xx += w; }
      function plus(){ M.T(ctx, "+", xx + 12 * f, yr, {s:sg, a:"center"}); xx += 24 * f; } var d2 = function(v){ return D.fx(v, 2); };
      bloc("ac", 68 * f, "BL", "acide", d2(A0)); plus(); bloc("al", 66 * f, "VE", "alcool", d2(B0)); var x0 = xx + 12 * f, lg = 72 * f; xx += 96 * f; bloc("es", 88 * f, "OR", "ester", d2(x)); plus(); bloc("eau", 52 * f, "OR", "eau", d2(x));
      var v0 = EV[0].a * EV[0].b, w1 = u ? Math.pow(Math.min(1.4, A0 * B0 / v0), 0.5) : 0, w2 = u ? Math.pow(Math.min(1.4, x * x / KE / v0), 0.5) : 0; M.fl(ctx, x0, yr - 8, x0 + lg, yr - 8, "EN", 1.5 + 1.6 * w1, 9 + 4 * w1); M.fl(ctx, x0 + lg, yr + 8, x0, yr + 8, "EN", 1.5 + 1.6 * w2, 9 + 4 * w2);
      PT.forEach(function(p){ var z = p.d ? x0 + lg - p.s * lg : x0 + p.s * lg; ctx.save(); ctx.globalAlpha *= Math.min(1, 5 * p.s, 5 * (1 - p.s)); D.raw(ctx, function(){ D.disc(ctx, z, yr + (p.d ? 8 : -8), mob ? 4 : 5, M.col(ctx, p.d ? "BL" : "OR")); }); ctx.restore(); });
      /* sous les flèches : le sens qui l'emporte tant que Q < K, puis l'égalité à l'équilibre seulement */
      if (u > 0){ M.line(ctx, [[x0 + lg / 2, yr + 20], [x0 + lg / 2, yr + 70]], "GR", 1.2); M.T(ctx, eq ? "autant dans les 2 sens" : "plus vite vers la droite", x0 + lg / 2, yr + 83, {s:mob ? 18 : 20, st:"i", a:"center", c:eq ? "EN" : "OR"}); }
      /* 2. les quantités au cours du temps */
      var u1 = Math.max(FEN, u), u0 = u1 - FEN, top = 0; EV.forEach(function(e){ top = Math.max(top, e.a - e.x, e.b - e.x, EV[0].a); }); top = Math.max(top * 1.1, on ? 1.46 : 0, drag ? G.y1 : 0); var pas = D.nice(top / 4), yt = [], z; for (z = pas; z <= top * 0.97; z += pas) yt.push([z, !on && u0 === 0 && Math.abs(z - EV[0].a) < top * 0.05 ? null : D.nz(z, 2)]);
      var A = G.A = M.axes(ctx, {L:58, R:W - (mob ? 74 : 92), T:262, B:488, x0:u0, x1:u1, y0:0, y1:top, quad:true, xt:[], yt:yt, nx:"", ny:""}); A.m = top; if (u0 > 0) M.fl(ctx, A.L, A.B + 4, A.L, A.T - 12, "EN", 1.3, 9); M.T(ctx, "*n* (mol)", A.L + 10, A.T - 10, {s:16}); M.T(ctx, "temps", A.R + 10, A.B + 18, {s:16, st:"i", c:"GR", a:"right"});
      var yx = A.Y(mx); M.line(ctx, [[A.L, yx], [A.R + 8, yx]], M.pale(ctx, "EN", 0.4), 1.4, [3, 4]);
      var N = 150, L1 = [], L2 = [[]], DS = [], L3 = [], i, pr = null; for (i = 0; i <= N; i++){ z = u0 + (u - u0) * i / N; var e = etat(z); L1.push([A.X(z), A.Y(e.a - e.x)]); if (pr && e.b !== pr.b){ L2[L2.length - 1].push([A.X(z), A.Y(pr.b - e.x)]); L2.push([[A.X(z), A.Y(pr.b - e.x)]]); } L2[L2.length - 1].push([A.X(z), A.Y(e.b - e.x)]); DS[L2.length - 1] = Math.abs(e.a - e.b) < 1e-9; L3.push([A.X(z), A.Y(e.x)]); pr = e; }
      if (u > 0){ M.line(ctx, L1, "BL", 3); L2.forEach(function(P, j){ M.line(ctx, P, "VE", 3, DS[j] ? [9, 9] : null); }); M.line(ctx, L3, "OR", 3.4); M.pt(ctx, A.X(u), A.Y(A0), "BL", 5); if (B0 - A0 > top * 0.03 || A0 - B0 > top * 0.03) M.pt(ctx, A.X(u), A.Y(B0), "VE", 5); M.pt(ctx, A.X(u), A.Y(x), "OR", 5.5); }
      else { M.pt(ctx, A.X(0), A.Y(A0), "BL", 6); M.pt(ctx, A.X(0), A.Y(0), "OR", 5.5); }
      /* rendement : ce qui est formé, comparé au maximum possible */
      var aq = on ? t >= 14.6 ? D.u(t, 18.22, 18.62) : D.u(t, 7.6, 8.1) : eq ? 1 : 0, xc = A.R + (mob ? 40 : 48); if (aq > 0){ ctx.save(); ctx.globalAlpha *= aq; M.line(ctx, [[A.X(u), A.Y(x)], [xc + 8, A.Y(x)]], "OR", 1.2, [2, 3]); if (A.B - A.Y(x) > 56) M.cote(ctx, xc, A.B, xc, A.Y(x), pc, "RO", mob ? 21 : 25); else M.T(ctx, pc, xc, A.Y(x) - 18, {s:mob ? 21 : 25, c:"RO", a:"center"}); ctx.restore(); }
      M.T(ctx, mob ? "max." : "maximum", A.R + 12, yx, {s:mob ? 14 : 15, st:"i", c:"GR", fond:1});
      /* poignées */
      G.ha = G.hb = null; if (!on && u0 === 0){ G.ha = [A.X(0), A.Y(EV[0].a)]; G.hb = [A.X(0) + 24, A.Y(EV[0].b)]; M.line(ctx, [[A.X(0), G.hb[1]], G.hb], "VE", 1.4, [3, 3]); M.poi(ctx, G.hb[0], G.hb[1], "VE", 8, drag ? null : T0 + 0.6); M.poi(ctx, G.ha[0], G.ha[1], "BL", 8, drag ? null : T0); }
      /* 3. le quotient */
      var E = (mob ? [["*Q*", "EN"], " = "] : [["*Q*", "EN"], " = ", {f:[[["produits", "OR"]], ["réactifs"]]}, " = "]).concat([ {f:[[[n3(x) + " × " + n3(x), "OR"]], [[n3(A0), "BL"], " × ", [n3(B0), "VE"]]]}]), fin = eq ? [" ≈ ", ["4 = *K*", "RO"]] : [x ? " ≈ " : " = ", [D.fx(q, 2), "RO"]], es = 33, tw = M.eqb(ctx, E, es).w + M.w(ctx, " ≈ 4 = *K*", es); if (tw > W - 36) es *= (W - 36) / tw; var ex = (W - Math.min(tw, W - 36)) / 2, ye = 563; if (!on || t > 1) { var e1 = M.eq(ctx, E, ex, ye, {s:es, a:"left"}); M.eq(ctx, fin, ex + e1.w, ye, {s:es, a:"left"}); } else M.eq(ctx, [["*Q*", "EN"], " = ", {f:[[["[ester] [eau]", "OR"]], [["[acide]", "BL"], " ", ["[alcool]", "VE"]]]}, " et  ", ["*K* = 4", "RO"]], W / 2, ye, {s:33, mx:W - 36});
      V.end();
      /* cases */
      var su = on && t < 1; ro.set(0, su ? "?" : eq ? "4" : D.fx(q, 2)); ro.set(1, "4"); ro.set(2, su ? "?" : D.fx(x, 2) + " mol"); ro.set(3, su ? "?" : pc);
      nt(su ? "Acide éthanoïque + éthanol ⇌ éthanoate d'éthyle + eau. À ton avis, tout l'acide va-t-il réagir ?" : eq ? "Équilibre : Q = K. Les deux réactions continuent à la même vitesse, donc plus aucune quantité ne change. Modèle simplifié : volume constant, K = 4, eau non solvant." : "Q < K : il se forme plus d'ester qu'il ne s'en détruit. Modèle simplifié : volume constant, K = 4 (alcool primaire), temps en unités arbitraires."); }
    k.draw(render);
    k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; PT = []; } drive(demo.t); } else if (!drag){ if (attend > 0) attend -= dt; else if (u - EV[EV.length - 1].u < 8) u += dt; } passe(dt, etat(u)); render(); }).play(); drive(0);
  }
});
})();
/* </v8 c6-c02-equilibre> */

SFA.sim({
  id: "c6-c02-deplacer", ch: "c02", tag: "Classique",
  titre: "Déplacer l'équilibre : excès de réactif et élimination de l'eau",
  resume: "Avec 1 mol d'acide : vois comment un excès d'alcool ou le retrait de l'eau formée fait monter le rendement de l'estérification.",
  but: "Fais varier la quantité d'alcool ajoutée (acide fixé à 1,0 mol) et la fraction d'eau éliminée. Compare la courbe sans retrait d'eau (pointillés) à celle avec le retrait réglé ; le repère à 90 % aide à comparer les deux leviers.",
  aRetenir: "Pour améliorer le rendement d'une estérification : mettre un réactif en excès (en général le moins cher) et/ou éliminer un produit, l'eau (par distillation, Dean-Stark, déshydratant). Dans les deux cas, on déplace l'équilibre vers la droite : K ne change pas.",
  piege: "Le rendement se calcule par rapport au réactif limitant. Si l'alcool est en excès, c'est l'acide qui est limitant ; quand l'alcool est en défaut (moins de 1 mol), c'est lui le limitant.",
  build: function(k, S){
    var c = k.canvas(320), P = S.draw.palette;
    var b = k.slider("n(alcool) ajouté", 0.5, 10, 0.1, 1, "mol");
    var f = k.slider("Eau retirée (fraction de l'eau formée)", 0, 100, 5, 0, "%");
    var ro = k.readouts(["n(ester) obtenu", "Réactif limitant", "Rendement"]);
    var nt = k.note("", "ok");
    function rend(bb, ff){ var x = xeq(1, bb, ff); return x / Math.min(1, bb); }
    k.draw(function(){
      c.clear();
      var ax = S.draw.axes(c, {x0: 0, x1: 10, y0: 0, y1: 105, stepX: 1, stepY: 20, xl: "n(alcool) / mol", yl: "rendement (%)"});
      S.draw.fn(c, ax, function(x){ return x < 0.5 ? NaN : 100 * rend(x, 0); }, P.grey, 2, [6, 4]);
      S.draw.fn(c, ax, function(x){ return x < 0.5 ? NaN : 100 * rend(x, f.value / 100); }, P.green, 3);
      S.draw.line(c, ax.L, ax.Y(90), ax.R, ax.Y(90), P.amber, 1.4, [4, 4]);
      S.draw.text(c, "repère 90 %", ax.X(7.2), ax.Y(90) + 12, {size: 12, color: P.amber, align: "left"});
      var r = rend(b.value, f.value / 100) * 100, x = xeq(1, b.value, f.value / 100);
      S.draw.dot(c, ax.X(b.value), ax.Y(r), 6, P.green);
      S.draw.text(c, "- - sans retrait d'eau", ax.X(2.2), ax.Y(45), {size: 12, color: P.grey, align: "left"}); S.draw.text(c, "— avec le retrait réglé", ax.X(2.2), ax.Y(35), {size: 12, color: P.green, align: "left"});
      ro.set(0, S.fmt(x, 2) + " mol"); ro.set(1, b.value < 1 ? "l'alcool" : b.value > 1 ? "l'acide" : "les deux"); ro.set(2, S.fmt(r, 0) + " %");
      if (r >= 90) nt.set("Rendement " + S.fmt(r, 0) + " % : au-dessus du repère de 90 %. L'excès d'alcool et le retrait de l'eau déplacent l'équilibre vers l'ester ; K reste égal à 4.", "ok");
      else nt.set("Rendement " + S.fmt(r, 0) + " % : un excès d'alcool ou le retrait de l'eau formée le fait monter (K reste égal à 4).", "ok");
    });
  }
});

/* ---------- saponification : montage à reflux et entités (refonte lot K, 13/12/2026) ---------- */
var SAPO = (function(){
  var X = {};
  X.shine = function(ctx, D, pts){ if (D.dk(ctx)) D.raw(ctx, function(){ D.line(ctx, pts, "rgba(220,235,255,.16)", 3); }); else D.line(ctx, pts, "rgba(255,255,255,.85)", 3); };
  X.fx = function(v, d){ return v.toFixed(d).replace(".", ","); };   /* décimales fixes */
  /* chauffe-ballon : coque, cavité, bouton ; renvoie le bouton {x, y, r} */
  X.mantle = function(ctx, D, cx, yb, w, h, heat, T, front){
    if (!front) D.shadow(ctx, cx, yb + 3, w * 0.55, 6, 0.22);
    D.box(ctx, cx - w / 2, yb - h, w, h, "#d5dbe3", 12);
    /* cavité (dessus) */
    ctx.fillStyle = D.lin(ctx, 0, yb - h, 0, yb - h + 16, [[0, "#4a5260"], [1, "#2c323c"]]);
    if (!front){ ctx.beginPath(); ctx.ellipse(cx, yb - h + 2, w * 0.42, 9, 0, 0, 6.2832); ctx.fill(); }
    else { ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, yb - h + 2, w * 0.42, 9, 0, 0, Math.PI); ctx.stroke(); }
    /* face avant : fente d'aération, voyant, bouton */
    for (var i = 0; i < 4; i++) D.line(ctx, [[cx - w * 0.36, yb - h + 22 + i * 6], [cx - w * 0.08, yb - h + 22 + i * 6]], "rgba(19,35,58,.18)", 2);
    var on = heat > 0.02;
    D.raw(ctx, function(){ ctx.fillStyle = on ? "#f08a24" : (D.dk(ctx) ? "#3a4252" : "#9aa3ae"); ctx.beginPath(); ctx.arc(cx + w * 0.06, yb - h + 30, 4, 0, 6.2832); ctx.fill(); });
    var kx = cx + w * 0.3, ky = yb - h / 2 + 4, kr = Math.min(13, h * 0.26);
    ctx.fillStyle = D.rad(ctx, kx - kr * 0.3, ky - kr * 0.35, 1, kr * 1.1, [[0, "#ffffff"], [0.5, "#c9d0d9"], [1, "#7d8796"]]); ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
    var an = -2.4 + 4.8 * heat; D.line(ctx, [[kx + Math.cos(an - 1.5708) * kr * 0.3, ky + Math.sin(an - 1.5708) * kr * 0.3], [kx + Math.cos(an - 1.5708) * kr * 0.85, ky + Math.sin(an - 1.5708) * kr * 0.85]], "#13233a", 2.2);
    for (i = 0; i <= 4; i++){ var a2 = -2.4 + 1.2 * i - 1.5708; D.line(ctx, [[kx + Math.cos(a2) * (kr + 3), ky + Math.sin(a2) * (kr + 3)], [kx + Math.cos(a2) * (kr + 6), ky + Math.sin(a2) * (kr + 6)]], "rgba(19,35,58,.4)", 1.2); }
    return {x:kx, y:ky, r:kr};
  };
  /* bord avant de la coque : redessine la face sous la lèvre avant de la cavité, par-dessus le fond du ballon */
  X.front = function(ctx, D, cx, yb, w, h, heat, T){
    var top = yb - h;
    ctx.save(); ctx.beginPath(); ctx.moveTo(cx - w / 2 - 12, top + 2); ctx.lineTo(cx - w * 0.42, top + 2); ctx.ellipse(cx, top + 2, w * 0.42, 9, 0, Math.PI, 0, true);
    ctx.lineTo(cx + w / 2 + 12, top + 2); ctx.lineTo(cx + w / 2 + 12, yb + 12); ctx.lineTo(cx - w / 2 - 12, yb + 12); ctx.closePath(); ctx.clip();
    var k = X.mantle(ctx, D, cx, yb, w, h, heat, T, true); ctx.restore(); return k;
  };
  /* ballon à fond rond : sphère de rayon R centrée en (cx, cy), col de largeur nw jusqu'à yTop */
  X.NC = {"#3b4452":"#7d889a", "#d63a2f":"#ff6b5e", "#eef1f5":"#e9edf3", "#8a5cd6":"#b69cff"};
  X.atom = function(ctx, D, x, y, r, col){ if (D.dk(ctx)){ var cn = X.NC[col] || col; D.raw(ctx, function(){ D.ball(ctx, x, y, r, cn); }); } else D.ball(ctx, x, y, r, col); };
  X.flaskPath = function(ctx, cx, cy, R, nw, yTop){
    var a = Math.asin(nw / 2 / R);
    ctx.beginPath(); ctx.moveTo(cx - nw / 2, yTop); ctx.lineTo(cx - nw / 2, cy - R * Math.cos(a));
    ctx.arc(cx, cy, R, -Math.PI / 2 - a, -Math.PI / 2 + a, true); ctx.lineTo(cx + nw / 2, yTop);
  };
  return X;
})();
SFA.sim({
  id: "c6-c02-saponification", ch: "c02", tag: "Dans la vraie vie",
  titre: "Saponification : fabriquer du savon",
  resume: "Un montage à reflux chauffe l'huile avec la soude : le triglycéride réagit avec les ions hydroxyde et donne le savon (ions carboxylate) et le glycérol. Les quantités de matière évoluent jusqu'à l'épuisement du réactif limitant.",
  but: "Regarde le mélange chauffer à reflux : les deux couches (huile et soude) disparaissent, le savon se forme. À l'échelle des entités, trois ions HO⁻ coupent les trois liaisons ester du triglycéride. Tourne le bouton du chauffe-ballon, règle les masses d'huile et de soude et lis le réactif limitant sur les barres de quantité de matière.",
  aRetenir: "Saponification : triglycéride(l) + 3 HO⁻(aq) → glycérol(aq) + 3 RCOO⁻(aq), les ions carboxylate formant le savon (avec les ions Na⁺(aq) spectateurs). Elle est totale. Il faut 3 mol d'ions hydroxyde par mole de triglycéride : x<sub>max</sub> = min(n(huile) ; n(NaOH)/3). Le chauffage à reflux accélère la transformation sans perte de matière : les vapeurs se condensent dans le réfrigérant et retombent dans le ballon. La masse se conserve.",
  piege: "Les masses proposées (jusqu'à 500 g d'huile) sont des quantités de savonnerie, pas de laboratoire : au lycée, on saponifie quelques grammes à quelques dizaines de grammes d'huile. Le réfrigérant ne refroidit pas le mélange : il condense les vapeurs pour qu'elles retombent dans le ballon. L'eau froide entre par le bas et sort par le haut. Un excès de soude donne un savon caustique, un défaut laisse de l'huile non saponifiée. Modèle : huile = trioléine pure (C<sub>57</sub>H<sub>104</sub>O<sub>6</sub>, M = 884 g/mol) ; oléate de sodium M = 304 g/mol ; glycérol M = 92 g/mol ; NaOH M = 40 g/mol. La durée de chauffage montrée est accélérée.",
  build: function(k, S){
    var D = LABC, SP = SAPO, c = k.canvas(600, {studio:true});
    var MH = 884, MN = 40, MS = 304, MG = 92, RUN = 9;
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 290 + 10 + 220 + 10 + 170 + 10 : 10 + 64 + 10 + 310 + 10 + 240 + 10 + 180 + 10; });
    function stop(){ demo.stop(); }
    var mh = k.slider("Masse d'huile", 50, 500, 10, 200, "g", function(){ stop(); restart(); });
    var mn = k.slider("Masse de soude NaOH", 5, 80, 1, 27, "g", function(){ stop(); restart(); });
    k.button("Proportions exactes", function(){ stop(); mn.set(Math.max(5, Math.min(80, Math.round(3 * mh.value / MH * MN)))); restart(); k.redraw(); }, true);
    var demo = D.demo(k, function(){ st.heat = 0.8; restart(); });
    var ro = k.readouts(["Réactif limitant", "Avancement maximal x<sub>max</sub>", "Savon formé", "Reste"]);
    var nt = k.note("", "");
    var st = {T:0, p:0, ph:"run", hold:0, heat:0.8, drag:false, hint:true, ent:0}, G = {};
    function restart(){ st.p = 0; st.ph = "run"; st.hold = 0; st.ent = 0; }
    c.pointer(function(type, pt){
      var kn = G.knob, on = kn && Math.hypot(pt.x - kn.x, pt.y - kn.y) < kn.r + 12;
      if (type === "move"){ c.cv.style.cursor = on ? "grab" : "default"; return; }
      if (type === "down" && on){ st.drag = true; st.hint = false; stop(); }
      if ((type === "down" || type === "drag") && st.drag){
        var an = Math.atan2(pt.y - kn.y, pt.x - kn.x) + 1.5708; if (an > Math.PI) an -= 2 * Math.PI;
        st.heat = Math.round(D.clamp((an + 2.4) / 4.8, 0, 1) * 20) / 20; render(); }
      if (type === "up") st.drag = false;
    });
    function calc(){
      var nh = mh.value / MH, nn = mn.value / MN, xm = Math.min(nh, nn / 3), x = xm * D.ease(st.p);
      return {nh:nh, nn:nn, xm:xm, x:x, exact:Math.abs(nn / (3 * nh) - 1) < 0.02, lim:nn / 3 > nh ? "huile" : "soude"};
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, q = calc(), LS = mob ? 11 : 12.5;
      var sav = 3 * q.x * MS, gly = q.x * MG, savF = 3 * q.xm * MS, glyF = q.xm * MG, oilF = (q.nh - q.xm) * MH, naF = (q.nn - 3 * q.xm) * MN;
      var running = st.heat > 0.02 && st.p < 1;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = "savon : " + S.fmt(sav, 0) + " g", limT = q.exact ? "proportions stœchiométriques" : "réactif limitant : " + (q.lim === "huile" ? "l'huile" : "la soude");
      var small = "x = " + SP.fx(q.x, 3) + " mol sur x_{max} = " + SP.fx(q.xm, 3) + " mol · masse conservée : " + S.fmt(mh.value + mn.value, 0) + " g";
      if (D.tw(ctx, small, 13, 600) > W - 50) small = "x = " + SP.fx(q.x, 3) + " mol · x_{max} = " + SP.fx(q.xm, 3) + " mol";
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 21 : 25, ss:mob ? 11.5 : 13});
      var rt = q.exact ? "proportions exactes" : "limitant : " + q.lim;
      if (D.tw(ctx, big, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 < W) D.T(ctx, rt, W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:q.exact ? D.GREEN : D.ORANGE});
      /* ---- scène : montage à reflux ---- */
      var sy = 10 + ch + 10, sh = mob ? 290 : 310;
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var mw = W - 20, mx0 = 10;
      var cx = mx0 + mw * 0.5, yb = sy + sh - 22, R = Math.min(mob ? 48 : 52, mw * 0.17, sh * 0.155), hw = R * 2.6, hh = Math.max(44, R * 0.9);
      var fcy = yb - hh - R * 0.55, nw = R * 0.42, neckTop = fcy - R - R * 0.55;
      var rodX = cx - R * 2.2;
      /* statif */
      ctx.fillStyle = D.lin(ctx, 0, yb - 8, 0, yb, [[0, "#9aa3ae"], [1, "#6c7682"]]); D.rr(ctx, rodX - 26, yb - 8, 64, 8, 3); ctx.fill();
      ctx.fillStyle = D.lin(ctx, rodX - 3, 0, rodX + 3, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(rodX - 3, sy + 14, 6, yb - 8 - sy - 14);
      /* réfrigérant à boules */
      var rTop = sy + 26, rBot = neckTop - 6, rw = Math.max(16, nw * 1.25), jw = rw + 16;
      ctx.fillStyle = dk ? "rgba(90,150,220,.22)" : "rgba(160,205,240,.45)"; D.rr(ctx, cx - jw / 2, rTop + 10, jw, rBot - rTop - 16, 6); ctx.fill();
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.6; D.rr(ctx, cx - jw / 2, rTop + 10, jw, rBot - rTop - 16, 6); ctx.stroke();
      /* tube intérieur à boules */
      var nb = 4, bh2 = (rBot - rTop - 30) / nb;
      ctx.save(); ctx.beginPath(); ctx.moveTo(cx - rw * 0.32, rTop); ctx.lineTo(cx - rw * 0.32, rTop + 14);
      for (i = 0; i < nb; i++){ var yy0 = rTop + 14 + i * bh2; ctx.bezierCurveTo(cx - rw * 0.9, yy0 + bh2 * 0.15, cx - rw * 0.9, yy0 + bh2 * 0.85, cx - rw * 0.32, yy0 + bh2); }
      ctx.lineTo(cx - rw * 0.32, rBot + 8); ctx.lineTo(cx + rw * 0.32, rBot + 8);
      for (i = nb - 1; i >= 0; i--){ var yy1 = rTop + 14 + i * bh2; ctx.lineTo(cx + rw * 0.32, yy1 + bh2); ctx.bezierCurveTo(cx + rw * 0.9, yy1 + bh2 * 0.85, cx + rw * 0.9, yy1 + bh2 * 0.15, cx + rw * 0.32, yy1); }
      ctx.lineTo(cx + rw * 0.32, rTop); ctx.closePath();
      if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.12)"; ctx.fill(); }); else { ctx.fillStyle = "rgba(250,252,255,.95)"; ctx.fill(); } ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
      /* gouttes qui retombent (reflux) */
      if (running) for (i = 0; i < 5; i++){ var u = (st.T * 0.55 + i / 5) % 1, yd = rTop + 40 + u * (rBot - rTop - 30); ctx.fillStyle = dk ? "rgba(170,210,255,.85)" : "rgba(60,120,190,.65)"; ctx.beginPath(); ctx.ellipse(cx + Math.sin(i * 2.1) * rw * 0.12, yd, 2.2, 3.2, 0, 0, 6.2832); ctx.fill(); }
      /* tubulures d'eau : entrée en bas, sortie en haut */
      var tInY = rBot - 20, tOutY = rTop + 22, tx = cx + jw / 2;
      [[tInY, true], [tOutY, false]].forEach(function(tt){ ctx.fillStyle = dk ? "#3a4a62" : "#dfe6ef"; ctx.fillRect(tx, tt[0] - 4, 18, 8); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.strokeRect(tx, tt[0] - 4, 18, 8); });
      var wf = (st.T * 0.8) % 1;
      D.arrow(ctx, tx + 40, tInY, tx + 21, tInY, D.BLUE, 2, 7); D.arrow(ctx, tx + 21, tOutY, tx + 40, tOutY, D.BLUE, 2, 7);
      for (i = 0; i < 3; i++){ var yw = tInY - ((wf + i / 3) % 1) * (tInY - tOutY); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(120,180,255,.7)" : "rgba(26,95,168,.45)"; ctx.beginPath(); ctx.arc(cx + jw / 2 - 5, yw, 2, 0, 6.2832); ctx.fill(); }); }
      /* pince + noix */
      var pyC = (rTop + rBot) / 2;
      ctx.fillStyle = D.lin(ctx, 0, pyC - 3, 0, pyC + 3, [[0, "#b9c0c9"], [1, "#6c7682"]]); ctx.fillRect(rodX, pyC - 3, cx - jw / 2 - rodX, 6);
      D.box(ctx, rodX - 7, pyC - 8, 14, 16, "#8a929c", 3); D.box(ctx, cx - jw / 2 - 5, pyC - 9, 10, 18, "#c8372d", 3);
      /* chauffe-ballon : coque derrière, ballon, puis bord avant de la coque qui cache le fond du ballon */
      G.knob = SP.mantle(ctx, D, cx, yb, hw, hh, st.heat, st.T);
      var lvl = D.clamp(0.4 + 0.25 * (mh.value + 3.5 * mn.value) / (500 + 280), 0.42, 0.66), ly = fcy + R - 2 * R * lvl;
      var e = D.ease(st.p), oilH = (1 - e) * 2 * R * lvl * 0.4;
      ctx.save(); ctx.beginPath(); ctx.arc(cx, fcy, R - 1.5, 0, 6.2832); ctx.clip();
      if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.10)"; ctx.fillRect(cx - R, fcy - R, 2 * R, 2 * R); }); else { ctx.fillStyle = "rgba(248,251,254,.9)"; ctx.fillRect(cx - R, fcy - R, 2 * R, 2 * R); }
      ctx.fillStyle = D.lin(ctx, 0, ly, 0, fcy + R, [[0, D.rgb([0.98 - 0.2 * (1 - e), 0.94 - 0.06 * (1 - e), 0.8 + 0.12 * (1 - e)])], [1, D.rgb([0.92 - 0.25 * (1 - e), 0.87 - 0.07 * (1 - e), 0.7 + 0.22 * (1 - e)])]]);
      ctx.fillRect(cx - R, ly, 2 * R, fcy + R - ly);
      if (oilH > 0.6){ ctx.fillStyle = "rgba(232,190,50,.92)"; ctx.fillRect(cx - R, ly, 2 * R, oilH); ctx.fillStyle = "rgba(150,110,20,.35)"; ctx.fillRect(cx - R, ly + oilH - 1, 2 * R, 1.5); }
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(cx - R, ly - 0.5, 2 * R, 1.5);
      [[-0.3, 0.6], [0.05, 0.66], [0.34, 0.58]].forEach(function(s){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "#8a94a4" : "#7d8796"; ctx.beginPath(); ctx.ellipse(cx + s[0] * R, fcy + s[1] * R, 4, 3, s[0], 0, 6.2832); ctx.fill(); }); });
      if (st.heat > 0.02){ var nbb = Math.round(4 + st.heat * 10); for (i = 0; i < nbb; i++){ var ub = (st.T * (0.6 + st.heat) * (0.7 + (i % 4) * 0.12) + i / nbb) % 1, yb2 = fcy + R * 0.6 - ub * (fcy + R * 0.6 - ly), xb2 = cx + Math.sin(i * 1.9) * R * 0.6; ctx.strokeStyle = dk ? "rgba(230,240,255,.7)" : "rgba(60,80,110,.5)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(xb2, yb2, 1.6 + (i % 3) * 0.6, 0, 6.2832); ctx.stroke(); } }
      ctx.restore();
      SP.flaskPath(ctx, cx, fcy, R, nw, neckTop); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
      SP.shine(ctx, D, [[cx - R * 0.62, fcy - R * 0.45], [cx - R * 0.78, fcy - R * 0.05]]);
      G.knob = SP.front(ctx, D, cx, yb, hw, hh, st.heat, st.T);
      /* pince sur le col du ballon */
      var pyN = neckTop + (fcy - R - neckTop) * 0.45;
      ctx.fillStyle = D.lin(ctx, 0, pyN - 3, 0, pyN + 3, [[0, "#b9c0c9"], [1, "#6c7682"]]); ctx.fillRect(rodX, pyN - 3, cx - nw / 2 - 4 - rodX, 6);
      D.box(ctx, rodX - 7, pyN - 8, 14, 16, "#8a929c", 3); D.box(ctx, cx - nw / 2 - 7, pyN - 8, nw + 14, 16, "#c8372d", 4);
      /* raccord rodé ballon / réfrigérant */
      ctx.fillStyle = dk ? "#3a4a62" : "#e8edf3"; ctx.fillRect(cx - nw / 2 - 2, neckTop - 8, nw + 4, 12); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.strokeRect(cx - nw / 2 - 2, neckTop - 8, nw + 4, 12);
      /* étiquettes du montage */
      var lx = cx + jw / 2 + 46, roomR = mx0 + mw - 8 - lx;
      if (roomR > D.tw(ctx, "sortie d'eau", 11, 700) + 2){
        D.T(ctx, "eau froide", lx, tInY, {s:11, w:700, c:D.BLUE, a:"left"}); D.T(ctx, "sortie d'eau", lx, tOutY, {s:11, w:700, c:D.BLUE, a:"left"});
      } else {
        lx = cx + jw / 2 + 42; D.T(ctx, "eau", lx, tInY - 7, {s:11, w:700, c:D.BLUE, a:"left"}); D.T(ctx, "froide", lx, tInY + 7, {s:11, w:700, c:D.BLUE, a:"left"});
        D.T(ctx, "sortie", lx, tOutY - 7, {s:11, w:700, c:D.BLUE, a:"left"}); D.T(ctx, "d'eau", lx, tOutY + 7, {s:11, w:700, c:D.BLUE, a:"left"});
      }
      var labL = rodX - 10;
      var lab = [["réfrigérant", pyC - 30], ["à boules", pyC - 16]];
      if (cx - jw / 2 - 12 - (mx0 + 8) > 70){ lab.forEach(function(l){ D.T(ctx, l[0], cx - jw / 2 - 12, l[1], {s:11, w:700, c:D.MUT, a:"right"}); }); }
      D.T(ctx, "ballon", cx + R + 8, fcy - R * 0.45, {s:11, w:700, c:D.MUT, a:"left"});
      D.T(ctx, "chauffe-ballon", cx, yb + 9, {s:11, w:700, c:D.MUT});
      if (st.hint && st.heat > 0 && cx + hw / 2 + 8 + D.tw(ctx, "↻ tourne le bouton", 11, 700) < mx0 + mw - 4) D.T(ctx, "↻ tourne le bouton", cx + hw / 2 + 8, G.knob.y, {s:11, w:700, c:D.MUT, a:"left"});
      else if (st.hint && st.heat > 0) D.T(ctx, "↻ bouton", cx + hw / 2 + 6, G.knob.y + 14, {s:11, w:700, c:D.MUT, a:"left"});
      if (st.heat <= 0.02) D.tag(ctx, "chauffage coupé", cx, fcy - R * 0.2, {s:11, c:D.RED});
      /* ---- entités ---- */
      var ex, ey, ew, eh;
      if (true){ ex = 10; ey = sy + sh + 10; ew = W - 20; eh = mob ? 220 : 240; D.card(ctx, ex, ey, ew, eh); }
      else { ex = 10 + mw; ey = sy + 10; ew = W - 20 - mw - 10; eh = sh - 20; D.line(ctx, [[ex, ey + 6], [ex, ey + eh - 6]], "rgba(19,35,58,.1)", 1); }
      entities(ex, ey, ew, eh);
      /* ---- bas : équation et barres de quantité de matière ---- */
      var by = ey + eh + 10, bh = H - by - 10; D.card(ctx, 10, by, W - 20, bh);
      var eq = "triglycéride(l) + 3 HO⁻(aq) → glycérol(aq) + 3 RCOO⁻(aq)", fs = 13;
      while (fs > 11 && D.tw(ctx, eq, fs, 800) > W - 50) fs -= 0.5;
      if (D.tw(ctx, eq, fs, 800) > W - 40) eq = "triglycéride + 3 HO⁻ → glycérol + 3 RCOO⁻";
      D.T(ctx, eq, W / 2, by + 18, {s:fs, w:800, c:D.INK});
      var bars = [["trioléine", q.nh - q.x, q.nh, "#d9a520"], ["HO⁻", q.nn - 3 * q.x, q.nn, D.RED], ["savon", 3 * q.x, 3 * q.xm, D.BLUE], ["glycérol", q.x, q.xm, D.GREEN]];
      var nmax = Math.max(q.nh, q.nn, 3 * q.xm), bx0 = 26, bw0 = W - 52, slot = bw0 / 4, bwid = Math.min(46, slot * 0.36), base = by + bh - 22, top = by + 54, bhMax = base - top;
      D.line(ctx, [[bx0, base], [bx0 + bw0, base]], "rgba(19,35,58,.35)", 1.2);
      bars.forEach(function(b, j){
        var xc = bx0 + slot * (j + 0.5), h1 = b[1] / nmax * bhMax, h0 = b[2] / nmax * bhMax;
        ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = dk ? "rgba(170,185,210,.45)" : "rgba(120,132,150,.55)"; ctx.lineWidth = 1.2; ctx.strokeRect(xc - bwid / 2, base - h0, bwid, h0); ctx.restore();
        if (h1 > 0.3){ ctx.fillStyle = D.lin(ctx, xc - bwid / 2, 0, xc + bwid / 2, 0, [[0, D.shade(b[3], 0.15)], [1, D.shade(b[3], -0.15)]]); ctx.fillRect(xc - bwid / 2, base - h1, bwid, h1); }
        var yv = Math.max(top - 10, base - Math.max(h1, h0) - 10);
        D.T(ctx, SP.fx(b[1], 3) + " mol", xc, yv, {s:LS, w:800, c:D.INK, halo:dk ? null : "rgba(255,255,255,.9)"});
        if (h0 - h1 > 34){ var mt = "max " + SP.fx(b[2], 3); if (dk) D.raw(ctx, function(){ D.T(ctx, mt, xc, base - h0 + 11, {s:11, w:700, c:"#7d8aa0", halo:"#16243a", hw:5}); }); else D.T(ctx, mt, xc, base - h0 + 11, {s:11, w:700, c:"#9aa3ae", halo:"#ffffff", hw:5}); }
        D.T(ctx, b[0], xc, base + 11, {s:11, w:700, c:D.MUT});
      });
      /* lectures */
      ro.set(0, q.exact ? "aucun (proportions exactes à 2 % près)" : q.lim === "huile" ? "l'huile (trioléine)" : "la soude (HO⁻)");
      ro.set(1, SP.fx(q.xm, 3) + " mol"); ro.set(2, S.fmt(savF, 0) + " g (+ " + S.fmt(glyF, 0) + " g de glycérol)");
      ro.set(3, q.exact ? "rien (à 2 % près)" : oilF > 0.5 ? S.fmt(oilF, 0) + " g d'huile" : naF > 0.05 ? S.fmt(naF, 1) + " g de soude" : "rien");
      var cons = q.xm * MH + 3 * q.xm * MN;
      if (st.heat <= 0.02) nt.set("Chauffage coupé : à froid, la saponification est très lente. Tourne le bouton du chauffe-ballon.", "warn");
      else if (!q.exact && naF > 0.05) nt.set("Soude en excès : " + S.fmt(naF, 1) + " g restent libres, ce savon serait caustique. x_max = n(huile) = " + SP.fx(q.xm, 3) + " mol.", "warn");
      else if (!q.exact && oilF > 0.5) nt.set("Huile en excès : " + S.fmt(oilF, 0) + " g ne sont pas saponifiés. x_max = n(NaOH)/3 = " + SP.fx(q.xm, 3) + " mol.", "warn");
      else nt.set("Proportions exactes. Masse conservée : " + S.fmt(cons, 0) + " g de réactifs consommés → " + S.fmt(savF + glyF, 0) + " g de savon et de glycérol.", "ok");
      /* entités : un triglycéride, trois HO⁻ ; le cycle montre les trois liaisons ester coupées */
      function entities(x, y, w, h){
        D.T(ctx, "à l'échelle des entités", x + 14, y + 14, {s:LS, w:800, c:D.MUT, a:"left"});
        /* la vue suit l'avancement : la liaison ester j est coupée quand x/x_max passe (j + 1)/3 */
        var fin = st.p >= 1, e2 = D.ease(st.p), cutA = [], appA = [], nCut = 0;
        for (var jj = 0; jj < 3; jj++){ appA.push(D.ease(D.clamp((e2 - jj / 3) / 0.17, 0, 1))); cutA.push(D.ease(D.clamp((e2 - jj / 3 - 0.17) / 0.16, 0, 1))); if (cutA[jj] > 0.5) nCut++; }
        var tl0 = 70, s = Math.min(1.7, (w - 90) / 215, (h - 62) / 130), dy = Math.max(30 * s, Math.min(58 * s, (h - 58 - 50 * s) / 2)), gyA = y + 26 + dy + 22 * s, gyB = y + h - 30 - dy - 28 * s, gy = (gyA + gyB) / 2, rC = 6 * s + 1, rO = 5.6 * s + 1, BC = dk ? "#8a97aa" : "#7d8796";
        var tl = tl0 * s, bw = (48 + 40 + tl0 + 46) * s, gx = x + Math.max(16, (w - bw) / 2) + 6 * s, lw = Math.max(2.4, 2.2 * s);
        for (var j = 0; j < 3; j++){
          var yy = gy + (j - 1) * dy, cut = cutA[j], app = appA[j];
          var oX = gx + 20 * s, cxe = gx + 46 * s + cut * 40 * s, cye = yy + cut * (j - 1) * 4 * s;
          if (j < 2) D.line(ctx, [[gx, yy], [gx, yy + dy]], BC, lw);
          D.line(ctx, [[gx, yy], [oX, yy]], BC, lw);
          if (cut < 0.5) D.line(ctx, [[oX, yy], [cxe, cye]], BC, lw);
          /* chaîne grasse (C₁₇H₃₃) en zigzag */
          var pts = [[cxe, cye]], nz = 6; for (var z = 1; z <= nz; z++) pts.push([cxe + z * tl / nz, cye + (z % 2 ? -4.5 : 4.5) * s]);
          D.line(ctx, pts, dk ? "#e6c25a" : "#c9951b", Math.max(3, 2.6 * s));
          D.line(ctx, [[cxe - 2.2 * s, cye], [cxe - 2.2 * s, cye - 15 * s]], BC, lw * 0.7); D.line(ctx, [[cxe + 2.2 * s, cye], [cxe + 2.2 * s, cye - 15 * s]], BC, lw * 0.7);
          SP.atom(ctx, D, cxe, cye - 16 * s, rO, "#d63a2f");
          /* ion HO⁻ (avec son Na⁺) : attend sous la chaîne, puis se lie au carbone de l'ester */
          var hx = D.lerp(cxe + 34 * s, cxe, app), hy = D.lerp(yy + 21 * s, cye + 15 * s, app);
          if (cut > 0.5){ hx = cxe; hy = cye + 15 * s; }
          if (app > 0.9) D.line(ctx, [[cxe, cye], [hx, hy]], BC, lw);
          SP.atom(ctx, D, hx, hy, rO, "#d63a2f");
          if (cut <= 0.5) SP.atom(ctx, D, hx + 7 * s, hy + 3 * s, rO * 0.68, "#eef1f5");
          D.T(ctx, "−", hx - rO - 5, hy + 1, {s:Math.max(12, 9 * s), w:800, c:D.RED});
          var nax = cut > 0.5 ? cxe + 14 * s : hx + 18 * s, nay = cut > 0.5 ? cye + 20 * s : hy + 6 * s;
          SP.atom(ctx, D, nax, nay, 4.6 * s + 1, "#8a5cd6"); if (j === 2 || cut > 0.5 && j === 0) D.T(ctx, "Na⁺", nax + 6 * s + 4, nay, {s:LS, w:700, c:D.MUT, a:"left"});
          SP.atom(ctx, D, cxe, cye, rC, "#3b4452");
          SP.atom(ctx, D, gx, yy, rC, "#3b4452"); SP.atom(ctx, D, oX, yy, rO, "#d63a2f");
          if (cut > 0.5) SP.atom(ctx, D, oX + 6 * s, yy + 7 * s, rO * 0.68, "#eef1f5");
        }
        var mid = !fin && e2 > 0.02, lt = fin ? "les trois liaisons ester sont coupées" : mid ? "3 HO⁻ coupent les 3 liaisons ester (" + nCut + " / 3)" : "triglycéride + 3 HO⁻";
        D.T(ctx, lt, x + w / 2, y + h - 13, {s:LS, w:800, c:fin ? D.GREEN : mid ? D.RED : D.INK});
      }
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.heat > 0.02){ st.ent += dt * (0.6 + st.heat * 0.5);
        if (st.ph === "run"){ st.p += dt * st.heat * 1.25 / RUN; if (st.p >= 1){ st.p = 1; st.ph = "hold"; st.hold = 0; } }
        else { st.hold += dt; if (st.hold > 3.5) restart(); } }
      render();
    });
    lp.play();
  }
});

var ACI = [["méthan", 1], ["éthan", 2], ["propan", 3], ["butan", 4]];
var ALC = [["méthyle", 1, "méthanol"], ["éthyle", 2, "éthanol"], ["propyle", 3, "propan-1-ol"], ["butyle", 4, "butan-1-ol"], ["pentyle", 5, "pentan-1-ol"], ["octyle", 8, "octan-1-ol"]];
var ODEUR = {"4_1": "pomme", "4_2": "ananas", "4_5": "abricot", "2_5": "banane", "2_8": "orange", "1_2": "framboise", "2_2": "dissolvant (solvant fruité)"};
/* arômes connus : [odeur, indice de l'acide, indice de l'alcool, couleur] */
var AROM = [["banane", 1, 4, "#e2b714"], ["ananas", 3, 1, "#d99a1e"], ["pomme", 3, 0, "#6aa43a"], ["orange", 1, 5, "#e8771b"], ["abricot", 3, 4, "#e9924a"], ["framboise", 0, 1, "#c42a62"], ["dissolvant", 1, 1, "#7d8796"]];
function esterName(ia, ib){ var b = ALC[ib][0]; return ACI[ia][0] + "oate " + (/^[aeiouéèêyh]/i.test(b) ? "d'" : "de ") + b; }
function rAcid(n){ return n === 1 ? "H" : n === 2 ? "CH_{3}" : "C_{" + (n - 1) + "}H_{" + (2 * n - 1) + "}"; }
function rAlc(n){ return n === 1 ? "CH_{3}" : "C_{" + n + "}H_{" + (2 * n + 1) + "}"; }
/* ester R–COO–R' en 3D (chaîne en zigzag dans le plan xy) et les atomes en plus des réactifs :
   OH de l'acide (Oh, Hh) à la place du pont, H de l'alcool (Ha) sur le pont. part : "A" acide, "B" alcool */
function estMol(na, nb){
  var M3 = window.MOL3, A = [], B = [], dx = 1.258, dy = 0.888, M = na + nb + 1, j, cI = [], P = [];
  function at(el, p, part, g){ A.push({el:el, p:p, part:part, g:!!g}); return A.length - 1; }
  function bd(i, k2, o, part){ B.push({i:i, j:k2, o:o || 1, part:part}); }
  for (j = -1; j <= M; j++) P.push([j * dx, (((j % 2) + 2) % 2 ? dy / 2 : -dy / 2), 0]);
  function PP(j2){ return P[j2 + 1]; }
  var jC1 = na - 1, jO = na;
  for (j = 0; j < M; j++) cI.push(at(j === jO ? "O" : "C", PP(j), j < jO ? "A" : j === jO ? "O" : "B", j === jC1 || j === jO));
  for (j = 0; j < M - 1; j++) bd(cI[j], cI[j + 1], 1, j === jC1 ? "CO" : j < jO ? "A" : "B");
  function tet3(u){ var e1 = M3.nrm(M3.cross(u, Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), e2 = M3.cross(u, e1), out = [];
    [0, 2.094, 4.189].forEach(function(ph){ out.push(M3.add(M3.mul(u, -1 / 3), M3.mul(M3.add(M3.mul(e1, Math.cos(ph)), M3.mul(e2, Math.sin(ph))), Math.sqrt(8) / 3))); }); return out; }
  var oc = -1;
  for (j = 0; j < M; j++){
    if (j === jO) continue;
    var e1 = M3.nrm(M3.sub(PP(j - 1), PP(j))), e2 = M3.nrm(M3.sub(PP(j + 1), PP(j))), part = j < jO ? "A" : "B";
    if (j === jC1){
      var bis = M3.nrm(M3.mul(M3.add(e1, e2), -1)); oc = at("O", M3.add(PP(j), M3.mul(bis, 1.22)), "A", true); bd(cI[j], oc, 2, "A");
      if (na === 1){ var hf = at("H", M3.add(PP(j), M3.mul(e1, 1.09)), "A"); bd(cI[j], hf, 1, "A"); }
      continue;
    }
    var slots = M3.tet2(e1, e2);
    if (j === 0) slots = [e1].concat(slots);
    if (j === M - 1) slots = [e2].concat(slots);
    slots.forEach(function(s2){ var h = at("H", M3.add(PP(j), M3.mul(s2, 1.09)), part); bd(cI[j], h, 1, part); });
  }
  var pO = PP(jO), up = [0, 1, 0];
  var w = {Oh:pO, Hh:M3.add(pO, M3.mul(M3.nrm([0.25, (jO % 2 ? 1 : -1), 0.35]), 0.96)), Ha:M3.add(pO, [-0.96, 0, 0])};
  /* centrage sur le milieu de la chaîne */
  var cx = (M - 1) * dx / 2;
  A.forEach(function(a){ a.p = [a.p[0] - cx, a.p[1], a.p[2]]; });
  ["Oh", "Hh", "Ha"].forEach(function(kk){ w[kk] = [w[kk][0] - cx, w[kk][1], w[kk][2]]; });
  return {atoms:A, bonds:B, C1:cI[jC1], Ob:cI[jO], Oc:oc, w:w, M:M, cnt:{C:na + nb, H:2 * (na + nb), O:2}};
}
function fb(n, H, O){ return "C" + (n > 1 ? "<sub>" + n + "</sub>" : "") + "H" + (H > 1 ? "<sub>" + H + "</sub>" : "") + (O ? "O" + (O > 1 ? "<sub>" + O + "</sub>" : "") : ""); }
SFA.sim({
  id: "c6-c02-aromes", ch: "c02", tag: "Dans la vraie vie",
  titre: "Arômes d'esters : choisis l'acide et l'alcool",
  resume: "Un acide carboxylique et un alcool se rapprochent en 3D : le –OH de l'acide et le H de l'alcool partent en eau, l'ester se forme. Nom, formule, masse molaire et arôme.",
  but: "Regarde la réaction : le groupe carboxyle de l'acide et le groupe hydroxyle de l'alcool (en couleur) se rencontrent, une molécule d'eau part (–OH + H → H₂O), les deux morceaux se soudent par le groupe ester –COO–. Fais tourner les molécules à la souris. Choisis l'acide et l'alcool, ou touche un arôme pour voir l'ester qui le donne.",
  aRetenir: "Acide carboxylique + alcool ⇌ ester + eau (réaction lente et limitée, catalysée par les ions H⁺). Le groupe ester –COO– relie la partie acide et la partie alcool. Nom d'un ester : [acide → …oate] de [alcool → …yle] (éthanoate de pentyle) : la partie « …oate » est R–COO–, la partie « …yle » est le groupe alkyle de l'alcool. L'équation conserve les atomes : M(ester) = M(acide) + M(alcool) − M(eau), soit − 18 g/mol. Beaucoup d'arômes de fruits sont des esters.",
  piege: "La partie de l'alcool devient le « de …yle » et celle de l'acide le « …oate » : l'éthanoate de méthyle et le méthanoate d'éthyle sont deux esters différents. L'oxygène du pont –O– de l'ester vient de l'alcool ; le –OH de l'acide part dans l'eau. Odeurs : indications usuelles, la perception varie d'une personne à l'autre ; les couples non listés n'ont pas d'odeur retenue ici.",
  build: function(k, S){
    var D = LABC, M3 = MOL3, c = k.canvas(540, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 310 + 10 + 106 + 10 : 10 + 64 + 10 + 340 + 10 + 106 + 10; });
    function stop(){ demo.stop(); }
    var ac = k.select("Acide carboxylique", ACI.map(function(a, i){ return [i, "acide " + a[0] + "oïque"]; }), 1, stop);
    var al = k.select("Alcool", ALC.map(function(a, i){ return [i, a[2]]; }), 4, stop);
    var vw = k.seg("Afficher", [["anim", "Réaction animée"], ["reac", "Réactifs"], ["est", "Ester"]], "anim", stop);
    var hs = k.toggle("Montrer les atomes d'hydrogène", true, stop);
    var demo = D.demo(k, function(){ vw.set("anim"); st.di = 0; st.t = 0; ac.set(AROM[0][1]); al.set(AROM[0][2]); });
    var ro = k.readouts(["Ester", "Formule brute", "Masse molaire", "Odeur"]);
    var nt = k.note("", "");
    var st = {T:0, t:0, di:0, v:{a:-0.3, b:0.3}, ph:0, drag:null, idle:9, key:"", m:null, hint:true}, G = {};
    var CYC = 14, FRU = AROM.slice(0, 6);
    c.pointer(function(type, pt){
      var chip = G.chips && G.chips.filter(function(q){ return pt.x > q.x && pt.x < q.x + q.w && pt.y > q.y && pt.y < q.y + q.h; })[0];
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : chip ? "pointer" : (pt.y > G.my && pt.y < G.my + G.mh ? "grab" : "default"); return; }
      if (type === "down"){
        if (chip){ stop(); ac.set(FRU[chip.k][1]); al.set(FRU[chip.k][2]); st.t = 0; render(); return; }
        if (pt.y > G.my && pt.y < G.my + G.mh){ stop(); st.drag = {x:pt.x, y:pt.y}; st.hint = false; }
      }
      if (type === "drag" && st.drag){ st.v.a += (pt.x - st.drag.x) * 0.012; st.v.b = D.clamp(st.v.b + (pt.y - st.drag.y) * 0.012, -1.3, 1.3); st.drag.x = pt.x; st.drag.y = pt.y; st.idle = 0; render(); }
      if (type === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i;
      var ia = +ac.value, ib = +al.value, A = ACI[ia], B = ALC[ib], na = A[1], nb = B[1], ne = na + nb, key = na + "_" + nb;
      if (key !== st.key){ st.key = key; st.m = estMol(na, nb); }
      var m = st.m, nom = esterName(ia, ib), od = ODEUR[key], Me = 14 * ne + 32, Ma = 14 * na + 32, Mb = 14 * nb + 18;
      /* étapes (s) : réactifs 0–2,6 · rencontre 2,6–4,6 · eau 4,6–7,6 · ester 7,6–14 */
      var t = vw.value === "reac" ? 1 : vw.value === "est" ? 9 : st.t % CYC;
      var D0 = 1.6, Dd, wa = 0, fade = 1;
      if (t < 2.6) Dd = D0; else if (t < 4.6) Dd = D.lerp(D0, 0.95, D.ease((t - 2.6) / 2)); else if (t < 7.6) Dd = D.lerp(0.95, 0, D.ease(D.clamp((t - 4.6) / 1.6, 0, 1))); else Dd = 0;
      if (t >= 4.6) wa = D.clamp((t - 4.6) / 3, 0, 1);
      var bondOld = 1 - D.clamp((t - 4.5) / 0.5, 0, 1), bondNew = D.clamp((t - 5.2) / 0.9, 0, 1), wFade = 1 - D.clamp((t - 6.8) / 0.8, 0, 1);
      if (vw.value === "anim" && t > CYC - 0.3) fade = 0.15 + 0.85 * D.clamp((CYC - t) / 0.3, 0, 1); if (vw.value === "anim" && t < 0.3) fade = Math.min(fade, 0.15 + 0.85 * t / 0.3);
      var stage = t < 2.6 ? "reac" : t < 4.6 ? "meet" : t < 7.6 ? "eau" : "est";
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, small = "C_{" + ne + "}H_{" + 2 * ne + "}O_{2} · M = " + Me + " g/mol" + (od ? " · odeur : " + od.split(" (")[0] : "");
      var bs = mob ? 22 : 25; while (bs > 16 && D.tw(ctx, nom, bs, 800) > W - 50) bs -= 1;
      var ss = 14; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5;
      D.head(ctx, 10, 10, W - 20, ch, nom, small, {bs:bs, ss:ss});
      var arq = AROM.filter(function(q){ return ACI[q[1]][1] === na && ALC[q[2]][1] === nb; })[0];
      if (arq){ var aw = D.tagW(ctx, arq[0], {s:13, dot:arq[3]}); if (D.tw(ctx, nom, bs, 800) + aw + 60 < W) D.tag(ctx, arq[0], W - 24 - aw / 2, 10 + ch * 0.36, {s:13, dot:arq[3], c:D.INK, bg:dk ? null : "#fff7e0", stroke:arq[3]}); }
      /* ---- molécules en 3D ---- */
      var my = 10 + ch + 10, mh = mob ? 310 : 340; G.my = my; G.mh = mh;
      D.card(ctx, 10, my, W - 20, mh, {fill:"rgba(255,255,255,.92)"});
      var extXZ = (m.M - 1) * 1.258 / 2 + Dd + 1.5, sc = Math.min((W - 56) / (2 * extXZ), (mh - 120) / 6.2, 52), cx = W / 2, cy = my + mh * 0.47;
      var showH = hs.value, bob = Math.sin(st.T * 1.6) * 0.1 * (Dd > 0.5 ? 1 : 0);
      var A2 = [], B2 = [], idx = {};
      function push(name, el, p, a, part, grp){ if (el === "H" && !showH && name.charAt(0) !== "w") return; idx[name] = A2.length; A2.push({el:el, p:p, a:a * fade, part:part, grp:grp}); }
      m.atoms.forEach(function(a, ai){ var B_ = a.part === "B" || a.part === "O", off = B_ ? Dd : -Dd, yy = B_ ? -bob : bob; push("a" + ai, a.el, [a.p[0] + off, a.p[1] + yy, a.p[2]], 1, a.part, a.g); });
      m.bonds.forEach(function(b){ if (idx["a" + b.i] == null || idx["a" + b.j] == null) return; if (b.part === "CO"){ if (bondNew > 0.02) B2.push({i:idx["a" + b.i], j:idx["a" + b.j], o:1, a:bondNew * fade}); return; } B2.push({i:idx["a" + b.i], j:idx["a" + b.j], o:b.o, a:fade}); });
      /* eau : O et H de l'acide, H de l'alcool ; elle monte vers le coin puis disparaît */
      var Oh0 = [m.w.Oh[0] - Dd, m.w.Oh[1] + bob, 0], Hh0 = [m.w.Hh[0] - Dd, m.w.Hh[1] + bob, m.w.Hh[2]], Ha0 = [m.w.Ha[0] + Dd, m.w.Ha[1] - bob, 0];
      var exitC = [(W / 2 - 52) / sc, (cy - (my + 58)) / sc, 0.5], ue = D.clamp((wa - 0.15) / 0.85, 0, 1), u1 = D.ease(D.clamp(ue / 0.4, 0, 1)), u2 = D.ease(D.clamp((ue - 0.4) / 0.6, 0, 1)), wc = [D.lerp(Oh0[0], exitC[0], u2), D.lerp(Oh0[1], exitC[1], u1), D.lerp(0, exitC[2], u1)];
      var wr = ue * 1.6, wH1 = [0.76 * Math.cos(wr), -0.59, 0.76 * Math.sin(wr)], wH2 = [-0.76 * Math.cos(wr), -0.59, -0.76 * Math.sin(wr)], uh = D.ease(D.clamp(wa / 0.3, 0, 1));
      var Hh = [D.lerp(Hh0[0], wc[0] + wH1[0], uh), D.lerp(Hh0[1], wc[1] + wH1[1], uh), D.lerp(Hh0[2], wc[2] + wH1[2], uh)];
      var Ha = [D.lerp(Ha0[0], wc[0] + wH2[0], uh), D.lerp(Ha0[1], wc[1] + wH2[1], uh), D.lerp(Ha0[2], wc[2] + wH2[2], uh)];
      if (wFade > 0.02){ push("wO", "O", wc, wFade); push("wH1", "H", Hh, wFade); push("wH2", "H", Ha, wFade);
        B2.push({i:idx.wO, j:idx.wH1, o:1, a:fade * wFade});
        if (bondOld > 0.02){ B2.push({i:idx["a" + m.C1], j:idx.wO, o:1, a:bondOld * fade}); if (idx["a" + m.Ob] != null) B2.push({i:idx["a" + m.Ob], j:idx.wH2, o:1, a:bondOld * fade}); }
        if (wa > 0.05) B2.push({i:idx.wO, j:idx.wH2, o:1, a:Math.min(1, wa * 3) * fade * wFade}); }
      /* halos doux sur les seuls atomes des groupes (dessinés sous les boules) */
      var GC = dk ? "#4fd0a0" : "#16a37a", GH = dk ? "#7fb2ff" : "#2f7fd1", GE = dk ? "#f0c060" : "#e0a400", GW = dk ? "#6fd6e6" : "#14a3c0";
      var halo = [];
      if (stage === "reac" || stage === "meet"){ ["a" + m.C1, "a" + m.Oc, "wO", "wH1"].forEach(function(nm2){ halo.push([nm2, GC]); }); ["a" + m.Ob, "wH2"].forEach(function(nm2){ halo.push([nm2, GH]); }); }
      else if (stage === "eau"){ ["wO", "wH1", "wH2"].forEach(function(nm2){ halo.push([nm2, GW]); }); if (bondNew > 0.3) ["a" + m.C1, "a" + m.Oc, "a" + m.Ob].forEach(function(nm2){ halo.push([nm2, GE]); }); }
      else ["a" + m.C1, "a" + m.Oc, "a" + m.Ob].forEach(function(nm2){ halo.push([nm2, GE]); });
      ctx.save(); ctx.beginPath(); ctx.rect(10, my, W - 20, mh); ctx.clip();
      halo.forEach(function(h){ var q = idx[h[0]]; if (q == null) return; var a = A2[q], p = M3.proj(a.p, st.v, sc, cx, cy), r = (a.el === "H" ? 0.24 : 0.4) * sc * 0.9 * p.s; D.glow(ctx, p.x, p.y, r * 2.4, h[1], 0.5 * (a.a == null ? 1 : a.a)); });
      var pr; D.raw(ctx, function(){ pr = M3.draw(ctx, A2, B2, st.v, {sc:sc, cx:cx, cy:cy, night:dk}); });
      ctx.restore();
      function P_(nm2){ return idx[nm2] != null ? pr[idx[nm2]] : null; }
      var hl = dk ? null : "rgba(255,255,255,.95)", LS = 14;
      /* étendue des parties : « …oate » = R–COO (pont compris), « de …yle » = groupe alkyle */
      function span(test){ var x0 = 1e9, x1 = -1e9, y1 = -1e9; pr.forEach(function(q, qi){ var a = A2[qi]; if (!a.part || a.a < 0.05 || !test(a)) return; x0 = Math.min(x0, q.x - q.r); x1 = Math.max(x1, q.x + q.r); y1 = Math.max(y1, q.y + q.r); }); return [x0, x1, y1]; }
      var molBot = -1e9; pr.forEach(function(q, qi){ if (A2[qi].part && A2[qi].a > 0.05) molBot = Math.max(molBot, q.y + q.r); });
      ctx.save(); ctx.globalAlpha = fade;
      if (stage === "reac" || stage === "meet"){
        var sA = span(function(a){ return a.part === "A"; }), sB = span(function(a){ return a.part === "B" || a.part === "O"; }), yN = Math.min(my + mh - 52, molBot + 22);
        var nA = "acide " + A[0] + "oïque", nB = B[2], wA = Math.max(D.tw(ctx, nA, LS, 800), D.tw(ctx, mob ? "groupe carboxyle" : "groupe carboxyle –COOH", 12, 700)), wB = Math.max(D.tw(ctx, nB, LS, 800), D.tw(ctx, mob ? "groupe hydroxyle" : "groupe hydroxyle –OH", 12, 700)), xA = D.clamp((sA[0] + sA[1]) / 2, 24 + wA / 2, W - 24 - wA / 2), xB = D.clamp((sB[0] + sB[1]) / 2, 24 + wB / 2, W - 24 - wB / 2);
        if (xA + wA / 2 + 10 > xB - wB / 2){ var mid = (xA + xB) / 2; xA = Math.max(24 + wA / 2, mid - 5 - wA / 2); xB = Math.min(W - 24 - wB / 2, mid + 5 + wB / 2); }
        D.T(ctx, nA, xA, yN, {s:LS, w:800, c:dk ? "#ff8a7e" : D.RED});
        D.T(ctx, nB, xB, yN, {s:LS, w:800, c:dk ? "#ffb35c" : "#b45309"});
        if (mob){ D.T(ctx, "groupe carboxyle", xA, yN + 18, {s:12, w:700, c:GC}); D.T(ctx, "–COOH", xA, yN + 33, {s:12, w:800, c:GC}); D.T(ctx, "groupe hydroxyle", xB, yN + 18, {s:12, w:700, c:GH}); D.T(ctx, "–OH", xB, yN + 33, {s:12, w:800, c:GH}); }
        else { D.T(ctx, "groupe carboxyle –COOH", xA, yN + 18, {s:12, w:700, c:GC}); D.T(ctx, "groupe hydroxyle –OH", xB, yN + 18, {s:12, w:700, c:GH}); }
      } else if (stage === "eau"){
        var pw = P_("wO"); if (pw && wFade > 0.1){ ctx.save(); ctx.globalAlpha = fade * wFade; /* au-dessus de la molécule ; à sa gauche quand la place manque sous la légende */
          var ly2 = pw.y - pw.r - 14, ql = D.clamp((my + 52 - ly2) / 16, 0, 1), wx = Math.min(pw.x - pw.r, P_("wH1") ? P_("wH1").x - P_("wH1").r : pw.x, P_("wH2") ? P_("wH2").x - P_("wH2").r : pw.x) - 8 - D.tw(ctx, "H_{2}O", 14, 800) / 2;
          D.T(ctx, "H_{2}O", D.lerp(pw.x, wx, ql), D.lerp(ly2, pw.y, ql), {s:14, w:800, c:GW, halo:hl, hw:4}); ctx.restore(); }
      }
      if (stage === "est" || (stage === "eau" && bondNew > 0.6)){
        /* étendue sur les atomes lourds (C, O) seulement : les H des deux parties se croisent en projection ; vue de derrière, les parties s'échangent */
        var sAo = span(function(a){ return a.el !== "H" && (a.part === "A" || a.part === "O"); }), sBo = span(function(a){ return a.el !== "H" && a.part === "B"; });
        var fl = sAo[0] + sAo[1] > sBo[0] + sBo[1], sL = fl ? sBo : sAo, sR = fl ? sAo : sBo;
        if (sL[1] > sR[0] - 8){ var m0 = (sL[1] + sR[0]) / 2; sL[1] = m0 - 4; sR[0] = m0 + 4; }
        sL[0] = Math.min(sL[0], sL[1] - 26); sR[1] = Math.max(sR[1], sR[0] + 26);
        { var yb = Math.min(my + mh - 44, molBot + 14), nA2 = A[0] + "oate", nB2 = (/^[aeiouéèêyh]/i.test(B[0]) ? "d'" : "de ") + B[0];
          ctx.save(); ctx.globalAlpha = fade * (stage === "est" ? D.clamp((t - 7.6) / 0.3 + 1, 0, 1) : D.clamp((bondNew - 0.6) / 0.4, 0, 1));
          var br = [[sAo, nA2, dk ? "#ff8a7e" : D.RED, A[0] === "méthan" ? "H–COO" : "R–COO"], [sBo, nB2, dk ? "#ffb35c" : "#b45309", "groupe alkyle"]];
          br.forEach(function(q){ q.w = Math.max(D.tw(ctx, q[1], 15, 800), D.tw(ctx, q[3], 12, 700)); q.x = D.clamp((q[0][0] + q[0][1]) / 2, 24 + q.w / 2, W - 24 - q.w / 2); });
          var bl = br[fl ? 1 : 0], bd = br[fl ? 0 : 1], ov = bl.x + bl.w / 2 + 12 - (bd.x - bd.w / 2); if (ov > 0){ bl.x = Math.max(24 + bl.w / 2, bl.x - ov / 2); bd.x = Math.max(bl.x + bl.w / 2 + 12 + bd.w / 2, bd.x); }
          br.forEach(function(q){ var x0 = q[0][0], x1 = q[0][1];
            D.line(ctx, [[x0, yb - 6], [x0, yb], [x1, yb], [x1, yb - 6]], q[2], 1.8);
            var tx = q.x;
            D.T(ctx, q[1], tx, yb + 13, {s:15, w:800, c:q[2]}); D.T(ctx, q[3], tx, yb + 31, {s:12, w:700, c:D.MUT}); });
          ctx.restore(); }
      }
      ctx.restore();
      /* légende d'étape, en couleur, centrée au-dessus */
      var cap = stage === "reac" ? ["acide carboxylique + alcool", D.BLUE] : stage === "meet" ? ["les groupes –COOH et –OH se rencontrent", D.ORANGE] : stage === "eau" ? ["–OH + H → H_{2}O : une molécule d'eau part", dk ? "#6fd6e6" : "#0e7490"] : ["ester formé : groupe –COO–", dk ? "#f0c060" : "#a16207"];
      var cfs = 15; while (cfs > 12 && D.tw(ctx, cap[0], cfs, 800) > W - 60) cfs -= 0.5;
      if (vw.value === "anim" || vw.value === "est" || vw.value === "reac") D.T(ctx, cap[0], W / 2, my + 20, {s:cfs, w:800, c:cap[1]});
      if (st.hint && !mob) D.T(ctx, "↻ fais tourner", W - 24, my + mh - 14, {s:11, w:700, c:D.MUT, a:"right"});
      /* ---- équation, bilan des masses, arômes ---- */
      var ey = my + mh + 10, eh = H - ey - 10; D.card(ctx, 10, ey, W - 20, eh);
      var eq = rAcid(na) + "–COOH + HO–" + rAlc(nb) + " ⇌ " + rAcid(na) + "–COO–" + rAlc(nb) + " + H_{2}O", efs = 14.5;
      while (efs > 11 && D.tw(ctx, eq, efs, 800) > W - 48) efs -= 0.5;
      D.T(ctx, eq, W / 2, ey + 18, {s:efs, w:800, c:D.INK});
      D.T(ctx, "M : " + Ma + " + " + Mb + " = " + Me + " + 18 g/mol", W / 2, ey + 39, {s:13, w:700, c:D.MUT});
      /* pastilles de fruits (une ligne) */
      G.chips = []; var avail = W - 48, chs = 12, dots = true, gap = 8;
      function totW(s3, d3){ var t3 = -gap; FRU.forEach(function(q){ t3 += D.tagW(ctx, q[0], {s:s3, dot:d3 ? q[3] : null}) + gap; }); return t3; }
      if (totW(12, true) > avail){ dots = false; if (totW(12, false) > avail){ chs = 11; if (totW(11, false) > avail) gap = 4; } }
      /* une ligne ; deux lignes de trois si elle dépasse la carte (téléphone) */
      var two = totW(chs, dots) > avail, chipRows = two ? [[0, 1, 2], [3, 4, 5]] : [[0, 1, 2, 3, 4, 5]]; if (two){ chs = 12; dots = true; gap = 8; }
      chipRows.forEach(function(row, ri){ var ws = row.map(function(qi){ return D.tagW(ctx, FRU[qi][0], {s:chs, dot:dots ? FRU[qi][3] : null}); }), xx = W / 2 - (ws.reduce(function(u, v){ return u + v; }, 0) + gap * (row.length - 1)) / 2, yy = two ? ey + eh - 39 + ri * 25 : ey + eh - 24;
        row.forEach(function(qi, ci){ var q = FRU[qi], on = ACI[q[1]][1] === na && ALC[q[2]][1] === nb, w2 = ws[ci];
          D.tag(ctx, q[0], xx + w2 / 2, yy, {s:chs, dot:dots ? q[3] : null, c:on ? D.INK : D.MUT, bg:on ? (dk ? "#24385a" : "#fff7e0") : null, stroke:on ? q[3] : null});
          G.chips.push({x:xx, y:yy - 12, w:w2, h:24, k:qi}); xx += w2 + gap; }); });
      /* ---- lectures ---- */
      ro.set(0, nom); ro.set(1, fb(ne, 2 * ne, 2)); ro.set(2, Me + " g/mol"); ro.set(3, od || "non indiquée ici");
      nt.set("Acide " + A[0] + "oïque (" + Ma + " g/mol) + " + B[2] + " (" + Mb + " g/mol) → " + nom + " (" + Me + " g/mol) + eau (18 g/mol) : " + (Ma + Mb) + " = " + Me + " + 18. Le –OH de l'acide et le H de l'alcool forment l'eau ; le pont –O– de l'ester vient de l'alcool.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.idle += dt; st.t += dt;
      if (!st.drag && st.idle > 2.5){ st.ph += dt * 0.4; st.v.a += (-0.3 + 0.38 * Math.sin(st.ph) - st.v.a) * Math.min(1, dt * 1.5); st.v.b += (0.3 - st.v.b) * Math.min(1, dt); }
      if (st.t >= CYC){ st.t -= CYC; if (demo.on && vw.value === "anim"){ st.di = (st.di + 1) % AROM.length; ac.set(AROM[st.di][1]); al.set(AROM[st.di][2]); } }
      render();
    });
    lp.play();
  }
});
})();
