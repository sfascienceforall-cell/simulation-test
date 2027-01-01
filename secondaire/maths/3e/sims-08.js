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
/* flèche (vecteur, sens) ; M.vec ajoute le nom sous une barre (notation SFA : un vecteur porte une barre, jamais une flèche) : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = Math.max(1.1, s * 0.075); ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x0 + 1, y - s * 0.55); ctx.lineTo(x0 + w + 2, y - s * 0.55); ctx.stroke(); ctx.restore(); }); return w + wi; };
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
/* Chapitre 8 : Pythagore et irrationnels */
/* <v8 m3-c08-carres> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : les carrés des côtés a et b sont découpés puis déplacés dans le carré du côté c ; à 90° ils le remplissent exactement, sinon il reste du vide (angle obtus) ou il y en a trop (angle aigu) */
var RAD = Math.PI / 180, nz = function(v){ return D.nz(v, 2); }, sg = function(v){ return D.sg(v, 2); };
/* polygone convexe P coupé par le demi-plan n·p ≥ d */
function coupe(P, nx, ny, d){ var o = [], i, a, b, u, v; for (i = 0; i < P.length; i++){ a = P[i]; b = P[(i + 1) % P.length]; u = a[0] * nx + a[1] * ny - d; v = b[0] * nx + b[1] * ny - d; if (u >= 0) o.push(a); if (u * v < 0) o.push([a[0] + (b[0] - a[0]) * u / (u - v), a[1] + (b[1] - a[1]) * u / (u - v)]); } return o; }
function aire(P){ var s = 0, i, a, b; for (i = 0; i < P.length; i++){ a = P[i]; b = P[(i + 1) % P.length]; s += a[0] * b[1] - a[1] * b[0]; } return s / 2; }
function commun(P, Q){ var i, a, b, nx, ny, s = aire(Q) < 0 ? -1 : 1; for (i = 0; i < Q.length && P.length > 2; i++){ a = Q[i]; b = Q[(i + 1) % Q.length]; nx = -(b[1] - a[1]) * s; ny = (b[0] - a[0]) * s; P = coupe(P, nx, ny, nx * a[0] + ny * a[1]); } return P; }
function trace(ctx, P){ P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); }
/* le triangle, posé sur son côté AB : A en (0 ; 0), B en (c ; 0), C au-dessus ; sommets des carrés, encombrement */
function figure(a, b, G){ var c2 = a * a + b * b - (G === 90 ? 0 : 2 * a * b * Math.cos(G * RAD)), c = Math.sqrt(c2), x = (b * b + c2 - a * a) / (2 * c), h = a * b * Math.sin(G * RAD) / c, S = [a * a + b * b, c2];
  return {a: a, b: b, G: G, s: S[0], c2: c2, c: c, x: x, h: h, L: Math.min(0, x) - h, R: Math.max(c, x) + h, T: h + Math.max(x, c - x, 0), B: c}; }
