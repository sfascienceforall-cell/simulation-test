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
/* Chapitre 9 : Thalès, rapports et similitude */
/* <v8 m3-c09-thales> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un escabeau vu de côté ; la barre [DE] glisse entre les deux montants en restant parallèle au sol : AD/AB = AE/AC = DE/BC ; si elle penche, les rapports ne sont plus égaux */
var AB = 200, AC = 180, nz = function(v, d){ return D.nz(v, d == null ? 3 : d); };
SFA.sim({
  id: "m3-c09-thales", ch: "c09", tag: "Thalès",
  titre: "Thalès sur un escabeau : la barre glisse, les rapports restent égaux",
  resume: "Une barre [DE] relie les deux montants d'un escabeau. Tant qu'elle est parallèle au sol, AD/AB, AE/AC et DE/BC sont égaux.",
  but: "Fais glisser la barre par D, écarte les pieds par C, puis penche la barre par E. Compare les trois rapports : quand sont-ils égaux ?",
  aRetenir: "Si (DE) // (BC), avec D sur [AB] et E sur [AC] : AD/AB = AE/AC = DE/BC. Les longueurs du triangle ADE sont proportionnelles à celles du triangle ABC.",
  piege: "Thalès ne marche que si les droites sont parallèles. Et il faut mettre en rapport des segments qui se correspondent : AD avec AB (pas avec DB).",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), TF = 27, Y0 = 90, HS = 384, G = {};
    var st = {t: 0.4, sh: 0, bc: 120, T: 0, wake: 5, drag: null}, SL = {};
    function curseur(q, lab, mn, mx, stp, v, u, f){ SL[q] = k.slider(lab, mn, mx, stp, v, u, function(w){ stop(); st[q] = f(w); }); }
    curseur("t", "Position de D : AD", 20, 180, 10, 80, "cm", function(w){ return w / AB; }); curseur("bc", "Écart des pieds BC", 100, 150, 5, 120, "cm", function(w){ return w; }); curseur("sh", "Décalage de E (0 = parallèle)", -54, 54, 9, 0, "cm", function(w){ return w / AC; });
    k.button("Remettre la barre parallèle au sol", function(){ stop(); st.sh = 0; sync(); }, true);
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["AD ÷ AB", "AE ÷ AC", "DE ÷ BC", "Droites"]), nt = D.note(k);
    function p5(v){ return Math.round(v * 20) / 20; }
    function te(){ return D.clamp(st.t + st.sh, 0.05, 1); }
    function stop(){ if (demo.on){ st.t = D.clamp(p5(st.t), 0.1, 0.9); st.sh = p5(st.sh); st.bc = Math.round(st.bc / 5) * 5; sync(); } demo.stop(); }
    function sync(){ SL.t.set(Math.round(st.t * AB)); SL.sh.set(Math.round(st.sh * AC)); SL.bc.set(Math.round(st.bc)); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease(D.u(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; }
    function drive(t){ st.t = cle(t, [[0.5, 0.4], [2.6, 0.75], [4.7, 0.2], [6.2, 0.4]]); st.bc = cle(t, [[10.5, 120], [12, 150], [22.6, 150], [23.6, 120]]); st.sh = cle(t, [[16.2, 0], [17.7, 0.3], [22.4, 0.3], [23.7, 0]]); st.t = Math.round(st.t * 200) / 200; st.sh = Math.round(st.sh * 200) / 200; st.bc = Math.round(st.bc); sync(); }
    function titre(t){ return D.titre(t, [[0, "Quelle longueur pour DE ?", ["une barre parallèle au sol, entre les deux montants", "une barre parallèle au sol"]], [1.7, "La barre glisse", ["parallèle au sol : les trois rapports avancent ensemble", "les trois rapports avancent ensemble"]],
        [6.4, [["DE = 48 cm", D.GREEN]], ["AD/AB = 80/200 = 0,4, donc DE = 0,4 × 120"]], [10.3, "Et si on écarte les pieds ?", ["le pied C recule, la barre reste parallèle au sol", "la barre reste parallèle au sol"]],
        [12.2, [["DE = 60 cm, toujours 0,4 × BC", D.GREEN]], ["BC = 150 cm, et 60/150 = 80/200 = 0,4"]], [16, "Et si la barre penche ?", ["E descend, D ne bouge pas"]],
        [17.9, [["Trois rapports différents", D.RED]], ["(DE) n'est plus parallèle à (BC) : pas de Thalès"]], [22.2, "On la remet parallèle au sol", ["E remonte, les pieds se rapprochent"]],
        [23.9, [["Rapports égaux : 0,4", D.GREEN]], ["(DE) // (BC) : AD/AB = AE/AC = DE/BC"]]]); }
    /* ---- gestes : D fait glisser la barre, E la fait pencher, C écarte les pieds ---- */
    c.pointer(function(type, q){ var p = V.pt(q), g = G, z = null, m = 26; if (!g.A) return; ["D", "E", "C"].forEach(function(n){ var d = Math.hypot(p.x - g[n][0], p.y - g[n][1]); if (d < m){ m = d; z = n; } });
      if (!z && Math.abs(p.y - D.lerp(g.D[1], g.E[1], D.clamp((p.x - g.D[0]) / (g.E[0] - g.D[0] || 1), 0, 1))) < 14 && p.x > g.D[0] && p.x < g.E[0]) z = "D";
      if (type === "move" && !st.drag){ c.cv.style.cursor = z === "C" ? "ew-resize" : z ? "grab" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = {n: z, dx: p.x - g[z][0], dy: p.y - g[z][1]}; k.redraw(); return; } if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return;
      var n = st.drag.n, py = p.y - st.drag.dy, u = (py - g.A[1]) / (g.B[1] - g.A[1]); if (n === "D") st.t = D.clamp(p5(u), 0.1, 0.9); else if (n === "E") st.sh = D.clamp(p5(D.clamp(u, 0.05, 1) - st.t), -0.3, 0.3); else st.bc = D.clamp(Math.round((p.x - st.drag.dx - g.B[0]) / g.s / 5) * 5, 100, 150); sync(); k.redraw(); });
    /* tube métallique entre deux points */
    function tube(ctx, P, Q, w, col, o){ var a = Math.atan2(Q[1] - P[1], Q[0] - P[0]), L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); ctx.translate(P[0], P[1]); ctx.rotate(a); if (o && o.ombre){ ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.25)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } D.rr(ctx, 0, -w / 2, L, w, o && o.r != null ? o.r : 3); ctx.fillStyle = D.lin(ctx, 0, -w / 2, 0, w / 2, [[0, D.shade(col, 0.1)], [0.35, D.shade(col, 0.5)], [0.6, col], [1, D.shade(col, -0.24)]]); ctx.fill(); ctx.restore(); }); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, T = st.t, E = te(), BC = st.bc, par = Math.abs(E - T) < 1e-3, i;
      var cA = (AB * AB + AC * AC - BC * BC) / (2 * AB * AC), DEc = Math.sqrt(Math.pow(T * AB, 2) + Math.pow(E * AC, 2) - 2 * T * AB * E * AC * cA), rA = T, rE = E, rD = DEc / BC, cache = on ? t < 6.4 || t > 10.3 && t < 12.2 || t > 16 && t < 17.9 || t > 22.2 && t < 23.9 : false, cE = on && (t > 16 && t < 17.9 || t > 22.2 && t < 23.9);
      function q(v, d){ return D.sg(v, d) + nz(v, d); }
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (par) D.head(ctx, W, [["DE" + q(DEc, 2) + " cm : rapports égaux", D.GREEN]], ["(DE) // (BC) : " + nz(T * AB, 1) + "/200 = " + nz(E * AC, 1) + "/180 = " + nz(DEc, 2) + "/" + BC + " = " + nz(T), nz(T * AB, 1) + "/200 = " + nz(E * AC, 1) + "/180 = " + nz(DEc, 2) + "/" + BC + " = " + nz(T)]);
      else D.head(ctx, W, [["Rapports différents", D.RED]], ["(DE) n'est pas parallèle à (BC) : pas de Thalès"]);
      /* ---- la pièce ---- */
      D.card(ctx, 10, Y0, W - 20, HS); var ys = Y0 + HS - 50, s = 1.68, xb = mob ? 34 : W / 2 - 150, xA = (AB * AB - AC * AC + BC * BC) / (2 * BC), hA = Math.sqrt(AB * AB - xA * xA), A = [xb + xA * s, ys - hA * s], B = [xb, ys], C = [xb + BC * s, ys], P = [D.lerp(A[0], B[0], T), D.lerp(A[1], B[1], T)], Q = [D.lerp(A[0], C[0], E), D.lerp(A[1], C[1], E)]; G = {A: A, B: B, C: C, D: P, E: Q, s: s};
      ctx.save(); D.rr(ctx, 11, Y0 + 1, W - 22, HS - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, Y0, 0, ys, dk ? [[0, "#18263e"], [1, "#1d2d49"]] : [[0, "#fbfcfe"], [1, "#eef3f8"]]); ctx.fillRect(10, Y0, W, HS); ctx.fillStyle = dk ? "#25364f" : "#dde4ec"; ctx.fillRect(10, ys - 9, W, 13); ctx.fillStyle = D.lin(ctx, 0, ys + 4, 0, Y0 + HS, dk ? [[0, "#33445f"], [1, "#25344c"]] : [[0, "#cbb79c"], [1, "#e0d2bd"]]); ctx.fillRect(10, ys + 4, W, 60); ctx.strokeStyle = dk ? "rgba(255,255,255,.08)" : "rgba(110,80,45,.22)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = -4; i < 14; i++){ ctx.moveTo(W / 2 + (i - 5) * 44, ys + 4); ctx.lineTo(W / 2 + (i - 5) * 62, Y0 + HS); } ctx.stroke();
        [[B[0], 30], [C[0], 24]].forEach(function(z){ ctx.fillStyle = dk ? "rgba(0,0,0,.4)" : "rgba(60,40,20,.25)"; ctx.beginPath(); ctx.ellipse(z[0], ys + 7, z[1], 4.5, 0, 0, 6.2832); ctx.fill(); }); });
      /* triangles ABC et ADE */
      function tri(L, col, al){ D.raw(ctx, function(){ ctx.beginPath(); L.forEach(function(z, n){ if (n) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); ctx.closePath(); ctx.fillStyle = D.rgba(D.nt(ctx, col), al); ctx.fill(); }); }
      tri([A, B, C], D.BLUE, dk ? 0.1 : 0.06); tri([A, P, Q], par ? D.GREEN : D.RED, dk ? 0.24 : 0.16);
      /* l'escabeau : montant arrière, marches, montant avant, plateau, patins */
      var alu = dk ? "#8fa3c0" : "#8a9bb2", al2 = dk ? "#7388a8" : "#74869f"; tube(ctx, A, C, 8, al2);
      tube(ctx, A, B, 11, alu, {ombre: true}); for (i = 1; i <= 6; i++){ var f = i / 7, mx = D.lerp(A[0], B[0], f), my = D.lerp(A[1], B[1], f); tube(ctx, [mx - 8, my], [mx + Math.min(34, 10 + i * 9), my], 8, dk ? "#5d7292" : "#5b6f8c", {r: 2, ombre: true}); }
      tube(ctx, [A[0] - 15, A[1] - 7], [A[0] + 15, A[1] - 7], 9, dk ? "#5d7292" : "#5b6f8c", {r: 3, ombre: true});
      D.raw(ctx, function(){ [B, C].forEach(function(z, n){ D.rr(ctx, z[0] - 9, ys - 5, 18, 10, 3); ctx.fillStyle = dk ? "#0f1b2e" : "#23324a"; ctx.fill(); }); D.disc(ctx, A[0], A[1], 6.5, dk ? "#dfe7f3" : "#23324a"); D.disc(ctx, A[0], A[1], 2.6, dk ? "#23324a" : "#dfe7f3"); });
      /* sol : droite (BC) ; barre : segment [DE] prolongé */
      var ex = 26, an = Math.atan2(Q[1] - P[1], Q[0] - P[0]), cv = par ? D.GREEN : D.RED; D.line(ctx, [[B[0] - 16, ys + 5], [C[0] + 16, ys + 5]], D.INK, 2.6); D.line(ctx, [[P[0] - Math.cos(an) * ex, P[1] - Math.sin(an) * ex], [Q[0] + Math.cos(an) * ex, Q[1] + Math.sin(an) * ex]], cv, 1.8, [5, 4]);
      tube(ctx, P, Q, 11, D.nt(ctx, D.VI), {ombre: true, r: 5});
      /* cotes le long des montants */
      function cote(M, N, sens, tx, col, ym){ var dx = N[0] - M[0], dy = N[1] - M[1], L = Math.hypot(dx, dy), nx = -dy / L * sens, ny = dx / L * sens, o = 23, a = [M[0] + nx * o, M[1] + ny * o], b = [N[0] + nx * o, N[1] + ny * o]; D.line(ctx, [a, b], col, 2); [a, b].forEach(function(z){ D.line(ctx, [[z[0] - nx * 5, z[1] - ny * 5], [z[0] + nx * 5, z[1] + ny * 5]], col, 2); }); var ex2 = (a[0] + b[0]) / 2 + (nx < 0 ? -8 : 8), pl = nx < 0 ? ex2 - 14 : W - 14 - ex2; tx = tx.filter(function(z){ return D.tw(ctx, z, 14, 800) <= pl; })[0] || tx[tx.length - 1]; D.T(ctx, tx, ex2, Math.min((a[1] + b[1]) / 2, ym || 1e4), {s: 14, w: 800, c: col, a: nx < 0 ? "right" : "left", halo: true}); }
      cote(A, P, 1, ["AD = " + nz(T * AB, 1) + " cm", nz(T * AB, 1) + " cm"], D.BLUE); cote(A, Q, -1, cE ? ["AE = ?", "?"] : ["AE = " + nz(E * AC, 1) + " cm", nz(E * AC, 1) + " cm"], D.OTX, Q[1] - 27);
      /* longueur DE : sous la barre si elle est assez longue, sinon à droite de E */
      var de = "DE" + (cache ? " = ?" : q(DEc, 2) + " cm"), wd = Math.max(D.tagW(ctx, de, 14.5), D.tagW(ctx, "DE = 48 cm", 14.5)), my2 = (P[1] + Q[1]) / 2 + 24, xm = (P[0] + Q[0]) / 2 + 8, dedans = par && DEc * s > wd + 52; if (my2 > ys - 22) my2 = (P[1] + Q[1]) / 2 - 24; if (dedans) D.tag(ctx, de, xm, my2, {s: 14.5, c: D.VI}); else if (Q[0] + 32 + wd > W - 13) D.tag(ctx, de, Math.min((P[0] + Q[0]) / 2 + (par ? 6 : an > 0.9 ? -wd / 2 - 12 : an > 0 ? -24 : 24), W - 14 - wd / 2), par ? my2 : Math.min((P[1] + Q[1]) / 2 + (an > 0.9 ? 16 : 36), ys - 24), {s: 14.5, c: D.VI}); else D.tag(ctx, de, Q[0] + 32, Q[1] + (par ? 0 : an > 0 ? -4 : 4), {s: 14.5, c: D.VI, a: "left"});
      /* sommets */
      function nom(n, x, y, col){ D.T(ctx, n, x, y, {s: 16, w: 800, c: col || D.INK, halo: true}); } nom("A", A[0], A[1] - 24); nom("B", B[0] - 1, ys + 22); nom("C", C[0] + 1, ys + 22); D.T(ctx, "BC = " + nz(BC, 0) + " cm", (B[0] + C[0]) / 2, ys + 23, {s: 14, w: 800, c: D.INK, halo: true});
      nom("D", P[0] - 26, P[1] + 15); nom("E", Q[0] + 19, Q[1] + 18);
      D.dot(ctx, P[0], P[1], D.INK, 7); D.dot(ctx, Q[0], Q[1], D.INK, 7); if (!on && !st.drag){ D.appel(ctx, P[0], P[1], 8, D.BLUE, st.T); D.appel(ctx, Q[0], Q[1], 8, D.OTX, st.T + 0.4); D.appel(ctx, C[0], C[1], 9, D.INK, st.T + 0.8); } if (!on) D.dot(ctx, C[0], C[1], D.INK, 6);
      ctx.restore();
      /* ---- les trois rapports : chaque barre entière vaut 1 ---- */
      var y1 = Y0 + HS + 8, H1 = VH - 10 - y1, rh = (H1 - 10) / 3, x0 = mob ? 112 : 126, x1 = W - (mob ? 84 : 94), L = x1 - x0; D.card(ctx, 10, y1, W - 20, H1);
      [["AD", "AB", T * AB, AB, rA, D.BLUE, 0], ["AE", "AC", E * AC, AC, rE, D.OTX, cE], ["DE", "BC", DEc, BC, rD, D.VI, cache]].forEach(function(z, n){ var y = y1 + 5 + rh * (n + 0.5), v = z[6] ? "?" : nz(z[2], 2); D.eq(ctx, [{f: [z[0], z[1]]}, z[6] ? " = " : D.sg(z[2], 2), {f: [v, nz(z[3], 0)]}], 22, y, {s: 13, c: z[5]});
        D.raw(ctx, function(){ D.rr(ctx, x0, y - 7, L, 14, 7); ctx.fillStyle = dk ? "#2a3b57" : "#e6ebf2"; ctx.fill(); ctx.save(); D.rr(ctx, x0, y - 7, L, 14, 7); ctx.clip(); var cn = D.nt(ctx, z[5]); ctx.fillStyle = D.lin(ctx, 0, y - 7, 0, y + 7, [[0, D.shade(cn, 0.2)], [1, cn]]); ctx.fillRect(x0, y - 7, L * z[4], 14); ctx.restore(); });
        D.T(ctx, z[6] ? "?" : q(z[4], 3).trim(), W - 22, y, {s: mob ? 14.5 : 16, w: 800, c: z[5], a: "right"}); });
      if (par) D.line(ctx, [[x0 + L * T, y1 + 7], [x0 + L * T, y1 + H1 - 7]], D.GREEN, 2.6); else [[rA, 0], [rE, 1], [rD, 2]].forEach(function(z){ var y = y1 + 5 + rh * (z[1] + 0.5); D.line(ctx, [[x0 + L * z[0], y - 12], [x0 + L * z[0], y + 12]], D.RED, 2.6); });
      V.end();
      ro.set(0, nz(T * AB, 1) + " ÷ 200" + q(rA, 3)); ro.set(1, cE ? "?" : nz(E * AC, 1) + " ÷ 180" + q(rE, 3)); ro.set(2, cache ? "?" : nz(DEc, 2) + " ÷ " + nz(BC, 0) + q(rD, 3)); ro.set(3, cE ? "?" : par ? "(DE) // (BC)" : "non parallèles");
      if (on) nt(t < 6.4 ? "Escabeau d'exemple : AB = 200 cm, AC = 180 cm, BC = 120 cm. Le sol porte (BC), la barre porte (DE)." : t < 10.3 ? "(DE) // (BC), donc AD/AB = DE/BC : 80/200 = DE/120, d'où DE = 80 × 120 ÷ 200 = 48 cm." : t < 12.2 ? "AD, AB, AE et AC ne changent pas. Et DE ?" : t < 16 ? "DE a grandi en même temps que BC : 60 ÷ 150 = 0,4. Le rapport reste celui de AD à AB." : t < 17.9 ? "La barre reste fixée en D, à 80 cm de A. Que deviennent les rapports ?" : t < 22.2 ? "D est à 0,4 de [AB], E à 0,7 de [AC] : (DE) et (BC) ne sont pas parallèles, le théorème de Thalès ne s'applique pas." : t < 23.9 ? "Que deviennent les trois rapports quand la barre redevient parallèle au sol ?" : "Les longueurs du triangle ADE valent 0,4 fois celles du triangle ABC.");
      else if (par) nt("La barre est parallèle au sol : les trois rapports valent " + nz(T) + ". Donc DE = " + nz(T) + " × " + BC + " = " + nz(DEc, 2) + " cm.", "ok");
      else nt("AD/AB = " + nz(rA) + " et AE/AC" + q(rE, 3) + " : ces rapports sont différents, donc (DE) n'est pas parallèle à (BC). Le théorème de Thalès ne s'applique pas.", "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m3-c09-thales> */
SFA.sim({
  id:"m3-c09-ombre", ch:"c09", tag:"Mesure indirecte", titre:"La hauteur d'un arbre grâce aux ombres",
  resume:"Un bâton et un arbre, deux ombres : la hauteur de l'arbre se calcule avec une proportion.",
  but:"Fais glisser le soleil (ou le curseur) : les ombres changent, mais pas la hauteur calculée. Active l'arrondi pour voir l'effet d'une mesure imprécise.",
  aRetenir:"Le bâton et l'arbre forment avec leurs ombres deux triangles semblables : hauteur de l'arbre ÷ hauteur du bâton = ombre de l'arbre ÷ ombre du bâton.",
  piege:"Il faut mesurer les deux ombres en même temps (même position du soleil). Et plus l'ombre du bâton est courte, plus une petite erreur de mesure fausse la hauteur.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.66}), P=S.draw.palette, T=S.draw.tint;
    var hb=k.slider("Hauteur du bâton",1,2,0.5,1.5,"m"), ha=k.slider("Hauteur de l'arbre (inconnue)",5,25,1,12,"m"), so=k.slider("Hauteur du soleil",20,75,5,40,"°");
    var rd=k.toggle("Mesurer les ombres au décimètre près",false);
    var ro=k.readouts(["Ombre du bâton","Ombre de l'arbre","Hauteur calculée"]); var nt=k.note(""); var geo={};
    M3.drag(c,function(){ return [{id:"s",x:geo.sx||30,y:geo.sy||40,r:9999}]; },function(id,p){ var f=(geo.gy-20-p.y)/(geo.gy-60); so.set(M3.snap(20+f*55,5,20,75)); k.redraw(); });
    k.draw(function(){
      c.clear(); var ctx=c.ctx, HB=hb.value, HA=ha.value, th=so.value*Math.PI/180, fs=M3.sz(c,13);
      var sb=HB/Math.tan(th), sa=HA/Math.tan(th), mb=rd.value?Math.round(sb*10)/10:sb, ma=rd.value?Math.round(sa*10)/10:sa, calc=HB*ma/mb;
      var gy=c.H-34, sc=Math.min((c.W-130)/(sa+sb+5),(gy-60)/Math.max(HA,10)), xt=96, xb=xt+sc*(sa+2.5);
      /* ciel et sol */
      var g=ctx.createLinearGradient(0,0,0,gy); g.addColorStop(0,"#dbeafe"); g.addColorStop(1,"#f7fbff"); ctx.fillStyle=g; ctx.fillRect(0,0,c.W,gy);
      ctx.fillStyle="#cfe3c6"; ctx.fillRect(0,gy,c.W,c.H-gy); S.draw.line(c,0,gy,c.W,gy,"#8fb085",2);
      /* soleil */
      var sy=gy-20-(so.value-20)/55*(gy-60), sx=30; geo.sx=sx; geo.sy=sy; geo.gy=gy;
      S.draw.glow(c,sx,sy,44,P.yellow,0.7); S.draw.dot(c,sx,sy,13,P.yellow); M3.handle(c,sx,sy,P.amber,false,6);
      S.draw.text(c,S.fmt(so.value,0)+"°",sx+30,sy+22,{size:fs,color:P.amber});
      /* ombres */
      ctx.fillStyle="rgba(40,55,70,.35)"; ctx.fillRect(xt,gy-3,sa*sc,6); ctx.fillRect(xb,gy-3,sb*sc,6);
      /* triangles semblables */
      ctx.beginPath(); ctx.moveTo(xt,gy-HA*sc); ctx.lineTo(xt,gy); ctx.lineTo(xt+sa*sc,gy); ctx.closePath(); ctx.fillStyle=T(P.green,0.14); ctx.fill();
      ctx.beginPath(); ctx.moveTo(xb,gy-HB*sc); ctx.lineTo(xb,gy); ctx.lineTo(xb+sb*sc,gy); ctx.closePath(); ctx.fillStyle=T(P.amber,0.22); ctx.fill();
      S.draw.line(c,xt,gy-HA*sc,xt+sa*sc,gy,P.amber,2,[5,4]); S.draw.line(c,xb,gy-HB*sc,xb+sb*sc,gy,P.amber,2,[5,4]);
      /* arbre et bâton */
      ctx.fillStyle="#7a5c3a"; ctx.fillRect(xt-4,gy-HA*sc*0.6,8,HA*sc*0.6);
      ctx.beginPath(); ctx.arc(xt,gy-HA*sc*0.72,Math.min(34,Math.max(12,HA*sc*0.2)),0,7); ctx.fillStyle="#3f8f68"; ctx.fill();
      ctx.beginPath(); ctx.arc(xt,gy-HA*sc,4,0,7); ctx.fillStyle=P.red; ctx.fill();
      ctx.fillStyle=P.amber; ctx.fillRect(xb-2.5,gy-HB*sc,5,HB*sc);
      M3.dim(c,xt-18,gy-HA*sc,xt-18,gy,"?",P.green); M3.dim(c,xb-14,gy-HB*sc,xb-14,gy,S.fmt(HB,1)+" m",P.amber);
      S.draw.label(c,S.fmt(ma,2)+" m",xt+sa*sc/2,gy+18,{color:"#3b4a5a",size:fs-1}); S.draw.label(c,S.fmt(mb,2)+" m",xb+Math.max(sb*sc/2,16),gy+18,{color:"#3b4a5a",size:fs-1});
      S.draw.label(c,"arbre ÷ "+S.fmt(HB,1)+" = "+S.fmt(ma,2)+" ÷ "+S.fmt(mb,2),c.W-14,18,{color:P.acc,size:fs,align:"right"});
      ro.set(0,S.fmt(mb,2)+" m"); ro.set(1,S.fmt(ma,2)+" m"); ro.set(2,S.fmt(HB,1)+" × "+S.fmt(ma,2)+" ÷ "+S.fmt(mb,2)+" = "+S.fmt(calc,2)+" m");
      nt.set(rd.value?(Math.abs(calc-HA)<0.005?"Même avec l'arrondi, le résultat est juste ici.":"Avec l'arrondi des ombres, on obtient "+S.fmt(calc,2)+" m au lieu de "+S.fmt(HA,0)+" m : l'erreur vient des mesures."):"Les deux triangles sont semblables : "+S.fmt(calc,2)+" m = hauteur de l'arbre, quelle que soit la hauteur du soleil.",rd.value&&Math.abs(calc-HA)>0.005?"warn":"ok");
    });
  }
});
SFA.sim({
  id:"m3-c09-echelle", ch:"c09", tag:"Facteur d'échelle", titre:"Agrandir ou réduire : k pour les longueurs, k² pour les aires",
  resume:"Quand les longueurs sont multipliées par k, le périmètre est multiplié par k, mais l'aire par k².",
  but:"Fais glisser la poignée rouge de l'image (ou le curseur) pour changer k. Les carreaux de l'image sont des agrandissements des carreaux de départ : compte-les. Change de figure, puis essaie les boutons A4 → A3 et A3 → A4.",
  aRetenir:"Rapport k de similitude : longueurs et périmètres × k ; aires × k². Pour doubler l'aire, il faut multiplier les longueurs par √2 ≈ 1,414 (141 %).",
  piege:"Agrandir à 200 % ne double pas l'aire : elle est multipliée par 4. Un agrandissement de 141 % double l'aire (A4 → A3).",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.82}), P=S.draw.palette, T=S.draw.tint;
    var SH={
      rect:{n:"Rectangle 3 × 2",pts:[[0,0],[3,0],[3,2],[0,2]]},
      L:{n:"Figure en L",pts:[[0,0],[3,0],[3,1],[1,1],[1,2],[0,2]]},
      tri:{n:"Triangle rectangle",pts:[[0,0],[3,0],[0,2]]},
      maison:{n:"Maison",pts:[[0,0],[3,0],[3,1.5],[1.5,2.5],[0,1.5]]}
    };
    function area(p){ var s=0; for(var i=0;i<p.length;i++){ var q=p[(i+1)%p.length]; s+=p[i][0]*q[1]-q[0]*p[i][1]; } return Math.abs(s)/2; }
    function perim(p){ var s=0; for(var i=0;i<p.length;i++){ var q=p[(i+1)%p.length]; s+=Math.hypot(q[0]-p[i][0],q[1]-p[i][1]); } return s; }
    var fg=k.seg("Figure",[["rect","Rectangle"],["L","En L"],["tri","Triangle"],["maison","Maison"]],"rect");
    var kk=k.slider("Rapport k",0.5,3,0.1,2,"");
    k.button("A4 → A3 (141 %)",function(){ kk.set(1.4); });
    k.button("A3 → A4 (71 %)",function(){ kk.set(0.7); });
    k.button("200 %",function(){ kk.set(2); });
    var ro=k.readouts(["Périmètre","Aire","Rapport des aires"]); var nt=k.note(""); var geo={};
    M3.drag(c,function(){ return geo.h?[geo.h]:[]; },function(id,p){ kk.set(M3.snap((p.x-geo.X2)/(3*geo.u),0.1,0.5,3)); k.redraw(); });
    function path(ctx,pts,ox,oy,u){ ctx.beginPath(); pts.forEach(function(p,i){ var x=ox+p[0]*u, y=oy-p[1]*u; i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.closePath(); }
    window.M3.fit(c,0.62,.82);
    k.draw(function(){
      c.clear(); var ctx=c.ctx, K=kk.value, sh=SH[fg.value], pts=sh.pts, fs=M3.sz(c,13), w=3, h=(fg.value==="maison"?2.5:2);
      var u=Math.min((c.W-44)/(w+w*3+0.8),(c.H-86)/(h*3)), ox=16, oy=c.H-26, X2=ox+w*u+u*0.8; geo.u=u; geo.X2=X2;
      /* figure de départ + carreaux unitaires */
      ctx.save(); path(ctx,pts,ox,oy,u); ctx.fillStyle=T(P.acc,0.22); ctx.fill(); ctx.clip();
      ctx.strokeStyle=T(P.acc,.55); ctx.lineWidth=1; ctx.beginPath(); for(var i=0;i<=w;i++){ ctx.moveTo(ox+i*u,oy-h*u); ctx.lineTo(ox+i*u,oy); } for(var j=0;j<=Math.ceil(h);j++){ ctx.moveTo(ox,oy-j*u); ctx.lineTo(ox+w*u,oy-j*u); } ctx.stroke(); ctx.restore();
      path(ctx,pts,ox,oy,u); ctx.strokeStyle=P.acc; ctx.lineWidth=2.8; ctx.lineJoin="round"; ctx.stroke();
      /* image agrandie : carreaux de côté k */
      var uk=u*K;
      ctx.save(); path(ctx,pts,X2,oy,uk); ctx.fillStyle=T(P.red,0.18); ctx.fill(); ctx.clip();
      ctx.strokeStyle=T(P.red,.6); ctx.lineWidth=1.2; ctx.beginPath(); for(i=0;i<=w;i++){ ctx.moveTo(X2+i*uk,oy-Math.ceil(h)*uk); ctx.lineTo(X2+i*uk,oy); } for(j=0;j<=Math.ceil(h);j++){ ctx.moveTo(X2,oy-j*uk); ctx.lineTo(X2+w*uk,oy-j*uk); } ctx.stroke(); ctx.restore();
      path(ctx,pts,X2,oy,uk); ctx.strokeStyle=P.red; ctx.lineWidth=2.8; ctx.stroke();
      /* cotes */
      M3.dim(c,ox,oy+14,ox+w*u,oy+14,"3",P.acc); M3.dim(c,X2,oy+14,X2+w*uk,oy+14,S.fmt(3*K,1),P.red);
      geo.h={id:"k",x:X2+w*uk,y:oy-h*uk*0+oy-oy,r:30}; var hy=oy-(fg.value==="tri"?0:h)*uk; geo.h.x=X2+(fg.value==="tri"?w*uk:w*uk); geo.h.y=oy-(fg.value==="tri"?0:(fg.value==="maison"?1.5:fg.value==="L"?1:h))*uk; if(fg.value==="L") geo.h.y=oy-uk;
      M3.handle(c,geo.h.x,geo.h.y,P.red,false,8);
      var A0=area(pts), A1=A0*K*K;
      S.draw.label(c,"départ",ox+w*u/2,oy-h*u-14,{color:P.acc,size:fs}); S.draw.label(c,"image × "+S.fmt(K,1),X2+w*uk/2,Math.max(16,oy-h*uk-14),{color:P.red,size:fs});
      /* grosse mention des copies */
      S.draw.label(c,"aire : "+S.fmt(A0,A0%1?1:0)+" → "+S.fmt(A0*K*K,2)+" carreaux de départ",c.W/2,14,{color:P.ink,size:fs-1.5});
      var per0=perim(pts);
      ro.set(0,S.fmt(per0,1)+" → "+S.fmt(per0*K,1)+"  (×"+S.fmt(K,1)+")"); ro.set(1,S.fmt(A0,A0%1?1:0)+" → "+S.fmt(A1,2)+"  (×"+S.fmt(K*K,2)+")"); ro.set(2,"k² = "+S.fmt(K,1)+"² = "+S.fmt(K*K,2));
      nt.set(Math.abs(K*K-2)<0.1?"Quasi doublement de l'aire : k ≈ √2 ≈ 1,414. C'est le passage A4 → A3.":Math.abs(K*K-0.5)<0.05?"Aire divisée par 2 : réduction A3 → A4 (k ≈ 0,707).":"Longueurs ×"+S.fmt(K,1)+", aire ×"+S.fmt(K*K,2)+" : chaque carreau devient un carreau "+S.fmt(K,1)+" fois plus long, donc "+S.fmt(K*K,2)+" fois plus grand.",Math.abs(K*K-2)<0.1||Math.abs(K*K-0.5)<0.05?"ok":"");
    });
  }
});
SFA.sim({
  id:"m3-c09-semblables", ch:"c09", tag:"Cas AA", titre:"Triangles semblables : deux angles suffisent",
  resume:"Deux triangles ayant les mêmes angles ont leurs côtés proportionnels.",
  but:"Règle les angles α et β et le rapport k (ou tire sur le sommet B' du grand triangle). Puis modifie un angle du second triangle pour casser la ressemblance. Active la superposition pour voir les côtés correspondants se « suivre ».",
  aRetenir:"Deux triangles qui ont deux angles égaux (cas AA) sont semblables : leurs côtés correspondants sont dans le même rapport k, et leurs angles sont égaux.",
  piege:"Semblables ne veut pas dire isométriques : même forme, pas forcément même taille. Les côtés correspondants sont ceux situés face aux angles égaux.",
  build:function(k,S){
    var M3=window.M3, c=k.canvas(0,{ratio:.78}), P=S.draw.palette, T=S.draw.tint;
    var al=k.slider("Angle α (A)",30,80,5,55,"°"), be=k.slider("Angle β (B)",30,80,5,65,"°"), kk=k.slider("Rapport k",0.5,2,0.1,1.5,"");
    var dl=k.slider("Changer β' du 2e triangle de",-20,20,5,0,"°");
    var ov=k.toggle("Superposer depuis A (homothétie)",false);
    var ro=k.readouts(["Côté c'/c","Côté a'/a","Côté b'/b","Angles"]); var nt=k.note(""); var geo={};
    function tri(base,A,B){ var C=Math.PI-A-B, ac=base*Math.sin(B)/Math.sin(C), cp=[ac*Math.cos(A),ac*Math.sin(A)]; return {A:[0,0],B:[base,0],C:cp,a:Math.hypot(base-cp[0],cp[1]),b:ac,c:base}; }
    M3.drag(c,function(){ return geo.h?[geo.h]:[]; },function(id,p){ kk.set(M3.snap((p.x-geo.ax)/(4*geo.sc),0.1,0.5,2)); k.redraw(); });
    window.M3.fit(c,0.62,.78);
    k.draw(function(){
      c.clear(); var ctx=c.ctx, A=al.value*Math.PI/180, B=be.value*Math.PI/180, K=kk.value, D=dl.value, B2=(be.value+D)*Math.PI/180, fs=M3.sz(c,13), over=ov.value;
      if(A+B>=Math.PI-0.05||A+B2>=Math.PI-0.05){ for(var q=0;q<4;q++) ro.set(q,"—"); nt.set("α + β (ou α + β') atteint 180° : le triangle n'existe plus. Diminue un angle.","warn"); return; }
      var T1=tri(4,A,B), T2=tri(4*K,A,B2), gap=over?0:1.4;
      var totW=over?Math.max(T1.B[0],T2.B[0],T1.C[0],T2.C[0],T2.C[0]):(Math.max(T1.B[0],T1.C[0])+gap+Math.max(T2.B[0],T2.C[0],0));
      var maxY=Math.max(T1.C[1],T2.C[1]), sc=Math.min((c.W-56)/totW,(c.H-78)/maxY), ox=22, oy=c.H-34;
      var o2=over?ox:ox+(Math.max(T1.B[0],T1.C[0])+gap)*sc;
      function Tr(p,o){ return [o+p[0]*sc, oy-p[1]*sc]; }
      var cols=[P.red,P.acc,P.green];
      function drawT(t,o,col,fill,lw,ang,pr){
        var a=Tr(t.A,o),b=Tr(t.B,o),cc=Tr(t.C,o); ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(b[0],b[1]); ctx.lineTo(cc[0],cc[1]); ctx.closePath(); ctx.fillStyle=fill; ctx.fill(); ctx.lineJoin="round"; ctx.strokeStyle=col; ctx.lineWidth=lw; ctx.stroke();
        if(ang){ var vs=[[a,b,cc,0],[b,cc,a,1],[cc,a,b,2]]; vs.forEach(function(v){ var p=v[0],q1=v[1],q2=v[2], a1=Math.atan2(q1[1]-p[1],q1[0]-p[0]), a2=Math.atan2(q2[1]-p[1],q2[0]-p[0]); var d=a2-a1; while(d>Math.PI)d-=2*Math.PI; while(d<-Math.PI)d+=2*Math.PI; var r=Math.min(26,sc*0.5);
          ctx.strokeStyle=cols[v[3]]; ctx.fillStyle=T(cols[v[3]],.3); ctx.lineWidth=2.4; ctx.beginPath(); ctx.moveTo(p[0],p[1]); ctx.arc(p[0],p[1],r,a1,a1+d,d<0); ctx.closePath(); ctx.fill(); ctx.stroke(); }); }
        return [a,b,cc]; }
      if(over){ var g=drawT(T2,o2,T(P.red,.7),T(P.red,.07),2.2,false); /* rayons homothétie */ }
      var d2=!over&&drawT(T2,o2,P.red,T(P.red,.08),2.8,false);
      var d1=drawT(T1,ox,P.acc,T(P.acc,.14),2.8,false);
      /* arcs d'angles colorés (triangle 1 et 2) */
      function arcs(t,o,ang2){ var a=Tr(t.A,o),b=Tr(t.B,o),cc=Tr(t.C,o); [[a,b,cc,0],[b,cc,a,1],[cc,a,b,2]].forEach(function(v){ var p=v[0],q1=v[1],q2=v[2], a1=Math.atan2(q1[1]-p[1],q1[0]-p[0]), a2=Math.atan2(q2[1]-p[1],q2[0]-p[0]), d=a2-a1; while(d>Math.PI)d-=2*Math.PI; while(d<-Math.PI)d+=2*Math.PI; var r=Math.min(24,sc*0.45)*(ang2&&v[3]===1&&D!==0?1.0:1);
        ctx.fillStyle=T(cols[v[3]],ang2&&v[3]===1&&D!==0?.55:.35); ctx.strokeStyle=cols[v[3]]; ctx.lineWidth=2.2; ctx.beginPath(); ctx.moveTo(p[0],p[1]); ctx.arc(p[0],p[1],r,a1,a1+d,d<0); ctx.closePath(); ctx.fill(); ctx.stroke(); }); }
      arcs(T1,ox,false); arcs(T2,o2,true);
      if(over){ [T2.B,T2.C].forEach(function(p,i){ var a=Tr([0,0],ox), b=Tr(p,o2); S.draw.line(c,a[0],a[1],b[0],b[1],T(P.grey,.6),1.2,[4,4]); }); }
      /* sommets */
      function names(t,o,pr,col){ var a=Tr(t.A,o),b=Tr(t.B,o),cc=Tr(t.C,o); [["A",a,-13,12],["B",b,12,12],["C",cc,0,-14]].forEach(function(q){ S.draw.dot(c,q[1][0],q[1][1],3.6,col); S.draw.text(c,q[0]+pr,q[1][0]+q[2],q[1][1]+q[3],{size:fs,color:col,math:true}); }); }
      names(T1,ox,"",P.acc); names(T2,o2,"'",P.red);
      /* longueurs des côtés (unités arbitraires : 1 u = 1 cm) */
      function sideL(t,o,pr,col,off){ var a=Tr(t.A,o),b=Tr(t.B,o),cc=Tr(t.C,o);
        [[b,cc,"a",t.a,1],[a,cc,"b",t.b,-1],[a,b,"c",t.c,0]].forEach(function(s){ var mx=(s[0][0]+s[1][0])/2,my=(s[0][1]+s[1][1])/2; var nx=s[0][1]-s[1][1], ny=s[1][0]-s[0][0], L=Math.hypot(nx,ny)||1; var sg=s[4]===1?1:s[4]===-1?-1:-1; var ox2=sg*nx/L*17, oy2=sg*ny/L*17; if(s[4]===0){ ox2=0; oy2=17; }
          S.draw.label(c,s[2]+pr+" = "+S.fmt(s[3],1),mx+ox2,my+oy2,{color:col,size:fs-2.5}); }); }
      if(!over){ sideL(T1,ox,"",P.acc); sideL(T2,o2,"'",P.red); }
      geo.h={id:"k",x:Tr(T2.B,o2)[0],y:Tr(T2.B,o2)[1],r:28}; geo.ax=o2; geo.sc=sc; M3.handle(c,geo.h.x,geo.h.y,P.red,false,7);
      ro.set(0,S.fmt(T2.c/T1.c,2)); ro.set(1,S.fmt(T2.a/T1.a,2)); ro.set(2,S.fmt(T2.b/T1.b,2));
      var simil=D===0;
      ro.set(3,simil?"A, B égaux : "+S.fmt(180-al.value-be.value,0)+"° pour C aussi":"β ≠ β' : "+be.value+"° et "+(be.value+D)+"°");
      nt.set(simil?"Trois rapports égaux à k = "+S.fmt(K,1)+" : les triangles sont semblables.":"Les rapports ne sont plus égaux : les triangles ne sont plus semblables (il leur manque un angle égal).",simil?"ok":"warn");
    });
  }
});
