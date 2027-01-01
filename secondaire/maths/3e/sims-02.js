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
/* Chapitre 2 : fonctions, graphiques, tableaux, formules */
/* <v8 m3-c02-machine> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un tapis roulant, une ou deux stations qui calculent ; un nombre entre en bleu (x), sort en orange (son image), et le point se pose sur le graphique */
var Q = D.Q, H = 620, BL = "#1a5fa8", OR = "#c25a0a", RG = "#c8372d", CB = "#2f6fbe", CO = "#e07b22", CG = "#8494aa", A0 = -1.42, A1 = 1.42, HC = 0.14, SB = 0.21, LAN = 0.19;
var nz = function(v){ return D.nz(v, 2); }, par = function(v){ return v < 0 ? "(" + nz(v) + ")" : nz(v); };
var F = [
  {n:"f(x) = 2x − 1", f:function(x){ return 2 * x - 1; }, ant:function(y){ return [(y + 1) / 2]; }, st:[[-0.52, 0.46, "× 2"], [0.36, 0.46, "− 1"]], v:function(x){ return [x, 2 * x, 2 * x - 1]; }, t:function(x){ return "2 × " + par(x) + " − 1"; }, p:function(x){ return "2 × " + par(x) + " = " + nz(2 * x) + ", puis " + nz(2 * x) + " − 1 = " + nz(2 * x - 1); }},
  {n:"f(x) = x² − 4", f:function(x){ return x * x - 4; }, ant:function(y){ return y < -4 ? [] : y === -4 ? [0] : [-Math.sqrt(y + 4), Math.sqrt(y + 4)]; }, st:[[-0.52, 0.46, "x²"], [0.36, 0.46, "− 4"]], v:function(x){ return [x, x * x, x * x - 4]; }, t:function(x){ return par(x) + "² − 4"; }, p:function(x){ return par(x) + "² = " + nz(x * x) + ", puis " + nz(x * x) + " − 4 = " + nz(x * x - 4); }},
  {n:"f(x) = 6 / x", f:function(x){ return x === 0 ? NaN : 6 / x; }, ant:function(y){ return y === 0 ? [] : [6 / y]; }, st:[[-0.08, 0.66, "6 ÷ x"]], v:function(x){ return [x, x === 0 ? NaN : 6 / x]; }, t:function(x){ return "6 ÷ " + par(x); }, p:function(x){ return "on divise 6 par " + nz(x); }}];
