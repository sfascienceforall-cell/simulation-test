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
/* Chapitre 1 : calcul numérique et expressions algébriques
   Ce fichier est chargé avant les autres chapitres : il contient aussi les aides de dessin communes M3.* */
window.M3 = window.M3 || {};
(function(){
var S = window.SFA, M3 = window.M3;
var SERIF = "'STIX Two Text','Cambria Math',serif";
M3.serif = SERIF;
/* taille de texte adaptée à la largeur du canevas (lisible sur téléphone) */
M3.sz = function(c, n){ return Math.max(12, Math.min(n, c.W / 26)); };
/* ratio du canevas : bas sur grand écran (vignettes, colonne large), plus haut sur téléphone */
M3.fit = function(c, desk, mob){
  var orig = c.resize;
  c.resize = function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; c.ratio = w >= 440 ? desk : mob; orig(); };
  c.resize();
};
/* arrondi au pas, borné */
M3.snap = function(v, step, lo, hi){ var r = Math.round(v / step) * step; r = Math.round(r * 1e6) / 1e6; return Math.max(lo, Math.min(hi, r)); };
/* nombre entre parenthèses s'il est négatif */
M3.par = function(v, d){ var t = S.fmt(v, d === undefined ? 0 : d); return v < 0 ? "(" + t + ")" : t; };
/* poignée à saisir : anneau coloré avec une prise */
M3.handle = function(c, x, y, col, on, r){
  var ctx = c.ctx; r = r || 11; if (!isFinite(x) || !isFinite(y)) return;
  ctx.save(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.arc(x, y, r + (on ? 7 : 5), 0, 7); ctx.fillStyle = S.draw.tint(col, on ? 0.28 : 0.16); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r * 0.38, 0, 7); ctx.fillStyle = col; ctx.fill();
  ctx.restore();
};
/* glisser-déposer : getHandles() → [{id,x,y,r}] ; onDrag(id, p) doit appeler k.redraw() */
M3.drag = function(c, getHandles, onDrag, onUp){
  var sel = null;
  function hit(p){ var best = null, bd = 1e9; (getHandles() || []).forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d < (h.r || 26) && d < bd){ bd = d; best = h; } }); return best; }
  c.pointer(function(t, p){
    if (t === "down"){ sel = hit(p); if (sel) c.cv.style.cursor = "grabbing"; }
    if ((t === "down" || t === "drag") && sel) onDrag(sel.id, p, sel);
    if (t === "move") c.cv.style.cursor = hit(p) ? "grab" : "default";
    if (t === "up"){ var was = sel; sel = null; c.cv.style.cursor = "default"; if (was && onUp) onUp(was.id, p); }
  });
  return function(){ return sel && sel.id; };
};
/* hachures diagonales dans un rectangle */
M3.hatch = function(c, x, y, w, h, col){
  var ctx = c.ctx; ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.globalAlpha = 0.55; ctx.beginPath();
  for (var i = -h; i < w + h; i += 9){ ctx.moveTo(x + i, y + h); ctx.lineTo(x + i + h, y); }
  ctx.stroke(); ctx.restore();
};
/* cote : trait avec deux petits repères et une étiquette (horizontale ou verticale) */
M3.dim = function(c, x1, y1, x2, y2, label, col, side){
  var ctx = c.ctx, P = S.draw.palette; col = col || P.grey;
  var vert = Math.abs(x1 - x2) < Math.abs(y1 - y2);
  ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
  if (vert){ ctx.moveTo(x1 - 4, y1); ctx.lineTo(x1 + 4, y1); ctx.moveTo(x2 - 4, y2); ctx.lineTo(x2 + 4, y2); }
  else { ctx.moveTo(x1, y1 - 4); ctx.lineTo(x1, y1 + 4); ctx.moveTo(x2, y2 - 4); ctx.lineTo(x2, y2 + 4); }
  ctx.stroke(); ctx.restore();
  if (label !== "" && label != null) S.draw.label(c, label, (x1 + x2) / 2 + (vert ? (side || -1) * 0 : 0), (y1 + y2) / 2, {color:col, size:M3.sz(c, 12.5), math:true});
};
/* texte « riche » : les parties entre « » sont surlignées ; centré en cx */
M3.rich = function(c, s, cx, y, size, col, hl){
  var ctx = c.ctx, parts = String(s).split(/(«[^»]*»)/).filter(function(p){ return p !== ""; });
  ctx.save(); ctx.font = "700 " + size + "px " + SERIF; ctx.textBaseline = "middle"; ctx.textAlign = "left";
  var ws = parts.map(function(p){ var h = p.charAt(0) === "«"; var t = h ? p.slice(1, -1) : p; return {t:t, h:h, w:ctx.measureText(t).width + (h ? 12 : 0)}; });
  var tot = ws.reduce(function(a, p){ return a + p.w; }, 0), x = cx - tot / 2;
  ws.forEach(function(p){
    if (p.h){ S.draw.rrect(c, x, y - size * 0.78, p.w, size * 1.56, 7); ctx.fillStyle = S.draw.tint(hl || S.draw.palette.amber, 0.22); ctx.fill(); ctx.lineWidth = 1.6; ctx.strokeStyle = hl || S.draw.palette.amber; ctx.stroke(); }
    ctx.fillStyle = col || S.draw.palette.ink; ctx.fillText(p.t, x + (p.h ? 6 : 0), y + 1); x += p.w;
  });
  ctx.restore(); return tot;
};
/* droite numérique : o = {x0,x1,y,step,dec,from,to,fo,too,color,mark,markColor,marks:[{v,ok}],L,R,thick}
   from/to = ±Infinity possibles ; renvoie la fonction X(v) */
M3.nline = function(c, S2, o){
  var ctx = c.ctx, P = S.draw.palette, L = o.L == null ? 26 : o.L, R = o.R == null ? c.W - 26 : o.R, y = o.y, col = o.color || P.green, fs = M3.sz(c, 12.5);
  function X(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }
  ctx.save();
  /* rail */
  S.draw.rrect(c, L - 12, y - 4, R - L + 24, 8, 4); ctx.fillStyle = "#e9edf3"; ctx.fill();
  ctx.strokeStyle = P.axis; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(R + 12, y); ctx.lineTo(R + 4, y - 5); ctx.moveTo(R + 12, y); ctx.lineTo(R + 4, y + 5); ctx.stroke();
  var st = o.step || 1, i;
  ctx.font = "700 " + (fs - 1) + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#5f6b7a"; ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.strokeStyle = P.axis; ctx.lineWidth = 1.5;
  var ntick = Math.round((o.x1 - o.x0) / st), skip = Math.max(1, Math.ceil(ntick / Math.max(4, Math.floor((R - L) / 34))));
  for (i = 0; i <= ntick; i++){ var v = Math.round((Math.ceil(o.x0 / st - 1e-9) + i) * st * 1e9) / 1e9; if (v > o.x1 + 1e-9) break;
    ctx.beginPath(); ctx.moveTo(X(v), y - 6); ctx.lineTo(X(v), y + 6); ctx.stroke();
    if (i % skip === 0) ctx.fillText(S.fmt(v, o.dec === undefined ? 2 : o.dec), X(v), y + 12); }
  /* zone solution */
  if (o.from !== undefined){
    var a = Math.max(o.x0, Math.min(o.x1, o.from)), b = Math.max(o.x0, Math.min(o.x1, o.to));
    if (b >= a && !(o.to < o.x0) && !(o.from > o.x1)){
      var th = o.thick || 9; S.draw.rrect(c, X(a), y - th / 2, Math.max(2, X(b) - X(a)), th, th / 2); ctx.fillStyle = col; ctx.fill();
      ctx.fillStyle = col;
      if (!isFinite(o.to) || o.to > o.x1){ ctx.beginPath(); ctx.moveTo(R + 14, y); ctx.lineTo(R + 4, y - 9); ctx.lineTo(R + 4, y + 9); ctx.closePath(); ctx.fill(); }
      if (!isFinite(o.from) || o.from < o.x0){ ctx.beginPath(); ctx.moveTo(L - 14, y); ctx.lineTo(L - 4, y - 9); ctx.lineTo(L - 4, y + 9); ctx.closePath(); ctx.fill(); }
    }
    [[o.from, o.fo], [o.to, o.too]].forEach(function(p){ if (isFinite(p[0]) && p[0] >= o.x0 - 1e-9 && p[0] <= o.x1 + 1e-9){
      ctx.beginPath(); ctx.arc(X(p[0]), y, 8, 0, 7); ctx.fillStyle = p[1] ? "#fff" : col; ctx.fill(); ctx.lineWidth = 3.2; ctx.strokeStyle = col; ctx.stroke(); } });
  }
  (o.marks || []).forEach(function(m){ var cc = m.ok ? P.green : P.red; ctx.beginPath(); ctx.arc(X(m.v), y - 17, 4.2, 0, 7); ctx.fillStyle = S.draw.tint(cc, 0.85); ctx.fill(); ctx.lineWidth = 1.5; ctx.strokeStyle = "#fff"; ctx.stroke(); });
  if (o.mark !== undefined){
    var mc = o.markColor || P.red, mx = X(o.mark);
    S.draw.dot(c, mx, y, 7.5, mc);
    if (o.markLabel !== false) S.draw.label(c, o.markText || S.fmt(o.mark, o.dec === undefined ? 2 : o.dec), mx, y - 27, {color:mc, size:fs});
  }
  ctx.restore(); return X;
};
/* « x + 3 », « 2x − 1 »… pour a x + b */
M3.side = function(a, b, d){
  d = d === undefined ? 2 : d; var s = "";
  if (a !== 0) s += (a === 1 ? "" : a === -1 ? "−" : S.fmt(a, d)) + "x";
  if (b !== 0 || a === 0){ if (s === "") s = S.fmt(b, d); else s += (b > 0 ? " + " : " − ") + S.fmt(Math.abs(b), d); }
  return s;
};
})();

