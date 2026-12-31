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
/* Chapitre 5 : inéquations du premier degré */
window.M3 = window.M3 || {};
/* résout (a x + b) op (c x + d) ; renvoie {all,none,op,bound} */
M3.solveIneq = function(a,b,c,d,op){
  var m=a-c, r=d-b, flip={"<":">","≤":"≥",">":"<","≥":"≤"};
  if(m===0){ var t={"<":b<d,"≤":b<=d,">":b>d,"≥":b>=d}[op]; return t?{all:true}:{none:true}; }
  return {op:m>0?op:flip[op], bound:r/m};
};
M3.interval = function(sol,S){
  if(sol.all) return "ℝ (tous les nombres)"; if(sol.none) return "∅ (aucun nombre)";
  var v=S.fmt(sol.bound,2);
  return {"<":"]−∞ ; "+v+"[","≤":"]−∞ ; "+v+"]",">":"]"+v+" ; +∞[","≥":"["+v+" ; +∞["}[sol.op];
};
M3.range = function(sol,x0,x1){
  if(sol.all) return {from:x0-1,to:x1+1,fo:true,too:true};
  if(sol.none) return null;
  if(sol.op==="<"||sol.op==="≤") return {from:-Infinity,to:sol.bound,fo:true,too:sol.op==="<"};
  return {from:sol.bound,to:Infinity,fo:sol.op===">",too:true};
};
SFA.sim({
  id:"m3-c05-test", ch:"c05", tag:"Curseur-test", titre:"Teste un nombre : vrai ou faux ?",
  resume:"Fais glisser x sur la droite numérique et vois quand l'inéquation devient vraie.",
  but:"Fais glisser le point rouge (ou le curseur) : chaque essai laisse une pastille verte (vrai) ou rouge (faux). Trouve la frontière, puis révèle la solution calculée pour comparer.",
  aRetenir:"La solution d'une inéquation est un ensemble de nombres, pas un seul. La frontière est incluse (crochet fermé) pour ≤ et ≥, exclue (crochet ouvert) pour < et >.",
  piege:"On écrit la réponse comme x < 4 ou ]−∞ ; 4[, jamais x = 4. Et au bord (x = 4), < est faux mais ≤ est vrai.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.66}), P=S.draw.palette, T=S.draw.tint;
    var PRE=[[3,-2,1,6,"<"],[3,-2,1,6,"≤"],[-2,1,0,5,"≥"],[2,3,2,7,">"],[1,4,3,-2,">"]];
    var tests=[], geo={};
    var ps=k.select("Inéquation",PRE.map(function(p,i){return [i,M3.side(p[0],p[1],0)+" "+p[4]+" "+M3.side(p[2],p[3],0)];}),0,function(){ tests=[]; });
    var x=k.slider("x",-10,10,0.5,0,"");
    var rv=k.toggle("Révéler la solution calculée",false);
    k.button("Marquer cet essai",function(){ mark(); },true);
    k.button("Effacer les essais",function(){ tests=[]; });
    var ro=k.readouts(["Membre gauche","Membre droit","Vrai ou faux ?","Solution"]);
    var nt=k.note("");
    function holds(p,X){ var l=p[0]*X+p[1], r=p[2]*X+p[3]; return {"<":l<r,"≤":l<=r,">":l>r,"≥":l>=r}[p[4]]; }
    function mark(){ var p=PRE[+ps.value], X=x.value; if(!tests.some(function(t){return t.v===X;})) tests.push({v:X,ok:holds(p,X)}); if(tests.length>40) tests.shift(); }
    M3.drag(c,function(){ return geo.X?[{id:"x",x:geo.X(x.value),y:geo.y,r:9999}]:[]; },function(id,p){ x.set(M3.snap((p.x-geo.L)/(geo.R-geo.L)*20-10,0.5,-10,10)); k.redraw(); },function(){ mark(); k.redraw(); });
    k.draw(function(){
      c.clear(); var ctx=c.ctx, p=PRE[+ps.value], X=x.value, l=p[0]*X+p[1], r=p[2]*X+p[3], ok=holds(p,X), fs=M3.sz(c,17);
      var sol=M3.solveIneq(p[0],p[1],p[2],p[3],p[4]), rg=M3.range(sol,-10,10), col=ok?P.green:P.red;
      /* badge */
      S.draw.panel(c,c.W/2-70,12,140,40,{shadow:false,fill:T(col,0.12),stroke:T(col,0.5),radius:20});
      S.draw.text(c,ok?"VRAI ✓":"FAUX ✗",c.W/2,32,{size:fs+5,color:col});
      /* les deux membres en vis-à-vis */
      var cy=c.H*0.4, bw=Math.min(130,c.W*0.34);
      function chip(cx,txt,val,cc){ S.draw.panel(c,cx-bw/2,cy-30,bw,60,{shadow:false,fill:"#fff",stroke:T(cc,0.45)});
        S.draw.text(c,txt,cx,cy-13,{size:fs-3,color:P.grey,math:true}); S.draw.text(c,S.fmt(val,2),cx,cy+10,{size:fs+4,color:cc,weight:800}); }
      chip(c.W/2-bw/2-30,M3.side(p[0],p[1],0),l,P.acc); chip(c.W/2+bw/2+30,M3.side(p[2],p[3],0),r,P.red);
      S.draw.dot(c,c.W/2,cy,22,col); S.draw.text(c,p[4],c.W/2,cy+0.5,{size:fs+6,color:"#fff"});
      /* droite numérique */
      var o={x0:-10,x1:10,y:c.H*0.8,step:2,dec:0,mark:X,markColor:col,marks:tests,color:P.green}; if(rv.value&&rg){o.from=rg.from;o.to=rg.to;o.fo=rg.fo;o.too=rg.too;}
      var XX=M3.nline(c,S,o); geo.X=XX; geo.y=o.y; geo.L=26; geo.R=c.W-26;
      M3.handle(c,XX(X),o.y,col,false,10);
      if(!tests.length&&!rv.value) S.draw.text(c,"Glisse le point rouge sur la droite",c.W/2,c.H-12,{size:12,color:P.grey,weight:600});
      var near=!sol.all&&!sol.none&&Math.abs(X-sol.bound)<1e-9;
      ro.set(0,S.fmt(l,2)); ro.set(1,S.fmt(r,2)); ro.set(2,ok?"vrai ✓":"faux ✗"); ro.set(3,rv.value?M3.interval(sol,S):"à trouver");
      if(near) nt.set("Sur la frontière : les deux membres sont égaux ("+S.fmt(l,2)+" = "+S.fmt(r,2)+"). Avec « "+p[4]+" », x = "+S.fmt(X,1)+" est "+(ok?"une solution (≤ ou ≥ : borne incluse).":"exclu (< ou > : borne exclue)."),ok?"ok":"warn");
      else if(rv.value) nt.set(sol.all?"Les x disparaissent et il reste une inégalité vraie : tous les nombres conviennent.":sol.none?"Les x disparaissent et il reste une inégalité fausse : aucun nombre ne convient.":"Zone verte : tous les x qui rendent l'inéquation vraie. Le rond est "+(sol.op==="<"||sol.op===">"?"vide (borne exclue)":"plein (borne incluse)")+".",sol.none?"warn":"ok");
      else nt.set(tests.length?"Tu as testé "+tests.length+" nombre(s). Où les pastilles vertes s'arrêtent-elles ? Cherche la frontière.":"Glisse x et regarde si l'inéquation est vraie.","");
    });
  }
});
/* <v8 m3-c05-graphe> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux réservoirs gradués à la même échelle que le graphe ; chaque niveau d'eau trace sa droite, f(x) > g(x) se lit sur l'axe du temps */
var MXH = 60, DX = 10, TF = 28.6;
SFA.sim({
  id: "m3-c05-graphe", ch: "c05", tag: "Graphique",
  titre: "f(x) > g(x) : quand un réservoir dépasse l'autre",
  resume: "Un réservoir se remplit, l'autre se vide : la solution de f(x) > g(x) est la partie de l'axe où la droite de f passe au-dessus.",
  but: "Le niveau d'eau de chaque réservoir trace une droite. Attrape les bouts d'une droite (ronds blancs) pour changer le niveau de départ ou d'arrivée, et glisse l'étiquette x pour choisir l'instant. Lis la solution, en vert, sur l'axe des x.",
  aRetenir: "Résoudre f(x) > g(x), c'est trouver tous les x où la droite de f est strictement au-dessus de celle de g. Le point d'intersection donne la frontière. L'ordonnée à l'origine est le niveau de départ ; la pente dit de combien de cm le niveau monte ou descend chaque minute.",
  piege: "La solution se lit sur l'axe des x (ici le temps), pas sur l'axe des y : si les droites se croisent au point (5 ; 30), la frontière est 5, pas 30.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {};
    var st = {f0: 10, f1: 50, g0: 40, g1: 20, x: 0, op: ">", run: false, tr: DX, fr: 1, sol: 1, cal: 3, hot: 0, drag: "", T: 0, wake: 5, vu: false};
    var sx = k.slider("Instant x", 0, DX, 0.1, 0, "min", function(v){ stop(); st.run = false; st.x = v; });
    var sf0 = k.slider("Réservoir A : niveau à 0 min", 0, MXH, 5, st.f0, "cm", function(v){ stop(); niv("f0", v); }), sf1 = k.slider("Réservoir A : niveau à 10 min", 0, MXH, 5, st.f1, "cm", function(v){ stop(); niv("f1", v); });
    var sg0 = k.slider("Réservoir B : niveau à 0 min", 0, MXH, 5, st.g0, "cm", function(v){ stop(); niv("g0", v); }), sg1 = k.slider("Réservoir B : niveau à 10 min", 0, MXH, 5, st.g1, "cm", function(v){ stop(); niv("g1", v); });
    var SL = {f0: sf0, f1: sf1, g0: sg0, g1: sg1};
    var so = k.seg("Inéquation", [[">", "f(x) &gt; g(x)"], ["<", "f(x) &lt; g(x)"]], ">", function(v){ stop(); st.op = v; });
    k.button("Laisser couler depuis 0 min", function(){ stop(); st.x = 0; st.run = true; }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Niveau A : f(x)", "Niveau B : g(x)", "Croisement", "Solution"]), nt = D.note(k);
    function niv(n, v){ st[n] = v; st.x = 0; st.run = !st.drag; }
    function stop(){ if (demo.on){ st.g0 = 5 * Math.round(st.g0 / 5); sg0.set(st.g0); st.x = Math.round(st.x * 10) / 10; } demo.stop(); st.tr = DX; st.fr = 1; st.sol = 1; st.cal = 3; st.hot = 0; }
    function start(){ st.f0 = 10; st.f1 = 50; st.g0 = 40; st.g1 = 20; st.op = ">"; st.run = false; so.set(">"); for (var n in SL) SL[n].set(st[n]); drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = D.ease, u = D.u;
      st.x = t < 5.8 ? 5 * u(t, 0.7, 5.2) : t < 12 ? 5 + 5 * u(t, 7.4, 10.2) : t < 15.4 ? 10 - 2 * e(u(t, 12.2, 13.2)) : t < 18.4 ? 8 - 6 * e(u(t, 15.5, 16.6)) : t < 24.6 ? 2 + 3 * e(u(t, 19, 21.6)) : 5 + 1.25 * e(u(t, 24.6, 25.6));
      st.tr = t < 10.2 ? st.x : DX; st.fr = t < 22.6 ? u(t, 5.2, 5.6) : u(t, 25, 25.4); st.sol = t < 22.6 ? u(t, 10.2, 10.7) : u(t, 25.2, 25.6);
      st.cal = t < 18.4 ? 0 : t < 19.4 ? 1 : t < 20.6 ? 2 : t < 22.6 ? 3 : t < 25.2 ? 1 : 3; st.hot = t > 22.6 && t < 24.6 ? 1 : 0;
      st.g0 = Math.round(40 + 20 * e(u(t, 22.9, 24.3))); sg0.set(st.g0); sx.set(st.x); }
    function titre(t){ return D.titre(t, [[0, "Quand A dépasse-t-il B ?", ["deux réservoirs : l'un se remplit, l'autre se vide", "l'un se remplit, l'autre se vide"]],
        [1.6, [["A monte", D.BLUE], [", ", D.INK], ["B descend", D.OTX]], ["chaque niveau d'eau trace une droite sur le graphe", "chaque niveau d'eau trace une droite"]],
        [5.3, "Même niveau à 5 min", ["f(5) = g(5) = 30 cm : les droites se croisent", "f(5) = g(5) = 30 cm : croisement"]],
        [7.5, [["A", D.BLUE], [" passe au-dessus de ", D.INK], ["B", D.OTX]], ["la droite de f est maintenant au-dessus de celle de g", "la droite de f est au-dessus de g"]],
        [10.3, [["Solution : x > 5", D.GREEN]], ["on la lit sur l'axe des x : le temps, pas la hauteur", "elle se lit sur l'axe des x"]],
        [13.2, "x = 8 convient", ["f(8) = 42 et g(8) = 24 : 42 > 24, c'est vrai", "42 > 24 : c'est vrai"], D.GREEN],
        [16.6, "x = 2 ne convient pas", ["f(2) = 18 et g(2) = 36 : 18 > 36, c'est faux", "18 > 36 : c'est faux"], D.RED],
        [18.5, "Et par le calcul ?", ["on résout 4x + 10 > −2x + 40"]],
        [20.6, [["Par le calcul aussi : x > 5", D.GREEN]], ["le graphique et le calcul donnent la même réponse", "graphique et calcul sont d'accord"]],
        [22.7, "Et si B part de plus haut ?", ["on tire le bout de la droite de g : de 40 à 60 cm", "la droite de g part de 60 cm"]],
        [25.3, [["Solution : x > 6,25", D.GREEN]], ["B part de plus haut : A le dépasse plus tard", "A dépasse B plus tard"]]]); }
    /* ---- le calcul ---- */
    function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while (b){ var r = a % b; a = b; b = r; } return a || 1; }
    function R1(v){ return Math.round(v * 1000) / 1000; }
    function etude(){ var a = R1((st.f1 - st.f0) / DX), b = R1((st.g1 - st.g0) / DX), m = R1(a - b), d0 = st.f0 - st.g0, d1 = st.f1 - st.g1, s = st.op === ">" ? 1 : -1, o = {a: a, b: b, m: m, r: -d0, s: s, lo: 0, hi: DX, ex: 0};
      if (m){ var n = -DX * d0, q = d1 - d0, g = gcd(n, q); n /= g; q /= g; if (q < 0){ n = -n; q = -q; } o.v = n / q; o.dec = 1000 % q === 0; o.t = o.dec ? D.nz(o.v, 3) : (n < 0 ? "−" : "") + Math.abs(n) + "/" + q; o.ap = o.dec ? "" : D.fx(o.v, 2); o.dans = o.v >= 0 && o.v <= DX; o.haut = st.f0 + a * o.v; o.sr = m * s > 0 ? ">" : "<"; }
      if (d0 * s <= 0 && d1 * s <= 0) o.k = "non"; else if (d0 * s >= 0 && d1 * s >= 0 && d0 && d1) o.k = "tout"; else { o.k = "part"; if (o.sr === ">") o.lo = o.v; else o.hi = o.v; }
      o.itv = o.k === "non" ? "∅" : o.k === "tout" ? "[0 ; 10]" : o.sr === ">" ? "]" + o.t + " ; 10]" : "[0 ; " + o.t + "["; return o; }
    function cote(a, b){ if (!a) return D.nz(b, 1); var q = a === 1 ? "x" : a === -1 ? "−x" : D.nz(a, 1) + "x"; return b ? q + " + " + D.nz(b, 1) : q; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ st.wake = 5; var p = V.pt(q), h = "", bd = 22; if (!G.a) return;
      for (var n in G.h){ var d = Math.hypot(p.x - G.h[n][0], p.y - G.h[n][1]); if (d < bd - 0.01){ bd = d; h = n; } }
      var pl = G.a, inx = p.x > pl.L - 8 && p.x < pl.R + 8 && p.y > pl.T - 52 && p.y < pl.B + 24; if (!h && inx) h = "x";
      if (type === "move"){ c.cv.style.cursor = h === "x" ? "ew-resize" : h ? "ns-resize" : "default"; return; }
      if (type === "down" && h){ stop(); st.drag = h; st.vu = true; st.run = false; }
      if (type !== "up" && st.drag){ if (st.drag === "x"){ st.x = D.clamp(Math.round(pl.ix(p.x) * 10) / 10, 0, DX); sx.set(st.x); } else { var v = D.clamp(5 * Math.round(pl.iy(p.y) / 5), 0, MXH); st[st.drag] = v; SL[st.drag].set(v); st.x = /0/.test(st.drag) ? 0 : DX; sx.set(st.x); } }
      if (type === "up" && st.drag){ if (st.drag !== "x"){ st.x = 0; st.run = true; } st.drag = ""; } k.redraw(); });
    /* ---- dessin ---- */
    function metal(ctx, x0, x1, v){ var dk = D.dk(ctx), s = dk ? ["#4d5f7e", "#8ea0bd", "#3f506c"] : ["#8c99ab", "#e6ebf1", "#7f8da0"]; return v ? D.lin(ctx, 0, x0, 0, x1, [[0, s[0]], [0.4, s[1]], [1, s[2]]]) : D.lin(ctx, x0, 0, x1, 0, [[0, s[0]], [0.4, s[1]], [1, s[2]]]); }
    function filet(ctx, x, y0, y1, w, cn, ph){ if (y1 - y0 < 1) return; ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(cn, 0.15)], [0.45, D.shade(cn, 0.62)], [1, D.shade(cn, 0.05)]]); D.rr(ctx, x - w / 2, y0, w, y1 - y0, w * 0.35); ctx.fill();
      ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2, y0, w, y1 - y0); ctx.clip(); ctx.fillStyle = "rgba(255,255,255,.5)"; for (var y = y0 - 26 + (ph % 26); y < y1; y += 26){ D.rr(ctx, x - w * 0.16, y, w * 0.32, 11, w * 0.16); ctx.fill(); } ctx.restore(); }
    function cuve(ctx, x, w, pl, h, col, deb, ph, sol){ var dk = D.dk(ctx), cx = x + w / 2, rx = w / 2, ry = Math.max(4.5, w * 0.1), B = pl.B, rim = pl.T - 13, y = pl.Y(h), i;
      D.raw(ctx, function(){ var cn = D.nt(ctx, col);
        /* robinet, vidange */
        ctx.fillStyle = metal(ctx, rim - 27, rim - 18, 1); D.rr(ctx, x - 2, rim - 27, rx + 7, 9, 3); ctx.fill(); ctx.fillStyle = metal(ctx, cx - 5, cx + 5); D.rr(ctx, cx - 5, rim - 27, 10, 18, 3); ctx.fill();
        D.disc(ctx, x + rx * 0.45, rim - 22.5, 6.2, dk ? "#33445f" : "#64748a"); D.line(ctx, deb > 0 ? [[x + rx * 0.45, rim - 27], [x + rx * 0.45, rim - 18]] : [[x + rx * 0.45 - 4.5, rim - 22.5], [x + rx * 0.45 + 4.5, rim - 22.5]], "#ffffff", 2.4);
        ctx.fillStyle = metal(ctx, cx - 5, cx + 5); D.rr(ctx, cx - 5, B + ry - 3, 10, 13, 2); ctx.fill(); D.disc(ctx, cx, B + ry + 6, 5.2, dk ? "#33445f" : "#64748a"); D.line(ctx, deb < 0 ? [[cx, B + ry + 2.4], [cx, B + ry + 9.6]] : [[cx - 3.8, B + ry + 6], [cx + 3.8, B + ry + 6]], "#ffffff", 2);
        if (deb < 0) filet(ctx, cx, B + ry + 11, sol, 2.6 + Math.abs(deb) * 0.75, cn, ph);
        /* verre, arrière */
        ctx.fillStyle = dk ? "rgba(150,180,230,.08)" : "rgba(214,226,240,.45)"; ctx.beginPath(); ctx.moveTo(x, rim); ctx.lineTo(x, B); ctx.ellipse(cx, B, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(x + w, rim); ctx.closePath(); ctx.fill();
        if (deb > 0) filet(ctx, cx, rim - 9, y + 1, 2.6 + deb * 0.75, cn, ph);
        /* eau */
        if (h > 0.02){ ctx.globalAlpha = 0.9; ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, [[0, D.shade(cn, -0.12)], [0.28, D.shade(cn, 0.38)], [0.62, D.shade(cn, 0.12)], [1, D.shade(cn, -0.2)]]); ctx.beginPath(); ctx.moveTo(x + 1, y); ctx.lineTo(x + 1, B); ctx.ellipse(cx, B, rx - 1, ry, 0, Math.PI, 0, true); ctx.lineTo(x + w - 1, y); ctx.closePath(); ctx.fill();
          ctx.globalAlpha = 1; ctx.fillStyle = D.shade(cn, 0.52); ctx.beginPath(); ctx.ellipse(cx, y, rx - 1, ry, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.shade(cn, 0.1); ctx.lineWidth = 1.2; ctx.stroke();
          if (deb > 0) for (i = 0; i < 2; i++){ var u = (ph / 90 + i / 2) % 1; ctx.strokeStyle = "rgba(255,255,255," + (0.85 * (1 - u)) + ")"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(cx, y, (rx - 4) * (0.15 + 0.8 * u), (ry - 1) * (0.15 + 0.8 * u), 0, 0, 6.2832); ctx.stroke(); } }
        /* verre, avant : contour, graduations, reflet */
        ctx.strokeStyle = dk ? "#8fa9d3" : "#8aa0bc"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x, rim); ctx.lineTo(x, B); ctx.ellipse(cx, B, rx, ry, 0, Math.PI, 0, true); ctx.lineTo(x + w, rim); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx, rim, rx, ry, 0, 0, 6.2832); ctx.stroke();
        for (i = 0; i <= MXH; i += 5){ var yy = pl.Y(i), ov = i < h - 0.5; D.line(ctx, [[x + w - (i % 10 ? 6 : 11), yy], [x + w - 1.5, yy]], ov ? "rgba(255,255,255,.85)" : dk ? "#8fa9d3" : "#6f829c", i % 10 ? 1 : 1.6); }
        ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.12 : 0.4) + ")"; D.rr(ctx, x + w * 0.13, rim + 14, Math.max(3, w * 0.07), B - rim - 26, 3); ctx.fill(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, e = etude(), x = st.x, xr = Math.round(x * 10) / 10, f = R1(st.f0 + e.a * xr), g = R1(st.g0 + e.b * xr), F = st.f0 + e.a * x, Q = st.g0 + e.b * x, vrai = (f - g) * e.s > 1e-9, sg = f > g ? ">" : f < g ? "<" : "=", i;
      /* ---- bandeau ---- */
      var SOL = e.k === "non" ? "aucune" : e.k === "tout" ? "tous les x, de 0 à 10" : "x " + e.sr + " " + e.t, nf = D.nz(f, 2), ng = D.nz(g, 2), nx = D.nz(xr, 1);
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else D.head(ctx, W, [["Solution : ", D.INK], [SOL, D.GREEN]].concat(e.k === "part" && !e.dec ? [[" (≈ " + e.ap + ")", D.INK]] : []), ["à " + nx + " min : " + nf + " cm " + st.op + " " + ng + " cm, c'est " + (vrai ? "vrai" : "faux"), "x = " + nx + " : " + nf + " " + st.op + " " + ng + ", c'est " + (vrai ? "vrai" : "faux")], null, 1, vrai ? D.GREEN : D.RED);
      /* ---- réservoirs et graphe, même échelle de hauteur ---- */
      var tw = mob ? 46 : Math.min(92, W * 0.15), gp = mob ? 15 : 26, xa = mob ? 24 : 30, xb = xa + tw + gp, L = xb + tw + (mob ? 40 : 54), R = W - 32, T = 182, B = 452, fl = 494; D.card(ctx, 10, 90, W - 20, 410);
      var pl = {L: L, R: R, T: T, B: B, X: function(v){ return L + v / DX * (R - L); }, Y: function(v){ return B - v / MXH * (B - T); }, ix: function(p){ return (p - L) / (R - L) * DX; }, iy: function(p){ return (B - p) / (B - T) * MXH; }}, X = pl.X, Y = pl.Y; G.a = pl;
      var gr = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)", coul = x < DX - 1e-6 || st.x === 0; D.raw(ctx, function(){ for (i = 0; i <= DX; i += 2) D.line(ctx, [[X(i), T], [X(i), B]], gr, 1); for (i = 0; i <= MXH; i += 10) D.line(ctx, [[L, Y(i)], [R, Y(i)]], gr, 1); D.line(ctx, [[22, fl], [xb + tw + 8, fl]], dk ? "#3a4c6b" : "#b9c6d6", 2); });
      cuve(ctx, xa, tw, pl, F, D.BLUE, coul ? e.a : 0, x * 150, fl); cuve(ctx, xb, tw, pl, Q, D.ORANGE, coul ? e.b : 0, x * 150, fl);
      var ca = xa + tw / 2, cb = xb + tw / 2, fsz = mob ? 14.5 : 18; D.T(ctx, "A", ca, 107, {s: 14, w: 800, c: D.BLUE}); D.T(ctx, "B", cb, 107, {s: 14, w: 800, c: D.OTX}); D.T(ctx, nf, ca, 127, {s: fsz, w: 800, c: D.BLUE}); D.T(ctx, ng, cb, 127, {s: fsz, w: 800, c: D.OTX}); D.T(ctx, sg, (ca + cb) / 2, 127, {s: fsz + 1, w: 800, c: vrai ? D.GREEN : D.MUT});
      D.fit(ctx, ["hauteur d'eau (cm)", "hauteur (cm)"], R + 8, 107, R - L + 20, {s: 13, w: 700, c: D.MUT, a: "right"});
      /* zone où l'inégalité est vraie : entre les deux droites */
      if (st.sol > 0 && e.k !== "non"){ ctx.save(); ctx.globalAlpha = st.sol; D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.GREEN), dk ? 0.26 : 0.17); ctx.beginPath(); ctx.moveTo(X(e.lo), Y(st.f0 + e.a * e.lo)); ctx.lineTo(X(e.hi), Y(st.f0 + e.a * e.hi)); ctx.lineTo(X(e.hi), Y(st.g0 + e.b * e.hi)); ctx.lineTo(X(e.lo), Y(st.g0 + e.b * e.lo)); ctx.closePath(); ctx.fill(); }); ctx.restore(); }
      D.raw(ctx, function(){ D.line(ctx, [[L, T - 6], [L, B], [R + 8, B]], dk ? "#8a97aa" : "#5f6b7a", 1.5); });
      /* niveau de l'eau reporté sur le graphe */
      ctx.save(); ctx.globalAlpha = 0.75; D.line(ctx, [[xa + tw + 1, Y(F)], [X(x), Y(F)]], D.BLUE, 1.6, [5, 4]); D.line(ctx, [[xb + tw + 1, Y(Q)], [X(x), Y(Q)]], D.OTX, 1.6, [5, 4]); ctx.restore();
      for (i = 0; i <= MXH; i += 10) D.T(ctx, i, L - 17, Y(i), {s: 12.4, w: 700, c: D.MUT, a: "right", halo: true});
      /* droites, tracées jusqu'à st.tr */ var dh = st.drag && st.drag !== "x" ? st.drag : st.hot ? "g0" : "";
      function dr(a, b, col){ if (st.tr > 0) D.line(ctx, [[X(0), Y(b)], [X(st.tr), Y(b + a * st.tr)]], col, 3.4); } dr(e.b, st.g0, D.ORANGE); dr(e.a, st.f0, D.BLUE);
      if (st.tr >= 3){ var xl = x > 0.5 && x < 2.6 ? 3.4 : 1.5, fl1 = st.f0 + e.a * xl, gl1 = st.g0 + e.b * xl, up = fl1 >= gl1 ? 1 : -1, yf = Y(fl1) - 17 * up, yg = Y(gl1) + 17 * up; if (yf > B - 12) yf = Y(fl1) - 17; if (yg > B - 12) yg = Y(gl1) - 17; ctx.save(); ctx.globalAlpha = D.u(st.tr, 3, 3.5); if (dh !== "f0") D.T(ctx, "f", X(xl), yf, {s: 17, w: 800, c: D.BLUE, halo: true}); if (dh !== "g0") D.T(ctx, "g", X(xl), yg, {s: 17, w: 800, c: D.OTX, halo: true}); ctx.restore(); }
      /* croisement et solution sur l'axe */
      var bv = e.m && e.dans, xv = bv ? X(e.v) : -99, wv = bv ? D.tagW(ctx, e.t, 14) : 0;
      if (bv && st.fr > 0){ ctx.save(); ctx.globalAlpha = st.fr; D.line(ctx, [[xv, Y(e.haut)], [xv, B]], D.INK, 1.8, [5, 4]); ctx.restore(); }
      if (st.sol > 0 && e.k !== "non"){ ctx.save(); ctx.globalAlpha = st.sol; D.line(ctx, [[X(e.lo), B], [X(D.lerp(e.lo, e.hi, on ? st.sol : 1)), B]], D.GREEN, 7); ctx.restore(); }
      for (i = 0; i <= DX; i += 2) if (!(st.fr > 0 && bv && Math.abs(X(i) - xv) < wv / 2 + 9)) D.T(ctx, i, X(i), B + 15, {s: 12.4, w: 700, c: D.MUT});
      if (bv && st.fr > 0){ ctx.save(); ctx.globalAlpha = st.fr; D.tag(ctx, e.t, D.clamp(xv, L - 8 + wv / 2, W - 16 - wv / 2), B + 16, {s: 14, c: st.sol > 0.5 && e.k === "part" ? D.GREEN : D.INK}); D.disc(ctx, xv, Y(e.haut), 6, D.INK); if (st.sol > 0.5 && e.k === "part") D.dot(ctx, xv, B, D.GREEN, 5.5); ctx.restore(); }
      D.fit(ctx, ["temps x (min)", "x (min)"], R + 8, B + 36, R - L, {s: 13, w: 700, c: D.MUT, a: "right"});
      /* curseur de temps */
      var tx = "x = " + nx + (mob ? "" : " min"), wx = D.tagW(ctx, tx, 14), px = D.clamp(X(x), L - 10 + wx / 2, W - 16 - wx / 2); D.line(ctx, [[X(x), 162], [X(x), B]], D.MUT, 1.6); D.tag(ctx, tx, px, 150, {s: 14, bg: dk ? "#3f5474" : "#33455f"});
      D.disc(ctx, X(x), Y(Q), 6.5, D.ORANGE); D.disc(ctx, X(x), Y(F), 6.5, D.BLUE);
      /* poignées : les bouts des droites */
      G.h = {f0: [L, Y(st.f0)], g0: [L, Y(st.g0)], f1: [R, Y(st.f1)], g1: [R, Y(st.g1)]}; if (st.tr >= DX) for (var n in G.h){ var cl = n[0] === "f" ? D.BLUE : D.OTX; if (st.drag === n || st.hot && n === "g0") D.appel(ctx, G.h[n][0], G.h[n][1], 11, cl, st.T); D.dot(ctx, G.h[n][0], G.h[n][1], cl, 7); }
      if (!on && !st.vu) D.appel(ctx, G.h.g0[0], G.h.g0[1], 7.5, D.OTX, st.T);
      if (dh){ var gch = /0/.test(dh); D.tag(ctx, dh[0] + "(" + (gch ? 0 : 10) + ") = " + D.nz(st[dh], 0) + (mob ? "" : " cm"), G.h[dh][0] + (gch ? 15 : -15), G.h[dh][1] + (G.h[dh][1] < T + 24 ? 22 : -20), {s: 14, c: dh[0] === "f" ? D.BLUE : D.OTX, a: gch ? "left" : "right"}); }
      /* ---- les fonctions et le calcul ---- */
      D.card(ctx, 10, 508, W - 20, 102); var s1 = mob ? 13.6 : 16, tf = "A : f(x) = " + cote(e.a, st.f0), tg = "B : g(x) = " + cote(e.b, st.g0); D.fit(ctx, tf, 24, 527, W / 2 - 30, {s: s1, w: 800, c: D.BLUE, a: "left"}); D.fit(ctx, tg, W / 2 + 6, 527, W / 2 - 30, {s: s1, w: 800, c: D.OTX, a: "left"});
      D.raw(ctx, function(){ D.line(ctx, [[24, 541], [W - 24, 541]], gr, 1); });
      var op = " " + st.op + " ", E1 = [[cote(e.a, st.f0), D.BLUE], [op, D.INK], [cote(e.b, st.g0), D.OTX]], E2 = e.m ? [[(e.m === 1 ? "x" : e.m === -1 ? "−x" : D.nz(e.m, 1) + "x") + op + D.nz(e.r, 1), D.INK]] : null, E3 = e.m ? [["x " + e.sr + " " + e.t, D.GREEN]] : [[vraiC(e) ? "toujours vrai" : "toujours faux", vraiC(e) ? D.GREEN : D.RED]], fle = [["  →  ", D.MUT]];
      if (!st.cal){ D.seg(ctx, [["x = " + nx + " :  ", D.MUT], [nf, D.BLUE], [op, D.INK], [ng, D.OTX], [" ?  ", D.INK], [vrai ? "vrai" : "faux", vrai ? D.GREEN : D.RED]], W / 2, 576, mob ? 19 : 23, "center"); }
      else { var sui = []; if (st.cal > 1 && e.m && e.m !== 1) sui = sui.concat(E2); if (st.cal > 2) sui = sui.concat(sui.length ? fle : [], E3); var com = !e.m ? "les droites sont parallèles : l'écart entre A et B ne change pas" : e.m === 1 ? "on enlève la même chose des deux côtés : même sens" : e.m < 0 ? "on divise par " + D.nz(e.m, 1) + ", négatif : le sens change" : "on divise par " + D.nz(e.m, 1) + ", positif : le sens ne change pas";
        if (mob){ D.seg(ctx, E1, W / 2, 561, 17, "center"); if (sui.length) D.seg(ctx, sui, W / 2, 590, 17, "center"); }
        else { D.seg(ctx, sui.length ? E1.concat(fle, sui) : E1, W / 2, 565, 19, "center"); if (st.cal > 2) D.fit(ctx, com, W / 2, 593, W - 60, {s: 14, w: 700, c: e.m < 0 ? D.OTX : D.MUT}); } }
      V.end();
      /* ---- cases et note : jamais la réponse avant le titre ---- */
      var qf = on && st.fr < 1, qs = on && st.sol < 1; ro.set(0, nf + " cm"); ro.set(1, ng + " cm"); ro.set(2, qf ? "?" : !e.m ? (st.f0 === st.g0 ? "droites confondues" : "aucun : parallèles") : !e.dans ? "hors des 10 min" : "x " + (e.dec ? "= " + e.t : "≈ " + e.ap)); ro.set(3, qs ? "?" : e.itv);
      var ex = " Valeurs d'exemple.";
      if (on) nt(st.cal === 3 && t < 22.6 ? "On enlève −2x et 10 des deux côtés, puis on divise par 6, positif : le sens ne change pas." + ex : "Les réservoirs et le graphe ont la même échelle : suis les pointillés, du niveau de l'eau à la droite. La pente dit de combien de cm le niveau change chaque minute." + ex);
      else if (!e.m) nt("Les deux niveaux varient au même rythme, donc même pente : les droites sont " + (st.f0 === st.g0 ? "confondues, aucun niveau ne dépasse l'autre." : "parallèles et ne se croisent pas. L'inéquation est " + (e.k === "tout" ? "vraie" : "fausse") + " à tout instant.") + ex, "warn");
      else if (!e.dans) nt("Les droites se croiseraient à x " + (e.dec ? "= " + e.t : "≈ " + e.ap) + ", hors des 10 minutes observées. De 0 à 10 min, l'inéquation est toujours " + (e.k === "tout" ? "vraie." : "fausse.") + ex, "warn");
      else nt("Croisement : x " + (e.dec ? "= " + e.t : "= " + e.t + " ≈ " + e.ap) + " min, à la hauteur " + (Math.abs(e.haut - +e.haut.toFixed(2)) < 1e-9 ? "" : "≈ ") + D.nz(e.haut, 2) + " cm. La frontière est la valeur de x ; elle est exclue, car l'inégalité est stricte." + (e.k === "part" ? " Ici x va de 0 à 10 min, d'où " + e.itv.replace("<", "&lt;") + "." : " De 0 à 10 min, aucun instant ne convient.") + ex, "ok");
    }
    function vraiC(e){ return (st.f0 - st.g0) * e.s > 0; }
    start(); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if (st.run){ st.x = Math.min(DX, st.x + dt * 1.25); sx.set(st.x); if (st.x >= DX) st.run = false; st.wake = Math.max(st.wake, 0.3); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c05-graphe> */
/* <v8 m3-c05-signe> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une règle élastique épinglée en 0 ; multiplier par |k| l'étire, par un négatif lui fait faire demi-tour (les deux repères changent de côté, le signe se retourne), ajouter k la fait glisser */
var PI = Math.PI, TF = 28.4, QC = "#c26f0c";
SFA.sim({
  id: "m3-c05-signe", ch: "c05", tag: "Pourquoi le sens change",
  titre: "Multiplier par un négatif retourne l'ordre",
  resume: "Une règle épinglée en 0 : multiplier par un négatif lui fait faire demi-tour, et l'ordre des deux nombres se retourne.",
  but: "Deux nombres sont piqués sur une règle qui tourne autour de 0. Attrape le bout de la règle : étire-la, fais-lui faire demi-tour, ou fais-la glisser si tu ajoutes k. Glisse aussi les deux nombres sur la droite du haut. Quand les flèches se croisent, l'ordre est retourné.",
  aRetenir: "Ajouter ou soustraire un même nombre, ou multiplier par un nombre strictement positif, conserve le sens de l'inégalité. Multiplier (ou diviser) par un nombre strictement négatif inverse le sens.",
  piege: "−2x > 6 donne x < −3 (et non x > −3) : on divise par −2, donc on inverse le sens.",
  build: function(k, S){
    var H = 620, c = k.canvas(H, {studio: true}), V = D.view(c, H), tick = D.clock(), G = {};
    var st = {p: -2, q: 3, md: "mul", K: -2, s: 1, th: 0, sh: 0, Rg: 7.4, res: false, link: 0, drag: "", off: 0, T: 0, wake: 5, vu: false};
    var sp = k.slider("Nombre p (bleu)", -5, 5, 1, st.p, "", function(v){ stop(); st.p = v; }), sq = k.slider("Nombre q (orange)", -5, 5, 1, st.q, "", function(v){ stop(); st.q = v; });
    var sm = k.seg("Opération", [["mul", "Multiplier par k"], ["add", "Ajouter k"]], "mul", function(v){ stop(); st.md = v; }), sk = k.slider("Nombre k", -4, 4, 1, st.K, "", function(v){ stop(); st.K = v; });
    k.button("Changer k en −k", function(){ stop(); st.K = -st.K || 0; sk.set(st.K); }, true);
    var demo = D.demo(k, start), ro = k.readouts(["Avant", "Opération", "Après", "Sens"]), nt = D.note(k);
    function stop(){ demo.stop(); st.wake = 6; }
    function start(){ st.p = -2; st.q = 3; sp.set(-2); sq.set(3); st.Rg = 7.4; st.drag = ""; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = D.ease, u = D.u; st.md = t >= 15 && t < 22 ? "add" : "mul"; st.K = t < 1.5 ? -2 : t < 5.4 ? 2 : t < 22 ? -2 : -1; if (sm.value !== st.md) sm.set(st.md); if (sk.value !== st.K) sk.set(st.K);
      st.s = t < 15 ? 1 + e(u(t, 1.5, 3.2)) : 2 - e(u(t, 15.1, 16.5)); st.th = t < 15 ? PI * e(u(t, 5.7, 8.5)) : t < 22 ? PI * (1 - e(u(t, 15.1, 16.5))) : PI * e(u(t, 23, 25)); st.sh = t < 15 ? 0 : -2 * e(u(t, 17, 18.4)) * (1 - e(u(t, 22, 22.8)));
      st.res = t >= 3.3 && t < 5.4 || t >= 8.6 && t < 15 || t >= 18.5 && t < 22 || t >= 25.1; st.link = !st.res ? 0 : t < 5.4 ? u(t, 3.3, 3.8) : t < 15 ? u(t, 8.6, 9.2) : t < 22 ? u(t, 18.5, 19) : u(t, 25.1, 25.6); }
    function titre(t){ return D.titre(t, [[0, "−2 < 3 : et si on multiplie ?", ["par −2, l'ordre va-t-il rester le même ?", "par −2 : même ordre ou pas ?"]],
        [1.5, "× 2 : la règle s'étire", ["les deux nombres s'éloignent de 0, chacun de son côté", "les deux nombres s'éloignent de 0"]],
        [3.3, [["−4 < 6 : même ordre", D.GREEN]], ["multiplier par un positif garde le sens", "par un positif, le sens est gardé"]],
        [5.4, "Et par −2 ? Un demi-tour", ["le signe moins fait tourner la règle autour de 0", "le moins fait tourner la règle"]],
        [8.6, [["4 > −6 : ordre retourné", D.RED]], ["multiplier par un négatif : < est devenu >", "par un négatif : < est devenu >"]],
        [12, "Les flèches se croisent", ["−2 était le plus petit, son image 4 est la plus grande", "le plus petit devient le plus grand"]],
        [15, "Et si on ajoute −2 ?", ["la règle revient à sa place, puis elle glisse", "la règle revient, puis glisse"]],
        [18.5, [["−4 < 1 : même ordre", D.GREEN]], ["ajouter ou soustraire ne retourne jamais la règle", "ajouter ne retourne pas la règle"]],
        [22, "Et par −1 ?", ["un demi-tour, sans étirer la règle", "un demi-tour, sans étirer"]],
        [25.1, [["2 > −3 : ordre retourné", D.RED]], ["par un négatif, le sens change toujours", "par un négatif, le sens change"]]]); }
    function im(v){ return (st.md === "mul" ? v * st.K : v + st.K) || 0; }
    function z(v){ return D.fx(v, 0); }
    function par(v){ return v < 0 ? "(" + z(v) + ")" : z(v); }
    function sgn(a, b){ return a < b ? "<" : a > b ? ">" : "="; }
    function op(){ return (st.md === "mul" ? "× " : "+ ") + par(st.K); }
    function Ls(){ return Math.max(1, Math.abs(st.p), Math.abs(st.q)) + 0.7; }
    function cible(){ var m = Math.max(2, Math.abs(st.K)); return st.md === "mul" ? Ls() * m : Ls() + m; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (type !== "move" || st.drag) st.wake = 6; var p = V.pt(q), h = "", bd = 24; if (!G.X) return;
      G.H.forEach(function(o){ var d = Math.hypot(p.x - o[1], p.y - o[2]); if (d < bd){ bd = d; h = o[0]; } }); if (!h && Math.abs(p.y - G.yc) < 24 && p.x > G.x0 && p.x < G.x1) h = "r";
      if (type === "move"){ c.cv.style.cursor = h === "r" ? "grab" : h ? "ew-resize" : "default"; return; }
      if (type === "down" && h){ stop(); st.drag = h; st.vu = true; if (h === "r"){ st.res = false; st.off = st.md === "add" ? st.sh - (p.x - G.X0) / G.un : p.x < G.X0 === Math.cos(st.th) > 0 ? PI : 0; } }
      if (type !== "up" && st.drag){ var dx = p.x - G.X0;
        if (st.drag === "r"){ if (st.md === "add"){ st.sh = D.clamp(dx / G.un + st.off, -4, 4); st.K = Math.round(st.sh) || 0; }
          else { var dy = (G.yc - p.y) / G.e, r = Math.hypot(dx, dy), L = Ls(); if (Math.abs(dy) < 26) dy *= Math.abs(dy) / 26; st.th = Math.atan2(dy, dx) + st.off; if (st.th > PI) st.th -= 2 * PI; st.s = D.clamp(r / (G.un * L), 0, Math.min(4, st.Rg / L)); st.K = (Math.cos(st.th) < 0 ? -1 : 1) * Math.round(st.s) || 0; } sk.set(st.K); }
        else { var v = D.clamp(Math.round(dx / G.un), -5, 5); st[st.drag] = v || 0; (st.drag === "p" ? sp : sq).set(v || 0); } }
      if (type === "up") st.drag = ""; k.redraw(); });
    /* retour au repos, hors démo : la règle rejoint k */
    function vers(dt){ var ts = st.md === "mul" ? Math.abs(st.K) : 1, th = st.md === "mul" ? (st.K < 0 ? (st.th < -0.001 ? -PI : PI) : st.K > 0 ? 0 : st.th) : 0, tk = st.md === "add" ? st.K : 0, f = 1 - Math.exp(-dt * 5.2), g = 1 - Math.exp(-dt * 4);
      if (st.drag !== "r"){ st.s = pr(st.s, ts, f, 0.006); st.th = pr(st.th, th, g, 0.008); st.sh = pr(st.sh, tk, f, 0.008); st.res = st.s === ts && st.th === th && st.sh === tk; } else st.res = false;
      if (!st.drag) st.Rg = pr(st.Rg, cible(), f, 0.01); st.link = st.res ? Math.min(1, st.link + dt * 3) : 0; if (!st.res || st.link < 1 || Math.abs(st.Rg - cible()) > 1e-9) st.wake = Math.max(st.wake, 0.3); }
    function pr(a, b, f, e){ var v = a + (b - a) * f; return Math.abs(b - v) < e ? b : v; }
    /* ---- dessin ---- */
    function signe(ctx, x, y, r, a, col, eg){ ctx.save(); ctx.translate(x, y); ctx.rotate(-a); ctx.strokeStyle = col; ctx.lineWidth = Math.max(2.6, r * 0.32); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); if (eg){ ctx.moveTo(-r * 0.8, -r * 0.36); ctx.lineTo(r * 0.8, -r * 0.36); ctx.moveTo(-r * 0.8, r * 0.36); ctx.lineTo(r * 0.8, r * 0.36); } else { ctx.moveTo(r * 0.8, -r * 0.72); ctx.lineTo(-r * 0.8, 0); ctx.lineTo(r * 0.8, r * 0.72); } ctx.stroke(); ctx.restore(); }
    /* « a < b » en grand, centré sur cx ; le signe est dessiné, il peut tourner */
    function rel(ctx, a, b, cx, y, s, ang, eg, col){ var wa = D.tw(ctx, a, s, 800), wb = D.tw(ctx, b, s, 800), r = s * 0.34, g = s * 0.36, w = wa + wb + 2 * g + 2 * r, x = cx - w / 2; D.T(ctx, a, x, y, {s: s, w: 800, c: D.BLUE, a: "left"}); signe(ctx, x + wa + g + r, y, r, ang, col, eg); D.T(ctx, b, x + w, y, {s: s, w: 800, c: D.OTX, a: "right"}); return w; }
    function deux(ctx, xa, ta, xb, tb, y, s, W, o){ var wa = D.tagW(ctx, ta, s), wb = D.tagW(ctx, tb, s), m = (wa + wb) / 2 + 6, d = xb - xa, sg = d < 0 || !d && st.p > st.q ? -1 : 1; if (Math.abs(d) < m){ var mi = (xa + xb) / 2; xa = mi - sg * m / 2; xb = mi + sg * m / 2; } xa = D.clamp(xa, 16 + wa / 2, W - 16 - wa / 2); xb = D.clamp(xb, 16 + wb / 2, W - 16 - wb / 2); if (Math.abs(xb - xa) < m){ if (xa < W / 2) sg > 0 ? xb = xa + m : xa = xb + m; else sg > 0 ? xa = xb - m : xb = xa - m; } D.tag(ctx, ta, xa, y, {s: s, c: D.BLUE}); D.tag(ctx, tb, xb, y, {s: s, c: D.OTX}); }
    function axe(ctx, y, X, un, half, X0, saute, al, mob){ var dk = D.dk(ctx), n = Math.floor(half / un + 0.02), pas = [1, 2, 5, 10].filter(function(q){ return q * un >= (mob ? 22 : 25); })[0] || 10, i; D.raw(ctx, function(){ var cl = dk ? "#8a97aa" : "#5f6b7a"; D.line(ctx, [[X0 - half - 8, y], [X0 + half + 8, y]], cl, 1.8); D.arrow(ctx, X0 + half + 2, y, X0 + half + 16, y, cl, 1.8, 9); for (i = -n; i <= n; i++) D.line(ctx, [[X(i), y - (i ? 4 : 7)], [X(i), y + (i ? 4 : 7)]], cl, i ? 1.3 : 2.2); });
      ctx.save(); ctx.globalAlpha *= al; for (i = -n; i <= n; i++) if (i % pas === 0 && !saute.some(function(x){ return Math.abs(x - X(i)) < 13; })) D.T(ctx, z(i), X(i), y + 18, {s: 12.4, w: 700, c: i ? D.MUT : D.INK}); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, p = st.p, q = st.q, fp = im(p), fq = im(q), s0 = sgn(p, q), s1 = sgn(fp, fq), inv = s0 !== s1 && s0 !== "=" && s1 !== "=", mul = st.md === "mul", res = st.res, colr = s1 === "=" ? D.MUT : inv ? D.RED : D.GREEN, i;
      var tourne = Math.abs(Math.sin(st.th)) > 0.02, pose0 = on && (t < 1.5 || t >= 22.8 && t < 23), retour = on && (t >= 15 && t < 16.9 || t >= 22 && t < 22.8), bouge = pose0 ? "la règle est posée" : retour ? "la règle revient à sa place" : tourne ? "la règle fait demi-tour" : mul ? "la règle change de longueur" : "la règle glisse";
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (!res) D.head(ctx, W, st.drag === "r" ? "Tu tiens la règle : " + op() : op() + " : " + bouge, st.drag === "r" ? (mul ? ["étire-la ou fais-lui faire demi-tour autour de 0", "étire-la ou fais-la tourner"] : ["fais-la glisser à gauche ou à droite", "fais-la glisser"]) : ["que devient " + z(p) + " " + s0 + " " + z(q) + " ?"]);
      else D.head(ctx, W, [[z(p) + " " + s0 + " " + z(q), D.INK], ["  →  ", D.MUT], [z(fp) + " " + s1 + " " + z(fq), colr]], s0 === "=" ? ["deux nombres égaux : prends-en deux différents", "prends deux nombres différents"] : mul && !st.K ? ["× 0 : tout est écrasé sur 0, il n'y a plus d'ordre", "× 0 : tout est écrasé sur 0"] : inv ? [op() + " : le sens de l'inégalité est inversé", op() + " : le sens est inversé"] : [op() + " : le sens de l'inégalité est conservé", op() + " : le sens est conservé"], null, 1, colr);
      /* ---- la scène ---- */
      D.card(ctx, 10, 90, W - 20, 408); var X0 = W / 2, half = W / 2 - 36, un = half / st.Rg, yt = 156, yc = 360, e = Math.min(0.62, 98 / half), ya = yc + 25, X = function(v){ return X0 + v * un; }, cs = Math.cos(st.th), sn = Math.sin(st.th), hb = 11.5 / e, L = Ls(); G = {X: X, X0: X0, un: un, yc: yc, e: e, H: []};
      function P(a, b){ var l = a * st.s * un; return [X0 + st.sh * un + l * cs + b * sn, yc - e * l * sn + e * b * cs]; }
      /* avant : la droite du haut */
      D.T(ctx, "avant", 24, 108, {s: 14, w: 800, c: D.MUT, a: "left"}); axe(ctx, yt, X, un, half, X0, [X(p), X(q)], 1, mob); deux(ctx, X(p), "p = " + z(p), X(q), "q = " + z(q), 129, 14, W);
      /* flèches de correspondance : du haut vers les repères de la règle */
      var r = mob ? 12.5 : 14.5, A = P(p, 0), B = P(q, 0), serre = Math.abs(A[0] - B[0]) < 2 * r + 3 && Math.abs(A[1] - B[1]) < 2 * r + 3, ha = 40, hbq = serre ? 40 + 2 * r + 4 : 40;
      if (st.link > 0) [[p, A, ha, D.BLUE], [q, B, hbq, D.OTX]].forEach(function(o){ var x0 = X(o[0]), x1 = o[1][0], y0 = yt + 12, y1 = o[1][1] - o[2] - r - 5, ym = (y0 + y1) / 2, g = on && t > 12 && t < 15 ? 3.4 : 2.4; ctx.save(); ctx.globalAlpha = 0.85 * st.link; ctx.strokeStyle = o[3]; ctx.lineWidth = g; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0, ym, x1, ym, x1, y1 - 7); ctx.stroke(); ctx.setLineDash([]); D.arrow(ctx, x1, y1 - 9, x1, y1, o[3], g, 10); ctx.restore(); });
      [["p", p, D.BLUE], ["q", q, QC]].forEach(function(o){ G.H.push([o[0], X(o[1]), yt]); if (st.drag === o[0]) D.appel(ctx, X(o[1]), yt, 9, o[2], st.T); D.dot(ctx, X(o[1]), yt, o[2], 7); });
      /* après : la droite du bas, puis la règle posée au-dessus */
      var al = res ? 1 : D.clamp(1 - Math.abs(sn) * 7, 0, 1); axe(ctx, ya, X, un, half, X0, res ? [X(fp), X(fq)] : [], al, mob);
      if (res){ D.line(ctx, [[X(fp), yc + 18], [X(fp), ya + 30]], D.BLUE, 2.2); D.line(ctx, [[X(fq), yc + 18], [X(fq), ya + 30]], D.OTX, 2.2); }
      if (tourne) [[p, D.BLUE], [q, D.OTX]].forEach(function(o){ if (!o[0]) return; var N = 40, Q = [], l = o[0] * st.s * un; for (i = 0; i <= N; i++){ var a = st.th * i / N; Q.push([X0 + l * Math.cos(a), yc - e * l * Math.sin(a)]); } ctx.save(); ctx.globalAlpha = 0.55; D.line(ctx, Q, o[1], 2.2, [3, 5]); ctx.restore(); });
      var C = [P(-L, -hb), P(0, -hb), P(L, -hb), P(L, hb), P(0, hb), P(-L, hb)];
      function poly(I, dy){ ctx.beginPath(); I.forEach(function(j, n){ n ? ctx.lineTo(C[j][0], C[j][1] + dy) : ctx.moveTo(C[j][0], C[j][1] + dy); }); ctx.closePath(); }
      if (st.s > 0.01) D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 5; } poly([0, 2, 3, 5], 6); ctx.fillStyle = dk ? "#1d2a42" : "#a98d5f"; ctx.fill(); ctx.restore(); for (i = 5; i > 0; i--){ poly([0, 2, 3, 5], i); ctx.fillStyle = dk ? "#22314c" : "#b89c6d"; ctx.fill(); }
        poly([0, 1, 4, 5], 0); ctx.fillStyle = dk ? "#33476a" : "#dbe5f2"; ctx.fill(); poly([1, 2, 3, 4], 0); ctx.fillStyle = dk ? "#5a5140" : "#f8ecd3"; ctx.fill(); poly([0, 2, 3, 5], 0); ctx.strokeStyle = dk ? "#8097bd" : "#8d7449"; ctx.lineWidth = 1.2; ctx.stroke();
        var n = Math.floor(L); for (i = -n; i <= n; i++) D.line(ctx, [P(i, hb * 0.94), P(i, i ? hb * 0.42 : -hb * 0.94)], dk ? "#c3d1e8" : "#6d5832", i ? 1.4 : 1.8); });
      /* signes des deux moitiés de la règle */
      var li = st.s * un * L; if (li > 60) [["+", 1, dk ? "#f3d9a4" : "#8a6420"], ["−", -1, dk ? "#c3d1e8" : "#46618a"]].forEach(function(o){ var w = [0.5, 0.28, 0.74].map(function(f){ return P(o[1] * L * f, 0); }).filter(function(w){ return Math.hypot(w[0] - X0 - st.sh * un, w[1] - yc) > 17 && [[A, ha], [B, hbq], [P(L, 0), 0]].every(function(o){ return Math.abs(w[0] - o[0][0]) > r + 8 || w[1] > o[0][1] + 15 || w[1] < o[0][1] - o[1] - r - 12; }); })[0]; if (w) D.raw(ctx, function(){ D.T(ctx, o[0], w[0], w[1], {s: 17, w: 800, c: o[2]}); }); });
      /* axe de rotation en 0 */
      var O = [X0 + st.sh * un, yc]; D.raw(ctx, function(){ var gm = dk ? "#8ea0bd" : "#64748a"; D.disc(ctx, O[0], O[1] + 1, 7.5, "rgba(15,27,45,.25)"); ctx.fillStyle = D.rad(ctx, O[0] - 2, O[1] - 2, 0, 9, [[0, "#f3f6fa"], [0.5, D.shade(gm, 0.25)], [1, D.shade(gm, -0.25)]]); ctx.beginPath(); ctx.arc(O[0], O[1], 7, 0, 6.2832); ctx.fill(); D.disc(ctx, O[0], O[1], 2, dk ? "#1d2a42" : "#33445f"); });
      /* poignée au bout « + » de la règle */
      var K1 = P(L, 0); G.H.push(["r", K1[0], K1[1]]); G.x0 = Math.min(C[0][0], C[2][0]); G.x1 = Math.max(C[0][0], C[2][0]); if (!on && !st.vu || st.drag === "r") D.appel(ctx, K1[0], K1[1], 9, D.INK, st.T);
      /* repères piqués sur la règle : du plus loin au plus proche */
      var chute = on && t < 1.1 ? (1 - D.ease(D.u(t, 0.15, 1.05))) * (yc - yt - ha) : 0; function rep(P0, hs, col, txt){ P0 = [P0[0], P0[1] - chute]; D.raw(ctx, function(){ var cn = dk ? D.nt(ctx, col) : col, y = P0[1] - hs; ctx.fillStyle = "rgba(15,27,45,.22)"; ctx.beginPath(); ctx.ellipse(P0[0] + 4, P0[1] + chute + 1.5, 7, 3, 0, 0, 6.2832); ctx.fill(); D.line(ctx, [[P0[0], P0[1]], [P0[0], y]], dk ? "#c3d1e8" : "#4b5a70", 3); D.line(ctx, [[P0[0] - 0.7, P0[1] - 1], [P0[0] - 0.7, y]], "rgba(255,255,255,.55)", 1); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; } ctx.fillStyle = D.rad(ctx, P0[0] - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, D.shade(cn, 0.3)], [0.55, cn], [1, D.shade(cn, -0.25)]]); ctx.beginPath(); ctx.arc(P0[0], y, r, 0, 6.2832); ctx.fill(); ctx.restore(); D.T(ctx, txt, P0[0], y + 0.5, {s: mob ? 13 : 15, w: 800, c: dk ? "#0f1b2d" : "#ffffff"}); }); }
      var bas = K1[1] > Math.max(A[1], B[1]) + 0.5; if (!bas) D.dot(ctx, K1[0], K1[1], D.INK, 7); if (!serre && A[1] <= B[1]){ rep(A, ha, D.BLUE, z(p)); rep(B, hbq, QC, z(q)); } else { rep(B, hbq, QC, z(q)); rep(A, ha, D.BLUE, z(p)); } if (bas) D.dot(ctx, K1[0], K1[1], D.INK, 7);
      if (res) deux(ctx, X(fp), z(fp), X(fq), z(fq), ya + 42, 17, W);
      D.T(ctx, res ? "après " + op() : "après " + op() + " : ?", X0, 483, {s: 14, w: 800, c: D.MUT});
      /* ---- l'inégalité : son signe tourne avec la règle ---- */
      D.card(ctx, 10, 506, W - 20, 104); var sz = mob ? 23 : 30, y = 548, a0 = s0 === ">" ? PI : 0, w0 = D.tw(ctx, z(p) + z(q), sz, 800) + sz * 1.4, x0 = mob ? 24 + w0 / 2 : W * 0.21, tA = res ? z(fp) : "?", tB = res ? z(fq) : "?", w1 = D.tw(ctx, tA + tB, sz, 800) + sz * 1.4, x1 = mob ? W - 24 - w1 / 2 : W * 0.79, m0 = x0 + w0 / 2 + 10, m1 = x1 - w1 / 2 - 10;
      rel(ctx, z(p), z(q), x0, y, sz, a0, s0 === "=", D.INK); D.arrow(ctx, m0, y + 9, m1, y + 9, D.MUT, 2.4, 10); D.T(ctx, op(), (m0 + m1) / 2, y - 9, {s: mob ? 15 : 18, w: 800, c: D.INK});
      rel(ctx, tA, tB, x1, y, sz, a0 + (mul ? st.th : tourne ? st.th : 0), res && s1 === "=" || !res && s0 === "=", res ? colr : D.MUT);
      D.fit(ctx, s0 === "=" && res ? ["les deux nombres sont égaux : leurs images aussi"] : !res ? [bouge + (pose0 ? " : que va devenir le signe ?" : retour ? "" : " : regarde le signe"), bouge] : mul ? (!st.K ? ["la règle est réduite à un point : on ne multiplie jamais une inégalité par 0", "on ne multiplie pas une inégalité par 0"] : st.K === 1 ? ["× 1 : rien ne bouge, le signe non plus"] : st.K > 0 ? ["la règle s'étire sans tourner : le signe ne change pas", "règle étirée, pas tournée : même signe"] : ["la règle a fait demi-tour : le signe se retourne avec elle", "demi-tour de la règle, demi-tour du signe"]) : st.K ? ["la règle glisse sans tourner : le signe ne change pas", "règle glissée, pas tournée : même signe"] : ["+ 0 : rien ne bouge, le signe non plus"], W / 2, 590, W - 44, {s: 14.5, w: 700, c: res ? colr : D.MUT});
      V.end();
      /* ---- cases et note ---- */
      function ht(v){ return v.replace("<", "&lt;").replace(">", "&gt;"); }
      ro.set(0, ht(z(p) + " " + s0 + " " + z(q))); ro.set(1, op()); ro.set(2, res ? ht(z(fp) + " " + s1 + " " + z(fq)) : "?"); ro.set(3, !res ? "?" : s0 === "=" || s1 === "=" ? "égalité" : inv ? "inversé" : "conservé");
      if (!res) nt("Les repères gardent leur nombre de départ. Leur image se lit sous la règle, sur la droite graduée du bas, quand la règle est posée.");
      else if (s0 === "=") nt("p et q sont égaux : choisis deux nombres différents pour comparer leur ordre.");
      else if (inv) nt("Même règle pour diviser par un négatif. Exemple : −2x &gt; 6, on divise par −2, donc x &lt; −3.", "warn");
      else if (mul && !st.K) nt("Multiplier par 0 donne 0 = 0 : l'ordre est perdu. On ne le fait jamais dans une inéquation.", "warn");
      else nt(mul ? "Multiplier ou diviser par un nombre positif garde le sens. Exemple : 2x &gt; 6 donne x &gt; 3." : "Ajouter ou soustraire un même nombre garde le sens. Exemple : x + 2 &gt; 6 donne x &gt; 4, en enlevant 2 des deux côtés.", "ok");
    }
    start(); k.draw(function(){ st.wake = 6; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else vers(dt);
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c05-signe> */
SFA.sim({
  id:"m3-c05-tolerance", ch:"c05", tag:"Tolérance", titre:"Pièce usinée : dans la tolérance ?",
  resume:"Une tige doit mesurer 10 mm à ± t près. Mesure-la : conforme ou rebut ?",
  but:"Règle la tolérance t et fais glisser la tige dans le gabarit (ou règle la mesure). Regarde aussi le lot de 8 pièces : combien sont conformes ? Vérifie que « conforme » correspond à 10 − t ≤ x ≤ 10 + t.",
  aRetenir:"Une double inégalité 10 − t ≤ x ≤ 10 + t décrit un intervalle fermé [10 − t ; 10 + t]. Les bornes sont incluses : une pièce exactement à 10,05 mm est conforme si t = 0,05.",
  piege:"« À ±0,05 près » ne signifie pas « entre 0 et 0,05 » : la mesure peut être plus petite ou plus grande que 10.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.74}), P=S.draw.palette, T=S.draw.tint;
    var t=k.slider("Tolérance t",0.05,0.30,0.05,0.1,"mm"), x=k.slider("Mesure x",9.6,10.4,0.05,10.15,"mm");
    var lot=[9.78,9.91,9.96,10.0,10.03,10.07,10.12,10.24];
    var ro=k.readouts(["Intervalle conforme","Mesure","Lot de 8 pièces"]); var nt=k.note(""); var geo={};
    M3.drag(c,function(){ return geo.X?[{id:"x",x:geo.X(x.value),y:geo.y,r:9999}]:[]; },function(id,p){ x.set(M3.snap(9.6+(p.x-26)/(c.W-52)*0.8,0.05,9.6,10.4)); k.redraw(); });
    k.draw(function(){
      c.clear(); var ctx=c.ctx, Tt=t.value, X=x.value, lo=Math.round((10-Tt)*100)/100, hi=Math.round((10+Tt)*100)/100, ok=X>=lo-1e-9&&X<=hi+1e-9, fs=M3.sz(c,15), col=ok?P.green:P.red;
      function inT(v){ return v>=lo-1e-9&&v<=hi+1e-9; }
      var Xf=function(v){ return 26+(v-9.6)/0.8*(c.W-52); };
      /* gabarit : zones rebut / conforme */
      var gy=c.H*0.17, gh=c.H*0.4;
      ctx.fillStyle=T(P.red,0.08); ctx.fillRect(Xf(9.6),gy,Xf(lo)-Xf(9.6),gh); ctx.fillRect(Xf(hi),gy,Xf(10.4)-Xf(hi),gh);
      ctx.fillStyle=T(P.green,0.15); ctx.fillRect(Xf(lo),gy,Xf(hi)-Xf(lo),gh);
      ctx.save(); ctx.strokeStyle=P.green; ctx.lineWidth=2.4; ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(Xf(lo),gy); ctx.lineTo(Xf(lo),gy+gh); ctx.moveTo(Xf(hi),gy); ctx.lineTo(Xf(hi),gy+gh); ctx.stroke(); ctx.restore();
      S.draw.label(c,"conforme",(Xf(lo)+Xf(hi))/2,gy+14,{color:P.green,size:fs-2});
      if(Xf(lo)-Xf(9.6)>70) S.draw.label(c,"trop court",(Xf(9.6)+Xf(lo))/2,gy+14,{color:P.red,size:fs-2});
      if(Xf(10.4)-Xf(hi)>70) S.draw.label(c,"trop long",(Xf(hi)+Xf(10.4))/2,gy+14,{color:P.red,size:fs-2});
      /* la tige : un cylindre gris qui entre dans le gabarit par la gauche */
      var ry=gy+gh*0.6, rh=Math.min(30,gh*0.34), rx0=-10, rx1=Xf(X);
      var g=ctx.createLinearGradient(0,ry-rh/2,0,ry+rh/2); g.addColorStop(0,"#eef2f7"); g.addColorStop(0.45,"#b8c3d1"); g.addColorStop(1,"#7f8da0");
      S.draw.rrect(c,rx0,ry-rh/2,rx1-rx0,rh,rh/3); ctx.fillStyle=g; ctx.fill(); ctx.lineWidth=2; ctx.strokeStyle=col; ctx.stroke();
      M3.handle(c,rx1,ry,col,false,9); geo.y=Xf(10)*0+ry;
      S.draw.text(c,ok?"CONFORME":"REBUT",c.W/2,gy-4,{size:fs+6,color:col,base:"alphabetic"});
      /* graduation en mm */
      var yl=c.H*0.7;
      var X0=M3.nline(c,S,{x0:9.6,x1:10.4,y:yl,step:0.1,dec:1,from:lo,to:hi,fo:false,too:false,mark:X,markColor:col,color:P.green,markText:S.fmt(X,2)+" mm",marks:[]}); geo.X=X0;
      /* le lot de 8 pièces */
      var n=0; lot.forEach(function(v){ var o=inT(v); if(o) n++; S.draw.dot(c,X0(v),yl+34,5.5,o?P.green:P.red); });
      S.draw.text(c,"Lot de 8 pièces mesurées : "+n+" conformes, "+(8-n)+" rebuts",c.W/2,c.H-14,{size:fs-2,color:P.grey,weight:700});
      ro.set(0,"["+S.fmt(lo,2)+" ; "+S.fmt(hi,2)+"]"); ro.set(1,S.fmt(X,2)+" mm"); ro.set(2,n+" conformes");
      nt.set(ok?S.fmt(lo,2)+" ≤ "+S.fmt(X,2)+" ≤ "+S.fmt(hi,2)+" : les deux inégalités sont vraies.":(X<lo?S.fmt(X,2)+" < "+S.fmt(lo,2)+" : trop petite.":S.fmt(X,2)+" > "+S.fmt(hi,2)+" : trop grande."),ok?"ok":"warn");
    });
  }
});