SFA.sim({
  id:"m3-c02-machine", ch:"c02", tag:"Image et antécédent", titre:"La machine à fonctions",
  resume:"Un nombre entre, la machine calcule, son image sort. Avec x² − 4, les nombres 3 et −3 donnent tous les deux 5 : 5 a deux antécédents.",
  but:"Choisis une fonction et déplace x (curseur, ou point bleu du graphique) : la caisse traverse la machine et ressort avec son image. Puis cherche les antécédents d'une valeur y. Glisse la maquette pour la tourner.",
  aRetenir:"L'image de x est f(x) : on part de x et on lit y. Un antécédent de y est un x qui donne cette valeur y : il peut y en avoir 0, 1, 2 ou plus.",
  piege:"Le point (3 ; −1) signifie f(3) = −1 : 3 est l'abscisse (antécédent), −1 est l'ordonnée (image). Ne les inverse pas.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, TR = 0, G = {}, mem = {}, drag = null, vu = false, orb = Q.orbite(c), oz = {a:0, e:0};
    var fs = k.select("Fonction", F.map(function(o, i){ return [i, o.n]; }), 0, stop), x = k.slider("x", -6, 6, 0.5, 2, "", stop), tg = k.toggle("Chercher les antécédents d'une valeur y", false, stop), y = k.slider("y cherché", -8, 8, 0.5, 3, "", stop), tb = k.toggle("Montrer le tableau de valeurs", false, function(){ stop(); });
    var demo = D.demo(k, function(){ orb.remet(); tb.set(false); drive(0); }), ro = k.readouts(["x", "Image f(x)", "Antécédents de y"]), nt = D.note(k);
    function stop(){ if (demo.on) TR = 0; demo.stop(); }
    function drive(t){ fs.set(1); y.set(5); tg.set(t >= 17.4); x.set(t >= 10.2 && t < 17.4 ? -3 : 3); }
    var TI = [[0, [["Quel nombre donne "], ["5", OR], [" ?"]]],
      [3.3, [["On entre "], ["3", BL]]],
      [6.9, [["L'image de "], ["3", BL], [" est "], ["5", OR]], "3² = 9, puis 9 − 4 = 5"],
      [10.2, [["On entre "], ["−3", BL]]],
      [13.8, [["−3", BL], [" donne aussi "], ["5", OR]], "(−3)² = 9, puis 9 − 4 = 5"],
      [17.4, [["3 et −3", BL], [" donnent "], ["5", OR]], "5 a donc deux antécédents : −3 et 3"]];
    /* ---- gestes : le point bleu règle x, la droite orange règle y ; ailleurs on tourne ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, z = A && p.y > 440 && p.x > A.L - 16 && p.x < A.R + 16; if (orb.geste(type, p, p.y > 424)) return; if (type === "move"){ c.cv.style.cursor = z ? "pointer" : p.y < 424 ? "grab" : "default"; return; }
      if (type === "down" && z){ stop(); vu = true; drag = tg.value ? "y" : "x"; } if (drag && type !== "up"){ if (drag === "x") x.set(D.clamp(Math.round(A.ix(p.x) * 2) / 2, -6, 6)); else y.set(D.clamp(Math.round(A.iy(p.y) * 2) / 2, -8, 8)); } if (type === "up") drag = null; });
    /* ================= dessin de la machine ================= */
    function cc(Y, col){ return Y.n ? D.shade(col, -0.42) : col; }
    function seg(ctx, Y, a, b, mv){ var i, n = Y.n, z, L = b - a; if (L <= 0) return; Y.poly(ctx, [[a, -0.40, 0.002], [b, -0.40, 0.002], [b, 0.56, 0.002], [a, 0.56, 0.002]], n ? "#000814" : "#2b3a50", 0.18);
      [a + 0.07, b - 0.13].forEach(function(u){ Y.boite(ctx, u, 0.30, 0, 0.06, 0.06, 0.14, cc(Y, "#6d7d93")); Y.boite(ctx, u, -0.36, 0, 0.06, 0.06, 0.14, cc(Y, "#6d7d93")); }); Y.boite(ctx, a, -0.42, 0.13, L, 0.84, SB - 0.13, [cc(Y, "#4b586b"), cc(Y, "#9fb0c4"), cc(Y, "#7f91a8")]);
      ctx.save(); ctx.lineWidth = Math.max(1, Y.S * 0.011); ctx.strokeStyle = cc(Y, "#65748a"); ctx.beginPath(); for (i = Math.ceil((a - mv) / 0.13); i * 0.13 + mv < b - 0.005; i++){ z = i * 0.13 + mv; if (z < a + 0.005) continue; var p = Y.I(z, -0.38, SB), q = Y.I(z, 0.38, SB); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
      Y.boite(ctx, a, -0.42, SB, L, 0.035, 0.03, cc(Y, "#e3e9f0")); Y.boite(ctx, a, 0.385, SB, L, 0.035, 0.03, cc(Y, "#e3e9f0")); }
    function roue(ctx, Y, a, b, z, r, g){ [[0, "#2f6f68"], [0.03, "#f2c14b"]].forEach(function(o, j){ Y.plan(ctx, [a, b, z + o[0]], [0.01, 0, 0], [0, 0.01, 0], function(q){ var i, R = r * 100, n = 10; q.rotate(g); q.fillStyle = cc(Y, o[1]); q.beginPath(); for (i = 0; i < n; i++){ var w = i / n * 6.2832, d = 6.2832 / n; q.arc(0, 0, R, w, w + d * 0.5); q.arc(0, 0, R * 0.78, w + d * 0.56, w + d * 0.94); } q.closePath(); q.fill(); if (j){ q.fillStyle = cc(Y, "#b9862a"); for (i = 0; i < 4; i++){ q.beginPath(); q.arc(Math.cos(i * 1.5708 + 0.5) * R * 0.45, Math.sin(i * 1.5708 + 0.5) * R * 0.45, R * 0.13, 0, 6.2832); q.fill(); } q.beginPath(); q.arc(0, 0, R * 0.17, 0, 6.2832); q.fill(); } }); }); }
    function station(ctx, Y, s, actif, g, stopR){ var a = s[0] - s[1] / 2, b = s[0] + s[1] / 2, w = s[1], h = 0.76, co = cc(Y, "#46a298"); Y.boite(ctx, a - 0.02, -0.54, 0, w + 0.04, 1.08, 0.07, cc(Y, "#4b5b72")); Y.boite(ctx, a, -0.52, 0.07, w, 1.04, h - 0.07, co); Y.boite(ctx, a - 0.015, -0.535, h, w + 0.03, 1.07, 0.035, cc(Y, "#dfe7ee"));
      Y.poly(ctx, [[b, -0.36, SB - 0.01], [b, 0.36, SB - 0.01], [b, 0.36, 0.57], [b, -0.36, 0.57]], "#17222f"); ctx.save(); ctx.strokeStyle = "#3a4a5e"; ctx.lineWidth = Math.max(1.4, Y.S * 0.03); ctx.beginPath(); for (var i = 0; i < 7; i++){ var p = Y.I(b, -0.31 + i * 0.103, 0.57), q = Y.I(b, -0.31 + i * 0.103, 0.45); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); } ctx.stroke(); ctx.restore();
      Y.poly(ctx, [[a + 0.03, 0.52, 0.33], [b - 0.03, 0.52, 0.33], [b - 0.03, 0.52, 0.70], [a + 0.03, 0.52, 0.70]], cc(Y, "#e6edf3")); Y.poly(ctx, [[a + 0.05, 0.52, 0.35], [b - 0.05, 0.52, 0.35], [b - 0.05, 0.52, 0.68], [a + 0.05, 0.52, 0.68]], "#12233a"); Y.plan(ctx, [s[0], 0.52, 0.515], [0.01, 0, 0], [0, 0, -0.01], function(q){ q.font = "900 " + (s[2].length > 3 ? 20 : s[2] === "x²" ? 25 : 19.5) + "px Mulish, system-ui, sans-serif"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillStyle = actif ? "#ffd75e" : "#ffffff"; q.fillText(s[2], 0, 1); });
      for (i = 0; i < 3; i++) Y.poly(ctx, [[a + 0.08, 0.52, 0.12 + i * 0.06], [b - 0.08, 0.52, 0.12 + i * 0.06], [b - 0.08, 0.52, 0.143 + i * 0.06], [a + 0.08, 0.52, 0.143 + i * 0.06]], D.shade(co, -0.42)); roue(ctx, Y, s[0] - 0.02, 0.06, h + 0.04, Math.min(0.2, w * 0.38), g); Y.cyl(ctx, s[0], -0.36, h + 0.035, 0.05, 0.035, cc(Y, "#7a889c")); Y.cyl(ctx, s[0], -0.36, h + 0.07, 0.04, 0.07, stopR ? "#e0452f" : actif ? "#39c58c" : cc(Y, "#b6c3d2")); }
    /* caisse visible entre les abscisses u0 et u1 du tapis */
    function caisse(ctx, Y, o, u0, u1, v, col){ var a = Math.max(o.a - HC, u0), b = Math.min(o.a + HC, u1), t; if (b - a < 0.012) return null; col = cc(Y, col); Y.poly(ctx, [[a, o.b - HC + 0.02, SB + 0.002], [Math.min(b + 0.05, u1), o.b - HC + 0.02, SB + 0.002], [Math.min(b + 0.05, u1), o.b + HC + 0.05, SB + 0.002], [a, o.b + HC + 0.05, SB + 0.002]], "#000814", 0.25); Y.boite(ctx, a, o.b - HC, SB, b - a, 2 * HC, 2 * HC, col);
      if (b - a > 2 * HC - 0.01 && col !== cc(Y, CG)){ t = v == null ? "?" : nz(v); var z = t.length > 3 ? 11 : t.length > 2 ? 14 : 18; Y.plan(ctx, [o.a, o.b + HC, SB + HC], [0.01, 0, 0], [0, 0, -0.01], function(q){ q.font = "900 " + z + "px Mulish, system-ui, sans-serif"; q.textAlign = "center"; q.textBaseline = "middle"; q.fillStyle = "#ffffff"; q.fillText(t, 0, 0.6); }); }
      return b - a > 1.5 * HC ? [Y.I(o.a, o.b, SB + 2 * HC), v, col] : null; }
    /* ================= image complète ================= */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), f = F[+fs.value], X = +x.value, YV = +y.value, fx = f.f(X), ok = isFinite(fx), am = !!tg.value, ant = f.ant(YV), R = [], cache = false, i;
      function pos(u, i, n){ var fin = 1.24 - (n > 1 && i ? 0.34 : 0), d = -1.25, g = f.st.length > 1 ? -0.08 : 9; if (g > 1) return d + (fin - d) * (0.25 * D.ease(u) + 0.75 * u); return u < 0.40 ? D.lerp(d, g, 0.3 * D.ease(u / 0.40) + 0.7 * u / 0.40) : u < 0.58 ? g : D.lerp(g, fin, 0.3 * D.ease((u - 0.58) / 0.42) + 0.7 * (u - 0.58) / 0.42); }
      if (on){ if (t < 3.3) R = [{x:null, u:D.u(t, 0.2, 3), i:0, n:1}]; else if (t < 10.2) R = [{x:3, u:D.u(t, 3.5, 6.8), i:0, n:1}]; else if (t < 17.4) R = [{x:-3, u:D.u(t, 10.4, 13.7), i:0, n:1}]; else R = [{x:3, u:D.u(t, 17.7, 21), i:0, n:2}, {x:-3, u:D.u(t, 17.7, 21), i:1, n:2}]; cache = t < 6.9 || t >= 10.2 && t < 13.8; }
      else { var per = (TR % 5.2) / 5.2, uu = D.clamp(per / 0.72, 0, 1); R = am ? ant.map(function(z, i){ return {x:z, u:uu, i:ant.length > 1 ? 1 - i : 0, n:ant.length}; }) : [{x:X, u:uu, i:0, n:1}]; }
      R.forEach(function(r){ r.a = pos(r.u, r.i, r.n); r.b = r.n > 1 ? (r.i ? LAN : -LAN) : 0; r.v = r.x == null ? [null, null, 5] : f.v(r.x); if (r.x === 0 && +fs.value === 2){ r.a = Math.min(r.a, f.st[0][0] - f.st[0][1] / 2 - HC - 0.02); r.bloc = true; } });
      Q.fond(ctx, c.W, c.H); var sgn = D.sg(fx, 2);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.25));
      else if (am){ var lis = ant.map(function(a){ return nz(a); }), ap = ant.some(function(a){ return D.sg(a, 2) === " ≈ "; }); if (!ant.length) Q.head(ctx, W, [[nz(YV), OR], [" n'a "], ["aucun antécédent", RG]], +fs.value === 1 ? ["x² − 4 ne descend jamais sous −4"] : ["6 divisé par un nombre ne donne jamais 0"]); else if (ant.length === 1) Q.head(ctx, W, [["Antécédent de "], [nz(YV), OR], [ap ? " : ≈ " : " : "], [lis[0], BL]], ["un seul nombre a pour image " + nz(YV)]); else Q.head(ctx, W, [["Antécédents de "], [nz(YV), OR], [ap ? " : ≈ " : " : "], [lis.join(" et "), BL]], ["deux nombres ont pour image " + nz(YV)]); }
      else if (!ok) Q.head(ctx, W, [["0", BL], [" n'a "], ["pas d'image", RG]], ["on ne divise pas par zéro : la machine s'arrête", "on ne divise pas par zéro"]); else Q.head(ctx, W, [["L'image de "], [nz(X), BL], [sgn === " ≈ " ? " est ≈ " : " est "], [nz(fx), OR]], [f.p(X)]);
      /* ---- maquette ---- */
      /* vue de départ tournée vers le tapis : les caisses se voient entre les stations */
      oz.a = D.clamp(orb.a - 0.34, -0.70, 0.70); oz.e = orb.e; var SS = Math.min((W - 16) / 4.36, 112), Y = Q.cadre(SS, W * 0.5, mob ? 262 : 258, dk, oz, [[-1.58, -0.74, 0], [1.58, -0.74, 0], [1.58, 0.74, -0.16], [-1.58, 0.74, -0.16], [-0.77, -0.54, 0.9], [0.60, 0.54, 0.9], [0.60, -0.54, 0.9]], W, 86, 408), marche = R.some(function(r){ return !r.bloc && r.u > 0 && r.u < 1 && Math.abs(pos(r.u + 0.002, r.i, r.n) - pos(r.u - 0.002, r.i, r.n)) > 1e-5; }) || !R.length; G.bl = (G.bl || 0) + (marche ? (G.dt || 0) * 0.42 : 0); G.ro = (G.ro || 0) + (marche ? (G.dt || 0) * 1.6 : 0); var mv = G.bl % 0.13, tags = [];
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "m" + fs.value, function(q){ Y.socle(q, -1.58, 1.58, -0.74, 0.74, {sol:"beton", ep:0.14, pas:0.4}); var ja = dk ? "#8a7432" : "#f0c648"; Y.poly(q, [[-1.5, 0.50, 0.002], [1.5, 0.50, 0.002], [1.5, 0.52, 0.002], [-1.5, 0.52, 0.002]], ja);
          [["entrée x", -1.14, dk ? "#8fbcf5" : BL], ["sortie f(x)", 1.06, dk ? "#ffb27a" : OR]].forEach(function(o){ Y.plan(q, [o[1], 0.625, 0.003], [0.01, 0, 0], [0, 0.01, 0], function(z){ z.font = "900 " + (mob ? 15.5 : 14.5) + "px Mulish, system-ui, sans-serif"; z.textAlign = "center"; z.textBaseline = "middle"; z.fillStyle = o[2]; z.fillText(o[0], 0, 0); }); });
          /* armoire électrique et ses câbles */
          Y.ombre(q, -0.08, -0.62, 0.2, 0.2); Y.boite(q, -0.24, -0.70, 0, 0.32, 0.14, 0.56, dk ? "#3b4d6a" : "#c3cfdd"); [-1.2, 1.1].forEach(function(u){ Y.boite(q, u, -0.70, 0, 0.22, 0.2, 0.2, dk ? "#5b4a34" : "#cfa873"); Y.boite(q, u + 0.03, -0.67, 0.2, 0.16, 0.14, 0.13, dk ? "#4b3d2b" : "#dcb987"); }); });
        /* tapis, caisses et stations, du fond vers l'avant */
        var st = f.st, u0 = A0; for (i = 0; i <= st.length; i++){ var u1 = i < st.length ? st[i][0] - st[i][1] / 2 : A1; seg(ctx, Y, u0, u1, mv); R.slice().sort(function(a, b){ return Y.prof(a.a, a.b) - Y.prof(b.a, b.b); }).forEach(function(r){ var g = caisse(ctx, Y, r, u0, u1, r.v[i] === undefined ? r.v[r.v.length - 1] : r.v[i], i === 0 ? CB : i === st.length ? CO : CG); if (g) tags.push(g.concat([i === 0 ? BL : i === st.length ? OR : "#44546a", r])); });
          if (i < st.length){ var act = R.some(function(r){ return r.a > st[i][0] - st[i][1] / 2 - 0.04 && r.a < st[i][0] + st[i][1] / 2 + 0.04; }); station(ctx, Y, st[i], act, G.ro * (i % 2 ? -1 : 1), !i && R.some(function(r){ return r.bloc && r.u > 0.2; })); u0 = st[i][0] + st[i][1] / 2; } }
      });
      tags.forEach(function(g){ var s = mob ? 16 : 18; Q.tag(ctx, g[0][0], g[0][1] - (mob ? 24 : 28), [[g[1] == null ? "?" : (D.sg(g[1], 2) === " ≈ " ? "≈ " : "") + nz(g[1]), g[3], s]], g[0][0], g[0][1] + 2, W); });
      if (!SFA.studio) orb.conseil(ctx, 94, 405, T0);
      /* ---- carte : le calcul, puis le graphique ou le tableau ---- */
      var y0 = 424, w0 = W - 28; Q.carte(ctx, 14, y0, w0, H - y0 - 14); var s1 = mob ? 18 : 21, L1;
      if (on && t < 3.3) L1 = [["f(", D.INK], ["?", BL], [") = ", D.INK], ["?", BL], ["² − 4 = ", D.INK], ["5", OR]]; else if (on && t >= 17.4) L1 = [["f(", D.INK], ["3", BL], [") = f(", D.INK], ["−3", BL], [") = ", D.INK], ["5", OR]];
      else if (am && !on) L1 = ant.length ? [["f(", D.INK], [nz(ant[0]), BL], [ant.length > 1 ? ") = f(" : D.sg(ant[0], 2) === " ≈ " ? ") ≈ " : ") = ", D.INK]].concat(ant.length > 1 ? [[nz(ant[1]), BL], [D.sg(ant[1], 2) === " ≈ " ? ") ≈ " : ") = ", D.INK]] : []).concat([[nz(YV), OR]]) : [["f(x) = ", D.INK], [nz(YV), OR], [" : impossible", RG]]; else L1 = [["f(", D.INK], [nz(X), BL], [") = ", D.INK], [f.t(X), D.INK]].concat(ok ? [[cache ? " = " : sgn, D.INK], [cache ? "?" : nz(fx), OR]] : [[" : impossible", RG]]); D.seg(ctx, L1, W / 2, y0 + 23, s1, "center");
      if (tb.value && !on){ var x0 = 26, lb = mob ? 40 : 52, cw = (W - 52 - lb) / 7, yt = y0 + 52, hh = 44; D.raw(ctx, function(){ D.rr(ctx, x0, yt, W - 52, 2 * hh, 8); ctx.fillStyle = dk ? "#1d2f4b" : "#f3f7fb"; ctx.fill(); ctx.strokeStyle = dk ? "#3a5580" : "#cfdceb"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x0, yt + hh); ctx.lineTo(W - 26, yt + hh); for (i = 0; i < 7; i++){ ctx.moveTo(x0 + lb + i * cw, yt); ctx.lineTo(x0 + lb + i * cw, yt + 2 * hh); } ctx.stroke(); var se = X + 3; if (se >= 0 && se <= 6 && se === Math.round(se) && !am){ ctx.fillStyle = dk ? "rgba(125,178,255,.22)" : "rgba(47,111,190,.14)"; ctx.fillRect(x0 + lb + se * cw, yt, cw, 2 * hh); } });
        D.T(ctx, "x", x0 + lb / 2, yt + hh / 2, {s:17, w:800, c:BL}); D.T(ctx, "f(x)", x0 + lb / 2, yt + hh * 1.5, {s:16, w:800, c:OR}); for (i = 0; i < 7; i++){ var tv = f.f(i - 3); D.T(ctx, nz(i - 3), x0 + lb + cw * (i + 0.5), yt + hh / 2, {s:mob ? 14.5 : 17, w:800, c:BL}); D.T(ctx, isFinite(tv) ? nz(tv) : "—", x0 + lb + cw * (i + 0.5), yt + hh * 1.5, {s:mob ? 14.5 : 17, w:800, c:OR}); } D.fit(ctx, ["dans la ligne f(x), cherche une valeur : au-dessus, ses antécédents", "en haut x, en bas son image"], W / 2, yt + 2 * hh + 20, W - 60, {s:14, w:700, c:D.MUT}); G.A = null; }
      else { var A = G.A = D.plot(ctx, {L:46, R:W - 32, T:y0 + 52, B:H - 46, x0:-6, x1:6, y0:-8, y1:8, xt:[-6, -4, -2, 0, 2, 4, 6].map(function(v){ return [v, nz(v)]; }), yt:[-8, -4, 0, 4, 8].map(function(v){ return [v, nz(v)]; })}), K = [], z, PT = function(px, py, al, hors){ ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [[A.X(px), A.Y(0)], [A.X(px), A.Y(py)]], BL, 2, [5, 4]); if (!hors) D.line(ctx, [[A.X(0), A.Y(py)], [A.X(px), A.Y(py)]], OR, 2, [5, 4]); ctx.restore(); };
        D.raw(ctx, function(){ D.line(ctx, [[A.X(0), A.T], [A.X(0), A.B]], dk ? "#7f8ea6" : "#7a8698", 1.3); D.line(ctx, [[A.L, A.Y(0)], [A.R, A.Y(0)]], dk ? "#7f8ea6" : "#7a8698", 1.3); });
        ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 2, A.R - A.L, A.B - A.T + 4); ctx.clip(); for (z = -6; z <= 6.001; z += 0.05){ var v = f.f(Math.round(z * 100) / 100); if (isFinite(v) && Math.abs(v) < 14) K.push([A.X(z), A.Y(v)]); else { if (K.length > 1) D.line(ctx, K, D.INK, 2.6); K = []; } } if (K.length > 1) D.line(ctx, K, D.INK, 2.6); ctx.restore();
        D.T(ctx, "x", A.R + 1, A.Y(0) + 11, {s:15, w:800, c:BL, a:"right"}); D.T(ctx, "f(x)", A.X(0) + 7, A.T + 1, {s:14, w:800, c:OR, a:"left", halo:true});
        var dn = function(px, py, col, r){ if (Math.abs(py) <= 8.01 && Math.abs(px) <= 6.01) D.dot(ctx, A.X(px), A.Y(py), col, r || 6.5); }, li = function(al){ ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [[A.L, A.Y(YV)], [A.R, A.Y(YV)]], OR, 2.2, [7, 4]); ctx.restore(); };
        if (on){ if (t < 3.3) D.dot(ctx, A.X(0), A.Y(5), OR, 6); if (t >= 17.4) li(D.u(t, 17.4, 18)); var a3 = D.u(t, 6.7, 6.95), a4 = D.u(t, 13.6, 13.85); if (a3 > 0){ PT(3, 5, a3); dn(3, 5, BL); } if (a4 > 0){ PT(-3, 5, a4); dn(-3, 5, BL); } }
        else if (am){ li(1); ant.forEach(function(a){ if (Math.abs(a) <= 6) D.line(ctx, [[A.X(a), A.Y(0)], [A.X(a), A.Y(YV)]], BL, 2, [5, 4]); dn(a, YV, BL); }); if (!vu) D.appel(ctx, A.R - 6, A.Y(YV), 7, OR, T0); D.dot(ctx, A.R - 6, A.Y(YV), OR, 6.5); }
        else if (ok){ var vi = Math.abs(fx) <= 8; PT(X, D.clamp(fx, -8, 8), 1, !vi); if (vi){ if (!vu) D.appel(ctx, A.X(X), A.Y(fx), 8, BL, T0); dn(X, fx, BL, 7); } else { D.arrow(ctx, A.X(X), A.Y(fx > 0 ? 6 : -6), A.X(X), A.Y(fx > 0 ? 8 : -8), OR, 2.6, 9); D.T(ctx, nz(fx), A.X(X) + (X > 2 ? -11 : 11), A.Y(fx > 0 ? 5.6 : -5.6), {s:15, w:800, c:OR, a:X > 2 ? "right" : "left", halo:true}); D.dot(ctx, A.X(X), A.Y(0), BL, 7); } } else D.dot(ctx, A.X(0), A.Y(0), D.RED, 7); }
      V.end();
      var la = ant.map(function(a){ return (D.sg(a, 2) === " ≈ " ? "≈ " : "") + nz(a); }).join(" ; "); ro.set(0, on && t < 3.3 ? "?" : on && t >= 17.4 ? "3 et −3" : nz(X)); ro.set(1, on && t < 3.3 || on && t >= 17.4 ? "5" : cache ? "?" : ok ? (sgn === " ≈ " ? "≈ " : "") + nz(fx) : "n'existe pas"); ro.set(2, am ? ant.length ? la : "aucun" : on ? "?" : "—");
      nt(on ? (t < 3.3 ? "La fonction est f(x) = x² − 4. On cherche un nombre dont l'image est 5." : t < 17.4 ? (cache ? "La caisse traverse la machine : au carré, puis moins 4." : f.t(X) + " = 5 : " + nz(X) + " est un antécédent de 5.") : "La droite orange y = 5 coupe la courbe en deux points : 5 a deux antécédents, −3 et 3.") : am ? (ant.length ? (ant.length > 1 ? "Deux antécédents" : "Un antécédent") + " pour y = " + nz(YV) + " : " + la + ". La droite orange coupe la courbe en " + (ant.length > 1 ? "deux points" : "un point") + (ant.some(function(a){ return Math.abs(a) > 6; }) ? ", hors du graphique." : ".") : "Aucun antécédent pour y = " + nz(YV) + " : la droite orange ne touche pas la courbe.") : ok ? "f(" + nz(X) + ") = " + f.t(X) + sgn + nz(fx) + " : le point (" + nz(X) + " ; " + nz(fx) + ") est sur la courbe." : "x = 0 est interdit pour 6/x : on ne divise pas par zéro. Le nombre 0 n'a donc pas d'image.", on ? "" : am ? (ant.length ? "ok" : "warn") : ok ? "" : "warn"); }
    drive(0); k.draw(render); k.loop(function(){ var dt = tick(); G.dt = dt; T0 += dt; TR += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m3-c02-machine> */
/* <v8 m3-c02-vase> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : une cuve de verre plate (5 cm d'épaisseur) sous un robinet à débit constant ; le niveau et la courbe montent à la même hauteur ; on sculpte le vase par trois poignées */
var HV = 20, EP = 5, DEB = 60, BL = D.BLUE, VE = D.GREEN, OR = D.OTX, FO = {cyl:[6, 6, 6], evase:[2, 6, 10], effile:[10, 6, 2], sab:[9.5, 2.5, 9.5]};
var nz = function(v, d){ return D.nz(v, d == null ? 1 : d); };
/* largeur à la hauteur h ; aire de face jusqu'à h ; hauteur pour une aire donnée */
function larg(w, h){ return h <= 10 ? w[0] + (w[1] - w[0]) * h / 10 : w[1] + (w[2] - w[1]) * (h - 10) / 10; }
function aire(w, h){ return h <= 10 ? (w[0] + larg(w, h)) / 2 * h : (w[0] + w[1]) * 5 + (w[1] + larg(w, h)) / 2 * (h - 10); }
function haut(w, a){ var s = (w[0] + w[1]) * 5, z = a <= s, p = z ? w[0] : w[1], q = ((z ? w[1] : w[2]) - p) / 10, r = z ? a : a - s, h = Math.abs(q) < 1e-9 ? r / p : (-p + Math.sqrt(Math.max(0, p * p + 2 * q * r))) / q; return D.clamp(z ? h : 10 + h, 0, HV); }
function niv(w, t){ return haut(w, DEB * t / EP); }
SFA.sim({
  id:"m3-c02-vase", ch:"c02", tag:"Histoire-graphe", titre:"Le vase qui se remplit",
  resume:"Un robinet à débit constant remplit des vases différents : là où le vase est étroit, l'eau monte vite et la courbe est raide.",
  but:"Choisis la forme du vase, ouvre le robinet et regarde la courbe se tracer à la même hauteur que l'eau. Tire les trois points verts pour sculpter ton propre vase. Glisse le point bleu pour revenir à un instant. (Modèle : cuve plate, 5 cm d'épaisseur partout, robinet de 60 cm³ par seconde.)",
  aRetenir:"Le niveau monte vite là où le vase est étroit, lentement là où il est large. La pente de la courbe hauteur–temps lit cette vitesse.",
  piege:"Le graphique n'est pas une photo du vase : c'est la hauteur de l'eau en fonction du temps, pas la forme du récipient.",
  build:function(k, S){
    var VH = 600, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), TF = 26.5, T0 = 0, G = {}, drag = null, vu = false, perso = null, run = false, st = {w:FO.cyl, t:0, f:"cyl", coul:false, vieux:[]};
    var sh = k.seg("Forme du vase", [["cyl", "Droit"], ["evase", "Large en haut"], ["effile", "Étroit en haut"], ["sab", "Sablier"]], "cyl", function(v){ demo.stop(); perso = null; T.set(0); run = true; });
    var tg = k.toggle("Montrer la pente (vitesse de montée)", false, arret), T = k.slider("Temps t", 0, 10, 0.1, 0, "s", function(){ demo.stop(); run = false; });
    k.button("Ouvrir ou fermer le robinet", function(){ if (demo.on){ demo.stop(); run = false; return; } if (T.value >= 10) T.set(0); run = !run; }, true); k.button("Vider le vase", function(){ demo.stop(); run = false; T.set(0); });
    var demo = D.demo(k, function(){ perso = null; run = false; drive(0); }), ro = k.readouts(["Hauteur de l'eau", "Largeur à ce niveau", "Vitesse de montée"]), nt = D.note(k);
    function arret(){ demo.stop(); }
    function drive(t){ var f = t < 14.4 ? "sab" : t < 21.4 ? "cyl" : "evase", q = t < 14.4 ? D.clamp(t - 0.1, 0, 10) : t < 21.4 ? 10 * D.u(t, 14.8, 21.3) : 10 * D.u(t, 21.5, 26.4); st = {f:f, w:FO[f], t:q, coul:q > 0 && q < 10, vieux:t < 14.4 ? [] : t < 21.4 ? ["sab"] : ["sab", "cyl"]}; if (sh.value !== f) sh.set(f); T.set(Math.round(q * 10) / 10); }
    function lire(){ st = {f:perso ? "perso" : sh.value, w:perso || FO[sh.value], t:+T.value, coul:run, vieux:[]}; }
    var TI = [[0, "L'eau monte toujours aussi vite ?", [""]],
      [3.5, [["Vase étroit : "], ["l'eau accélère", OR]], ["moins de place en largeur, donc plus en hauteur"]],
      [7, [["Vase large : "], ["l'eau ralentit", OR]], ["le même volume s'étale"]],
      [10.9, "La courbe montre la vitesse", ["raide où c'est étroit, plus plate où c'est large"]],
      [14.4, "Et avec un vase droit ?", ["même robinet"]],
      [18.5, [["Vase droit : "], ["une droite", BL]], ["2 cm de plus chaque seconde"]],
      [21.4, [["Non : étroit, l'eau "], ["monte plus vite", OR]], ["large, elle monte lentement"]]];
    /* ---- gestes : trois poignées vertes (largeurs), point bleu ou niveau de l'eau (temps) ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 26; if (!A) return; (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } }); if (best == null && p.x > A.L - 12 && p.x < A.R + 12 && p.y > A.T - 14 && p.y < A.B + 20) best = "t"; if (best == null && p.x > G.xc - 5.6 * G.u && p.x < G.xc + 5.6 * G.u && p.y > A.T && p.y < A.B) best = "e";
      if (type === "move"){ c.cv.style.cursor = best == null ? "default" : best === "t" ? "ew-resize" : best === "e" ? "ns-resize" : "grab"; return; } if (type === "down" && best != null){ if (demo.on){ demo.stop(); } run = false; vu = true; drag = best; if (typeof best === "number") perso = st.w.slice(); }
      if (drag != null && type !== "up"){ if (drag === "t") T.set(D.clamp(Math.round(A.ix(p.x) * 10) / 10, 0, 10)); else if (drag === "e") T.set(D.clamp(Math.round(aire(perso || FO[sh.value], D.clamp(A.iy(p.y), 0, HV)) * EP / DEB * 10) / 10, 0, 10)); else perso[drag] = D.clamp(Math.round(2 * (p.x - G.xc) / G.u * 2) / 2, 2, 10); lire(); }
      if (type === "up") drag = null; });
    /* ---- robinet chromé : tuyau qui vient de la gauche, bec au-dessus du vase ---- */
    function robinet(ctx, xc, y, ouv){ D.raw(ctx, function(){ var dk = D.dk(ctx), ch = dk ? [[0, "#5d6f8c"], [0.35, "#c5d2e4"], [1, "#3c4c67"]] : [[0, "#8d9aab"], [0.35, "#f6f9fc"], [1, "#7c899b"]]; ctx.fillStyle = D.lin(ctx, 0, y, 0, y + 15, ch); D.rr(ctx, 11, y, xc - 11 + 2, 15, 5); ctx.fill(); ctx.fillStyle = D.lin(ctx, xc - 9, 0, xc + 9, 0, ch); D.rr(ctx, xc - 9, y, 18, 36, 7); ctx.fill(); D.rr(ctx, xc - 11, y + 31, 22, 8, 3); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, y - 16, 0, y + 2, ch); D.rr(ctx, xc - 47, y - 12, 12, 14, 3); ctx.fill();
        ctx.save(); ctx.translate(xc - 41, y - 15); ctx.rotate(ouv ? -0.38 : 0); ctx.fillStyle = dk ? "#4d86c9" : "#1f5fa8"; D.rr(ctx, -6, -5, 38, 9, 4.5); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.4)"; D.rr(ctx, -2, -3.4, 30, 2.4, 1.2); ctx.fill(); ctx.restore(); ctx.fillStyle = dk ? "#4a5d7c" : "#b6c1cf"; ctx.fillRect(11, y - 7, 6, 29); }); }
    /* ---- cuve de verre : face avant, tranche droite, fond ; l'eau dedans ---- */
    function cuve(ctx, w, h, xc, yB, u, uy, coul, yr){ var dx = EP * u * 0.30, dy = -EP * u * 0.17, N = [0, 10, 20], dk = D.dk(ctx), L = function(z){ return xc - larg(w, z) * u / 2; }, R = function(z){ return xc + larg(w, z) * u / 2; }, Y = function(z){ return yB - z * uy; }, i;
      function face(ox, oy, z){ var P = [[L(0) + ox, Y(0) + oy]]; if (z > 10) P.push([L(10) + ox, Y(10) + oy]); P.push([L(z) + ox, Y(z) + oy]); P.push([R(z) + ox, Y(z) + oy]); if (z > 10) P.push([R(10) + ox, Y(10) + oy]); P.push([R(0) + ox, Y(0) + oy]); return P; }
      function pol(P, f, s, lw){ ctx.beginPath(); P.forEach(function(q, j){ ctx[j ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); if (f){ ctx.fillStyle = f; ctx.fill(); } if (s){ ctx.strokeStyle = s; ctx.lineWidth = lw; ctx.lineJoin = "round"; ctx.stroke(); } }
      function flanc(z, f){ var Z = z > 10 ? [0, 10, z] : [0, z]; for (i = 0; i < Z.length - 1; i++) pol([[R(Z[i]), Y(Z[i])], [R(Z[i + 1]), Y(Z[i + 1])], [R(Z[i + 1]) + dx, Y(Z[i + 1]) + dy], [R(Z[i]) + dx, Y(Z[i]) + dy]], f); }
      D.raw(ctx, function(){ ctx.save(); var bord = dk ? "rgba(190,215,245,.55)" : "rgba(70,105,145,.55)", bf = dk ? "rgba(205,226,250,.95)" : "#4d6d90"; ctx.beginPath(); ctx.ellipse(xc + dx * 0.7, yB + 3, larg(w, 0) * u / 2 + 18, 7, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(20,45,80,.20)"; ctx.fill();
        pol(face(dx, dy, HV), dk ? "rgba(150,190,235,.07)" : "rgba(205,224,242,.35)", bord, 1.2); flanc(HV, dk ? "rgba(150,190,235,.08)" : "rgba(170,200,228,.30)");
        if (coul){ var ys = Y(h) + dy / 2, xs = xc + dx / 2, lw = 7.5; ctx.fillStyle = D.lin(ctx, xs - lw / 2, 0, xs + lw / 2, 0, [[0, "rgba(70,150,215,.75)"], [0.4, "rgba(190,226,250,.95)"], [1, "rgba(50,125,200,.8)"]]); ctx.beginPath(); ctx.moveTo(xs - lw / 2, yr); for (i = 0; i <= 12; i++) ctx.lineTo(xs - lw / 2 + 1.2 * i / 12 + Math.sin(i * 1.1 - T0 * 16) * 0.6, yr + (ys - yr) * i / 12); for (i = 12; i >= 0; i--) ctx.lineTo(xs + lw / 2 - 1.2 * i / 12 + Math.sin(i * 1.1 - T0 * 16) * 0.6, yr + (ys - yr) * i / 12); ctx.closePath(); ctx.fill(); }
        if (h > 0.01){ flanc(h, dk ? "#1d5c97" : "#2c78bb"); pol(face(0, 0, h), D.lin(ctx, 0, Y(h), 0, yB, dk ? [[0, "rgba(70,150,220,.82)"], [1, "rgba(28,84,150,.92)"]] : [[0, "rgba(108,182,236,.86)"], [1, "rgba(44,118,190,.90)"]]));
          var S0 = [[L(h), Y(h)], [R(h), Y(h)], [R(h) + dx, Y(h) + dy], [L(h) + dx, Y(h) + dy]]; pol(S0, dk ? "#5fa9e6" : "#a5d6f6", "rgba(255,255,255,.75)", 1.2); if (coul){ ctx.save(); pol(S0); ctx.clip(); for (i = 0; i < 2; i++){ var z = (T0 * 1.1 + i / 2) % 1; ctx.strokeStyle = "rgba(255,255,255," + 0.85 * (1 - z) + ")"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(xc + dx / 2, Y(h) + dy / 2, 5 + 42 * z, 2 + 9 * z, 0, 0, 6.2832); ctx.stroke(); } ctx.restore(); } }
        pol(face(0, 0, HV), dk ? "rgba(190,215,245,.05)" : "rgba(255,255,255,.14)", bf, 2.6); pol([[L(HV), Y(HV)], [R(HV), Y(HV)], [R(HV) + dx, Y(HV) + dy], [L(HV) + dx, Y(HV) + dy]], null, bf, 1.6); [0, 10].forEach(function(z){ D.line(ctx, [[R(z), Y(z)], [R(z) + dx, Y(z) + dy]], bord, 1.2); });
        D.line(ctx, [[L(1) + 7, Y(1)], [L(9.4) + 7, Y(9.4)]], "rgba(255,255,255,.55)", 3.4); D.line(ctx, [[L(10.8) + 7, Y(10.8)], [L(18.6) + 7, Y(18.6)]], "rgba(255,255,255,.55)", 3.4); ctx.restore(); }); return {R:R, L:L, Y:Y, dx:dx, dy:dy}; }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), w = st.w, tt = st.t, lev = niv(w, tt), plein = lev >= HV - 1e-6, l = larg(w, lev), v = DEB / (EP * l), tp = aire(w, HV) * EP / DEB, i, nom = {cyl:"vase droit", evase:"large en haut", effile:"étroit en haut", sab:"sablier", perso:"ton vase"}, q0 = on && t < 3.5;
      if (q0){ D.card(ctx, 10, 10, W - 20, 72); D.fit(ctx, [h[1]], W / 2, 46, W - 44, {s:27, w:800}); } else if (on) D.head(ctx, W, h[1], h[2]); else if (plein) D.head(ctx, W, [["Plein à " + nz(tp) + " s"]], ["20 cm d'eau, " + nz(aire(w, HV) * EP, 0) + " cm³ : la courbe ne monte plus", "20 cm d'eau"]); else D.head(ctx, W, [["À " + nz(tt) + " s : "], [nz(lev) + " cm d'eau", BL]], ["largeur " + nz(l) + " cm, vitesse de montée " + nz(v) + " cm par seconde", "largeur " + nz(l) + " cm, vitesse " + nz(v) + " cm/s"]);
      D.card(ctx, 10, 92, W - 20, VH - 102); var u = mob ? 13.2 : 16.6, uy = mob ? 15.7 : 16.6, yB = VH - 82, xc = mob ? 88 : 118, yT = yB - HV * uy, yr = yT - 23; G.u = u; G.xc = xc;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, yB, 0, yB + 12, dk ? [[0, "#33455f"], [1, "#22314a"]] : [[0, "#dfe6ee"], [1, "#c3cedb"]]); D.rr(ctx, 18, yB, mob ? 148 : 214, 11, 3); ctx.fill(); });
      var C = cuve(ctx, w, lev, xc, yB, u, uy, st.coul && !plein, yr); robinet(ctx, xc + C.dx / 2, yr - 38, st.coul && !plein);
      /* graphique à la même échelle de hauteur que la cuve */
      var gl = mob ? 200 : 264, A = G.A = D.plot(ctx, {L:gl, R:W - (mob ? 25 : 30), T:yT, B:yB, x0:0, x1:10, y0:0, y1:HV, xt:(mob ? [0, 5, 10] : [0, 2, 4, 6, 8, 10]).map(function(z){ return [z, !z && tt < 0.7 ? null : String(z)]; }), yt:[0, 5, 10, 15, 20].map(function(z){ return [z, String(z)]; })}); D.T(ctx, mob ? "hauteur (cm)" : "hauteur de l'eau (cm)", A.L - (mob ? 26 : 22), yT - 20, {s:13, w:800, c:BL, a:"left"}); D.T(ctx, "temps (s)", A.R, yB + 27, {s:13, w:800, a:"right", c:D.MUT});
      function courbe(ww, t1, col, e, da){ var P = [], z, n = Math.max(2, Math.ceil(t1 * 12)); for (z = 0; z <= n; z++) P.push([A.X(t1 * z / n), A.Y(niv(ww, t1 * z / n))]); D.line(ctx, P, col, e, da); }
      st.vieux.forEach(function(f){ courbe(FO[f], 10, dk ? "#8fa5c4" : "#93a1b5", 2, [5, 4]); }); if (!on) courbe(w, 10, dk ? "rgba(125,178,255,.35)" : "rgba(26,95,168,.24)", 3);
      if (on && t >= 10.9 && t < 14.4){ var al = D.ease(D.u(t, 10.9, 11.5)), t1 = aire(w, 7) * EP / DEB, t2 = aire(w, 13) * EP / DEB; ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(224,138,30,.20)" : "rgba(224,138,30,.16)"; ctx.fillRect(C.L(HV) - 4, A.Y(13), A.R - C.L(HV) + 4, A.Y(7) - A.Y(13)); }); ctx.restore(); }
      if (tt > 0) courbe(w, tt, BL, 4);
      if (on && t >= 10.9 && t < 14.4){ ctx.save(); ctx.globalAlpha = al; D.line(ctx, [0, 1, 2, 3, 4, 5, 6].map(function(z){ var s = t1 + (t2 - t1) * z / 6; return [A.X(s), A.Y(niv(w, s))]; }), D.ORANGE, 6); D.T(ctx, "raide", A.X(t2) + 8, A.Y(10), {s:15, w:800, c:OR, a:"left", halo:true}); D.T(ctx, "plus plate", A.X(mob ? 2.9 : 2.5), A.Y(mob ? 2.2 : 2.4), {s:15, w:800, c:BL, a:"left", halo:true}); D.T(ctx, "plus plate", A.X(mob ? 6.9 : 7.3), A.Y(18.9) - (mob ? 2 : 0), {s:15, w:800, c:BL, a:"right", halo:true}); ctx.restore(); }
      if (on && t >= 18.5 && t < 21.4) [2, 3].forEach(function(z){ D.line(ctx, [[A.X(z * 2 - 2), A.Y(z * 4 - 4)], [A.X(z * 2), A.Y(z * 4 - 4)], [A.X(z * 2), A.Y(z * 4)]], D.ORANGE, 2.4); D.T(ctx, "4 cm", A.X(z * 2) + 6, A.Y(z * 4 - 2), {s:13.5, w:800, c:OR, a:"left", halo:true}); });
      /* trait de niveau, largeur à ce niveau, point */
      var px = A.X(tt), py = A.Y(lev); D.line(ctx, [[C.R(lev) + C.dx + 3, py], [A.L - 27, py]], BL, 1.6, [4, 4]); D.line(ctx, [[A.L, py], [px, py]], BL, 1.6, [4, 4]); if (!on || t >= 3.5){ var ly = py + 17; if (lev > 1.4){ var xl = C.L(Math.max(0, lev - 17 / uy)) + 3, xr = C.R(Math.max(0, lev - 17 / uy)) - 3, tl = nz(l) + " cm"; if (xr - xl > D.tw(ctx, tl, 14, 800) + 30){ D.raw(ctx, function(){ D.arrow(ctx, xc - D.tw(ctx, tl, 14, 800) / 2 - 4, ly, xl, ly, "#ffffff", 2, 7); D.arrow(ctx, xc + D.tw(ctx, tl, 14, 800) / 2 + 4, ly, xr, ly, "#ffffff", 2, 7); D.T(ctx, tl, xc, ly, {s:14, w:800, c:"#ffffff"}); }); } else if (xr - xl > 26) D.raw(ctx, function(){ D.arrow(ctx, xc, ly, xl, ly, "#ffffff", 2, 7); D.arrow(ctx, xc, ly, xr, ly, "#ffffff", 2, 7); }); } }
      if ((tg.value && !on || on && t >= 3.5 && t < 10.3) && !plein){ var d = mob ? 24 : 34, sx = (A.R - A.L) / 10, sy = (A.B - A.T) / HV, n = Math.hypot(sx, v * sy); ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 6, A.R - A.L + 14, A.B - A.T + 8); ctx.clip(); D.line(ctx, [[px - d * sx / n, py + d * v * sy / n], [px + d * sx / n, py - d * v * sy / n]], D.ORANGE, 3.4); ctx.restore(); }
      if (!on && !vu) D.appel(ctx, px, py, 8, BL, T0); D.dot(ctx, px, py, BL, 7);
      G.h = []; if (!on){ G.h = [0, 1, 2].map(function(z){ return [z, xc + w[z] * u / 2, yB - z * 10 * uy]; }); G.h.forEach(function(g){ if (!vu) D.appel(ctx, g[1], g[2], 7, VE, T0 + g[0] * 0.3); D.dot(ctx, g[1], g[2], VE, 6.5); }); }
      /* jauge de vitesse */
      var yg = VH - 30, jl = mob ? 30 : 34, cach = q0 || on && t >= 14.4 && t < 18.5; D.T(ctx, mob ? "vitesse de l'eau" : "vitesse de montée", 24, yg, {s:mob ? 13 : 14.5, w:800, a:"left", c:OR}); var gx = 24 + D.tw(ctx, mob ? "vitesse de l'eau" : "vitesse de montée", mob ? 13 : 14.5, 800) + 12, vt = plein ? "0 cm/s" : cach ? "? cm/s" : nz(v) + " cm/s", gr = W - 30 - D.tw(ctx, "4,8 cm/s", mob ? 14.5 : 17, 800) - 10; D.raw(ctx, function(){ D.rr(ctx, gx, yg - 6, gr - gx, 12, 6); ctx.fillStyle = dk ? "#22344f" : "#e6ebf2"; ctx.fill(); if (!plein){ ctx.save(); D.rr(ctx, gx, yg - 6, gr - gx, 12, 6); ctx.clip(); ctx.fillStyle = D.ORANGE; ctx.fillRect(gx, yg - 6, (gr - gx) * Math.min(1, v / 6), 12); ctx.restore(); } }); D.T(ctx, vt, W - 26, yg, {s:mob ? 14.5 : 17, w:800, a:"right", c:OR});
      V.end();
      ro.set(0, nz(lev) + " cm"); ro.set(1, q0 ? "?" : nz(l) + " cm"); ro.set(2, plein ? "0 cm/s, vase plein" : cach ? "?" : nz(v) + " cm/s");
      nt(on ? (q0 ? "Le robinet verse 60 cm³ par seconde, sans changer." : t < 14.4 ? "Sablier : large, l'eau monte d'environ 1,3 cm par seconde ; au plus étroit (2,5 cm), de 4,8 cm par seconde." : t < 18.5 ? "Même robinet, vase de 6 cm de large partout." : t < 21.4 ? "Largeur constante, vitesse constante : la courbe est une droite." : "Ce vase s'élargit : la courbe part raide, puis s'aplatit. En pointillé, les deux vases précédents.") : plein ? "Le vase (" + nom[st.f] + ") est plein depuis " + nz(tp) + " s." : "En 1 s, le robinet verse 60 cm³. Ici la surface de l'eau (largeur × 5 cm) est " + (D.sg(l * EP, 1) === " ≈ " ? "d'environ " : "de ") + nz(l * EP) + " cm² : le niveau monte " + (D.sg(v, 1) === " ≈ " ? "d'environ " : "de ") + nz(v) + " cm par seconde.", ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); }); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (run){ var z = +T.value, q = (G.q != null && Math.abs(G.q - z) < 0.11 ? G.q : z) + dt; G.q = q; if (q >= 10){ q = 10; run = false; G.q = null; } T.set(Math.round(q * 10) / 10); lire(); st.t = q; } else { G.q = null; lire(); } } render(); }).play();
  }
});
})();
/* </v8 m3-c02-vase> */
SFA.sim({
  id:"m3-c02-verticale", ch:"c02", tag:"Est-ce une fonction ?", titre:"Le test de la droite verticale",
  resume:"Fais glisser une droite verticale sur une courbe et compte les points d'intersection.",
  but:"Choisis une courbe, déplace la droite verticale (glisse-la à la souris ou balaye-la) et note combien de points elle touche. Puis donne ton verdict avec les deux boutons : le score compte tes bonnes réponses.",
  aRetenir:"Une courbe est le graphique d'une fonction si chaque droite verticale la coupe en 0 ou 1 point : un x a au plus une image.",
  piege:"Une droite verticale qui ne touche pas la courbe ne contredit rien : le nombre x n'est simplement pas dans le domaine (comme 0 pour 4/x).",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.95}), P=S.draw.palette, T=S.draw.tint;
    function sq(v){ return v<0?[]:(v===0?[0]:[-Math.sqrt(v),Math.sqrt(v)]); }
    var C=[
      {n:"y = x²/2 − 2",fn:true,ys:function(x){return [x*x/2-2];}},
      {n:"Cercle x² + y² = 9",fn:false,ys:function(x){return sq(9-x*x);}},
      {n:"Parabole couchée x = y²/2 − 2",fn:false,ys:function(x){return sq(2*(x+2));}},
      {n:"y = |x| − 1",fn:true,ys:function(x){return [Math.abs(x)-1];}},
      {n:"y = 4 / x",fn:true,ys:function(x){return x===0?[]:[4/x];}},
      {n:"y = 2 sin x",fn:true,ys:function(x){return [2*Math.sin(x)];}},
      {n:"|y| = x/2 + 1 (V couché)",fn:false,ys:function(x){ var v=x/2+1; return v<0?[]:(v===0?[0]:[-v,v]); }}
    ];
    var cs=k.select("Courbe",C.map(function(o,i){return [i,o.n];}),0,function(){ done=false; });
    var x0=k.slider("Droite verticale x =",-5,5,0.1,0,"");
    var dir=1, lp=k.loop(function(dt){ var v=x0.value+dt*1.3*dir; if(v>=5){v=5;dir=-1;} if(v<=-5){v=-5;dir=1;} x0.set(v); k.redraw(); });
    k.button("Balayer / pause",function(){ if(lp.running) lp.pause(); else lp.play(); },true);
    var score=0, tried=0, done=false;
    function answer(says){ var o=C[+cs.value]; tried++; if(says===o.fn){ score++; fb={ok:true,txt:"Bien vu : "+(o.fn?"chaque verticale touche la courbe au plus une fois, c'est une fonction.":"on trouve des x qui ont deux images, ce n'est pas une fonction.")}; } else fb={ok:false,txt:o.fn?"Non : c'est bien une fonction. Aucune verticale ne touche deux points (certaines ne touchent rien, ce qui est permis).":"Non : ce n'est pas une fonction. Cherche un x pour lequel la droite verticale coupe en deux points (ici x = "+(+cs.value===1?"1":+cs.value===2?"2":"2")+" convient)."}; k.redraw(); }
    var fb=null;
    k.button("C'est une fonction",function(){ answer(true); });
    k.button("Ce n'est pas une fonction",function(){ answer(false); });
    var ro=k.readouts(["Valeur de x","Points d'intersection","Score"]);
    var nt=k.note("");
    var geo={};
    M3.drag(c,function(){return geo.ax?[{id:"v",x:geo.ax.X(x0.value),y:geo.ax.T+30,r:34}]:[];},function(id,p){ lp.pause(); x0.set(M3.snap(geo.ax.ix(p.x),0.1,-5,5)); fb=null; k.redraw(); });
    window.M3.fit(c,0.66,.95);
    k.draw(function(){
      c.clear(); var o=C[+cs.value], X=x0.value, fs=M3.sz(c,12.5);
      var ax=S.draw.axes(c,{x0:-5,x1:5,y0:-5,y1:5,xl:"x",yl:"y",stepX:1,stepY:1,equal:true}), ctx=c.ctx;
      var i=+cs.value; function cv(f){ S.draw.fn(c,ax,f,P.acc,3); }
      ctx.save(); ctx.beginPath(); ctx.rect(ax.L,ax.T,ax.R-ax.L,ax.B-ax.T); ctx.clip();
      ctx.strokeStyle=P.acc; ctx.lineWidth=3; ctx.lineCap="round";
      if(i===0) cv(function(x){return x*x/2-2;});
      if(i===1){ ctx.beginPath(); ctx.ellipse(ax.X(0),ax.Y(0),ax.X(3)-ax.X(0),ax.Y(0)-ax.Y(3),0,0,7); ctx.stroke(); }
      if(i===2){ ctx.beginPath(); for(var y=-5;y<=5.001;y+=0.05){ var px=ax.X(y*y/2-2),py=ax.Y(y); if(y===-5) ctx.moveTo(px,py); else ctx.lineTo(px,py);} ctx.stroke(); }
      if(i===3) cv(function(x){return Math.abs(x)-1;});
      if(i===4) cv(function(x){return x===0?NaN:4/x;});
      if(i===5) cv(function(x){return 2*Math.sin(x);});
      if(i===6){ ctx.beginPath(); ctx.moveTo(ax.X(-2),ax.Y(0)); ctx.lineTo(ax.X(5),ax.Y(3.5)); ctx.moveTo(ax.X(-2),ax.Y(0)); ctx.lineTo(ax.X(5),ax.Y(-3.5)); ctx.stroke(); }
      ctx.restore();
      geo.ax=ax;
      /* verticale */
      var Y=o.ys(X), inside=Y.filter(function(y){return y>=-5&&y<=5;});
      var col=Y.length>=2?P.red:Y.length===1?P.green:P.grey;
      ctx.save(); ctx.strokeStyle=T(col,.22); ctx.lineWidth=14; ctx.beginPath(); ctx.moveTo(ax.X(X),ax.T); ctx.lineTo(ax.X(X),ax.B); ctx.stroke(); ctx.restore();
      S.draw.line(c,ax.X(X),ax.T,ax.X(X),ax.B,col,2.4,[7,4]);
      M3.handle(c,ax.X(X),ax.T+30,col,false,9);
      Y.forEach(function(y,j){ if(y>=-5&&y<=5){ S.draw.dot(c,ax.X(X),ax.Y(y),7,col); S.draw.label(c,"y = "+S.fmt(y,2),ax.X(X)+(X>2.5?-12:12),ax.Y(y)+(j%2?18:-14),{color:col,size:fs-1.5,align:X>2.5?"right":"left"}); } });
      S.draw.label(c,Y.length+(Y.length===1?" point":" points"),ax.X(X),ax.B-14,{color:col,size:fs});
      ro.set(0,S.fmt(X,1)); ro.set(1,Y.length+(Y.length&&inside.length<Y.length?" (certains hors du cadre)":"")); ro.set(2,score+" / "+tried);
      if(fb) nt.set(fb.txt,fb.ok?"ok":"bad");
      else if(Y.length>=2) nt.set("Pour x = "+S.fmt(X,1)+" il y a "+Y.length+" valeurs de y : un même x aurait deux images. Ce n'est pas une fonction.","bad");
      else if(Y.length===0) nt.set("Aucun point : "+S.fmt(X,1)+" n'a pas d'image (hors du domaine). Cela n'empêche pas d'être une fonction.","warn");
      else nt.set("Un seul point : pour l'instant, rien n'empêche que ce soit une fonction. Essaie d'autres x.","ok");
    });
  }
});
/* <v8 m3-c02-parking> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une voiture se gare, le compteur tourne, chaque heure entamée allume un bloc entier et le prix saute ; la fonction en escalier se trace dessous, puis se compare à un parking facturé à la minute */
var MX = 600, prix = function(m){ return m <= 30 ? 0 : Math.min(9, 1.5 * Math.ceil((m - 30) / 60)); }, prixB = function(m){ return m / 60; };
var eu = function(v){ return (Math.abs(v - Math.round(v)) < 1e-9 ? D.fx(v, 0) : D.fx(v, 2)) + " €"; }, hm = function(m){ var h = Math.floor(m / 60), r = m % 60; return !h ? r + " min" : h + " h" + (r ? " " + (r < 10 ? "0" : "") + r : ""); };
SFA.sim({
  id: "m3-c02-parking", ch: "c02", tag: "Fonction en escalier",
  titre: "Tarif de parking : une fonction qui saute",
  resume: "30 minutes gratuites, puis 1,50 € par heure entamée, 9 € au plus : à 3 h 30 tu paies 4,50 €, à 3 h 31 tu paies 6 €.",
  but: "Fais glisser le point du graphique (ou le curseur) : le compteur tourne, les heures entamées s'allument et le prix suit. Cherche la plus longue durée pour payer exactement 4,50 €, puis compare avec un parking facturé à la minute.",
  aRetenir: "À chaque durée correspond un seul prix : c'est une fonction. Une heure entamée est due en entier, donc le prix est constant sur chaque palier puis saute. Rond plein : valeur prise ; rond vide : valeur non prise.",
  piege: "On ne relie pas les paliers par des traits obliques : aucune durée ne coûte 2 €. Et 4,50 € n'a pas un seul antécédent : toutes les durées après 2 h 30 et jusqu'à 3 h 30 conviennent.",
  build: function(k, S){
    var VH = 608, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var st = {m: 0, car: 0, b: 0, bt: 0, T: 0, wake: 5, drag: false};
    var sl = k.slider("Durée de stationnement", 0, MX, 1, 210, "min", function(v){ stop(); st.m = v; });
    var tg = k.toggle("Comparer avec le parking B (1 € l'heure, à la minute)", false, function(v){ stop(); st.bt = v ? 1 : 0; });
    k.button("Une minute de plus", function(){ stop(); st.m = Math.min(MX, st.m + 1); sl.set(st.m); }, true); k.button("Une minute de moins", function(){ stop(); st.m = Math.max(0, st.m - 1); sl.set(st.m); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Durée", "Prix à payer", "Une minute plus tard", "Parking B"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.m = Math.round(st.m); sl.set(st.m); st.car = 1; st.bt = st.bt > 0.5 ? 1 : 0; tg.set(!!st.bt); } demo.stop(); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var K = [[1.9, 0], [3.2, 30], [3.7, 30], [7.4, 210], [10.2, 210], [10.4, 211], [13.4, 211], [17.4, 600], [22, 600], [23.6, 210]], i, m = 0; for (i = 1; i < K.length; i++) if (t >= K[i - 1][0]) m = D.lerp(K[i - 1][1], K[i][1], D.u(t, K[i - 1][0], K[i][0]));
      st.m = m; st.car = D.ease(D.u(t, 0, 1.7)); st.b = st.bt = D.ease(D.u(t, 19.8, 21.6)); sl.set(Math.round(m)); if (tg.value !== st.b > 0.5) tg.set(st.b > 0.5); }
    function titre(t){ return D.titre(t, [[0, "3 h 30 de parking : combien ?", ["30 min gratuites, puis 1,50 € par heure entamée", "1,50 € par heure entamée"]], [1.9, "30 minutes gratuites", ["le compteur tourne, le prix reste à 0 €"]],
        [3.8, "Une heure entamée : 1,50 €", ["elle est due en entier, même pour une minute"]], [7.5, [["3 h 30 : 4,50 €", D.GREEN]], ["trois heures entamées après la demi-heure gratuite", "trois heures entamées : 3 × 1,50 €"]],
        [10.4, [["3 h 31 : 6 €", D.RED]], ["une minute de plus, et le prix saute de 1,50 €"]], [13.4, "Et si on reste ?", ["le prix monte par sauts, jamais entre deux paliers"]], [15.1, "Au plus 9 €", ["palier atteint à 5 h 31, plafond pour la journée", "palier atteint à 5 h 31"]],
        [17.6, "Une durée, un seul prix", ["c'est une fonction : son graphique est un escalier"]], [19.8, [["Parking B : 1 € l'heure", D.VI]], ["facturé à la minute : une droite, aucun saut"]],
        [23.7, [["À 3 h 30 : B coûte 1 € de moins", D.VI]], ["mais A gagne jusqu'à 30 min, et après 9 h", "A gagne sous 30 min et après 9 h"]]]); }
    /* ---- gestes : glisser le point, ou n'importe où sur le graphique ---- */
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a, z = a && p.x > a.L - 14 && p.x < a.R + 14 && p.y > G.yb - 8 && p.y < a.B + 24; if (type === "move"){ c.cv.style.cursor = z ? "ew-resize" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = true; } if (st.drag && type !== "up"){ st.m = Math.round(D.clamp(a.ix(p.x) * 60, 0, MX)); sl.set(st.m); k.redraw(); } if (type === "up") st.drag = false; });
    /* ---- voiture de profil : x = milieu, y = sol, L = longueur ---- */
    function voiture(ctx, x, y, L, rot){ D.raw(ctx, function(){ var dk = D.dk(ctx), r = L * 0.082, i, j; function p(a, b){ return [x + a * L, y + b * L]; } function tr(P){ ctx.beginPath(); P.forEach(function(q, n){ var a = p(q[0], q[1]); if (!n) ctx.moveTo(a[0], a[1]); else if (q.length > 2){ var b = p(q[2], q[3]); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); } else ctx.lineTo(a[0], a[1]); }); ctx.closePath(); }
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 1, L * 0.5, L * 0.03, 0, 0, 6.2832); ctx.fillStyle = dk ? "rgba(0,0,0,.45)" : "rgba(15,27,45,.22)"; ctx.fill();
      tr([[-0.485, -0.075], [-0.5, -0.2, -0.47, -0.235], [-0.4, -0.25], [-0.3, -0.385, -0.17, -0.392], [0.02, -0.395], [0.1, -0.395, 0.24, -0.25], [0.41, -0.222, 0.47, -0.18], [0.505, -0.15, 0.49, -0.075]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.4, 0, y - L * 0.06, [[0, "#5aa0dc"], [0.45, "#2b74b8"], [1, "#174a7d"]]); ctx.fill();
      tr([[-0.345, -0.253], [-0.27, -0.355, -0.17, -0.362], [-0.07, -0.363], [-0.07, -0.253]]); ctx.fillStyle = D.lin(ctx, 0, y - L * 0.36, 0, y - L * 0.25, [[0, "#dcecf8"], [1, "#8fb2cf"]]); ctx.fill(); tr([[-0.045, -0.253], [-0.045, -0.363], [0.02, -0.364], [0.08, -0.362, 0.185, -0.253]]); ctx.fill();
      ctx.strokeStyle = "rgba(10,30,60,.45)"; ctx.lineWidth = Math.max(1, L * 0.007); ctx.beginPath(); ctx.moveTo(p(-0.058, 0)[0], y - L * 0.25); ctx.lineTo(p(-0.058, 0)[0], y - L * 0.1); ctx.moveTo(p(0.175, 0)[0], y - L * 0.245); ctx.quadraticCurveTo(p(0.2, 0)[0], y - L * 0.17, p(0.16, 0)[0], y - L * 0.1); ctx.stroke(); D.rr(ctx, x - L * 0.12, y - L * 0.222, L * 0.045, L * 0.013, 2); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.22)"; D.rr(ctx, x - L * 0.46, y - L * 0.232, L * 0.86, L * 0.012, 2); ctx.fill(); D.rr(ctx, x + L * 0.43, y - L * 0.185, L * 0.05, L * 0.032, 3); ctx.fillStyle = "#fff1c4"; ctx.fill(); D.rr(ctx, x - L * 0.492, y - L * 0.2, L * 0.03, L * 0.045, 2); ctx.fillStyle = "#d23a2e"; ctx.fill(); D.rr(ctx, x - L * 0.49, y - L * 0.095, L * 0.98, L * 0.03, 3); ctx.fillStyle = "#12304f"; ctx.fill();
      [-0.295, 0.305].forEach(function(o){ var xx = x + o * L, yy = y - r; D.disc(ctx, xx, yy, r * 1.17, "#0f2238"); D.disc(ctx, xx, yy, r, "#23272e"); D.disc(ctx, xx, yy, r * 0.62, D.rad(ctx, xx - r * 0.2, yy - r * 0.2, 0, r * 0.7, [[0, "#f3f5f8"], [1, "#a9b3c0"]])); ctx.strokeStyle = "#6d7784"; ctx.lineWidth = Math.max(1, r * 0.13); for (j = 0; j < 5; j++){ var a = rot + j * 1.2566; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + Math.cos(a) * r * 0.55, yy + Math.sin(a) * r * 0.55); ctx.stroke(); } D.disc(ctx, xx, yy, r * 0.14, "#4b5563"); }); ctx.restore(); }); }
    /* ---- borne de paiement avec son écran ---- */
    function borne(ctx, x, y0, w, sol, M, on2){ var dk = D.dk(ctx), pr = prix(M); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; } D.rr(ctx, x, y0, w, sol - y0, 10); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "#3b4f72"], [0.5, "#4a618a"], [1, "#2c3d5b"]] : [[0, "#dfe5ed"], [0.4, "#ffffff"], [1, "#c5cfdc"]]); ctx.fill(); ctx.restore();
        D.rr(ctx, x + 7, y0 + 7, w - 14, 118, 7); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + 120, [[0, "#0d2138"], [1, "#14304f"]]); ctx.fill(); D.rr(ctx, x + 7, sol - 14, w - 14, 5, 2); ctx.fillStyle = dk ? "#1d2b43" : "#8c99aa"; ctx.fill(); D.rr(ctx, x + w / 2 - 20, y0 + 136, 40, 6, 3); ctx.fillStyle = "#22364f"; ctx.fill(); D.disc(ctx, x + w - 18, y0 + 139, 5, "#35c28f");
        var cx = x + w / 2; D.T(ctx, "durée", cx, y0 + 21, {s: 12.5, w: 700, c: "#9fb6d2"}); D.T(ctx, hm(M), cx, y0 + 40, {s: w < 120 ? 19 : 22, w: 800, c: "#ffffff"}); D.T(ctx, on2 > 0.5 ? "A" : "à payer", on2 > 0.5 ? x + 13 : cx, y0 + (on2 > 0.5 ? 74 : 66), {s: on2 > 0.5 ? 15 : 12.5, w: on2 > 0.5 ? 800 : 700, c: on2 > 0.5 ? "#ffc46b" : "#9fb6d2", a: on2 > 0.5 ? "left" : "center"});
        if (on2 > 0.5){ D.T(ctx, D.fx(pr, 2) + " €", x + w - 13, y0 + 74, {s: w < 120 ? 16 : 18, w: 800, c: "#ffc46b", a: "right"}); var vb = prixB(M); D.T(ctx, "B", x + 13, y0 + 102, {s: 15, w: 800, c: "#cdb6ff", a: "left"}); D.T(ctx, D.fx(vb, 2) + " €", x + w - 13, y0 + 102, {s: w < 120 ? 16 : 18, w: 800, c: "#cdb6ff", a: "right"}); }
        else D.T(ctx, D.fx(pr, 2) + " €", cx, y0 + 94, {s: w < 120 ? 23 : 28, w: 800, c: "#ffc46b"}); }); }
    /* cadran : un tour par heure ; la part de l'heure en cours est peinte */
    function cadran(ctx, x, y, r, m){ var a = m / 60 * 6.2832 - 1.5708, i; D.card(ctx, x - r, y - r, 2 * r, 2 * r, r); ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 5, -1.5708, m > 0 && m % 60 === 0 ? 4.712 : -1.5708 + (m % 60) / 60 * 6.2832); ctx.closePath(); ctx.fillStyle = D.rgba(D.ORANGE, 0.3); ctx.fill(); ctx.restore(); for (i = 0; i < 12; i++){ var b = i * 0.5236, q = i % 3 ? 4 : 7; D.line(ctx, [[x + Math.cos(b) * (r - 3), y + Math.sin(b) * (r - 3)], [x + Math.cos(b) * (r - 3 - q), y + Math.sin(b) * (r - 3 - q)]], D.MUT, i % 3 ? 1.2 : 2); }
      D.line(ctx, [[x, y], [x + Math.cos(a) * (r - 11), y + Math.sin(a) * (r - 11)]], D.INK, 3); var h = m / 720 * 6.2832 - 1.5708; D.line(ctx, [[x, y], [x + Math.cos(h) * (r * 0.42), y + Math.sin(h) * (r * 0.42)]], D.INK, 4); D.disc(ctx, x, y, 3.4, D.ORANGE); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, m = st.m, M = Math.round(m), pr = prix(M), pl = prix(Math.min(MX, M + 1)), vb = prixB(M), j = M <= 30 ? 0 : Math.ceil((M - 30) / 60), lim = pl > pr, cmp = st.b > 0.5, i;
      var p0 = pr === 0 ? 0 : 60 * (Math.round(pr / 1.5) - 1) + 31, p1 = pr === 0 ? 30 : pr === 9 ? MX : 60 * Math.round(pr / 1.5) + 30, dv = Math.abs(pr - vb), eg = dv < 1e-9;
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (cmp) D.head(ctx, W, [[hm(M) + " : ", D.INK], ["A " + eu(pr), D.OTX], [" · ", D.MUT], ["B " + (D.sg(vb, 2) === " ≈ " ? "≈ " : "") + eu(vb), D.VI]], eg ? ["les deux parkings demandent le même prix"] : [(pr < vb ? "A" : "B") + " est moins cher " + (D.sg(dv, 2) === " ≈ " ? "d'environ " : "de ") + eu(dv)]);
      else D.head(ctx, W, [[hm(M) + " : ", D.INK], [eu(pr), lim ? D.RED : D.GREEN]], lim ? ["durée la plus longue à ce prix : une minute de plus, " + eu(pl), "une minute de plus et tu paies " + eu(pl)] : pr === 0 ? ["gratuit jusqu'à 30 min"] : pr === 9 ? ["le prix ne monte plus : 9 € au plus"] : ["même prix de " + hm(p0) + " à " + hm(p1)]);
      /* ---- la scène ---- */
      var y0 = 90, hs = 208, sol = y0 + hs - 22, bw = mob ? 98 : 138, xb = W - 24 - bw; D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, sol, dk ? [[0, "#1b2a43"], [1, "#22334f"]] : [[0, "#eef3f8"], [1, "#dbe4ee"]]); ctx.fillRect(10, y0, W, hs); ctx.fillStyle = D.lin(ctx, 0, sol - 6, 0, y0 + hs, dk ? [[0, "#3a4860"], [1, "#2b374b"]] : [[0, "#9aa5b3"], [1, "#7f8b9a"]]); ctx.fillRect(10, sol - 6, W, 60); for (i = 0; i < 9; i++){ ctx.fillStyle = dk ? "rgba(255,255,255,.25)" : "rgba(255,255,255,.75)"; ctx.fillRect(20 + i * 76, sol + 8, 40, 3); } });
      var rc = mob ? 22 : 32; cadran(ctx, 24 + rc, y0 + 14 + rc, rc, m);
      /* panneau des tarifs */
      var xs = (mob ? 31 : 34) + 2 * rc, ws = xb - (mob ? 8 : 12) - xs; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.rr(ctx, xs, y0 + 14, ws, 68 + 17 * st.b, 7); ctx.fillStyle = D.lin(ctx, 0, y0 + 14, 0, y0 + 90, [[0, "#1d5fa6"], [1, "#164b86"]]); ctx.fill(); ctx.restore();
        var q = {s: 13, w: 800, c: "#ffffff", a: "left"}, X = xs + (mob ? 8 : 10), mx = ws - (mob ? 13 : 18), lg = 20 - 1.5 * st.b, yl = y0 + 29; D.fit(ctx, ["30 min gratuites"], X, yl, mx, q); D.fit(ctx, ["puis 1,50 € par heure entamée", "1,50 € par h entamée", "1,50 €/h entamée"], X, yl + lg, mx, q); D.fit(ctx, ["9 € au plus pour la journée", "9 € au plus"], X, yl + 2 * lg, mx, q); if (st.b > 0){ ctx.save(); ctx.globalAlpha = st.b; D.fit(ctx, ["parking B : 1 € l'heure, à la minute", "B : 1 €/h, à la minute", "B : 1 € l'heure"], X, yl + 3 * lg, mx, {s: 13, w: 800, c: "#e2d5ff", a: "left"}); ctx.restore(); } });
      var L = Math.min(mob ? 176 : 196, xb - 40), xp = (16 + xb) / 2, xc = D.lerp(-L * 0.7, xp, st.car); voiture(ctx, xc, sol + 3, L, (xc - xp) / (L * 0.082)); borne(ctx, xb, y0 + 14, bw, sol + 4, M, st.b); ctx.restore();
      /* ---- blocs d'une heure, puis le graphique, sur la même échelle ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1, L0 = mob ? 52 : 58, R = W - 28; D.card(ctx, 10, y1, W - 20, hb); D.fit(ctx, ["chaque heure entamée allume un bloc entier : 1,50 €", "heure entamée = un bloc entier : 1,50 €"], 22, y1 + 17, W - 44, {s: 13.5, w: 800, a: "left", c: D.MUT});
      var yb = y1 + 31, a, T = y1 + 76, B = VH - 46, xt = [], yt = []; for (i = 0; i <= 10; i++) xt.push([i, !i && m < 16 ? null : String(i)]); for (i = 0; i <= 6; i++) yt.push([i * 1.5, i % 2 ? D.fx(i * 1.5, 2) : D.fx(i * 1.5, 0)]); G.yb = yb;
      a = G.a = D.plot(ctx, {L: L0, R: R, T: T, B: B, x0: 0, x1: 10, y0: 0, y1: 10.2, xt: xt, yt: yt}); D.T(ctx, "prix (€)", L0 + 7, T + 3, {s: 13, w: 800, a: "left", c: D.INK, halo: true}); D.T(ctx, "durée (h)", R + 6, B + 28, {s: 13, w: 800, a: "right", c: D.INK});
      for (i = 0; i <= 10; i++){ var h0 = i ? 30 + 60 * (i - 1) : 0, h1 = i ? Math.min(MX, h0 + 60) : 30, xa = a.X(h0 / 60) + 1, wb = a.X(h1 / 60) - xa - 1, li = i ? D.u(m, h0, h0 + 0.9) : m > 0 ? 1 : 0, grat = !i || i > 6, cl = grat ? D.GREEN : D.ORANGE; ctx.save(); D.raw(ctx, function(){ D.rr(ctx, xa, yb, wb, 24, 4); ctx.fillStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.06)"; ctx.fill(); if (li > 0){ ctx.globalAlpha = li; var cn = D.nt(ctx, cl); D.rr(ctx, xa, yb, wb, 24, 4); ctx.fillStyle = grat ? D.rgba(cn, 0.38) : D.lin(ctx, 0, yb, 0, yb + 24, [[0, D.shade(cn, 0.28)], [1, cn]]); ctx.fill(); } }); if (li > 0.5 && i && wb > 27) D.raw(ctx, function(){ D.T(ctx, i > 6 ? "0" : "1,50", xa + wb / 2, yb + 12.5, {s: 12.4, w: 800, c: dk ? (i > 6 ? "#c9f5e4" : "#1b1204") : i > 6 ? "#0b4f3b" : "#3b2000"}); }); ctx.restore(); }
      D.line(ctx, [[a.X(0), yb + 30], [a.X(m / 60), yb + 30]], D.INK, 3); D.disc(ctx, a.X(m / 60), yb + 30, 4, D.INK);
      /* la fonction : paliers, ronds pleins et ronds vides ; en clair ce que l'on n'a pas encore atteint */
      function esc(al, mm){ if (al <= 0) return; ctx.save(); ctx.globalAlpha = al; for (i = 0; i <= 6; i++){ var s0 = i ? 30 + 60 * (i - 1) : 0, s1 = i === 6 ? MX : i ? s0 + 60 : 30, y = a.Y(i * 1.5); if (i && mm <= s0) break; D.line(ctx, [[a.X(s0 / 60), y], [a.X(Math.min(mm, s1) / 60), y]], D.OTX, 4); if (i < 6 && mm >= s1) D.disc(ctx, a.X(s1 / 60), y, 5, D.OTX); if (i){ D.raw(ctx, function(){ D.disc(ctx, a.X(s0 / 60), y, 5, dk ? D.N.card : "#ffffff"); }); ctx.strokeStyle = D.OTX; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(a.X(s0 / 60), y, 4.6, 0, 6.2832); ctx.stroke(); } } ctx.restore(); }
      var vu = on ? (t < 17.4 ? m : MX) : MX; if (!on || t >= 22) esc(0.32, MX); esc(1, on && t < 22 ? vu : m);
      if (st.b > 0){ D.line(ctx, [[a.X(0), a.Y(0)], [a.X(10 * st.b), a.Y(10 * st.b)]], D.VI, 3); if (st.b > 0.9){ D.T(ctx, "B", a.X(7.4) + 4, a.Y(7.4) + 17, {s: 15, w: 800, c: D.VI, halo: true}); D.T(ctx, "A", a.X(6.8), a.Y(9) - 13, {s: 15, w: 800, c: D.OTX, halo: true}); } }
      /* point courant */
      var px = a.X(m / 60), py = a.Y(pr); D.line(ctx, [[px, yb + 34], [px, B]], D.rgba("#7186a3", 0.7), 1.5, [4, 4]); D.line(ctx, [[a.L, py], [px, py]], D.rgba("#7186a3", 0.7), 1.5, [4, 4]);
      if (st.b > 0.95){ D.dot(ctx, px, a.Y(vb), D.VI, 5.5); if (!eg) D.line(ctx, [[px, py], [px, a.Y(vb)]], D.INK, 2); }
      D.raw(ctx, function(){ D.disc(ctx, px, py, 9, dk ? "#0f1b2e" : "#ffffff"); }); D.disc(ctx, px, py, 7, D.RED); if (!on && !st.drag) D.appel(ctx, px, py, 9, D.RED, st.T);
      if (on && t > 10.4 && t < 13.4){ var xq = a.X(3.5); D.arrow(ctx, xq + 22, a.Y(4.5), xq + 22, a.Y(6) + 3, D.RED, 2.6, 9); D.T(ctx, "+ 1,50 €", xq + 32, a.Y(5.25), {s: 15, w: 800, c: D.RED, a: "left", halo: true}); }
      if ((m > 0 || !on) && !(st.b > 0 && pr === 0)){ var tp = eu(pr), wp = D.tw(ctx, tp, 15, 800); D.T(ctx, tp, pr === 0 ? px + 14 + wp / 2 : Math.max(px - 9 - wp / 2, a.L + 6 + wp / 2), st.b > 0 && m > 545 ? py + 18 : py - 16, {s: 15, w: 800, c: D.RED, halo: true}); }
      V.end();
      ro.set(0, hm(M)); ro.set(1, on && t < 1.9 ? "?" : eu(pr)); ro.set(2, on && t < 10.4 ? "?" : eu(pl)); ro.set(3, cmp ? (D.sg(vb, 2) === " ≈ " ? "≈ " : "") + eu(vb) : "?");
      if (on && t < 10.4) nt("Tarif d'exemple. Le premier bloc (30 min) est gratuit ; ensuite chaque heure entamée est due en entier.");
      else if (cmp) nt("Le prix du parking B est proportionnel à la durée : 1 € par heure, compté à la minute. " + (on && t < 23.7 ? "Où est-il le moins cher ?" : "A est moins cher jusqu'à 30 min et après 9 h ; les prix sont égaux à 1 h 30 et à 9 h ; B est moins cher partout ailleurs.") + " Tarifs d'exemple.", "");
      else if (pr === 4.5 && lim) nt("3 h 30 est la durée la plus longue pour 4,50 € : rond plein, la valeur est prise. À 3 h 31, on paie 6 €. Tarif d'exemple.", "ok");
      else if (pr === 0) nt("Tarif d'exemple. Cherche la plus longue durée pour payer exactement 4,50 €.");
      else if (pr === 9) nt("9 € est le prix le plus haut : toutes les durées après 5 h 30 donnent 9 €. Au-delà de 6 h 30, les heures de plus ne coûtent rien. Tarif d'exemple.");
      else nt("Le prix " + eu(pr) + " a pour antécédents toutes les durées après " + hm(p0 - 1) + " et jusqu'à " + hm(p1) + ". " + (pr === 4.5 ? "Tu peux encore rester " + (p1 - M) + " min sans payer plus. " : "") + "Tarif d'exemple.");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { var d = st.bt - st.b; if (d){ st.b = Math.abs(d) < 0.02 ? st.bt : st.b + d * Math.min(1, dt * 5); st.wake = 5; } } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c02-parking> */
