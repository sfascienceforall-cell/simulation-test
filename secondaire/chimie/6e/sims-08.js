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
/* Chapitre 8 · Piles et potentiels standards */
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
/* BKV : bécher en volume du labo épuré (lot K2, 25/12/2026) : verre teinté, liquide en dégradé, ménisque, graduations, reflet doux le long de la paroi ; même bloc dans chaque fichier, le premier chargé sert */
window.BKV = window.BKV || (function(){
  var X = {};
  function body(ctx, x, y, w, h, close){ ctx.beginPath(); ctx.moveTo(x - 6, y - 3); ctx.quadraticCurveTo(x, y - 1, x, y + 6); ctx.lineTo(x, y + h - 9); ctx.quadraticCurveTo(x, y + h, x + 9, y + h); ctx.lineTo(x + w - 9, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 9); ctx.lineTo(x + w, y); if (close) ctx.closePath(); }
  function inner(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x + 2, y); ctx.lineTo(x + 2, y + h - 9); ctx.quadraticCurveTo(x + 2, y + h - 2, x + 9, y + h - 2); ctx.lineTo(x + w - 9, y + h - 2); ctx.quadraticCurveTo(x + w - 2, y + h - 2, x + w - 2, y + h - 9); ctx.lineTo(x + w - 2, y); ctx.closePath(); }
  /* o = {behind(ly), inside(ly), ticks (défaut vrai), shadow (défaut vrai)} ; renvoie la hauteur du liquide (y) */
  X.draw = function(ctx, D, x, y, w, h, lvl, fill, o){
    o = o || {}; var ly = y + h - (h - 4) * lvl, dk = D.dk(ctx);
    if (o.shadow !== false) D.shadow(ctx, x + w / 2, y + h + 4, w * 0.58, 6, 0.24);
    D.raw(ctx, function(){
      ctx.save(); inner(ctx, x, y, w, h); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(160,190,230,.12)"], [0.5, "rgba(160,190,230,.04)"], [1, "rgba(160,190,230,.12)"]] : [[0, "rgba(206,220,236,.55)"], [0.5, "rgba(250,252,255,.30)"], [1, "rgba(206,220,236,.55)"]]); ctx.fill(); ctx.restore();
    });
    if (o.behind) o.behind(ly);
    ctx.save(); inner(ctx, x, y, w, h); ctx.clip();
    D.raw(ctx, function(){ ctx.fillStyle = fill; ctx.fillRect(x, ly, w, y + h - ly);
      ctx.fillStyle = D.lin(ctx, 0, ly, 0, y + h, dk ? [[0, "rgba(255,255,255,.10)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(0,0,0,.18)"]] : [[0, "rgba(255,255,255,.35)"], [0.25, "rgba(255,255,255,0)"], [1, "rgba(10,40,80,.10)"]]); ctx.fillRect(x, ly, w, y + h - ly);
      ctx.fillStyle = dk ? "rgba(230,240,255,.35)" : "rgba(255,255,255,.85)"; ctx.fillRect(x, ly - 0.5, w, 1.6);
      ctx.fillStyle = dk ? "rgba(0,0,0,.15)" : "rgba(10,40,80,.07)"; ctx.fillRect(x, ly + 1.1, w, 1.4); });
    if (o.inside) o.inside(ly);
    ctx.restore();
    D.raw(ctx, function(){
      /* fond épais */
      ctx.save(); inner(ctx, x, y, w, h); ctx.clip(); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(120,145,175,.16)"; ctx.fillRect(x, y + h - 6, w, 6); ctx.restore();
      /* reflet : halo allongé, très doux, le long de la paroi droite (s'éteint en haut et en bas) */
      var rcx = x + w - 11, rcy = y + h * 0.52, rw = 9, rh2 = h * 0.4;
      ctx.save(); ctx.translate(rcx, rcy); ctx.scale(1, rh2 / rw);
      var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rw); g.addColorStop(0, dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.62)"); g.addColorStop(0.55, dk ? "rgba(220,235,255,.07)" : "rgba(255,255,255,.28)"); g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rw, 0, 6.2832); ctx.fill(); ctx.restore();
      /* paroi gauche : léger liseré clair (épaisseur du verre) */
      ctx.strokeStyle = dk ? "rgba(220,235,255,.10)" : "rgba(255,255,255,.7)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x + 3.5, y + 8); ctx.lineTo(x + 3.5, y + h - 10); ctx.stroke();
      /* contour */
      body(ctx, x, y, w, h); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
      /* graduations */
      if (o.ticks !== false) for (var i = 1; i <= 4; i++){ var gy = y + h - i * (h - 8) / 5.2; ctx.strokeStyle = dk ? "rgba(200,215,235,.35)" : "rgba(19,35,58,.32)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 7, gy); ctx.lineTo(x + (i % 2 ? 14 : 20), gy); ctx.stroke(); }
    });
    return ly;
  };
  return X;
})();
(function(){
function gcd(a, b){ return b ? gcd(b, a % b) : a; }
var MET = [
  {s: "Mg", ion: "Mg²⁺", E: -2.37, n: 2, M: 24},
  {s: "Al", ion: "Al³⁺", E: -1.66, n: 3, M: 27},
  {s: "Zn", ion: "Zn²⁺", E: -0.76, n: 2, M: 65},
  {s: "Fe", ion: "Fe²⁺", E: -0.44, n: 2, M: 56},
  {s: "Pb", ion: "Pb²⁺", E: -0.13, n: 2, M: 207},
  {s: "Cu", ion: "Cu²⁺", E: 0.34, n: 2, M: 63.5},
  {s: "Ag", ion: "Ag⁺", E: 0.80, n: 1, M: 108}
];
SFA.sim({
  id: "c6-c08-pile", ch: "c08", tag: "Classique",
  titre: "Une pile : deux demi-piles, un pont salin, un voltmètre",
  resume: "Associe deux métaux : lis la f.é.m., le sens des électrons et des ions, et vois les électrodes s'user ou grossir.",
  but: "Choisis deux couples métal/ion. Le métal le moins noble est l'anode (−). Enlève le pont salin pour voir le circuit s'arrêter. Fais avancer la pile avec le curseur.",
  aRetenir: "Anode (−) : oxydation, le métal au plus petit E° perd des électrons. Cathode (+) : réduction, le cation du couple au plus grand E° capte des électrons. f.é.m. = E°(cathode) − E°(anode). Les électrons circulent dans le fil de l'anode vers la cathode ; dans le pont salin, les ions circulent (anions vers l'anode, cations vers la cathode) et ferment le circuit.",
  piege: "Les électrons ne traversent pas la solution ni le pont salin : ce sont les ions qui y passent. Et la f.é.m. ne dépend pas de la taille des électrodes ni de la quantité de solution (conditions standards), mais la durée de fonctionnement, oui.",
  build: function(k, S){
    var c = k.canvas(350), P = S.draw.palette, t = 0;
    var a = k.select("Couple 1", MET.map(function(m, i){ return [i, m.ion + "/" + m.s + " (" + S.fmt(m.E, 2) + " V)"]; }), 2);
    var b = k.select("Couple 2", MET.map(function(m, i){ return [i, m.ion + "/" + m.s + " (" + S.fmt(m.E, 2) + " V)"]; }), 5);
    var pont = k.toggle("Pont salin en place", true);
    var ne = k.slider("Électrons échangés (durée de fonctionnement)", 0, 20, 1, 5, "mmol");
    var ro = k.readouts(["f.é.m.", "Notation de la pile", "Δm de l'anode (−)", "Δm de la cathode (+)"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt){ t += dt; k.redraw(); }); lp.play();
    function beaker(x, y, w, h, col, lab, metal, sign){
      var ctx = c.ctx;
      ctx.fillStyle = col; ctx.fillRect(x, y + 30, w, h - 30); ctx.strokeStyle = P.ink; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y); ctx.stroke();
      ctx.fillStyle = "#9aa5b1"; ctx.fillRect(x + w / 2 - 8, y - 22, 16, h - 6); ctx.strokeStyle = P.ink; ctx.lineWidth = 1.5; ctx.strokeRect(x + w / 2 - 8, y - 22, 16, h - 6);
      S.draw.text(c, lab, x + w / 2, y + h + 16, {size: 13, color: P.ink});
      S.draw.text(c, metal + " (" + sign + ")", x + w / 2, y + 60, {size: 13, color: P.ink, bg: "rgba(255,255,255,.8)"});
    }
    k.draw(function(){
      c.clear();
      var A = MET[a.value], B = MET[b.value], ctx = c.ctx;
      if (A === B){ S.draw.text(c, "Choisis deux couples différents.", c.W / 2, c.H / 2, {size: 15, color: P.red}); nt.set("Une pile a besoin de deux couples différents.", "warn"); ro.set(0, "0"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—"); return; }
      var lo = A.E < B.E ? A : B, hi = A.E < B.E ? B : A, fem = hi.E - lo.E;
      var L = lo.n * hi.n / gcd(lo.n, hi.n), nlo = L / lo.n, nhi = L / hi.n;
      var bw = Math.min(150, (c.W - 90) / 2.2), by = 132, bh = 150, xl = 24, xr = c.W - 24 - bw;
      beaker(xl, by, bw, bh, "rgba(120,170,230,.22)", "solution de " + lo.ion, lo.s, "−", "");
      beaker(xr, by, bw, bh, "rgba(120,170,230,.22)", "solution de " + hi.ion, hi.s, "+", "");
      /* fil */
      var yw = 76, x1 = xl + bw / 2, x2 = xr + bw / 2;
      S.draw.line(c, x1, by - 22, x1, yw, P.ink, 2); S.draw.line(c, x1, yw, x2, yw, P.ink, 2); S.draw.line(c, x2, yw, x2, by - 22, P.ink, 2);
      var vx = c.W / 2, vy = yw;
      ctx.fillStyle = "#fff"; ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(vx, vy, 20, 0, 7); ctx.fill(); ctx.stroke();
      S.draw.text(c, pont.value ? "V" : "0", vx, vy, {size: 15, color: P.ink});
      S.draw.text(c, pont.value ? S.fmt(fem, 2) + " V" : "0 V (ouvert)", vx, vy - 34, {size: 14, color: pont.value ? P.green : P.red});
      /* électrons */
      if (pont.value){
        var path = [[x1, by - 22], [x1, yw], [vx - 20, yw], [vx + 20, yw], [x2, yw], [x2, by - 22]], tot = 0, segs = [], i;
        for (i = 0; i < path.length - 1; i++){ var d = Math.hypot(path[i + 1][0] - path[i][0], path[i + 1][1] - path[i][1]); segs.push(d); tot += d; }
        for (var j = 0; j < 9; j++){
          var s = ((t * 60 + j * tot / 9) % tot), q = 0;
          for (i = 0; i < segs.length; i++){ if (s <= q + segs[i]){ var f = (s - q) / segs[i]; if (!(i === 2)) S.draw.dot(c, path[i][0] + (path[i + 1][0] - path[i][0]) * f, path[i][1] + (path[i + 1][1] - path[i][1]) * f, 3.6, P.acc); break; } q += segs[i]; }
        }
        S.draw.text(c, "e⁻ →", x1 + 40, yw - 12, {size: 12, color: P.acc});
      }
      /* pont salin */
      var py = by + 8;
      ctx.save(); ctx.strokeStyle = pont.value ? P.amber : P.light; ctx.lineWidth = 10; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xl + bw - 24, by + 40); ctx.lineTo(xl + bw - 24, py); ctx.lineTo(xr + 24, py); ctx.lineTo(xr + 24, by + 40); ctx.stroke(); ctx.restore();
      if (pont.value){ S.draw.text(c, "pont salin", c.W / 2, py - 14, {size: 12, color: P.amber}); S.draw.text(c, "← anions", c.W / 2 - 18, py + 18, {size: 12, color: P.red}); S.draw.text(c, "cations →", c.W / 2 + 22, py + 36, {size: 12, color: P.acc}); }
      S.draw.text(c, "ANODE (−)", xl + bw / 2, 12, {size: 12, color: P.red}); S.draw.text(c, "CATHODE (+)", xr + bw / 2, 12, {size: 12, color: P.green});
      var dlo = pont.value ? -ne.value * (1 / lo.n) * lo.M : 0, dhi = pont.value ? ne.value * (1 / hi.n) * hi.M : 0;
      ro.set(0, pont.value ? S.fmt(fem, 2) + " V" : "0 V (ouvert)"); ro.set(1, "(−) " + lo.s + " | " + lo.ion + " ‖ " + hi.ion + " | " + hi.s + " (+)");
      ro.set(2, S.fmt(dlo, 0) + " mg"); ro.set(3, (dhi >= 0 ? "+" : "") + S.fmt(dhi, 0) + " mg");
      nt.set(pont.value ? (nlo > 1 ? nlo + " " : "") + lo.s + " + " + (nhi > 1 ? nhi + " " : "") + hi.ion + " → " + (nlo > 1 ? nlo + " " : "") + lo.ion + " + " + (nhi > 1 ? nhi + " " : "") + hi.s + " (" + L + " e⁻ échangés ; f.é.m. = " + S.fmt(hi.E, 2) + " − (" + S.fmt(lo.E, 2) + ") = " + S.fmt(fem, 2) + " V)" : "Sans pont salin, les ions ne peuvent plus circuler : le circuit est ouvert, aucun courant, aucune usure.", pont.value ? "ok" : "warn");
    });
  }
});

/* ---------- échelle des potentiels et pile : réaction prévue animée (refonte lot K2, v2 25/12/2026) ---------- */
var CPL = [
  {s:"Li⁺/Li", E:-3.04, ox:"Li⁺", rd:"Li", n:1, kx:1, mc:"#c9ced6", sc:null, nm:"lithium"},
  {s:"Mg²⁺/Mg", E:-2.37, ox:"Mg²⁺", rd:"Mg", n:2, kx:1, mc:"#b8bec6", sc:null, nm:"magnésium"},
  {s:"Al³⁺/Al", E:-1.66, ox:"Al³⁺", rd:"Al", n:3, kx:1, mc:"#c7ccd2", sc:null, nm:"aluminium"},
  {s:"Zn²⁺/Zn", E:-0.76, ox:"Zn²⁺", rd:"Zn", n:2, kx:1, mc:"#9aa6b2", sc:null, nm:"zinc"},
  {s:"Fe²⁺/Fe", E:-0.44, ox:"Fe²⁺", rd:"Fe", n:2, kx:1, mc:"#7c7068", sc:[140, 192, 132, 0.42], nm:"fer"},
  {s:"Ni²⁺/Ni", E:-0.26, ox:"Ni²⁺", rd:"Ni", n:2, kx:1, mc:"#a3a08f", sc:[80, 170, 110, 0.42], nm:"nickel"},
  {s:"Pb²⁺/Pb", E:-0.13, ox:"Pb²⁺", rd:"Pb", n:2, kx:1, mc:"#6f7580", sc:null, nm:"plomb"},
  {s:"H⁺/H₂", E:0.00, ox:"H⁺", rd:"H_{2}", n:2, kx:2, mc:"#d8dde3", sc:null, nm:"platine", gas:true},
  {s:"Cu²⁺/Cu", E:0.34, ox:"Cu²⁺", rd:"Cu", n:2, kx:1, mc:"#c8743a", sc:[47, 127, 209, 0.5], nm:"cuivre"},
  {s:"Ag⁺/Ag", E:0.80, ox:"Ag⁺", rd:"Ag", n:1, kx:1, mc:"#d5dae0", sc:null, nm:"argent"},
  {s:"Au³⁺/Au", E:1.50, ox:"Au³⁺", rd:"Au", n:3, kx:1, mc:"#d9a520", sc:[230, 190, 60, 0.42], nm:"or"}
];
function coefE(k2, sp){ return (k2 > 1 ? k2 + " " : "") + sp; }
function eqPile(lo, hi){ var L = lo.n * hi.n / gcd(lo.n, hi.n), a = L / hi.n, b = L / lo.n;
  return {L:L, a:a, b:b, txt:coefE(a * hi.kx, hi.ox) + " + " + coefE(b, lo.rd) + " → " + coefE(a, hi.rd) + " + " + coefE(b * lo.kx, lo.ox),
    an:coefE(1, lo.rd) + " = " + coefE(lo.kx, lo.ox) + " + " + (lo.n > 1 ? lo.n + " " : "") + "e⁻", ca:coefE(hi.kx, hi.ox) + " + " + (hi.n > 1 ? hi.n + " " : "") + "e⁻ = " + hi.rd}; }
function notP(c0){ return c0.gas ? "Pt | H_{2} | H⁺" : c0.rd + " | " + c0.ox; }
SFA.sim({
  id: "c6-c08-echelle", ch: "c08", tag: "Classique",
  titre: "L'échelle des potentiels : prévoir la réaction et la f.é.m. d'une pile",
  resume: "Choisis deux couples sur l'échelle des potentiels standards : la pile se construit, le voltmètre affiche la f.é.m. et la réaction prévue (règle du gamma) se déroule sous tes yeux.",
  but: "Touche deux couples sur l'échelle (ou utilise les listes). Le couple du bas fournit l'anode (−), où le réducteur s'oxyde ; celui du haut la cathode (+), où l'oxydant se réduit. Regarde la pile fonctionner : électrons dans le fil, ions dans le pont salin, électrode qui se ronge et dépôt qui grossit. La flèche de l'échelle relie l'oxydant le plus fort au réducteur le plus fort.",
  aRetenir: "f.é.m. (tension à vide) = E°(cathode) − E°(anode) = E°(haut) − E°(bas). Sur l'échelle, l'oxydant du couple le plus haut réagit spontanément avec le réducteur du couple le plus bas (règle du « gamma ») : c'est la réaction de la pile. Les électrons vont de l'anode (−) vers la cathode (+) dans le fil ; dans le pont salin, les anions vont vers l'anode et les cations vers la cathode. L'électrode standard à hydrogène (H⁺/H₂, sur platine) est la référence : 0,00 V.",
  piege: "Ne dis pas « E° plus petit = pile plus faible » : seule la différence compte. Deux couples proches (Zn²⁺/Zn et Fe²⁺/Fe : 0,32 V) donnent une pile de faible f.é.m., même s'ils sont tous deux négatifs. Valeurs de E° arrondies à 0,01 V (25 °C, conditions standards) ; sur l'échelle, les couples sont rangés à intervalles réguliers, l'espacement n'est pas proportionnel à E°. Le lithium réagit avec l'eau : une demi-pile Li⁺/Li n'existe pas en solution aqueuse (modèle).",
  build: function(k, S){
    var D = LABC, c = k.canvas(594, {studio:true});
    c.nightMap = {"#c9d3df":"#c9d3df", "#16243a":"#16243a", "rgba(230,240,255,.8)":"rgba(230,240,255,.8)"};   /* couleurs de nuit déjà choisies ici : ne pas les traduire une seconde fois */
    D.adapt(c, function(w){ return 10 + 64 + 10 + 500 + 10; });
    function stop(){ demo.stop(); }
    var sa = k.select("Couple A", CPL.map(function(p, i){ return [i, p.s + " (" + fx2(p.E) + " V)"]; }), 3, function(){ stop(); st.t = 0; st.last = 0; });
    var sb = k.select("Couple B", CPL.map(function(p, i){ return [i, p.s + " (" + fx2(p.E) + " V)"]; }), 8, function(){ stop(); st.t = 0; st.last = 1; });
    var demo = D.demo(k, function(){ st.di = 0; st.t = 0; sa.set(DEMO[0][0]); sb.set(DEMO[0][1]); });
    var ro = k.readouts(["f.é.m.", "Anode (−)", "Cathode (+)", "Notation de la pile"]);
    var nt = k.note("", "");
    var st = {T:0, t:0, di:0, last:1, hint:true}, G = {};
    var DEMO = [[3, 8], [1, 8], [3, 7], [7, 9], [4, 9], [6, 8], [2, 10]];
    function parE(v){ return v < 0 ? "(" + fx2(v) + ")" : fx2(v); }
    function fx2(v){ var s = Math.abs(v).toFixed(2).replace(".", ","); return (v < 0 ? "−" : "") + s; }
    function rnd(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
    c.pointer(function(type, pt){
      var hit = null; if (G.rows && pt.x > G.sx0 && pt.x < G.sx1){ G.rows.forEach(function(r){ if (Math.abs(r.y - pt.y) < 15) hit = r.i; }); }
      if (type === "move"){ c.cv.style.cursor = hit != null ? "pointer" : "default"; return; }
      if (type === "down" && hit != null){ stop(); st.hint = false; if (hit === +sa.value || hit === +sb.value) return; if (st.last === 0){ sb.set(hit); st.last = 1; } else { sa.set(hit); st.last = 0; } st.t = 0; render(); }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i;
      var A = CPL[+sa.value], B = CPL[+sb.value], same = A === B, hi = A.E >= B.E ? A : B, lo = A.E >= B.E ? B : A, fem = hi.E - lo.E, R = same ? null : eqPile(lo, hi);
      var u = (st.t % 9) / 9, uu = D.ease(Math.min(1, u / 0.85));
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = same ? "f.é.m. = 0 V" : "f.é.m. = " + fx2(fem) + " V", small = same ? "même couple : pas de pile" : "E°(" + hi.s + ") − E°(" + lo.s + ") = " + fx2(hi.E) + " − " + parE(lo.E) + " = " + fx2(fem) + " V";
      var ss = 14; while (ss > 11 && D.tw(ctx, small, ss, 700) > W - 44) ss -= 0.5;
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 23 : 26, ss:ss, sc:D.INK});
      var top = 10 + ch + 10, pwid = Math.round((W - 30) * 0.58), pc = {x:10, y:top, w:pwid, h:500}, sc0 = {x:20 + pwid, y:top, w:W - 30 - pwid, h:500};
      /* ---- échelle des potentiels : un couple par ligne, rangés par E° croissant ---- */
      D.card(ctx, sc0.x, sc0.y, sc0.w, sc0.h, {fill:"rgba(255,255,255,.92)"});
      var ax = sc0.x + Math.round(sc0.w * (sc0.w < 170 ? 0.39 : 0.4)), RH = Math.min(32, (sc0.h - 120) / 10), y0 = sc0.y + 58, LS = sc0.w < 150 ? 12.5 : sc0.w < 170 ? 13 : 14, VS = sc0.w < 170 ? 11.5 : 13;
      var hs0 = sc0.w < 170 ? 11 : 12, wOx = D.tw(ctx, "oxydants", hs0, 800), wRd = D.tw(ctx, "réducteurs", hs0, 800), xOx = Math.max(sc0.x + 8 + wOx, ax - 10), xRd = Math.min(sc0.x + sc0.w - 8 - wRd, ax + 10);
      D.T(ctx, "oxydants", xOx, sc0.y + 18, {s:hs0, w:800, c:D.RED, a:"right"}); D.T(ctx, "réducteurs", xRd, sc0.y + 18, {s:hs0, w:800, c:D.BLUE, a:"left"});
      D.T(ctx, "E° (V)", sc0.x + sc0.w - 10, sc0.y + 36, {s:11, w:800, c:D.MUT, a:"right"});
      var yLast = y0 + (CPL.length - 1) * RH;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0 - 14, 0, yLast + 14, dk ? [[0, "#7a2a2a"], [0.5, "#2c3849"], [1, "#203a66"]] : [[0, "#f4c7c3"], [0.5, "#e6eaf0"], [1, "#c7d9ef"]]); D.rr(ctx, ax - 4, y0 - 14, 8, yLast - y0 + 28, 4); ctx.fill(); });
      D.arrow(ctx, ax, yLast + 16, ax, y0 - 24, dk ? "#8a97aa" : "#5f6b7a", 1.4, 7);
      var rows = [], fade = demo.on;
      for (i = CPL.length - 1; i >= 0; i--) rows.push({i:i, y:y0 + (CPL.length - 1 - i) * RH});
      G.rows = rows; G.sx0 = sc0.x; G.sx1 = sc0.x + sc0.w;
      /* règle du gamma : flèche droite, en diagonale, de l'oxydant du haut vers le réducteur du bas ; liseré blanc ; dessinée sous les graduations */
      var rh = null, rl = null, SX = sc0.w < 170 ? 17 : 19, GX = sc0.w < 170 ? 10 : 12;   /* symboles à SX px de l'axe : la flèche (± GX px, plus 5 px de liseré ou de pointe) ne les touche pas */
      if (!same){ rh = rows.filter(function(r){ return r.i === CPL.indexOf(hi); })[0]; rl = rows.filter(function(r){ return r.i === CPL.indexOf(lo); })[0];
        var gx0 = ax - GX, gy0 = rh.y + 8, gx1 = ax + GX, gy1 = rl.y - 9, LW = dk ? "#16243a" : "#ffffff";
        D.arrow(ctx, gx0, gy0, gx1, gy1 + 1.5, LW, 7, 14); D.arrow(ctx, gx0, gy0, gx1, gy1, D.GREEN, 3.5, 11); }
      rows.forEach(function(r){ var p = CPL[r.i], sel = !same && (p === hi || p === lo), col = sel ? (p === hi ? D.GREEN : D.RED) : (fade ? D.MUT : D.INK);
        if (sel) D.raw(ctx, function(){ ctx.fillStyle = dk ? D.rgba(D.nhex(col), 0.18) : D.rgba(col, 0.09); D.rr(ctx, sc0.x + 6, r.y - 11, sc0.w - 12, 22, 11); ctx.fill(); });
        D.line(ctx, [[ax - 7, r.y], [ax + 7, r.y]], sel ? col : (dk ? "#8a97aa" : "#6f7a88"), sel ? 2.6 : 1.4);
        D.T(ctx, p.ox, ax - SX, r.y, {s:LS, w:sel ? 800 : 700, c:col, a:"right"});
        D.T(ctx, p.rd, ax + SX, r.y, {s:LS, w:sel ? 800 : 700, c:col, a:"left"});
        D.T(ctx, fx2(p.E), sc0.x + sc0.w - (sc0.w < 170 ? 8 : 10), r.y, {s:VS, w:sel ? 800 : 600, c:sel ? col : D.MUT, a:"right"}); });
      if (!same) D.T(ctx, "réagit avec", ax + SX, rh.y + RH / 2 + 1, {s:11, w:800, c:D.GREEN, a:"left", halo:dk ? null : "rgba(255,255,255,.95)", hw:3});
      if (D.tw(ctx, "espacement non proportionnel", 11, 600) < sc0.w - 12) D.T(ctx, "espacement non proportionnel", sc0.x + sc0.w / 2, sc0.y + sc0.h - 32, {s:11, w:600, c:D.MUT}); else { D.T(ctx, "espacement non", sc0.x + sc0.w / 2, sc0.y + sc0.h - 46, {s:11, w:600, c:D.MUT}); D.T(ctx, "proportionnel", sc0.x + sc0.w / 2, sc0.y + sc0.h - 32, {s:11, w:600, c:D.MUT}); }
      if (st.hint) D.T(ctx, "touche deux couples", sc0.x + sc0.w / 2, sc0.y + sc0.h - 13, {s:11, w:800, c:D.BLUE});
      /* ---- pile ---- */
      D.card(ctx, pc.x, pc.y, pc.w, pc.h, {fill:"rgba(255,255,255,.92)"});
      if (same){ D.T(ctx, "choisis deux couples", pc.x + pc.w / 2, pc.y + 192, {s:14, w:800, c:D.RED}); D.T(ctx, "différents", pc.x + pc.w / 2, pc.y + 212, {s:14, w:800, c:D.RED}); }
      else {
        var cxL = pc.x + pc.w * 0.25, cxR = pc.x + pc.w * 0.75, bw = Math.min(118, pc.w * 0.38), bh = 168, byT = pc.y + 112, wireY = pc.y + 30, eTop = wireY + 10, eBot = byT + bh - 14;
        /* fil et voltmètre */
        var path = [[cxL, eTop], [cxL, wireY], [cxR, wireY], [cxR, eTop]];
        D.line(ctx, path, dk ? "#c9d3df" : "#2b333d", 2.4);
        var vw = Math.min(70, cxR - cxL - 30), vh = 28; D.box(ctx, pc.x + pc.w / 2 - vw / 2, wireY - vh / 2, vw, vh, "#e6eaf0", 8); D.lcd(ctx, pc.x + pc.w / 2 - vw / 2 + 4, wireY - vh / 2 + 4, vw - 8, vh - 8, fx2(fem) + " V", 13);
        /* électrons (≈ 10 px, sans contour) dans le fil, de l'anode vers la cathode */
        for (i = 0; i < 5; i++){ var f = (st.T * 0.16 + i / 5) % 1, ep = D.along(path, f); if (Math.abs(ep[0] - pc.x - pc.w / 2) < vw / 2 + 4 && Math.abs(ep[1] - wireY) < 4) continue;
          D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,210,122,.3)" : "rgba(242,182,31,.28)"; ctx.beginPath(); ctx.arc(ep[0], ep[1], 7.5, 0, 6.2832); ctx.fill(); ctx.fillStyle = dk ? "#ffd27a" : "#f2b61f"; ctx.beginPath(); ctx.arc(ep[0], ep[1], 5, 0, 6.2832); ctx.fill(); }); }
        D.T(ctx, "e⁻ →", (cxL + pc.x + pc.w / 2 - vw / 2) / 2, wireY - 15, {s:13, w:800, c:D.ORANGE});
        /* pont salin : tube en U, ions sur deux voies décalées */
        var brT = byT - 16, bL = cxL + bw * 0.3, bR = cxR - bw * 0.3, brB = byT + bh * 0.55, bp = [[bL, brB], [bL, brT], [bR, brT], [bR, brB]];
        D.line(ctx, bp, dk ? "rgba(220,200,150,.55)" : "rgba(214,190,120,.75)", 14); D.line(ctx, bp, dk ? "rgba(255,240,200,.18)" : "rgba(255,250,235,.9)", 9);
        for (i = 0; i < 4; i++){ var fc = (st.T * 0.07 + i / 4) % 1, pa = D.along(bp, fc), pn = D.along(bp, 1 - ((st.T * 0.07 + i / 4 + 0.12) % 1));
          var oa = [pa[1] === brT ? 0 : 0, pa[1] < brT + 1 ? -3.5 : 0], on2 = [0, pn[1] < brT + 1 ? 3.5 : 0];
          var dxa = Math.abs(pa[0] - bL) < 1 ? 3.5 : Math.abs(pa[0] - bR) < 1 ? -3.5 : 0, dxn = Math.abs(pn[0] - bL) < 1 ? -3.5 : Math.abs(pn[0] - bR) < 1 ? 3.5 : 0;
          D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffb35c" : "#e08a1e"; ctx.beginPath(); ctx.arc(pa[0] + dxa, pa[1] + oa[1], 4.6, 0, 6.2832); ctx.fill(); ctx.fillStyle = dk ? "#b69cff" : "#6236c4"; ctx.beginPath(); ctx.arc(pn[0] + dxn, pn[1] + on2[1], 4.6, 0, 6.2832); ctx.fill(); }); }
        D.T(ctx, "pont salin", pc.x + pc.w / 2, brT - 20, {s:12, w:800, c:D.MUT});
        /* demi-piles : électrode sous la teinte du liquide (dépôt granuleux, zinc piqué), bécher en volume */
        function half(cx, cp, anode){
          var x = cx - bw / 2, sol = cp.sc ? cp.sc.slice() : [205, 226, 244, 0.6];
          if (!anode && cp.sc) sol[3] = cp.sc[3] * (1 - 0.45 * uu);
          var fill = "rgba(" + sol[0] + "," + sol[1] + "," + sol[2] + "," + (dk ? sol[3] * 0.8 : sol[3]) + ")";
          var pw0 = Math.max(14, bw * 0.15), pw = anode && !cp.gas ? pw0 * (1 - 0.25 * uu) : pw0, px = cx - pw / 2;
          var lyE = 0;
          BKV.draw(ctx, D, x, byT, bw, bh, 0.72, fill, {ticks:false, inside:function(ly){ lyE = ly;
            if (cp.gas) for (var j = 0; j < 8; j++){ var v = (st.T * 0.5 + j / 8) % 1, yb = anode ? eBot + 5 - v * (eBot + 5 - ly - 4) : eBot - v * (eBot - ly - 4), xb = cx + (j % 2 ? 1 : -1) * (pw / 2 + 4 + (j % 3) * 2.2) * (anode ? Math.min(1, v * 6) : 1);
              ctx.save(); ctx.globalAlpha = 1 - v * (anode ? 0.8 : 0.6); ctx.strokeStyle = dk ? "rgba(230,240,255,.8)" : "rgba(50,70,100,.55)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(xb, yb, 2.2 + (j % 3) * 0.8, 0, 6.2832); ctx.stroke(); ctx.restore(); }
          }});
          /* électrode, dessinée devant le liquide puis voilée d'une teinte légère (≤ 22 %) : le métal garde sa couleur */
          var dep = !anode && !cp.gas ? Math.min(pw0 * 0.075, 0.4 + pw0 * 0.075 * uu) * Math.min(1, uu * 3) : 0;
          D.raw(ctx, function(){
            ctx.fillStyle = D.lin(ctx, px, 0, px + pw, 0, [[0, D.shade(cp.mc, -0.2)], [0.45, D.shade(cp.mc, 0.35)], [1, D.shade(cp.mc, -0.3)]]); D.rr(ctx, px, eTop, pw, eBot - eTop, 2); ctx.fill();
            if (anode && !cp.gas){ var npit = Math.round(30 * uu); ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(40,48,60,.42)"; for (var j = 0; j < npit; j++){ var yy = lyE + 6 + rnd(j, 3) * (eBot - lyE - 10), xx = px + 2 + rnd(j, 4) * (pw - 4); ctx.beginPath(); ctx.ellipse(xx, yy, 1.2 + rnd(j, 5) * 0.9, 0.9 + rnd(j, 6) * 0.7, 0, 0, 6.2832); ctx.fill(); } }
            if (dep > 0.05){ /* dépôt du métal de la cathode : même teinte, grain fin, épaisseur ≤ 7,5 % de chaque côté */
              ctx.fillStyle = D.lin(ctx, px - dep, 0, px + pw + dep, 0, [[0, D.shade(cp.mc, -0.12)], [0.5, D.shade(cp.mc, 0.22)], [1, D.shade(cp.mc, -0.18)]]); D.rr(ctx, px - dep, lyE + 3, pw + 2 * dep, eBot - lyE - 3 + dep, 2); ctx.fill();
              var ng = Math.round(160 * Math.min(1, uu * 1.5)); for (var j2 = 0; j2 < ng; j2++){ ctx.fillStyle = D.shade(cp.mc, rnd(j2, 10) * 0.4 - 0.18); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(px - dep + rnd(j2, 9) * (pw + 2 * dep), lyE + 4 + rnd(j2, 7) * (eBot - lyE - 5), 0.45 + rnd(j2, 11) * 0.6, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; }
            ctx.strokeStyle = dk ? "rgba(0,0,0,.4)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; D.rr(ctx, px - dep, eTop, pw + 2 * dep, eBot - eTop + dep, 2); ctx.stroke();
            ctx.fillStyle = "rgba(" + sol[0] + "," + sol[1] + "," + sol[2] + "," + Math.min(0.22, sol[3] * 0.5) + ")"; ctx.fillRect(px - dep - 1, lyE, pw + 2 * dep + 2, eBot - lyE + dep + 1);
            ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(px - dep - 1, lyE - 0.5, pw + 2 * dep + 2, 1.4); });
          /* anode à hydrogène : H₂ arrive par un tube de verre coudé, au pied de l'électrode ; les bulles montent */
          if (cp.gas && anode) D.raw(ctx, function(){ var tx = cx - pw / 2 - 8, ty0 = eTop + 26, ty1 = eBot + 7;
            [[5.5, dk ? "rgba(150,175,210,.75)" : "rgba(91,110,134,.75)"], [3, dk ? "#22324a" : "#f4f8fc"]].forEach(function(q){ ctx.strokeStyle = q[1]; ctx.lineWidth = q[0]; ctx.lineCap = "butt"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(tx, ty0); ctx.lineTo(tx, ty1 - 5); ctx.quadraticCurveTo(tx, ty1, tx + 5, ty1); ctx.lineTo(cx, ty1); ctx.stroke(); }); });
          if (cp.gas) D.T(ctx, "H_{2}(g)", anode ? cx - pw / 2 - 4 : cx + pw / 2 + 4, eTop + (anode ? 17 : 34), {s:11, w:800, c:D.MUT, a:anode ? "right" : "left", halo:dk ? null : "rgba(255,255,255,.95)", hw:3});
          var role = anode ? "anode (−)" : "cathode (+)", rc = anode ? D.RED : D.GREEN, yb0 = byT + bh + 22;
          D.T(ctx, role, cx, yb0, {s:14, w:800, c:rc});
          D.T(ctx, "solution de " + cp.ox, cx, yb0 + 19, {s:pc.w < 240 ? 11 : 12, w:700, c:D.MUT});
          var eqh = anode ? R.an : R.ca, efs = 13; while (efs > 11 && D.tw(ctx, eqh, efs, 800) > pc.w / 2 - 10) efs -= 0.5;
          D.T(ctx, eqh, cx, yb0 + 40, {s:efs, w:800, c:rc});
          D.T(ctx, anode ? "oxydation" : "réduction", cx, yb0 + 58, {s:11, w:700, c:D.MUT});
        }
        half(cxL, lo, true); half(cxR, hi, false);
        /* bilan */
        var ry = byT + bh + 100; D.line(ctx, [[pc.x + 14, ry - 12], [pc.x + pc.w - 14, ry - 12]], dk ? "rgba(150,180,230,.2)" : "rgba(19,35,58,.12)", 1);
        D.T(ctx, "réaction de la pile", pc.x + pc.w / 2, ry + 2, {s:12, w:800, c:D.MUT});
        var rfs = 14; while (rfs > 11 && D.tw(ctx, R.txt, rfs, 800) > pc.w - 20) rfs -= 0.5;
        D.T(ctx, R.txt, pc.x + pc.w / 2, ry + 24, {s:rfs, w:800, c:D.INK});
        var lgy = ry + 54; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffb35c" : "#e08a1e"; ctx.beginPath(); ctx.arc(pc.x + 22, lgy, 4.6, 0, 6.2832); ctx.fill(); ctx.fillStyle = dk ? "#b69cff" : "#6236c4"; ctx.beginPath(); ctx.arc(pc.x + 22, lgy + 18, 4.6, 0, 6.2832); ctx.fill(); });
        D.T(ctx, "cations du pont → cathode", pc.x + 32, lgy, {s:11, w:700, c:D.MUT, a:"left"}); D.T(ctx, "anions du pont → anode", pc.x + 32, lgy + 18, {s:11, w:700, c:D.MUT, a:"left"});
        if (lo.rd === "Li") D.tag(ctx, "Li réagit avec l'eau : modèle", pc.x + pc.w / 2, pc.y + pc.h - 14, {s:11, c:D.ORANGE});
      }
      /* ---- lectures ---- */
      if (same){ ro.set(0, "0 V"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—"); nt.set("Même couple : pas de pile.", "warn"); return; }
      ro.set(0, fx2(fem) + " V"); ro.set(1, (lo.gas ? "Pt, H₂" : lo.rd) + " (oxydé)"); ro.set(2, (hi.gas ? "Pt, H⁺ → H₂" : hi.rd) + " (" + hi.ox + " réduit)");
      ro.set(3, "(−) " + notP(lo).replace("H_{2}", "H₂") + " ‖ " + notP(hi).split(" | ").reverse().join(" | ").replace("H_{2}", "H₂") + " (+)");
      nt.set("f.é.m. = E°(" + hi.s + ") − E°(" + lo.s + ") = " + fx2(hi.E) + " − " + parE(lo.E) + " = " + fx2(fem) + " V. Réaction spontanée (règle du gamma) : " + R.txt.replace(/_\{(\d+)\}/g, function(m, d){ return d.split("").map(function(z){ return "₀₁₂₃₄₅₆₇₈₉"[+z]; }).join(""); }) + " (" + R.L + " électron" + (R.L > 1 ? "s" : "") + " échangé" + (R.L > 1 ? "s" : "") + ").", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.t += dt;
      if (demo.on && st.t >= 9){ st.t = 0; st.di = (st.di + 1) % DEMO.length; sa.set(DEMO[st.di][0]); sb.set(DEMO[st.di][1]); }
      render();
    });
    lp.play();
  }
});

var CNC = 0.0592 / 2;   /* RT ln10 / nF à 25 °C pour n = 2, en V (valeur arrondie) */
/* <v8 c6-c08-nernst> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une pile Daniell et son voltmètre ; on dilue un bécher ou on laisse débiter, la tension lue se place sur la droite U = f(log Qr) */
var L = window.LABC, CE = 0.030, IO = {Zn: {ion: "Zn²⁺", mc: "#9aa6b2", b: "#7a8ca6", sc: null}, Cu: {ion: "Cu²⁺", mc: "#c8743a", b: "#2f7fd1", sc: [47, 127, 209]}};
SFA.sim({
  id: "c6-c08-nernst", ch: "c08", tag: "Classique",
  titre: "Une pile s'use : la tension dépend des concentrations",
  resume: "Dilue un des deux béchers d'une pile Daniell, ou laisse-la débiter : le voltmètre bouge, et chaque mesure se place sur la même droite.",
  but: "Glisse la poignée sous un bécher pour changer sa concentration et lis le voltmètre. Diviser la concentration de Cu²⁺ par 10 fait perdre 0,03 V ; diluer Zn²⁺ fait l'inverse. Puis laisse débiter la pile dans la lampe : les concentrations changent toutes seules, et la tension baisse. Essaie aussi la pile de concentration, avec du cuivre des deux côtés.",
  aRetenir: "La tension d'une pile dépend du quotient de réaction Qr. Pour Zn + Cu²⁺ → Zn²⁺ + Cu, Qr = [Zn²⁺]/[Cu²⁺]. Quand la pile débite, Qr augmente et la tension diminue. À 25 °C, pour 2 électrons échangés : U = 1,10 − 0,030 × log Qr. Avec le même métal des deux côtés (pile de concentration), U s'annule quand les deux concentrations sont égales.",
  piege: "La valeur 1,10 V n'est juste que si les deux concentrations sont égales, par exemple 1 mol/L. Une pile à plat est à l'équilibre : Qr = K et U = 0. Pour la pile Daniell, K ≈ 10³⁷ : la tension reste proche de 1 V presque jusqu'à la disparition des ions Cu²⁺. La relation (équation de Nernst) t'est donnée : elle n'est pas à connaître par cœur en Terminale.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {}, TF = 28.5;
    var st = {T: 0, g: 0, d: 0, u: 0, U: 1.1, ph: 0, drag: null, run: false, dt: 0, lam: 0, pts: []};
    var md = k.seg("Pile", [["d", "Daniell : zinc et cuivre"], ["c", "De concentration : cuivre et cuivre"]], "d", function(v){ stop(); neuf(); if (v === "c"){ st.g = -2; st.d = 0; } else { st.g = 0; st.d = 0; } maj(); });
    var sg = k.slider("Bécher de gauche : log c", -3, 0, 0.1, 0, "", function(v){ stop(); neuf(); st.g = v; }), sd = k.slider("Bécher de droite : log c", -3, 0, 0.1, 0, "", function(v){ stop(); neuf(); st.d = v; });
    var us = k.slider("Usure de la pile", 0, 99, 1, 0, "%", function(v){ stop(); st.run = false; st.u = v; });
    k.button("Laisser débiter", function(){ stop(); if (st.u >= 99) st.u = 0; st.run = true; }, true); k.button("Pile neuve", function(){ stop(); neuf(); });
    var demo = D.demo(k, start), ro = k.readouts(["Quotient Qr", "log Qr", "Tension U", "Écart à 1,10 V"]), nt = D.note(k);
    function neuf(){ st.run = false; st.u = 0; us.set(0); } function maj(){ sg.set(+st.g.toFixed(1)); sd.set(+st.d.toFixed(1)); us.set(Math.round(st.u)); }
    function stop(){ if (demo.on){ demo.stop(); st.g = Math.round(st.g * 10) / 10; st.d = Math.round(st.d * 10) / 10; st.u = Math.round(st.u); st.pts = []; maj(); } }
    function start(){ md.set("d"); st.run = false; drive(0); st.U = 1.1; }
    var E2 = D.ease, u2 = D.u;
    function drive(t){ st.d = t < 15 ? -E2(u2(t, 4, 5.4)) - E2(u2(t, 8.2, 9.4)) - E2(u2(t, 10.9, 11.9)) : -3 * (1 - E2(u2(t, 15, 16.2))); st.g = t < 20.6 ? -2 * E2(u2(t, 16.6, 17.8)) : -2 * (1 - E2(u2(t, 20.6, 21.6))); st.u = 90 * E2(u2(t, 22.4, 25)); maj();
      st.pts = [[0, 1.8], [1, 5.6], [2, 9.6], [3, 12.1], [-2, 18]].filter(function(p){ return t >= p[1]; }).map(function(p){ return p[0]; }); st.lam = u2(t, 22, 22.4) * (1 - u2(t, 28.2, 28.5)); }
    /* concentrations du moment, quotient de réaction, tension */
    function calc(){ var con = md.value === "c", g0 = Math.pow(10, st.g), d0 = Math.pow(10, st.d), u = st.u / 100, x = con ? (d0 - g0) / 2 * u : d0 * u, g = g0 + x, d = d0 - x, lq = Math.round(Math.log(g / d) / Math.LN10 * 100) / 100 || 0, E0 = con ? 0 : 1.1, U = Math.round((E0 - CE * lq) * 1e4) / 1e4; return {con: con, g: g, d: d, g0: g0, d0: d0, lq: lq, q: g / d, E0: E0, U: U, A: con ? IO.Cu : IO.Zn, C: IO.Cu, a: con ? "Cu" : "Zn"}; }
    function sig(v, n){ var e = Math.floor(Math.log(v) / Math.LN10 + 1e-9); if (+v.toPrecision(n) >= Math.pow(10, e + 1)) e++; return D.fx(v, Math.max(0, n - 1 - e)); }
    function qt(v, htm){ var e = Math.floor(Math.log(v) / Math.LN10 + 1e-9), m = v / Math.pow(10, e); if (m >= 9.95){ m = 1; e++; } if (e >= -2 && e < 3) return sig(v, 2); return D.fx(m, 1) + "·10" + (htm ? "<sup>" + (e < 0 ? "−" : "") + Math.abs(e) + "</sup>" : "^{" + (e < 0 ? "−" : "") + Math.abs(e) + "}"); }
    function v3(v){ return D.fx(Math.abs(v) < 5e-5 ? 0 : v, 3); }
    c.pointer(function(type, z){ var p = V.pt(z), h = null; ["g", "d"].forEach(function(q){ var r = G[q]; if (r && p.x > r[0] - 14 && p.x < r[1] + 14 && p.y > r[2] - 20 && p.y < r[2] + 22) h = q; }); if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : "default"; return; }
      if (type === "down" && h){ stop(); neuf(); st.drag = h; } if ((type === "down" || type === "drag") && st.drag){ var r = G[st.drag]; st[st.drag] = Math.round(D.clamp((p.x - r[0]) / (r[1] - r[0]) * 3.3 - 3, -3, 0) * 10) / 10; maj(); } if (type === "up") st.drag = null; });
    function hs(i, s){ var v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); }
    function bille(ctx, x, y, r, col, t, s){ D.raw(ctx, function(){ L.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.4, {s: s, w: 800, c: "#ffffff"}); }); }
    function electron(ctx, x, y){ D.raw(ctx, function(){ L.ball(ctx, x, y, 5.6, "#f2b61f"); ctx.strokeStyle = "#8a5b00"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, 5.6, 0, 6.2832); ctx.stroke(); D.line(ctx, [[x - 2.6, y], [x + 2.6, y]], "#3b2700", 1.7); }); }
    function lampe(ctx, x, y, b){ var dk = D.dk(ctx); D.raw(ctx, function(){ if (b > 0.02) L.glow(ctx, x, y, 14 + 22 * b, "#ffd84a", 0.7 * b); ctx.beginPath(); ctx.arc(x, y, 11, 0, 6.2832); ctx.fillStyle = b > 0.02 ? D.mix(dk ? "#233349" : "#eef2f7", "#ffd95c", b) : dk ? "#233349" : "#eef2f7"; ctx.fill(); ctx.strokeStyle = dk ? "#c9d3df" : "#2b333d"; ctx.lineWidth = 2; ctx.stroke(); var z = 7.6; ctx.beginPath(); ctx.moveTo(x - z, y - z); ctx.lineTo(x + z, y + z); ctx.moveTo(x + z, y - z); ctx.lineTo(x - z, y + z); ctx.stroke(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 440, on = demo.on, t = demo.t, dk = D.dk(ctx), z = calc(), i, eq = Math.abs(z.U) < 5e-4, ega = Math.abs(z.g - z.d) < 1e-9, deb = on ? st.lam > 0 : st.u > 0 || st.run, dir = z.U > 0 ? 1 : -1;
      if (!on) st.lam = D.clamp(st.lam + (deb ? 1 : -1) * st.dt * 3, 0, 1); st.U += (z.U - st.U) * Math.min(1, st.dt * 9); if (Math.abs(st.U - z.U) < 0.0004) st.U = z.U;
      /* ---- bandeau ---- */
      if (on){ var h = D.titre(t, [[0, "Et si on dilue un bécher ?", ["pile Daniell : la tension va-t-elle changer ?", "la tension va-t-elle changer ?"]],
          [1.8, [["Au départ : 1,10 V", D.INK]], ["1 mol/L de Zn²⁺ et 1 mol/L de Cu²⁺", "1 mol/L des deux côtés"]],
          [4, "On dilue Cu²⁺ 10 fois", ["le bleu pâlit : il reste 0,1 mol/L"]],
          [5.7, [["1,07 V : elle baisse", D.RED]], ["10 fois moins de Cu²⁺ : 0,03 V de moins"]],
          [8.2, [["Encore 10 fois : 1,04 V", D.RED]], ["0,01 mol/L de Cu²⁺ : encore 0,03 V de moins", "encore 0,03 V de moins"]],
          [10.9, [["Encore 10 fois : 1,01 V", D.RED]], ["les mesures s'alignent : − 0,03 V à chaque fois", "− 0,03 V à chaque fois"]],
          [15, "Et si on dilue Zn²⁺ ?", ["on remet Cu²⁺ à 1 mol/L, et on dilue l'autre bécher", "Cu²⁺ revient à 1 mol/L"]],
          [18, [["1,16 V : elle monte", D.GREEN]], ["100 fois moins de Zn²⁺ : 0,06 V de plus"]],
          [21, "Et quand la pile débite ?", ["la lampe s'allume : Zn²⁺ se forme, Cu²⁺ disparaît", "Zn²⁺ se forme, Cu²⁺ disparaît"]],
          [25.1, [["Elle s'use : 1,06 V", D.RED]], ["90 % des Cu²⁺ ont réagi : Qr passe de 1 à 19", "90 % des Cu²⁺ ont réagi : Qr = 19"]]]); D.head(ctx, W, h[1], h[2]); }
      else { var lt = D.fx(z.lq, 2), lp = z.lq < 0 ? "(" + lt + ")" : lt, ds = z.con ? "−0,030 × " + lp + " = " + v3(z.U) + " V" : "1,10 − 0,030 × " + lp + " = " + v3(z.U) + " V"; D.head(ctx, W, eq ? [[ega ? "U = 0 : " : "U ≈ 0 : ", D.RED], [ega ? "aucune pile" : "pile à plat", D.INK]] : [["U = " + v3(z.U) + " V", z.U < z.E0 - 1e-6 && !z.con ? D.RED : z.con ? D.INK : D.GREEN]], eq ? ega ? ["mêmes concentrations des deux côtés"] : ["les deux concentrations sont devenues presque égales", "concentrations presque égales"] : ["log Qr = " + lt + " : U = " + ds, "U = " + ds, ds]); }
      /* ---- montage ---- */
      var y0 = 90, hS = 326; D.card(ctx, 10, y0, W - 20, hS); var gw = Math.min(W - 20, 520), gx = (W - gw) / 2, bw = Math.round(Math.min(168, gw * (mob ? 0.36 : 0.375))), mg = mob ? 14 : 18, cL = gx + mg + bw / 2, cR = W - cL, xm = W / 2, wy = y0 + 32, ly = y0 + 80, yE = y0 + 96, yB = y0 + 130, bh = 126, fc = dk ? "#c9d3df" : "#2b333d", vw = Math.min(136, cR - cL - 34), HL = D.halo(ctx);
      function fil(P, w){ D.raw(ctx, function(){ D.line(ctx, P, fc, w || 2.6); }); }
      fil([[cL, yE], [cL, wy], [xm - vw / 2, wy]]); fil([[xm + vw / 2, wy], [cR, wy], [cR, yE]]);
      /* dérivation : interrupteur et lampe */
      var xi = D.lerp(cL, xm - 11, 0.36), li = Math.min(24, (xm - 11 - cL) * 0.36), an = -0.6 * (1 - E2(st.lam)); fil([[cL, ly], [xi, ly]], 2.2); fil([[xi + li, ly], [xm - 11, ly]], 2.2); fil([[xm + 11, ly], [cR, ly]], 2.2); fil([[xi, ly], [xi + li * Math.cos(an), ly + li * Math.sin(an)]], 3.2); D.raw(ctx, function(){ [[cL, ly], [cR, ly], [xi, ly], [xi + li, ly]].forEach(function(q){ D.disc(ctx, q[0], q[1], 3.2, "#c8743a"); }); }); lampe(ctx, xm, ly, eq ? 0 : st.lam * D.clamp(Math.abs(z.U) / 1.1, 0.12, 1));
      if (st.lam > 0.9 && !eq){ var P1 = dir > 0 ? [[cL, yE], [cL, ly], [cR, ly], [cR, yE]] : [[cR, yE], [cR, ly], [cL, ly], [cL, yE]]; for (i = 0; i < 6; i++){ var pe = L.along(P1, st.ph + i / 6); if (Math.abs(pe[0] - xm) > 16) electron(ctx, pe[0], pe[1]); } }
      /* voltmètre */
      var vx = xm - vw / 2, vy = y0 + 8, vh = 48; L.box(ctx, vx, vy, vw, vh, "#dfe5ec", 9); D.raw(ctx, function(){ D.disc(ctx, vx, wy, 5, "#2b333d"); D.disc(ctx, vx + vw, wy, 5, "#c8372d"); }); L.lcd(ctx, vx + 10, vy + 7, vw - 20, vh - 14, "", 10); D.raw(ctx, function(){ D.T(ctx, v3(st.U) + " V", xm, vy + vh / 2 + 1, {s: mob ? 19 : 23, w: 800, c: "#9ff0b8"}); });
      D.T(ctx, "COM", vx - 7, wy - 11, {s: 12, w: 800, c: D.MUT, a: "right"}); D.T(ctx, "V", vx + vw + 8, wy - 11, {s: 13, w: 800, c: D.RED, a: "left"});
      /* béchers */
      var pw = mob ? 18 : 24, rb = mob ? 6.6 : 8, use = st.u / 100;
      function becher(cx, s, M, nm, cc, red){ var al = M.sc ? 0.05 + 0.66 * (1 - Math.exp(-cc / 0.4)) : 0, sel = null, w2 = red ? pw : pw * (1 - 0.32 * use), de = red ? 4.5 * use : 0, bot = yB + bh - 6, lq; BKV.draw(ctx, L, cx - bw / 2, yB, bw, bh, 0.8, L.LIQ ? L.LIQ(dk) : dk ? "rgba(90,140,200,.30)" : "rgba(196,221,243,.75)", {ticks: false, inside: function(y){ lq = y; if (M.sc) D.raw(ctx, function(){ ctx.fillStyle = "rgba(" + M.sc.join(",") + "," + (al * (dk ? 0.8 : 1)).toFixed(3) + ")"; ctx.fillRect(cx - bw / 2, y, bw, bh); }); }});
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, cx - pw / 2, 0, cx + pw / 2, 0, [[0, D.shade(M.mc, -0.22)], [0.42, D.shade(M.mc, 0.38)], [1, D.shade(M.mc, -0.3)]]); D.rr(ctx, cx - pw / 2, yE, pw, lq - yE + 2, 2); ctx.fill(); ctx.fillRect(cx - w2 / 2, lq + 1, w2, bot - 10 - lq); if (de > 0.3){ D.rr(ctx, cx - pw / 2 - de, lq + 3, pw + 2 * de, bot - 11 - lq + de * 0.5, 3); ctx.fillStyle = D.lin(ctx, cx - pw / 2 - de, 0, cx + pw / 2 + de, 0, [[0, D.shade(M.mc, -0.1)], [0.5, D.shade(M.mc, 0.24)], [1, D.shade(M.mc, -0.2)]]); ctx.fill(); }
          D.rr(ctx, cx - pw / 2 - 4, yE - 7, pw + 8, 9, 3); ctx.fillStyle = D.lin(ctx, 0, yE - 7, 0, yE + 2, [[0, "#5b6675"], [1, "#2e3640"]]); ctx.fill(); });
        D.T(ctx, nm + (eq ? "" : red ? " (+)" : " (−)"), cx - s * (pw / 2 + 8), yE + 20, {s: mob ? 17 : 19, w: 800, a: s > 0 ? "right" : "left"});
        /* ions : une bille pour 0,1 mol/L, au moins une */
        var n = Math.max(1, Math.round(cc * 10)), x, y, k0 = 0, xa = cx - bw / 2 + rb + 6, xb = cx + bw / 2 - rb - 6, ya = lq + rb + 5, yb = bot - rb - 3, sp = Math.max(rb * 2 + 2.6, 12), R1 = [], nl = Math.floor((yb - ya) / sp) + 1; for (var j = 0; j < nl; j++) for (x = xa + (j % 2) * sp / 2; x <= xb; x += sp){ y = yb - j * sp; if (Math.abs(x - cx) < pw / 2 + rb + 6) continue; var xl = cx + s * bw * 0.36; if (Math.abs(x - xl) < rb + 10 && y < yB + bh * 0.62 + rb + 3) continue; R1.push([x, y]); } R1.sort(function(a, b){ return hs(Math.round(a[0] - cx) * 7 + Math.round(a[1]), 1) - hs(Math.round(b[0] - cx) * 7 + Math.round(b[1]), 1); });
        n = Math.min(n, 60); for (; k0 < n && k0 < R1.length; k0++) bille(ctx, R1[k0][0] + Math.sin(st.T * 1.3 + k0 * 2.1) * 1.2, R1[k0][1] + Math.cos(st.T * 1.1 + k0 * 1.7) * 1.2, rb, M.b, "2+", mob ? 9.9 : 10.5); }
      becher(cL, 1, z.A, z.a, z.g, z.U < 0); becher(cR, -1, z.C, "Cu", z.d, z.U >= 0);
      /* pont salin */
      var bA = cL + bw * 0.36, bZ = cR - bw * 0.36, yb0 = y0 + 116, yl = yB + bh * 0.58, br = [[bA, yl], [bA, yb0], [bZ, yb0], [bZ, yl]]; D.raw(ctx, function(){ D.line(ctx, br, dk ? "rgba(150,175,210,.85)" : "rgba(110,130,155,.9)", 17); D.line(ctx, br, dk ? "#2a3950" : "#f6f0dc", 13.5); }); var gp = cR - cL - bw; D.fit(ctx, ["pont salin"], xm, yB + 26, gp + 20, {s: 13, w: 700, c: D.MUT, halo: true}); if (st.lam > 0.9 && !eq && gp > 60){ D.T(ctx, dir > 0 ? "cations →" : "← cations", xm, yB + 48, {s: 12.4, w: 800, c: "#6a4fc0"}); D.T(ctx, dir > 0 ? "← anions" : "anions →", xm, yB + 66, {s: 12.4, w: 800, c: "#0e7f96"}); }
      /* concentrations et poignées */
      [["g", cL, z.A, z.g, z.g0], ["d", cR, z.C, z.d, z.d0]].forEach(function(q){ var x0 = q[1] - bw * 0.42, x1 = q[1] + bw * 0.42, yr = yB + bh + 40, xh = D.lerp(x0, x1, D.clamp((Math.log(q[3]) / Math.LN10 + 3) / 3.3, 0, 1)), col = q[2] === IO.Zn ? "#5b6f8c" : D.BLUE; G[q[0]] = [x0, x1, yr]; D.fit(ctx, ["[" + q[2].ion + "] = " + sig(q[3], 2) + " mol/L"], q[1], yB + bh + 19, mob ? 2 * (cL - 14) : bw + 30, {s: 15, w: 800, c: col});
        D.raw(ctx, function(){ D.line(ctx, [[x0, yr], [x1, yr]], dk ? "#34455f" : "#d5dde7", 5); for (var m = 0; m < 4; m++) D.line(ctx, [[D.lerp(x0, x1, m / 3.3), yr + 5], [D.lerp(x0, x1, m / 3.3), yr + 9]], dk ? "#6d83a6" : "#9aa8ba", 1.4); }); D.line(ctx, [[x0, yr], [xh, yr]], col, 5); for (i = 0; i < 4; i++) D.T(ctx, mob && i === 1 ? "" : ["0,001", "0,01", "0,1", "1"][i], D.lerp(x0, x1, i / 3.3), yr + 21, {s: 12.3, w: 600, c: D.MUT}); D.dot(ctx, xh, yr, col, 8.5); if (!on && !st.drag && !deb) D.appel(ctx, xh, yr, 9, col, st.T); });
      /* ---- droite des mesures ---- */
      var gy = y0 + hS + 8, gh = 610 - gy, xa = z.con ? -3.4 : -3.4, xb = z.con ? 3.4 : 5.4, ya = z.con ? -0.115 : 0.92, yb = z.con ? 0.115 : 1.22; D.card(ctx, 10, gy, W - 20, gh); var ion = z.con ? "Qr = c(gauche)/c(droite)" : "Qr = [Zn²⁺]/[Cu²⁺]"; D.fit(ctx, ["tension U (V) en fonction de log Qr, avec " + ion, "U (V) selon log Qr ; " + ion, "U (V) selon log Qr"], 22, gy + 16, W - 44, {s: 13.5, w: 800, a: "left"});
      var xt = [], yt = z.con ? [[-0.1, "−0,10"], [-0.05, "−0,05"], [0, "0"], [0.05, "0,05"], [0.1, "0,10"]] : [[0.95, "0,95"], [1, "1,00"], [1.05, "1,05"], [1.1, "1,10"], [1.15, "1,15"], [1.2, "1,20"]]; for (i = Math.ceil(xa); i <= xb; i++) xt.push([i, i === Math.floor(xb) ? null : D.fx(i, 0)]);
      var a = D.plot(ctx, {L: 62, R: W - 30, T: gy + 36, B: gy + gh - 27, x0: xa, x1: xb, y0: ya, y1: yb, xt: xt, yt: yt}), f = function(x){ return z.E0 - CE * x; }, dr = on ? E2(u2(t, 12.4, 13.6)) : 1; D.T(ctx, "log Qr", Math.min(a.X(Math.floor(xb)), W - 40), a.B + 11, {s: 13.5, w: 800});
      if (dr > 0) D.line(ctx, [[a.X(xa), a.Y(f(xa))], [a.X(D.lerp(xa, xb, dr)), a.Y(f(D.lerp(xa, xb, dr)))]], D.rgba(D.BLUE, 0.5), 2.6); if (dr >= 1){ var tl = z.con ? "U = −0,030 × log Qr" : "U = 1,10 − 0,030 × log Qr"; D.T(ctx, tl, a.R - 2, a.T + 9, {s: mob ? 13.5 : 15, w: 800, c: D.BLUE, a: "right", halo: true}); }
      D.dot(ctx, a.X(0), a.Y(z.E0), D.MUT, 3.6); st.pts.forEach(function(q){ D.disc(ctx, a.X(q), a.Y(f(q)), 5.2, D.ORANGE); });
      var px = a.X(z.lq), py = a.Y(z.U); D.line(ctx, [[px, a.B], [px, py], [a.L, py]], D.rgba(D.RED, 0.6), 1.5, [4, 3]); D.dot(ctx, px, py, D.RED, 7); if (on && t >= 5.7 && t < 15){ var np = st.pts.length; for (i = 1; i < np && i < 4; i++) D.T(ctx, "− 0,03", a.X(i - 0.5), a.Y(f(i - 0.5)) - 17, {s: 13, w: 800, c: D.RED, halo: true}); }
      V.end();
      /* ---- lectures ---- */
      var v = !on || t >= 1.8; ro.set(0, v ? qt(z.q, true) : "?"); ro.set(1, v ? D.fx(z.lq, 2) : "?"); ro.set(2, v ? v3(z.U) + " V" : "?"); ro.set(3, z.con ? "sans objet" : v ? (Math.abs(z.U - 1.1) < 5e-5 ? "0" : (z.U > 1.1 ? "+ " : "− ") + D.fx(Math.abs(z.U - 1.1), 3)) + " V" : "?");
      var bl = " Une bille représente 0,1 mol/L d'ions (au moins une par bécher). Le voltmètre lit la tension ; la chute de tension due au courant est négligée. Modèle à 25 °C, coefficient 0,0592/2 arrondi à 0,030 V.";
      if (on && t < 12.4) nt("Équation de la réaction : Zn + Cu²⁺ → Zn²⁺ + Cu, donc Qr = [Zn²⁺]/[Cu²⁺]." + bl);
      else if (z.con) nt((eq ? "Même métal et " + (ega ? "mêmes concentrations : U = 0" : "concentrations presque égales : U ≈ 0") + ", la pile ne débite pas." : "Du cuivre des deux côtés : la tension ne vient que de la différence de concentration. La borne + est le bécher le plus concentré, " + (z.U > 0 ? "à droite" : "à gauche") + " : Cu²⁺ s'y dépose, et il s'en forme de l'autre côté, jusqu'à l'égalité.") + (z.U < 0 && !eq ? " Le voltmètre affiche une valeur négative : ses bornes sont à l'envers." : "") + bl, eq ? "warn" : "");
      else nt("Zn + Cu²⁺ → Zn²⁺ + Cu, Qr = [Zn²⁺]/[Cu²⁺]. Moins de Cu²⁺ ou plus de Zn²⁺ : Qr augmente et U baisse. " + (st.u > 0 ? "En débitant, la pile fait les deux à la fois. " : "") + "À l'équilibre, U = 0 et Qr = K ≈ 10<sup>37</sup> : on en est loin, la pile s'arrête faute de Cu²⁺." + bl);
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = dt; st.T += dt; st.ph += dt * 0.22; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.run && st.lam > 0.9){ st.u = Math.min(99, st.u + dt * 16); us.set(Math.round(st.u)); if (st.u >= 99) st.run = false; } render(); }).play();
  }
});
})();
/* </v8 c6-c08-nernst> */