SFA.sim({
  id: "m3-c08-carres", ch: "c08", tag: "Géométrie",
  titre: "Des carrés sur les côtés : quand a² + b² = c² ?",
  resume: "Les deux petits carrés, découpés et déplacés, remplissent exactement le grand quand l'angle en C est droit. Tire le sommet C : sinon, il reste du vide ou il y en a trop.",
  but: "Tire le sommet C du triangle, ou règle a, b et l'angle. Les morceaux des carrés a² et b² vont dans le carré c² : cherche l'angle pour lequel ils le remplissent exactement.",
  aRetenir: "Si l'angle en C est droit, l'aire du carré de l'hypoténuse c² est égale à a² + b². Si l'angle est aigu, c² < a² + b² ; s'il est obtus, c² > a² + b².",
  piege: "L'égalité de Pythagore ne vaut que pour les triangles rectangles. Et c doit être l'hypoténuse : le côté opposé à l'angle droit, toujours le plus long.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), TF = 28, Y0 = 90, HS = 414, G = {}, DUR = 4.6;
    var st = {a: 3, b: 4, g: 90, u: 0, anim: false, T: 0, wake: 5, drag: null, cam: null}, SL = {};
    function curseur(q, lab, mn, mx, stp, v, u){ SL[q] = k.slider(lab, mn, mx, stp, v, u, function(w){ stop(); st[q] = w; st.u = 1; st.anim = false; }); }
    curseur("a", "Côté a", 2, 6, 0.1, 3, "cm"); curseur("b", "Côté b", 2, 6, 0.1, 4, "cm"); curseur("g", "Angle en C", 50, 130, 1, 90, "°");
    k.button("Découper et déplacer", function(){ stop(); lance(); }, true);
    var demo = D.demo(k, function(){ st.cam = null; drive(0); }), ro = k.readouts(["a² + b²", "c²", "Angle en C", "Comparaison"]), nt = D.note(k);
    function lance(){ st.u = 0; st.anim = true; st.wake = 5; }
    function stop(){ if (demo.on){ st.g = Math.round(st.g); st.u = 1; sync(); } demo.stop(); }
    function sync(){ SL.a.set(Math.round(st.a * 10) / 10); SL.b.set(Math.round(st.b * 10) / 10); SL.g.set(Math.round(st.g)); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ st.a = 3; st.b = 4; st.anim = false; st.u = D.u(t, 1.9, 6.4); st.g = t < 10.4 ? 90 : t < 16.4 ? D.lerp(90, 120, D.ease(D.u(t, 10.6, 12.5))) : t < 22.6 ? D.lerp(120, 60, D.ease(D.u(t, 16.6, 18.7))) : D.lerp(60, 90, D.ease(D.u(t, 22.7, 24.3))); sync(); }
    function titre(t){ return D.titre(t, [[0, "a² + b² = c² ?", ["les carrés a² et b² remplissent-ils le carré c² ?"]], [1.6, "On découpe, on déplace", ["b² en quatre morceaux, a² en un seul : rien n'est déformé", "b² en quatre morceaux, a² en un seul"]],
        [6.6, [["9 + 16 = 25 : tout rentre", D.GREEN]], ["angle droit en C : a² + b² = c²"]], [10.4, "Et si l'angle s'ouvre ?", ["a et b gardent leur longueur, seul l'angle en C change", "a et b gardent leur longueur"]],
        [12.6, [["12 cm² de vide", D.RED]], ["angle obtus, 120° : c² = 37, plus que 9 + 16"]], [16.4, "Et si l'angle se ferme ?", ["les mêmes morceaux, un carré c² plus petit"]],
        [18.8, [["12 cm² en trop", D.RED]], ["angle aigu, 60° : c² = 13, moins que 9 + 16"]], [22.6, "Et de retour à 90° ?", ["on ramène le sommet C"]],
        [24.5, [["Égalité : angle droit en C", D.GREEN]], ["a² + b² = c² à 90°, pour aucun autre angle"]]]); }
    /* ---- cadrage : même échelle pour tous les angles usuels, figure centrée ---- */
    function cadre(W, f){ var w = 0, h = 0; [60, 90, 120, f.G].forEach(function(g){ var q = figure(f.a, f.b, g); w = Math.max(w, q.R - q.L); h = Math.max(h, q.T + q.B); }); var s = Math.min((W - 44) / w, (HS - 28) / h); return {s: s, xm: W / 2 - ((f.L + f.R) / 2 - f.c / 2) * s, y: Y0 + 14 + (HS - 28 - (f.T + f.B) * s) / 2 + f.T * s}; }
    function rentre(f, m, W){ var x0 = m.xm - f.c / 2 * m.s; return x0 + f.L * m.s > 14 && x0 + f.R * m.s < W - 14 && m.y - f.T * m.s > Y0 + 6 && m.y + f.c * m.s < Y0 + HS - 6; }
    /* C tiré n'importe où, AB presque fixe : a et b au millimètre, angle au degré, accroche à 90° */
    function depuis(X, Y){ var c0 = st.drag.c, dx = X, r, a, b, g; if (Y < 0.3) return null; a = Math.hypot(dx - c0 / 2, Y); b = Math.hypot(dx + c0 / 2, Y); g = Math.acos(D.clamp((a * a + b * b - c0 * c0) / (2 * a * b), -1, 1)) / RAD;
      if (Math.abs(g - 90) < 3){ r = c0 / 2 / Math.hypot(dx, Y); a = Math.hypot(dx * r - c0 / 2, Y * r); b = Math.hypot(dx * r + c0 / 2, Y * r); g = 90; } a = Math.round(a * 10) / 10; b = Math.round(b * 10) / 10; g = Math.round(g);
      if (a < 2 || a > 6 || b < 2 || b > 6 || g < 50 || g > 130) return null; var f = figure(a, b, g); return rentre(f, st.cam, G.W) ? f : null; }
    c.pointer(function(type, q){ var p = V.pt(q), z = null; if (!G.C) return; if (Math.hypot(p.x - G.C[0], p.y - G.C[1]) < 28) z = "C"; else if (G.zones.some(function(P){ return dans(P, p); })) z = "carre";
      if (type === "move" && !st.drag){ c.cv.style.cursor = z === "C" ? "grab" : z ? "pointer" : "default"; return; }
      if (type === "down"){ if (z === "C"){ stop(); st.u = 1; st.anim = false; var f0 = figure(st.a, st.b, st.g); st.drag = {c: f0.c, X: f0.x - f0.c / 2, Y: f0.h, ox: p.x - G.C[0], oy: p.y - G.C[1]}; } else if (z){ stop(); lance(); k.redraw(); return; } }
      if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag || !st.cam) return;
      var X = (p.x - st.drag.ox - st.cam.xm) / st.cam.s, Y = (st.cam.y - p.y + st.drag.oy) / st.cam.s, f = depuis(X, Y), lo = 0, hi = 1, m, i, e;
      if (!f) for (i = 0; i < 12; i++){ m = (lo + hi) / 2; e = depuis(D.lerp(st.drag.X, X, m), D.lerp(st.drag.Y, Y, m)); if (e){ f = e; lo = m; } else hi = m; } else lo = 1;
      if (f){ st.drag.X = D.lerp(st.drag.X, X, lo); st.drag.Y = D.lerp(st.drag.Y, Y, lo); st.a = f.a; st.b = f.b; st.g = f.G; sync(); } k.redraw(); });
    function dans(P, p){ var i, a, b, s = 0; for (i = 0; i < P.length; i++){ a = P[i]; b = P[(i + 1) % P.length]; s += (b[0] - a[0]) * (p.y - a[1]) - (b[1] - a[1]) * (p.x - a[0]) > 0 ? 1 : -1; } return Math.abs(s) === P.length; }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = G.W = V.begin(), dk = D.dk(ctx), on = demo.on, t = demo.t, f = figure(st.a, st.b, st.g), ti = cadre(W, f), i, j, CA = D.BLUE, CB = D.ORANGE;
      if (!st.cam || on) st.cam = ti; else if (!st.drag){ var v = Math.min(1, (st.dt || 0.05) * 7); ["s", "xm", "y"].forEach(function(q){ st.cam[q] += (ti[q] - st.cam[q]) * v; }); }
      var fini = st.u >= 1, cache = on ? t < 6.6 || t > 10.4 && t < 12.6 || t > 16.4 && t < 18.8 || t > 22.6 && t < 24.5 : !fini, dr = f.G === 90, ob = f.G > 90, ec = Math.abs(f.c2 - f.s), a2 = f.a * f.a, b2 = f.b * f.b, qe = (sg(ec) === " ≈ " ? "≈ " : "") + nz(ec);
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (cache) D.head(ctx, W, "a² + b² = c² ?", ["les carrés a² et b² remplissent-ils le carré c² ?"]);
      else if (dr) D.head(ctx, W, [[nz(a2) + " + " + nz(b2) + " = " + nz(f.s) + " : tout rentre", D.GREEN]], ["angle droit en C : a² + b² = c²"]);
      else D.head(ctx, W, [[qe + " cm² " + (ob ? "de vide" : "en trop"), D.RED]], [(ob ? "angle obtus, " : "angle aigu, ") + f.G + "° : c²" + sg(f.c2) + nz(f.c2) + (ob ? ", plus que " : ", moins que ") + nz(a2) + " + " + nz(b2), f.G + "° : c²" + sg(f.c2) + nz(f.c2) + (ob ? ", plus que " : ", moins que ") + nz(f.s)]);
      /* ---- la figure ---- */
      D.card(ctx, 10, Y0, W - 20, HS); ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 12); ctx.clip();
      var s = st.cam.s, A = [st.cam.xm - f.c / 2 * s, st.cam.y], B = [A[0] + f.c * s, A[1]], C = [A[0] + f.x * s, A[1] - f.h * s], cs = f.c * s, Z = [A[0] + cs / 2, A[1] + cs / 2];
      function carre(P, Q, n){ var ux = (Q[0] - P[0]) / n, uy = (Q[1] - P[1]) / n; return {P: [P, Q, [Q[0] + uy * n, Q[1] - ux * n], [P[0] + uy * n, P[1] - ux * n]], O: P, e: [ux, uy], m: [(P[0] + Q[0]) / 2 + uy * n / 2, (P[1] + Q[1]) / 2 - ux * n / 2]}; }
      var qb = carre(A, C, f.b), qa = carre(C, B, f.a), gros = f.b >= f.a ? qb : qa, petit = f.b >= f.a ? qa : qb, KC = [A, B, [B[0], B[1] + cs], [A[0], A[1] + cs]], Gr = f.b >= f.a ? {n: f.b, c: CB} : {n: f.a, c: CA}, Pt = f.b >= f.a ? {n: f.a, c: CA} : {n: f.b, c: CB}; G.C = C; G.zones = [qa.P, qb.P, KC];
      function hach(col, pas, w){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); for (var q = -HS; q < W + HS; q += pas){ ctx.moveTo(q, Y0 + HS); ctx.lineTo(q + HS, Y0); } ctx.stroke(); }
      /* le carré c² vide, puis les traces des deux petits carrés */
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); trace(ctx, KC); ctx.fillStyle = dk ? "#22334f" : "#eef2f7"; ctx.fill(); if (fini && ob && !(on && t < 10.6)){ ctx.clip(); ctx.fillStyle = dk ? "rgba(240,120,110,.16)" : "rgba(200,55,45,.09)"; ctx.fill(); hach(dk ? "rgba(240,130,120,.55)" : "rgba(200,55,45,.42)", 9, 1.6); } ctx.restore(); });
      [[qa, CA], [qb, CB]].forEach(function(q){ ctx.fillStyle = D.rgba(D.nt(ctx, q[1]), 0.13); D.raw(ctx, function(){ ctx.beginPath(); trace(ctx, q[0].P); ctx.fill(); }); if (st.u > 0) D.line(ctx, q[0].P.concat([q[0].P[0]]), q[1], 1.6, [5, 4]); });
      /* le triangle */
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; } ctx.beginPath(); trace(ctx, [A, B, C]); ctx.fillStyle = dk ? "#dfe7f3" : "#ffffff"; ctx.fill(); ctx.restore(); });
      /* les morceaux : le grand des deux carrés est coupé par son centre, parallèlement et perpendiculairement à AB ; l'autre reste entier */
      var M = [], or = Math.atan2(gros.e[1], gros.e[0]), op = Math.atan2(petit.e[1], petit.e[0]), tour = or - op; while (tour > Math.PI / 4 + 1e-9) tour -= Math.PI / 2; while (tour < -Math.PI / 4 - 1e-9) tour += Math.PI / 2;
      function av(n){ return D.ease(D.u(st.u * DUR, n * 0.72, n * 0.72 + 1.15 + (n === 4 ? 0.3 : 0))); }
      [[-1, 1], [1, 1], [1, -1], [-1, -1]].forEach(function(z, n){ var P = coupe(coupe(gros.P, z[0], 0, z[0] * gros.m[0]), 0, z[1], z[1] * gros.m[1]), w = av(n), dx = (Z[0] - z[0] * cs / 2 - gros.m[0]) * w, dy = (Z[1] - z[1] * cs / 2 - gros.m[1]) * w; M.push({P: P, dx: dx, dy: dy, r: 0, w: w, o: gros, k: Gr}); });
      var w4 = av(4); M.push({P: petit.P, dx: (Z[0] - petit.m[0]) * w4, dy: (Z[1] - petit.m[1]) * w4, r: tour * w4, w: w4, o: petit, k: Pt});
      M.forEach(function(q){ var ca = Math.cos(q.r), sa = Math.sin(q.r), m = q.o.m; q.Q = q.P.map(function(p){ var x = p[0] - m[0], y = p[1] - m[1]; return [m[0] + x * ca - y * sa + q.dx, m[1] + x * sa + y * ca + q.dy]; }); });
      var coupeVue = on ? D.u(t, 0.7, 1.7) : 1;
      function piece(q){ var base = D.nt(ctx, q.k.c), m = q.o.m, vol = Math.sin(Math.PI * q.w), n = q.k.n, e = q.o.e, l = n * s, x0 = q.o.P[0][0], y0 = q.o.P[0][1]; D.raw(ctx, function(){ ctx.save(); if (vol > 0.01){ ctx.shadowColor = dk ? "rgba(0,0,0,.6)" : "rgba(15,27,45,.38)"; ctx.shadowBlur = 16 * vol; ctx.shadowOffsetY = 7 * vol; } ctx.beginPath(); trace(ctx, q.Q); ctx.fillStyle = D.shade(base, dk ? -0.05 : 0.2); ctx.fill(); ctx.restore();
          ctx.save(); ctx.beginPath(); trace(ctx, q.Q); ctx.clip(); ctx.translate(m[0] + q.dx, m[1] + q.dy); ctx.rotate(q.r); ctx.translate(-m[0], -m[1]); ctx.fillStyle = D.lin(ctx, q.o.P[3][0], q.o.P[3][1], q.o.P[1][0], q.o.P[1][1], [[0, "rgba(255,255,255,.16)"], [1, "rgba(0,0,0,.07)"]]); ctx.fillRect(m[0] - l, m[1] - l, 2 * l, 2 * l); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1.1; ctx.beginPath(); for (var g = 1; g < n - 0.01; g++){ ctx.moveTo(x0 + e[0] * g, y0 + e[1] * g); ctx.lineTo(x0 + e[0] * g + e[1] * n, y0 + e[1] * g - e[0] * n); ctx.moveTo(x0 + e[1] * g, y0 - e[0] * g); ctx.lineTo(x0 + e[1] * g + e[0] * n, y0 - e[0] * g + e[1] * n); } ctx.stroke(); ctx.restore();
          ctx.lineJoin = "round"; if (q.k === Pt || coupeVue >= 1 || q.w > 0){ ctx.beginPath(); trace(ctx, q.Q); ctx.strokeStyle = dk ? "#0f1b2e" : "#ffffff"; ctx.lineWidth = 2; ctx.stroke(); } }); }
      M.slice().sort(function(p, q){ return (p.w >= 1 ? 0 : p.w > 0 ? 2 : 1) - (q.w >= 1 ? 0 : q.w > 0 ? 2 : 1); }).forEach(piece);
      if (coupeVue > 0 && M[0].w === 0){ [[1, 0], [0, 1]].forEach(function(z){ var P = gros.P, ts = [], n, p, q, u; for (n = 0; n < 4; n++){ p = P[n]; q = P[(n + 1) % 4]; var g0 = (p[0] - gros.m[0]) * z[1] + (p[1] - gros.m[1]) * z[0], g1 = (q[0] - gros.m[0]) * z[1] + (q[1] - gros.m[1]) * z[0]; if (g0 * g1 < 0){ u = g0 / (g0 - g1); ts.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]); } } if (ts.length === 2){ ts.sort(function(m, n){ return m[0] + m[1] - n[0] - n[1]; }); D.line(ctx, [ts[0], [D.lerp(ts[0][0], ts[1][0], coupeVue), D.lerp(ts[0][1], ts[1][1], coupeVue)]], D.INK, 2.4); } }); }
      /* ce qui est en trop : morceaux superposés, et ce qui dépasse du carré */
      if (fini && !dr && !ob) D.raw(ctx, function(){ var L = [], R = dk ? "rgba(214,72,62,.86)" : "rgba(200,55,45,.86)"; for (i = 0; i < 5; i++) for (j = i + 1; j < 5; j++){ var I = commun(M[i].Q, M[j].Q); if (I.length > 2 && Math.abs(aire(I)) > 0.5) L.push(aire(I) < 0 ? I.reverse() : I); }
          ctx.save(); ctx.beginPath(); L.forEach(function(P){ trace(ctx, P); }); ctx.clip(); ctx.fillStyle = R; ctx.fillRect(0, Y0, W, HS); hach("rgba(255,255,255,.55)", 9, 1.6); ctx.restore();
          ctx.save(); ctx.beginPath(); ctx.rect(0, Y0, W, HS); trace(ctx, KC.slice().reverse()); ctx.clip("evenodd"); M.forEach(function(q){ ctx.beginPath(); trace(ctx, q.Q); ctx.save(); ctx.clip(); ctx.fillStyle = R; ctx.fillRect(0, Y0, W, HS); hach("rgba(255,255,255,.55)", 9, 1.6); ctx.restore(); }); ctx.restore(); });
      var bord = fini && !cache ? (dr ? D.GREEN : D.RED) : D.INK; D.line(ctx, KC.concat([KC[0]]), bord, fini && !cache ? 4 : 3);
      D.line(ctx, [A, C, B, A], D.INK, 2.6);
      /* angle en C : équerre à 90°, arc sinon ; lettres des côtés, dans le triangle clair même la nuit */
      var uA = [(A[0] - C[0]) / f.b / s, (A[1] - C[1]) / f.b / s], uB = [(B[0] - C[0]) / f.a / s, (B[1] - C[1]) / f.a / s], ra = 13, cg = dr ? "#0f7a5c" : "#c8372d";
      D.raw(ctx, function(){ if (dr) D.line(ctx, [[C[0] + uA[0] * ra, C[1] + uA[1] * ra], [C[0] + (uA[0] + uB[0]) * ra, C[1] + (uA[1] + uB[1]) * ra], [C[0] + uB[0] * ra, C[1] + uB[1] * ra]], cg, 2.4); else { ctx.strokeStyle = cg; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(C[0], C[1], 17, Math.atan2(uB[1], uB[0]), Math.atan2(uA[1], uA[0])); ctx.stroke(); }
        var nb = [-uA[1], uA[0]], na = [uB[1], -uB[0]]; D.T(ctx, "b", D.lerp(C[0], A[0], 0.55) - nb[0] * 13, D.lerp(C[1], A[1], 0.55) - nb[1] * 13, {s: 15, w: 800, c: "#a85a00"}); D.T(ctx, "a", D.lerp(C[0], B[0], 0.55) - na[0] * 13, D.lerp(C[1], B[1], 0.55) - na[1] * 13, {s: 15, w: 800, c: "#1a5fa8"});
        var lx = [D.lerp(C[0], A[0], 0.55) - nb[0] * 13, D.lerp(C[0], B[0], 0.55) - na[0] * 13], fc = [0.5, 0.78, 0.25].filter(function(z){ return lx.every(function(v){ return Math.abs(v - A[0] - z * cs) > 15; }); })[0]; if (f.h * s > 60) fc = 0.5; D.T(ctx, "c", A[0] + cs * (fc || 0.5), A[1] - (ob || dr || fc !== 0.5 ? 11 : 19), {s: 15, w: 800, c: "#13233a"}); });
      /* repère pendant qu'on tire C : sur ce demi-cercle, l'angle est droit */
      if (st.drag){ ctx.save(); ctx.strokeStyle = D.GREEN; ctx.lineWidth = 1.8; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.arc((A[0] + B[0]) / 2, A[1], cs / 2, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore(); }
      /* étiquettes des carrés */
      function etq(q, L, n, col){ var mx = n * s * 1.02, tx = L.filter(function(z){ return D.tagW(ctx, z, 13.5) <= mx; })[0] || L[L.length - 1]; D.tag(ctx, tx, D.clamp(q.m[0], 14 + D.tagW(ctx, tx, 13.5) / 2, W - 14 - D.tagW(ctx, tx, 13.5) / 2), q.m[1], {s: 13.5, c: col}); }
      etq(qa, ["a² = " + nz(f.a) + "² = " + nz(a2), "a² = " + nz(a2), "a²"], f.a, D.BLUE); etq(qb, ["b² = " + nz(f.b) + "² = " + nz(b2), "b² = " + nz(b2), "b²"], f.b, D.OTX);
      D.tag(ctx, "c²", Math.min(B[0] + 9, W - 14 - D.tagW(ctx, "c²", 14)), A[1] + cs * 0.72, {s: 14, c: D.INK, a: "left"});
      /* poignée C et valeur de l'angle, dans l'espace libre entre les deux carrés */
      var bi = [-(uA[0] + uB[0]), -(uA[1] + uB[1])], nb2 = Math.hypot(bi[0], bi[1]) || 1, de = Math.max(33, 11 + 26 / Math.tan((90 - f.G / 2) * RAD)); D.tag(ctx, Math.round(f.G) + "°", C[0] + bi[0] / nb2 * de, C[1] + bi[1] / nb2 * de, {s: 13.5, c: dr ? D.GREEN : D.RED});
      D.dot(ctx, C[0], C[1], D.INK, 7); if (!on && !st.drag) D.appel(ctx, C[0], C[1], 8, D.INK, st.T); ctx.restore();
      /* ---- comparaison des aires : a² et b² bout à bout, c² dessous ---- */
      var y1 = Y0 + HS + 8, H1 = VH - 10 - y1, x0 = 22, bw = W - 44, u = bw / Math.max(40, f.s, f.c2), bh = 29, ya = y1 + 12, yb = ya + bh + 8; D.card(ctx, 10, y1, W - 20, H1);
      function barre(x, y, w, col, L){ D.raw(ctx, function(){ var cn = D.nt(ctx, col); D.rr(ctx, x, y, w, bh, 5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + bh, [[0, D.shade(cn, 0.14)], [1, cn]]); ctx.fill(); L = L.filter(function(z){ return D.tw(ctx, z, 14, 800) <= w - 12; })[0]; if (L) D.T(ctx, L, x + w / 2, y + bh / 2 + 0.5, {s: 14, w: 800, c: dk ? "#0f1b2e" : "#ffffff"}); }); return !!L; }
      barre(x0, ya, a2 * u - 1, D.BLUE, ["a² = " + nz(a2), nz(a2)]); barre(x0 + a2 * u + 1, ya, b2 * u - 1, D.OTX, ["b² = " + nz(b2), nz(b2)]);
      var tc = cache ? "c² = ?" : "c²" + sg(f.c2) + nz(f.c2), wc = f.c2 * u; barre(x0, yb, wc, "#4c6180", [tc, cache ? "?" : nz(f.c2)]);
      if (!dr && fini && !cache){ var xa = x0 + Math.min(f.s, f.c2) * u, xb = x0 + Math.max(f.s, f.c2) * u, yy = ob ? ya : yb, te = [qe + (ob ? " de vide" : " en trop"), qe], wz = xb - xa; D.raw(ctx, function(){ D.rr(ctx, xa + 2, yy + 1, Math.max(1, wz - 3), bh - 2, 5); ctx.fillStyle = dk ? "rgba(240,120,110,.18)" : "rgba(200,55,45,.10)"; ctx.fill(); }); ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]); D.rr(ctx, xa + 2, yy + 1, Math.max(1, wz - 3), bh - 2, 5); ctx.stroke(); ctx.restore();
        var dd = te.filter(function(z){ return D.tw(ctx, z, 13.5, 800) <= wz - 8; })[0]; if (dd) D.T(ctx, dd, (xa + xb) / 2, yy + bh / 2 + 0.5, {s: 13.5, w: 800, c: D.RED}); else { dd = te.filter(function(z){ return xb + 8 + D.tw(ctx, z, 13.5, 800) <= W - 22; })[0]; if (dd) D.T(ctx, dd, xb + 8, yy + bh / 2 + 0.5, {s: 13.5, w: 800, c: D.RED, a: "left"}); } }
      V.end();
      ro.set(0, nz(a2) + " + " + nz(b2) + " = " + nz(f.s) + " cm²"); ro.set(1, cache ? "?" : (sg(f.c2) === " ≈ " ? "≈ " : "") + nz(f.c2) + " cm²"); ro.set(2, Math.round(f.G) + "°" + (dr ? " (droit)" : ob ? " (obtus)" : " (aigu)")); ro.set(3, cache ? "?" : dr ? "c² = a² + b²" : ob ? "c² > a² + b²" : "c² < a² + b²");
      if (on) nt(t < 6.6 ? "Le carré b² est coupé par son centre, parallèlement et perpendiculairement au côté c. Les morceaux glissent, sans changer d'aire." : t < 10.4 ? "Les cinq morceaux remplissent le carré de l'hypoténuse, sans vide ni superposition : 9 + 16 = 25, donc c = 5 cm." : t < 12.6 ? "Les morceaux gardent leur aire totale : 25 cm². Et le carré c² ?" : t < 16.4 ? "Angle obtus : le côté c s'allonge, son carré est trop grand pour les morceaux. 37 − 25 = 12 cm² restent vides." : t < 18.8 ? "Les morceaux gardent leur aire totale : 25 cm². Et le carré c² ?" : t < 22.6 ? "Angle aigu : le côté c raccourcit, les morceaux se superposent ou dépassent. 25 − 13 = 12 cm² sont en trop." : t < 24.5 ? "Que se passe-t-il quand l'angle redevient droit ?" : "C'est le théorème de Pythagore, et sa réciproque : si a² + b² = c², alors le triangle est rectangle en C.");
      else if (cache) nt("Le plus grand des deux carrés est coupé par son centre, parallèlement et perpendiculairement au côté c. Les morceaux se déplacent, sans changer d'aire.");
      else if (dr) nt("Angle droit : les morceaux remplissent exactement le carré c². Donc c = √" + nz(f.s) + sg(f.c) + nz(f.c) + " cm.", "ok");
      else if (ob) nt("Angle obtus : c²" + sg(f.c2) + nz(f.c2) + " cm² est plus grand que a² + b² = " + nz(f.s) + " cm². L'égalité de Pythagore est fausse, le triangle n'est pas rectangle en C.", "warn");
      else nt("Angle aigu : c²" + sg(f.c2) + nz(f.c2) + " cm² est plus petit que a² + b² = " + nz(f.s) + " cm². L'égalité de Pythagore est fausse, le triangle n'est pas rectangle en C.", "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.dt = dt; st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.anim){ st.u += dt / DUR; st.wake = 5; if (st.u >= 1){ st.u = 1; st.anim = false; } } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c08-carres> */
/* <v8 m3-c08-dissection> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la place libre (hachurée) est a² + b², trois triangles glissent sans jamais se recouvrir, la place libre devient c² */
var M = D.M, H = 620, P1 = 0.28, P2 = 0.56, f1 = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m3-c08-dissection", ch:"c08", tag:"Preuve visuelle", titre:"Preuve sans calcul : quatre triangles qui se déplacent",
  resume:"Un grand carré de côté a + b, quatre triangles identiques : la place libre change de forme mais pas d'aire.",
  but:"Attrape un triangle et fais-le glisser (ou bouge le curseur). Au départ, la place libre est formée des carrés a² et b². À l'arrivée, c'est un seul carré : c².",
  aRetenir:"Dans les deux positions, la place libre = grand carré − 4 triangles : elle a la même aire. Donc a² + b² = c².",
  piege:"Ce n'est pas un « dessin qui illustre » : c'est une démonstration. Les triangles sont seulement déplacés, jamais déformés, et ils ne se recouvrent jamais.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, drag = null, wake = 4, joue = false, p = [0, 0, 0], av = 0, duo = 0;
    var ak = k.slider("a", 2, 8, 0.5, 3, "", stop), bk = k.slider("b", 2, 8, 0.5, 5, "", stop), tt = k.slider("Position (1 → 2)", 0, 1, 0.02, 0, "", function(){ stop(); joue = false; deplie(+tt.value); });
    k.button("Faire glisser les triangles", function(){ stop(); if (somme() > 0.99) deplie(0); joue = true; }, true);
    var demo = D.demo(k, function(){ ak.set(3); bk.set(5); joue = false; drive(0); }), ro = k.readouts(["a² + b²", "c²", "Grand carré − 4 triangles", "Hypoténuse c"]), nt = D.note(k);
    function deplie(v){ p = [D.u(v, 0, P1), D.u(v, P1, P2), D.u(v, P2, 1)]; } function somme(){ return p[0] * P1 + p[1] * (P2 - P1) + p[2] * (1 - P2); }
    function stop(){ if (demo.on){ demo.stop(); av = 1; duo = 0; p = p.map(function(v){ return v; }); tt.set(Math.round(somme() * 50) / 50); } wake = 4; }
    /* ---- démo ---- */
    function drive(t){ var e = function(a, b){ return D.ease(D.u(t, a, b)); }; p = t < TF - 0.45 ? [e(6.8, 8.3), e(8.6, 10.1), e(10.5, 12.5)] : [0, 0, 0]; duo = t < TF - 0.45 ? e(17, 18.3) : 0; av = D.u(t, 3, 4); tt.set(Math.round(somme() * 50) / 50); }
    var TI = [[0, "Peut-on prouver Pythagore sans calcul ?", "", "Prouver Pythagore sans calcul ?"], [3, [["Place libre : "], ["*a*²", "BL"], [" et "], ["*b*²", "OR"]], "quatre triangles identiques dans un grand carré"], [6.6, "On fait glisser les triangles"], [12.9, [["La place libre devient "], ["*c*²", "VE"]], ["un seul carré, celui de l'hypoténuse", "le carré de l'hypoténuse"]],
      [17, "On compare les deux dessins"], [18.6, [["Oui : "], ["*a*²", "BL"], [" + "], ["*b*²", "OR"], [" = "], ["*c*²", "VE"]], ["même grand carré, mêmes triangles : même place libre", "mêmes triangles : même place libre"]]];
    /* quatre triangles : sommets au départ, déplacement ; l'hypoténuse de 1 et de 3 sert de rail au quatrième */
    function pieces(A, B){ var s = A + B; return [{p:[[0, A], [A, A], [0, s]], d:[0, -A], q:0}, {p:[[s, 0], [s, A], [A, 0]], d:[0, 0], q:-1}, {p:[[A, s], [0, s], [A, A]], d:[B, 0], q:1}, {p:[[A, A], [A, 0], [s, A]], d:[-A, B], q:2}]; }
    function libre(j){ return j === 2 ? p[0] > 0.999 && p[1] > 0.999 : p[2] < 0.001; }
    function dans(P, x, y){ var i, n = 0; for (i = 0; i < 3; i++){ var a = P[i], b = P[(i + 1) % 3]; n += (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) > 0 ? 1 : -1; } return Math.abs(n) === 3; }
    c.pointer(function(type, q){ var z = V.pt(q), g = G.g, h = null; if (!g) return; wake = 4; var x = (z.x - g.x) / g.u, y = (g.y - z.y) / g.u, PC = pieces(+ak.value, +bk.value);
      if (!drag && (!demo.on || duo < 0.01)) PC.forEach(function(o){ if (o.q < 0) return; var P = o.p.map(function(s){ return [s[0] + o.d[0] * p[o.q], s[1] + o.d[1] * p[o.q]]; }); if (dans(P, x, y)) h = o; });
      if (type === "move"){ c.cv.style.cursor = h && libre(h.q) ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); joue = false; if (libre(h.q)) drag = {o:h, x:x, y:y, v:p[h.q]}; }
      if (type === "drag" && drag){ var d = drag.o.d, L = d[0] * d[0] + d[1] * d[1], v = drag.v + ((x - drag.x) * d[0] + (y - drag.y) * d[1]) / L; v = D.clamp(v, 0, 1); p[drag.o.q] = v < 0.02 ? 0 : v > 0.98 ? 1 : v; tt.set(Math.round(somme() * 50) / 50); } if (type === "up") drag = null; });
    /* ---- dessin d'un grand carré : coin bas gauche (x, y), u pixels par unité, P = avancement, al = a² et b² teintés, cc = c² teinté ---- */
    function figure(ctx, x, y, u, A, B, P, al, cc, o){ var s = A + B, X = function(q){ return [x + q[0] * u, y - q[1] * u]; }, tr = function(L){ return function(z){ L.forEach(function(q, i){ var m = X(q); if (i) z.lineTo(m[0], m[1]); else z.moveTo(m[0], m[1]); }); z.closePath(); }; }, K = [[0, 0], [s, 0], [s, s], [0, s]], fs = D.clamp(s * u * 0.095, 20, 34);
      M.hach(ctx, tr(K), "GR", 8, [x, y - s * u, x + s * u, y]);
      if (al > 0){ [[[0, 0], [A, 0], [A, A], [0, A]], [[A, A], [s, A], [s, s], [A, s]]].forEach(function(L, i){ ctx.save(); ctx.globalAlpha *= al; M.zone(ctx, tr(L), "FD", 1); M.zone(ctx, tr(L), i ? "OR" : "BL", 0.20); M.line(ctx, L.concat([L[0]]).map(X), i ? "OR" : "BL", 2.2); var m = X([(L[0][0] + L[2][0]) / 2, (L[0][1] + L[2][1]) / 2]), z = Math.min(fs, (i ? B : A) * u * 0.5); M.T(ctx, (i ? "*b*" : "*a*") + "²", m[0], m[1], {s:Math.max(18, z), c:i ? "OR" : "BL", a:"center"}); ctx.restore(); }); }
      if (cc > 0){ var C = [[A, 0], [s, A], [B, s], [0, B]]; ctx.save(); ctx.globalAlpha *= cc; M.zone(ctx, tr(C), "FD", 1); M.zone(ctx, tr(C), "VE", 0.20); ctx.restore(); }
      pieces(A, B).forEach(function(q, i){ var v = q.q < 0 ? 0 : P[q.q], L = q.p.map(function(z){ return [z[0] + q.d[0] * v, z[1] + q.d[1] * v]; }), pl = o.pulse && o.pulse[i] || 0; M.zone(ctx, tr(L), M.pale(ctx, "EN", 0.80 - 0.18 * pl), 1); M.line(ctx, L.concat([L[0]]).map(X), "EN", 1.8); });
      if (cc > 0){ ctx.save(); ctx.globalAlpha *= cc; M.line(ctx, [[A, 0], [s, A], [B, s], [0, B], [A, 0]].map(X), "VE", 2.6); var n = X([s / 2, s / 2]); M.T(ctx, "*c*²", n[0], n[1], {s:fs * 1.15, c:"VE", a:"center"}); ctx.restore(); }
      M.line(ctx, K.concat([K[0]]).map(X), "EN", 2.4); return X; }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, A = +ak.value, B = +bk.value, s = A + B, v = somme(), ar = A * A + B * B, fin = p[2] > 0.999, deb = v < 0.001, cte = on ? D.u(t, 12.9, 13.7) * (t < TF - 0.45 ? 1 : 0) : fin ? 1 : 0, r = Math.sqrt(ar);
      M.page(ctx, W, H); if (on) M.head(ctx, W, mob && h[3] || h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else if (fin) M.head(ctx, W, [["Place libre : "], ["*c*² = " + f1(ar), "VE"]], ["la même que " + f1(A * A) + " + " + f1(B * B) + " au départ", "la même qu'au départ"]); else if (deb) M.head(ctx, W, [["Place libre : "], ["*a*²", "BL"], [" + "], ["*b*²", "OR"], [" = " + f1(ar)]], ["attrape un triangle et fais-le glisser", "fais glisser un triangle"]); else M.head(ctx, W, "La place libre vaut toujours " + f1(ar), ["elle change de forme, pas d'aire", "même aire, autre forme"]);
      var S0 = Math.min(W - 66, 372), x0 = (W - S0) / 2 - 10, y0 = 276 + S0 / 2, u0 = S0 / s, gp = mob ? 26 : 40, S1 = Math.min((W - 40 - gp) / 2, 236), yd = 292 + S1 / 2, xg = (W - 2 * S1 - gp) / 2, xd = xg + S1 + gp, L = D.lerp, e = duo, al2 = on ? av * (1 - D.u(t, 6.6, 7)) * (t < TF - 0.45 ? 1 : 0) : deb ? 1 : 0;
      var pu = on && t < 3 ? [0, 1, 2, 3].map(function(i){ return Math.max(0, 1 - Math.abs(t - 0.5 - i * 0.55) / 0.45); }) : null, fo = on ? Math.min(t > TF - 0.45 ? D.u(t, TF - 0.3, TF) : 1, t > TF - 0.9 && t <= TF - 0.45 ? 1 - D.u(t, TF - 0.9, TF - 0.45) : 1) : 1; G.g = {x:x0, y:y0, u:u0}; ctx.save(); ctx.globalAlpha = fo;
      if (e > 0){ ctx.save(); ctx.globalAlpha = fo * D.u(e, 0.35, 0.9); figure(ctx, xg, yd, S1 / s, A, B, [0, 0, 0], 1, 0, {}); M.T(ctx, "avant : *a*² + *b*²", xg + S1 / 2, yd + 26, {s:mob ? 17 : 20, a:"center"}); M.T(ctx, "après : *c*²", xd + S1 / 2, yd + 26, {s:mob ? 17 : 20, a:"center"}); ctx.restore(); }
      var X = figure(ctx, L(x0, xd, e), L(y0, yd, e), L(u0, S1 / s, e), A, B, p, al2, cte, {pulse:pu});
      /* cotes, sur le triangle qui ne bouge pas : b en bas, a à droite, c le long de l'hypoténuse */
      if (e < 1){ ctx.save(); ctx.globalAlpha = fo * (1 - D.u(e, 0, 0.3)); var yb = y0 + 19, xr = x0 + S0 + 19; M.cote(ctx, x0, yb, x0 + A * u0, yb, "*a*", "BL", 20); M.cote(ctx, x0 + A * u0, yb, x0 + S0, yb, "*b*", "OR", 20); M.cote(ctx, xr, y0, xr, y0 - A * u0, "*a*", "BL", 20); M.cote(ctx, xr, y0 - A * u0, xr, y0 - S0, "*b*", "OR", 20);
        var mx = X([A + B / 2, A / 2]), nx = A / r, ny = B / r; M.T(ctx, "*c*", mx[0] + nx * 15, mx[1] + ny * 15, {s:21, c:"VE", a:"center"}); M.line(ctx, [[x0 + S0 - 12, y0], [x0 + S0 - 12, y0 - 12], [x0 + S0, y0 - 12]], "EN", 1.3); ctx.restore(); }
      /* poignées : triangles que l'on peut pousser maintenant */
      if (!on) pieces(A, B).forEach(function(q){ if (q.q < 0 || !libre(q.q)) return; if (drag && drag.o.q !== q.q) return; var P = q.p, m = X([(P[0][0] * 2 + P[1][0] + P[2][0]) / 4 + q.d[0] * p[q.q], (P[0][1] * 2 + P[1][1] + P[2][1]) / 4 + q.d[1] * p[q.q]]), g = X([0, 0]), d = X(q.d), l = Math.hypot(d[0] - g[0], d[1] - g[1]), ux = (d[0] - g[0]) / l, uy = (d[1] - g[1]) / l, w = p[q.q]; if (w < 0.99) M.fl(ctx, m[0] + ux * 9, m[1] + uy * 9, m[0] + ux * 27, m[1] + uy * 27, "EN", 2, 8); if (w > 0.01) M.fl(ctx, m[0] - ux * 9, m[1] - uy * 9, m[0] - ux * 27, m[1] - uy * 27, "EN", 2, 8); M.poi(ctx, m[0], m[1], "EN", 7, w < 0.01 || drag ? T0 : null); });
      ctx.restore();
      /* l'égalité se complète au bon moment */
      var vg = on ? D.u(t, 3.2, 4) * (t > TF - 0.9 ? 1 - D.u(t, TF - 0.9, TF - 0.45) : 1) : 1, vd = on ? D.u(t, 13, 13.8) * (t > TF - 0.9 ? 1 - D.u(t, TF - 0.9, TF - 0.45) : 1) : fin ? 1 : 0, ve = on ? t >= 18.6 && t < TF - 0.45 : fin; var es = mob ? 42 : 48, EQ = [["*a*^{2}", "BL", vg], [" + ", "EN", vg], ["*b*^{2}", "OR", vg], [" = ", ve ? "EN" : "GR", vg], [vd > 0 ? "*c*^{2}" : "?", vd > 0 ? "VE" : "GR", vd > 0 ? vd : vg]], wt = [0]; EQ.forEach(function(q, n){ wt.push(wt[n] + M.w(ctx, n === 4 ? "*c*^{2}" : q[0], es)); });
      EQ.forEach(function(q, n){ if (q[2] <= 0) return; ctx.save(); ctx.globalAlpha *= q[2]; M.T(ctx, q[0], W / 2 - wt[5] / 2 + (wt[n] + wt[n + 1]) / 2, 534, {s:es, c:q[1], a:"center"}); ctx.restore(); });
      M.leg(ctx, W, H - 26, [["*a*, *b* : côtés de l'angle droit", "EN"], ["*c* : hypoténuse", "VE"]], mob ? 14.5 : 16); V.end();
      var sc = !on || t >= 13; ro.set(0, f1(A * A) + " + " + f1(B * B) + " = " + f1(ar)); ro.set(1, sc && (on || fin) ? f1(ar) : "?"); ro.set(2, f1(s * s) + " − 4 × " + f1(A * B / 2) + " = " + f1(ar)); ro.set(3, sc && (on || fin) ? (Math.abs(r - Math.round(r * 100) / 100) < 1e-9 ? f1(r) : "√" + f1(ar) + " ≈ " + D.fx(r, 2)) : "?");
      nt(on && t < 6.6 ? "Zone hachurée ou colorée : la place que les quatre triangles laissent libre." : !deb && !fin ? "Les triangles glissent sans se recouvrir : l'aire libre reste " + f1(ar) + " (unité : un carreau de côté 1)." : fin && sc ? "L'aire libre est la même avant et après : " + f1(A * A) + " + " + f1(B * B) + " = " + f1(ar) + " = c². Cela marche pour tous les triangles rectangles." : "Position 1 : la place libre est formée du carré a² = " + f1(A * A) + " et du carré b² = " + f1(B * B) + ".", fin && sc ? "ok" : ""); }
    k.draw(function(){ wake = 4; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); } else { if (joue){ var v = Math.min(1, somme() + dt * 0.22); deplie(v); tt.set(Math.round(v * 50) / 50); wake = 2; if (v >= 1) joue = false; } if ((wake -= dt) > 0 || drag) render(); } }).play(); drive(0);
  }
});
})();
/* </v8 m3-c08-dissection> */
/* <v8 m3-c08-spirale> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 3 (schéma plat animé) : la spirale se construit triangle après triangle, puis la dernière hypoténuse se pose sur une règle à la même échelle */
var H = 620, NM = 16;
SFA.sim({
  id:"m3-c08-spirale", ch:"c08", tag:"Racines carrées", titre:"La spirale de Théodore : construire √2, √3, √4…",
  resume:"Chaque nouveau triangle rectangle de côté 1 fabrique la racine carrée suivante : six triangles donnent √7.",
  but:"Ajoute des triangles avec le curseur, ou attrape le point rouge et fais-le tourner. La dernière hypoténuse est posée sur la règle, à la même échelle : lis sa longueur. Les points dorés sont les carrés parfaits, leur longueur est un nombre entier.",
  aRetenir:"Quand les côtés de l'angle droit mesurent √k et 1, l'hypoténuse vaut √(k + 1), car (√k)² + 1² = k + 1. Les longueurs √2, √3, √5… se construisent à la règle et à l'équerre.",
  piege:"√3 ≈ 1,732 n'est pas égal à 1,732 : les décimales de √3 ne s'arrêtent jamais. On garde √3 pour la valeur exacte.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24, T0 = 0, G = {}, drag = false, wake = 4, nv = 6, cam = 6, rep = 1, flash = 0, PH = [0], PT = [[1, 0]], j;
    for (j = 1; j <= NM; j++){ PH.push(PH[j - 1] + Math.atan(1 / Math.sqrt(j))); PT.push([Math.sqrt(j + 1) * Math.cos(PH[j]), Math.sqrt(j + 1) * Math.sin(PH[j])]); }
    var nk = k.slider("Nombre de triangles", 1, NM, 1, 6, "", function(){ stop(); }); k.button("Ajouter un triangle", function(){ stop(); nk.set(+nk.value >= NM ? 1 : +nk.value + 1); }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Dernière hypoténuse", "Valeur approchée", "Carré parfait ?"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); nk.set(D.clamp(Math.ceil(nv - 1e-6), 1, NM)); } rep = 1; wake = 4; }
    /* ---- démo : nv = nombre de triangles tracés (avec la partie en cours), cam = cadrage, rep = report sur la règle ---- */
    function drive(t){ var e = function(a, b){ return D.u(t, a, b); }, F = t > TF - 0.5; flash = t < 3.2 ? e(0.3, 2.7) * 7.2 : -1; rep = t < 16.9 || F ? 0 : D.ease(e(16.9, 18.4));
      if (t < 3.2 || F){ nv = 6; cam = 6; } else { nv = e(3.5, 4.9) + e(7.6, 9.3) + e(10.3, 11.1) + e(11.3, 12.1) + e(12.3, 13.1) + e(13.3, 14.3); cam = D.lerp(6, 1, D.ease(e(3.2, 3.9))) + D.ease(e(7.1, 8)) + 4 * D.ease(e(9.9, 13.3)); } nk.set(D.clamp(Math.floor(nv + 1e-6), 1, NM)); }
    var TI = [[0, "Comment tracer √{7} sans calculatrice ?", "", "Tracer √{7} sans calculatrice ?"], [3.2, "On part de deux côtés de 1"], [5, [["Hypoténuse : "], ["√{2}", "#c8372d"]], "1² + 1² = 2"], [7.3, "On ajoute 1, à angle droit"], [9.9, "Chaque triangle donne la racine suivante", "", "À chaque fois, la racine suivante"], [14.4, [["Six triangles : voilà "], ["√{7}", "#c8372d"]], "(√{6})² + 1² = 6 + 1 = 7"], [18.5, [["√{7} ≈ 2,65", "#c8372d"], [" : tracée, pas calculée"]], ["une règle, une équerre et six triangles suffisent", "une règle et une équerre suffisent"]]];
    /* ---- cadrage : boîte des sommets pour n triangles, même unité pour la figure et pour la règle ---- */
    function boite(n){ var x0 = 0, x1 = 1, y0 = 0, y1 = 0, i; for (i = 0; i <= n; i++){ x0 = Math.min(x0, PT[i][0]); x1 = Math.max(x1, PT[i][0]); y0 = Math.min(y0, PT[i][1]); y1 = Math.max(y1, PT[i][1]); } return [x0, x1, y0, y1]; }
    function cadre(z, W){ var a = Math.floor(z), f = z - a, b = Math.min(NM, a + 1), A = boite(a), B = boite(b), E = A.map(function(v, i){ return D.lerp(v, B[i], f); }), L = Math.sqrt(D.lerp(a, b, f) + 1); return {u:Math.min((W - (W < 420 ? 82 : 96) - 34 * D.u(z, 12, 15) - 26 * D.u(z, 6, 7)) / (E[1] - E[0]), 272 / (E[3] - E[2]), (W - 80) / (L * 1.12)), cx:(E[0] + E[1]) / 2, cy:(E[2] + E[3]) / 2}; }
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g; if (!g) return; wake = 4; var d = Math.hypot(p.x - g.px, p.y - g.py), zone = p.y > 92 && p.y < 446; if (type === "move"){ c.cv.style.cursor = d < 26 ? "grab" : "default"; return; }
      if (type === "down" && (d < 30 || (zone && Math.hypot(p.x - g.ox, p.y - g.oy) > 20))){ stop(); drag = true; } if (type === "up") drag = false;
      if (drag && (type === "down" || type === "drag")){ var a = Math.atan2(g.oy - p.y, p.x - g.ox), n0 = +nk.value, b = 1, bd = 9, i; if (a < 0) a += 2 * Math.PI; if (type === "drag" && n0 > 8 && a < 0.5) a = 2 * Math.PI; if (type === "drag" && n0 <= 4 && a > 5.2) a = 0; for (i = 1; i <= NM; i++) if (Math.abs(PH[i] - a) < bd){ bd = Math.abs(PH[i] - a); b = i; } nk.set(b); } });
    function carre(n){ var r = Math.round(Math.sqrt(n)); return r * r === n ? r : 0; }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, dk = D.dk(ctx), full = Math.floor(nv + 1e-6), fr = nv - full, n = on ? Math.max(1, full) : +nk.value, m = n + 1, pf = carre(m), val = Math.sqrt(m), i, RO = "#c8372d", OCR = dk ? "#e8b64a" : "#c98a12", tx = D.sg(val, 2) + D.nz(val, 2);
      if (on) D.head(ctx, W, mob && h[3] || h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else D.head(ctx, W, [[n + " triangle" + (n > 1 ? "s" : "") + " : "], ["√{" + m + "}" + tx, pf ? "#a86e00" : RO]], pf ? m + " est un carré parfait : la longueur est un entier" : n === 1 ? "1² + 1² = 2" : "(√{" + n + "})² + 1² = " + n + " + 1 = " + m);
      var K = cadre(D.clamp(cam, 1, NM), W), u = K.u, ox = W / 2 - K.cx * u, oy = 269 + K.cy * u, X = function(p){ return [ox + p[0] * u, oy - p[1] * u]; }, O = X([0, 0]), y1 = 452;
      D.card(ctx, 10, 92, W - 20, 352); D.card(ctx, 10, y1, W - 20, H - y1 - 10);
      function tri(a, b, L, al, der){ ctx.save(); ctx.globalAlpha *= al; var A = X(a), B = X(b); D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(O[0], O[1]); ctx.lineTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.closePath(); var cb = der ? (dk ? "#e0574b" : "#d9473b") : L % 2 ? (dk ? "#3f7cc4" : "#2f6fb5") : (dk ? "#5fa0d8" : "#5b9bd0"); ctx.fillStyle = D.lin(ctx, O[0], O[1], (A[0] + B[0]) / 2, (A[1] + B[1]) / 2, [[0, D.rgba(cb, 0.10)], [1, D.rgba(cb, der ? 0.42 : 0.50)]]); ctx.fill(); }); ctx.restore(); }
      /* triangles terminés */
      for (i = 1; i <= full; i++){ var fl = on && flash >= 0 ? Math.max(0, 1 - Math.abs(flash - i) / 0.9) : 0, der = i === full && fr < 0.02; tri(PT[i - 1], PT[i], i, 1, der && !fl); if (fl > 0){ ctx.save(); ctx.globalAlpha = fl * 0.5; tri(PT[i - 1], PT[i], i, 1, true); ctx.restore(); } }
      /* triangle en cours : le côté de 1 pousse à angle droit, puis l'hypoténuse */
      var a = Math.min(full, NM), s1 = D.ease(D.u(fr, 0, 0.5)), s2 = D.ease(D.u(fr, 0.5, 1)), nf = D.u(fr, 0, 0.02);
      if (fr > 0 && full < NM){ if (s2 > 0) tri(PT[full], PT[full + 1], full + 1, s2, true); }
      if (on && full === 0 && fr > 0 && fr < 1){ var g0 = D.ease(D.u(fr, 0, 0.22)); s1 = D.ease(D.u(fr, 0.25, 0.55)); D.line(ctx, [O, [O[0] + u * g0, O[1]]], D.BLUE, 4); }
      for (i = 0; i <= full; i++){ if (i === 0 && full === 0 && on) continue; var Q0 = X(PT[i]); D.line(ctx, [O, Q0], i === full && full > 0 && fr < 0.02 ? RO : D.BLUE, i === full && full > 0 && fr < 0.02 ? 4.2 : i === 0 ? 3 : 1.6); if (i > 0) D.line(ctx, [X(PT[i - 1]), Q0], "#13233a", 2.8); }
      if (fr > 0.0 && full < NM){ var A0 = PT[full], B0 = PT[full + 1], E1 = [A0[0] + (B0[0] - A0[0]) * s1, A0[1] + (B0[1] - A0[1]) * s1]; if (s1 > 0) D.line(ctx, [X(A0), X(E1)], "#13233a", 3); if (s2 > 0) D.line(ctx, [O, X([B0[0] * s2, B0[1] * s2])], RO, 4.2);
        /* équerre posée sur l'hypoténuse précédente */
        if (full > 0 && fr < 0.999){ var lA = Math.hypot(A0[0], A0[1]), ux = A0[0] / lA, uy = A0[1] / lA, vx = B0[0] - A0[0], vy = B0[1] - A0[1], q = function(r, s){ return X([A0[0] - ux * r + vx * s, A0[1] - uy * r + vy * s]); }, ae = Math.min(D.u(fr, 0, 0.1), 1 - D.u(fr, 0.72, 0.95)), r1 = Math.min(0.9, lA * 0.72); if (ae > 0) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= ae; ctx.beginPath(); [q(0, 0), q(r1, 0), q(0, 1.16)].forEach(function(p, z){ if (z) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); [q(r1 * 0.22, 0.28), q(r1 * 0.22, 0.64), q(r1 * 0.5, 0.28)].forEach(function(p, z){ if (z) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "rgba(232,182,74,.30)" : "rgba(224,160,40,.34)"; ctx.fill("evenodd"); ctx.strokeStyle = dk ? "#e8b64a" : "#b87a10"; ctx.lineWidth = 1.6; ctx.lineJoin = "round"; ctx.stroke(); for (var z = 1; z < 12; z++) D.line(ctx, [q(0, z / 10), q(0.05 + (z % 5 ? 0 : 0.05), z / 10)], dk ? "#e8b64a" : "#8f5c05", 1.1); ctx.restore(); }); } }
      /* angles droits */
      for (i = 1; i <= full + (fr > 0.5 ? 1 : 0) && i <= NM; i++){ var P0 = PT[i - 1], P1 = PT[i], l0 = Math.hypot(P0[0], P0[1]), sz = Math.min(11, u * 0.16) / u, e0 = [-P0[0] / l0 * sz, -P0[1] / l0 * sz], e1 = [(P1[0] - P0[0]) * sz, (P1[1] - P0[1]) * sz]; if (sz * u > 5) D.line(ctx, [X([P0[0] + e0[0], P0[1] + e0[1]]), X([P0[0] + e0[0] + e1[0], P0[1] + e0[1] + e1[1]]), X([P0[0] + e1[0], P0[1] + e1[1]])], "#13233a", 1.3); }
      /* côtés de longueur 1, racines le long des rayons ou au bout */
      var fs = mob ? 14.5 : 16.5, ful = fr < 0.02; for (i = 1; i <= full; i++) if (u > 44 || i === full){ var mi = [(PT[i - 1][0] + PT[i][0]) / 2, (PT[i - 1][1] + PT[i][1]) / 2], nx = -(PT[i - 1][0]), nl = Math.hypot(mi[0], mi[1]), Z = X(mi); D.T(ctx, "1", Z[0] + mi[0] / nl * 12, Z[1] - mi[1] / nl * 12, {s:fs, w:800, c:D.INK}); } if ((full > 0 || !on || fr > 0.25) && full < 15){ var Zb = X([0.5, 0]); D.T(ctx, "1", Zb[0], Zb[1] + 15, {s:fs, w:800, c:D.INK}); }
      if (fr > 0.55 && full < NM){ var mj = [(PT[full][0] + PT[full + 1][0]) / 2, (PT[full][1] + PT[full + 1][1]) / 2], ml = Math.hypot(mj[0], mj[1]), Zj = X(mj); D.T(ctx, "1", Zj[0] + mj[0] / ml * 12, Zj[1] - mj[1] / ml * 12, {s:fs, w:800, c:D.INK}); }
      for (i = 1; i <= full; i++){ var P = X(PT[i]), cr = carre(i + 1), der2 = i === full && ful, lr = PT[i], rl = Math.hypot(lr[0], lr[1]), ofs = mob ? 21 : 25, tl = "√{" + (i + 1) + "}" + (cr && (u > 44 || der2) ? " = " + cr : ""), w = D.tw(ctx, tl, fs, 800), ca = lr[0] / rl, sa = lr[1] / rl, gx = P[0] + ca * (ofs - 8 + w * 0.5 * Math.abs(ca)), gy = P[1] - sa * ofs; if (u <= 44 && !cr && !der2 && i % 2) { D.disc(ctx, P[0], P[1], 2.6, D.BLUE); continue; }
        var gc = D.clamp(gx, 22 + w / 2, W - 22 - w / 2); if (i === full && Math.abs(gc - gx) > 2){ gy = P[1] + (ca < 0 ? 21 : -21); gc = D.clamp(P[0], 22 + w / 2, W - 22 - w / 2); } D.T(ctx, tl, gc, gy, {s:der2 ? fs + 2.5 : fs, w:800, c:cr ? OCR : der2 ? RO : D.BLUE, halo:true}); if (cr) D.raw(ctx, function(){ D.disc(ctx, P[0], P[1], 11, D.rgba(OCR, 0.25)); D.disc(ctx, P[0], P[1], 6, OCR); }); else D.disc(ctx, P[0], P[1], der2 ? 5 : 3.2, der2 ? RO : D.BLUE); }
      if (on && full === 0) D.disc(ctx, O[0], O[1], 4.5, D.INK); D.disc(ctx, O[0], O[1], 4.5, D.INK); var PP = X(PT[Math.max(1, Math.min(NM, Math.round(nv)))]); G.g = {ox:O[0], oy:O[1], px:PP[0], py:PP[1]}; if (!on && ful){ D.appel(ctx, PP[0], PP[1], 9, RO, T0); D.dot(ctx, PP[0], PP[1], RO, 7); }
      /* carte du bas : le calcul de Pythagore, puis la règle */
      var vu = !on || (t >= 4.9 && t < TF - 0.5) , q7 = on && t < 3.2, nc = on ? Math.max(1, Math.floor(nv + 1e-6)) : n, xl = 34, yr = y1 + 92; if (vu) D.eq(ctx, (nc === 1 ? ["1² + 1² = "] : [{p:["√{" + nc + "}"], e:"2"}, " + 1² = " + nc + " + 1 = "]).concat([["" + (nc + 1), RO]]), W / 2, y1 + 27, {s:mob ? 18 : 21, a:"center", c:D.INK}); else D.T(ctx, q7 ? "√{7} = ?" : "1² + 1² = ?", W / 2, y1 + 27, {s:mob ? 18 : 21, w:800, c:D.MUT});
      D.raw(ctx, function(){ var xr = W - 24, hr = 38, z, pas = u > 42 ? 0.1 : 0.5; D.rr(ctx, xl - 12, yr, xr - xl + 12, hr, 4); ctx.fillStyle = dk ? "#33445f" : D.lin(ctx, 0, yr, 0, yr + hr, [[0, "#fbf0d4"], [1, "#eed9a6"]]); ctx.fill(); ctx.strokeStyle = dk ? "#6d83a8" : "#c9a75e"; ctx.lineWidth = 1.2; ctx.stroke(); for (z = 0; xl + z * u < xr - 3; z = Math.round((z + pas) * 10) / 10){ var ent = Math.abs(z - Math.round(z)) < 1e-6, x = xl + z * u; D.line(ctx, [[x, yr], [x, yr + (ent ? 15 : Math.abs(z * 2 - Math.round(z * 2)) < 1e-6 ? 11 : 6.5)]], dk ? "#dfe8f5" : "#5a4415", ent ? 1.8 : 1.1); if (ent && x < xr - 6) D.T(ctx, "" + z, x, yr + 26, {s:14, w:800, c:dk ? "#dfe8f5" : "#5a4415"}); } });
      if (rep > 0 && ful){ var th = PH[n], t1 = th <= 3.5 ? 0 : 2 * Math.PI, an = D.lerp(th, t1, rep), sx = D.lerp(O[0], xl, rep), sy = D.lerp(O[1], yr - 4, rep), ex = sx + Math.cos(an) * val * u, ey = sy - Math.sin(an) * val * u; D.line(ctx, [[sx, sy], [ex, ey]], RO, 5); D.disc(ctx, sx, sy, 3.5, RO); D.disc(ctx, ex, ey, 3.5, RO); if (rep > 0.995) D.T(ctx, "√{" + m + "}" + tx, D.clamp(ex, 78, W - 62), yr - 22, {s:mob ? 16 : 18, w:800, c:pf ? OCR : RO}); }
      V.end();
      var gt = !on || (t >= 5 && t < TF - 0.5); ro.set(0, gt ? "√" + m : "?"); ro.set(1, !gt || (on && n === 6 && t < 18.5) ? "?" : pf ? D.nz(val, 0) + " (exact)" : "≈ " + D.fx(val, 3)); ro.set(2, gt ? (pf ? "oui : √" + m + " = " + pf : "non") : "?");
      nt(!gt ? "Il faut seulement une règle et une équerre." : pf ? "√" + m + " = " + pf + " : " + m + " est un carré parfait, la longueur est un nombre entier." : "Triangle n° " + n + " : côtés de l'angle droit √" + n + " et 1, hypoténuse √" + m + ". Ses décimales ne s'arrêtent jamais : on garde √" + m + " pour la valeur exacte.", gt && pf ? "ok" : ""); }
    k.draw(function(){ wake = 4; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; } flash = -1; var n = +nk.value, d = n - nv, v = Math.max(1.5, Math.abs(d) * 2.4) * dt; nv = Math.abs(d) <= v ? n : nv + (d > 0 ? v : -v); if (d < 0 && nv < n + 1) nv = n; cam += (n - cam) * Math.min(1, dt * 4.5); if (Math.abs(n - cam) < 0.01) cam = n; if (Math.abs(d) > 0.001 || cam !== n || drag) wake = 2; if ((wake -= dt) > 0) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m3-c08-spirale> */
/* <v8 m3-c08-encadrement> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 (labo épuré clair) : une loupe posée sur une règle d'acier grossit 10 fois, 100 fois… autour de √2 ; le trait rouge ne tombe jamais sur une graduation */
var H = 604;
SFA.sim({
  id:"m3-c08-encadrement", ch:"c08", tag:"Irrationnels", titre:"Encadrer une racine carrée décimale par décimale",
  resume:"À la loupe, √2 tombe toujours entre deux graduations : 1,4 et 1,5, puis 1,41 et 1,42, puis 1,414 et 1,415…",
  but:"Grossis avec + et − (ou avec le curseur) : chaque grossissement par 10 donne une décimale de plus. Glisse le repère violet pour essayer un nombre : son carré est-il plus petit ou plus grand que 2 ? Choisis ensuite √9 et regarde la différence.",
  aRetenir:"Un encadrement donne une valeur approchée : par défaut (borne basse) et par excès (borne haute). Pour √2, aucun encadrement ne devient jamais une égalité : √2 est irrationnel, ses décimales ne s'arrêtent pas et ne se répètent pas.",
  piege:"Une calculatrice affiche 1,414213562 : c'est un arrondi. On n'écrit jamais « √2 = 1,414 ». Mais √9 = 3 est exact : 9 est un carré parfait.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = false, wake = 4, z = 0, xt = null;
    var Nk = k.select("Nombre", [[2, "√2"], [3, "√3"], [5, "√5"], [7, "√7"], [10, "√10"], [9, "√9 (carré parfait)"]], 2, function(){ stop(); xt = null; z = 0; }), dk0 = k.slider("Nombre de décimales", 0, 6, 1, 2, "", function(){ stop(); xt = null; });
    k.button("Grossir 10 fois", function(){ zoom(1); }, true); var demo = D.demo(k, function(){ Nk.set(2); drive(0); }), ro = k.readouts(["Borne basse", "Borne haute", "Carré de la borne basse", "Carré de la borne haute"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); dk0.set(D.clamp(Math.round(z), 0, 6)); xt = null; } wake = 4; }
    function zoom(s){ stop(); xt = null; var v = +dk0.value + s; dk0.set(v > 6 ? 0 : v < 0 ? 0 : v); }
    function drive(t){ var e = function(a, b){ return D.ease(D.u(t, a, b)); }; z = e(6, 7.5) + e(10.6, 12) + e(13.6, 14.9) + e(15.9, 17) + e(17.8, 18.8) + e(19.5, 20.5) - 6 * e(TF - 0.9, TF); if (t > TF - 0.9) z = 6 * (1 - e(TF - 0.9, TF)); dk0.set(D.clamp(Math.round(z), 0, 6)); }
    var TI = [[0, "Quelle est la dernière décimale de √{2} ?", "", "La dernière décimale de √{2} ?"], [3.2, "√{2} est entre 1 et 2", "car 1² = 1 et 2² = 4 : il faut un carré égal à 2"], [6, "On grossit 10 fois"], [7.7, "√{2} est entre 1,4 et 1,5", ["car 1,4² = 1,96 et 1,5² = 2,25", "1,4² = 1,96 et 1,5² = 2,25"]], [10.6, "On grossit encore, et encore…"], [20.7, "Il n'y a pas de dernière décimale", ["√{2} ne tombe jamais pile sur une graduation", "jamais pile sur une graduation"]]];
    /* ---- gestes : + et −, repère à essayer ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G.g, b = null; if (!g) return; wake = 4; g.B.forEach(function(o){ if (Math.hypot(p.x - o[0], p.y - o[1]) < 24) b = o; }); var l = Math.hypot(p.x - g.cx, p.y - g.cy) < g.R;
      if (type === "move"){ c.cv.style.cursor = b ? "pointer" : l ? "ew-resize" : "default"; return; } if (type === "down"){ if (b){ zoom(b[2]); return; } if (l){ stop(); drag = true; } } if (type === "up") drag = false;
      if (drag && (type === "down" || type === "drag") && Math.abs(z - dk0.value) < 0.05){ var d = +dk0.value, P = Math.pow(10, d + 1), lim = (g.R - 16) / (g.u * Math.pow(10, d)), v = Math.round((g.r + D.clamp((p.x - g.cx) / (g.u * Math.pow(10, d)), -lim, lim)) * P) / P; xt = Math.max(0, v); } });
    function acier(ctx, x0, y0, w, h, n){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, y0 + h, n ? [[0, "#5b6b86"], [0.5, "#48576f"], [1, "#36445a"]] : [[0, "#f3f5f8"], [0.45, "#dfe4ea"], [1, "#c3cad3"]]); ctx.fillRect(x0, y0, w, h); ctx.strokeStyle = n ? "rgba(255,255,255,.05)" : "rgba(255,255,255,.55)"; ctx.lineWidth = 1; ctx.beginPath(); for (var i = 3; i < h; i += 5){ ctx.moveTo(x0, y0 + i); ctx.lineTo(x0 + w, y0 + i); } ctx.stroke(); ctx.fillStyle = n ? "#7d8fae" : "#ffffff"; ctx.fillRect(x0, y0, w, 1.6); ctx.fillStyle = "rgba(30,45,70,.35)"; ctx.fillRect(x0, y0 + h - 1.6, w, 1.6); }
    function bouton(ctx, x, y, s, act, n){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(20,40,70,.3)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 2; D.disc(ctx, x, y, 17, act ? "#1a5fa8" : n ? "#33445f" : "#c9d1db"); ctx.restore(); D.line(ctx, [[x - 7, y], [x + 7, y]], "#ffffff", 3); if (s > 0) D.line(ctx, [[x, y - 7], [x, y + 7]], "#ffffff", 3); }); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, h = D.titre(t, TI), mob = W < 420, n = D.dk(ctx), N = +Nk.value, r = Math.sqrt(N), pf = Math.round(r) * Math.round(r) === N, d = D.clamp(Math.round(z), 0, 6), P = Math.pow(10, d), lo = pf ? r : Math.floor(r * P + 1e-9) / P, hi = pf ? r : (Math.floor(r * P + 1e-9) + 1) / P, net = D.clamp(1 - Math.abs(z - d) * 4, 0, 1), BL = D.BLUE, OR = "#b4560a", RO = "#c8372d", nom = "√{" + N + "}", f = function(v){ return D.fx(v, d); }, i, j;
      var carre = function(v){ var q = v * v, e = Math.round(q * 1e7) / 1e7; return [Math.abs(q - e) < 1e-11 ? " = " : " ≈ ", D.nz(e, 7)]; }, cL = carre(lo), cH = carre(hi), vu = !on || (t >= 3.2 && net > 0.9 && t < TF - 0.9);
      if (on) D.head(ctx, W, mob && h[3] || h[1], h[2] || "", null, D.u(t, h[0], h[0] + 0.3)); else if (pf) D.head(ctx, W, [[nom + " = " + D.nz(r, 0) + " ", "#0f7a5c"], ["exactement"]], "pile sur le trait, à tous les grossissements"); else D.head(ctx, W, [[nom + (d ? " commence par " : " est entre ")], [d ? f(lo) : f(lo) + " et " + f(hi), BL]], d ? ["encadré entre " + f(lo) + " et " + f(hi) + ", à " + D.nz(1 / P, d) + " près", "entre " + f(lo) + " et " + f(hi)] : "car " + D.nz(lo * lo, 0) + " < " + N + " < " + D.nz(hi * hi, 0));
      /* banc, règle d'acier à l'échelle 1, loupe */
      var x0 = 10, y0 = 92, w0 = W - 20, h0 = 362, cx = W / 2, R = Math.min(156, W / 2 - 24), cy = y0 + R + 14, uo = W / 3.1, u = R * 0.86, Z = Math.pow(10, z), hv = on ? Math.sin(T0 * 1.3) * 2 : 0; cy += hv; G.g = {cx:cx, cy:cy, R:R, u:u, r:r, B:[[x0 + 30, y0 + h0 - 30, -1], [x0 + 74, y0 + h0 - 30, 1]]};
      D.card(ctx, x0, y0, w0, h0);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, y0, w0, h0, 12); ctx.clip(); ctx.fillStyle = n ? "#1a2539" : "#edf1f5"; ctx.fillRect(x0, y0, w0, h0);
        var yr = y0 + R + 14 - 48, xa = Math.max(x0 - 4, cx - r * uo - 14); ctx.save(); ctx.shadowColor = "rgba(20,35,60,.35)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; ctx.fillStyle = "#b9c1cb"; ctx.fillRect(xa, yr, W - xa, 96); ctx.restore(); acier(ctx, xa, yr, W - xa, 96, n); var tk = n ? "#e3ebf7" : "#27364d";
        for (i = 0; i <= 60; i++){ var v = i / 10, x = cx + (v - r) * uo; if (x < xa || x > W) continue; D.line(ctx, [[x, yr], [x, yr + (i % 10 ? (i % 5 ? 13 : 19) : 30)]], tk, i % 10 ? 1.2 : 2); if (i % 10 === 0 && Math.abs(x - cx) > R + 14 && x < W - 22 && x > 24) D.T(ctx, "" + v, x, yr + 44, {s:17, w:800, c:tk}); }
        /* manche et cercle de la loupe */
        var a = 0.86, ca = Math.cos(a), sa = Math.sin(a), B0 = R + 8, B1 = R + 210; ctx.save(); ctx.shadowColor = "rgba(15,25,45,.4)"; ctx.shadowBlur = 12; ctx.shadowOffsetX = 4; ctx.shadowOffsetY = 7; D.line(ctx, [[cx + ca * B0, cy + sa * B0], [cx + ca * (B0 + 30), cy + sa * (B0 + 30)]], n ? "#8d9db8" : "#8996a8", 15); D.line(ctx, [[cx + ca * (B0 + 30), cy + sa * (B0 + 30)], [cx + ca * B1, cy + sa * B1]], n ? "#15294a" : "#1f3557", 27); ctx.beginPath(); ctx.arc(cx, cy, R + 8, 0, 6.2832); ctx.fillStyle = "#8996a8"; ctx.fill(); ctx.restore(); D.line(ctx, [[cx + ca * (B0 + 34) - sa * 6, cy + sa * (B0 + 34) + ca * -6 + 0], [cx + ca * B1 - sa * 6, cy + sa * B1 - ca * 6]], "rgba(255,255,255,.16)", 4);
        ctx.beginPath(); ctx.arc(cx, cy, R + 9, 0, 6.2832); ctx.fillStyle = D.lin(ctx, cx - R, cy - R, cx + R, cy + R, n ? [[0, "#b7c4d9"], [0.5, "#6b7c98"], [1, "#3b4961"]] : [[0, "#ffffff"], [0.35, "#aeb8c5"], [0.7, "#74818f"], [1, "#d5dbe2"]]); ctx.fill(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.save(); ctx.clip();
        /* vue grossie, toujours centrée sur la racine */
        var hb = R * 0.62, yb = cy - hb; ctx.fillStyle = n ? "#22304a" : "#fbfcfe"; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R); acier(ctx, cx - R, yb, 2 * R, hb * 2, n); var X = function(v){ return cx + (v - r) * u * Z; };
        if (!pf && net > 0){ ctx.save(); ctx.globalAlpha = net; var xl = X(lo), xh = X(hi); ctx.fillStyle = n ? "rgba(255,214,90,.20)" : "rgba(255,206,64,.34)"; ctx.fillRect(xl, yb, xh - xl, hb * 2); ctx.restore(); }
        for (j = 8; j >= 0; j--){ var q = Math.pow(10, j), s = u * Z / q; if (s < 5.5) continue; var i0 = Math.ceil((r - R / (u * Z)) * q - 1e-6), i1 = Math.floor((r + R / (u * Z)) * q + 1e-6), g = D.clamp(Math.log(s / 5.5) / Math.LN10 / 1.38, 0, 1), L = D.lerp(6, hb * 0.86, g), lw = D.lerp(0.7, 3, g); for (i = Math.max(0, i0); i <= i1; i++){ x = X(i / q); D.line(ctx, [[x, yb], [x, yb + L]], n ? "#e3ebf7" : "#27364d", lw); } }
        if (net > 0){ ctx.save(); ctx.globalAlpha = net; var i2 = Math.ceil((r - R * 0.98 / (u * Z)) * P - 1e-6), i3 = Math.floor((r + R * 0.98 / (u * Z)) * P + 1e-6), fz = mob ? 15 : 17; for (i = Math.max(0, i2); i <= i3; i++){ var vv = i / P, tv = D.fx(vv, d), wv = D.tw(ctx, tv, fz, 800), xv = X(vv), bas = Math.abs(vv - lo) < 1e-9, haut = Math.abs(vv - hi) < 1e-9, yl = yb + hb * 1.16; if (!bas && !haut && Math.abs(xv - cx) + wv / 2 > R * 0.94) continue; if (bas && pf) xv = cx + wv / 2 + 9; if (bas && !pf) xv = Math.min(xv, cx - wv / 2 - 7); if (haut && !pf) xv = Math.max(xv, cx + wv / 2 + 7); if (bas && !pf && xv - wv / 2 < cx - R * 0.95) xv = cx - R * 0.95 + wv / 2; if (haut && !pf && xv + wv / 2 > cx + R * 0.95) xv = cx + R * 0.95 - wv / 2; D.T(ctx, tv, xv, yl, {s:fz, w:800, c:pf && bas ? (n ? "#5fd39a" : "#0f7a5c") : bas ? (n ? "#8fc0ff" : BL) : haut ? (n ? "#ffb070" : OR) : (n ? "#a9b7cc" : "#6b7788"), halo:n ? "#3f4d65" : "rgba(226,231,237,.95)", hw:5}); } ctx.restore(); }
        /* la racine : un trait qui reste aussi fin */
        D.line(ctx, [[cx, cy - R * 0.80], [cx, cy + R * 0.50]], n ? "#ff8a80" : RO, 2.4); D.T(ctx, nom, cx, cy - R * 0.80 - 1, {s:mob ? 19 : 22, w:800, c:n ? "#ff8a80" : RO, halo:n ? "#22304a" : "#ffffff", hw:8});
        /* repère à essayer */
        if (!on && net > 0.95){ var dx = d + 1, xq = xt == null ? Math.round((Math.floor(r * P + 1e-9) / P + (pf ? 0.3 : 0.2) / P) * P * 10) / (P * 10) : xt, px = D.clamp(X(xq), cx - R + 14, cx + R - 14), sq = xq * xq, eq = Math.abs(sq - N) < 1e-11, VI = n ? "#b79bff" : "#6236c4", yk = cy + R * 0.66, t1 = D.fx(xq, dx), tt = t1 + "²" + (eq ? " = " + N : d < 3 ? (Math.abs(sq - Math.round(sq * 1e4) / 1e4) < 1e-11 ? " = " : " ≈ ") + D.nz(sq, 4) : "") + (eq ? "" : sq < N ? " < " + N : " > " + N); D.line(ctx, [[px, yb], [px, yb + hb * 1.16 - 13]], VI, 2, [5, 4]); D.line(ctx, [[px, yb + hb * 1.16 + 13], [px, yk]], VI, 2, [5, 4]); D.appel(ctx, px, yk, 8, VI, T0); D.disc(ctx, px, yk, 8, "#ffffff"); ctx.strokeStyle = VI; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(px, yk, 8, 0, 6.2832); ctx.stroke(); D.T(ctx, tt, cx, cy + R * 0.84, {s:mob ? 13.5 : 15, w:800, c:VI, halo:n ? "#22304a" : "#fbfcfe", hw:5}); }
        /* verre : bord assombri et reflet */
        ctx.fillStyle = D.rad(ctx, cx, cy, R * 0.72, R, [[0, "rgba(20,40,70,0)"], [1, "rgba(20,40,70,.26)"]]); ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R); ctx.beginPath(); ctx.ellipse(cx - R * 0.46, cy - R * 0.60, R * 0.34, R * 0.13, -0.72, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255," + (n ? 0.10 : 0.55) + ")"; ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.strokeStyle = "rgba(25,40,65,.55)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); });
      /* grossissement, + et − */
      bouton(ctx, x0 + 30, y0 + h0 - 30, -1, z > 0.5, n); bouton(ctx, x0 + 74, y0 + h0 - 30, 1, z < 5.5, n); D.T(ctx, net > 0.5 ? (d ? D.pick(ctx, ["grossi " + D.fx(P, 0) + " fois", "× " + D.fx(P, 0)], mob ? 14 : 15.5, 800, W / 2 - 118) : "taille réelle") : "on grossit…", x0 + 14, y0 + 21, {s:mob ? 14 : 15.5, w:800, c:D.INK, a:"left"});
      /* carte du bas : les deux bornes et leurs carrés */
      var yc = 464, hc = H - yc - 10, xg = W * (mob ? 0.215 : 0.22), xd = W - xg, sb = mob ? 20 : 27, ya = yc + 42; D.card(ctx, 10, yc, W - 20, hc); if (!pf) D.T(ctx, "trop petit", xg, yc + 17, {s:13.5, w:700, c:BL}); if (!pf) D.T(ctx, "trop grand", xd, yc + 17, {s:13.5, w:700, c:OR});
      var nn = vu && !(on && t < 3.2); if (pf){ D.T(ctx, nom + " = " + D.nz(r, 0), W / 2, ya + 2, {s:sb + 2, w:800, c:D.GREEN}); D.T(ctx, "carré parfait : 3² = 9", W / 2, ya + 36, {s:mob ? 14 : 15.5, w:800, c:D.INK}); }
      else { D.T(ctx, nn ? f(lo) : "?", xg, ya, {s:sb, w:800, c:BL}); D.T(ctx, "<", (xg + W / 2) / 2 + (mob ? 13 : 12), ya, {s:sb - 2, w:700, c:D.MUT}); D.T(ctx, nom, W / 2, ya, {s:sb + 1, w:800, c:RO}); D.T(ctx, "<", (xd + W / 2) / 2 - (mob ? 13 : 12), ya, {s:sb - 2, w:700, c:D.MUT}); D.T(ctx, nn ? f(hi) : "?", xd, ya, {s:sb, w:800, c:OR});
        var sc = mob ? (d > 3 ? 12.3 : 13) : 15; D.T(ctx, nn ? "carré" + cL[0] + cL[1] : "carré : ?", xg, ya + 31, {s:sc, w:700, c:BL}); D.T(ctx, "carré = " + N, W / 2, ya + 31, {s:sc, w:700, c:RO}); D.T(ctx, nn ? "carré" + cH[0] + cH[1] : "carré : ?", xd, ya + 31, {s:sc, w:700, c:OR}); }
      D.T(ctx, pf ? "aucun encadrement à faire : la valeur est exacte" : nn ? "largeur de l'encadrement : " + D.nz(1 / P, d) : "largeur de l'encadrement : ?", W / 2, ya + 62, {s:mob ? 13 : 14.5, w:700, c:D.MUT}); V.end();
      ro.set(0, pf ? "3 (exact)" : nn ? f(lo) : "?"); ro.set(1, pf ? "3 (exact)" : nn ? f(hi) : "?"); ro.set(2, nn ? (cL[0] === " ≈ " ? "≈ " : "") + cL[1] : "?"); ro.set(3, nn ? (cH[0] === " ≈ " ? "≈ " : "") + cH[1] : "?");
      nt(pf ? "√9 = 3 exactement : à chaque grossissement, le trait rouge tombe pile sur la graduation." : on && t > 20.7 ? "La loupe le montre sur six décimales ; une démonstration prouve que √2 n'est égal à aucune fraction, donc que ses décimales ne s'arrêtent jamais." : nn ? "Largeur de l'encadrement : " + D.nz(1 / P, d) + ". Les carrés des deux bornes entourent " + N + " sans jamais l'égaler." : "√" + N + " est le nombre positif dont le carré vaut " + N + ".", pf ? "ok" : ""); }
    k.draw(function(){ wake = 4; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; } var v = +dk0.value, e = v - z; if (e){ z += D.clamp(e, -dt * Math.max(0.9, Math.abs(e) * 1.6), dt * Math.max(0.9, Math.abs(e) * 1.6)); if (Math.abs(v - z) < 0.002) z = v; wake = 2; } if ((wake -= dt) > 0 || drag) render(); }).play(); drive(0);
  }
});
})();
/* </v8 m3-c08-encadrement> */
