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
/* Chapitre 3 : fonctions du premier degré */
window.M3 = window.M3 || {};
M3.lin = function(a,b,S){
  var f=function(v){return S.fmt(v,2);}, s="y = ";
  if(a===0) return s+f(b);
  s+= (a===1?"":a===-1?"−":f(a))+"x";
  if(b>0) s+=" + "+f(b); else if(b<0) s+=" − "+f(-b);
  return s;
};
/* <v8 m3-c03-ab> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D plat » : la droite est tenue par une bague orange sur l'axe vertical gradué ; b fait coulisser la bague, a fait pivoter la droite, jusqu'à recouvrir un pointillé */
var BL = D.BLUE, OR = D.OTX, VE = D.GREEN, nz = function(v){ return D.nz(v, 2); };
function eqn(a, b){ var s = a === 0 ? "" : (a === 1 ? "" : a === -1 ? "−" : nz(a)) + "x"; return s ? s + (b > 0 ? " + " + nz(b) : b < 0 ? " − " + nz(-b) : "") : nz(b); }
/* bandeau : question en grand (deux lignes si l'écran est étroit) ; titre de passage sans sous-titre, centré en hauteur */
function question(ctx, W, L){ var s = 28, j = L.join(" "); D.card(ctx, 10, 10, W - 20, 72); if (D.tw(ctx, j, s, 800) <= W - 44) D.T(ctx, j, W / 2, 46, {s:s, w:800}); else { s = 26; while (Math.max(D.tw(ctx, L[0], s, 800), D.tw(ctx, L[1], s, 800)) > W - 44) s -= 0.5; D.T(ctx, L[0], W / 2, 32, {s:s, w:800}); D.T(ctx, L[1], W / 2, 61, {s:s, w:800}); } }
function passage(ctx, W, P){ var s = W < 420 ? 24 : 28; while (s > 18 && D.segW(ctx, P, s) > W - 48) s -= 0.5; D.card(ctx, 10, 10, W - 20, 72); D.seg(ctx, P, 24, 46, s, "left"); }
SFA.sim({
  id:"m3-c03-ab", ch:"c03", tag:"Droite", titre:"Pente a et ordonnée à l'origine b",
  resume:"Deux nombres placent une droite : b la fait glisser le long de l'axe vertical, a la fait pivoter.",
  but:"Fais coulisser la bague orange (b), puis attrape la droite ailleurs pour la faire pivoter (a), ou utilise les curseurs. Essaie de recouvrir le pointillé, puis demande-en un autre.",
  aRetenir:"f(x) = ax + b : a est la pente, ou coefficient directeur (de combien y varie quand x augmente de 1) ; b est l'ordonnée à l'origine, la hauteur où la droite coupe l'axe vertical. Si a > 0 la droite monte, si a < 0 elle descend.",
  piege:"b n'est pas l'endroit où la droite coupe l'axe des x. Cet endroit est en x = −b/a (si a n'est pas nul).",
  build:function(k, S){
    var VH = 608, c = k.canvas(VH, {studio:true}), V = D.view(c, VH), tick = D.clock(), TF = 22.6, T0 = 0, G = {}, drag = null, vu = false, v = {a:1, b:2}, ci = {a:2, b:-1}, LC = [[2, -1], [-1, 3], [0.5, -2], [-2, 1], [0, 4], [3, -3]], nc = 0;
    var a = k.slider("a (pente)", -4, 4, 0.5, 1, "", stop), b = k.slider("b (ordonnée à l'origine)", -5, 5, 0.5, 2, "", stop), vi = k.toggle("Montrer la droite à recouvrir", true, stop);
    k.button("Autre droite à recouvrir", function(){ stop(); nc = (nc + 1) % LC.length; if (LC[nc][0] === +a.value && LC[nc][1] === +b.value) nc = (nc + 1) % LC.length; ci = {a:LC[nc][0], b:LC[nc][1]}; vi.set(true); }, true);
    var demo = D.demo(k, function(){ nc = 0; ci = {a:2, b:-1}; vi.set(true); drive(0); }), ro = k.readouts(["Équation", "Coupe l'axe des x en", "La droite…"]), nt = D.note(k);
    function lire(){ v = {a:+a.value, b:+b.value}; }
    function stop(){ demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ v = {b:va(t, [[3.4, 2], [6.4, -1]]), a:va(t, [[10.1, 1], [12, -1], [14, 2]])}; a.set(Math.round(v.a * 2) / 2); b.set(Math.round(v.b * 2) / 2); }
    var TI = [[0, ["Comment rejoindre", "le pointillé ?"]],
      [3.4, [["On change "], ["b", OR], [" : elle glisse"]]],
      [6.4, [["b = −1", OR], [" : bonne hauteur"]], ["les deux droites coupent l'axe vertical en −1", "elles coupent l'axe vertical en −1"]],
      [10.1, [["On change "], ["a", BL], [" : elle pivote"]]],
      [14, [["a = 2", BL], [" : bonne pente"]], ["un pas à droite, deux vers le haut"]],
      [17.6, [["b", OR], [" fait glisser, "], ["a", BL], [" fait pivoter"]], ["la droite y = 2x − 1 recouvre le pointillé"]]];
    /* ---- gestes : la bague coulisse, le reste de la droite pivote ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null; if (!A) return; var x = A.ix(p.x), y = A.iy(p.y), db = Math.hypot(p.x - A.X(0), p.y - A.Y(v.b)), dl = Math.abs(v.a * x + v.b - y) / Math.sqrt(1 + v.a * v.a) * A.u; if (p.y > A.T - 6 && p.y < A.B + 6){ if (db < 22 || Math.abs(p.x - A.X(0)) < 13) best = "b"; else if (dl < 22 && Math.abs(x) > 0.8 || Math.hypot(p.x - G.ha[0], p.y - G.ha[1]) < 26) best = "a"; }
      if (type === "move"){ c.cv.style.cursor = best === "b" ? "ns-resize" : best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; vu = true; }
      if (drag && type !== "up"){ if (drag === "b") b.set(D.clamp(Math.round(y * 2) / 2, -5, 5)); else if (Math.abs(x) > 0.4) a.set(D.clamp(Math.round((y - v.b) / x * 2) / 2, -4, 4)); lire(); } if (type === "up") drag = null; });
    /* segment de la droite y = m x + p visible dans le cadre */
    function bouts(A, m, p){ var x0 = A.ix(A.L), x1 = A.ix(A.R), y0 = A.iy(A.B), y1 = A.iy(A.T); if (Math.abs(m) > 1e-6){ var u = (y0 - p) / m, w = (y1 - p) / m; x0 = Math.max(x0, Math.min(u, w)); x1 = Math.min(x1, Math.max(u, w)); } return [[A.X(x0), A.Y(m * x0 + p)], [A.X(x1), A.Y(m * x1 + p)], x0, x1]; }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), i, av = v.a, bv = v.b, mb = on && t > 3.4 && t < 6.4, ma = on && t > 10.1 && t < 14, cib = on || vi.value, gagne = !on && vi.value && av === ci.a && bv === ci.b;
      if (on && t < 3.4) question(ctx, W, h[1]); else if (on && !h[2]) passage(ctx, W, h[1]); else if (on) D.head(ctx, W, h[1], h[2]);
      else { var P = av === 0 ? [[nz(bv), OR]] : [[(av === 1 ? "" : av === -1 ? "−" : nz(av)) + "x", BL]].concat(bv ? [[(bv > 0 ? " + " : " − ") + nz(Math.abs(bv)), OR]] : []); D.head(ctx, W, [[gagne ? "Recouvert : y = " : "y = ", gagne ? VE : D.INK]].concat(P), [(av > 0 ? "un pas à droite, " + nz(av) + " vers le haut" : av < 0 ? "un pas à droite, " + nz(-av) + " vers le bas" : "droite horizontale") + " ; elle coupe l'axe vertical en " + nz(bv), (av ? "pente " + nz(av) : "horizontale") + ", coupe l'axe vertical en " + nz(bv)]); }
      /* ---- l'équation à deux cases ---- */
      D.card(ctx, 10, 92, W - 20, VH - 102); var ye = 126, s = mob ? 24 : 27, bw = mob ? 54 : 62, seg = [["y =", 0], ["", bw, BL, ma ? "?" : nz(av), "a"], ["x", 0], ["", bw + 16, OR, mb ? "+ ?" : (bv < 0 ? "− " : "+ ") + nz(Math.abs(bv)), "b"]], tw = 0; seg.forEach(function(z){ z[5] = z[1] || D.tw(ctx, z[0], s, 800); tw += z[5] + 10; }); var xx = (W - tw + 10) / 2;
      seg.forEach(function(z){ if (z[1]){ var act = z[4] === "a" ? ma || drag === "a" : mb || drag === "b"; D.raw(ctx, function(){ D.rr(ctx, xx, ye - 19, z[1], 38, 8); ctx.fillStyle = D.rgba(D.nt(ctx, z[2]), act ? 0.24 : 0.10); ctx.fill(); ctx.strokeStyle = D.nt(ctx, z[2]); ctx.lineWidth = act ? 2.8 : 1.6; ctx.stroke(); }); D.T(ctx, z[3], xx + z[1] / 2, ye + 1, {s:s, w:800, c:z[2]}); } else D.T(ctx, z[0], xx, ye + 1, {s:s, w:800, a:"left"}); xx += z[5] + 10; });
      /* ---- repère à la même échelle sur les deux axes ---- */
      var T = 160, B = VH - 46, u = Math.min((W - 44) / 12, (B - T) / 16), cx = W / 2, cy = (T + B) / 2, nx = (W - 44) / 2 / u, ny = (B - T) / 2 / u, A = G.A = {L:cx - nx * u, R:cx + nx * u, T:T, B:B, u:u}; A.X = function(z){ return cx + z * u; }; A.Y = function(z){ return cy - z * u; }; A.ix = function(z){ return (z - cx) / u; }; A.iy = function(z){ return (cy - z) / u; };
      D.raw(ctx, function(){ var g = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; for (i = -Math.floor(nx); i <= nx; i++) D.line(ctx, [[A.X(i), T], [A.X(i), B]], g, 1); for (i = -Math.floor(ny); i <= ny; i++) D.line(ctx, [[A.L, A.Y(i)], [A.R, A.Y(i)]], g, 1); }); D.arrow(ctx, A.L, cy, A.R + 10, cy, D.MUT, 1.6, 9);
      /* l'axe vertical est une règle graduée : la bague y coulisse */
      D.raw(ctx, function(){ var x0 = cx - 6; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.20)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; } D.rr(ctx, x0, T - 3, 12, B - T + 6, 4); ctx.fillStyle = D.lin(ctx, x0, 0, x0 + 12, 0, dk ? [[0, "#3b4f72"], [0.45, "#5d749c"], [1, "#2c3d5b"]] : [[0, "#d3dbe6"], [0.45, "#ffffff"], [1, "#bcc8d7"]]); ctx.fill(); ctx.restore(); for (i = -Math.floor(ny); i <= ny; i++) D.line(ctx, [[cx - (i % 2 ? 3 : 6), A.Y(i)], [cx + (i % 2 ? 3 : 6), A.Y(i)]], dk ? "rgba(230,240,255,.75)" : "rgba(40,60,90,.65)", 1.2); });
      var et = !mb && !(on && t < 3.4), tb = "b = " + nz(bv), lg = D.tagW(ctx, tb, 15), pl = D.clamp(av, -1.2, 1.2), ty = A.Y(bv) - (Math.abs(pl) < 1.2 ? (pl < 0 ? -1 : 1) * 17 * (1 - Math.abs(pl) / 1.2) : 0), sous = function(x, y, m){ return et && x > cx - 19 - lg - m && x < cx - 2 && Math.abs(y - ty) < 21; };
      var dr = function(x, y){ return Math.abs(av * x + bv - y) / Math.sqrt(1 + av * av) * u > 13 && (!cib || Math.abs(ci.a * x + ci.b - y) / Math.sqrt(1 + ci.a * ci.a) * u > 11); }; for (i = -8; i <= 8; i += 2){ if (!i) continue; if (Math.abs(i) < nx - 0.1 && !(mb && i === -2) && dr(i, -12 / u) && !sous(A.X(i), cy + 12, 8)) D.T(ctx, nz(i), A.X(i), cy + 12, {s:12.2, w:600, c:D.MUT}); if (Math.abs(i) <= ny - 0.3 && dr(-17 / u, i) && Math.abs(i - bv) * u > 11 && !sous(cx - 14, A.Y(i), 0)) D.T(ctx, nz(i), cx - 11, A.Y(i), {s:12.2, w:600, c:D.MUT, a:"right"}); } D.T(ctx, "x", A.R + 1, cy - 13, {s:15, w:800, c:D.MUT}); D.T(ctx, "y", cx + 17, T + 3, {s:15, w:800, c:D.MUT});
      /* droite à recouvrir */
      if (cib){ var z = bouts(A, ci.a, ci.b), cg = on && t < 3.4 ? 0.5 - 0.5 * Math.cos(t * 5.6) : 0; if (cg > 0.02) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.30 * cg; D.line(ctx, [z[0], z[1]], dk ? "#8fa9d0" : "#5f7799", 15); ctx.restore(); }); D.line(ctx, [z[0], z[1]], gagne || on && t >= 14 ? VE : cg ? D.INK : D.MUT, 3 + 2 * cg, [8, 6]); }
      /* traces du mouvement : parallèles quand b change, éventail quand a change */
      if (on){ ctx.save(); if (t > 3.4 && t < 10){ ctx.globalAlpha = 0.30 * (1 - D.u(t, 9.2, 10)); for (i = 2; i > bv + 0.1; i -= 0.5){ z = bouts(A, 1, i); D.line(ctx, [z[0], z[1]], OR, 2); } } if (t > 10.1 && t < 17.6){ ctx.globalAlpha = 0.28 * (1 - D.u(t, 16.8, 17.6)); var lo = t < 12 ? av : -1, hi = t < 12 ? 1 : Math.max(1, av); for (i = -1; i <= 2; i += 0.5) if (i >= lo - 0.01 && i <= hi + 0.01){ z = bouts(A, i, -1); D.line(ctx, [z[0], z[1]], BL, 2); } } ctx.restore(); }
      /* le pas : 1 à droite, a en hauteur, répété le long de la droite */
      var pas = on ? (t < 14.2 ? 0 : D.u(t, 14.3, 15.9)) : 1, pn = on ? 3 : 1; if (pas > 0 && Math.abs(av) > 0.01) for (i = 0; i < pn; i++){ var f = D.clamp(pas * 3 - i, 0, 1), f1 = D.clamp(f * 2, 0, 1), f2 = D.clamp(f * 2 - 1, 0, 1), X0 = A.X(i), X1 = A.X(i + 1), Y0 = A.Y(bv + av * i), Y1 = A.Y(bv + av * (i + 1)); if (f <= 0) break; D.line(ctx, [[X0, Y0], [D.lerp(X0, X1, f1), Y0]], D.MUT, 2.6); if (f2 > 0) D.arrow(ctx, X1, Y0, X1, D.lerp(Y0, Y1, f2), BL, 3.4, Math.min(10, Math.abs(Y1 - Y0) * 0.8)); if (f2 >= 1){ D.T(ctx, (av > 0 ? "+" : "−") + nz(Math.abs(av)), X1 + 8, Math.abs(av) < 1 ? Y0 + (av > 0 ? 13 : -13) : Math.abs((Y0 + Y1) / 2 - cy) < 10 ? cy - 12 : (Y0 + Y1) / 2, {s:mob ? 15 : 17, w:800, c:BL, a:"left", halo:true}); if (!i) D.T(ctx, "1", (X0 + X1) / 2 + 5, Y0 + (av > 0 ? 12 : -12), {s:14, w:800, c:D.MUT, halo:true}); } }
      /* la droite, tenue par sa bague */
      var q = bouts(A, av, bv), colD = dk ? "#dfe8f5" : "#22364f"; D.raw(ctx, function(){ if (!dk){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; D.line(ctx, [q[0], q[1]], colD, 6); ctx.restore(); } else D.line(ctx, [q[0], q[1]], colD, 6); D.line(ctx, [q[0], q[1]], dk ? "rgba(90,120,165,.9)" : "rgba(255,255,255,.35)", 1.4); });
      if (!on && av !== 0 && !cib){ var zx = -bv / av; if (Math.abs(zx) < nx - 0.2 && Math.abs(zx) * u > 14) D.disc(ctx, A.X(zx), cy, 6.5, VE); }
      var xa = D.clamp(av === 0 ? 3.6 : 3.6 / Math.sqrt(1 + av * av) * 1.25, 1.15, Math.min(q[3] - 0.5, nx - 0.6)); if (xa < 1.15) xa = q[3] - 0.4; G.ha = [A.X(xa), A.Y(av * xa + bv)]; if (!on || ma){ if (!on && !vu) D.appel(ctx, G.ha[0], G.ha[1], 9, BL, T0); D.dot(ctx, G.ha[0], G.ha[1], BL, 8); }
      if (ma){ var an = Math.atan(av), r = 4.6 * u; D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = D.nt(ctx, BL); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, A.Y(bv), r, -an - 0.30, -an - 0.10); ctx.moveTo(cx + r * Math.cos(-an + 0.10), A.Y(bv) + r * Math.sin(-an + 0.10)); ctx.arc(cx, A.Y(bv), r, -an + 0.10, -an + 0.30); ctx.stroke(); ctx.restore(); }); [[-0.30, -1], [0.30, 1]].forEach(function(g){ var e = -an + g[0], X = cx + r * Math.cos(e), Y = A.Y(bv) + r * Math.sin(e), d = e + g[1] * 1.5708; D.arrow(ctx, X - 4 * Math.cos(d), Y - 4 * Math.sin(d), X + 10 * Math.cos(d), Y + 10 * Math.sin(d), BL, 3, 10); }); }
      var yb = A.Y(bv); D.raw(ctx, function(){ var o = dk ? "#ffa84a" : "#e08a1e"; ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.rr(ctx, cx - 12, yb - 11, 24, 22, 7); ctx.fillStyle = D.lin(ctx, 0, yb - 11, 0, yb + 11, [[0, D.shade(o, 0.30)], [0.5, o], [1, D.shade(o, -0.22)]]); ctx.fill(); ctx.restore(); D.disc(ctx, cx, yb, 5.2, "#ffffff"); D.disc(ctx, cx, yb, 2.3, D.shade(o, -0.4)); });
      if (!on && !vu) D.appel(ctx, cx, yb, 13, "#e08a1e", T0 + 0.6); if (mb){ D.arrow(ctx, cx - 24, yb - 4, cx - 24, yb - 26, OR, 3, 10); D.arrow(ctx, cx - 24, yb + 4, cx - 24, yb + 26, OR, 3, 10); }
      if (et) D.tag(ctx, tb, cx - 19, ty, {s:15, a:"right", c:OR});
      D.T(ctx, "un carreau = 1", W / 2, VH - 26, {s:13.5, w:700, c:D.MUT}); V.end();
      var zt = av === 0 ? (bv === 0 ? "partout" : "jamais") : "x = " + nz(-bv / av), zA = av !== 0 && D.sg(-bv / av, 2) === " ≈ "; ro.set(0, mb || ma ? "…" : "y = " + eqn(av, bv)); ro.set(1, mb || ma ? "…" : zA ? "x ≈ " + nz(-bv / av) : zt); ro.set(2, ma ? "pivote" : av > 0 ? "monte (fonction croissante)" : av < 0 ? "descend (fonction décroissante)" : "est horizontale (fonction constante)");
      nt(on ? (t < 3.4 ? "La droite pleine est y = x + 2. Le pointillé est une autre droite." : t < 10.1 ? "b est l'ordonnée à l'origine : la hauteur de la bague sur l'axe vertical. L'inclinaison ne change pas." : "a est la pente : de combien la droite monte pour un pas à droite. La bague ne bouge plus.") : gagne ? "La droite y = " + eqn(av, bv) + " recouvre le pointillé : mêmes a et b, même droite." : cib ? (bv === ci.b ? "La bague est à la bonne hauteur. Change a pour faire pivoter la droite." : av === ci.a ? "Les deux droites sont parallèles : même pente. Change b pour faire glisser la droite." : "Commence par b : place la bague là où le pointillé coupe l'axe vertical.") : "f(x) = " + eqn(av, bv) + " : f(0) = " + nz(bv) + " et f(1) = " + nz(av + bv) + ".", gagne ? "ok" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); }); k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else lire(); render(); }).play();
  }
});
})();
/* </v8 m3-c03-ab> */
/* <v8 m3-c03-pente> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : Δx en orange, Δy en vert, leur rapport a en bleu ; le triangle grandit, glisse, se retourne, le rapport ne bouge pas */
var M = D.M, H = 620, nz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m3-c03-pente", ch:"c03", tag:"Taux de variation", titre:"Le triangle de pente ne change pas de rapport",
  resume:"Prends deux points sur une droite, près ou loin l'un de l'autre : Δy ÷ Δx vaut toujours a.",
  but:"Glisse P₂ pour agrandir le triangle, P₁ pour le déplacer le long de la droite. Δx et Δy changent, mais le rapport Δy ÷ Δx reste le même.",
  aRetenir:"Sur une droite, a = Δy ÷ Δx = (y₂ − y₁) ÷ (x₂ − x₁), quels que soient les deux points choisis. Ce nombre a est la pente de la droite, son coefficient directeur : quand x augmente de 1, y varie de a.",
  piege:"On divise la variation de y par la variation de x, pas l'inverse : Δx ÷ Δy est une erreur très fréquente.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {dt:0.05}, drag = null, vu = false, wake = 3, win = null, v = {};
    var a = k.slider("a (pente)", -2, 2, 0.5, 1.5, "", stop), b = k.slider("b", -3, 3, 0.5, -1, "", stop), x1 = k.slider("Point 1 : x₁", -2, 2, 0.5, -2, "", stop), dx = k.slider("Largeur Δx", -4, 4, 0.5, 3, "", stop);
    var demo = D.demo(k, function(){ a.set(1.5); b.set(-1); drive(0); }), ro = k.readouts(["Δx = x₂ − x₁", "Δy = y₂ − y₁", "Δy ÷ Δx", "Piège : Δx ÷ Δy"]), nt = D.note(k);
    function lire(){ v = {a:+a.value, b:+b.value, x1:+x1.value, dx:+dx.value, px:1, py:1, al:1, q:1, n:0}; }
    function stop(){ demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var e = function(p, q){ return D.ease(D.u(t, p, q)); };
      v = {a:1.5, b:-1, x1:va(t, [[12.3, -2], [14.4, 1]]), dx:va(t, [[8.5, 2], [10.6, 4], [12.3, 4], [14.4, 2]]), px:e(0.7, 1.7), py:e(1.8, 2.8), al:1, q:1, n:0};
      if (t >= 15.4 && t < 21.4){ v.x1 = 2; v.dx = -2; v.px = e(15.7, 16.5); v.py = e(16.6, 17.4); }
      if (t >= 21.4){ var z = (t - 21.7) / 0.72, i = D.clamp(Math.floor(z), 0, 4), f = D.clamp(z - i, 0, 1); v.x1 = -2 + i; v.dx = 1; v.n = i; v.px = D.ease(f / 0.42); v.py = D.ease((f - 0.42) / 0.42); v.al = 1 - D.ease(D.u(t, 26.6, 27)); }
      x1.set(D.clamp(Math.round(v.x1 * 2) / 2, -2, 2)); dx.set(Math.round(v.dx * 2) / 2); }
    var TI = [[0, "Grand triangle, grande pente ?"],
      /* un titre qui donne un résultat n'arrive qu'une fois les flèches posées */
      [3, [["On avance de 2", "OR"], [", "], ["on monte de 3", "VE"]], ["3 ÷ 2 = 1,5 : c'est la pente"]],
      [8.3, [["Le triangle grandit : "], ["encore 1,5", "BL"]]],
      [12.2, [["On le déplace : "], ["toujours 1,5", "BL"]]],
      [15.4, "Et si on recule ?"],
      [17.5, [["On recule de 2", "OR"], [", "], ["on descend de 3", "VE"]], ["−3 ÷ (−2) = 1,5"]],
      [21.4, [["Un pas de 1, on monte de "], ["1,5", "BL"]], ["grand ou petit triangle, même pente"]]];
    /* ---- gestes : P1 déplace le triangle, P2 l'agrandit ; le pointeur est ramené sur la droite ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 30; if (!A) return;
      (G.h || []).forEach(function(h){ var d = Math.hypot(p.x - h[1], p.y - h[2]); if (d < bd){ bd = d; best = h[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; vu = true; }
      if (type === "drag" && drag){ var x = (A.ix(p.x) + v.a * (A.iy(p.y) - v.b)) / (1 + v.a * v.a), m = Math.round(2 * (drag === "1" ? x : x - v.x1)) / 2; if (drag === "1") x1.set(D.clamp(m, -2, 2)); else dx.set(D.clamp(m, -4, 4)); lire(); }
      if (type === "up"){ drag = null; wake = 2; } render(); });
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, r = function(z, n){ return Math.round(z * n) / n; }, f = function(x){ return v.a * x + v.b; };
      var DX = on ? r(v.dx, 10) : v.dx, DY = r(v.a * DX, 100), nul = Math.abs(v.dx) < 1e-6, X2 = v.x1 + v.dx, Y1 = f(v.x1), Y2 = f(X2), su = on && t < 21.4 && (v.px < 1 || v.py < 1);
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (nul) M.head(ctx, W, [["Δ*x* = 0", "RO"], [" : pas de triangle"]], "les deux points sont confondus"); else M.head(ctx, W, [["La pente vaut "], [nz(v.a), "BL"]], ["tu " + (DX > 0 ? "avances" : "recules") + " de " + nz(Math.abs(DX)) + (DY ? " et tu " + (DY > 0 ? "montes" : "descends") + " de " + nz(Math.abs(DY)) : " et tu restes à la même hauteur"), (DX > 0 ? "tu avances" : "tu recules") + ", même hauteur"]);
      /* l'égalité : a = Δy/Δx = nombres = a ; places fixes pendant la démo, pour que rien ne tremble */
      var s = mob ? 33 : 40, ye = 122, E1 = [["*a*", "BL"], " = ", {f:[["Δ*y*", "VE"], ["Δ*x*", "OR"]]}, " = "], F = {f:[[su && v.py < 1 ? "?" : nz(DY), "VE"], [su && v.px < 1 ? "?" : nz(DX), "OR"]]}, E3 = [" = ", [nz(v.a), "BL"]];
      if (nul) M.eq(ctx, [["*a*", "BL"], " = ", {f:[["Δ*y*", "VE"], ["Δ*x*", "OR"]]}, "  ", ["on ne divise pas par 0", "RO"]], W / 2, ye, {s:s * 0.8, mx:W - 40});
      else { var w1 = M.eqb(ctx, E1, s).w, w2 = Math.max(M.eqb(ctx, F, s).w, on ? M.eqb(ctx, {f:[t >= 8.3 && t < 15.4 ? "3,15" : "−3", "2"]}, s).w : 0), w3 = M.eqb(ctx, E3, s).w, x0 = (W - w1 - w2 - w3) / 2; M.eq(ctx, E1, x0, ye, {s:s, a:"left"}); M.eq(ctx, F, x0 + w1 + w2 / 2, ye, {s:s}); M.eq(ctx, su ? [" = ", ["?", "GR"]] : E3, x0 + w1 + w2, ye, {s:s, a:"left"}); }
      /* repère à la même échelle sur les deux axes ; il recule ou glisse si le triangle est grand */
      var T = 188, B = H - 60, L = 24, R = W - 30, n0 = Math.min(0, Y1, Y2) - 1, n1 = Math.max(0, Y1, Y2) + 1, hi = Math.max(4.7, n1), lo = Math.min(-4.9, n0); if (hi > 4.7) lo = Math.min(n0, hi - 9.6); else if (lo < -4.9) hi = Math.max(n1, lo + 9.6);
      var U = Math.min((B - T) / (hi - lo), (R - L) / 8.6), hx = (R - L) / U / 2, lb = (on ? mob ? 84 : 92 : mob ? 105 : 110) / U, xm = on ? Math.max(0, 3 + lb - hx) : v.dx >= 0 ? Math.max(0, X2 + lb - hx) : Math.min(0, X2 - lb + hx), g = [U, (hi + lo) / 2, xm];
      /* la fenêtre reste figée pendant qu'on glisse un point, puis se recale en douceur */
      if (!win || on) win = g; else if (!drag) win = win.map(function(z, i){ var d = (g[i] - z) * Math.min(1, G.dt * 9); return Math.abs(d) < 0.001 ? g[i] : z + d; }); U = win[0]; xm = win[2]; hx = (R - L) / U / 2; var ym = win[1], hy = (B - T) / U / 2;
      var px = function(x){ return (L + R) / 2 + (x - xm) * U; }, py = function(y){ return (T + B) / 2 - (y - ym) * U; }, no = Math.sqrt(1 + v.a * v.a), up = v.a * v.dx >= 0 ? 1 : -1, ox = -v.a / no * up * (on ? 22 : 27), oy = -1 / no * up * 21, sg = v.dx < 0 ? -1 : 1, x0p = px(v.x1), y0p = py(Y1), x1p = px(X2), y1p = py(Y2), mar = on && t >= 21.4, ls = (mob ? 18 : 20) - (mar ? 2 : 0), dr = mar ? mob ? 7 : 11 : 13;
      var tx = mar ? "1" : "Δ*x* = " + nz(DX), ty = mar ? "1,5" : "Δ*y* = " + nz(DY), wx = M.w(ctx, tx, ls), wy = M.w(ctx, ty, ls), cx = sg > 0 ? Math.max((x0p + x1p) / 2, x0p + wx / 2 + 7) : Math.min((x0p + x1p) / 2, x0p - wx / 2 - 7), mh = function(y){ return Math.abs(y + 13 - py(0)) < 12; }, cy = y0p + (mar ? 13 : up > 0 ? 19 : -18), ex = x1p + sg * dr, ey = mar ? y0p - 13 : Math.abs(DY) < 0.4 ? y1p - 20 : (y0p + y1p) / 2;
      /* une étiquette qui tomberait sur un axe glisse le long de son côté ; P₁ et P₂ cherchent une place libre autour du point */
      var aX = px(0), aY = py(0), dX = wx / 2 + 6, coup = function(p, w){ return p[0] - w < aX + 2 && p[0] + w > aX - 2 || p[1] - 10 < aY + 2 && p[1] + 10 > aY - 2; }; if (mar && mh(y0p)){ cx += U * 0.2; cy = y0p - 12; } else if (!mar && Math.abs(cx - aX) < dX) cx = aX + (cx <= aX + 0.5 ? -dX : dX); if (!mar && Math.abs(cy - aY) < 14) cy = aY + (cy > y0p ? 15 : -14); if (!mar && Math.abs(ey - aY) < 14) ey = aY + (ey <= aY ? -14 : 14);
      var fy = sg > 0 ? ex - 3 < aX && ex + wy + 3 > aX : ex + 3 > aX && ex - wy - 3 < aX, fx = Math.abs(cy - aY) < 10; function place(qx, qy){ var d0 = [qx + ox, qy + oy], i, g, p, best = d0, bs = 1e9, n; if (on || !coup(d0, 13)) return d0; for (i = 0; i < 16; i++){ g = Math.atan2(oy, ox) + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * Math.PI / 8; p = [qx + 26 * Math.cos(g), qy + 24 * Math.sin(g)]; n = i * 0.1 + (coup(p, 13) ? 5 : 0) + (Math.abs(v.a * (p[0] - px(0)) + (p[1] - py(v.b))) / no < 14 ? 6 : 0) + (Math.abs(p[0] - cx) < wx / 2 + 12 && Math.abs(p[1] - cy) < 20 ? 6 : 0) + (p[0] + 14 > Math.min(x0p, x1p) && p[0] - 14 < Math.max(x0p, x1p) && Math.abs(p[1] - y0p) < 12 ? 6 : 0) + (Math.abs(p[0] - x1p) < 15 && p[1] + 10 > Math.min(y0p, y1p) && p[1] - 10 < Math.max(y0p, y1p) ? 6 : 0) + (p[0] < L + 14 || p[0] > R - 14 || p[1] < T + 10 || p[1] > B - 10 ? 4 : 0); if (n < bs){ bs = n; best = p; } } return best; } var L1 = place(x0p, y0p), L2 = place(x1p, y1p);
      /* graduations : un nombre sur deux, et jamais sous une étiquette ni sur la droite */
      var BO = [[cx - wx / 2, cy - 12, cx + wx / 2, cy + 12], sg > 0 ? [ex, ey - 12, ex + wy, ey + 12] : [ex - wy, ey - 12, ex, ey + 12], [L1[0] - 16, L1[1] - 13, L1[0] + 16, L1[1] + 13], [L2[0] - 16, L2[1] - 13, L2[0] + 16, L2[1] + 13], [Math.min(x0p, x1p) - 8, y0p - 5, Math.max(x0p, x1p) + 8, y0p + 5], [x1p - 5, Math.min(y0p, y1p) - 8, x1p + 5, Math.max(y0p, y1p) + 8]]; if (mar) for (var j = 0; j < v.n; j++) BO.push([px(-2 + j), py(f(-2 + j)) - 26, px(j), py(f(-2 + j)) + 25]);
      var lab = function(i, x, y, w){ if (!i || i % 2) return null; var d = Math.abs(v.a * (x - px(0)) + (y - py(v.b))) / no; if (d < 13) return null; return BO.some(function(q){ return x + w > q[0] && x - w < q[2] && y + 9 > q[1] && y - 9 < q[3]; }) ? null : D.fx(i, 0); }, gr = [], gy = [], i;
      for (i = Math.ceil(xm - hx); i <= xm + hx; i++) gr.push([i, lab(i, px(i), py(0) + 15, 9)]); for (i = Math.ceil(ym - hy); i <= ym + hy; i++) gy.push([i, lab(i, px(0) - 16, py(i), 9)]);
      var A = G.A = M.axes(ctx, {L:L, R:R, T:T, B:B, x0:xm - hx, x1:xm + hx, y0:ym - hy, y1:ym + hy, quad:true, xt:gr, yt:gy, nx:"*x*", ny:"*y*"}), q = on ? v.q : 1;
      M.courbe(ctx, f, A, A.ix(L), D.lerp(A.ix(L), A.ix(R), q), "BL", 3);
      /* triangle : Δx à plat, puis Δy, et les marches déjà montées */
      
      ctx.save(); ctx.globalAlpha *= on ? Math.min(v.al, t < 21.4 ? 1 : D.u(t, 21.4, 21.7)) : 1;
      for (i = 0; i < v.n; i++){ M.line(ctx, [[A.X(-2 + i), A.Y(f(-2 + i))], [A.X(-1 + i), A.Y(f(-2 + i))]], "OR", 2.6); M.line(ctx, [[A.X(-1 + i), A.Y(f(-2 + i))], [A.X(-1 + i), A.Y(f(-1 + i))]], "VE", 2.6); M.pt(ctx, A.X(-2 + i), A.Y(f(-2 + i)), "EN", 4.5); var m1 = mh(A.Y(f(-2 + i))); M.T(ctx, "1", A.X(-1.5 + i) + (m1 ? U * 0.2 : 0), A.Y(f(-2 + i)) + (m1 ? -12 : 13), {s:ls, c:"OR", a:"center"}); M.T(ctx, "1,5", A.X(-1 + i) + dr, A.Y(f(-2 + i)) - 13, {s:ls, c:"VE"}); }
      if (!nul){ if (v.px > 0 && !on || v.py >= 1) M.zone(ctx, function(x){ x.moveTo(x0p, y0p); x.lineTo(x1p, y0p); x.lineTo(x1p, y1p); x.closePath(); }, "BL", 0.08);
        if (!mar && v.py > 0 && Math.abs(DY) > 0.4 && Math.abs(v.dx) > 0.4) M.line(ctx, [[x1p - sg * 10, y0p], [x1p - sg * 10, y0p + (y1p < y0p ? -10 : 10)], [x1p, y0p + (y1p < y0p ? -10 : 10)]], "GR", 1.2);
        if (v.px > 0) M.fl(ctx, x0p, y0p, D.lerp(x0p, x1p, v.px), y0p, "OR", 3.2, 12); if (v.py > 0 && Math.abs(y1p - y0p) > 1) M.fl(ctx, x1p, y0p, x1p, D.lerp(y0p, y1p, v.py), "VE", 3.2, 12);
        if (v.px >= 1) M.T(ctx, tx, cx, cy, {s:ls, c:"OR", a:"center", fond:!mar && fx}); if (v.py >= 1) M.T(ctx, ty, ex, ey, {s:ls, c:"VE", a:sg > 0 ? "left" : "right", fond:!mar && fy}); }
      { G.h = on ? [["1", x0p, y0p], ["2", x1p, y1p]] : [["1", x0p, y0p], ["2", x1p, y1p]]; if (t < 21.4 || !on){ if (nul) M.T(ctx, "*P*_{1} = *P*_{2}", x0p + ox * 1.6, y0p + oy * 1.3, {s:19, a:"center", fond:1}); else { M.T(ctx, "*P*_{1}", L1[0], L1[1], {s:19, a:"center"}); M.T(ctx, "*P*_{2}", L2[0], L2[1], {s:19, a:"center"}); } }
        if (on){ M.pt(ctx, x0p, y0p, "EN", 6); if (t < 21.4 || v.py >= 1) M.pt(ctx, x1p, y1p, "EN", 6); } else { M.poi(ctx, x0p, y0p, "EN", 8); M.poi(ctx, x1p, y1p, "EN", 8, vu ? null : T0); } }
      ctx.restore();
      M.leg(ctx, W, H - 22, [["Δ*x* : avancée", "OR"], ["Δ*y* : montée", "VE"], ["*a* : pente", "BL"]], mob ? 15.5 : 17); V.end();
      /* cases */
      var P = function(z){ return z < 0 ? "(" + nz(z) + ")" : nz(z); }, sx = r(v.x1, 10), sy = r(v.a * sx + v.b, 100), iv = DY ? DX / DY : 0; ro.set(0, su && v.px < 1 ? "?" : nz(r(sx + DX, 100)) + " − " + P(sx) + " = " + nz(DX)); ro.set(1, su ? "?" : nz(r(sy + DY, 100)) + " − " + P(sy) + " = " + nz(DY)); ro.set(2, su ? "?" : nul ? "impossible" : nz(v.a)); ro.set(3, su ? "?" : nul || !DY ? "impossible" : (Math.abs(iv - +iv.toFixed(2)) < 1e-9 ? "" : "≈ ") + nz(iv) + (Math.abs(iv - v.a) < 1e-9 ? ", comme a : hasard" : " : ce n'est pas a"));
      nt(nul ? "Δx = 0 : les deux points sont confondus, on ne peut pas diviser par 0." : on ? "La droite est y = 1,5x − 1. Le triangle change, le rapport Δy ÷ Δx reste 1,5." : !v.a ? "a = 0 : la droite est horizontale, y ne varie pas." : "Δy ÷ Δx = " + P(DY) + " ÷ " + P(DX) + " = " + nz(v.a) + " = a, quelle que soit la taille du triangle.", nul ? "warn" : ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); wake = 2; render(); });
    k.loop(function(){ var dt = tick(); G.dt = dt; T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else if ((wake -= dt) > 0 || !vu || drag) render(); }).play();
  }
});
})();
/* </v8 m3-c03-pente> */
/* <v8 m3-c03-deuxpoints> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : l'escalier de A à B donne la montée par pas (a), puis la hauteur sur l'axe vertical (b) */
var M = D.M, H = 620;
SFA.sim({
  id:"m3-c03-deuxpoints", ch:"c03", tag:"À la souris", titre:"Deux points, une droite : trouve l'équation",
  resume:"Un escalier de A à B donne la pente a ; l'endroit où la droite coupe l'axe vertical donne b.",
  but:"Attrape A ou B (ils se calent sur la grille) : l'escalier, les deux calculs et l'équation y = ax + b suivent. Essaie une droite qui descend, puis une droite verticale.",
  aRetenir:"Étape 1 : a = (y_B − y_A) ÷ (x_B − x_A), la montée pour un pas vers la droite. Étape 2 : b = y_A − a × x_A, la hauteur de la droite en x = 0. Contrôle : les coordonnées de B doivent vérifier l'équation.",
  piege:"Garde le même ordre en haut et en bas : (y_B − y_A) avec (x_B − x_A). Si x_A = x_B, la droite est verticale : ce n'est la représentation graphique d'aucune fonction (pas de pente).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 22.4, T0 = 0, G = {}, sel = null, wake = 5, A = {x:-2, y:-3}, B = {x:1, y:3};
    function pose(a, b, p, q){ return function(){ demo.stop(); A.x = a; A.y = b; B.x = p; B.y = q; wake = 3; render(); }; }
    k.button("Pente 1", pose(-2, -1, 2, 3)); k.button("Droite qui descend", pose(-3, 4, 3, -2)); k.button("Pente non entière", pose(-4, -2, 2, 1)); k.button("Verticale (piège)", pose(2, -3, 2, 4));
    var demo = D.demo(k, function(){ depart(); }), ro = k.readouts(["Pente a", "Ordonnée à l'origine b", "Équation"]), nt = D.note(k);
    function depart(){ A.x = -2; A.y = -3; B.x = 1; B.y = 3; }
    var TI = [[0, [["Quelle droite passe par "], ["A"], [" et "], ["B"], [" ?"]]],
      [3.4, "On monte de A à B en escalier"],
      [7.4, [["Un pas à droite : "], ["2 vers le haut", "BL"]], ["6 de montée en 3 pas, donc la pente *a* vaut 2", "6 de montée en 3 pas : *a* = 2"]],
      [12.4, [["Elle coupe l'axe vertical "], ["en 1", "OR"]], ["sa hauteur en *x* = 0, c'est le nombre *b*", "hauteur en *x* = 0 : c'est *b*"]],
      [17, [["C'est la droite "], ["*y* = 2*x* + 1", "RO"]], ["deux points suffisent : on trouve *a*, puis *b*", "deux points suffisent : *a*, puis *b*"]]];
    function gcd(p, q){ p = Math.abs(p); q = Math.abs(q); while (q){ var t = p % q; p = q; q = t; } return p || 1; }
    function fr(n, d){ if (d < 0){ n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
    function tx(q){ return D.fx(q[0], 0) + (q[1] === 1 ? "" : "/" + q[1]); }
    function par(v){ return v < 0 ? "(" + D.fx(v, 0) + ")" : D.fx(v, 0); }
    /* morceau de formule pour un nombre positif ou nul [n, d] */
    function nb(q, col){ var n = D.fx(Math.abs(q[0]), 0); return q[1] === 1 ? [n, col] : {f:[n, "" + q[1]], c:col}; }
    function sig(q){ return q[0] < 0 ? "−" : ""; }
    c.pointer(function(type, q){ var p = V.pt(q), a = G.a; if (!a) return; var dA = Math.hypot(p.x - a.X(A.x), p.y - a.Y(A.y)), dB = Math.hypot(p.x - a.X(B.x), p.y - a.Y(B.y)), n = Math.min(dA, dB) < 30 ? (dA <= dB ? A : B) : null; wake = 5;
      if (type === "move"){ c.cv.style.cursor = n ? "grab" : "default"; return; } if (type === "down" && n){ demo.stop(); sel = n; }
      if (type === "drag" && sel){ sel.x = D.clamp(Math.round(a.ix(p.x)), -6, 6); sel.y = D.clamp(Math.round(a.iy(p.y)), -6, 6); } if (type === "up") sel = null; render(); });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dx = B.x - A.x, dy = B.y - A.y, conf = !dx && !dy, vert = !dx, a = vert ? null : fr(dy, dx), b = vert ? null : fr(A.y * dx - dy * A.x, dx), va = vert ? 0 : dy / dx, vb = vert ? 0 : A.y - va * A.x, ka = !on || t >= 7.4, kb = !on || t >= 12.4, kf = !on || t >= 17;
      M.page(ctx, W, H); var E = [["*y* = ", "EN"]];
      if (!vert){ if (!ka) E.push(["? ", "BL"], ["*x*", "EN"]); else if (a[0]){ if (a[0] < 0) E.push(["−", "BL"]); if (a[1] !== 1 || Math.abs(a[0]) !== 1) E.push(nb(a, "BL")); E.push(["*x*", "EN"]); }
        if (!kb) E.push([" + ", "EN"], ["?", "OR"]); else if (b[0] || !a[0]){ if (a[0]) E.push([b[0] < 0 ? " − " : " + ", "EN"]); else if (b[0] < 0) E.push(["−", "OR"]); E.push(nb(b, "OR")); } }
      var pl = vert ? "x = " + D.fx(A.x, 0) : "y = " + (a[0] ? (Math.abs(a[0]) === 1 && a[1] === 1 ? sig(a) : a[1] === 1 ? tx(a) : "(" + tx(a) + ")") + "x" : "") + (b[0] || !a[0] ? (a[0] ? (b[0] < 0 ? " − " : " + ") + tx([Math.abs(b[0]), b[1]]) : tx(b)) : "");
      if (on) M.head(ctx, W, h[1], h[2], t < 0.05 ? 1 : D.u(t, h[0], h[0] + 0.25) * 0.9 + 0.1);
      else if (conf) M.head(ctx, W, "A et B sont au même endroit", ["une infinité de droites passent par ce point", "écarte un des deux points"]);
      else if (vert) M.head(ctx, W, [["Droite verticale : "], ["pas de pente", "RO"]], ["0 pas vers la droite : on ne peut pas diviser par 0", "0 pas à droite : division par 0"]);
      else { var n = Math.abs(dx), up = dx > 0 ? dy : -dy, s1 = n > 1 ? " pas" : " pas"; M.head(ctx, W, up === 0 ? "La droite est horizontale" : [["Un pas à droite : "], [tx([Math.abs(a[0]), a[1]]) + (up > 0 ? " vers le haut" : " vers le bas"), "BL"]], up === 0 ? "aucune montée : la pente *a* vaut 0" : [D.fx(Math.abs(up), 0) + (up > 0 ? " de montée" : " de descente") + " en " + n + s1 + ", donc *a* = " + tx(a), "*a* = " + tx(a)]); }
      /* l'équation, puis les deux calculs */
      if (vert) M.eq(ctx, conf ? [["?", "GR"]] : [["*x* = " + D.fx(A.x, 0), "RO"]], W / 2, 110, {s:mob ? 36 : 42}); else M.eq(ctx, E, W / 2, 110, {s:mob ? 36 : 42, mx:W - 40});
      if (kf && on){ var bw = M.eqb(ctx, E, mob ? 36 : 42).w / 2 + 14, za = D.u(t, 17, 17.5); ctx.save(); ctx.globalAlpha *= za; M.line(ctx, [[W / 2 - bw, 139], [W / 2 + bw, 139]], "RO", 2.4); ctx.restore(); }
      var s = mob ? 18.5 : 22, y1 = 505, y2 = 546; if (!vert && ka){ var l1 = [["*a*", "BL"], [" = "]]; if (!mob) l1.push({f:["*y*_{B} − *y*_{A}", "*x*_{B} − *x*_{A}"]}, [" = "]); l1.push({f:[D.fx(B.y, 0) + " − " + par(A.y), D.fx(B.x, 0) + " − " + par(A.x)]}, [" = "], {f:[D.fx(dy, 0), D.fx(dx, 0)]}, [" = "], [sig(a), "BL"], nb(a, "BL")); M.eq(ctx, l1, W / 2, y1, {s:s, mx:W - 30}); }
      if (!vert && !ka){ var zz = Math.floor(D.clamp((t - 3.7) / 1.1, 0, 3) + 0.001); M.eq(ctx, [["*a*", "BL"], [" = "], {f:["montée", "pas à droite"]}, [" = "], {f:zz ? ["" + 2 * zz, "" + zz] : ["?", "?"]}], W / 2, y1, {s:s, mx:W - 30}); }
      if (!vert && !kb) M.eq(ctx, [["*b*", "OR"], [" = hauteur en *x* = 0 : ?"]], W / 2, y2, {s:s, mx:W - 30});
      if (!vert && kb){ var l2 = [["*b*", "OR"], [" = "]]; if (!mob) l2.push(["*y*_{A} − *a* × *x*_{A} = "]); l2.push([D.fx(A.y, 0) + " − "], a[0] < 0 || a[1] !== 1 ? {p:[[sig(a), "BL"], nb(a, "BL")]} : nb(a, "BL"), [" × " + par(A.x) + " = "], [sig(b), "OR"], nb(b, "OR")); M.eq(ctx, l2, W / 2, y2 + (a[1] !== 1 || b[1] !== 1 ? 4 : 0), {s:s, mx:W - 30}); }
      if (vert && !conf) M.eq(ctx, [["*a*", "BL"], [" = "], {f:["*y*_{B} − *y*_{A}", "*x*_{B} − *x*_{A}"]}, [" = "], {f:[D.fx(dy, 0), ["0", "RO"]]}, ["  : impossible", "RO"]], W / 2, y1, {s:s, mx:W - 30});
      /* le repère : grille carrée, plus large que haute si la place le permet */
      var T = 158, Bo = 470, U = Math.min((Bo - T) / 12.4, (W - 56) / 12.2), xr = Math.max(6.1, Math.min(9.4, Math.floor((W - 64) / 2 / U) + 0.3)), N = []; for (var i = -Math.floor(xr); i <= xr; i++) N.push([i, i % 2 || !i ? null : D.fx(i, 0)]);
      var LB = [[A, "A", B], [B, "B", A]].map(function(o){ var X = W / 2 + o[0].x * U, Y = T + (6.2 - o[0].y) * U, s2 = mob ? 16 : 18, t2 = o[1] + " (" + D.fx(o[0].x, 0) + " ; " + D.fx(o[0].y, 0) + ")", w2 = M.w(ctx, t2, s2, "b"), dr = vert ? X + 16 + w2 < W - 6 : o[0].x > o[2].x, d = (va >= 0 ? -1 : 1) * (dr ? -1 : 1), e = Math.max(0, 14 - 9 * Math.abs(va)), x = dr ? X + 14 : X - 14 - w2, y = vert ? Y : Y + d * e;
        if (dr && x + w2 > W - 6){ x = X - 14 - w2; y = Y - d * Math.max(e, 8); } if (x < 6){ x = 6; y = Y + (dr ? -d : d) * 21; } if (y < T - 2) y = Y + 20; if (y > T + 12.4 * U + 2) y = Y - 20; return {n:o[1], t:t2, s:s2, X:X, Y:Y, x:x, y:y, w:w2}; });
      function libre(x, y, w){ return LB.every(function(l){ return x + w < l.x - 2 || x - w > l.x + l.w + 2 || Math.abs(y - l.y) > 15; }); }
      N = N.map(function(n){ return [n[0], n[1] && libre(W / 2 + n[0] * U, T + 6.2 * U + 15, 9) ? n[1] : null]; }); var yt = []; for (i = -6; i <= 6; i++) yt.push([i, i % 2 || !i || (kb && !vert && Math.abs(i - vb) < 0.9) || (on && i === -2) || !libre(W / 2 - 15, T + (6.2 - i) * U, 9) ? null : D.fx(i, 0)]);
      var P = G.a = M.axes(ctx, {L:W / 2 - xr * U, R:W / 2 + xr * U, T:T, B:T + 12.4 * U, x0:-xr, x1:xr, y0:-6.2, y1:6.2, quad:true, xt:N, yt:yt, s:mob ? 13 : 14, nx:"*x*", ny:"*y*"});
      var clip = function(fn){ ctx.save(); ctx.beginPath(); ctx.rect(P.L, P.T - 2, P.R - P.L, P.B - P.T + 4); ctx.clip(); fn(); ctx.restore(); };
      /* la droite : au départ elle cherche, en pivotant autour de A */
      var se = on && t < 3.4; if (!conf) clip(function(){ if (vert) M.line(ctx, [[P.X(A.x), P.T], [P.X(A.x), P.B]], "RO", 3); else { var an = Math.atan(va) + (se ? 0.62 * Math.cos(t * 2.35) * (1 - D.ease(D.u(t, 1.9, 3.1))) : 0), q = [P.X(A.x), P.Y(A.y)], ca = Math.cos(an) * 900, sa = Math.sin(an) * 900; if (se && t < 3.1) M.line(ctx, [[q[0] - ca, q[1] + sa], [q[0] + ca, q[1] - sa]], "GR", 2, [8, 6]); else M.line(ctx, [[q[0] - ca, q[1] + sa], [q[0] + ca, q[1] - sa]], "EN", 3); } });
      /* l'escalier du point de gauche au point de droite : un pas, puis la montée */
      if (!vert){ var g = dx > 0 ? A : B, n2 = Math.abs(dx), z = on ? D.clamp((t - 3.7) / 1.1, 0, n2) : n2; for (i = 0; i < n2 && z > i; i++){ var u = Math.min(1, (z - i) * 2), w = D.clamp((z - i) * 2 - 1, 0, 1), X0 = P.X(g.x + i), X1 = P.X(g.x + i + 1), Y0 = P.Y(g.y + va * i), Y1 = P.Y(g.y + va * (i + 1)); M.line(ctx, [[X0, Y0], [D.lerp(X0, X1, u), Y0]], "GR", 2); if (w > 0 && va) M.fl(ctx, X1, Y0, X1, D.lerp(Y0, Y1, w), "BL", 2.8, Math.min(9, Math.abs(Y1 - Y0) * 0.6));
            if (w >= 1 && va && (on || (i === 0 && (n2 > 1 || Math.abs(va) >= 1.5)))){ var ym = on ? (Y0 + Y1) / 2 : Y0 + (va > 0 ? 5 : -5); if (Math.abs(ym - P.ay) < 12) ym = P.ay + (on || va < 0 ? -13 : 14); var la = (on ? "+" : "*a* = ") + (on ? D.nz(Math.abs(va), 2) : tx(a)), xa = X1 + (on ? 5 : 9); if (!on && xa < P.ax + 4 && xa + M.w(ctx, la, 18) > P.ax - 26) continue; M.T(ctx, (on ? "+" : "*a* = ") + (on ? D.nz(Math.abs(va), 2) : tx(a)), X1 + (on ? 5 : 9), ym + (on && i === n2 - 1 ? 6 : 0), {s:on ? 16 : 18, c:"BL"}); } } }
      /* b : hauteur sur l'axe vertical */
      if (!vert && kb && Math.abs(vb) <= 6.2){ var q = [P.X(0), P.Y(vb)], ab = on ? D.u(t, 12.4, 12.9) : 1, le = va > 0 || (va === 0); ctx.save(); ctx.globalAlpha *= ab; if (vb) M.line(ctx, [[q[0], P.Y(0)], q], "OR", 4); M.pt(ctx, q[0], q[1], "OR", 6.5); if (on && t < 17) M.cercle(ctx, q[0], q[1], 10 + 3 * Math.abs(Math.sin(t * 3)), "OR", 1.6); M.T(ctx, "*b* = " + tx(b), q[0] + (le && va ? -16 : 14), q[1] - (va === 0 ? 16 : Math.abs(vb) < 0.45 ? 17 : 7), {s:mob ? 17 : 19, c:"OR", a:le && va ? "right" : "left"}); ctx.restore(); }
      /* les deux points, à attraper */
      LB.forEach(function(l){ if (!on) M.poi(ctx, l.X, l.Y, "EN", 8, l.n === "B" ? T0 : null); else M.pt(ctx, l.X, l.Y, "EN", 7); M.T(ctx, l.t, l.x, l.y, {s:l.s, st:"b"}); });
      M.leg(ctx, W, mob ? H - 28 : H - 24, [["*a* : montée pour un pas à droite", "BL"], ["*b* : hauteur en *x* = 0", "OR"]], mob ? 14.5 : 16); V.end();
      ro.set(0, conf ? "—" : vert ? "n'existe pas" : ka ? tx(a) : "?"); ro.set(1, vert ? "—" : kb ? tx(b) : "?"); ro.set(2, conf ? "—" : vert ? pl : kf ? pl : "?");
      nt(conf ? "Deux points distincts sont nécessaires : écarte A ou B." : vert ? "A et B ont la même abscisse : la droite est verticale, ce n'est pas la représentation d'une fonction." : on && !kf ? "Attrape A ou B quand tu veux : la démo s'arrête et tout se recalcule." : "Contrôle avec B : " + (a[0] ? (a[1] === 1 ? tx(a) : "(" + tx(a) + ")") + " × " + par(B.x) + (b[0] ? (b[0] < 0 ? " − " : " + ") + tx([Math.abs(b[0]), b[1]]) : "") + " = " + D.fx(B.y, 0) : "y = " + D.fx(B.y, 0)) + ", c'est bien son ordonnée.", conf || vert ? "warn" : ""); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; render(); } else if ((wake -= dt) > 0 || sel) render(); }).play();
  }
});
})();
/* </v8 m3-c03-deuxpoints> */
/* <v8 m3-c03-tarifs> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : une ligne de tram, tous les 10 trajets, les deux prix en deux colonnes côte à côte ; elles ont la même hauteur à 20 trajets */
var Q = D.Q, H = 620, CT = "#e08a1e", CA = "#2f74c0", CTx = "#b35c00", CAx = "#1a5fa8";
/* titre en grand sur une ligne, ou sur deux si la largeur manque (ou si deux = vrai) ; L1, L2 = morceaux [[texte, couleur], …] */
function grand(ctx, W, L1, L2, deux){ var n = D.dk(ctx), s = W < 420 ? 26 : 30; function f(z){ return "900 " + z + "px Mulish, system-ui, sans-serif"; } function w(L){ return L.reduce(function(a, q){ return a + ctx.measureText(q[0]).width; }, 0); }
  function lig(L, y){ var x = (W - w(L)) / 2; L.forEach(function(q){ ctx.fillStyle = n ? (q[1] ? D.nt(ctx, q[1]) : "#ffffff") : q[1] || "#10305c"; ctx.fillText(q[0], x, y); x += ctx.measureText(q[0]).width; }); }
  D.raw(ctx, function(){ ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = f(s); var U = L1.concat([[" "]], L2); if (!deux && w(U) <= W - 32) lig(U, 38); else { while (Math.max(w(L1), w(L2)) > W - 32 && s > 15){ s -= 0.5; ctx.font = f(s); } lig(L1, 28); lig(L2, 60); } ctx.restore(); }); }