var LED = [["1.8", "Rouge (≈ 1,8 V)"], ["2.1", "Verte (≈ 2,1 V)"], ["3.0", "Bleue (≈ 3,0 V)"]];
/* refonte 21/11/2026 : aides de dessin (sphère ombrée, nuances) */
function shadeF(hex,f){ var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex); if(!m) return hex; var v=[1,2,3].map(function(i){ var x=parseInt(m[i],16); x=f<0?x*(1+f):x+(255-x)*f; return Math.max(0,Math.min(255,Math.round(x))); }); return "rgb("+v.join(",")+")"; }
function ballF(g,x,y,r,hex,al){ if(!(r>0)||!isFinite(x)||!isFinite(y)) return; g.save(); if(al!=null) g.globalAlpha=al; var gr=g.createRadialGradient(x-r*.38,y-r*.42,r*.05,x,y,r*1.05); gr.addColorStop(0,shadeF(hex,.75)); gr.addColorStop(.45,hex); gr.addColorStop(1,shadeF(hex,-.45)); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,6.2832); g.fill(); g.restore(); }
SFA.sim({
  id: "c6-c08-citron", ch: "c08", tag: "Dans la vraie vie",
  titre: "La pile au citron : combien de citrons pour allumer une LED ?",
  resume: "De vrais citrons, des électrodes de zinc et de cuivre, des pinces crocodiles et une LED : compare série et parallèle.",
  but: "Règle le nombre de citrons, le montage (série ou parallèle), la taille des électrodes et la couleur de la LED. Touche les citrons pour en ajouter un. L'ampèremètre affiche l'intensité ; le graphe montre l'intensité en fonction du nombre de citrons.",
  aRetenir: "En série, les f.é.m. s'additionnent (n × E), mais les résistances internes aussi. En parallèle, la tension reste celle d'un seul citron, mais l'intensité fournie augmente. Une LED ne s'allume que si la tension dépasse son seuil (rouge ≈ 1,8 V) ET si l'intensité est suffisante (quelques dixièmes de mA au moins).",
  piege: "Beaucoup de tension ne suffit pas : un citron produit une très faible intensité (forte résistance interne). Modèle simplifié, valeurs typiques d'ordre de grandeur : f.é.m. d'un citron Zn–Cu ≈ 0,9 V (inférieure aux 1,10 V standards), résistance interne ≈ 1,5 kΩ (petites électrodes) ou 300 Ω (grandes). Le citron n'est que l'électrolyte : l'énergie vient de l'oxydation du zinc.",
  build: function(k, S){
    var c = k.canvas(0, {ratio:0.62}), gc = k.canvas(210), P = S.draw.palette, H = window.C6, tt = 0, zone = null;
    Object.defineProperty(c, "ratio", {get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < 460 ? 1.0 : 0.62; }, configurable:true}); c.resize();
    var n = k.slider("Nombre de citrons", 1, 8, 1, 3, "");
    var mon = k.seg("Montage", [["s", "En série"], ["p", "En parallèle"]], "s");
    var el = k.seg("Électrodes", [["0.9", "Zn–Cu"], ["0.5", "Fe–Cu"]], "0.9");
    var tl = k.seg("Taille", [["1500", "Petites"], ["300", "Grandes"]], "1500");
    var le = k.select("LED", LED, "1.8");
    k.button("▶ Ajouter un citron", function(){ n.set(n.value >= 8 ? 1 : n.value+1); }, true);
    var ro = k.readouts(["f.é.m. du montage", "Résistance interne", "Intensité", "LED"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt, t){ tt = t; k.redraw(); }); lp.play();
    c.pointer(function(type, p){ if (type === "down" && zone && p.y > zone.y0 && p.y < zone.y1 && p.x < zone.x1){ n.set(n.value >= 8 ? 1 : n.value+1); k.redraw(); } });
    function I(nn, m){ var E = parseFloat(el.value), r = parseFloat(tl.value), Vf = parseFloat(le.value), Rd = 20;
      var Et = m === "s" ? nn*E : E, rt = m === "s" ? nn*r : r/nn; return Et > Vf ? (Et-Vf)/(rt+Rd)*1000 : 0; }
    var LEDC = {"1.8": [255, 70, 50], "2.1": [60, 220, 90], "3.0": [70, 130, 255]};
    /* fil souple (courbe de Bézier) ; renvoie une fonction point(u) pour animer les électrons */
    function cable(x1, y1, x2, y2, lift, col){ var ctx = c.ctx, c1 = [x1, y1-lift], c2 = [x2, y2-lift];
      ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x1, y1+2); ctx.bezierCurveTo(c1[0], c1[1]+2, c2[0], c2[1]+2, x2, y2+2); ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], x2, y2); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      return function(u){ var a = (1-u)*(1-u)*(1-u), b = 3*(1-u)*(1-u)*u, d = 3*(1-u)*u*u, e = u*u*u; return [a*x1+b*c1[0]+d*c2[0]+e*x2, a*y1+b*c1[1]+d*c2[1]+e*y2]; }; }
    /* pince crocodile sur le haut d'une électrode */
    function clip(x, y, col){ var ctx = c.ctx; ctx.save(); ctx.fillStyle = col; S.draw.rrect(c, x-5, y-9, 10, 12, 3); ctx.fill(); ctx.fillStyle = "#c9ced6"; ctx.beginPath(); ctx.moveTo(x-5, y+2); for (var i = 0; i <= 4; i++) ctx.lineTo(x-5+i*2.5, y+(i%2 ? 6 : 3)); ctx.lineTo(x+5, y+2); ctx.closePath(); ctx.fill(); ctx.restore(); }
    function lemon(x, y, w, h, seed){
      var ctx = c.ctx, nb = w*0.08;
      ctx.save(); ctx.fillStyle = "rgba(60,40,10,.25)"; ctx.beginPath(); ctx.ellipse(x+3, y+h*0.48, w*0.5, h*0.12, 0, 0, 6.2832); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x-w/2-nb, y); ctx.bezierCurveTo(x-w/2, y-h*0.2, x-w*0.36, y-h/2, x, y-h/2); ctx.bezierCurveTo(x+w*0.36, y-h/2, x+w/2, y-h*0.2, x+w/2+nb, y); ctx.bezierCurveTo(x+w/2, y+h*0.2, x+w*0.36, y+h/2, x, y+h/2); ctx.bezierCurveTo(x-w*0.36, y+h/2, x-w/2, y+h*0.2, x-w/2-nb, y); ctx.closePath();
      var g = ctx.createRadialGradient(x-w*0.18, y-h*0.22, 2, x, y, w*0.62); g.addColorStop(0, "#fff7a8"); g.addColorStop(0.45, "#f6d928"); g.addColorStop(1, "#c79a06"); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = "rgba(150,110,0,.6)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.clip(); ctx.fillStyle = "rgba(170,125,0,.35)"; for (var i = 0; i < 22; i++){ ctx.beginPath(); ctx.arc(x+(H.rnd(i+seed, 1)-0.5)*w, y+(H.rnd(i+seed, 2)-0.5)*h, 0.9, 0, 6.2832); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.ellipse(x-w*0.16, y-h*0.24, w*0.16, h*0.08, -0.3, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.fillStyle = "#6f8f2a"; ctx.beginPath(); ctx.ellipse(x+w/2+nb*0.6, y, 2.4, 3.2, 0, 0, 6.2832); ctx.fill(); ctx.restore();
    }
    k.draw(function(){
      var W = c.W, Hc = c.H, ctx = c.ctx, ph1 = W < 460, N = n.value, E = parseFloat(el.value), r = parseFloat(tl.value), Vf = parseFloat(le.value), i, ser = mon.value === "s", big = tl.value === "300";
      var Et = ser ? N*E : E, rt = ser ? N*r : r/N, Iv = I(N, mon.value), on = Iv > 0.15, lc = LEDC[le.value], glow = Math.min(1, Iv/2);
      c.clear();
      /* décor : mur + table en bois */
      var benchY = Hc*0.78, gw = ctx.createLinearGradient(0, 0, 0, benchY); gw.addColorStop(0, on ? "#eceff3" : "#f2f4f7"); gw.addColorStop(1, "#dde3ea"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, benchY);
      var gb = ctx.createLinearGradient(0, benchY, 0, Hc); gb.addColorStop(0, "#c49a6c"); gb.addColorStop(1, "#9c7448"); ctx.fillStyle = gb; ctx.fillRect(0, benchY, W, Hc-benchY);
      ctx.save(); ctx.strokeStyle = "rgba(90,55,20,.18)"; ctx.lineWidth = 1.2; for (i = 0; i < 4; i++){ ctx.beginPath(); var yy = benchY+8+i*(Hc-benchY)/4; ctx.moveTo(0, yy); ctx.bezierCurveTo(W*0.3, yy+4, W*0.7, yy-4, W, yy+2); ctx.stroke(); } ctx.restore();
      /* zone de droite : LED et ampèremètre */
      var xR = W*(ph1 ? 0.74 : 0.78), ledX = xR+(W-xR)/2-4, ledY = Hc*0.3, mmX = ledX, mmY = benchY-Hc*0.1;
      /* citrons */
      var x0 = 16, x1 = xR-18, lw = Math.min(ph1 ? 64 : 92, (x1-x0)/N*0.86), lh = lw*0.66, ly = benchY-lh*0.42, step = (x1-x0)/N;
      zone = {y0:ly-lh*1.6, y1:benchY+6, x1:x1};
      var xs = []; for (i = 0; i < N; i++) xs.push(x0+step*(i+0.5));
      var elH = lh*0.95, zw = big ? 7 : 4.5, cuw = big ? 10 : 6, zcol = el.value === "0.9" ? "#9aa5b1" : "#6f6258";
      var zx = function(j){ return xs[j]-lw*0.24; }, cx2 = function(j){ return xs[j]+lw*0.24; }, topY = ly-lh*0.5-elH*0.55;
      for (i = 0; i < N; i++){
        /* électrodes derrière puis citron devant */
        var gz = ctx.createLinearGradient(zx(i)-zw/2, 0, zx(i)+zw/2, 0); gz.addColorStop(0, shadeF(zcol, -0.3)); gz.addColorStop(0.5, shadeF(zcol, 0.5)); gz.addColorStop(1, shadeF(zcol, -0.3));
        ctx.fillStyle = gz; ctx.fillRect(zx(i)-zw/2, topY, zw, elH);
        var gcu = ctx.createLinearGradient(cx2(i)-cuw/2, 0, cx2(i)+cuw/2, 0); gcu.addColorStop(0, "#9c4f25"); gcu.addColorStop(0.5, "#f0a070"); gcu.addColorStop(1, "#9c4f25");
        ctx.fillStyle = gcu; ctx.fillRect(cx2(i)-cuw/2, topY, cuw, elH);
        lemon(xs[i], ly, lw, lh, i*7);
        S.draw.text(c, "−", zx(i), topY-18, {size:12, color:"#2c3a4e"}); S.draw.text(c, "+", cx2(i), topY-18, {size:12, color:"#c0321d"});
      }
      /* câbles */
      var pathE = [];   /* trajet des électrons : de la borne − du montage vers la borne + à travers le circuit extérieur */
      var ledA = [ledX+5, ledY+34], ledK = [ledX-5, ledY+34], mmIn = [mmX-14, mmY-24], mmOut = [mmX+14, mmY-24];
      if (ser){
        for (i = 0; i < N-1; i++){ cable(cx2(i), topY, zx(i+1), topY, lh*0.55, "#3c4656"); }
        pathE.push(cable(zx(0), topY, mmIn[0], mmIn[1], lh*1.4, "#1f2733"));
        cable(mmOut[0], mmOut[1], ledK[0], ledK[1], -10, "#1f2733");
        cable(cx2(N-1), topY, ledA[0], ledA[1], lh*1.1, "#c0321d");
      } else {
        var busC = topY-lh*0.55, busZ = topY-lh*0.3;
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(cx2(0), busC); ctx.lineTo(xR-10, busC); ctx.stroke(); ctx.strokeStyle = "#1f2733"; ctx.beginPath(); ctx.moveTo(zx(0), busZ); ctx.lineTo(xR-26, busZ); ctx.stroke();
        for (i = 0; i < N; i++){ ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(cx2(i), topY); ctx.lineTo(cx2(i), busC); ctx.stroke(); ctx.strokeStyle = "#1f2733"; ctx.beginPath(); ctx.moveTo(zx(i), topY); ctx.lineTo(zx(i), busZ); ctx.stroke(); }
        ctx.restore();
        pathE.push(cable(xR-26, busZ, mmIn[0], mmIn[1], -20, "#1f2733"));
        cable(mmOut[0], mmOut[1], ledK[0], ledK[1], -10, "#1f2733");
        cable(xR-10, busC, ledA[0], ledA[1], 30, "#c0321d");
      }
      for (i = 0; i < N; i++){ clip(zx(i), topY, "#2b2f36"); clip(cx2(i), topY, "#c0321d"); }
      /* ampèremètre */
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#f2c230"; S.draw.rrect(c, mmX-34, mmY-30, 68, 58, 9); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#2b2f36"; S.draw.rrect(c, mmX-29, mmY-25, 58, 48, 6); ctx.fill();
      S.draw.display(c, S.fmt(Iv, 2), mmX, mmY-6, {w:52, h:28, size:13, screen:"#cfe3d2"});
      S.draw.text(c, "mA", mmX, mmY+15, {size:10, color:"#f2c230", weight:800});
      ballF(ctx, mmIn[0], mmIn[1], 4, "#1f2733"); ballF(ctx, mmOut[0], mmOut[1], 4, "#c0321d");
      /* LED : pattes, dôme coloré, halo */
      ctx.save(); ctx.strokeStyle = "#9aa5b1"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(ledX-5, ledY+6); ctx.lineTo(ledK[0], ledK[1]); ctx.moveTo(ledX+5, ledY+6); ctx.lineTo(ledA[0], ledA[1]+6); ctx.stroke(); ctx.restore();
      var lhex = "#"+lc.map(function(v){ return (v < 16 ? "0" : "")+v.toString(16); }).join("");
      if (on){ S.draw.glow(c, ledX, ledY-8, 30+60*glow, lhex, 0.35+0.55*glow); ctx.save(); ctx.strokeStyle = "rgba("+lc.join(",")+","+(0.25+0.4*glow).toFixed(2)+")"; ctx.lineWidth = 2; for (i = 0; i < 8; i++){ var an = -Math.PI/2+(i-3.5)*0.4, r1 = 22, r2 = 30+24*glow; ctx.beginPath(); ctx.moveTo(ledX+Math.cos(an)*r1, ledY-8+Math.sin(an)*r1); ctx.lineTo(ledX+Math.cos(an)*r2, ledY-8+Math.sin(an)*r2); ctx.stroke(); } ctx.restore(); }
      ctx.save(); var ld = ctx.createLinearGradient(ledX-10, 0, ledX+10, 0), base = on ? lc.map(function(v){ return Math.round(v+(255-v)*glow*0.5); }) : lc.map(function(v){ return Math.round(v*0.55+90); });
      ld.addColorStop(0, "rgba("+base.join(",")+",.85)"); ld.addColorStop(0.4, "rgba(255,255,255,.9)"); ld.addColorStop(1, "rgba("+base.join(",")+",.95)");
      ctx.fillStyle = ld; ctx.beginPath(); ctx.moveTo(ledX-10, ledY+4); ctx.lineTo(ledX-10, ledY-12); ctx.arc(ledX, ledY-12, 10, Math.PI, 0); ctx.lineTo(ledX+10, ledY+4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "rgba("+base.join(",")+",1)"; S.draw.rrect(c, ledX-12, ledY+2, 24, 5, 2); ctx.fill(); ctx.restore();
      S.draw.text(c, "LED", ledX, ledY-38-(on ? 24*glow : 0), {size:11, color:P.grey, weight:800});
      S.draw.text(c, "+", ledA[0]+8, ledA[1]-4, {size:11, color:"#c0321d"}); S.draw.text(c, "−", ledK[0]-8, ledK[1]-4, {size:11, color:"#2c3a4e"});
      /* électrons dans le fil qui sort de la borne − */
      if (on && pathE.length){ var f = pathE[0]; for (i = 0; i < 7; i++){ var u = (tt*0.35*Math.min(1.6, 0.4+Iv)+i/7)%1, pp = f(u); S.draw.dot(c, pp[0], pp[1], 3, "#f4c542"); } S.draw.text(c, "e⁻", f(0.5)[0], f(0.5)[1]-12, {size:12, color:P.amber}); }
      /* bandeau */
      S.draw.label(c, N+" citron"+(N > 1 ? "s" : "")+" "+(ser ? "en série" : "en parallèle")+" · "+S.fmt(Et, 2)+" V", 12, 16, {size:ph1 ? 11 : 12.5, color:P.ink, align:"left"});
      S.draw.label(c, on ? "LED allumée" : Et <= Vf ? "tension trop faible" : "courant trop faible", W-10, 16, {size:ph1 ? 11 : 12, color:on ? P.green : P.red, align:"right"});
      S.draw.text(c, "touche les citrons pour en ajouter un", (x0+x1)/2, Hc-12, {size:11, color:"#5a3a18", weight:600});
      /* graphe I(n) */
      gc.clear(); var ax = S.draw.axes(gc, {x0:0.5, x1:8.5, y0:0, y1:3, stepX:1, stepY:0.5, xl:"nombre de citrons", yl:"I (mA)"});
      S.draw.fn(gc, ax, function(x){ return I(Math.max(1, Math.round(x)), "s"); }, P.acc, 2.4);
      S.draw.fn(gc, ax, function(x){ return I(Math.max(1, Math.round(x)), "p"); }, P.amber, 2.4, [6, 4]);
      S.draw.legend(gc, [[P.acc, "série"], [P.amber, "parallèle", true]], ax.R-6, ax.T+4, {align:"right"});
      S.draw.line(gc, ax.L, ax.Y(0.3), ax.R, ax.Y(0.3), P.light, 1.3, [4, 3]); S.draw.text(gc, "seuil visible ≈ 0,3 mA", ax.L+6, ax.Y(0.3)-8, {size:12, color:P.grey, align:"left"});
      S.draw.dot(gc, ax.X(N), ax.Y(Math.min(3, Iv)), 6, P.red);
      ro.set(0, S.fmt(Et, 2)+" V"); ro.set(1, S.fmt(rt, 0)+" Ω"); ro.set(2, S.fmt(Iv, 2)+" mA"); ro.set(3, Et <= Vf ? "éteinte (tension < seuil)" : Iv < 0.3 ? "à peine visible" : Iv < 1.5 ? "faible" : "bien allumée");
      nt.set(Et <= Vf ? "La tension totale ("+S.fmt(Et, 2)+" V) est inférieure au seuil de la LED ("+S.fmt(Vf, 1)+" V) : aucun courant." : "Intensité : I = ("+S.fmt(Et, 2)+" − "+S.fmt(Vf, 1)+") / ("+S.fmt(rt, 0)+" + 20) = "+S.fmt(Iv, 2)+" mA.", "ok");
    });
  }
});
})();