/* ---------- Chapitre 1 ---------- */
SFA.sim({
  id:"m3-c01-carre", ch:"c01", tag:"Géométrie", titre:"Le carré de côté a + b",
  resume:"Découpe un carré en quatre morceaux et vois pourquoi (a + b)² contient 2ab.",
  but:"Fais glisser les poignées (ou les curseurs) pour changer a et b, écarte les morceaux, puis relève un défi. Active « Montrer l'erreur » pour voir ce qui manque quand on écrit a² + b².",
  aRetenir:"(a + b)² = a² + 2ab + b² : le grand carré contient un carré a², un carré b² et deux rectangles a × b.",
  piege:"(a + b)² ≠ a² + b². Il manque toujours les deux rectangles 2ab (sauf si a ou b vaut 0).",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:1.0}), P=S.draw.palette, T=S.draw.tint;
    var a=k.slider("a",1,8,0.5,3,"cm"), b=k.slider("b",1,8,0.5,2,"cm");
    var sp=k.slider("Écarter les morceaux",0,1,0.05,0,"");
    var err=k.toggle("Montrer l'erreur a² + b²",false);
    var df=k.seg("Défi",[[0,"Libre"],[1,"Aire 49 cm²"],[2,"2ab = 24"],[3,"Il manque 16"]],0);
    var nt=k.note("");
    var ro=k.readouts(["(a + b)²","a² + b²","2ab","Différence"]);
    var geo={x0:0,u:1,h:[]};
    M3.drag(c,function(){ return sp.value>0.02?[]:geo.h; },function(id,p){
      if(id==="a") a.set(M3.snap((p.x-geo.x0)/geo.u,0.5,1,8)); else b.set(M3.snap((p.x-geo.x0)/geo.u-a.value,0.5,1,8)); k.redraw(); });
    window.M3.fit(c,0.74,1.0);
    k.draw(function(){
      c.clear(); var ctx=c.ctx, A=a.value, B=b.value, s=A+B, fs=M3.sz(c,15);
      var M=Math.max(8,s), u=Math.min((c.W-56)/(M+0.6),(c.H-100)/(M+0.6)), g=sp.value*0.4*u;
      var x0=(c.W-s*u)/2+8, y0=Math.max(40,(c.H-30-s*u)/2+14); geo.x0=x0; geo.u=u;
      /* quadrillage de fond très discret */
      ctx.strokeStyle="#f1f4f8"; ctx.lineWidth=1; ctx.beginPath(); for(var i=0;i<=s*2;i++){ var q=i*0.5*u; ctx.moveTo(x0+q,y0); ctx.lineTo(x0+q,y0+s*u); ctx.moveTo(x0,y0+q); ctx.lineTo(x0+s*u,y0+q); } ctx.stroke();
      function R(x,y,w,h,col,t,dx,dy,area){
        var X=x0+x*u+dx, Y=y0+y*u+dy; S.draw.rrect(c,X,Y,w*u,h*u,5); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=2.5; ctx.strokeStyle="#fff"; ctx.stroke();
        S.draw.text(c,t,X+w*u/2,Y+h*u/2-(h*u>52&&w*u>60?8:0),{size:Math.min(fs+3,Math.max(12,Math.min(w*u,h*u)/3)),color:"#fff",math:true,italic:true});
        if(h*u>52&&w*u>60) S.draw.text(c,S.fmt(area,2)+" cm²",X+w*u/2,Y+h*u/2+12,{size:Math.max(11,fs-3),color:"rgba(255,255,255,.92)",weight:700}); }
      R(0,0,A,A,P.acc,"a²",-g,-g,A*A); R(A,0,B,A,P.amber,"ab",g,-g,A*B); R(0,A,A,B,P.amber,"ab",-g,g,A*B); R(A,A,B,B,P.green,"b²",g,g,B*B);
      if(err.value){
        M3.hatch(c,x0+A*u+g,y0-g,B*u,A*u,P.red); M3.hatch(c,x0-g,y0+A*u+g,A*u,B*u,P.red);
        ctx.save(); ctx.strokeStyle=P.red; ctx.lineWidth=3; ctx.setLineDash([7,5]); ctx.strokeRect(x0-g,y0-g,A*u,A*u); ctx.strokeRect(x0+A*u+g,y0+A*u+g,B*u,B*u); ctx.restore();
        S.draw.label(c,"2ab manquent dans a² + b²",x0+s*u/2,Math.min(c.H-56,y0+s*u+g+24),{color:P.red,size:fs-1}); }
      /* cotes */
      M3.dim(c,x0-g,y0-g-14,x0+A*u-g,y0-g-14,"a",P.acc); M3.dim(c,x0+A*u+g,y0-g-14,x0+s*u+g,y0-g-14,"b",P.green);
      M3.dim(c,x0-g-16,y0-g,x0-g-16,y0+A*u-g,"a",P.acc); M3.dim(c,x0-g-16,y0+A*u+g,x0-g-16,y0+s*u+g,"b",P.green);
      /* poignées */
      geo.h=[{id:"a",x:x0+A*u,y:y0-g-14,r:26},{id:"b",x:x0+s*u,y:y0+s*u,r:26}];
      if(sp.value<=0.02){ M3.handle(c,geo.h[0].x,geo.h[0].y,P.acc,false,8); M3.handle(c,geo.h[1].x,geo.h[1].y,P.green,false,9); }
      /* ligne de calcul */
      var ly=c.H-24;
      S.draw.text(c,"("+S.fmt(A,1)+" + "+S.fmt(B,1)+")² = "+S.fmt(A*A,2)+" + "+S.fmt(2*A*B,2)+" + "+S.fmt(B*B,2)+" = "+S.fmt(s*s,2),c.W/2,ly,{size:fs,color:P.ink,math:true});
      ro.set(0,S.fmt(s*s,2)); ro.set(1,S.fmt(A*A+B*B,2)); ro.set(2,S.fmt(2*A*B,2)); ro.set(3,S.fmt(s*s-A*A-B*B,2));
      var d=+df.value, tot=s*s;
      if(d===0) nt.set("Libre : glisse la poignée bleue (a) ou la poignée verte (b), ou utilise les curseurs.","");
      else if(d===1) nt.set(tot===49?"Bravo : a + b = 7, donc (a + b)² = 49. Plusieurs couples conviennent.":"Il faut a + b = 7. Pour l'instant a + b = "+S.fmt(s,1)+" et (a + b)² = "+S.fmt(tot,2)+".",tot===49?"ok":"warn");
      else if(d===2) nt.set(2*A*B===24&&A*A+B*B===25?"Gagné : a = "+S.fmt(A,0)+" et b = "+S.fmt(B,0)+" donnent 2ab = 24 et a² + b² = 25, donc (a + b)² = 49.":"Trouve a et b tels que 2ab = 24 et a² + b² = 25. Ici 2ab = "+S.fmt(2*A*B,2)+" et a² + b² = "+S.fmt(A*A+B*B,2)+".",2*A*B===24&&A*A+B*B===25?"ok":"warn");
      else nt.set(2*A*B===16?"Oui : 2ab = 16 (par exemple a = 2 et b = 4). La différence entre (a + b)² et a² + b² est toujours 2ab.":"Il faut que la différence (a + b)² − (a² + b²) = 2ab vaille 16, donc ab = 8. Ici 2ab = "+S.fmt(2*A*B,2)+".",2*A*B===16?"ok":"warn");
    });
  }
});
SFA.sim({
  id:"m3-c01-tuiles", ch:"c01", tag:"Factorisation", titre:"Tuiles algébriques : un trinôme devient un rectangle",
  resume:"Construis le rectangle (x + m)(x + n) et lis le trinôme développé.",
  but:"Choisis m et n (curseurs ou poignées), puis relève le défi : trouve les deux nombres pour fabriquer le trinôme demandé.",
  aRetenir:"x² + (m + n)x + mn = (x + m)(x + n). Pour factoriser, cherche deux nombres de somme (m + n) et de produit mn.",
  piege:"Chercher deux nombres de bon produit mais de mauvaise somme : x² + 5x + 6 = (x + 2)(x + 3), pas (x + 1)(x + 6).",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.95}), P=S.draw.palette;
    var m=k.slider("m",1,6,1,2,""), n=k.slider("n",1,6,1,3,""), x=k.slider("x (longueur de la tuile)",2,6,0.5,4,"");
    var tg=k.seg("Défi",[[0,"Libre"],[1,"x²+5x+6"],[2,"x²+7x+12"],[3,"x²+6x+8"],[4,"x²+8x+15"]],0);
    var nt=k.note("Mode libre : change m, n et x.");
    var ro=k.readouts(["Forme développée","Forme factorisée","Aire pour ce x"]);
    var T={1:[5,6],2:[7,12],3:[6,8],4:[8,15]}, geo={h:[],x0:0,y0:0,u:1};
    M3.drag(c,function(){return geo.h;},function(id,p){
      if(id==="n") n.set(M3.snap((p.x-geo.x0)/geo.u-x.value,1,1,6)); else m.set(M3.snap((p.y-geo.y0)/geo.u-x.value,1,1,6)); k.redraw(); });
    k.draw(function(){
      c.clear(); var ctx=c.ctx, M=m.value, N=n.value, X=x.value, W=X+N, H=X+M, fs=M3.sz(c,14);
      var u=Math.min((c.W-90)/(X+6),(c.H-110)/(X+6)), x0=(c.W-W*u)/2+14, y0=46; geo.x0=x0; geo.y0=y0; geo.u=u;
      function tile(xx,yy,w,h,col,t,labelSize){ ctx.fillStyle=col; ctx.fillRect(x0+xx*u,y0+yy*u,w*u,h*u); ctx.strokeStyle="#fff"; ctx.lineWidth=2; ctx.strokeRect(x0+xx*u,y0+yy*u,w*u,h*u);
        if(t) S.draw.text(c,t,x0+(xx+w/2)*u,y0+(yy+h/2)*u,{size:labelSize||fs,color:"#fff",math:true,italic:true}); }
      tile(0,0,X,X,P.acc,"x²",fs+4);
      for(var i=0;i<N;i++) tile(X+i,0,1,X,P.amber,"x",Math.max(12,Math.min(fs,u*0.7)));   /* N tuiles « x » debout */
      for(var j=0;j<M;j++) tile(0,X+j,X,1,P.amber,"x",Math.max(12,Math.min(fs,u*0.7)));   /* M tuiles « x » couchées */
      for(i=0;i<N;i++) for(j=0;j<M;j++) tile(X+i,X+j,1,1,P.green,"1",Math.max(11,Math.min(fs,u*0.6)));
      M3.dim(c,x0,y0-16,x0+X*u,y0-16,"x",P.acc); M3.dim(c,x0+X*u,y0-16,x0+W*u,y0-16,"n = "+N,P.amber);
      M3.dim(c,x0-18,y0,x0-18,y0+X*u,"x",P.acc); M3.dim(c,x0-18,y0+X*u,x0-18,y0+H*u,"m = "+M,P.amber);
      geo.h=[{id:"n",x:x0+W*u,y:y0+X*u/2,r:28},{id:"m",x:x0+X*u/2,y:y0+H*u,r:28}];
      M3.handle(c,geo.h[0].x,geo.h[0].y,P.amber,false,8); M3.handle(c,geo.h[1].x,geo.h[1].y,P.amber,false,8);
      S.draw.text(c,"(x + "+M+")(x + "+N+") = x² + "+(M+N)+"x + "+(M*N),c.W/2,Math.min(c.H-18,y0+H*u+34),{size:fs,color:P.ink,math:true});
      ro.set(0,"x² + "+(M+N)+"x + "+(M*N)); ro.set(1,"(x + "+M+")(x + "+N+")"); ro.set(2,S.fmt(W*H,2));
      var d=+tg.value; if(!d){nt.set("Mode libre : change m, n et x. Compte les tuiles : 1 carré x², "+(M+N)+" tuiles x, "+(M*N)+" petits carrés.","");}
      else{ var t=T[d]; if(M+N===t[0]&&M*N===t[1]) nt.set("Bravo : "+M+" + "+N+" = "+t[0]+" et "+M+" × "+N+" = "+t[1]+".","ok");
        else nt.set("Il faut m + n = "+t[0]+" et m × n = "+t[1]+". Pour l'instant : "+(M+N)+" et "+(M*N)+".","warn"); }
    });
  }
});
SFA.sim({
  id:"m3-c01-mental", ch:"c01", tag:"Calcul mental", titre:"Calcul mental avec les produits remarquables",
  resume:"47 × 53, 98², 101 × 99 : calcule de tête en choisissant une bonne base.",
  but:"Choisis une base c, un écart d et le type de produit, puis fais glisser « Transformer » : le dessin montre pourquoi le calcul astucieux marche. Relève ensuite un défi chronométré par toi-même.",
  aRetenir:"(c − d)(c + d) = c² − d² ; (c + d)² = c² + 2cd + d² ; (c − d)² = c² − 2cd + d².",
  piege:"Dans (c − d)², le terme du milieu est −2cd, et d² est toujours positif.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:1.08}), P=S.draw.palette, T=S.draw.tint;
    var md=k.seg("Produit",[["diff","(c−d)(c+d)"],["plus","(c+d)²"],["moins","(c−d)²"]],"diff");
    var cc=k.slider("Base c",10,100,10,50,""), d=k.slider("Écart d",1,9,1,3,"");
    var tr=k.slider("Transformer le dessin",0,1,0.02,0,"");
    var lp=k.loop(function(dt){ var v=tr.value+dt*0.5; if(v>=1){ v=1; lp.pause(); } tr.set(v); k.redraw(); });
    k.button("Animer",function(){ if(tr.value>=1) tr.set(0); lp.play(); },true);
    var chal=null, solved=false;
    k.button("Défi : calcule de tête",function(){
      var ts=["diff","plus","moins"], t=ts[Math.floor(Math.random()*3)], C=10*(1+Math.floor(Math.random()*9)), D=1+Math.floor(Math.random()*5);
      md.set(t); cc.set(C); d.set(D); chal={t:t,C:C,D:D}; solved=false; ans.set(""); ans.el.focus(); });
    var ans=k.input("Ta réponse au défi",""), nt=k.note("Mode exploration. Appuie sur « Défi » pour t'entraîner.");
    var ro=k.readouts(["Calcul de tête","Résultat","Calcul direct","Vérification"]);
    function calc(t,C,D){ if(t==="diff") return {l1:(C-D)+" × "+(C+D),txt:C+"² − "+D+"²",res:C*C-D*D,dir:(C-D)*(C+D),l2:S.fmt(C*C,0)+" − "+D*D};
      if(t==="plus") return {l1:(C+D)+"²",txt:C+"² + 2×"+C+"×"+D+" + "+D+"²",res:C*C+2*C*D+D*D,dir:(C+D)*(C+D),l2:S.fmt(C*C,0)+" + "+2*C*D+" + "+D*D};
      return {l1:(C-D)+"²",txt:C+"² − 2×"+C+"×"+D+" + "+D+"²",res:C*C-2*C*D+D*D,dir:(C-D)*(C-D),l2:S.fmt(C*C,0)+" − "+2*C*D+" + "+D*D}; }
    k.draw(function(){
      c.clear(); var ctx=c.ctx, C=cc.value, D=d.value, t=md.value, r=calc(t,C,D), fs=M3.sz(c,15), hide=chal&&!solved;
      if(chal&&!solved&&+String(ans.value).replace(",",".").replace(/\s/g,"")===r.res&&ans.value!==""){ solved=true; hide=false; }
      /* dessin non proportionnel : c = 6,4 unités, d = 0,8 à 2,3 unités */
      var cv=6.4, dv=0.8+(D-1)/8*1.5, u=Math.min((c.W-70)/(cv+dv+0.4),(c.H-250)/(cv+dv)), tt=tr.value;
      var x0=(c.W-(cv+dv)*u)/2, y0=70;
      S.draw.text(c,r.l1,c.W/2,26,{size:Math.min(30,c.W/12),color:P.ink,math:true});
      function RR(x,y,w,h,col,lab,sz){ var X=x0+x*u,Y=y0+y*u; S.draw.rrect(c,X,Y,w*u,h*u,4); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke(); if(lab) S.draw.text(c,lab,X+w*u/2,Y+h*u/2,{size:sz||fs,color:"#fff",math:true,italic:true}); }
      var Cn=C, Dn=D;
      if(t==="diff"){
        /* carré c×c privé du coin d×d = rectangle (c−d)(c+d) : la bande du bas pivote et se place à droite */
        RR(0,0,cv,cv-dv,P.acc,"c × (c − d)");
        var pw=cv-dv, ph=dv, pcx0=x0+(pw/2)*u, pcy0=y0+(cv-dv+ph/2)*u, pcx1=x0+(cv+dv/2)*u, pcy1=y0+((cv-dv)/2)*u, ang=tt*Math.PI/2;
        ctx.save(); ctx.translate(pcx0+(pcx1-pcx0)*tt,pcy0+(pcy1-pcy0)*tt); ctx.rotate(ang);
        S.draw.rrect(c,-pw*u/2,-ph*u/2,pw*u,ph*u,4); ctx.fillStyle=P.amber; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke();
        ctx.restore();
        if(tt<0.5) S.draw.text(c,"(c − d) × d",x0+pw/2*u,pcy0,{size:fs-2,color:"#fff",math:true}); else if(tt>0.95) S.draw.text(c,"d × (c − d)",pcx1,pcy1,{size:fs-3,color:"#fff",math:true});
        ctx.save(); ctx.strokeStyle=P.red; ctx.lineWidth=2.5; ctx.setLineDash([6,4]); ctx.strokeRect(x0+(cv-dv)*u,y0+(cv-dv)*u,dv*u,dv*u); ctx.restore();
        S.draw.text(c,"d²",x0+(cv-dv/2)*u,y0+(cv-dv/2)*u,{size:fs-2,color:P.red,math:true,italic:true});
        S.draw.label(c,tt<0.5?"carré c² moins le coin d²":"rectangle (c − d) × (c + d)",c.W/2,y0+cv*u+26,{color:P.acc,size:fs-2});
      } else if(t==="plus"){
        var gp=tt*0.5*u;
        function PR(x,y,w,h,dx,dy,col,lab){ var X=x0+x*u+dx,Y=y0+y*u+dy; S.draw.rrect(c,X,Y,w*u,h*u,4); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke(); S.draw.text(c,lab,X+w*u/2,Y+h*u/2,{size:fs-1,color:"#fff",math:true,italic:true}); }
        PR(0,0,cv,cv,-gp,-gp,P.acc,"c²"); PR(cv,0,dv,cv,gp,-gp,P.amber,"c × d"); PR(0,cv,cv,dv,-gp,gp,P.amber,"d × c"); PR(cv,cv,dv,dv,gp,gp,P.green,"d²");
        S.draw.label(c,"c² + cd + dc + d²",c.W/2,y0+(cv+dv)*u+gp+26,{color:P.acc,size:fs-2});
      } else {
        var gm=tt*0.5*u;
        function MR(x,y,w,h,dx,dy,col,lab,hat){ var X=x0+x*u+dx,Y=y0+y*u+dy; S.draw.rrect(c,X,Y,w*u,h*u,4); ctx.fillStyle=col; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle="#fff"; ctx.stroke(); S.draw.text(c,lab,X+w*u/2,Y+h*u/2,{size:fs-2,color:"#fff",math:true,italic:true}); }
        MR(0,0,cv-dv,cv-dv,-gm,-gm,P.green,"(c − d)²");
        MR(cv-dv,0,dv,cv-dv,gm,-gm,P.red,"d(c−d)"); MR(0,cv-dv,cv-dv,dv,-gm,gm,P.red,"d(c − d)");
        MR(cv-dv,cv-dv,dv,dv,gm,gm,P.amber,"d²");
        S.draw.label(c,"c² − 2cd + d² : on retire deux bandes cd, mais d² a été retiré deux fois",c.W/2,y0+cv*u+gm+26,{color:P.acc,size:fs-3});
      }
      S.draw.text(c,"Schéma non proportionnel",c.W-8,c.H-8,{size:10.5,color:P.grey,align:"right",weight:600});
      var yy=c.H-98;
      if(hide){ S.draw.text(c,"= ?",c.W/2,yy+40,{size:fs+8,color:P.amber,math:true}); S.draw.text(c,"Écris ta réponse dans la case « Ta réponse au défi »",c.W/2,yy+72,{size:fs-2,color:P.grey}); }
      else { S.draw.text(c,"= "+r.txt,c.W/2,yy,{size:fs+1,color:P.acc,math:true}); S.draw.text(c,"= "+r.l2,c.W/2,yy+30,{size:fs+1,color:P.amber,math:true}); S.draw.text(c,"= "+S.fmt(r.res,0),c.W/2,yy+64,{size:fs+8,color:P.green,math:true}); }
      ro.set(0,hide?"?":r.txt); ro.set(1,hide?"?":S.fmt(r.res,0)); ro.set(2,S.fmt(r.dir,0)); ro.set(3,r.res===r.dir?"identique ✓":"différent ✗");
      if(chal){ nt.set(solved?"Juste ! "+r.l1+" = "+S.fmt(r.res,0)+". Relance un défi.":"Défi : calcule "+r.l1+" de tête en utilisant "+(t==="diff"?"c² − d²":t==="plus"?"c² + 2cd + d²":"c² − 2cd + d²")+" avec c = "+C+" et d = "+D+".",solved?"ok":""); }
    });
  }
});
/* <v8 m3-c01-priorites> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : le calcul se replie étape par étape (les morceaux se rejoignent et fusionnent) ; un ticket de caisse, des tuiles +1 / −1 ou des dalles montrent pourquoi l'ordre compte */
var nb = function(v){ return D.fx(v, 0); }, par = function(v){ return v < 0 ? "(" + nb(v) + ")" : nb(v); };
var EX = [ {n: "2 + 3 × x", min: 1, max: 6, v: 4, un: "€"}, {n: "20 − (x − 3)", min: 4, max: 17, v: 12, un: "€"}, {n: "−x²", min: -5, max: 5, v: 3, un: ""}, {n: "(−x)²", min: -5, max: 5, v: 3, un: ""}, {n: "50 − 2 × x²", min: 1, max: 5, v: 3, un: ""} ];
function N(v){ return {k: "n", t: typeof v === "string" ? v : nb(v)}; } function O(t){ return {k: "o", t: t}; } function P(t){ return {k: "p", t: t}; } var E2 = {k: "e", t: "2"};
/* lignes du calcul : R[0] la première, F[i] = {a, b (morceaux qui fusionnent), r (résultat), l (détail), w (raison)} */
function calc(e, x){
  var R, F, q = x * x;
  if (e === 0){ R = [N(2), O("+"), N(3), O("×"), N(x)]; F = [{a: 2, b: 4, r: 3 * x, l: "3 × " + x + " = " + 3 * x, w: "× passe avant +"}, {a: 0, b: 2, r: 2 + 3 * x, l: "2 + " + 3 * x + " = " + (2 + 3 * x), w: "+ vient en dernier"}]; }
  else if (e === 1){ R = [N(20), O("−"), P("("), N(x), O("−"), N(3), P(")")]; F = [{a: 2, b: 6, r: x - 3, l: x + " − 3 = " + (x - 3), w: "la parenthèse passe d'abord"}, {a: 0, b: 2, r: 23 - x, l: "20 − " + (x - 3) + " = " + (23 - x), w: "la soustraction vient après"}]; }
  else if (e === 2){ R = [O("−"), N(par(x)), E2]; F = [{a: 1, b: 2, r: q, l: par(x) + " × " + par(x) + " = " + q, w: "le carré passe avant le signe −"}, {a: 0, b: 1, r: -q, l: "l'opposé de " + q, w: "le signe − vient après le carré"}]; }
  else if (e === 3 && x >= 0){ R = [N("(−" + x + ")"), E2]; F = [{a: 0, b: 1, r: q, l: "(−" + x + ") × (−" + x + ") = " + q, w: "toute la parenthèse est au carré"}]; }
  else if (e === 3){ R = [P("("), O("−"), N(par(x)), P(")"), E2]; F = [{a: 0, b: 3, r: -x, l: "l'opposé de " + nb(x), w: "la parenthèse passe d'abord"}, {a: 0, b: 1, r: q, l: -x + " × " + -x + " = " + q, w: "puis le carré"}]; }
  else { R = [N(50), O("−"), N(2), O("×"), N(x), E2]; F = [{a: 4, b: 5, r: q, l: x + " × " + x + " = " + q, w: "la puissance passe d'abord"}, {a: 2, b: 4, r: 2 * q, l: "2 × " + q + " = " + 2 * q, w: "× passe avant −"}, {a: 0, b: 2, r: 50 - 2 * q, l: "50 − " + 2 * q + " = " + (50 - 2 * q), w: "− vient en dernier"}]; }
  var L = [R]; F.forEach(function(f, i){ L.push(L[i].slice(0, f.a).concat([N(f.r)], L[i].slice(f.b + 1))); });
  var ju = F[F.length - 1].r, pi = [5 * x, 17 - x, q, -q, 50 - 4 * q][e];
  return {L: L, F: F, n: F.length, ju: ju, pi: pi, t: ["2 + 3 × " + x, "20 − (" + x + " − 3)", x < 0 ? "−(" + nb(x) + ")²" : "−" + x + "²", x < 0 ? "(−(" + nb(x) + "))²" : "(−" + x + ")²", "50 − 2 × " + x + "²"][e],
    pt: ["(2 + 3) × " + x, "20 − " + x + " − 3", x < 0 ? "(−(" + nb(x) + "))²" : "(−" + x + ")²", x < 0 ? "−(" + nb(x) + ")²" : "−" + x + "²", "50 − (2 × " + x + ")²"][e]};
}
SFA.sim({
  id: "m3-c01-priorites", ch: "c01", tag: "Signes",
  titre: "Priorités et signes : quel calcul d'abord ?",
  resume: "Le calcul se replie étape par étape : 2 + 3 × 4 fait 14 et non 20, −3² fait −9 et (−3)² fait 9.",
  but: "Clique l'opération qui se calcule en premier : ses morceaux se rejoignent et fusionnent. Le ticket de caisse, les tuiles ou les dalles montrent ce que donne le bon ordre, et ce que coûte le mauvais.",
  aRetenir: "D'abord les parenthèses, puis les puissances, puis × et ÷, enfin + et −. À priorité égale, on calcule de gauche à droite. Dans −3², le carré ne porte que sur 3 : −3² = −9. Un « − » devant une parenthèse change tous les signes à l'intérieur : 20 − (12 − 3) = 20 − 12 + 3.",
  piege: "Calculer de gauche à droite : 2 + 3 × 4 n'est pas 5 × 4 = 20. Et −3² = −9, pas 9 : pour obtenir 9, il faut écrire (−3)².",
  build: function(k, S){
    var VH = 608, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {ops: []}, TF = 28;
    var st = {e: 0, x: 4, p: 0, go: 0, pg: 0, pt: 0, T: 0, wake: 5, bad: -1, bt: 0, msg: ""};
    var se = k.select("Calcul", EX.map(function(o, i){ return [i, o.n]; }), 0, function(v){ stop(); choix(+v); });
    var sl = k.slider("Valeur de x", 1, 6, 1, 4, "", function(v){ stop(); st.x = v; });
    var tg = k.toggle("Montrer le piège", false, function(v){ stop(); st.pt = v ? 1 : 0; });
    k.button("Étape suivante ▶", function(){ stop(); suite(); }, true); k.button("Déplier le calcul", function(){ stop(); st.p = st.go = 0; });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Calcul", "Valeur juste", "Avec le piège"]), nt = D.note(k);
    function regle(e, x){ if (st.e !== e || +sl.el.max !== EX[e].max){ st.e = e; se.set(e); sl.el.min = EX[e].min; sl.el.max = EX[e].max; } st.x = x; if (sl.value !== x) sl.set(x); }
    function choix(e){ st.p = st.go = 0; st.e = -1; regle(e, EX[e].v); }
    function stop(){ if (demo.on){ st.p = st.go = Math.round(st.p); st.pt = st.pt > 0.5 ? 1 : 0; tg.set(!!st.pt); } demo.stop(); st.msg = ""; st.bad = -1; }
    function suite(){ var n = calc(st.e, st.x).n; if (st.p < st.go) st.p = st.go; if (st.go >= n){ st.p = st.go = 0; } else st.go++; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var z = t < 12.4 ? 0 : t < 19 ? 2 : 3, L = z === 0 ? [1.5, 4.4] : z === 2 ? [13.9, 15.8] : [20.4]; regle(z, EX[z].v); st.p = 0; L.forEach(function(a){ st.p += D.u(t, a, a + 1.6); });
      st.pt = z === 0 ? D.ease(D.u(t, 8, 8.7)) : z === 3 ? D.ease(D.u(t, 23.6, 24.3)) : 0; st.pg = st.pt; st.go = st.p; if (tg.value !== st.pt > 0.5) tg.set(st.pt > 0.5); }
    function titre(t){ return D.titre(t, [[0, "2 + 3 × 4 : combien ?", ["un pain à 2 €, trois jus à 4 €"]], [1.6, "D'abord 3 × 4", ["la multiplication passe avant l'addition", "× passe avant +"]],
        [3.1, "Trois jus : 12 €", ["la multiplication passe avant l'addition", "× passe avant +"]], [5.9, [["2 + 3 × 4 = 14 €", D.GREEN]], ["le pain, plus les trois jus : c'est le bon ticket", "le pain, plus les trois jus"]],
        [8.3, [["De gauche à droite : 20 €", D.RED]], ["on paierait 5 articles à 4 €, pain compris : 6 € de trop", "5 articles à 4 € : 6 € de trop"]],
        [12.4, "Et −3², alors ?", ["le signe − ou le carré : lequel d'abord ?"]], [14, "D'abord le carré", ["le petit 2 ne porte que sur le 3"]], [15.5, "3² = 9", ["le petit 2 ne porte que sur le 3"]], [17, [["−3² = −9", D.RED]], ["le signe − retourne tout le carré : neuf tuiles −1", "le signe − retourne tout le carré"]],
        [19, "Avec des parenthèses ?", ["(−3)² : cette fois, le − est dans le carré", "cette fois, le − est dans le carré"]], [21.7, [["(−3)² = 9", D.BLUE]], ["(−3) × (−3) : deux signes −, le produit est positif", "(−3) × (−3) : le produit est positif"]],
        [24.2, [["−3² = −9", D.RED], [" et ", D.INK], ["(−3)² = 9", D.BLUE]], ["sans parenthèses, le carré ne prend que le 3"]]]); }
    /* ---- gestes : cliquer l'opération ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = null; G.ops.forEach(function(o){ if (Math.hypot(p.x - o.x, p.y - o.y) < o.r + 9) h = o; });
      if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; }
      if (type !== "down" || !h) return; var d = demo.on; stop(); if (d && st.p !== h.row){ k.redraw(); return; }
      if (st.p < st.go) return; if (h.fin){ st.p = st.go = 0; } else if (h.ok) st.go = st.p + 1; else { st.bad = h.i; st.bt = 1; st.msg = "« " + h.t + " » attend : " + calc(st.e, st.x).F[st.p].w; } k.redraw(); });
    /* ---- morceaux ---- */
    function large(ctx, T, s, h){ return T.k === "n" ? Math.max(h * 0.95, D.tw(ctx, T.t, s, 800) + s * 0.8) : T.k === "o" ? h * 0.76 : T.k === "p" ? s * 0.42 : h * 0.5; }
    function disque(ctx, x, y, r, col, t, s){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, D.shade(cn, 0.3)], [1, D.shade(cn, -0.12)]])); ctx.restore(); D.T(ctx, t, x, y + 0.5, {s: s, w: 800, c: D.dk(ctx) ? "#0f1b2e" : "#ffffff"}); }); }
    function morceau(ctx, T, x, y, s, h, al, col){ if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al;
      if (T.k === "n"){ var w = large(ctx, T, s, h); D.card(ctx, x - w / 2, y - h / 2, w, h, 9); if (col){ D.raw(ctx, function(){ D.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fillStyle = D.rgba(D.nt(ctx, col), 0.14); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2; D.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.stroke(); } D.T(ctx, T.t, x, y + 1, {s: s, w: 800, c: col || D.INK}); }
      else if (T.k === "o") disque(ctx, x, y, h * 0.36, D.BLUE, T.t, s * 0.92); else if (T.k === "p") D.T(ctx, T.t, x, y, {s: s * 1.5, w: 600, c: D.INK}); else disque(ctx, x, y - h * 0.34, h * 0.25, D.VI, "2", s * 0.6); ctx.restore(); }
    /* ---- l'arbre du calcul ---- */
    function arbre(ctx, W, y0, hc, C, hot){ var n = C.n, s = n > 2 ? 22 : 31, gp = W < 420 ? 6 : 10, lt = function(){ return C.L[0].reduce(function(a, T, j){ return a + large(ctx, T, s, s * 1.68) + (j && T.k !== "e" ? gp : 0); }, 0); }; while (s > 20 && lt() > W - 56) s -= 0.5; var h = s * 1.68, ya = y0 + 38 + h / 2 + (n === 1 ? 14 : 0), yb = y0 + hc - 13 - h / 2 - (n === 1 ? 14 : 0), dy = (yb - ya) / n, i, j, row, X = [], w0, x; G.ops = [];
      if (C.L[0].length < 4) gp += 5; w0 = 0; C.L[0].forEach(function(T, j){ w0 += large(ctx, T, s, h) + (j && T.k !== "e" ? gp : 0); }); x = (W - w0) / 2; X[0] = C.L[0].map(function(T, j){ var w = large(ctx, T, s, h); if (j && T.k !== "e") x += gp; x += w; return x - w / 2; });
      C.F.forEach(function(f, i){ var a = X[i][f.a] - large(ctx, C.L[i][f.a], s, h) / 2, b = X[i][f.b] + large(ctx, C.L[i][f.b], s, h) / 2; f.x0 = a; f.x1 = b; f.cx = (a + b) / 2; X.push(X[i].slice(0, f.a).concat([f.cx], X[i].slice(f.b + 1))); });
      /* place du résultat, encore inconnu */
      var af = 1 - D.u(st.p, n - 0.8, n - 0.5); if (af > 0){ var xf = C.F[n - 1].cx, hf = h * 0.94; ctx.save(); ctx.globalAlpha *= af; ctx.strokeStyle = D.rgba("#7186a3", 0.75); ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); D.rr(ctx, xf - hf * 0.62, yb - hf / 2, hf * 1.24, hf, 9); ctx.stroke(); ctx.setLineDash([]); D.T(ctx, "?", xf, yb + 1, {s: s * 0.9, w: 800, c: D.MUT}); if (st.p === 0 && !hot) for (i = 0; i < 3; i++) D.disc(ctx, xf, D.lerp(ya + h / 2 + 22, yb - hf / 2 - 22, i / 2), 2.6, D.rgba("#7186a3", 0.5)); ctx.restore(); }
      for (i = 0; i <= n; i++){ var u = D.clamp(st.p - i, 0, 1), up = i ? D.clamp(st.p - i + 1, 0, 1) : 1, y = ya + i * dy, f = C.F[i]; if (up < 1 && i) break;
        /* entonnoir : le groupe et son résultat */
        if (f && (u > 0 || hot)){ var ub = Math.max(u > 0 ? D.u(u, 0, 0.2) : 0, u > 0 ? 0 : hot), wr = large(ctx, N(f.r), s, h) / 2, m = D.ease(D.u(u, 0.22, 0.8)), y1 = y + h / 2 + 5, y2 = y + dy - h / 2; ctx.save(); ctx.globalAlpha *= ub;
          D.raw(ctx, function(){ var o = D.nt(ctx, D.ORANGE); var bo = n > 2 ? 2 : 5; D.rr(ctx, f.x0 - bo, y - h / 2 - bo, f.x1 - f.x0 + 2 * bo, h + 2 * bo, 11); ctx.fillStyle = D.rgba(o, 0.2); ctx.fill(); ctx.strokeStyle = o; ctx.lineWidth = 2; ctx.stroke();
            if (m > 0){ var ym = D.lerp(y1, y2, m), xl = D.lerp(f.x0 - 3, f.cx - wr, m), xr = D.lerp(f.x1 + 3, f.cx + wr, m); ctx.beginPath(); ctx.moveTo(f.x0 - 3, y1); ctx.lineTo(f.x1 + 3, y1); ctx.lineTo(xr, ym); ctx.lineTo(xl, ym); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y1, 0, y2, [[0, D.rgba(o, 0.26)], [1, D.rgba(o, 0.1)]]); ctx.fill(); } }); ctx.restore(); }
        row = C.L[i]; row.forEach(function(T, j){ var dans = f && j >= f.a && j <= f.b, sh = st.bad === j && !demo.on && Math.round(st.p) === i ? Math.sin(st.bt * 26) * 6 * st.bt : 0; if (f && !dans && u > 0) D.line(ctx, [[X[i][j], y + h * 0.42], [X[i][j], y + dy * D.ease(D.u(u, 0.22, 0.8))]], D.rgba("#7186a3", 0.45), 1.6);
          morceau(ctx, T, X[i][j] + sh, y, s, h, u > 0 ? (dans && u < 1 ? (u < 0.22 ? 1 : 0.68 * D.u(u, 0.62, 0.95)) : D.lerp(1, 0.68, D.u(u, 0.3, 1))) : 1, i === n ? D.GREEN : null); });
        if (u > 0 && u < 1){ var mv = D.ease(D.u(u, 0.22, 0.8)), po = D.ease(D.u(u, 0.68, 0.95)); row.forEach(function(T, j){ var dans = j >= f.a && j <= f.b; morceau(ctx, T, dans ? D.lerp(X[i][j], f.cx, mv) : X[i][j], y + dy * mv, s, h, dans ? 1 - po : D.u(u, 0.48, 0.68)); });
          if (po > 0){ ctx.save(); ctx.translate(f.cx, y + dy); ctx.scale(D.lerp(0.6, 1, po), D.lerp(0.6, 1, po)); morceau(ctx, N(f.r), 0, 0, s, h, po, i + 1 === n ? D.GREEN : null); ctx.restore(); } }
        if (u >= 1) D.T(ctx, f.l, f.cx, y + dy / 2 + 2, {s: n > 2 ? 12.6 : 14.5, w: 800, c: D.OTX, halo: true, hw: 3});
        /* opérations cliquables */
        if (u === 0 && up === 1 && (i === n || !f || st.p === i)){ if (i === n) G.ops.push({x: X[n][0], y: y, r: h * 0.5, fin: 1, row: n}); else row.forEach(function(T, j){ if (T.k === "o" || T.k === "e"){ var e = T.k === "e", oy = y - (e ? h * 0.34 : 0), r = h * (e ? 0.25 : 0.36); G.ops.push({x: X[i][j], y: oy, r: r, i: j, t: e ? "²" : T.t, ok: j >= f.a && j <= f.b, row: i}); if (!demo.on && st.go === st.p) D.appel(ctx, X[i][j], oy, r + 1, e ? D.VI : D.BLUE, st.T); } }); break; } } }
    /* ---- ticket de caisse : le papier sort ligne par ligne (rv = lignes imprimées) ---- */
    function ticket(ctx, cx, y, w, L, rv, col, al){ if (al <= 0.01) return; var dk = D.dk(ctx), lh = 27, x = cx - w / 2, hh = 14 + rv * lh + 9, i, z = 7; ctx.save(); ctx.globalAlpha *= al;
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + hh); var m = Math.round(w / 10), q = w / m; for (i = m; i > 0; i--){ ctx.lineTo(x + (i - 0.5) * q, y + hh + z); ctx.lineTo(x + (i - 1) * q, y + hh); } ctx.closePath(); ctx.fillStyle = dk ? D.lin(ctx, 0, y, 0, y + hh, [[0, "#1c2c46"], [1, "#263a5a"]]) : D.lin(ctx, 0, y, 0, y + hh, [[0, "#eceff3"], [0.12, "#fffefb"], [1, "#fffefb"]]); ctx.fill(); ctx.restore();
        if (dk){ ctx.strokeStyle = "rgba(150,180,230,.3)"; ctx.lineWidth = 1; ctx.stroke(); }
        D.rr(ctx, x - (w < 135 ? 8 : 12), y - 9, w + (w < 135 ? 16 : 24), 14, 7); ctx.fillStyle = D.lin(ctx, 0, y - 9, 0, y + 5, dk ? [[0, "#5b7196"], [1, "#35496b"]] : [[0, "#6b7b92"], [1, "#3e4d63"]]); ctx.fill(); });
      ctx.beginPath(); ctx.rect(x, y + 5, w, hh); ctx.clip(); var y1 = y + 14 + lh / 2; L.forEach(function(l, i){ var tot = l[3], yy = y1 + i * lh; if (i > rv - 0.35) return; if (tot) D.line(ctx, [[x + 10, yy - lh / 2 + 1], [x + w - 10, yy - lh / 2 + 1]], "#8a97aa", 1.4, [4, 3]); var wr = D.tw(ctx, l[1], tot ? 17 : 14.5, 800); D.fit(ctx, l[0], x + 11, yy + 2, w - 30 - wr, {s: tot ? 14.5 : 14, w: tot ? 800 : 700, a: "left", c: l[2] || D.INK}); D.T(ctx, l[1], x + w - 11, yy + 2, {s: tot ? 17 : 14.5, w: 800, a: "right", c: l[2] || (tot ? col : D.INK)}); }); ctx.restore(); }
    /* ---- objets posés sur le comptoir ---- */
    function pain(ctx, x, y, w){ D.raw(ctx, function(){ var h = w * 0.27, dk = D.dk(ctx), i; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); if (!dk){ ctx.shadowColor = "rgba(60,30,5,.3)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 4; } ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, "#eebf7c"], [0.45, "#cf8d3f"], [1, "#98591c"]]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = "#fbe3b8"; ctx.lineCap = "round"; ctx.lineWidth = h * 0.14; for (i = -2; i <= 2; i++){ ctx.beginPath(); ctx.moveTo(i * w * 0.16 - h * 0.2, h * 0.14); ctx.quadraticCurveTo(i * w * 0.16, -h * 0.05, i * w * 0.16 + h * 0.3, -h * 0.27); ctx.stroke(); } ctx.restore(); }); }
    function jus(ctx, x, y, h){ D.raw(ctx, function(){ var w = h * 0.4, dk = D.dk(ctx); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.moveTo(x - w * 0.2, y - h * 0.9); ctx.lineTo(x + w * 0.2, y - h * 0.9); ctx.lineTo(x + w * 0.22, y - h * 0.76); ctx.quadraticCurveTo(x + w / 2, y - h * 0.68, x + w / 2, y - h * 0.52); ctx.lineTo(x + w / 2, y - h * 0.06); ctx.quadraticCurveTo(x + w / 2, y, x + w * 0.38, y); ctx.lineTo(x - w * 0.38, y); ctx.quadraticCurveTo(x - w / 2, y, x - w / 2, y - h * 0.06); ctx.lineTo(x - w / 2, y - h * 0.52); ctx.quadraticCurveTo(x - w / 2, y - h * 0.68, x - w * 0.22, y - h * 0.76); ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#e07b12"], [0.3, "#ffb84d"], [1, "#c9620a"]]); ctx.fill(); ctx.restore();
      D.rr(ctx, x - w * 0.24, y - h, w * 0.48, h * 0.12, 2); ctx.fillStyle = "#2f7d4f"; ctx.fill(); D.rr(ctx, x - w / 2, y - h * 0.42, w, h * 0.24, 1); ctx.fillStyle = "rgba(255,255,255,.88)"; ctx.fill(); D.disc(ctx, x, y - h * 0.3, h * 0.075, "#e8891c"); D.line(ctx, [[x - w * 0.31, y - h * 0.56], [x - w * 0.31, y - h * 0.48]], "rgba(255,255,255,.7)", 2.4); }); }
    function livre(ctx, x, y, h){ D.raw(ctx, function(){ var w = h * 0.72; ctx.save(); if (!D.dk(ctx)){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 4; } D.rr(ctx, x - w / 2 + 4, y + 3, w, h, 3); ctx.fillStyle = "#e9e4d8"; ctx.fill(); ctx.restore(); D.rr(ctx, x - w / 2, y, w, h, 4); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, "#17436f"], [0.09, "#2f6ea8"], [0.13, "#17436f"], [0.18, "#2a659d"], [1, "#1d5186"]]); ctx.fill(); D.rr(ctx, x - w * 0.24, y + h * 0.2, w * 0.6, h * 0.09, 2); ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.fill(); D.rr(ctx, x - w * 0.24, y + h * 0.35, w * 0.4, h * 0.05, 2); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fill(); }); }
    function objets(ctx, e, x, y0, zw, xv, al){ if (al <= 0.01) return; ctx.save(); ctx.globalAlpha *= al; var a1 = D.u(st.p, 0.8, 1), i, m = Math.min(zw, 210);
      if (e === 0){ pain(ctx, x - m * 0.17, y0 + 24, m * 0.55); D.tag(ctx, "2 €", x + m * 0.32, y0 + 24, {s: 14, c: D.OTX}); for (i = -1; i <= 1; i++){ jus(ctx, x + i * m * 0.29, y0 + 128, 78); D.tag(ctx, xv + " €", x + i * m * 0.29, y0 + 144, {s: 13.5, c: D.OTX}); }
        if (a1 > 0){ ctx.globalAlpha *= a1; D.accolade(ctx, x - m * 0.42, x + m * 0.42, y0 + 158, 13, D.ORANGE, 2.4); D.T(ctx, "3 × " + xv + " = " + 3 * xv + " €", x, y0 + 182, {s: 16, w: 800, c: D.OTX}); } }
      else { D.raw(ctx, function(){ var dk = D.dk(ctx), w = m * 0.62; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } D.rr(ctx, x - w / 2, y0 + 2, w, 46, 5); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "#29527d"], [1, "#3a6da0"]] : [[0, "#cfe0f2"], [1, "#a9c6e4"]]); ctx.fill(); ctx.restore(); D.rr(ctx, x - w / 2 + 5, y0 + 7, w - 10, 36, 3); ctx.strokeStyle = dk ? "rgba(220,235,255,.4)" : "rgba(26,95,168,.45)"; ctx.lineWidth = 1.2; ctx.stroke(); });
        D.T(ctx, "20 €", x, y0 + 26, {s: 19, w: 800, c: D.BLUE}); livre(ctx, x - m * 0.24, y0 + 64, 84); D.tag(ctx, xv + " €", x - m * 0.24, y0 + 136, {s: 14, c: D.OTX}); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); D.rr(ctx, x + m * 0.06, y0 + 76, m * 0.42, 50, 6); ctx.stroke(); ctx.setLineDash([]); D.T(ctx, "bon", x + m * 0.27, y0 + 91, {s: 13, w: 700, c: D.GREEN}); D.T(ctx, "− 3 €", x + m * 0.27, y0 + 111, {s: 17, w: 800, c: D.GREEN});
        if (a1 > 0){ ctx.globalAlpha *= a1; D.fit(ctx, [xv + " − 3 = " + (xv - 3) + " € à payer", "à payer : " + (xv - 3) + " €"], x, y0 + 180, zw - 12, {s: 15.5, w: 800, c: D.OTX}); } } ctx.restore(); }
    /* ---- tuiles +1 (bleues) et −1 (rouges) : n lignes de n, f = retournement (0 : signe s0, 1 : signe s1) ---- */
    function tuile(ctx, x, y, z, s, sx){ D.raw(ctx, function(){ var cn = D.nt(ctx, s > 0 ? D.BLUE : D.RED), w = z * Math.max(0.05, sx); D.rr(ctx, x - w / 2, y - z / 2, w, z, 4); ctx.fillStyle = D.lin(ctx, 0, y - z / 2, 0, y + z / 2, [[0, D.shade(cn, 0.22)], [1, D.shade(cn, -0.08)]]); ctx.fill(); if (sx > 0.6) D.T(ctx, s > 0 ? "+1" : "−1", x, y + 0.5, {s: Math.max(12.2, z * 0.42), w: 800, c: D.dk(ctx) ? "#0f1b2e" : "#ffffff"}); }); }
    function carre(ctx, cx, cy, z, n, rows, s0, s1, f){ var i, j; for (j = 0; j < n; j++) for (i = 0; i < n; i++){ var al = D.clamp(rows - j, 0, 1); if (al <= 0) continue; var u = s0 === s1 ? 1 : D.clamp(f * 1.9 - 0.9 * (i + j) / Math.max(1, 2 * n - 2), 0, 1), sg = u < 0.5 ? s0 : s1; ctx.save(); ctx.globalAlpha *= al; tuile(ctx, cx + (i - (n - 1) / 2) * (z + 3), cy + (j - (n - 1) / 2) * (z + 3) - 14 * (1 - al), z, sg, Math.abs(Math.cos(Math.PI * u))); ctx.restore(); } }
    function tuiles(ctx, e, x, C, cx, y0, z){ var n = Math.abs(x), sx = x < 0 ? -1 : 1, S, i = Math.min(C.n - 1, Math.floor(st.p)), u = st.p - i, A, B, q = n * n;   /* états : [lignes montrées, signe, légende] */
      S = e === 2 ? [[1, sx, nb(x)], [n, 1, par(x) + "² = " + q], [n, -1, C.t + " = " + nb(-q)]] : x >= 0 ? [[1, -1, "−" + x], [n, 1, C.t + " = " + q]] : [[1, -1, nb(x)], [1, 1, "−(" + nb(x) + ") = " + n], [n, 1, C.t + " = " + q]];
      A = S[i]; B = S[i + 1]; if (n) carre(ctx, cx, y0 + 86, z, n, D.lerp(A[0], B[0], D.u(u, 0.3, 0.7) * (n > 1 ? 1 : 0)), A[1], B[1], D.u(u, 0.55, 1)); else D.T(ctx, "aucune tuile : 0", cx, y0 + 86, {s: 15, w: 700, c: D.MUT}); var fin = st.p >= C.n, l = u >= 0.95 ? B : A; if (!(u > 0.05 && u < 0.95)) D.T(ctx, l[2], cx, y0 + 86 + Math.max(1, n) * (z + 3) / 2 + 20, {s: 18, w: 800, c: !n ? D.INK : fin || l[1] < 0 ? (l[1] < 0 ? D.RED : D.BLUE) : D.INK}); }
    /* 50 dalles (10 × 5) : deux carrés de côté x s'y logent toujours */
    function dalle(ctx, x, y, z, col, al){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); ctx.globalAlpha *= al; D.rr(ctx, x + 0.8, y + 0.8, z - 1.6, z - 1.6, 2.5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + z, [[0, D.shade(cn, 0.2)], [1, D.shade(cn, -0.06)]]); ctx.fill(); ctx.globalAlpha /= al; }); }
    function dalles(ctx, x, C, cx, y0, z){ var i, j, u = D.u(st.p, 0.2, 1), v = D.u(st.p, 1.2, 2), X0 = cx - 5 * z, Y0 = y0 + 14; for (j = 0; j < 5; j++) for (i = 0; i < 10; i++){ var a = i < x && j < x, b = i >= 5 && i < 5 + x && j < x, on = a && (j * x + i) / (x * x) < u || b && (j * x + i - 5) / (x * x) < v; dalle(ctx, X0 + i * z, Y0 + j * z, z, on ? D.ORANGE : "#8fa3bd", on ? 1 : 0.55); }
      var y = Y0 + 5 * z + 20, fin = st.p >= 3; D.T(ctx, st.p < 1 ? "50 dalles en stock" : st.p < 2 ? "un carré de " + x + " × " + x + " : " + x * x : "deux carrés : 2 × " + x * x + " = " + 2 * x * x, cx, y, {s: z < 17 ? 13.5 : 15, w: 800, c: st.p < 1 ? D.MUT : D.OTX}); if (fin) D.T(ctx, "reste : " + C.ju, cx, y + 25, {s: 18, w: 800, c: D.GREEN}); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, e = st.e, x = st.x, C = calc(e, x), on = demo.on, t = demo.t; st.p = Math.min(st.p, C.n); st.go = Math.min(st.go, C.n); var fin = st.p >= C.n, un = EX[e].un ? " €" : "", pg = D.ease(st.pg), hasard = C.pi === C.ju, i;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else { var f = C.F[Math.min(C.n - 1, Math.floor(st.p))], idle = st.go === st.p; D.head(ctx, W, fin ? [[C.t + " = " + nb(C.ju) + un, D.GREEN]] : [[C.t + " = ?", D.INK]], st.msg ? [st.msg] : fin ? (st.pt ? (hasard ? (e < 2 ? ["ici, le piège donne le même nombre, par hasard", "même nombre, par hasard"] : ["même résultat : 0 est son propre opposé"]) : ["le piège : " + C.pt + " = " + nb(C.pi) + un]) : ["clique le résultat pour déplier le calcul", "clique le résultat pour déplier"]) : idle ? ["quelle opération d'abord ? clique-la", "clique l'opération à faire d'abord"] : [f.w], null, 1, st.msg ? D.RED : null); }
      var y0 = 90, hc = 262; D.card(ctx, 10, y0, W - 20, hc); D.fit(ctx, on || st.p > 0 ? ["le calcul se replie, ligne par ligne", "le calcul se replie"] : ["le calcul"], 22, y0 + 18, mob ? 150 : W - 44, {s: 13.5, w: 800, a: "left", c: D.MUT});
      arbre(ctx, W, y0, hc, C, on ? (e === 0 ? D.u(t, 0.9, 1.4) : 0) : 0);
      var y1 = y0 + hc + 8, hb = VH - 10 - y1, xg = W * (mob ? 0.27 : 0.28), xd = W - xg, zw = W / 2 - 30, yz = y1 + 34; D.card(ctx, 10, y1, W - 20, hb);
      var tG = ["le ticket de caisse", "la monnaie rendue", "tuiles +1 et −1", "tuiles +1 et −1", "le stock de dalles"][e], tP = ["piège : de gauche à droite", "piège : − 3 au lieu de + 3", "piège : (−x)² à la place", "piège : −x² à la place", "piège : (2x)², un seul carré"][e], tP2 = ["gauche à droite", "− 3 au lieu de + 3", "au lieu de −x²", "au lieu de (−x)²", "(2x)² au lieu de 2x²"][e];
      D.T(ctx, tG, 22, y1 + 18, {s: 13.5, w: 800, a: "left", c: D.MUT}); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; D.fit(ctx, [tP, tP2], W - 22, y1 + 18, W / 2 - 30, {s: 13.5, w: 800, a: "right", c: D.RED}); D.line(ctx, [[W / 2, y1 + 32], [W / 2, y1 + hb - 14]], D.rgba("#7186a3", 0.35), 1.4); ctx.restore(); }
      var tw = Math.min(200, xd - xg - (mob ? 30 : 38)), p = st.p;
      if (e === 0){ ticket(ctx, xg, yz + 12, tw, [["1 pain", "2 €"], ["3 jus × " + x + " €", 3 * x + " €"], ["TOTAL", C.ju + " €", null, 1]], D.lerp(1, 2, D.u(p, 0.8, 1)) + D.u(p, 1.8, 2) * 1.1, D.GREEN, 1); objets(ctx, 0, xd, yz, zw, x, 1 - pg); ticket(ctx, xd, yz + 12, tw, [["2 + 3 articles", "5"], ["5 × " + x + " €", 5 * x + " €", D.RED], ["TOTAL", C.pi + " €", null, 1]], 3.1, D.RED, pg); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; D.fit(ctx, hasard ? ["même total, par hasard", "même total ici"] : [C.pi - C.ju + " € de trop"], xd, yz + 150, zw, {s: 16, w: 800, c: hasard ? D.INK : D.RED}); ctx.restore(); } if (fin) D.fit(ctx, ["le pain et 3 jus", "pain + 3 jus"], xg, yz + 150, zw, {s: 16, w: 800, c: D.GREEN}); }
      else if (e === 1){ var La = [["livre", x + " €"], ["bon", "− 3 €", D.GREEN], ["à payer", x - 3 + " €", null], ["billet", "20 €"], ["RENDU", C.ju + " €", null, 1]], Lb = [["livre", x + " €"], ["bon", "+ 3 €", D.RED], ["à payer", x + 3 + " €"], ["billet", "20 €"], ["RENDU", C.pi + " €", null, 1]]; ticket(ctx, xg, yz + 12, tw, La, 2 + D.u(p, 0.8, 1) + 2.1 * D.u(p, 1.7, 2), D.GREEN, 1); objets(ctx, 1, xd, yz, zw, x, 1 - pg); ticket(ctx, xd, yz + 12, tw, Lb, 5.1, D.RED, pg); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; D.T(ctx, "6 € de moins", xd, yz + 193, {s: 16, w: 800, c: D.RED}); ctx.restore(); } if (fin) D.T(ctx, "20 − " + x + " + 3 = " + C.ju, xg, yz + 193, {s: 16, w: 800, c: D.GREEN}); }
      else if (e < 4){ var n = Math.abs(x), nn = Math.max(1, n), zp = Math.min(44, (mob ? 146 : 158) / nn - 3), z = D.lerp(Math.min(48, 158 / nn - 3), zp, pg); tuiles(ctx, e, x, C, D.lerp(W / 2, xg, pg), yz, z); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; if (n) carre(ctx, xd, yz + 86, zp, n, n, e === 2 ? 1 : -1, e === 2 ? 1 : -1, 1); else D.T(ctx, "aucune tuile : 0", xd, yz + 86, {s: 15, w: 700, c: D.MUT}); D.T(ctx, C.pt + " = " + nb(C.pi), xd, yz + 86 + nn * (zp + 3) / 2 + 20, {s: 18, w: 800, c: !n ? D.INK : e === 2 ? D.BLUE : D.RED}); ctx.restore(); } }
      else { var zd = D.lerp(mob ? 24 : 26, Math.min(21, zw / 10 - 0.9), pg); dalles(ctx, x, C, D.lerp(W / 2, xg, pg), yz, zd); if (pg > 0){ ctx.save(); ctx.globalAlpha = pg; var zz = Math.min(zd, 150 / (2 * x)), a, b; for (a = 0; a < 2 * x; a++) for (b = 0; b < 2 * x; b++) dalle(ctx, xd + (a - x) * zz, yz + 14 + b * zz, zz, D.RED, 0.9); D.T(ctx, "(2 × " + x + ")² = " + 4 * x * x + " dalles", xd, yz + 14 + 2 * x * zz + 17, {s: mob ? 13.5 : 15, w: 800, c: D.RED}); ctx.restore(); } }
      V.end();
      var deb = !fin; ro.set(0, C.t); ro.set(1, deb ? "?" : nb(C.ju) + un); ro.set(2, st.pt > 0.5 ? nb(C.pi) + un : "?");
      if (st.msg) nt("« " + st.msg.slice(2) + ". L'ordre : parenthèses, puissances, × et ÷, puis + et −.", "warn");
      else if (!fin) nt("L'ordre des priorités : parenthèses, puis puissances, puis × et ÷, enfin + et −." + (e < 2 ? " Prix d'exemple." : ""));
      else nt([ "Le produit 3 × " + x + " forme un bloc : c'est le prix des trois jus. Prix d'exemple.", "Enlever (" + x + " − 3), c'est enlever " + x + " puis rendre 3 : 20 − " + x + " + 3 = " + C.ju + ". Le « − » change les signes de la parenthèse. Prix d'exemple.", "Dans " + C.t + ", le carré ne porte que sur " + (x < 0 ? "la parenthèse (" + nb(x) + ")" : "le " + x) + " : on calcule le carré, puis son opposé.", x < 0 ? "La parenthèse vaut " + -x + ", l'opposé de " + nb(x) + " ; on la met ensuite au carré." : "Dans " + C.t + ", le signe − est dans la parenthèse : il est mis au carré avec le nombre.", "2 × " + x + "² : deux carrés de côté " + x + ". (2 × " + x + ")² serait un seul carré de côté " + 2 * x + ", quatre fois un carré de côté " + x + "."][e], "ok");
    }
    drive(0); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(), n; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else { n = calc(st.e, st.x).n; if (st.go > n) st.go = n; if (st.p > n) st.p = n; if (st.p < st.go){ st.p = Math.min(st.go, st.p + dt / 1.4); st.wake = 6; } var d = st.pt - st.pg; if (d){ st.pg = Math.abs(d) < 0.03 ? st.pt : st.pg + d * Math.min(1, dt * 7); st.wake = 6; } if (st.bt > 0){ st.bt = Math.max(0, st.bt - dt * 1.6); st.wake = 6; } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c01-priorites> */