SFA.sim({
  id:"m3-c03-tarifs", ch:"c03", tag:"Comparer deux tarifs", titre:"Abonnement ou paiement à l'acte ?",
  resume:"Un tram, deux tarifs : à partir de combien de trajets l'abonnement devient-il avantageux ?",
  but:"Glisse le tram le long de la ligne : sa position donne le nombre de trajets, et les deux barres donnent le prix payé. Change les prix, puis cherche le nombre de trajets où les deux droites se croisent. Glisse la maquette pour la tourner.",
  aRetenir:"Avec les tickets, le prix est p × n : une fonction linéaire. Avec l'abonnement, il vaut F + q × n : une fonction affine. Les deux prix sont égaux à l'abscisse du point d'intersection : n = F ÷ (p − q).",
  piege:"Si F ÷ (p − q) n'est pas un entier, arrondis au-dessus : 6,7 veut dire que l'abonnement gagne à partir du 7e trajet. Au seuil exact, les deux prix sont égaux. Prix d'exemple.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.4, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), N = 0, tou = false;
    var p = k.slider("Prix d'un ticket p", 2, 6, 0.5, 3, "€", stop), F = k.slider("Abonnement fixe F", 10, 60, 5, 30, "€", stop), q = k.slider("Prix d'un trajet abonné q", 0, 5, 0.5, 1.5, "€", stop), n = k.slider("Nombre de trajets n", 0, 40, 1, 12, "", stop);
    var demo = D.demo(k, function(){ p.set(3); F.set(30); q.set(1.5); orb.remet(); tou = false; drive(0); }), ro = k.readouts(["Tickets : p × n", "Abonnement : F + q × n", "Même prix pour"]), nt = D.note(k);
    function stop(){ demo.stop(); N = +n.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ N = va(t, [[0.5, 0], [3.3, 4], [3.5, 4], [7.3, 10], [11.2, 10], [13.5, 20], [17.2, 20], [20.2, 40]]); n.set(Math.round(N)); }
    var TI = [[0], [3.5],
      [7.3, [["10 trajets : "], ["le ticket gagne", CTx]], ["30 € de tickets, 45 € avec l'abonnement", "30 € contre 45 €"]], [11.2, "On continue jusqu'à 20 trajets"],
      [13.5, [["20 trajets : "], ["même prix", "#0f7a5c"]], "60 € dans les deux cas"], [17.2, "On roule jusqu'à 40 trajets"],
      [20.2, [["Au-delà de 20 : "], ["l'abonnement", CAx]], ["40 trajets : 90 € au lieu de 120 €", "90 € au lieu de 120 €"]]];
    function eu(v){ v = Math.round(v * 100) / 100; return D.fx(v, Math.abs(v - Math.round(v)) < 1e-9 ? 0 : 2) + " €"; }
    function A(z){ return -1.42 + 2.84 * z / 40; }
    c.pointer(function(type, e){ var P = V.pt(e), g = G.A, h = !!g && P.x > g.L - 12 && P.x < g.R + 12 && P.y > g.T - 14 && P.y < g.B + 24, tr = G.tr && Math.abs(P.x - G.tr[0]) < 34 && Math.abs(P.y - G.tr[1]) < 28;
      if (type === "down") tou = true; if (orb.geste(type, P, h || tr || P.y > G.y0)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : P.y < G.y0 ? "grab" : "default"; return; }
      if (type === "down"){ drag = h ? "g" : tr ? "t" : null; if (drag) stop(); } if (drag && (type === "drag" || (type === "down" && drag === "g"))){ var z = drag === "g" ? g.ix(P.x) : (G.Y.inv(P.x, P.y, 0.1)[0] + 1.42) / 2.84 * 40; n.set(D.clamp(Math.round(z), 0, 40)); N = +n.value; } if (type === "up") drag = null; });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), P = +p.value, FF = +F.value, q0 = +q.value, nn = Math.round(N), ca = P * nn, cb = FF + q0 * nn, ym = Math.max(P * 40, FF + q0 * 40), st = P > q0 ? FF / (P - q0) : null, sv = st !== null && st <= 40, se = sv && (!on || t >= 13.5), eg = Math.abs(ca - cb) < 1e-9, pl = nn > 1 ? " trajets" : " trajet", hold = !on || (t >= 7.3 && t < 11.2) || (t >= 13.5 && t < 17.2) || t >= 20.2;
      Q.fond(ctx, c.W, c.H);
      if (on && !h[0]) grand(ctx, W, [["Ticket ou abonnement"]], [["de tram ?"]]); else if (on && h[0] === 3.5) grand(ctx, W, [["3 € le ticket", CTx], [","]], [["ou "], ["30 € puis 1,50 € le trajet", CAx]], true); else if (on) Q.head(ctx, W, h[1], h[2], 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25)); else Q.head(ctx, W, eg ? [[nn + pl + " : "], ["même prix", "#0f7a5c"]] : ca < cb ? [[nn + pl + " : "], ["le ticket gagne", CTx]] : [[nn + pl + " : "], ["l'abonnement gagne", CAx]], eg ? eu(ca) + " dans les deux cas" : [eu(ca) + " de tickets, " + eu(cb) + " avec l'abonnement", eu(ca) + " contre " + eu(cb)]);
      var y0 = G.y0 = mob ? 336 : 418, SS = Math.min(W / 4.0, 126), a0 = -1.66, a1 = 1.66, b0 = -0.45, b1 = 0.6, hx = Math.min(1.0 / ym, 0.33 / FF), Y = G.Y = Q.cadre(SS, W / 2 + 0.065 * SS, 109 + 1.07 * SS, dk, orb, [[a0, b0, 0], [a1, b0, 0], [a1, b1, -0.3], [a0, b1, -0.3], [a1, b0, 1.0], [a0, b0, 0.4]], W, 80, y0 - 6), I3 = Y.I;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "t", function(x){ var i; Y.socle(x, a0, a1, b0, b1, {sol:"herbe", ep:0.14});
          Y.poly(x, [[a0, 0.19, 0], [a1, 0.19, 0], [a1, 0.49, 0], [a0, 0.49, 0]], dk ? "#2b3a50" : "#cfd5dd"); for (i = 0; i < 42; i++) Y.poly(x, [[a0 + 0.02 + i * 0.079, 0.235, 0.004], [a0 + 0.05 + i * 0.079, 0.235, 0.004], [a0 + 0.05 + i * 0.079, 0.445, 0.004], [a0 + 0.02 + i * 0.079, 0.445, 0.004]], dk ? "#43556f" : "#a9a295"); [0.27, 0.41].forEach(function(b){ Y.tige(x, [a0, b, 0.02], [a1, b, 0.02], 0.016, dk ? "#8fa5c4" : "#6d7b8d"); });
          /* quai et repères : un trait par trajet, un plus long tous les 5 */
          Y.boite(x, a0 + 0.02, -0.36, 0, a1 - a0 - 0.04, 0.46, 0.03, dk ? "#3a4a63" : "#dfe4ea"); for (i = 0; i <= 40; i++){ var g = i % 5 ? 0.045 : 0.10; Y.poly(x, [[A(i) - 0.006, 0.10 - g, 0.031], [A(i) + 0.006, 0.10 - g, 0.031], [A(i) + 0.006, 0.10, 0.031], [A(i) - 0.006, 0.10, 0.031]], dk ? "#b9cdea" : "#47566b"); } });
        /* barres de prix */
        /* les deux colonnes sont à la même distance de l'œil (tickets devant à gauche, abonnement derrière à droite) : aucune ne cache l'autre */
        var E = 0.15, BT = [-0.155, -0.16], BA = [0.005, -0.32];
        function barre(a, b, v, col, al){ var hh = v * hx, i; if (al < 0.02) return; ctx.save(); ctx.globalAlpha *= al; if (hh > 0.004){ Y.boite(ctx, a, b, 0.03, E, E, hh, dk ? D.shade(col, -0.12) : col); ctx.strokeStyle = D.shade(col, -0.45); ctx.globalAlpha *= 0.55; ctx.lineWidth = 0.9; ctx.beginPath(); for (i = 10; i < v - 0.5; i += 10){ var z = 0.03 + i * hx, u = I3(a, b + E, z), w = I3(a + E, b + E, z), x = I3(a + E, b, z); ctx.moveTo(u[0], u[1]); ctx.lineTo(w[0], w[1]); ctx.lineTo(x[0], x[1]); } ctx.stroke(); } else Y.poly(ctx, [[a, b, 0.032], [a + E, b, 0.032], [a + E, b + E, 0.032], [a, b + E, 0.032]], D.shade(col, 0.2)); ctx.restore(); }
        var L = [], i; function paire(z, al){ L.push([A(z) + BA[0] + E / 2, BA[1] + E / 2, function(){ barre(A(z) + BA[0], BA[1], FF + q0 * z, CA, al); }], [A(z) + BT[0] + E / 2, BT[1] + E / 2, function(){ barre(A(z) + BT[0], BT[1], P * z, CT, al); }]); }
        for (i = 0; i <= 4; i++){ var ds = Math.abs(N - i * 10), al = i * 10 < N ? D.u(ds, 6, 9) : on ? 0 : 0.26 * D.u(ds, 6, 9); if (al > 0.02) paire(i * 10, al); } paire(N, 1);
        /* drapeau vert au nombre de trajets où les prix sont égaux */
        if (se) L.push([A(st), 0.14, function(){ var e = I3(A(st), 0.14, 0.03), d = I3(A(st), 0.14, 0.42), r = SS * 0.17, w = Math.sin(T0 * 3) * r * 0.08; Y.tige(ctx, [A(st), 0.14, 0.03], [A(st), 0.14, 0.42], 0.022, dk ? "#c9d6ea" : "#47566b"); ctx.fillStyle = "#1c9a6c"; ctx.beginPath(); ctx.moveTo(d[0], d[1]); ctx.quadraticCurveTo(d[0] + r * 0.5, d[1] + w, d[0] + r, d[1] + r * 0.36); ctx.quadraticCurveTo(d[0] + r * 0.5, d[1] + r * 0.62 + w, d[0], d[1] + r * 0.72); ctx.closePath(); ctx.fill(); }]);
        /* le tram : sa position est le nombre de trajets */
        L.push([A(N) + 0.05, 0.34, function(){ var a = A(N) - 0.20, b = 0.245, B = 0.19, LN = 0.42, z = 0.05, hh = 0.20, j, vt = dk ? "#ffe08a" : "#bfe0f5"; Y.poly(ctx, [[a, 0.24, 0.005], [a + LN + 0.05, 0.24, 0.005], [a + LN + 0.05, 0.49, 0.005], [a, 0.49, 0.005]], "rgba(20,32,48,.28)", 0.9); Y.boite(ctx, a + 0.02, b + 0.01, 0.02, LN - 0.04, B - 0.02, 0.05, "#39424f"); Y.boite(ctx, a, b, z, LN, B, hh, dk ? ["#dfe7f2", "#c3cfdf", "#a5b4c9"] : ["#ffffff", "#f3f6fa", "#d5dde7"]);
          Y.poly(ctx, [[a, b + B, z + 0.005], [a + LN, b + B, z + 0.005], [a + LN, b + B, z + 0.055], [a, b + B, z + 0.055]], "#4a5a70"); Y.poly(ctx, [[a + LN, b, z + 0.005], [a + LN, b + B, z + 0.005], [a + LN, b + B, z + 0.055], [a + LN, b, z + 0.055]], "#3d4b5f"); for (j = 0; j < 5; j++) Y.poly(ctx, [[a + 0.025 + j * 0.078, b + B, z + (j % 2 ? 0.02 : 0.085)], [a + 0.085 + j * 0.078, b + B, z + (j % 2 ? 0.02 : 0.085)], [a + 0.085 + j * 0.078, b + B, z + 0.17], [a + 0.025 + j * 0.078, b + B, z + 0.17]], j % 2 ? D.shade(vt, -0.08) : vt); Y.poly(ctx, [[a + LN, b + 0.02, z + 0.08], [a + LN, b + B - 0.02, z + 0.08], [a + LN, b + B - 0.02, z + 0.175], [a + LN, b + 0.02, z + 0.175]], D.shade(vt, -0.14));
          [0.035, B - 0.035].forEach(function(d){ var f = I3(a + LN, b + d, z + 0.035); D.disc(ctx, f[0], f[1], Math.max(1.4, SS * 0.013), "#ffe9a8"); }); Y.boite(ctx, a + 0.10, b + 0.05, z + hh, 0.22, 0.09, 0.025, "#8794a5"); Y.tige(ctx, [a + 0.21, b + 0.095, z + hh + 0.02], [a + 0.27, b + 0.095, z + hh + 0.10], 0.012, "#5d6b7d"); Y.tige(ctx, [a + 0.27, b + 0.095, z + hh + 0.10], [a + 0.20, b + 0.095, z + hh + 0.16], 0.012, "#5d6b7d"); }]);
        [[-1.05, -0.41, 0.24], [-0.2, -0.41, 0.2], [0.55, 0.555, 0.15], [-1.3, 0.555, 0.15], [-0.45, 0.555, 0.13]].forEach(function(z){ L.push([z[0], z[1], function(){ Y.arbre(ctx, z[0], z[1], z[2], T0); }]); });
        Y.trie(ctx, L);
        /* fil électrique */
        var f0 = I3(a0, 0.34, 0.41), f1 = I3(a1, 0.34, 0.41); D.line(ctx, [f0, f1], dk ? "rgba(190,210,235,.55)" : "rgba(60,75,95,.5)", 1); });
      /* numéros des repères, sur le bord avant de la maquette */
      D.raw(ctx, function(){ for (var i = 0; i <= 40; i += mob ? 10 : 5){ var e = I3(A(i), b1, -0.02); D.T(ctx, "" + i, e[0] - 3, e[1] + 9, {s:mob ? 12.5 : 13.5, w:800, c:"#ffffff"}); } });
      if (Y.I(A(30), b1, 0)[0] - Y.I(A(15), b1, 0)[0] > 0.65 * SS) D.raw(ctx, function(){ var e = I3(A(mob ? 15 : 17.5), b1, -0.14), f = I3(A(30), b1, -0.14), an = Math.atan2(f[1] - e[1], f[0] - e[0]); ctx.save(); ctx.translate(e[0] - 9, e[1] + 22); ctx.rotate(an); D.T(ctx, "nombre de trajets", 0, 0, {s:13.5, w:800, c:dk ? "#b9cdea" : "#10305c"}); ctx.restore(); });
      var tr = I3(A(N), 0.34, 0.16); G.tr = tr; if (!on && !drag) D.appel(ctx, tr[0], tr[1], 20, "#1a5fa8", T0);
      if (hold){ var tg = [["tickets : " + eu(ca), dk ? D.shade(CT, 0.2) : CTx, 14], ["abonnement : " + eu(cb), dk ? "#8fc0ff" : CAx, 14]], pr = I3(A(N) + 0.155, -0.32, 0.03 + (FF + q0 * N) * hx * 0.9), ph = ca > cb ? I3(A(N) - 0.08, -0.085, 0.03 + ca * hx) : I3(A(N) + 0.08, -0.245, 0.03 + cb * hx); if (pr[0] + 158 < W) Q.tag(ctx, pr[0] + 90, Math.max(108, pr[1]), tg, pr[0] - 2, pr[1], W); else Q.tag(ctx, ph[0], Math.max(106, ph[1] - 38), tg, ph[0], ph[1], W); }
      if (!SFA.studio && (!on || tou)) orb.conseil(ctx, 92, y0 - 16, T0);
      /* carte du bas : les deux prix et les deux droites */
      var x0 = 14, w0 = W - 28, bx = x0 + 14; Q.carte(ctx, x0, y0, w0, H - y0 - 14); var yl = y0 + 20; function leg(x, y, col, tx, cx){ D.line(ctx, [[x, y], [x + 18, y]], col, 4); D.T(ctx, tx, x + 25, y, {s:14, w:800, c:cx, a:"left"}); }
      leg(bx, yl, CT, "tickets : " + D.fx(P, P % 1 ? 2 : 0) + " × n", CTx); leg(mob ? bx : W / 2 - 20, mob ? yl + 21 : yl, CA, "abonnement : " + FF + " + " + D.fx(q0, q0 % 1 ? 2 : 0) + " × n", CAx);
      var pas = D.nice(ym / 3.2), yt = [], v; for (v = 0; v <= ym * 1.001; v += pas) yt.push([v, D.nz(v, 1)]); var g = G.A = D.plot(ctx, {L:bx + 34, R:W - 32, T:yl + (mob ? 58 : 34), B:H - 52, x0:0, x1:40, y0:0, y1:ym, xt:[0, 10, 20, 30, 40].map(function(z){ return [z, se && Math.abs(st - z) < 3.5 ? null : "" + z]; }), yt:yt}); D.T(ctx, "prix (€)", bx, g.T - 14, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, "trajets n", g.R, g.B + 25, {s:13, w:700, c:D.MUT, a:"right"});
      [[P, 0, CT], [q0, FF, CA]].forEach(function(z){ if (!on) D.line(ctx, [[g.X(0), g.Y(z[1])], [g.X(40), g.Y(z[1] + 40 * z[0])]], D.rgba(z[2], 0.32), 2.4); D.line(ctx, [[g.X(0), g.Y(z[1])], [g.X(N), g.Y(z[1] + N * z[0])]], z[2], 3.4); });
      if (se){ D.line(ctx, [[g.X(st), g.Y(P * st)], [g.X(st), g.B]], "#0f7a5c", 1.8, [4, 3]); D.dot(ctx, g.X(st), g.Y(P * st), "#0f7a5c", 6); D.T(ctx, D.nz(st, 1), g.X(st), g.B + 11, {s:13.5, w:800, c:D.GREEN}); }
      D.line(ctx, [[g.X(N), g.B], [g.X(N), g.Y(Math.max(P * N, FF + q0 * N))]], D.MUT, 1.2, [3, 3]); D.disc(ctx, g.X(N), g.Y(P * N), 5, CT); D.disc(ctx, g.X(N), g.Y(FF + q0 * N), 5, CA);
      V.end();
      ro.set(0, hold ? eu(ca) : "…"); ro.set(1, hold ? eu(cb) : "…"); ro.set(2, on && t < 13.5 ? "?" : st === null ? "jamais" : Math.abs(st - Math.round(st)) < 1e-9 ? D.fx(st, 0) + " trajets" : "n ≈ " + D.nz(st, 1));
      nt(on && t < 13.5 ? "Glisse le tram quand tu veux : la démo s'arrête et les prix se recalculent." : st === null ? "Un trajet abonné coûte au moins aussi cher qu'un ticket : l'abonnement n'est jamais avantageux." : D.nz(P, 2) + " × n = " + FF + " + " + D.nz(q0, 2) + " × n donne n = " + FF + " ÷ " + D.nz(P - q0, 2) + D.sg(st, 1) + D.nz(st, 1) + ". " + (st > 40 ? "Au-delà de l'échelle." : Math.abs(st - Math.round(st)) < 1e-9 ? "L'abonnement gagne au-delà." : "L'abonnement gagne à partir de " + Math.ceil(st) + " trajets."), st === null && !on ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) N = +n.value; render(); }); k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 m3-c03-tarifs> */
