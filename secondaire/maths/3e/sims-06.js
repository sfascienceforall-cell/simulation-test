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
/* Chapitre 6 : systèmes de deux équations du premier degré */
window.M3 = window.M3 || {};
M3.eqXY = function(a,b,c,S){
  var s="", f=function(v){return S.fmt(Math.abs(v),2);};
  if(a!==0) s+=(a===1?"":a===-1?"−":S.fmt(a,2))+"x";
  if(b!==0){ if(s==="") s+=(b===1?"":b===-1?"−":S.fmt(b,2))+"y"; else s+=(b<0?" − ":" + ")+(Math.abs(b)===1?"":f(b))+"y"; }
  if(s==="") s="0";
  return s+" = "+S.fmt(c,2);
};
M3.drawXY = function(c,ax,a,b,cc,col,S){
  if(b!==0) S.draw.fn(c,ax,function(x){return (cc-a*x)/b;},col,3);
  else if(a!==0) S.draw.line(c,ax.X(cc/a),ax.T,ax.X(cc/a),ax.B,col,3);
};
M3.solve2 = function(a1,b1,c1,a2,b2,c2){
  var det=a1*b2-a2*b1;
  if(det!==0) return {kind:"one",x:(c1*b2-c2*b1)/det,y:(a1*c2-a2*c1)/det};
  if(a1===0&&b1===0&&c1!==0||a2===0&&b2===0&&c2!==0) return {kind:"none"};
  if(a1===0&&b1===0&&a2===0&&b2===0) return c1===0&&c2===0?{kind:"inf"}:{kind:"none"};
  if(a1===0&&b1===0) return c1===0?{kind:"inf"}:{kind:"none"};
  if(a2===0&&b2===0) return c2===0?{kind:"inf"}:{kind:"none"};
  return (a1*c2===a2*c1&&b1*c2===b2*c1)?{kind:"inf"}:{kind:"none"};
};
/* <v8 m3-c06-intersection> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux cyclistes roulent l'un vers l'autre ; un rendez-vous (x ; y) = une heure et un lieu. Chacun y est si son équation est vraie : le point commun des deux droites est le seul rendez-vous où les deux y sont */
function n2(v, d){ return D.nz(v, d == null ? 2 : d); }
function sig(v, d){ return D.sg(v, d == null ? 2 : d); }
function pdc(a, b){ while (b){ var r = a % b; a = b; b = r; } return a; }
SFA.sim({
  id: "m3-c06-intersection", ch: "c06", tag: "Graphique", titre: "Deux droites, un couple solution",
  resume: "Deux cyclistes roulent l'un vers l'autre : l'heure et le lieu où ils se rejoignent, c'est le point commun de deux droites.",
  but: "x est le temps en heures, y la position sur la route en kilomètres. Fais glisser le point du graphe, ou le drapeau sur la route, pour proposer un rendez-vous (x ; y). Trouve celui où les deux cyclistes sont présents, puis change les vitesses.",
  aRetenir: "Un couple (x ; y) est solution du système s'il vérifie les deux équations à la fois : c'est le point d'intersection des deux droites.",
  piege: "Une solution est un couple : donner seulement x (ou seulement y) ne suffit pas. Et un point placé sur une seule des deux droites ne vérifie qu'une seule équation.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 25.8, CA = D.BLUE, CB = D.ORANGE, CT = D.OTX;
    var st = {va: 20, vb: 10, d: 60, x: 1, y: 20, ex: false, al: 1, plein: 1, T: 0, drag: "", wake: 5, anim: null};
    var sa = k.slider("Vitesse du cycliste bleu", 10, 30, 5, 20, "km/h", function(v){ stop(); st.va = v; borne(); }), sb = k.slider("Vitesse du cycliste orange", 10, 30, 5, 10, "km/h", function(v){ stop(); st.vb = v; borne(); }), sd = k.slider("Distance entre les deux villages", 30, 90, 10, 60, "km", function(v){ stop(); st.d = v; borne(); });
    k.button("Montrer le point commun", function(){ stop(); st.anim = {t: 0, x: st.x, y: st.y}; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Équation 1 (bleu)", "Équation 2 (orange)", "Rendez-vous essayé", "Solution (x ; y)"]), nt = D.note(k);
    function xs(){ return st.d / (st.va + st.vb); } function xm(){ return st.d / Math.max(st.va, st.vb); }
    function stop(){ if (demo.on){ if (st.al < 0.5){ if (st.x < 0.5) st.x = 1; st.y = Math.round(st.va * st.x); } st.x = Math.round(st.x * 10) / 10; st.y = Math.round(st.y); } demo.stop(); st.al = 1; st.plein = 1; st.anim = null; st.wake = 5; }
    /* nouveau réglage : le rendez-vous reste où il est, dans le cadre */
    function borne(){ st.ex = false; st.x = D.clamp(Math.round(st.x * 10) / 10, 0, Math.floor(xm() * 10) / 10); st.y = D.clamp(Math.round(st.y), 0, st.d); }
    function start(){ st.va = 20; st.vb = 10; st.d = 60; sa.set(20); sb.set(10); sd.set(60); st.anim = null; st.ex = false; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var z = t > 16.6 && t < 21; st.x = z ? 2 + (D.ease(D.u(t, 16.6, 18.2)) - D.ease(D.u(t, 20.1, 20.9))) : D.u(t, 0.2, 1.9) + D.u(t, 6.9, 8.6); if (t > 18.2 && t < 20.1) st.x = 3; st.ex = t >= 8.6 && (t <= 16.6 || t >= 20.9);
      st.y = t < 6.9 ? 20 + 30 * D.ease(D.u(t, 4.5, 5.2)) : z ? 20 * st.x : 40; if (st.ex) st.x = 2, st.y = 40; st.al = t < 6.9 ? D.u(t, 1.9, 2.3) - D.u(t, 6.7, 6.9) : D.u(t, 8.5, 8.8); st.plein = D.u(t, 12.4, 13.6); }
    function titre(t){ return D.titre(t, [[0, "Où et quand se rejoignent-ils ?", ["deux cyclistes partent l'un vers l'autre"]],
        [1.9, "À 1 h, au km 20 ?", ["le bleu y est, l'orange est encore au km 50"]],
        [4.5, "À 1 h, au km 50 ?", ["l'orange y est, le bleu n'est qu'au km 20"]],
        [6.9, "On les laisse rouler", ["chaque point avance sur sa droite"]],
        [8.6, [["Rendez-vous : 2 h, km 40", D.GREEN]], ["les deux équations sont vraies en même temps", "les deux équations sont vraies"]],
        [12.4, "Par le calcul : 20x = 60 − 10x", ["30x = 60, donc x = 2 ; puis y = 20 × 2 = 40"]],
        [16.4, "Et plus loin sur la droite bleue ?", ["le point suit le cycliste bleu"]],
        [18.2, "À 3 h, au km 60 ?", ["le bleu y est, l'orange est déjà au km 30"]],
        [20.9, [["Solution : le couple (2 ; 40)", D.GREEN]], ["un seul point sur les deux droites : une heure et un lieu", "un seul point sur les deux droites"]]]); }
    /* ---- gestes : le point du graphe (heure et lieu), le drapeau (lieu), un cycliste (heure) ---- */
    function pose(x, y, px){ var X = xs(), Y = st.va * X, a = G.a; st.ex = false; st.anim = null;
      if (Math.hypot(a.X(x) - a.X(X), a.Y(y) - a.Y(Y)) < px){ st.x = X; st.y = Y; st.ex = true; return; }
      st.x = D.clamp(Math.round(x * 10) / 10, 0, Math.floor(xm() * 10 + 1e-6) / 10); var y1 = st.va * st.x, y2 = st.d - st.vb * st.x, e1 = Math.abs(a.Y(y) - a.Y(y1)), e2 = Math.abs(a.Y(y) - a.Y(y2)); st.y = e1 < 7 && e1 <= e2 ? y1 : e2 < 7 ? y2 : D.clamp(Math.round(y), 0, st.d); if (Math.abs(y1 - y2) < 1e-6 && Math.abs(st.y - y1) < 1e-6) st.ex = true; }
    c.pointer(function(type, e){ if (type !== "move") st.wake = 5; var p = V.pt(e), h = "", a = G.a; if (!a) return;
      if (Math.hypot(p.x - a.X(st.x), p.y - a.Y(st.y)) < 22 || D.inBox([a.L, a.T, a.R, a.B], p, 6)) h = "m"; else if (Math.abs(p.x - G.fx) < 17 && D.inBox(G.route, p)) h = "f"; else (G.cy || []).forEach(function(R, i){ if (D.inBox(R, p)) h = "c" + i; });
      if (type === "move"){ c.cv.style.cursor = !h ? "default" : h === "m" ? "move" : "ew-resize"; return; }
      if (type === "down"){ if (!h) return; stop(); st.drag = h; st.off = h === "f" ? G.fx - p.x : h[0] === "c" ? G.cx[+h[1]] - p.x : 0; }
      if (type === "up"){ st.drag = ""; return; } if (!st.drag) return;
      if (st.drag === "m") pose(a.ix(p.x), a.iy(p.y), 13); else { var km = D.clamp((p.x + st.off - G.r0) / (G.r1 - G.r0) * st.d, 0, st.d); if (st.drag === "f") pose(st.x, km, 7); else pose(st.drag === "c0" ? km / st.va : (st.d - km) / st.vb, st.y, 7); } k.redraw(); });
    /* ---- dessin ---- */
    /* cycliste vu de profil : le bord avant de la roue avant est en (x, y), L = longueur ; sens 1 vers la droite, −1 vers la gauche ; km = distance parcourue en px */
    function cycliste(ctx, x, y, L, sens, col, dist, tenue){ D.raw(ctx, function(){ var dk = D.dk(ctx), r = 0.19, FW = [-0.19, -0.19], RW = [-0.81, -0.19], bb = [-0.53, -0.23], seat = [-0.625, -0.52], ht = [-0.3, -0.53], hb = [-0.275, -0.43], hand = [-0.225, -0.585], hip = [-0.625, -0.575], sh = [-0.4, -0.83], a = dist / (r * L), q = a * 0.42, met = dk ? "#a9b8d0" : "#4a5a70";
        ctx.save(); ctx.translate(x, y); ctx.scale(sens * L, L); ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.ellipse(-0.5, 0, 0.5, 0.028, 0, 0, 6.2832); ctx.fillStyle = "rgba(15,27,45,.2)"; ctx.fill();
        function l(P, c0, w){ ctx.strokeStyle = c0; ctx.lineWidth = w; ctx.beginPath(); P.forEach(function(z, i){ if (i) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.stroke(); }
        function jambe(an, c1, c2){ var f = [bb[0] + 0.085 * Math.cos(an), bb[1] + 0.085 * Math.sin(an)], an2 = [f[0] - 0.025, f[1] - 0.045], dx = an2[0] - hip[0], dy = an2[1] - hip[1], d = Math.min(Math.hypot(dx, dy), 0.519), h = Math.sqrt(0.26 * 0.26 - d * d / 4), kn = [hip[0] + dx / 2 + dy / d * h, hip[1] + dy / 2 - dx / d * h]; l([bb, f], met, 0.024); l([hip, [D.lerp(hip[0], kn[0], 0.7), D.lerp(hip[1], kn[1], 0.7)]], c1, 0.088); l([[D.lerp(hip[0], kn[0], 0.7), D.lerp(hip[1], kn[1], 0.7)], kn, an2], c2, 0.058); l([[f[0] - 0.045, f[1] - 0.014], [f[0] + 0.05, f[1] - 0.01]], dk ? "#dfe8f6" : "#26334a", 0.04); }
        jambe(q + Math.PI, dk ? "#3f5070" : "#1d293c", "#a8744a");
        [RW, FW].forEach(function(w){ ctx.beginPath(); ctx.arc(w[0], w[1], r - 0.012, 0, 6.2832); ctx.strokeStyle = dk ? "#cfdaea" : "#26334a"; ctx.lineWidth = 0.026; ctx.stroke(); ctx.beginPath(); ctx.arc(w[0], w[1], r - 0.034, 0, 6.2832); ctx.strokeStyle = dk ? "#6f82a3" : "#b4c0cf"; ctx.lineWidth = 0.014; ctx.stroke(); for (var i = 0; i < 9; i++){ var b = a + i * 0.698; l([[w[0] + 0.02 * Math.cos(b), w[1] + 0.02 * Math.sin(b)], [w[0] + (r - 0.036) * Math.cos(b), w[1] + (r - 0.036) * Math.sin(b)]], dk ? "rgba(180,198,226,.55)" : "rgba(74,90,112,.5)", 0.007); } ctx.beginPath(); ctx.arc(w[0], w[1], 0.022, 0, 6.2832); ctx.fillStyle = met; ctx.fill(); });
        l([RW, seat], D.shade(col, -0.22), 0.026); l([RW, bb], D.shade(col, -0.22), 0.028); l([seat, bb, hb], col, 0.042); l([[seat[0] + 0.005, seat[1] + 0.03], ht], col, 0.038); l([ht, hb, FW], D.shade(col, -0.15), 0.034); l([ht, [-0.285, -0.57], hand], met, 0.026); l([[seat[0] - 0.055, seat[1] - 0.022], [seat[0] + 0.05, seat[1] - 0.026]], dk ? "#dfe8f6" : "#26334a", 0.036); ctx.beginPath(); ctx.arc(bb[0], bb[1], 0.042, 0, 6.2832); ctx.strokeStyle = met; ctx.lineWidth = 0.016; ctx.stroke();
        jambe(q, dk ? "#54688f" : "#2b3a52", "#c98d5e");
        l([hip, sh], D.shade(tenue, -0.12), 0.15); l([[hip[0] + 0.02, hip[1] - 0.05], [sh[0] - 0.01, sh[1] - 0.012]], tenue, 0.112); l([[hip[0] + 0.0, hip[1] - 0.09], [sh[0] - 0.045, sh[1] - 0.02]], D.shade(tenue, 0.35), 0.026);
        l([[sh[0], sh[1] + 0.02], [-0.335, -0.7]], D.shade(tenue, -0.06), 0.068); l([[-0.335, -0.7], hand], "#c98d5e", 0.046);
        l([sh, [-0.36, -0.9]], "#b97f52", 0.055); ctx.beginPath(); ctx.arc(-0.33, -0.945, 0.066, 0, 6.2832); ctx.fillStyle = "#d29a6a"; ctx.fill(); ctx.beginPath(); ctx.ellipse(-0.342, -0.97, 0.09, 0.066, -0.14, Math.PI * 0.98, Math.PI * 2.04); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, -1.04, 0, -0.95, [[0, D.shade(col, 0.5)], [1, col]]); ctx.fill(); ctx.restore(); }); }
    function badge(ctx, x, y, r, ok){ D.disc(ctx, x, y, r, ok ? D.GREEN : D.RED); D.raw(ctx, function(){ var w = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[x - r * 0.45, y + r * 0.05], [x - r * 0.1, y + r * 0.42], [x + r * 0.5, y - r * 0.38]], w, r * 0.26); else { D.line(ctx, [[x - r * 0.36, y - r * 0.36], [x + r * 0.36, y + r * 0.36]], w, r * 0.26); D.line(ctx, [[x + r * 0.36, y - r * 0.36], [x - r * 0.36, y + r * 0.36]], w, r * 0.26); } }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), i, va = st.va, vb = st.vb, d = st.d, x = st.x, y = st.y, X = xs(), Y = va * X, y1 = va * x, y2 = d - vb * x, vu = st.al > 0.5, ok1 = st.ex || Math.abs(y - y1) < 1e-6, ok2 = st.ex || Math.abs(y - y2) < 1e-6, ok = ok1 && ok2, SOL = "(" + n2(X) + " ; " + n2(Y) + ")", ap = Math.abs(X - +X.toFixed(2)) > 1e-9 || Math.abs(Y - +Y.toFixed(2)) > 1e-9, E1 = "y = " + va + "x", E2 = "y = " + d + " − " + vb + "x", fxe = !st.anim && !(on && (t >= 4.5 && t < 5.2 || t > 16.6 && t < 18.2 || t > 20.1 && t < 20.9)), xd = fxe && vu ? x : Math.round(x * 10) / 10, yd1 = va * xd, yd2 = d - vb * xd, g = pdc(d, va + vb), cal = on && t >= 12.6 && t < 16.4;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (st.anim) D.head(ctx, W, "Vers le point commun", ["le rendez-vous avance vers le croisement des droites", "vers le croisement des droites"]);
      else if (ok) D.head(ctx, W, [["Rendez-vous" + (ap ? " ≈ " : " : ") + n2(X) + " h, km " + n2(Y), D.GREEN]], ["les deux équations sont vraies en même temps", "les deux équations sont vraies"]);
      else D.head(ctx, W, "À " + n2(x) + " h, au km " + n2(y) + " ?", ok1 ? ["le bleu y est, l'orange est au km " + n2(y2)] : ok2 ? ["l'orange y est, le bleu est au km " + n2(y1)] : ["personne : le bleu est au km " + n2(y1) + ", l'orange au km " + n2(y2), "personne : bleu au km " + n2(y1) + ", orange au km " + n2(y2)]);
      /* ---- la route ---- */
      var yr = 90, hr = 176, LB = mob ? 74 : 92, r0 = 18 + LB, r1 = W - 18 - LB, Xr = function(v){ return r0 + v / d * (r1 - r0); }, sol = yr + 141, p1 = Xr(Math.min(d, y1)), p2 = Xr(Math.max(0, y2)), pf = Xr(y); D.card(ctx, 10, yr, W - 20, hr);
      ctx.save(); D.rr(ctx, 11, yr + 1, W - 22, hr - 2, 11); ctx.clip(); D.raw(ctx, function(){ function col(b0, h0, f, ph, cc){ ctx.beginPath(); ctx.moveTo(10, sol); for (var u = 10; u <= W - 10; u += 6) ctx.lineTo(u, b0 - h0 * (0.5 + 0.5 * Math.sin(u * f + ph))); ctx.lineTo(W - 10, sol); ctx.closePath(); ctx.fillStyle = cc; ctx.fill(); }
          col(sol - 26, 34, 0.013, 1.2, dk ? "#1a2a44" : "#eef3f4"); col(sol - 10, 22, 0.021, 4, dk ? "#1e3049" : "#e2ebe6"); ctx.fillStyle = D.lin(ctx, 0, sol - 14, 0, sol + 9, dk ? [[0, "#2b3a55"], [1, "#222f47"]] : [[0, "#c3ccd8"], [1, "#aab5c4"]]); ctx.fillRect(10, sol - 14, W - 20, 23); D.line(ctx, [[10, sol - 14], [W - 10, sol - 14]], dk ? "#4a5f84" : "#93a0b1", 1.2); D.line(ctx, [[10, sol + 9], [W - 10, sol + 9]], dk ? "#4a5f84" : "#93a0b1", 1.2); D.line(ctx, [[10, sol - 4], [W - 10, sol - 4]], dk ? "rgba(223,232,246,.35)" : "rgba(255,255,255,.9)", 1.8, [14, 12]); }); ctx.restore();
      var pk = d > 60 ? 20 : 10; for (i = 0; i <= d; i += pk){ D.line(ctx, [[Xr(i), sol + 9], [Xr(i), sol + 15]], D.MUT, 1.4); D.T(ctx, i, Xr(i), sol + 24, {s: 12.6, w: 700, c: D.MUT}); }
      D.T(ctx, "km", Xr(i - pk) + (mob ? 15 : 19), sol + 24, {s: 12.6, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "village A", 22, yr + 17, {s: 13.5, w: 800, a: "left"}); D.T(ctx, "village B", W - 22, yr + 17, {s: 13.5, w: 800, a: "right"}); D.T(ctx, "x" + (st.ex ? sig(x) : " = ") + n2(xd) + " h", W / 2, yr + 17, {s: mob ? 14.5 : 16, w: 800, c: ok && vu ? D.GREEN : D.INK});
      /* rendez-vous : le drapeau planté au kilomètre y, dessiné derrière les cyclistes */
      var cf = ok ? D.GREEN : D.INK, yh = mob ? sol - LB * 1.24 - 9 : yr + 26; G.fx = vu ? pf : -99; G.r0 = r0; G.r1 = r1; G.route = [12, yr + 24, W - 12, yr + hr];
      if (st.al > 0){ ctx.save(); ctx.globalAlpha = st.al; var dy = -26 * (1 - D.ease(st.al)), cr; D.raw(ctx, function(){ cr = D.nt(ctx, cf); ctx.beginPath(); ctx.ellipse(pf, sol + 1, 12, 3.6, 0, 0, 6.2832); ctx.fillStyle = D.rgba(cr, 0.35); ctx.fill(); D.line(ctx, [[pf, sol + 1 + dy], [pf, yh + dy]], cr, 3); var ds = pf > W - 80 ? -1 : 1; ctx.beginPath(); ctx.moveTo(pf, yh + dy); ctx.quadraticCurveTo(pf + ds * 14, yh - 5 + dy + 2 * Math.sin(st.T * 3), pf + ds * 27, yh + 3 + dy); ctx.lineTo(pf + ds * 21, yh + 9 + dy); ctx.lineTo(pf + ds * 27, yh + 15 + dy); ctx.quadraticCurveTo(pf + ds * 14, yh + 10 + dy, pf, yh + 15 + dy); ctx.closePath(); ctx.fillStyle = cr; ctx.fill(); }); ctx.restore(); if (!on && !ok) D.appel(ctx, pf, sol + 1, 9, D.INK, st.T); }
      cycliste(ctx, p2, sol - 11, LB * 0.97, -1, "#e08a1e", (d - y2) / d * (r1 - r0), "#d97a12"); cycliste(ctx, p1, sol + 3, LB, 1, "#2368b5", y1 / d * (r1 - r0), "#2a6cb0"); G.cx = [p1, p2]; G.cy = [[p1 - LB, sol - LB, p1, sol + 8], [p2, sol - LB, p2 + LB, sol + 8]];
      /* ---- le graphe ---- */
      var yg = yr + hr + 7, hg = 276, L = 52, R = W - 28, T = yg + 40, B = yg + hg - 42, XM = xm(), pas = XM > 6 ? 2 : XM > 2.6 ? 1 : XM > 1.2 ? 0.5 : 0.25, xt = [], yt = [], v; D.card(ctx, 10, yg, W - 20, hg);
      for (v = 0; v <= XM + 1e-6 && XM - v > -1e-6; v += pas) xt.push([v, n2(v)]); for (v = 0; v <= d; v += d > 60 ? 20 : 10) yt.push([v, String(v)]);
      D.T(ctx, "position y (km)", 22, yg + 17, {s: 13, w: 800, a: "left"}); var w2 = D.tag(ctx, E2, W - 20, yg + 17, {s: 13.5, c: CT, a: "right"}); D.tag(ctx, E1, W - 26 - w2, yg + 17, {s: 13.5, c: CA, a: "right"}); D.T(ctx, "temps x (h)", R + 2, B + 28, {s: 13, w: 800, a: "right"});
      var a = D.plot(ctx, {L: L, R: R, T: T, B: B, x0: 0, x1: XM, y0: 0, y1: d, xt: xt, yt: yt}); G.a = a;
      ctx.save(); ctx.beginPath(); ctx.rect(L - 2, T - 3, R - L + 6, B - T + 5); ctx.clip();
      [[0, va, CA], [d, -vb, CB]].forEach(function(l){ var P = function(q){ return [a.X(q), a.Y(l[0] + l[1] * q)]; }; ctx.save(); ctx.globalAlpha = 0.34 * st.plein; D.line(ctx, [P(0), P(XM)], l[2], 3.4); ctx.restore(); if (x > 0.01) D.line(ctx, [P(0), P(x)], l[2], 4.2); }); ctx.restore();
      var px = a.X(x), py = a.Y(y); D.line(ctx, [[px, T], [px, B]], D.rgba(D.nt(ctx, D.MUT), 0.7), 1.5, [3, 4]); D.disc(ctx, px, a.Y(D.clamp(y1, 0, d)), 6.5, CA); D.disc(ctx, px, a.Y(D.clamp(y2, 0, d)), 6.5, CB);
      if (st.al > 0){ ctx.save(); ctx.globalAlpha = st.al; D.line(ctx, [[L, py], [px, py]], cf, 1.8, [5, 4]); if (ok){ D.disc(ctx, px, py, 8, D.GREEN); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(px, py, 13, 0, 6.2832); ctx.stroke(); } else { D.raw(ctx, function(){ D.disc(ctx, px, py, 9, dk ? "#16243a" : "#ffffff"); }); ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, py, 9, 0, 6.2832); ctx.stroke(); }
        /* étiquette du couple : la place la plus dégagée */
        var tx = "(" + n2(x) + " ; " + n2(y) + ")", wq = D.tagW(ctx, tx, 14.5), best = null; [[22 + wq / 2, 0], [-22 - wq / 2, 0], [22 + wq / 2, -20], [22 + wq / 2, 20], [-22 - wq / 2, -20], [-22 - wq / 2, 20], [0, -32], [0, 32], [16 + wq / 2, 38], [16 + wq / 2, -38]].forEach(function(z, n){ var X0 = px + z[0], Y0 = py + z[1], pn = n * 0.15; if (X0 - wq / 2 < L + 3 || X0 + wq / 2 > R + 8) pn += 50; if (Y0 > B - 13 || Y0 < T + 10) pn += 50; [y1, y2].forEach(function(q){ if (Math.abs(X0 - px) < wq / 2 + 9 && Math.abs(a.Y(q) - Y0) < 20) pn += 9; }); if (z[0] < 0 && !z[1]) pn += 1.5; for (var u0 = -1; u0 <= 1; u0 += 0.2) [[va, 0], [-vb, d]].forEach(function(l){ if (Math.abs(a.Y(l[0] * a.ix(X0 + u0 * wq / 2) + l[1]) - Y0) < 14) pn += 1; }); if (!best || pn < best[2]) best = [X0, Y0, pn]; }); if (fxe) D.tag(ctx, tx, best[0], best[1], {s: 14.5, c: cf}); ctx.restore(); if (!on && !ok) D.appel(ctx, px, py, 12, D.INK, st.T); }
      /* ---- le couple dans les deux équations ---- */
      var ye = yg + hg + 7, he = 610 - ye; D.card(ctx, 10, ye, W - 20, he); var sx = st.ex && ap ? d / g + "/" + (va + vb) / g : n2(xd), L1 = va + " × " + sx + sig(yd1) + n2(yd1), L2 = d + " − " + vb + " × " + sx + sig(yd2) + n2(yd2), se = mob ? 14 : 16;
      var wl = function(E, l, o){ return D.tw(ctx, E + " : " + l + (o || !vu || !fxe ? "" : ", pas " + n2(y)), 12.6, 800); }, lg = Math.max(wl(E1, L1, ok1), wl(E2, L2, ok2)) <= W - 76;
      if (cal){ D.seg(ctx, [["20x", CA], [" = ", D.INK], ["60 − 10x", CT], [", donc 30x = 60", D.INK]], 24, ye + he * 0.29, se + 1, "left"); if (t > 13.9){ ctx.save(); ctx.globalAlpha = D.u(t, 13.9, 14.3); D.seg(ctx, [["x = 60 ÷ 30 = 2", D.GREEN], ["  puis  ", D.MUT], ["y = 20 × 2 = 40", D.GREEN]], 24, ye + he * 0.72, se + 1, "left"); ctx.restore(); } }
      else [[E1, L1, ok1, CA, y1], [E2, L2, ok2, CT, y2]].forEach(function(q, j){ var yy = ye + he * (0.29 + 0.43 * j), pq = q[2] || !vu || !fxe ? "" : ", pas " + n2(y); D.fit(ctx, (lg ? q[0] + " : " : "") + q[1] + pq, 24, yy, W - 76, {s: se, w: 800, c: q[3], a: "left"}); if (vu && fxe) badge(ctx, W - 34, yy, 9.5, q[2]); });
      V.end();
      /* ---- cases et note : la solution n'apparaît qu'une fois trouvée ---- */
      ro.set(0, E1); ro.set(1, E2); ro.set(2, vu && fxe ? "(" + n2(x) + " ; " + n2(y) + ")" : "?"); ro.set(3, ok && vu && fxe ? (ap ? "≈ " : "") + SOL : "?");
      var f = " Vitesses et distance d'exemple.", mn = Math.round(X * 60), hm = (mn >= 60 ? Math.floor(mn / 60) + " h " : "") + (mn % 60 ? mn % 60 + " min" : ""), eg = Math.abs(X * 60 - mn) < 1e-6 ? "=" : "≈";
      if (!vu || !fxe) nt("x est le temps en heures depuis le départ, y la position en kilomètres depuis le village A. Le bleu part du km 0, l'orange du km " + d + "." + f);
      else if (ok) nt("Les deux équations donnent le même y : " + va + "x = " + d + " − " + vb + "x, donc " + (va + vb) + "x = " + d + " et x" + sig(X) + n2(X) + " h" + (X % 1 > 1e-9 ? " (" + eg + " " + hm + ")" : "") + ". Puis y = " + va + "x" + sig(Y) + n2(Y) + " km. Le système s'écrit aussi : −" + va + "x + y = 0 et " + vb + "x + y = " + d + "." + f, "ok");
      else if (ok1 || ok2) nt("Le point est sur la droite " + (ok1 ? "bleue" : "orange") + " seulement : une équation vraie, l'autre fausse. Ce couple n'est pas solution du système." + f, "warn");
      else nt("Le point n'est sur aucune des deux droites : les deux équations sont fausses. Fais glisser le point jusqu'à une droite, puis jusqu'aux deux." + f, "warn");
    }
    start(); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(), q, X; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else if ((q = st.anim)){ q.t += dt; X = xs(); var u = D.ease(D.u(q.t, 0, 1.2)); st.x = D.lerp(q.x, X, u); st.y = D.lerp(q.y, st.va * X, u); if (u >= 1){ st.anim = null; st.x = X; st.y = st.va * X; st.ex = true; } }
      render(); }).play();
  }
});
})();
/* </v8 m3-c06-intersection> */
/* <v8 m3-c06-troiscas> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux trains sur deux voies parallèles, vus du dessus ; l'axe des kilomètres des voies est aussi l'axe y du graphe : chaque point est à la hauteur de l'avant du train */
var CASES = [{m: 1, b: 7}, {m: 2, b: 6}, {m: 2, b: 2}], MA = 2, BA = 2, XM = 10;
function n1(v){ return D.nz(v, 1); }
function dr(m, b){ return "y = " + (m ? (m === 1 ? "" : m) + "x" + (b ? " + " + b : "") : String(b)); }
function mb(m, b){ return dr(m, b).slice(4); }
function std(m, b){ return (m ? (m === 1 ? "−x + " : "−" + m + "x + ") : "") + "y = " + b; }
SFA.sim({
  id: "m3-c06-troiscas", ch: "c06", tag: "Trois cas", titre: "Une solution, aucune, ou une infinité ?",
  resume: "Deux trains sur deux voies parallèles : l'un rattrape l'autre une fois, jamais, ou ils roulent toujours côte à côte.",
  but: "Le train bleu roule selon y = 2x + 2 (x en minutes, y en kilomètres). Règle la vitesse et le départ du train orange, ou fais glisser les deux points de sa droite. Trouve les réglages qui donnent chacun des trois cas.",
  aRetenir: "Deux droites de pentes différentes sont sécantes : le système a une seule solution. Même pente, ordonnées à l'origine différentes : droites strictement parallèles, aucune solution. Même pente et même ordonnée à l'origine : droites confondues, une infinité de solutions.",
  piege: "Un système qui mène à 2 = 6 n'a pas « x = 0 » pour solution : il est impossible. Et une égalité toujours vraie, comme 2 = 2, veut dire une infinité de solutions, pas aucune.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 28.5, CA = D.BLUE, CB = D.ORANGE, CT = D.OTX;
    var st = {m: 1, b: 7, x: 0, cas: 0, vu: [0, 0, 0], rev: 0, T: 0, x0: 0, y0: 0, y1: 28, drag: "", pause: 0, plein: 1};
    var sm = k.slider("Vitesse du train orange (la pente)", 0, 3, 1, 1, "km/min", function(v){ stop(); st.m = v; reprend(); }), sb = k.slider("Départ du train orange (ordonnée à l'origine)", 0, 8, 1, 7, "km", function(v){ stop(); st.b = v; reprend(); });
    function cas(i){ stop(); st.m = CASES[i].m; st.b = CASES[i].b; sm.set(st.m); sb.set(st.b); reprend(); }
    k.button("Droites sécantes", function(){ cas(0); }); k.button("Strictement parallèles", function(){ cas(1); }); k.button("Confondues", function(){ cas(2); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Train bleu", "Train orange", "Pentes", "Solutions du système"]), nt = D.note(k);
    function stop(){ if (demo.on){ st.m = Math.round(st.m); st.b = Math.round(st.b); sm.set(st.m); sb.set(st.b); } demo.stop(); st.plein = 1; st.vu = [1, 1, 1]; st.rev = 1; }
    function reprend(){ st.x = 0; st.pause = 0; }
    function start(){ st.x0 = st.y0 = 0; st.y1 = 28; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var i = t < 8.8 ? 0 : t < 16.2 ? 1 : 2, e; st.cas = i;
      if (i === 0){ st.x = 5 * D.u(t, 0.2, 4) + 5 * D.u(t, 6.6, 8.5); st.rev = D.u(t, 4, 4.4); st.plein = D.u(t, 6.6, 8.4); }
      else if (i === 1){ st.x = 10 * D.u(t, 9.6, 14.6); st.rev = D.u(t, 12.2, 12.6); st.plein = D.u(t, 14.4, 15); }
      else { st.x = 10 * D.u(t, 17, 21.8); st.rev = D.u(t, 19.4, 19.8); st.plein = D.u(t, 21.6, 22.2); }
      e = D.ease(i === 1 ? D.u(t, 8.8, 9.5) : i === 2 ? D.u(t, 16.2, 16.9) : 1); var A = CASES[Math.max(0, i - 1)], B = CASES[i]; st.m = D.lerp(A.m, B.m, e); st.b = D.lerp(A.b, B.b, e); if (i === 0){ st.m = B.m; st.b = B.b; }
      st.vu = [D.u(t, 4, 4.4), D.u(t, 12.2, 12.6), D.u(t, 19.4, 19.8)]; sm.set(B.m); sb.set(B.b); }
    function titre(t){ return D.titre(t, [[0, "Le bleu rattrape-t-il l'orange ?", ["deux trains, deux équations, deux droites"]],
        [1.7, "Cas 1 : vitesses différentes", ["le bleu roule à 2 km/min, l'orange à 1 km/min", "bleu : 2 km/min, orange : 1 km/min"]],
        [4, [["Une seule solution : (5 ; 12)", D.GREEN]], ["à 5 min, les deux trains sont au km 12"]],
        [8.8, "Cas 2 : même vitesse", ["2 km/min tous les deux, l'orange a 4 km d'avance", "l'orange garde-t-il ses 4 km d'avance ?"]],
        [12.2, [["Aucune solution", D.RED]], ["toujours 4 km d'écart : les droites sont parallèles", "toujours 4 km d'écart : parallèles"]],
        [16.2, "Cas 3 : même vitesse, même départ", ["les deux trains partent du km 2, à 2 km/min", "départ du km 2, à 2 km/min"]],
        [19.4, [["Une infinité de solutions", D.VI]], ["toujours côte à côte : c'est la même droite"]],
        [23.4, "Une, aucune ou une infinité", ["compare les pentes, puis les ordonnées à l'origine", "compare les pentes, puis les départs"]]]); }
    /* ---- gestes : les deux points de la droite orange, le temps, les trois vignettes ---- */
    c.pointer(function(type, e){ var p = V.pt(e), h = "", i; if (!G.a) return;
      (G.h || []).forEach(function(q){ if (Math.hypot(p.x - q[0], p.y - q[1]) < 20) h = q[2]; }); if (!h) (G.v || []).forEach(function(R, j){ if (D.inBox(R, p)) h = "v" + j; }); if (!h && D.inBox([G.a.L - 6, G.a.T, G.a.R + 6, G.a.B + 8], p)) h = "x"; if (!h && D.inBox(G.tr, p)) h = "y";
      if (type === "move"){ c.cv.style.cursor = !h ? "default" : h[0] === "v" ? "pointer" : h === "x" ? "ew-resize" : "ns-resize"; return; }
      if (type === "down"){ if (!h) return; if (h[0] === "v"){ cas(+h[1]); k.redraw(); return; } stop(); st.drag = h; }
      if (type === "up"){ st.drag = ""; st.pause = 1.2; return; } if (!st.drag) return;
      if (st.drag === "b"){ st.b = D.clamp(Math.round(G.a.iy(p.y)), 0, 8); sb.set(st.b); } if (st.drag === "m"){ st.m = D.clamp(Math.round((G.a.iy(p.y) - st.b) / 8), 0, 3); sm.set(st.m); }
      if (st.drag === "x") st.x = D.clamp(G.a.ix(p.x), 0, XM); if (st.drag === "y") st.x = D.clamp((G.a.iy(p.y) - BA) / MA, 0, XM); k.redraw(); });
    /* ---- dessin ---- */
    /* train vu du dessus : l'avant est en (x, y), le convoi descend vers le bas */
    function train(ctx, x, y, w, len, col){ D.raw(ctx, function(){ var dk = D.dk(ctx), h = w / 2, lc = w * 3.5, q, y2; ctx.save(); ctx.translate(x, y);
        for (q = 0; q * (lc + 4) < len; q++){ y2 = q * (lc + 4); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 6; ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 2; if (q){ D.disc(ctx, 0, y2 - 2, 3, "#3a4657"); D.rr(ctx, -h, y2, w, lc, 5); } else { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(h * 0.62, 0, h, w * 0.5, h, w * 1.05); ctx.lineTo(h, lc - 4); ctx.quadraticCurveTo(h, lc, h - 4, lc); ctx.lineTo(-h + 4, lc); ctx.quadraticCurveTo(-h, lc, -h, lc - 4); ctx.lineTo(-h, w * 1.05); ctx.bezierCurveTo(-h, w * 0.5, -h * 0.62, 0, 0, 0); ctx.closePath(); }
          ctx.fillStyle = D.lin(ctx, -h, 0, h, 0, [[0, D.shade(col, -0.3)], [0.18, D.shade(col, 0.05)], [0.4, D.shade(col, 0.42)], [0.62, D.shade(col, 0.08)], [1, D.shade(col, -0.34)]]); ctx.fill(); ctx.restore();
          var a = q ? y2 + w * 0.35 : w * 1.45, b = y2 + lc - w * 0.35; ctx.fillStyle = "rgba(255,255,255,.2)"; D.rr(ctx, -h * 0.5, a, h, b - a, 4); ctx.fill(); ctx.fillStyle = "rgba(15,27,45,.28)"; D.rr(ctx, -h * 0.32, a + w * 0.2, h * 0.64, w * 0.42, 2); ctx.fill(); D.rr(ctx, -h * 0.32, b - w * 0.62, h * 0.64, w * 0.42, 2); ctx.fill(); }
        ctx.beginPath(); ctx.moveTo(-h * 0.5, w * 0.62); ctx.quadraticCurveTo(0, w * 0.32, h * 0.5, w * 0.62); ctx.lineTo(h * 0.62, w * 0.98); ctx.quadraticCurveTo(0, w * 0.74, -h * 0.62, w * 0.98); ctx.closePath(); ctx.fillStyle = "#16243a"; ctx.fill(); D.line(ctx, [[-h * 0.3, w * 0.64], [-h * 0.38, w * 0.8]], "rgba(255,255,255,.6)", 1.6);
        D.disc(ctx, -h * 0.34, w * 0.24, w * 0.055, "#fff7d6"); D.disc(ctx, h * 0.34, w * 0.24, w * 0.055, "#fff7d6"); ctx.restore(); }); }
    function voie(ctx, x, T, B, w, d){ D.raw(ctx, function(){ var dk = D.dk(ctx), y; ctx.fillStyle = dk ? "#33425c" : "#b9a78c"; for (y = T + ((d % 11) + 11) % 11; y < B; y += 11) ctx.fillRect(x - w * 0.62, y, w * 1.24, 4); [-1, 1].forEach(function(s){ D.line(ctx, [[x + s * w * 0.36, T], [x + s * w * 0.36, B]], dk ? "#8c9cb8" : "#77859a", 2.4); }); }); }
    function mini(ctx, i, R, al, act){ var x = (R[0] + R[2]) / 2, y = R[1] + 24, w = Math.min(34, (R[2] - R[0]) * 0.3), q = [[[-1, 0.55, 1, -0.55], [-1, -0.3, 1, 0.3]], [[-1, 0.62, 1, -0.2], [-1, 0.2, 1, -0.62]], [[-1, 0.45, 1, -0.45]]][i], col = [D.GREEN, D.RED, D.VI][i];
      if (act){ ctx.strokeStyle = col; ctx.lineWidth = 2.4; D.rr(ctx, R[0] + 1.5, R[1] + 1.5, R[2] - R[0] - 3, R[3] - R[1] - 3, 11); ctx.stroke(); }
      q.forEach(function(s, j){ D.line(ctx, [[x + s[0] * w, y + s[1] * 26], [x + s[2] * w, y + s[3] * 26]], j ? CB : CA, 3.4); }); if (i === 2) D.line(ctx, [[x - w, y + 11.7], [x + w, y - 11.7]], CB, 3.4, [7, 7]); if (i === 0) D.disc(ctx, x + w * 0.0, y, 4.6, D.GREEN);
      D.T(ctx, ["sécantes", "parallèles", "confondues"][i], x, R[1] + 52, {s: 12.8, w: 700, c: D.MUT}); D.T(ctx, al > 0.5 ? ["1 solution", "0 solution", "infinité"][i] : "?", x, R[1] + 68, {s: 14.5, w: 800, c: al > 0.5 ? col : D.MUT}); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), m = st.m, b = st.b, M = Math.round(m), B0 = Math.round(b), stable = Math.abs(m - M) < 1e-6 && Math.abs(b - B0) < 1e-6, i;
      var cs = M !== MA ? 0 : B0 !== BA ? 1 : 2, xs = cs === 0 ? (B0 - BA) / (MA - M) : null, ys = cs === 0 ? MA * xs + BA : null, ya = MA * st.x + BA, yb = m * st.x + b, ec = Math.abs(B0 - BA), SOL = cs === 0 ? "(" + n1(xs) + " ; " + n1(ys) + ")" : "";
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (cs === 0) D.head(ctx, W, [["Une seule solution : " + SOL, D.GREEN]], xs >= 0 ? ["à " + n1(xs) + " min, les deux trains sont au km " + n1(ys)] : ["x négatif : ils étaient côte à côte avant le chrono", "côte à côte avant le début du chrono"]);
      else if (cs === 1) D.head(ctx, W, [["Aucune solution", D.RED]], ["toujours " + ec + " km d'écart : les droites sont parallèles", "toujours " + ec + " km d'écart : parallèles"]);
      else D.head(ctx, W, [["Une infinité de solutions", D.VI]], ["toujours côte à côte : c'est la même droite"]);
      /* ---- voies et graphe : même échelle verticale ---- */
      var yc = 90, hc = 382, wT = mob ? 88 : 150, xT = 20, L = xT + wT + 32, R = W - 26, T = yc + 34, B = yc + hc - 42, sp = wT * 0.25, xA = xT + wT / 2 - sp, xB = xT + wT / 2 + sp, w = mob ? 25 : 38; D.card(ctx, 10, yc, W - 20, hc);
      D.fit(ctx, mob ? ["vue du dessus"] : ["voies vues du dessus"], xT + wT / 2, yc + 17, wT + 4, {s: 12.8, w: 700, c: D.MUT}); D.T(ctx, "position y (km)", L - 22, yc + 17, {s: 13, w: 800, a: "left"}); D.T(ctx, "temps x (min)", R, B + 28, {s: 13, w: 800, a: "right"});
      var pas = st.y1 - st.y0 > 30 ? 10 : 5, yt = [], xt = [], v; for (v = Math.ceil(st.y0 / pas) * pas; v <= st.y1 + 1e-6; v += pas) yt.push([v, v < 0 ? "−" + -v : String(v)]); for (v = Math.ceil(st.x0 - 1e-6); v <= XM; v++) xt.push([v, v % 2 ? null : v < 0 ? "−" + -v : String(v)]);
      G.tr = [xT, T - 8, xT + wT, B + 26];
      D.raw(ctx, function(){ D.rr(ctx, xT, T - 8, wT, B - T + 34, 10); ctx.fillStyle = dk ? "#1b2a42" : "#eceff0"; ctx.fill(); });
      ctx.save(); D.rr(ctx, xT, T - 8, wT, B - T + 34, 10); ctx.clip(); voie(ctx, xA, T - 8, B + 28, w, 3); voie(ctx, xB, T - 8, B + 28, w, 8); ctx.restore();
      var a = D.plot(ctx, {L: L, R: R, T: T, B: B, x0: st.x0, x1: XM, y0: st.y0, y1: st.y1, xt: xt, yt: yt}); G.a = a;
      D.raw(ctx, function(){ yt.forEach(function(q){ var y = a.Y(q[0]); D.line(ctx, [[xT, y], [xT + wT, y]], dk ? "rgba(160,185,230,.22)" : "rgba(19,35,58,.16)", 1); }); if (st.x0 < -0.01) D.line(ctx, [[a.X(0), T], [a.X(0), B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
      if (cs === 0 && stable && (st.rev > 0) && ys >= st.y0){ ctx.save(); ctx.globalAlpha = st.rev; D.line(ctx, [[xT, a.Y(ys)], [xT + wT, a.Y(ys)]], D.GREEN, 2, [5, 4]); D.line(ctx, [[L, a.Y(ys)], [a.X(xs), a.Y(ys)]], D.GREEN, 2, [5, 4]); D.line(ctx, [[a.X(xs), a.Y(ys)], [a.X(xs), B]], D.GREEN, 2, [5, 4]); ctx.restore(); }
      /* droites : trait plein déjà parcouru, prolongement léger */
      ctx.save(); ctx.beginPath(); ctx.rect(L - 1, T - 2, R - L + 4, B - T + 4); ctx.clip();
      function droite(mm, bb, col, dash){ var P = function(x){ return [a.X(x), a.Y(mm * x + bb)]; }; ctx.save(); ctx.globalAlpha = 0.34 * st.plein; D.line(ctx, [P(st.x0), P(XM)], col, 3.4, dash); ctx.restore(); if (st.x > 0.01) D.line(ctx, [P(0), P(st.x)], col, 4, dash); }
      droite(MA, BA, CA); droite(m, b, CB, Math.abs(m - MA) < 0.02 && Math.abs(b - BA) < 0.02 ? [11, 11] : null); ctx.restore();
      /* trains, et liaison avec leur point */
      ctx.save(); D.rr(ctx, xT, T - 8, wT, B - T + 34, 10); ctx.clip(); train(ctx, xA, a.Y(ya), w, 420, "#2368b5"); train(ctx, xB, a.Y(yb), w, 420, "#e08a1e"); ctx.restore();
      [[xA, ya, CA], [xB, yb, CB]].forEach(function(q){ [[q[0] + 2, xT + wT], [L, a.X(st.x)]].forEach(function(z){ D.line(ctx, [[z[0], a.Y(q[1])], [z[1], a.Y(q[1])]], D.rgba(D.nt(ctx, q[2]), 0.8), 1.8, [3, 4]); }); });
      D.disc(ctx, a.X(st.x), a.Y(ya), 6.5, CA); if (Math.abs(ya - yb) > 0.02) D.disc(ctx, a.X(st.x), a.Y(yb), 6.5, CB); else { D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, CB); ctx.beginPath(); ctx.arc(a.X(st.x), a.Y(yb), 6.5, -1.57, 1.57); ctx.fill(); }); }
      /* écart constant (droites parallèles) */
      if (cs === 1 && stable && st.x > 0.2){ var y1 = a.Y(Math.max(ya, yb)), y2 = a.Y(Math.min(ya, yb)), xm = xT + wT / 2, xe = a.X(st.x); if (y2 - y1 > 24) [xm, xe].forEach(function(q){ D.arrow(ctx, q, (y1 + y2) / 2, q, y1 + (q === xe ? 7 : 1), D.RED, 2.2, 7); D.arrow(ctx, q, (y1 + y2) / 2, q, y2 - (q === xe ? 7 : 1), D.RED, 2.2, 7); }); D.tag(ctx, ec + " km", ya > yb ? xB : xA, Math.min((y1 + y2) / 2, y2 - 15), {s: mob ? 13 : 14.5, c: D.RED}); }
      /* point commun (dès qu'il est dans le cadre, qui s'élargit s'il le faut) */
      var pcv = cs === 0 && stable && st.rev > 0 && xs >= st.x0 - 0.05 && ys >= st.y0 - 0.2; if (pcv){ var px = a.X(xs), py = a.Y(ys), u = D.ease(st.rev); ctx.save(); ctx.globalAlpha = u; D.disc(ctx, px, py, 8 * u, D.GREEN); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(px, py, 8 + 5 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      /* équations des droites */
      D.tag(ctx, dr(MA, BA), L + 8, T + 10, {s: 13.5, c: CA, a: "left"}); D.tag(ctx, stable ? dr(M, B0) : "y = …", L + 8, T + 36, {s: 13.5, c: CT, a: "left"});
      /* poignées de la droite orange */
      G.h = []; if (!on || t > 23.6){ [[a.X(0), a.Y(b), "b"], [a.X(8), a.Y(m * 8 + b), "m"]].forEach(function(q){ D.dot(ctx, q[0], q[1], CT, 7.5); D.appel(ctx, q[0], q[1], 9, CB, st.T + (q[2] === "m" ? 0.6 : 0)); }); } G.h = [[a.X(0), a.Y(b), "b"], [a.X(8), a.Y(m * 8 + b), "m"]]; if (on && t <= 23.6) G.h = [];
      if (pcv){ var qx = a.X(xs), qy = a.Y(ys), wq = D.tagW(ctx, SOL, 14.5), best = null; [[20 + wq / 2, 18], [-20 - wq / 2, -18], [20 + wq / 2, -18], [-20 - wq / 2, 18], [wq * 0.3, 36], [-wq * 0.3, -36], [26 + wq / 2, 0], [wq * 0.45, -48]].forEach(function(z, n){ var X0 = D.clamp(qx + z[0], L + 4 + wq / 2, R - 2 - wq / 2), Y0 = qy + z[1], pn = n * 0.3; if (Y0 > B - 13) pn += 40; if (Y0 < T + 60 && X0 - wq / 2 < L + 110) pn += 30; if (Math.abs(X0 - qx) < wq / 2 + 14 && Math.abs(Y0 - qy) < 26) pn += 30;
          G.h.concat([[a.X(0), a.Y(b)]]).forEach(function(g){ if (Math.abs(g[0] - X0) < wq / 2 + 11 && Math.abs(g[1] - Y0) < 23) pn += 12; }); for (var u0 = -1; u0 <= 1; u0 += 0.25) [[MA, BA], [M, B0]].forEach(function(l){ if (Math.abs(a.Y(l[0] * a.ix(X0 + u0 * wq / 2) + l[1]) - Y0) < 13) pn += 1; }); if (!best || pn < best[2]) best = [X0, Y0, pn]; });
        ctx.save(); ctx.globalAlpha = D.ease(st.rev); D.tag(ctx, SOL, best[0], best[1], {s: 14.5, c: D.GREEN}); ctx.restore(); }
      /* ---- le calcul ---- */
      var ye = yc + hc + 7, re = st.rev > 0.5 && stable; D.card(ctx, 10, ye, W - 20, 38); var e1 = [[mb(MA, BA), CA], [" = ", D.INK], [mb(M, B0), CT]], fin;
      if (!stable) fin = [["on change le train orange", D.MUT]]; else if (!re) fin = e1.concat([[" : pour quel x ?", D.INK]]); else if (cs === 0) fin = e1.concat([[", donc x = " + n1(xs), D.GREEN], [" et y = " + n1(ys), D.GREEN]]); else if (cs === 1) fin = e1.concat([[" donne " + BA + " = " + B0 + " : impossible", D.RED]]); else fin = e1.concat([[" : vrai pour tout x", D.VI]]);
      var se = mob ? 15 : 18; while (se > 12.2 && D.segW(ctx, fin, se) > W - 44) se -= 0.3; D.seg(ctx, fin, W / 2, ye + 19.5, se, "center");
      /* ---- les trois cas ---- */
      var yv = ye + 45, wv = (W - 20 - 14) / 3; G.v = []; for (i = 0; i < 3; i++){ var Rv = [10 + i * (wv + 7), yv, 10 + i * (wv + 7) + wv, 610]; D.card(ctx, Rv[0], yv, wv, 610 - yv); G.v.push(Rv); mini(ctx, i, Rv, st.vu[i], on ? (t >= 23.4 || i === st.cas && st.vu[i] > 0.5) : i === cs); }
      V.end();
      /* ---- cases et note : jamais en avance sur le titre ---- */
      ro.set(0, dr(MA, BA)); ro.set(1, dr(M, B0)); ro.set(2, MA + (M === MA ? " = " : " ≠ ") + M + (M === MA ? " : égales" : " : différentes")); ro.set(3, !re ? "?" : cs === 0 ? "une : " + SOL : cs === 1 ? "aucune" : "une infinité");
      var f = " Le système s'écrit aussi : " + std(MA, BA) + " et " + std(M, B0) + ". Vitesses et positions d'exemple.", nk = !re ? "" : "ok";
      if (on && t >= 23.4) nt("Pentes différentes : une solution. Même pente : regarde l'ordonnée à l'origine (le départ) ; différente, aucune solution ; égale, une infinité. À toi : fais glisser les deux points orange.", "ok");
      else if (!re) nt("x est le temps en minutes, y la position en kilomètres. Chaque point du graphe est à la hauteur de l'avant de son train." + f);
      else if (cs === 0) nt("Pentes différentes (2 et " + M + ") : les droites sont sécantes, un seul point commun." + (xs < 0 ? " Ici x = " + n1(xs) + " : les trains étaient côte à côte avant le début du chrono, mais la solution du système existe bien." : "") + f, nk);
      else if (cs === 1) nt("Même pente (2), ordonnées à l'origine différentes (2 et " + B0 + ") : les droites sont strictement parallèles. Le calcul donne " + BA + " = " + B0 + ", une égalité fausse : le système est impossible." + f, "warn");
      else nt("Même pente et même ordonnée à l'origine : les droites sont confondues. Tous les couples (x ; 2x + 2) sont solutions, par exemple (0 ; 2), (1 ; 4) et (5 ; 12)." + f, nk);
    }
    /* cadre du graphe : il s'élargit si le point commun est à gauche de x = 0, ou si le train orange va plus loin */
    function cadre(){ var xs = st.m !== MA ? (st.b - BA) / (MA - st.m) : 0, ys = MA * xs + BA; return [xs < 0 ? Math.floor(xs) - 1 : 0, xs < 0 ? Math.min(0, Math.floor(ys / 2) * 2 - 2) : 0, st.m > 2 ? 42 : 30]; }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (!st.drag){ if (st.pause > 0) st.pause -= dt; else if (st.x < XM) st.x = Math.min(XM, st.x + dt * 2); else { st.fin = (st.fin || 0) + dt; if (st.fin > 1.6){ st.fin = 0; st.x = 0; } }
          var q = cadre(), e = Math.min(1, dt * 6); ["x0", "y0", "y1"].forEach(function(n, i){ var d = q[i] - st[n]; st[n] = Math.abs(d) < 0.01 ? q[i] : st[n] + d * e; }); } }
      render(); }).play();
  }
});
})();
/* </v8 m3-c06-troiscas> */
/* <v8 m3-c06-combinaison> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : deux paniers (cafés et croissants) et leur total ; on multiplie un panier, on retire l'autre, une inconnue disparaît. Prix d'exemple, comptés en centimes pour rester exacts */
var PRE = [{a: [1, 2, 2, 3], x: 230, y: 120}, {a: [3, 2, 1, 2], x: 210, y: 140}, {a: [2, 3, 3, 2], x: 250, y: 110}, {a: [1, 1, 2, 2], x: 220, y: 130, nul: 1}];
PRE.forEach(function(E){ E.t1 = E.a[0] * E.x + E.a[1] * E.y; E.t2 = E.a[2] * E.x + E.a[3] * E.y; });
function eu(c){ return D.fx(c / 100, 2); }
function co(n, v){ return n === 1 ? v : n === -1 ? "−" + v : D.fx(n, 0) + v; }
/* n·x + m·y = t, écrit proprement (les coefficients nuls disparaissent) */
function eqn(n, m, t){ var s = n ? co(n, "x") : ""; if (m) s += s ? (m < 0 ? " − " : " + ") + co(Math.abs(m), "y") : co(m, "y"); return (s || "0") + " = " + (n || m ? eu(t) : D.nz(t / 100, 2)); }
function pl(n, a){ return n + " " + a + (n > 1 ? "s" : ""); }
SFA.sim({
  id: "m3-c06-combinaison", ch: "c06", tag: "Combinaison", titre: "Combinaison : fais disparaître une inconnue",
  resume: "Deux paniers, deux totaux : multiplie un panier, retire l'autre, et il ne reste qu'un seul article à payer.",
  but: "Un café coûte x €, un croissant y €. Avec les boutons + et − des paniers, multiplie-les pour avoir le même nombre de cafés (ou de croissants) des deux côtés : quand on retire le panier 2, cette inconnue disparaît et le prix de l'autre se lit tout seul.",
  aRetenir: "Méthode par combinaison : on multiplie les équations pour qu'une inconnue ait le même coefficient dans les deux, puis on soustrait (ou des coefficients opposés, puis on additionne). Il reste une équation à une inconnue. On remplace ensuite pour trouver l'autre, et on vérifie.",
  piege: "Quand on multiplie une équation, on multiplie tous ses termes, le total aussi : deux fois le panier, c'est deux fois le prix. Attention aux signes quand on soustrait.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.5, CX = D.BLUE, CY = D.OTX;
    var st = {k: 0, p: 1, q: 1, pf: 1, qf: 1, s: 0, arr: 1, sol: 0, ty: 0, tx: 0, v2: 0, prix: false, T: 0, wake: 5};
    var ps = k.select("Les deux paniers", PRE.map(function(E, i){ return [i, eqn(E.a[0], E.a[1], E.t1) + " ; " + eqn(E.a[2], E.a[3], E.t2)]; }), 0, function(v){ stop(); st.k = +v; st.pf = st.qf = 1; regle(1, 1); });
    var sp = k.slider("Panier 1 multiplié par", 1, 3, 1, 1, "", function(v){ stop(); regle(v, st.q); }), sq = k.slider("Panier 2 multiplié par", 1, 3, 1, 1, "", function(v){ stop(); regle(st.p, v); });
    function pg(a, b){ while (b){ var r = a % b; a = b; b = r; } return a; }
    function elim(i){ stop(); var E = PRE[st.k], g = pg(E.a[i], E.a[i + 2]); regle(E.a[i + 2] / g, E.a[i] / g); }
    k.button("Éliminer x (les cafés)", function(){ elim(0); }); k.button("Éliminer y (les croissants)", function(){ elim(1); });
    k.button("Remplacer et vérifier", function(){ stop(); regle(1, 1); st.pf = st.qf = 1; st.prix = !PRE[st.k].nul; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Équation (1) × p", "Équation (2) × q", "Différence", "Couple (x ; y)"]), nt = D.note(k);
    /* un geste arrête la démo ; la soustraction est alors rejouée avec les multiplicateurs choisis */
    function stop(){ if (demo.on){ st.k = +ps.value; st.p = Math.round(st.pf); st.q = Math.round(st.qf); } demo.stop(); st.arr = 1; }
    function regle(p, q){ st.p = p; st.q = q; st.s = 0; st.sol = st.ty = st.tx = st.v2 = 0; st.prix = false; st.wake = 5; sp.set(p); sq.set(q); }
    function start(){ st.k = 0; ps.set(0); st.prix = false; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.arr = D.u(t, 0, 1.1); st.pf = 1 + D.u(t, 2.2, 3.5) - D.u(t, 12.8, 13.6); st.qf = 1; st.p = Math.round(st.pf); st.q = 1; sp.set(st.p); sq.set(1); st.s = D.u(t, 4.7, 8.3); st.sol = D.u(t, 12.5, 13); st.ty = D.u(t, 13.7, 14.3); st.tx = D.u(t, 15.4, 15.9); st.v2 = D.u(t, 18.9, 19.6); }
    function titre(t){ return D.titre(t, [[0, "Combien coûte un croissant ?", ["deux paniers, deux totaux, deux prix inconnus"]],
        [1.9, "On double le panier 1", ["tout est multiplié par 2 : les articles et le total", "tout est doublé : les articles et le total"]],
        [4.6, "On retire le panier 2", ["un article retiré annule le même article"]],
        [8.3, [["Il reste 1 croissant : 1,20 €", CY]], ["les cafés ont disparu : 9,40 − 8,20 = 1,20"]],
        [12.5, "Et le café ?", ["on remplace y par 1,20 dans le panier 1"]],
        [15.4, [["Un café coûte 2,30 €", CX]], ["x = 4,70 − 2 × 1,20 = 2,30"]],
        [18.7, "On vérifie dans le panier 2", ["2 × 2,30 + 3 × 1,20 = 8,20 : c'est le bon total", "2 × 2,30 + 3 × 1,20 = 8,20 : juste"]],
        [22.8, [["Solution : ", D.INK], ["x = 2,30", CX], [" et ", D.INK], ["y = 1,20", CY]], ["multiplier, soustraire, remplacer, vérifier"]]]); }
    /* ---- gestes : boutons + et − de chaque panier ---- */
    c.pointer(function(type, e){ if (type !== "move") st.wake = 5; var p = V.pt(e), h = null; (G.bt || []).forEach(function(b){ if (Math.hypot(p.x - b[0], p.y - b[1]) < 19) h = b; });
      if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; }
      if (type === "down" && h){ stop(); regle(D.clamp(st.p + (h[2] ? 0 : h[3]), 1, 3), D.clamp(st.q + (h[2] ? h[3] : 0), 1, 3)); k.redraw(); } });
    /* ---- objets : une tasse, un croissant (largeur s, centre x, y) ---- */
    function ell(ctx, x, y, a, b, f, r){ ctx.beginPath(); ctx.ellipse(x, y, a, b, r || 0, 0, 6.2832); ctx.fillStyle = f; ctx.fill(); }
    function cafe(ctx, x, y, s, al){ if (al <= 0) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y + s * 0.05); ctx.scale(s, s); ctx.lineCap = "round";
        ell(ctx, 0, 0.35, 0.46, 0.06, "rgba(15,27,45,.12)"); ell(ctx, 0, 0.3, 0.46, 0.082, D.lin(ctx, -0.46, 0, 0.46, 0, [[0, "#e9f0f8"], [0.5, "#c4d4e7"], [1, "#93abc8"]])); ell(ctx, 0, 0.285, 0.3, 0.045, "#a9bed8");
        ctx.strokeStyle = "#1f5c9d"; ctx.lineWidth = 0.07; ctx.beginPath(); ctx.ellipse(0.31, 0.02, 0.115, 0.125, 0, -1.7, 1.75); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-0.33, -0.17); ctx.bezierCurveTo(-0.33, 0.13, -0.22, 0.28, -0.12, 0.29); ctx.lineTo(0.12, 0.29); ctx.bezierCurveTo(0.22, 0.28, 0.33, 0.13, 0.33, -0.17); ctx.closePath(); ctx.fillStyle = D.lin(ctx, -0.33, 0, 0.33, 0, [[0, "#2a6cb0"], [0.28, "#5f9bd8"], [0.62, "#2f74bd"], [1, "#184c84"]]); ctx.fill();
        ell(ctx, 0, -0.17, 0.33, 0.085, "#dbe8f6"); ell(ctx, 0, -0.16, 0.285, 0.062, D.lin(ctx, 0, -0.22, 0, -0.1, [[0, "#4a2a16"], [1, "#8a5a34"]]));
        if (s > 34){ ctx.strokeStyle = "rgba(140,155,178,.6)"; ctx.lineWidth = 0.026; [-0.1, 0.08].forEach(function(u, i){ var w = 0.03 * Math.sin(st.T * 2.2 + i * 2); ctx.beginPath(); ctx.moveTo(u, -0.29); ctx.bezierCurveTo(u + 0.06 + w, -0.36, u - 0.06 - w, -0.41, u + w, -0.49); ctx.stroke(); }); }
        ctx.restore(); }); }
    function croissant(ctx, x, y, s, al){ if (al <= 0) return; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.translate(x, y + s * 0.07); ctx.scale(s, s); ell(ctx, 0, 0.3, 0.42, 0.05, "rgba(15,27,45,.12)");
        [-3, 3, -2, 2, -1, 1, 0].forEach(function(i){ var m = Math.abs(i), an = i * 0.44, R = 0.36, cx = Math.sin(an) * R * 1.06, cy = 0.3 - Math.cos(an) * R, a = [0.135, 0.128, 0.115, 0.105][m], b = [0.215, 0.19, 0.145, 0.085][m]; ctx.save(); ctx.translate(cx, cy); ctx.rotate(an);
          ctx.beginPath(); ctx.ellipse(0, 0, a, b, 0, 0, 6.2832); ctx.fillStyle = D.lin(ctx, 0, -b, 0, b, [[0, "#f7cf83"], [0.4, "#e3a044"], [1, "#a9621d"]]); ctx.fill(); ctx.strokeStyle = "rgba(134,74,18,.75)"; ctx.lineWidth = 0.018; ctx.stroke(); ctx.strokeStyle = "rgba(255,240,205,.75)"; ctx.lineWidth = 0.022; ctx.lineCap = "round"; ctx.beginPath(); ctx.arc(-a * 0.1, b * 0.15, b * 0.78, -1.95, -1.35); ctx.stroke(); ctx.restore(); }); ctx.restore(); }); }
    var ART = [cafe, croissant];
    /* article « dû » (coefficient négatif) : cercle pointillé rouge et signe moins */
    function du(ctx, x, y, s, al){ ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = D.RED; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(x, y, s * 0.44, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); D.line(ctx, [[x - s * 0.22, y - s * 0.3], [x + s * 0.22, y - s * 0.3]], D.RED, 3); ctx.restore(); }
    /* grille : plus grande case possible pour n articles dans une zone */
    function grille(n, zw, zh){ var b = {w: 0}; for (var q = 1; q <= n; q++){ var w = Math.min(zw / q, zh / Math.ceil(n / q) * 1.12, 84); if (w > b.w + 0.01) b = {w: w, h: w / 1.12, n: q}; } b.z = zh; return b; }
    function pos(n, i, x, y, L){ var R = Math.ceil(n / L.n), h = Math.min(L.z / R, L.h * 1.3), r = Math.floor(i / L.n), m = r === R - 1 ? n - (R - 1) * L.n : L.n; return [x + (i % L.n - (m - 1) / 2) * L.w, y + (r - (R - 1) / 2) * h]; }
    function ticket(ctx, x, y, w, h, t, col, big, al, ok){ var dk = D.dk(ctx), i, n = 9; ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 2; } ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + h - 5); for (i = 1; i <= n; i++) ctx.lineTo(x + w - w * i / n, y + h - (i % 2 ? 0 : 5)); ctx.closePath(); ctx.fillStyle = dk ? "#263753" : "#fffdf7"; ctx.fill(); ctx.restore();
        D.line(ctx, [[x + 9, y + 27], [x + w - 9, y + 27]], dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.16)", 1.2, [3, 3]); });
      D.T(ctx, "total", x + w / 2, y + 15, {s: 12.8, w: 700, c: D.MUT}); D.fit(ctx, t, x + w / 2, y + 27 + (h - 32) / 2, w - 10, {s: big, w: 800, c: col}); if (ok > 0){ ctx.globalAlpha *= ok; coche(ctx, x + w - 3, y + 3, 10); } ctx.restore(); }
    function coche(ctx, x, y, r){ D.disc(ctx, x, y, r, D.GREEN); D.raw(ctx, function(){ D.line(ctx, [[x - r * 0.45, y + r * 0.05], [x - r * 0.1, y + r * 0.42], [x + r * 0.5, y - r * 0.38]], D.dk(ctx) ? "#0d1421" : "#ffffff", r * 0.24); }); }
    /* plateau du panier : fond de bois clair, rebord */
    function plateau(ctx, x, y, w, h, al){ var dk = D.dk(ctx); ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, 14); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#1d2c46"], [1, "#263753"]] : [[0, "#f6efe1"], [1, "#fdfaf3"]]); ctx.fill(); ctx.strokeStyle = dk ? "#4a5f84" : "#d9c49b"; ctx.lineWidth = 2; ctx.stroke(); D.rr(ctx, x + 3.5, y + 3.5, w - 7, h - 7, 11); ctx.strokeStyle = dk ? "rgba(150,180,230,.12)" : "rgba(170,130,60,.16)"; ctx.lineWidth = 1.4; ctx.stroke(); }); ctx.restore(); }
    function bouton(ctx, x, y, sg, on, i){ D.raw(ctx, function(){ D.disc(ctx, x, y, 12, on ? D.nt(ctx, D.INK) : D.dk(ctx) ? "#2b3b58" : "#c9d2de"); var w = D.dk(ctx) ? (on ? "#13233a" : "#6d7f9c") : "#ffffff"; D.line(ctx, [[x - 5, y], [x + 5, y]], w, 2.6); if (sg > 0) D.line(ctx, [[x, y - 5], [x, y + 5]], w, 2.6); }); if (on) G.bt.push([x, y, i, sg]); }
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, E = PRE[st.k], a = E.a, on = demo.on, t = demo.t, p = Math.round(st.pf), q = Math.round(st.qf), nx = p * a[0] - q * a[2], ny = p * a[1] - q * a[3], dt = p * E.t1 - q * E.t2, i, j, z; G.bt = [];
      var fini = st.s >= 1, seul = !nx !== !ny, vy = nx ? null : ny, prix = st.sol > 0.5, eli = seul && fini;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else if (st.prix) D.head(ctx, W, [["x = " + eu(E.x), CX], [" et ", D.INK], ["y = " + eu(E.y), CY]], ["les deux totaux sont justes : le couple est solution", "les deux totaux sont justes"]);
      else if (!fini) D.head(ctx, W, "On retire le panier 2", ["(1) × " + p + " moins (2) × " + q + " : un article retiré annule le même", "(1) × " + p + " moins (2) × " + q]);
      else if (!nx && !ny) D.head(ctx, W, "Tout a disparu : 0 = 0", ["le panier 2 est le double du panier 1 : prix introuvables", "le panier 2 est le double du panier 1"]);
      else if (seul){ var nn = nx || ny, nom = nx ? "café" : "croissant", v = nx ? "x" : "y", cl = nx ? CX : CY, aut = nx ? "les croissants ont" : "les cafés ont", un = nx ? E.x : E.y;
        if (nn > 0) D.head(ctx, W, [["Il reste " + pl(nn, nom) + " : " + eu(dt) + " €", cl]], nn === 1 ? [aut + " disparu : " + v + " = " + eu(un)] : [aut + " disparu : " + co(nn, v) + " = " + eu(dt) + ", donc " + v + " = " + eu(un), co(nn, v) + " = " + eu(dt) + ", donc " + v + " = " + eu(un)]);
        else D.head(ctx, W, [[(nx ? "Croissants" : "Cafés") + " éliminés : " + v + " = " + eu(un), cl]], [co(nn, v) + " = " + eu(dt).replace("-", "−") + " : on change les deux signes", co(nn, v) + " = " + eu(dt)]); }
      else D.head(ctx, W, "Il reste deux inconnues", ["il faut autant de cafés, ou de croissants, dans les deux paniers", "il faut autant de cafés des deux côtés", "vise le même nombre de cafés"]);
      /* ---- colonnes ---- */
      var wt = mob ? 82 : 116, L0 = 20, R0 = W - 22 - wt - 12, zw = (R0 - L0) / 2, X = [L0 + zw / 2, L0 + zw * 1.5], xt = W - 22 - wt, hc = 164, Y = [104, 104 + hc + 7, 104 + 2 * (hc + 7)], zh = hc - 32 - 32, yz = function(r){ return Y[r] + 33 + zh / 2; }, yl = function(r){ return Y[r] + hc - 17; }, sq0 = mob ? 17 : 20;
      D.fit(ctx, ["x : prix d'un café", "café : x €"], X[0], 93, zw - 4, {s: 14, w: 800, c: CX}); D.fit(ctx, ["y : prix d'un croissant", "croissant : y €"], X[1], 93, zw - 2, {s: 14, w: 800, c: CY});
      for (i = 0; i < 3; i++) D.card(ctx, 10, Y[i], W - 20, hc);
      /* tailles : la même case pour toute la scène ; passage continu d'un multiplicateur au suivant */
      var f = [Math.floor(st.pf + 1e-6), Math.floor(st.qf + 1e-6)], g = [Math.ceil(st.pf - 1e-6), Math.ceil(st.qf - 1e-6)], e = D.ease(Math.max(st.pf - f[0], st.qf - f[1])), mx = function(m){ return Math.max(m[0] * a[0], m[0] * a[1], m[1] * a[2], m[1] * a[3]); }, LA = grille(mx(f), zw - 16, zh), LB = grille(mx(g), zw - 16, zh), sz = D.lerp(LA.w, LB.w, e) * 0.92;
      var dkp = D.dk(ctx); for (i = 0; i < 2; i++) plateau(ctx, L0 - 2, Y[i] + 32, R0 - L0 + 2, zh + 2, 1);
      function place(r, ty, id){ var n = a[r * 2 + ty], cop = Math.floor(id / n), A = cop < f[r] ? pos(n * f[r], id, X[ty], yz(r), LA) : pos(n * f[r], id % n, X[ty], yz(r), LA), B = pos(n * g[r], id, X[ty], yz(r), LB); return [D.lerp(A[0], B[0], e), D.lerp(A[1], B[1], e) - (st.prix ? 8 : 8 * (r ? st.v2 : st.ty)), cop < f[r] ? 1 : e]; }
      /* ---- les deux paniers ---- */
      for (i = 0; i < 2; i++){ var m = [p, q][i], rx = 22, tot = m * [E.t1, E.t2][i], cx = m * a[2 * i], cy = m * a[2 * i + 1], sub = i ? Math.max(0, st.v2) : 0, tg = i ? st.v2 : st.ty, tc = i ? st.v2 : st.tx; if (st.prix){ tg = tc = 1; } var szp = sz * (1 - 0.22 * Math.max(tg, tc));
        if (i){ D.disc(ctx, 33, Y[i] + 17, 10, D.RED); D.raw(ctx, function(){ D.line(ctx, [[28, Y[1] + 17], [38, Y[1] + 17]], D.dk(ctx) ? "#0d1421" : "#ffffff", 2.8); }); rx = 49; }
        D.T(ctx, "Panier " + (i + 1), rx, Y[i] + 17, {s: 14.5, w: 800, a: "left"}); var bx = R0 - 4;
        bouton(ctx, bx - 12, Y[i] + 17, 1, m < 3, i); bouton(ctx, bx - 74, Y[i] + 17, -1, m > 1, i); D.T(ctx, "× " + m, bx - 43, Y[i] + 17, {s: 16, w: 800, c: m > 1 ? D.RED : D.INK});
        for (z = 0; z < 2; z++) for (j = 0; j < a[2 * i + z] * g[i]; j++){ var P = place(i, z, j), d = D.ease(D.u(st.arr, 0.04 * j + 0.12 * z + 0.2 * i, 0.04 * j + 0.12 * z + 0.2 * i + 0.4)), pal = z ? tg : tc; ART[z](ctx, P[0], P[1] - 34 * (1 - d), szp, P[2] * d);
          if (pal > 0){ ctx.save(); ctx.globalAlpha = pal; D.T(ctx, eu(z ? E.y : E.x), P[0], P[1] + szp * 0.42 + 8, {s: mob ? 13 : 14.5, w: 800, c: z ? CY : CX, halo: dkp ? "#22324d" : "#fbf6ec"}); ctx.restore(); } }
        ticket(ctx, xt, Y[i] + 13, wt, hc - 48, eu(tot) + " €", D.INK, mob ? 18.5 : 23, 1, i ? (st.prix ? 1 : st.v2) : (st.prix ? 1 : on ? st.tx : 0));
        /* l'équation, terme sous image */
        var t1 = tc > 0.5 ? (cx === 1 ? "" : cx + " × ") + eu(E.x) : co(cx, "x"), t2 = tg > 0.5 ? (cy === 1 ? "" : cy + " × ") + eu(E.y) : co(cy, "y"), sl = tc > 0.5 || tg > 0.5 ? (mob ? 15 : 18) : sq0;
        D.T(ctx, t1, X[0], yl(i), {s: sl, w: 800, c: CX}); D.T(ctx, "+", L0 + zw, yl(i), {s: sl, w: 800}); D.T(ctx, t2, X[1], yl(i), {s: sl, w: 800, c: CY}); D.T(ctx, "= " + eu(tot), xt + wt / 2, yl(i), {s: sq0, w: 800}); }
      /* ---- ce qui reste ---- */
      var y3 = Y[2], yy = yz(2), fo = Math.max(1 - st.sol * 2, 0), fi = Math.max(st.sol * 2 - 1, 0); if (st.prix){ fo = 0; fi = 1; }
      if (fo > 0){ ctx.save(); ctx.globalAlpha = fo; D.raw(ctx, function(){ D.rr(ctx, 23, y3 + 7, 20, 20, 10); ctx.fillStyle = D.nt(ctx, D.INK); ctx.fill(); var w = D.dk(ctx) ? "#0d1421" : "#ffffff"; D.line(ctx, [[28.5, y3 + 14.5], [37.5, y3 + 14.5]], w, 2.3); D.line(ctx, [[28.5, y3 + 19.5], [37.5, y3 + 19.5]], w, 2.3); });
        D.T(ctx, fini && nx >= 0 && ny >= 0 ? "Il reste" : "Différence", 49, y3 + 17, {s: 14.5, w: 800, a: "left"});
        var s1 = D.ease(D.u(st.s, 0, 0.3)), s2 = D.ease(D.u(st.s, 0.33, 0.63)), s3 = D.u(st.s, 0.63, 0.72), s4 = D.u(st.s, 0.76, 0.88), s5 = D.ease(D.u(st.s, 0.86, 1));
        function vol(z, A, x, y, u, al){ if (u < 0.3) ART[z](ctx, A[0], A[1] + 16 * u, sz * (1 + 0.12 * Math.sin(u / 0.3 * 3.14)), al * (1 - u / 0.3)); else ART[z](ctx, x, y - 26 * (1 - (u - 0.3) / 0.7), sz, al * D.u(u, 0.3, 0.75)); }
        if (st.s > 0) for (z = 0; z < 2; z++){ var n1 = p * a[z], n2 = q * a[2 + z], N = Math.max(n1, n2), mi = Math.min(n1, n2), nr = N - mi;
          for (j = 0; j < N; j++){ var B0 = pos(N, j, X[z], yy, LB), B1 = j < mi ? B0 : pos(nr, j - mi, X[z], yy, LB), fx = D.lerp(B0[0], B1[0], s5), fy = D.lerp(B0[1], B1[1], s5), al = j < mi ? 1 - s4 : 1;
            if (j < n1){ var S0 = place(0, z, j); vol(z, S0, fx, fy, s1, al); }
            if (j < n2 && s2 > 0){ var S1 = place(1, z, j); vol(z, S1, fx, fy, s2, j >= n1 ? 0.45 : s2 < 1 ? al : 0); if (j >= n1) du(ctx, fx, fy, sz, s3); }
            if (j < mi && s3 > 0 && al > 0){ ctx.save(); ctx.globalAlpha = al * fo; D.line(ctx, [[fx - sz * 0.42, fy + sz * 0.34], [fx - sz * 0.42 + sz * 0.84 * s3, fy + sz * 0.34 - sz * 0.68 * s3]], D.RED, 3.6); ctx.restore(); } }
          if (!nr && s5 > 0){ ctx.save(); ctx.globalAlpha = s5 * fo; D.fit(ctx, z ? ["plus de croissant", "0 croissant"] : ["plus de café", "0 café"], X[z], yy, zw - 8, {s: 14.5, w: 800, c: D.GREEN}); ctx.restore(); } }
        else D.T(ctx, "?", L0 + zw, yy, {s: 34, w: 800, c: D.MUT});
        if (eli){ var zr = nx ? 0 : 1; ctx.save(); ctx.globalAlpha = fo * 0.9; ctx.strokeStyle = D.GREEN; ctx.lineWidth = 2.4; D.rr(ctx, X[zr] - zw / 2 + 5, y3 + 33, zw - 10, zh, 12); ctx.stroke(); ctx.restore(); }
        ticket(ctx, xt, y3 + 13, wt, hc - 50, fini ? eu(dt) + " €" : "?", eli ? D.GREEN : D.INK, mob ? 18.5 : 23, 1, 0);
        if (fini){ D.T(ctx, co(nx, "x").replace("0x", "0"), X[0], yl(2), {s: sq0, w: 800, c: nx ? CX : D.GREEN}); D.T(ctx, ny < 0 ? "−" : "+", L0 + zw, yl(2), {s: sq0, w: 800}); D.T(ctx, co(Math.abs(ny), "y").replace("0y", "0"), X[1], yl(2), {s: sq0, w: 800, c: ny ? CY : D.GREEN}); D.T(ctx, "= " + eu(dt), xt + wt / 2, yl(2), {s: sq0, w: 800, c: eli ? D.GREEN : D.INK}); }
        ctx.restore(); }
      if (fi > 0){ ctx.save(); ctx.globalAlpha = fi; var okx = st.prix || st.tx > 0.5, sg = Math.min(74, zw * 0.62), ze = (W - 44) / 2, XE = [22 + ze / 2, 22 + ze * 1.5]; D.T(ctx, "Prix trouvés", 22, y3 + 17, {s: 14.5, w: 800, a: "left"}); D.fit(ctx, st.prix || st.v2 >= 1 ? ["solution : (" + eu(E.x) + " ; " + eu(E.y) + ")"] : ["(1) : x + 2 × 1,20 = 4,70"], W - 22, y3 + 17, W - 150, {s: 14.5, w: 800, c: st.prix || st.v2 >= 1 ? D.GREEN : D.MUT, a: "right"});
        cafe(ctx, XE[0], yy + 4, sg * 1.12, okx ? 1 : 0.4); croissant(ctx, XE[1], yy + 4, sg * 1.18, 1); D.T(ctx, okx ? "x = " + eu(E.x) + " €" : "x = ?", XE[0], yl(2) - 2, {s: mob ? 19 : 23, w: 800, c: CX}); D.T(ctx, "y = " + eu(E.y) + " €", XE[1], yl(2) - 2, {s: mob ? 19 : 23, w: 800, c: CY}); ctx.restore(); }
      if (!on && !st.prix && st.p === 1 && st.q === 1 && seul === false && !E.nul && G.bt[0]) D.appel(ctx, G.bt[0][0], G.bt[0][1], 13, D.RED, st.T);
      V.end();
      /* ---- cases et note : jamais en avance sur l'image ---- */
      var vx = on ? st.tx > 0.5 : st.prix || eli, vv = on ? t >= 8.3 : st.prix || eli; ro.set(0, eqn(p * a[0], p * a[1], p * E.t1)); ro.set(1, eqn(q * a[2], q * a[3], q * E.t2));
      ro.set(2, on && t >= 12.5 ? "y = 1,20" : st.prix ? "—" : fini ? eqn(nx, ny, dt) : "?"); ro.set(3, E.nul && fini && !nx && !ny ? "introuvable" : vv ? "(" + (vx ? eu(E.x) : "?") + " ; " + eu(E.y) + ")" : "?");
      var ex = "Prix d'exemple, en euros.";
      if (on) nt(t < 8.3 ? "x est le prix d'un café, y celui d'un croissant. " + ex : t < 12.5 ? "Même nombre de cafés dans les deux paniers : la soustraction les élimine, il reste une équation à une inconnue. " + ex : t < 15.4 ? "On connaît y : on le remplace dans l'équation la plus simple, celle du panier 1. " + ex : "Le panier 1 a donné x ; le panier 2 sert à vérifier. " + ex, t >= 8.3 ? "ok" : "");
      else if (st.prix) nt("Vérification. Panier 1 : " + verif(a[0], a[1], E, E.t1) + ". Panier 2 : " + verif(a[2], a[3], E, E.t2) + ". Le couple (" + eu(E.x) + " ; " + eu(E.y) + ") vérifie les deux équations. " + ex, "ok");
      else if (!fini) nt("On calcule (1) × " + p + " − (2) × " + q + ", colonne par colonne. " + ex);
      else if (!nx && !ny) nt("L'équation (2) est le double de l'équation (1) : elle n'apprend rien de nouveau. Une infinité de couples (x ; y) convient, on ne peut pas trouver les prix. " + ex, "warn");
      else if (seul) nt(ny ? "x a disparu : " + (ny === 1 ? "" : eqn(0, ny, dt) + ", donc ") + "y = " + eu(E.y) + ". On remplace dans (1) : " + co(a[0], "x") + " = " + eu(E.t1) + " − " + (a[1] > 1 ? a[1] + " × " : "") + eu(E.y) + " = " + eu(a[0] * E.x) + (a[0] > 1 ? ", donc x = " + eu(E.x) : "") + ". " + ex : "y a disparu : " + (nx === 1 ? "" : eqn(nx, 0, dt) + ", donc ") + "x = " + eu(E.x) + ". On remplace dans (1) : " + co(a[1], "y") + " = " + eu(E.t1) + " − " + (a[0] > 1 ? a[0] + " × " : "") + eu(E.x) + " = " + eu(a[1] * E.y) + (a[1] > 1 ? ", donc y = " + eu(E.y) : "") + ". " + ex, "ok");
      else nt("Aucune inconnue n'a disparu. Compte les cafés : panier 1, " + p * a[0] + " ; panier 2, " + q * a[2] + ". Et les croissants : " + p * a[1] + " et " + q * a[3] + ". Change un multiplicateur pour égaliser une colonne. " + ex, "warn");
    }
    function verif(n, m, E, t){ return (n > 1 ? n + " × " : "") + eu(E.x) + " + " + (m > 1 ? m + " × " : "") + eu(E.y) + " = " + eu(t); }
    start(); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(), z; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { z = dt * 2.2; ["p", "q"].forEach(function(n){ var o = st[n] - st[n + "f"]; st[n + "f"] = Math.abs(o) <= z ? st[n] : st[n + "f"] + (o > 0 ? z : -z); }); if (st.pf === st.p && st.qf === st.q && st.s < 1 && !st.prix) st.s = Math.min(1, st.s + dt / 2.4); st.wake -= dt; }
      render(); }).play();
  }
});
})();
/* </v8 m3-c06-combinaison> */
/* <v8 m3-c06-poules> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la cour de ferme ; on échange une poule contre un lapin et le point glisse sur la droite des têtes jusqu'à celle des pattes */
var Q = D.Q, H = 620;
SFA.sim({
  id:"m3-c06-poules", ch:"c06", tag:"Problème classique", titre:"Poules et lapins : têtes et pattes",
  resume:"Dans une cour, on compte 14 têtes et 40 pattes. Combien de poules et de lapins ?",
  but:"Clique sur un animal pour échanger une poule contre un lapin : le nombre de têtes ne change pas, mais il y a 2 pattes de plus. Sur le graphique, le point glisse le long de la droite des têtes jusqu'à la droite des pattes. Change T et P, et cherche quand le problème n'a pas de réponse.",
  aRetenir:"Avec x poules et y lapins : x + y = T et 2x + 4y = P. On trouve y = (P − 2T) ÷ 2 et x = T − y. C'est le point de croisement des deux droites. La réponse doit être formée de deux entiers positifs ou nuls.",
  piege:"Une solution mathématique n'est pas toujours une solution du problème : on ne peut pas avoir 2,5 lapins ni −3 poules.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, G = {an:[]}, mem = {}, orb = Q.orbite(c), prise = null, drag = false, wake = 4, MAX = 30;
    var R = [], U = [], i; for (i = 0; i < MAX; i++){ R.push(false); U.push(0); }
    var Tk = k.slider("Têtes T", 4, 30, 1, 14, "", change), Pk = k.slider("Pattes P", 8, 120, 1, 40, "", change), Lk = k.slider("Lapins dans la cour", 0, 30, 1, 6, "", function(){ stop(); pose(+Lk.value); });
    k.button("Placer la réponse", function(){ stop(); var y = (+Pk.value - 2 * Tk.value) / 2; if (y === Math.round(y) && y >= 0 && y <= +Tk.value) pose(y); }, true);
    var demo = D.demo(k, function(){ Tk.set(14); Pk.set(40); orb.remet(); drive(0); }), ro = k.readouts(["Poules x", "Lapins y", "Pattes 2x + 4y", "Croisement des droites"]), nt = D.note(k);
    /* places dans la cour, recalculées quand T change ; ordre des échanges */
    var PL = {n:0}; function alea(j){ var z = Math.sin(j * 127.1 + 3.7) * 43758.5453; return z - Math.floor(z); }
    function places(n){ if (PL.n === n) return PL; var d, L, a, b, na, nb, x, y; for (d = 0.64; d > 0.2; d -= 0.01){ L = []; na = 1 + Math.floor(2.22 / d + 1e-6); nb = 1 + Math.floor(1.56 / d + 1e-6); for (b = 0; b < nb; b++) for (a = 0; a < na; a++){ x = (a - (na - 1) / 2) * d; y = (b - (nb - 1) / 2) * d + 0.03; if (x < -0.56 && y < -0.24) continue; L.push([x, y]); } if (L.length >= n) break; }
      L.sort(function(p, q){ return (p[0] * p[0] * 0.6 + p[1] * p[1]) - (q[0] * q[0] * 0.6 + q[1] * q[1]); }); L = L.slice(0, n); var ks = D.clamp(d / 0.52, 0.60, 1.04), HD = [-0.9, 2.2, 0.35, -0.35, 1.3, -0.65, 2.55, 0.9];
      PL = {n:n, k:ks, L:L.map(function(p, j){ return {a:p[0] + (alea(j) - 0.5) * d * 0.12, b:p[1] + (alea(j + 50) - 0.5) * d * 0.12, h:HD[(j * 5 + 1) % 8] + (alea(j + 90) - 0.5) * 0.4, ph:alea(j + 20) * 7}; }), O:L.map(function(p, j){ return j; }).sort(function(p, q){ return alea(p + 8) - alea(q + 8); })}; return PL; }
    function compte(){ var n = 0, j; for (j = 0; j < +Tk.value; j++) if (R[j]) n++; return n; }
    function pose(n){ var O = places(+Tk.value).O, j, m = compte(); n = D.clamp(n, 0, +Tk.value); for (j = 0; j < O.length && m !== n; j++){ var z = n > m ? O[j] : O[O.length - 1 - j]; if (R[z] !== (n > m)){ R[z] = n > m; m += n > m ? 1 : -1; } } for (j = +Tk.value; j < MAX; j++){ R[j] = false; U[j] = 0; } Lk.set(n); wake = 3; }
    function stop(){ if (demo.on){ demo.stop(); var n = 0; for (i = 0; i < MAX; i++){ R[i] = U[i] > 0.5; } n = compte(); Lk.set(n); } wake = 3; }
    function change(){ stop(); pose(Math.min(compte(), +Tk.value)); }
    /* ---- démo ---- */
    var ES = [8.0, 9.5, 10.15, 10.8, 11.45, 12.1];
    function drive(t){ var O = places(14).O, j; for (j = 0; j < MAX; j++){ U[j] = 0; } ES.forEach(function(s, q){ U[O[q]] = t < TF - 0.5 ? D.u(t, s, s + 0.45) : 1 - D.u(t, TF - 0.5, TF); }); Lk.set(ES.filter(function(s){ return t > s + 0.22 && t < TF - 0.25; }).length); }
    var TI = [[0, "14 têtes, 40 pattes : combien de lapins ?"], [3.2, "On ne met que des poules"], [5.4, [["14 poules : "], ["28 pattes", "#b4560a"]], "il en manque 12"], [7.5, "Une poule laisse sa place à un lapin"],
      [9.3, "On recommence jusqu'à 40 pattes"], [12.7, [["40 pattes avec "], ["6 lapins", "#0f7a5c"]], "8 × 2 + 6 × 4 = 16 + 24 = 40"], [17.6, [["Les droites se croisent à "], ["6 lapins", "#0f7a5c"]], ["8 poules et 6 lapins : 14 têtes et 40 pattes", "8 poules, 6 lapins : 14 têtes, 40 pattes"]]];
    /* ---- gestes ---- */
    function animal(p){ var b = null, bd = 1e9; G.an.forEach(function(q){ var d = Math.hypot((p.x - q.x), (p.y - q.y)); if (d < q.r && d < bd){ bd = d; b = q; } }); return b; }
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, surG = A && p.x > A.L - 14 && p.x < A.R + 14 && p.y > A.T - 14 && p.y < A.B + 16; wake = 4;
      if (type === "down" && p.y < 410) prise = {q:animal(p), x:p.x, y:p.y}; if (type === "drag" && prise && Math.hypot(p.x - prise.x, p.y - prise.y) > 7) prise.q = null;
      if (type === "up" && prise){ if (prise.q){ var j = prise.q.i; stop(); R[j] = !R[j]; Lk.set(compte()); orb.fait = orb.fait; } prise = null; }
      if (orb.geste(type, p, p.y > 410)) return; if (type === "move"){ c.cv.style.cursor = surG ? "pointer" : p.y < 410 ? (animal(p) ? "pointer" : "grab") : "default"; return; }
      if (type === "down" && surG) drag = true; if (drag && (type === "down" || type === "drag")){ stop(); var x = A.ix(p.x), y = A.iy(p.y); pose(Math.round((y + (+Tk.value - x)) / 2)); } if (type === "up") drag = false; });
    /* ---- dessin en volume : ellipsoïdes vrais, projetés ---- */
    function outil(x, Y){ var O = Y.I(0, 0, 0), sa = Y.prof(1, 0), ca = Y.prof(0, 1); function pr(v){ var q = Y.I(v[0], v[1], v[2]); return [q[0] - O[0], q[1] - O[1]]; }
      return {prof:function(p){ return (p[0] * sa + p[1] * ca) * 0.816 + p[2] * 0.577; }, ell:function(p, A, col){ var m = Y.I(p[0], p[1], p[2]), a = 0, b = 0, d = 0; A.forEach(function(v){ var q = pr(v); a += q[0] * q[0]; b += q[0] * q[1]; d += q[1] * q[1]; }); var s = (a + d) / 2, e = Math.sqrt((a - d) * (a - d) / 4 + b * b), r1 = Math.sqrt(s + e), r2 = Math.sqrt(Math.max(0.01, s - e)), an = 0.5 * Math.atan2(2 * b, a - d), g = Math.max(r2, r1 * 0.6);
        x.beginPath(); x.ellipse(m[0], m[1], r1, r2, an, 0, 6.2832); x.fillStyle = r1 < 2.2 ? col : D.lin(x, m[0] - g * 0.5, m[1] - g, m[0] + g * 0.5, m[1] + g, [[0, D.shade(col, 0.30)], [0.45, col], [1, D.shade(col, -0.26)]]); x.fill(); }}; }
    /* une bête : morceaux [avant, côté, haut, r avant, r côté, r haut, inclinaison, couleur] dans son repère, dessinés du fond vers l'avant */
    function bete(x, Y, a, b, h, s, L, LG, z0){ var E = outil(x, Y), C = Math.cos(h), N = Math.sin(h), P = [], w = function(f, g, u){ return [a + (f * C - g * N) * s, b + (f * N + g * C) * s, u * s + (z0 || 0)]; }, v = function(f, g, u){ return [(f * C - g * N) * s, (f * N + g * C) * s, u * s]; };
      LG.forEach(function(l){ var p = w(l[0], l[1], l[2]), q = w(l[3], l[4], l[5]); P.push([E.prof([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2]) - 0.02, function(){ Y.tige(x, p, q, l[6] * s, l[7]); }]); });
      L.forEach(function(m){ var ct = Math.cos(m[6]), st = Math.sin(m[6]), p = w(m[0], m[1], m[2]); P.push([E.prof(p) + (m[8] || 0), function(){ E.ell(p, [v(m[3] * ct, 0, m[3] * st), v(0, m[4], 0), v(-m[5] * st, 0, m[5] * ct)], m[7]); }]); });
      P.sort(function(p, q){ return p[0] - q[0]; }).forEach(function(p){ p[1](); }); }
    function poule(x, Y, a, b, h, s, pic, z0){ var n = Y.n, B = n ? "#c9b9a4" : "#f3e6d3", F = n ? "#9a7f62" : "#d3ae82", Q1 = n ? "#6d5137" : "#8a5a34", RG = n ? "#d2473c" : "#d8392c", O = n ? "#d98b34" : "#e8912c", u = pic, m = function(p, q){ return p + (q - p) * u; };
      bete(x, Y, a, b, h, s, [[0, 0, 0.205, 0.140, 0.098, 0.100, -0.16, B], [0.06, 0, 0.205, 0.090, 0.088, 0.096, 0, B], [-0.155, 0.018, 0.305, 0.034, 0.016, 0.092, 0.55, Q1], [-0.150, -0.018, 0.300, 0.034, 0.016, 0.086, 0.42, Q1], [-0.120, 0, 0.275, 0.036, 0.030, 0.080, 0.35, F], [-0.025, 0.088, 0.215, 0.100, 0.018, 0.060, -0.14, F, 0.03], [-0.025, -0.088, 0.215, 0.100, 0.018, 0.060, -0.14, F, -0.03],
        [m(0.118, 0.150), 0, m(0.295, 0.215), 0.048, 0.046, 0.090, m(-0.35, -1.5), B], [m(0.150, 0.222), 0, m(0.385, 0.125), 0.050, 0.044, 0.048, m(0, -1.1), B, 0.01], [m(0.168, 0.258), 0, m(0.438, 0.148), 0.020, 0.010, 0.026, m(0, -1), RG, 0.01], [m(0.140, 0.262), 0, m(0.444, 0.180), 0.018, 0.010, 0.024, m(0.2, -1), RG, 0.01], [m(0.206, 0.240), 0, m(0.378, 0.068), 0.032, 0.014, 0.014, m(-0.1, -1.2), O, 0.02], [m(0.184, 0.205), 0, m(0.338, 0.075), 0.012, 0.010, 0.022, 0, RG, 0.02],
        [m(0.172, 0.240), 0.040, m(0.394, 0.122), 0.009, 0.009, 0.010, 0, "#1b1a1a", 0.03], [m(0.172, 0.240), -0.040, m(0.394, 0.122), 0.009, 0.009, 0.010, 0, "#1b1a1a", -0.03]],
        [[0.01, 0.045, 0.13, 0.015, 0.045, 0.008, 0.020, O], [0.01, -0.045, 0.13, 0.015, -0.045, 0.008, 0.020, O], [0.0, 0.045, 0.008, 0.062, 0.060, 0.008, 0.014, O], [0.0, 0.045, 0.008, 0.062, 0.030, 0.008, 0.014, O], [0.0, -0.045, 0.008, 0.062, -0.060, 0.008, 0.014, O], [0.0, -0.045, 0.008, 0.062, -0.030, 0.008, 0.014, O]], z0); }
    function lapin(x, Y, a, b, h, s, or, z0){ var n = Y.n, B = n ? "#7c7f8c" : "#8f8a86", F = n ? "#696c7a" : "#78726e", W = n ? "#c4cad6" : "#f4f1ec", RO = n ? "#c98d92" : "#e5b0b0";
      bete(x, Y, a, b, h, s, [[-0.02, 0, 0.190, 0.155, 0.088, 0.094, 0.05, B], [-0.085, 0.045, 0.165, 0.078, 0.048, 0.082, 0, B, 0.01], [-0.085, -0.045, 0.165, 0.078, 0.048, 0.082, 0, B, -0.01], [0.090, 0, 0.190, 0.070, 0.068, 0.076, 0, B], [0.168, 0, 0.285, 0.070, 0.054, 0.056, -0.15, B, 0.02], [0.216, 0, 0.268, 0.032, 0.034, 0.030, 0, W, 0.03], [0.244, 0, 0.280, 0.010, 0.010, 0.008, 0, RO, 0.05],
        [0.118, 0.030, 0.405 + or * 0.004, 0.018, 0.027, 0.100, 0.24 + or * 0.10, F, 0.01], [0.118, -0.030, 0.405, 0.018, 0.027, 0.100, 0.24 - or * 0.05, F, -0.01], [0.131, 0.030, 0.405 + or * 0.004, 0.010, 0.016, 0.080, 0.24 + or * 0.10, RO, 0.03], [0.131, -0.030, 0.405, 0.010, 0.016, 0.080, 0.24 - or * 0.05, RO, 0.01], [-0.180, 0, 0.205, 0.040, 0.040, 0.040, 0, W],
        [0.190, 0.046, 0.302, 0.012, 0.009, 0.013, 0, "#1b1a1a", 0.03], [0.190, -0.046, 0.302, 0.012, 0.009, 0.013, 0, "#1b1a1a", -0.03],
        [0.118, 0.050, 0.018, 0.038, 0.023, 0.018, 0, W, 0.01], [0.118, -0.050, 0.018, 0.038, 0.023, 0.018, 0, W, 0.01], [-0.060, 0.070, 0.019, 0.056, 0.025, 0.019, 0, W, 0.01], [-0.060, -0.070, 0.019, 0.056, 0.025, 0.019, 0, W, 0.01]],
        [[0.095, 0.050, 0.16, 0.105, 0.050, 0.02, 0.042, B], [0.095, -0.050, 0.16, 0.105, -0.050, 0.02, 0.042, B], [-0.085, 0.064, 0.12, -0.080, 0.070, 0.02, 0.046, B], [-0.085, -0.064, 0.12, -0.080, -0.070, 0.02, 0.046, B]], z0); }
    /* poulailler sur pilotis, toit à deux pentes, rampe */
    function cabane(x, Y){ var n = Y.n, a = -1.24, b = -0.90, A = 0.50, B = 0.42, z = 0.10, h = 0.28, w = n ? "#7a4b34" : "#c9744a", t = n ? ["#4a5a78", "#3a4a68"] : ["#6f7f95", "#586780"], m = b + B / 2, i; Y.ombre(x, a + A / 2 + 0.06, m + 0.06, 0.34, 0.18); [[0.03, 0.03], [A - 0.08, 0.03], [0.03, B - 0.08], [A - 0.08, B - 0.08]].forEach(function(p){ Y.boite(x, a + p[0], b + p[1], 0, 0.05, 0.05, z, n ? "#5a3e28" : "#8a5f3b"); });
      Y.boite(x, a, b, z, A, B, h, w); for (i = 1; i < 5; i++){ var zz = z + h * i / 5; D.line(x, [Y.I(a, b + B, zz), Y.I(a + A, b + B, zz), Y.I(a + A, b, zz)], "rgba(70,30,10,.28)", 1); } Y.poly(x, [[a + A, b, z + h], [a + A, b + B, z + h], [a + A, m, z + h + 0.17]], D.shade(w, -0.27));
      var e = 0.05, f = 0.04; Y.poly(x, [[a - e, b - f, z + h - 0.03], [a + A + e, b - f, z + h - 0.03], [a + A + e, m, z + h + 0.18], [a - e, m, z + h + 0.18]], t[1]); Y.poly(x, [[a - e, b + B + f, z + h - 0.03], [a + A + e, b + B + f, z + h - 0.03], [a + A + e, m, z + h + 0.18], [a - e, m, z + h + 0.18]], t[0]); D.line(x, [Y.I(a - e, m, z + h + 0.18), Y.I(a + A + e, m, z + h + 0.18), Y.I(a + A + e, b + B + f, z + h - 0.03)], n ? "#8fa5c4" : "#ffffff", 1.6);
      var d = a + 0.16; Y.poly(x, [[d, b + B, z], [d + 0.16, b + B, z], [d + 0.16, b + B, z + 0.19], [d, b + B, z + 0.19]], n ? "#1a1210" : "#4a2415"); Y.poly(x, [[d, b + B, z], [d + 0.16, b + B, z], [d + 0.16, b + B + 0.22, 0], [d, b + B + 0.22, 0]], n ? "#7d6140" : "#dcb47c"); for (i = 1; i < 5; i++) D.line(x, [Y.I(d, b + B + 0.22 * i / 5, z * (1 - i / 5)), Y.I(d + 0.16, b + B + 0.22 * i / 5, z * (1 - i / 5))], "rgba(80,45,15,.6)", 1.3); }
    var YA = 1.34, YB = 1.02, CL = []; (function(){ var q, n; for (n = 0; n < 6; n++){ q = -YA + n * 2 * YA / 6; CL.push([q, -YB, 2 * YA / 6, 0]); CL.push([q, YB, 2 * YA / 6, 0]); } for (n = 0; n < 5; n++){ q = -YB + n * 2 * YB / 5; CL.push([-YA, q, 0, 2 * YB / 5]); CL.push([YA, q, 0, 2 * YB / 5]); } })();
    function cloture(x, Y, z){ var w = Y.n ? "#8a7a66" : "#f6efe2", d = Y.n ? "#6d5f4e" : "#e2d5bf", e = 0.035; [0.07, 0.135].forEach(function(u){ Y.tige(x, [z[0], z[1], u], [z[0] + z[2], z[1] + z[3], u], 0.020, d); }); Y.boite(x, z[0] - e / 2, z[1] - e / 2, 0, e, e, 0.18, w); if ((z[0] + z[2] > YA - 0.01 && z[2]) || (z[3] && z[1] + z[3] > YB - 0.01)) Y.boite(x, z[0] + z[2] - e / 2, z[1] + z[3] - e / 2, 0, e, e, 0.18, w); }
    function pl(n, m){ return n + " " + m + (n > 1 ? "s" : ""); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), T = +Tk.value, P = +Pk.value, F = places(T), j, nl = 0, su = 0; for (j = 0; j < T; j++){ su += U[j]; if (on ? U[j] >= 0.5 : R[j]) nl++; }
      var np = T - nl, pa = 2 * T + 2 * nl, yS = (P - 2 * T) / 2, xS = T - yS, bon = yS >= 0 && xS >= 0 && yS === Math.round(yS), vu = !on || t >= 12.7, cpt = on && t >= 3.2 && t < 5.4 ? Math.min(T, Math.floor(D.u(t, 3.4, 5.25) * T + 0.001)) : null, cache = on && t < 3.2;
      Q.fond(ctx, c.W, c.H);
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (pa === P) Q.head(ctx, W, [[pl(np, "poule") + ", " + pl(nl, "lapin") + " : "], [pa + " pattes", "#0f7a5c"]], "les deux droites se croisent ici"); else Q.head(ctx, W, [[pl(np, "poule") + ", " + pl(nl, "lapin") + " : "], [pa + " pattes", "#c8372d"]], !bon ? "aucun mélange ne donne " + P + " pattes" : pa < P ? ["il en manque " + (P - pa) + " : échange une poule contre un lapin", "il en manque " + (P - pa) + " : ajoute un lapin"] : ["il y en a " + (pa - P) + " de trop : échange un lapin contre une poule", (pa - P) + " de trop : ajoute une poule"]);
      var SS = Math.min((W - 14) / 4.40, 118), B = [], a0 = YA + 0.08, b0 = YB + 0.08; [-a0, a0].forEach(function(a){ [-b0, b0].forEach(function(b){ B.push([a, b, -0.2]); B.push([a, b, 0.2]); }); }); B.push([-1.0, -0.7, 0.60]);
      var Y = Q.cadre(SS, W / 2, mob ? 262 : 267, dk, orb, B, W, mob ? 84 : 82, 406); G.an = [];
      Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "d" + SS.toFixed(1) + Y.S.toFixed(2), function(x){ Y.socle(x, -a0, a0, -b0, b0, {sol:"herbe", ep:0.16, pas:0.32}); var g, q; for (g = 0; g < 46; g++){ q = Y.I((alea(g + 200) - 0.5) * 2.5, (alea(g + 300) - 0.5) * 1.9, 0); D.line(x, [[q[0] - 3, q[1] - 5], [q[0], q[1]], [q[0] + 3, q[1] - 6]], dk ? "rgba(120,170,110,.35)" : "rgba(60,120,50,.38)", 1.2); } }, orb);
        var L = [[-0.99, -0.69, function(){ cabane(ctx, Y); }]]; CL.forEach(function(z){ L.push([z[0] + z[2] / 2 + (z[0] === YA && !z[2] ? 0.1 : 0), z[1] + z[3] / 2 + (z[1] === YB && !z[3] ? 0.1 : 0), function(){ cloture(ctx, Y, z); }]); });
        F.L.forEach(function(p, q){ var u = on ? U[q] : U[q], lap = u >= 0.5, e = 1 - Math.sin(Math.PI * u) * 0.72, z0 = Math.sin(Math.PI * u) * 0.16, saut = cpt != null ? Math.max(0, 1 - Math.abs(D.u(t, 3.4, 5.25) * T - q - 0.5) / 0.9) : 0, pic = D.ease(D.clamp((Math.sin(T0 * 0.9 + p.ph) - 0.55) / 0.3, 0, 1)) * (0.82 + 0.18 * Math.sin(T0 * 9 + p.ph)) * (u > 0 || saut > 0 ? 0 : 1);
          L.push([p.a, p.b, function(){ Y.ombre(ctx, p.a, p.b, 0.15 * F.k * (0.6 + 0.4 * e), 0.24); if (lap) lapin(ctx, Y, p.a, p.b, p.h, F.k * e * 1.04, Math.sin(T0 * 1.7 + p.ph), z0); else poule(ctx, Y, p.a, p.b, p.h, F.k * e, pic, z0 + saut * 0.10); }]); var m = Y.I(p.a, p.b, 0.17 * F.k); G.an.push({i:q, x:m[0], y:m[1], r:0.23 * F.k * Y.S * 1.1}); });
        Y.trie(ctx, L);
        /* +2 pattes, au-dessus de l'animal échangé */
        F.L.forEach(function(p, q){ var t1 = on ? ES[F.O.indexOf(q)] : null; if (on && t1 != null && t > t1 + 0.15 && t < t1 + 1.05 && t1 < 9){ var m = Y.I(p.a, p.b, 0.62 * F.k); Q.tag(ctx, m[0], m[1] - 14 - 8 * D.u(t, t1 + 0.15, t1 + 1.05), [["+2 pattes", "#b4560a", 15]], m[0], m[1] + 6, W); } }); });
      /* étiquettes : ce qu'on cherche, ce qu'on a */
      var fs = mob ? 14 : 15.5, bl = "#1a5fa8", oc = "#b4560a"; Q.tag(ctx, mob ? 54 : 66, mob ? 122 : 124, [["à trouver", "#5f6b7a", mob ? 13 : 14], [T + " têtes", bl, fs], [P + " pattes", oc, fs]], null, null, W);
      Q.tag(ctx, W - (mob ? 54 : 70), mob ? 122 : 124, [["dans la cour", "#5f6b7a", mob ? 13 : 14], [cache ? "? lapins" : pl(nl, "lapin"), "#10305c", fs], [(cache ? "?" : cpt != null ? cpt * 2 : pa) + " pattes", cache || cpt != null ? oc : pa === P ? "#0f7a5c" : "#c8372d", fs]], null, null, W);
      if (!SFA.studio) orb.conseil(ctx, 96, 396, T0);
      /* carte : le système et ses deux droites */
      var x0 = 14, y0 = 416, w0 = W - 28, hc = H - y0 - 12; Q.carte(ctx, x0, y0, w0, hc); var gx = x0 + Math.round(w0 * (mob ? 0.46 : 0.42)), xm = T <= 15 ? 20 : T <= 20 ? 25 : 30, ym = T <= 15 ? 15 : T <= 20 ? 20 : 30, lx = x0 + 16, mw = gx - lx - 34;
      D.T(ctx, "x poules, y lapins", lx, y0 + 24, {s:mob ? 13 : 14.5, w:700, c:D.MUT, a:"left"}); D.fit(ctx, "x + y = " + T, lx, y0 + 56, mw + 8, {s:mob ? 18 : 22, w:800, c:bl, a:"left"}); D.T(ctx, "têtes", lx, y0 + 77, {s:13.5, w:700, c:bl, a:"left"}); D.fit(ctx, "2x + 4y = " + P, lx, y0 + 110, mw + 8, {s:mob ? 18 : 22, w:800, c:oc, a:"left"}); D.T(ctx, "pattes", lx, y0 + 131, {s:13.5, w:700, c:oc, a:"left"});
      D.fit(ctx, vu ? (bon ? "x = " + xS + " et y = " + yS : "pas de réponse") : "x = ? et y = ?", lx, y0 + 167, mw + 14, {s:mob ? 16 : 19, w:800, c:vu ? (bon ? D.GREEN : D.RED) : D.MUT, a:"left"});
      var A = G.A = D.plot(ctx, {L:gx + 8, R:x0 + w0 - 18, T:y0 + 32, B:y0 + hc - 38, x0:0, x1:xm, y0:0, y1:ym, xt:(xm === 20 ? [0, 5, 10, 15, 20] : xm === 25 ? [0, 5, 10, 15, 20, 25] : [0, 10, 20, 30]).map(function(z){ return [z, su < ym * 0.06 && Math.abs(z - T + su) < xm * 0.085 ? null : "" + z]; }), yt:(ym === 30 ? [0, 10, 20, 30] : ym === 20 ? [0, 5, 10, 15, 20] : [0, 5, 10, 15]).map(function(z){ return [z, z ? "" + z : null]; })});
      D.T(ctx, "y lapins", A.L - 4, A.T - 16, {s:13, w:700, c:D.MUT, a:"left"}); D.T(ctx, "x poules", A.R + 4, A.B + 27, {s:13, w:700, c:D.MUT, a:"right"});
      ctx.save(); ctx.beginPath(); ctx.rect(A.L, A.T - 2, A.R - A.L + 2, A.B - A.T + 2); ctx.clip(); D.line(ctx, [[A.X(0), A.Y(T)], [A.X(T), A.Y(0)]], bl, 3); D.line(ctx, [[A.X(0), A.Y(P / 4)], [A.X(P / 2), A.Y(0)]], "#d9650f", 3); ctx.restore();
      var yl = su, px = A.X(T - yl), py = A.Y(yl), ok = pa === P && Math.abs(su - nl) < 0.02; if (vu && xS >= 0 && yS >= 0){ D.line(ctx, [[A.X(xS), A.B], [A.X(xS), A.Y(yS)], [A.L, A.Y(yS)]], ok ? D.GREEN : D.MUT, 1.5, [4, 4]); }
      if (!on || (on && t > 17.6)) D.appel(ctx, px, py, 9, ok ? "#0f7a5c" : "#1a5fa8", T0); D.dot(ctx, px, py, ok ? D.GREEN : D.INK, 7);
      if (vu && ok) D.T(ctx, "(" + xS + " ; " + yS + ")", px + 11, py - 15, {s:15, w:800, c:D.GREEN, a:"left", halo:true});
      V.end();
      ro.set(0, cache ? "?" : D.nz(np, 0)); ro.set(1, cache ? "?" : D.nz(nl, 0)); ro.set(2, cache ? "?" : cpt != null ? D.nz(cpt * 2, 0) : np + " × 2 + " + nl + " × 4 = " + pa); ro.set(3, vu ? "(" + D.nz(xS, 1) + " ; " + D.nz(yS, 1) + ")" : "?");
      if (on) nt(t < 12.7 ? "Une poule a 2 pattes, un lapin en a 4. Le nombre de têtes ne change jamais : 14." : "On le calcule aussi : y = (40 − 2 × 14) ÷ 2 = 6, puis x = 14 − 6 = 8.", vu ? "ok" : "");
      else if (bon) nt(pa === P ? "Trouvé : " + np + " × 2 + " + nl + " × 4 = " + P + " pattes, pour " + T + " têtes." : "Par le calcul : y = (" + P + " − 2 × " + T + ") ÷ 2 = " + yS + ", puis x = " + T + " − " + yS + " = " + xS + ".", pa === P ? "ok" : "");
      else nt(yS < 0 ? "Pas assez de pattes : " + T + " têtes en font au moins " + 2 * T + ". Il faudrait un nombre négatif de lapins." : xS < 0 ? "Trop de pattes : " + T + " têtes en font au plus " + 4 * T + ". Il faudrait un nombre négatif de poules." : "P est impair : impossible, car poules et lapins ont un nombre pair de pattes. Le croisement tombe entre deux entiers.", "warn"); }
    k.draw(function(){ wake = 3; render(); });
    k.loop(function(){ var dt = tick(), j; T0 += dt; if (orb.pas(dt)) wake = 1; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else for (j = 0; j < MAX; j++) U[j] += D.clamp((R[j] ? 1 : 0) - U[j], -dt * 2.2, dt * 2.2); render(); }).play(); drive(0);
  }
});
})();
/* </v8 m3-c06-poules> */
