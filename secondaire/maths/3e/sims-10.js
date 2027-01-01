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
/* Chapitre 10 : trigonométrie du triangle rectangle */
/* <v8 m3-c10-rapports> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : une équerre transparente qu'on agrandit ; les longueurs changent, le rapport reste le même tant que l'angle ne bouge pas */
var H = 620, OR = "#c25a0c", VE = D.GREEN, BL = D.BLUE, RO = D.RED, RD = Math.PI / 180, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
SFA.sim({
  id:"m3-c10-rapports", ch:"c10", tag:"Sinus, cosinus, tangente", titre:"Le rapport ne dépend que de l'angle",
  resume:"Agrandis l'équerre sans changer l'angle : les côtés grandissent, mais sin, cos et tan restent les mêmes.",
  but:"Glisse le sommet de l'équerre : l'angle change, les rapports changent. Change la taille seule (curseur) : ils ne bougent pas. Passe de l'angle α à l'angle β pour voir les rôles « opposé » et « adjacent » s'échanger.",
  aRetenir:"sin α = opposé ÷ hypoténuse ; cos α = adjacent ÷ hypoténuse ; tan α = opposé ÷ adjacent. Ces rapports ne dépendent que de α.",
  piege:"« Opposé » et « adjacent » dépendent de l'angle choisi : si tu changes d'angle, les rôles s'échangent. Et sin, cos ne dépassent jamais 1.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 23, T0 = 0, G = {}, drag = false, v = {};
    var al = k.slider("Angle α", 5, 85, 1, 30, "°", stop), sz = k.slider("Longueur de l'hypoténuse", 3, 8, 0.5, 6, "cm", stop), wh = k.seg("Angle observé", [["a", "α (en bas)"], ["b", "β (en haut)"]], "a", stop), gh = k.toggle("Montrer des équerres plus petites (même angle)", true, stop);
    var demo = D.demo(k, function(){ wh.set("a"); gh.set(true); drive(0); }), ro = k.readouts(["Opposé", "Adjacent", "Hypoténuse", "sin", "cos", "tan"]), nt = D.note(k);
    function lire(){ v = {a:+al.value, h:+sz.value, s:1, ct:1, fx:1, an:1, f:gh.value ? 1 : 0}; }
    function stop(){ demo.stop(); lire(); }
    function e(t, a, b){ return D.ease(D.u(t, a, b)); }
    /* démo : fx = longueurs lisibles (rien ne bouge) ; s, ct = sinus, cosinus et tangente connus ; an = angle lisible ; fan = contours des équerres à venir */
    function drive(t){ v = {a:30 + 30 * e(t, 12.2, 13.7) - 30 * e(t, 22.2, 22.9), h:6 + 2 * e(t, 6.8, 8.6) - 2 * e(t, 22.2, 22.9), s:t >= 3 ? 1 : 0, ct:t >= 17.2 ? 1 : 0, fx:((t >= 3 && t < 6.6) || (t >= 8.8 && t < 12) || (t >= 13.8 && t < 22.1)) ? 1 : 0, an:t < 12 || (t >= 13.8 && t < 22.1) ? 1 : 0, f:t >= 6.6 && t < 12 ? 1 : 0, fan:t < 6.8 ? 2 * e(t, 0.4, 2.7) : 0}; al.set(Math.round(v.a)); sz.set(D.clamp(Math.round(v.h * 2) / 2, 3, 8)); }
    var TI = [[0, "Triangle plus grand : sinus plus grand ?"],
      [3, [["Opposé 3 cm", OR], [", "], ["hypoténuse 6 cm", BL]], ["3 ÷ 6 = 0,5 : c'est le sinus de 30°"]],
      [6.6, "On agrandit, même angle"],
      [8.8, [["4 cm", OR], [" ÷ "], ["8 cm", BL], [" : encore 0,5"]], ["3 ÷ 6 et 4 ÷ 8 : plus grand, mais le même rapport", "plus grand, mais le même rapport"]],
      [12, [["On ouvre "], ["l'angle", RO]]],
      [13.8, [["60°", RO], [" : le sinus passe à 0,87"]], ["6,93 ÷ 8 ≈ 0,87, avec la même hypoténuse", "6,93 ÷ 8 ≈ 0,87"]],
      [17.2, [["Non : seul "], ["l'angle", RO], [" compte"]], ["cos et tan non plus ne dépendent pas de la taille", "cos et tan aussi, quelle que soit la taille"]]];
    c.pointer(function(type, q){ var p = V.pt(q), h = G.C && Math.hypot(p.x - G.C[0], p.y - G.C[1]) < 36; if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = true; }
      if (drag && type === "drag"){ var x = Math.max(1, p.x - G.o[0]), y = G.o[1] - p.y, a = D.clamp(Math.round(Math.atan2(y, x) / RD), 5, 85); al.set(a); sz.set(D.clamp(Math.round(Math.hypot(x, y) / ech(G.W, a) * 2) / 2, 3, 8)); lire(); } if (type === "up") drag = false; });
    /* pixels par cm : ne dépend que de l'angle, jamais de la taille */
    function ech(W, a){ var L = W - (W < 420 ? 114 : 130); return Math.min(L / 6.93, L / (8 * Math.cos(a * RD)), 288 / (8 * Math.sin(a * RD))); }
    function tra(ctx, L){ L.forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); }
    /* équerre en plastique transparent : bord biseauté, ouverture au milieu, graduations en cm */
    function equerre(ctx, o, h, a, sc, g){ var dk = D.dk(ctx), C = Math.cos(a * RD), N = Math.sin(a * RD), A = o, B = [o[0] + h * C * sc, o[1]], P = [B[0], o[1] - h * N * sc], la = h * N * sc, lb = h * sc, lc = h * C * sc, pe = la + lb + lc, I = [(la * A[0] + lb * B[0] + lc * P[0]) / pe, (la * A[1] + lb * B[1] + lc * P[1]) / pe], r = la * lc / pe, t = Math.min(30, r * 0.62), q = 1 - t / r, X = [A, B, P], Y = X.map(function(z){ return [I[0] + (z[0] - I[0]) * q, I[1] + (z[1] - I[1]) * q]; }), i;
      D.raw(ctx, function(){ ctx.save(); if (!dk && !g){ ctx.shadowColor = "rgba(20,45,80,.26)"; ctx.shadowBlur = 16; ctx.shadowOffsetY = 7; } ctx.beginPath(); tra(ctx, X); tra(ctx, Y); ctx.lineJoin = "round"; ctx.fillStyle = D.lin(ctx, A[0], P[1], B[0], A[1], dk ? [[0, g ? "rgba(90,140,200,.16)" : "#2b4a72"], [1, g ? "rgba(90,140,200,.16)" : "#1f3858"]] : [[0, g ? "rgba(150,195,240,.30)" : "#dcebfa"], [0.5, g ? "rgba(150,195,240,.24)" : "#c3dcf5"], [1, g ? "rgba(150,195,240,.34)" : "#aecff0"]]); ctx.fill("evenodd"); ctx.restore();
        ctx.save(); ctx.beginPath(); tra(ctx, X); tra(ctx, Y); ctx.clip("evenodd"); if (!g){ ctx.fillStyle = dk ? "rgba(255,255,255,.07)" : "rgba(255,255,255,.55)"; [[0.18, 0.07], [0.30, 0.025]].forEach(function(z){ var x = A[0] + (lc + la) * z[0], w = (lc + la) * z[1]; ctx.beginPath(); ctx.moveTo(x, A[1] + 4); ctx.lineTo(x + w, A[1] + 4); ctx.lineTo(x + w + la * 0.9, A[1] - la); ctx.lineTo(x + la * 0.9, A[1] - la); ctx.closePath(); ctx.fill(); }); } ctx.restore();
        ctx.lineJoin = "round"; ctx.strokeStyle = dk ? "rgba(170,205,250,.75)" : g ? "rgba(70,115,165,.55)" : "#6b93bf"; ctx.lineWidth = g ? 1.4 : 1.8; ctx.beginPath(); tra(ctx, X); ctx.stroke(); ctx.lineWidth = 1.2; ctx.beginPath(); tra(ctx, Y); ctx.stroke(); });
      if (g || t < 11) return {A:A, B:B, P:P};
      /* graduations : tous les 0,5 cm, nombres tous les cm si la place le permet */
      var cot = function(x0, y0, ux, uy, nx, ny, L, num, lib){ for (i = 1; i < L * 2 - 0.05; i++){ var s = i * 0.5 * sc, l = i % 2 ? 4 : 8, x = x0 + ux * s, y = y0 + uy * s; D.line(ctx, [[x + nx * 3, y + ny * 3], [x + nx * (3 + l), y + ny * (3 + l)]], "#3d5878", i % 2 ? 1 : 1.5); if (!(i % 2) && num && t > 23 && s > 46 && L * sc - s > 15 && lib(s)) D.T(ctx, String(i / 2), x + nx * 18, y + ny * 18, {s:12.2, w:800, c:"#3d5878"}); } };
      cot(A[0], A[1], C, -N, N, C, h, a > 16, function(s){ return (h * sc - s) * C > 52 && s * N > 40; }); cot(B[0], B[1], 0, -1, -1, 0, h * N, true, function(s){ return (la - s) * C / N > 46; }); cot(A[0], A[1], 1, 0, 0, -1, h * C, a > 16, function(s){ return lc - s > 30 && s * N / C > 44; }); return {A:A, B:B, P:P}; }
    function render(){ var ctx = c.ctx, W = G.W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, hd = D.titre(t, TI), a = v.a, h = v.h, bt = wh.value === "b", C = Math.cos(a * RD), N = Math.sin(a * RD), op = bt ? h * C : h * N, ad = bt ? h * N : h * C, g = bt ? 90 - a : a, nom = bt ? "β" : "α", si = op / h, co = ad / h, ta = op / ad, dk = D.dk(ctx), cOp = OR, cAd = VE, gr = Math.round(g);
      if (on) D.head(ctx, W, hd[1], hd[2] || "", null, D.u(t, hd[0], hd[0] + 0.3)); else D.head(ctx, W, [["sin "], [gr + "°", RO], [D.sg(si, 3) + nz(si, 3)]], ["change la taille seule : les trois rapports ne bougent pas", "change la taille : rien ne bouge ici"]);
      var sc = ech(W, a), larg = 8 * C * sc, ox = mob ? 30 : Math.max(34, (W - larg - 70) / 2), oy = 404 - Math.max(0, (288 - 8 * N * sc) * 0.34), o = [ox, oy]; G.o = o;
      /* plan de travail */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, oy, 0, 446, dk ? [[0, "#22344e"], [1, "#16243a"]] : [[0, "#dde4ec"], [1, "#eef2f6"]]); ctx.fillRect(0, oy + 1, W, 446 - oy); D.line(ctx, [[0, oy + 1], [W, oy + 1]], dk ? "#52688a" : "#a9b6c5", 1.6); });
      /* contours à venir (démo), puis l'équerre et ses petites sœurs posées dans le même coin */
      if (v.fan > 0.05){ [1].forEach(function(z){ var q = h + v.fan * z; ctx.save(); ctx.globalAlpha *= 0.8; D.line(ctx, [o, [ox + q * C * sc, oy], [ox + q * C * sc, oy - q * N * sc], o], "#7d93ad", 1.6, [6, 5]); ctx.restore(); }); }
      var E = equerre(ctx, o, h, a, sc, false); if (v.f) (on ? [4, 6].filter(function(z){ return z < h - 0.4; }) : [h * 2 / 3, h / 3]).forEach(function(z){ var x = ox + z * C * sc, y = oy - z * N * sc; D.line(ctx, [[x, oy], [x, y]], "#3d5878", 1.8, [5, 4]); D.disc(ctx, x, y, 3.6, "#3d5878"); }); G.C = E.P;
      /* les trois côtés */
      D.line(ctx, [E.A, E.B], bt ? OR : VE, 5); D.line(ctx, [E.B, E.P], bt ? VE : OR, 5); D.line(ctx, [E.A, E.P], BL, 5);
      var fs = mob ? 14 : 16, n2 = function(z){ return nz(z, 2) + " cm"; }, sL = function(z, f){ return v.fx ? D.sg(z, 2) === " = " ? n2(z) : "≈ " + n2(z) : "?"; };
      var nb = bt ? "opposé" : "adjacent", nv = bt ? "adjacent" : "opposé", m = (E.A[0] + E.B[0]) / 2, tb = D.seg; D.T(ctx, nb + "  " + sL(h * C), Math.max(m, ox + (mob ? 62 : 72)), oy + 20, {s:fs, w:800, c:bt ? OR : VE});
      var yv = D.clamp((E.B[1] + E.P[1]) / 2, 110, oy - 26); D.T(ctx, nv, E.B[0] + 11, yv - 10, {s:fs, w:800, c:bt ? VE : OR, a:"left"}); D.T(ctx, sL(h * N), E.B[0] + 11, yv + 10, {s:fs - (mob ? 1 : 0), w:800, c:bt ? VE : OR, a:"left"});
      ctx.save(); ctx.translate((E.A[0] + E.P[0]) / 2 - N * 17, (E.A[1] + E.P[1]) / 2 - C * 17); ctx.rotate(-a * RD); D.T(ctx, (h * sc > 190 ? "hypoténuse  " : "hyp.  ") + sL(h), 0, 0, {s:fs, w:800, c:BL}); ctx.restore();
      /* angle observé et angle droit */
      var ra = Math.max(13, Math.min(40, 0.62 * (bt ? h * N * sc : h * C * sc))), pet = (bt ? h * N * sc : h * C * sc) < 50, poi = function(x, y, t0){ D.T(ctx, t0, x, y, {s:fs + 1, w:800, c:RO, halo:true}); }; if (bt){ ctx.strokeStyle = RO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(E.P[0], E.P[1], ra, Math.PI / 2, Math.PI - a * RD, false); ctx.stroke(); var mi = (Math.PI * 1.5 - a * RD) / 2; if (pet) poi(E.P[0] - 9, E.P[1] - 24, gr + "°"); else if (g < 24) poi(E.P[0] + 30, E.P[1] + 8, gr + "°"); else poi(E.P[0] + Math.cos(mi) * (ra + 18), E.P[1] + Math.sin(mi) * (ra + 18), gr + "°"); }
      else { ctx.strokeStyle = RO; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(ox, oy, ra, 0, -a * RD, true); ctx.stroke(); if (pet && a > 70) poi(E.B[0] + 26, oy - 15, gr + "°"); else if (a > 19) poi(ox + Math.cos(a * RD / 2) * (ra + 20), oy - Math.sin(a * RD / 2) * (ra + 20), v.an ? gr + "°" : "α"); }
      var sq = Math.min(12, h * C * sc * 0.3, h * N * sc * 0.3); D.line(ctx, [[E.B[0] - sq, oy], [E.B[0] - sq, oy - sq], [E.B[0], oy - sq]], D.INK, 1.5);
      if (!on) D.appel(ctx, E.P[0], E.P[1], 10, RO, T0); D.dot(ctx, E.P[0], E.P[1], RO, 7.5);
      /* ---- les trois rapports ---- */
      var yc = 444; D.card(ctx, 14, yc, W - 28, H - 12 - yc, 14); var s = mob ? 13.5 : 16, yy = yc + 31, lg = function(y, f, nu, cn, no, cu, vn, vd, val, vu){ var q = vu && v.fx && v.an, x = 14 + (mob ? 12 : 22), ang = [v.an ? gr + "°" : nom, RO], col = function(z){ return z === OR ? OR : z; };
        x += D.eq(ctx, [f + " ", ang, " = "], x, y, {s:s + (mob ? 0.3 : 1), a:"left"}); x = 14 + (mob ? 80 : 104); D.eq(ctx, [{f:[[[nu, col(cn)]], [[no, col(cu)]]]}, " = "], x, y, {s:s, a:"left"}); x += mob ? 99 : 126; D.eq(ctx, [{f:[[[vu && v.fx ? nz(vn) : "?", cn]], [[vu && v.fx ? nz(vd) : "?", cu]]]}], x + (mob ? 22 : 28), y, {s:s, a:"center"}); D.T(ctx, q ? D.sg(val, 3).trim() + " " + nz(val, 3) : "= ?", x + (mob ? 46 : 66), y, {s:mob ? 17 : 22, w:800, c:q ? D.INK : D.MUT, a:"left"}); };
      lg(yy, "sin", "opposé", cOp, "hypoténuse", BL, op, h, si, v.s); lg(yy + 51, "cos", "adjacent", cAd, "hypoténuse", BL, ad, h, co, v.ct); lg(yy + 102, "tan", "opposé", cOp, "adjacent", cAd, op, ad, ta, v.ct);
      [1, 2].forEach(function(i){ D.line(ctx, [[30, yy - 25.5 + 51 * i], [W - 30, yy - 25.5 + 51 * i]], dk ? "rgba(150,180,230,.20)" : "#e3e8ef", 1); }); V.end();
      var qv = v.fx && v.an; ro.set(0, v.fx ? n2(op) : "?"); ro.set(1, v.fx ? n2(ad) : "?"); ro.set(2, v.fx ? n2(h) : "?"); ro.set(3, qv && v.s ? nz(si, 3) : "?"); ro.set(4, qv && v.ct ? nz(co, 3) : "?"); ro.set(5, qv && v.ct ? nz(ta, 3) : "?");
      nt(on ? (t < 6.6 ? "L'équerre a un angle de 30° : on mesure le côté opposé et l'hypoténuse, puis on divise." : t < 12 ? "Les deux équerres ont la même forme : leurs côtés sont proportionnels, donc les rapports sont égaux." : "Quand l'angle s'ouvre, le côté opposé grandit pour la même hypoténuse : le sinus augmente.") : bt ? "Vu depuis β, le côté opposé est celui du bas : les rôles « opposé » et « adjacent » sont échangés, et sin β = cos α." : "sin, cos et tan de " + gr + "° ne dépendent pas de la taille de l'équerre : change l'hypoténuse pour le vérifier.", ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m3-c10-rapports> */
/* <v8 m3-c10-clinometre> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style 1 « labo épuré » : le clocher à l'échelle en haut, et dessous l'instrument vu de près : tube de visée, rapporteur et fil à plomb */
var H = 620, BL = D.BLUE, OR = "#c25a0c", VE = D.GREEN, RO = D.RED, RD = Math.PI / 180, nz = function(v, d){ return D.nz(v, d == null ? 1 : d); };
SFA.sim({
  id:"m3-c10-clinometre", ch:"c10", tag:"Mesure", titre:"Le clinomètre : vise le sommet et calcule la hauteur",
  resume:"Place-toi à une distance connue, vise le sommet, lis l'angle : hauteur = distance × tan α + hauteur des yeux.",
  but:"Choisis une cible et ta distance, puis tire le point rouge (ou le curseur) jusqu'à ce que la visée touche le sommet. Le fil à plomb donne l'angle. Compare ensuite la hauteur calculée avec la vraie.",
  aRetenir:"Dans le triangle rectangle formé par ton œil, l'horizontale et le sommet : tan α = (hauteur au-dessus des yeux) ÷ distance. Donc H = d × tan α + hauteur des yeux.",
  piege:"N'oublie pas d'ajouter la hauteur de tes yeux (ici 1,6 m) : le triangle commence à la hauteur de l'œil, pas au sol.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.5, T0 = 0, G = {}, drag = false, v = {}, fil = 0, vf = 0, der = null, E = 1.6;
    var tg = k.select("Cible", [[12, "Arbre (hauteur cachée)"], [24, "Clocher"], [36, "Tour"]], 24, stop), d = k.slider("Distance d", 10, 50, 5, 30, "m", stop), al = k.slider("Angle de visée α", 5, 80, 1, 20, "°", stop);
    var demo = D.demo(k, function(){ tg.set(24); d.set(30); drive(0); }), ro = k.readouts(["Hauteur au-dessus des yeux", "Hauteur estimée H", "Résultat"]), nt = D.note(k);
    function lire(){ v = {a:+al.value, n:1, d:1, h:1, y:1, t:1}; }
    function stop(){ demo.stop(); lire(); }
    /* démo : n = angle lu ; d, h, y, t = distance, hauteur au-dessus des yeux, yeux, total connus ; f = balancement du fil */
    function drive(t){ var a = t < 3 ? D.lerp(8, 24, D.ease(D.u(t, 0.3, 2.9))) : t < 23.9 ? D.lerp(24, 37, D.ease(D.u(t, 3.2, 4.9))) : D.lerp(37, 8, D.ease(D.u(t, 23.9, 24.5))), s = Math.max(0, t - 4.5); v = {a:a, f:t > 23.9 ? 0 : (t < 4.5 ? 3 * Math.sin(t * 4.2) * D.u(t, 0.2, 0.8) * (1 - D.u(t, 4.2, 4.5)) : 9 * Math.exp(-1.9 * s) * Math.sin(s * 6.5)), n:t >= 6.2 ? 1 : 0, d:t >= 9.2 ? 1 : 0, dd:D.ease(D.u(t, 9.2, 10.6)), h:t >= 12.2 ? 1 : 0, y:t >= 15.8 ? 1 : 0, t:t >= 18.8 ? 1 : 0}; al.set(Math.round(a)); }
    var TI = [[0, "Mesurer un clocher sans y monter ?"],
      [3, [["On vise "], ["le sommet", RO]]],
      [6.2, [["Le fil à plomb marque "], ["37°", RO]], ["le fil reste vertical, c'est le tube qui penche", "le fil reste vertical, le tube penche"]],
      [9.2, [["Distance au clocher : "], ["30 m", BL]], ["mesurée au sol, jusque sous le sommet", "au sol, jusque sous le sommet"]],
      [12.2, [["30 × tan 37° ≈ "], ["22,6 m", OR]], ["hauteur au-dessus des yeux : opposé = adjacent × tan α", "opposé = adjacent × tan α"]],
      [15.8, [["On ajoute les yeux : "], ["1,6 m", VE]], ["le triangle commence à l'œil, pas au sol"]],
      [18.8, "Le clocher mesure environ 24 m", ["22,6 m + 1,6 m = 24,2 m, sans y monter", "22,6 + 1,6 = 24,2 m"]]];
    c.pointer(function(type, q){ var p = V.pt(q), h = G.h && Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 34; if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = true; } if (drag && type === "drag"){ al.set(D.clamp(Math.round(Math.atan2(G.ey - p.y, Math.max(4, p.x - G.ex)) / RD), 5, 80)); lire(); } if (type === "up") drag = false; });
    /* ---- cibles, toutes à l'échelle : (x, y) = pied, u = pixels par mètre ---- */
    function pan(ctx, L, col){ ctx.beginPath(); L.forEach(function(q, i){ ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); }
    function clocher(ctx, x, y, u, W){ var w = 2.7 * u, s = function(a, b){ return D.lin(ctx, x - w, 0, x + w, 0, [[0, a], [1, b]]); }, i;
      /* nef, à droite */
      ctx.fillStyle = D.lin(ctx, 0, y - 8 * u, 0, y, [[0, "#e6d9bf"], [1, "#d2c19f"]]); ctx.fillRect(x, y - 7 * u, W + 40 - x, 7 * u); pan(ctx, [[x, y - 7 * u], [x, y - 12 * u], [W + 40, y - 12 * u], [W + 40, y - 7 * u]], "#64738a"); D.line(ctx, [[x, y - 7 * u], [W + 40, y - 7 * u]], "#4c596d", Math.max(1.5, u * 0.16));
      for (i = 0; i < 4; i++){ var z = x + w + (1.4 + i * 3) * u; ctx.fillStyle = "#5f7ea3"; ctx.beginPath(); ctx.moveTo(z, y - 1.6 * u); ctx.lineTo(z, y - 4.6 * u); ctx.arc(z + 0.6 * u, y - 4.6 * u, 0.6 * u, Math.PI, 0); ctx.lineTo(z + 1.2 * u, y - 1.6 * u); ctx.closePath(); ctx.fill(); }
      /* tour : pierre, corniches, horloge, abat-son, flèche d'ardoise */
      ctx.fillStyle = s("#f3e9d4", "#c5b391"); ctx.fillRect(x - w, y - 15.5 * u, 2 * w, 15.5 * u); ctx.fillStyle = s("#fbf4e4", "#b9a684"); [15.5, 10.6, 0.7].forEach(function(z){ ctx.fillRect(x - w - 0.25 * u, y - z * u, 2 * w + 0.5 * u, 0.62 * u); });
      for (i = 1; i < 15; i++) if (u > 5) D.line(ctx, [[x - w, y - i * u], [x + w, y - i * u]], "rgba(120,98,60,.13)", 1);
      [-1, 1].forEach(function(g){ var z = x + g * 1.15 * u; ctx.fillStyle = "#4f5d72"; ctx.beginPath(); ctx.moveTo(z - 0.62 * u, y - 11.6 * u); ctx.lineTo(z - 0.62 * u, y - 13.6 * u); ctx.arc(z, y - 13.6 * u, 0.62 * u, Math.PI, 0); ctx.lineTo(z + 0.62 * u, y - 11.6 * u); ctx.closePath(); ctx.fill(); });
      D.disc(ctx, x, y - 8.3 * u, 1.35 * u, "#ffffff"); ctx.strokeStyle = "#5b4a2c"; ctx.lineWidth = Math.max(1.2, u * 0.16); ctx.beginPath(); ctx.arc(x, y - 8.3 * u, 1.35 * u, 0, 6.2832); ctx.stroke(); D.line(ctx, [[x, y - 9.2 * u], [x, y - 8.3 * u], [x + 0.6 * u, y - 7.95 * u]], "#3a2f1c", Math.max(1.2, u * 0.14));
      ctx.fillStyle = "#6a4a2e"; ctx.beginPath(); ctx.moveTo(x - 0.9 * u, y); ctx.lineTo(x - 0.9 * u, y - 2.4 * u); ctx.arc(x, y - 2.4 * u, 0.9 * u, Math.PI, 0); ctx.lineTo(x + 0.9 * u, y); ctx.closePath(); ctx.fill();
      pan(ctx, [[x - w - 0.3 * u, y - 15.9 * u], [x, y - 23.6 * u], [x, y - 15.9 * u]], "#76859c"); pan(ctx, [[x, y - 23.6 * u], [x + w + 0.3 * u, y - 15.9 * u], [x, y - 15.9 * u]], "#4d5a6e"); D.line(ctx, [[x, y - 23.4 * u], [x, y - 24 * u]], "#8a6a1e", Math.max(1.6, u * 0.2)); }
    function tour(ctx, x, y, u){ var w = 3 * u, i, g = D.lin(ctx, x - w, 0, x + w, 0, [[0, "#cfd6df"], [0.3, "#eef2f6"], [1, "#98a4b3"]]); ctx.fillStyle = g; ctx.fillRect(x - w, y - 34 * u, 2 * w, 34 * u); ctx.fillRect(x - w - 0.5 * u, y - 34.6 * u, 2 * w + u, 1.5 * u); for (i = 0; i < 4; i++) ctx.fillRect(x - w - 0.5 * u + i * (2 * w + u - 1.2 * u) / 3, y - 36 * u, 1.2 * u, 1.5 * u);
      for (i = 1; i < 17; i++) D.line(ctx, [[x - w, y - 2 * i * u], [x + w, y - 2 * i * u]], "rgba(60,76,98,.14)", 1); [6, 14, 22, 29].forEach(function(z){ ctx.fillStyle = "#4f5d72"; ctx.beginPath(); ctx.moveTo(x - 0.5 * u, y - z * u); ctx.lineTo(x - 0.5 * u, y - (z + 2) * u); ctx.arc(x, y - (z + 2) * u, 0.5 * u, Math.PI, 0); ctx.lineTo(x + 0.5 * u, y - z * u); ctx.closePath(); ctx.fill(); }); }
    function arbre(ctx, x, y, u){ ctx.fillStyle = D.lin(ctx, x - 0.5 * u, 0, x + 0.5 * u, 0, [[0, "#9b7248"], [1, "#6a4a2c"]]); pan(ctx, [[x - 0.55 * u, y], [x - 0.3 * u, y - 5 * u], [x + 0.3 * u, y - 5 * u], [x + 0.55 * u, y]], ctx.fillStyle); [[0.9, 5.2, 2.5, "#2f7d55"], [-1.6, 5.6, 2.4, "#338a5d"], [1.5, 7.4, 2.3, "#3a9566"], [-1, 8, 2.5, "#45a473"], [0, 9.75, 2.25, "#56b582"], [-0.7, 9.9, 1.3, "#74c799"]].forEach(function(q){ D.disc(ctx, x + q[0] * u, y - q[1] * u, q[2] * u, q[3]); }); }
    /* observateur : silhouette simple, œil à 1,6 m */
    function toi(ctx, x, y, u, a){ var col = D.dk(ctx) ? "#c3d2e6" : "#33475f"; ctx.save(); ctx.lineCap = "round"; D.line(ctx, [[x - 0.2 * u, y], [x - 0.02 * u, y - 0.8 * u], [x + 0.22 * u, y]], col, 0.2 * u); D.line(ctx, [[x - 0.02 * u, y - 0.85 * u], [x - 0.02 * u, y - 1.28 * u]], col, 0.34 * u); D.line(ctx, [[x, y - 1.25 * u], [x + 0.34 * u, y - 1.18 * u], [x + 0.46 * u, y - (E - 0.06) * u]], col, 0.13 * u); D.disc(ctx, x - 0.02 * u, y - 1.63 * u, 0.18 * u, col); ctx.translate(x + 0.16 * u, y - E * u); ctx.rotate(-a); ctx.fillStyle = BL; ctx.fillRect(0, -0.05 * u, 0.62 * u, 0.1 * u); ctx.restore(); }
    /* instrument : rapporteur et tube tournent ensemble, le fil reste vertical */
    function instrument(ctx, x, y, R, a, f, lu){ var dk = D.dk(ctx), i, L = R + 14, px, py;
      D.line(ctx, [[x, y], [x + R + 30, y]], dk ? "#8a97aa" : "#8b98a9", 1.6, [5, 4]); ctx.strokeStyle = RO; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, R * 0.5, 0, -a, true); ctx.stroke();
      ctx.save(); ctx.translate(x, y); ctx.rotate(-a);
      D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.20)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; } ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI); ctx.closePath(); ctx.fillStyle = dk ? "#22364f" : "#f7fbff"; ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI); ctx.closePath(); ctx.fillStyle = D.rad(ctx, 0, 0, R * 0.2, R, [[0, dk ? "rgba(90,140,200,.10)" : "rgba(120,170,225,.10)"], [1, dk ? "rgba(120,170,230,.34)" : "rgba(120,170,225,.40)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#9cbbe4" : "#5d7fa8"; ctx.lineWidth = 1.8; ctx.stroke(); });
      for (i = -85; i <= 85; i += 5){ var w = Math.PI / 2 + i * RD, l = i % 10 ? 5 : 9; D.line(ctx, [[Math.cos(w) * R, Math.sin(w) * R], [Math.cos(w) * (R - l), Math.sin(w) * (R - l)]], "#33475f", i % 10 ? 1 : 1.6); if (i % 30 === 0 && Math.abs(i - f - a / RD) > 13){ ctx.save(); ctx.rotate(i * RD); D.T(ctx, String(Math.abs(i)), 0, R - 17, {s:13, w:800, c:"#33475f"}); ctx.restore(); } }
      D.raw(ctx, function(){ var hh = 15; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; D.rr(ctx, -R - 12, -hh / 2, 2 * R + 24, hh, 4); ctx.fillStyle = D.lin(ctx, 0, -hh / 2, 0, hh / 2, [[0, "#5f93cf"], [0.35, "#8fbbea"], [1, "#245a96"]]); ctx.fill(); ctx.restore(); D.rr(ctx, -R - 19, -hh / 2 - 3, 12, hh + 6, 3); ctx.fillStyle = D.lin(ctx, 0, -11, 0, 11, [[0, "#4a5a70"], [0.35, "#7587a0"], [1, "#222f42"]]); ctx.fill(); D.rr(ctx, R + 7, -hh / 2 - 2, 8, hh + 4, 2); ctx.fill(); });
      ctx.restore();
      /* fil à plomb */
      px = x + Math.sin(f * RD) * L; py = y + Math.cos(f * RD) * L; D.line(ctx, [[x, y], [px, py]], lu ? RO : D.INK, 2.2); D.disc(ctx, x, y, 4.5, D.INK); D.raw(ctx, function(){ ctx.save(); ctx.translate(px, py); ctx.rotate(-f * RD); ctx.beginPath(); ctx.moveTo(-6.5, 0); ctx.lineTo(6.5, 0); ctx.lineTo(6.5, 8); ctx.lineTo(0, 20); ctx.lineTo(-6.5, 8); ctx.closePath(); ctx.fillStyle = D.lin(ctx, -7, 0, 7, 0, [[0, "#f3d27a"], [0.5, "#d9a93a"], [1, "#8a6210"]]); ctx.fill(); ctx.restore(); }); }
    function render(dt){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, hd = D.titre(t, TI), HT = +tg.value, DI = +d.value, a = v.a, A = a * RD, ar = Math.round(a), up = DI * Math.tan(ar * RD), hit = up + E, hv = DI * Math.tan(A) + E, tol = DI * (Math.tan((ar + 0.5) * RD) - Math.tan((ar - 0.5) * RD)) / 2 + 0.15, ok = Math.abs(hit - HT) <= tol, nom = {12:"L'arbre", 24:"Le clocher", 36:"La tour"}[HT], dk = D.dk(ctx);
      /* le fil se balance quand on bouge le tube */
      if (on){ fil = v.f; vf = 0; der = a; } else if (dt){ if (der != null && der !== a) vf += (a - der) * 2.2; der = a; var n = Math.max(1, Math.ceil(dt / 0.012)), i; for (i = 0; i < n; i++){ vf += (-42 * fil - 3.6 * vf) * dt / n; fil += vf * dt / n; } fil = D.clamp(fil, -16, 16); }
      if (on) D.head(ctx, W, hd[1], hd[2] || "", null, D.u(t, hd[0], hd[0] + 0.3)); else D.head(ctx, W, ok ? [[nom + " mesure "], ["environ " + nz(hit) + " m"]] : hit < HT ? [["Trop bas : "], ["augmente l'angle", RO]] : [["Trop haut : "], ["diminue l'angle", RO]], ok ? ["la vraie hauteur est " + HT + " m : l'angle est arrondi au degré", "vraie hauteur : " + HT + " m"] : ["la visée passe " + (hit < HT ? "sous" : "au-dessus du") + (hit < HT ? " le sommet" : " sommet"), "tire le point rouge"]);
      /* ---- scène à l'échelle ---- */
      var yc = 404, oy = 366, top = 94, mg = mob ? 30 : 40, droite = (HT === 24 ? 5.4 : 4), sc = Math.min((W - mg - 14) / (DI + droite), (W - mg - 74) / DI, (oy - top - 8) / (HT + 1)), larg = Math.max((DI + droite) * sc, DI * sc + 60), ox = mg + Math.max(0, (W - mg - 14 - larg) / 2), tx = ox + DI * sc, ey = G.ey = oy - E * sc, ex = G.ex = ox;
      ctx.save(); ctx.beginPath(); ctx.rect(0, 88, W, yc - 88); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, 88, 0, oy, dk ? [[0, "rgba(40,70,110,0)"], [1, "rgba(60,100,150,.28)"]] : [[0, "rgba(206,226,245,0)"], [1, "rgba(206,226,245,.85)"]]); ctx.fillRect(0, 88, W, oy - 88); ctx.fillStyle = dk ? "#1b2f45" : "#cfdfe6"; ctx.beginPath(); ctx.moveTo(-10, oy); ctx.bezierCurveTo(W * 0.1, oy - 46, W * 0.26, oy - 38, W * 0.42, oy - 16); ctx.bezierCurveTo(W * 0.6, oy - 52, W * 0.85, oy - 44, W + 10, oy - 22); ctx.lineTo(W + 10, oy); ctx.closePath(); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, oy, 0, yc, dk ? [[0, "#2c4634"], [1, "#1a2b22"]] : [[0, "#bfd9ab"], [1, "#dbe9cf"]]); ctx.fillRect(0, oy, W, yc - oy + 10);
        ctx.fillStyle = "rgba(20,40,30,.20)"; ctx.beginPath(); ctx.ellipse(tx + 1.2 * sc, oy + 2, 3.9 * sc, 4, 0, 0, 6.2832); ctx.fill(); if (dk) ctx.filter = "brightness(.78)"; if (HT === 24) clocher(ctx, tx, oy, sc, W); else if (HT === 36) tour(ctx, tx, oy, sc); else arbre(ctx, tx, oy, sc); ctx.filter = "none"; });
      toi(ctx, ex - 0.16 * sc, oy, sc, A);
      /* triangle de visée */
      var hy = oy - hv * sc, xe = tx, ye = hy, lim = 98; if (hy < lim){ xe = ex + (ey - lim) / Math.tan(A); ye = lim; } var hb = Math.max(hy, lim), bon = ok && Math.abs(a - ar) < 0.02;
      D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(tx, ey); ctx.lineTo(tx, hb); ctx.lineTo(xe, ye); ctx.closePath(); ctx.fillStyle = dk ? "rgba(255,138,128,.16)" : "rgba(200,55,45,.12)"; ctx.fill(); });
      var vif = function(P, col, w, da){ D.raw(ctx, function(){ D.line(ctx, P, dk ? "rgba(16,26,43,.85)" : "rgba(255,255,255,.9)", w + 3.4); }); D.line(ctx, P, col, w, da); };
      vif([[ex, ey], [tx, ey]], v.d ? BL : "#5f6b7a", 2, [6, 4]); if (v.h) vif([[tx, ey], [tx, hb]], OR, 4.5); if (v.y) vif([[tx, oy], [tx, ey]], VE, 4.5); vif([[ex, ey], [xe, ye]], RO, 3);
      var ra = Math.min(54, DI * sc * 0.34); ctx.strokeStyle = RO; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(ex, ey, ra, 0, -A, true); ctx.stroke();
      /* distance au sol */
      if (v.d){ var x1 = on ? D.lerp(ex, tx, v.dd) : tx; if (x1 - ex > 20){ D.arrow(ctx, ex + 14, oy + 21, ex, oy + 21, BL, 2.4, 9); D.arrow(ctx, x1 - 14, oy + 21, x1, oy + 21, BL, 2.4, 9); D.line(ctx, [[ex, oy + 21], [x1, oy + 21]], BL, 2.4); } }
      ctx.restore();
      var fs = mob ? 14 : 15; if (v.d && (!on || v.dd >= 1)) D.tag(ctx, DI + " m", (ex + tx) / 2, oy + 21, {s:fs, c:BL});
      if (ra > 30 && a > 13) D.T(ctx, v.n ? ar + "°" : "α", ex + Math.cos(A / 2) * (ra + 20), ey - Math.sin(A / 2) * (ra + 20), {s:fs + 1, w:800, c:RO, halo:true});
      var gx = tx - (mob ? 34 : 42), place = function(y){ return D.clamp(y, 108, oy - 12); }; if (v.h && ey - hb > 34) D.tag(ctx, nz(up) + " m", gx, place(Math.max((ey + hb) / 2, 112)), {s:fs, c:OR});
      if (v.y) D.tag(ctx, "1,6 m", tx + (mob ? 32 : 40), oy - Math.max(E * sc / 2, 9), {s:fs - 1, c:VE});
      /* point de visée, à glisser */
      G.h = hy < lim ? [xe, ye + 8] : [tx, hy]; if (!on) D.appel(ctx, G.h[0], G.h[1], 9, RO, T0); D.dot(ctx, G.h[0], G.h[1], RO, 7); if (bon && (!on || t > 5)) { ctx.strokeStyle = D.rgba(RO, 0.35); ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(G.h[0], G.h[1], 12.5, 0, 6.2832); ctx.stroke(); }
      /* ---- instrument vu de près ---- */
      var R = mob ? 58 : 66, cx = 14 + R + (mob ? 26 : 44), cy = yc + 88, qx = cx + R + (mob ? 34 : 66), yb = H - 12; 
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(125,178,255,.10)" : "rgba(26,95,168,.09)"; ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(14 + 12, yc + 4); ctx.lineTo(cx + R + 20, yc + 4); ctx.closePath(); ctx.fill(); }); D.card(ctx, 14, yc, W - 28, yb - yc, 14);
      instrument(ctx, cx, cy, R, A, fil, v.n); if (v.n) D.T(ctx, ar + "°", cx + (a > 48 ? 13 : -12), cy + R + 16, {s:mob ? 15 : 16, w:800, c:RO, a:a > 48 ? "left" : "right"});
      var li = mob ? 15 : 17, mu = {s:mob ? 13 : 14, w:700, c:D.MUT, a:"left"}, Q = function(z, s){ return z ? s : "?"; };
      D.T(ctx, mob ? "angle lu" : "angle lu au fil à plomb", qx, yc + 24, mu); D.T(ctx, v.n ? ar + "°" : "?", qx, yc + 47, {s:mob ? 20 : 23, w:800, c:RO, a:"left"});
      D.T(ctx, mob ? "dessus des yeux" : "au-dessus des yeux", qx, yc + 76, mu); if (mob){ D.seg(ctx, [[Q(v.d, DI + ""), BL], [" × tan "], [Q(v.n, ar + "°"), RO]], qx, yc + 96, li, "left"); D.T(ctx, v.h ? D.sg(up, 1).trim() + " " + nz(up) + " m" : "= ?", qx, yc + 116, {s:li, w:800, c:OR, a:"left"}); } else D.seg(ctx, [[Q(v.d, DI + ""), BL], [" × tan "], [Q(v.n, ar + "°"), RO], [v.h ? D.sg(up, 1) + nz(up) + " m" : " = ?", OR]], qx, yc + 98, li, "left");
      var y2 = mob ? yc + 138 : yc + 126; D.seg(ctx, [["+ ", D.MUT], [Q(v.y, "1,6 m"), VE], [D.pick(ctx, ["  (hauteur des yeux)", "  (yeux)"], li, 800, W - 32 - qx - D.tw(ctx, "+ 1,6 m", li, 800)), D.MUT]], qx, y2, li, "left"); D.line(ctx, [[qx, y2 + 14], [W - 30, y2 + 14]], "#9aa6b6", 1.4); D.T(ctx, v.t ? "H ≈ " + nz(hit) + " m" : "H = ?", qx, y2 + 37, {s:mob ? 20 : 26, w:800, c:D.INK, a:"left"}); V.end();
      ro.set(0, v.h ? DI + " × tan " + ar + "°" + D.sg(up, 2) + D.nz(up, 2) + " m" : "?"); ro.set(1, v.t ? D.nz(up, 2) + " + 1,6 ≈ " + D.nz(hit, 2) + " m" : "?"); ro.set(2, on && !v.t ? "?" : ok ? "sommet atteint" : hit < HT ? "trop bas" : "trop haut");
      nt(on ? (t < 6.2 ? "Le tube vise, le rapporteur tourne avec lui, et le fil à plomb reste vertical." : t < 15.8 ? "Triangle rectangle : l'adjacent est la distance, l'opposé est la hauteur au-dessus des yeux." : "Ne pas oublier la hauteur des yeux : 1,6 m à ajouter.") : ok ? "La visée touche le sommet : H ≈ " + nz(hit) + " m. La vraie hauteur est " + HT + " m ; l'écart vient de l'angle arrondi au degré." : hit < HT ? "La visée passe sous le sommet : augmente l'angle." : "La visée passe au-dessus du sommet : diminue l'angle.", on ? "" : ok ? "ok" : "warn"); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(0); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(dt); }).play();
  }
});
})();
/* </v8 m3-c10-clinometre> */
/* <v8 m3-c10-cercle> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un rayon de longueur 1 tourne ; la hauteur est sin α, la largeur cos α, et la courbe se trace à la même hauteur, juste à côté */
var M = D.M, H = 620, RD = Math.PI / 180, n2 = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m3-c10-cercle", ch:"c10", tag:"Cercle de rayon 1", titre:"Dans le cercle de rayon 1 : sin et cos sont des coordonnées",
  resume:"Un rayon de longueur 1 tourne : sa hauteur est sin α, sa largeur cos α, et tan α se lit sur la tangente au cercle.",
  but:"Glisse le point M sur le cercle, ou le point orange sur la courbe. Regarde la hauteur (sin α), la largeur (cos α) et la tangente. Essaie 30°, 45° et 60°.",
  aRetenir:"Dans un cercle de rayon 1, le point M a pour coordonnées (cos α ; sin α). Comme le rayon est 1, Pythagore donne sin² α + cos² α = 1.",
  piege:"sin α et cos α ne dépassent jamais 1 (ce sont les côtés d'un triangle dont l'hypoténuse est 1), alors que tan α devient très grand quand α approche 90°.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 27, T0 = 0, G = {}, drag = null, v = {}, wake = 3, tour = 0;
    var al = k.slider("Angle α", 0, 89, 1, 40, "°", stop); [30, 45, 60].forEach(function(a){ k.button(a + "°", function(){ al.set(a); stop(); }); }); var gd = k.toggle("Cercle en grand, sans les courbes", false, stop), zz = 1;
    var demo = D.demo(k, function(){ tour = 0; drive(0); }), ro = k.readouts(["cos α", "sin α", "tan α", "sin² α + cos² α"]), nt = D.note(k);
    function lire(){ v = {a:+al.value, s:1, c:1, t:1, m:90, id:1, z:gd.value ? 0 : 1}; wake = 2; }
    function stop(){ demo.stop(); lire(); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* démo : s, c, t = grandeurs montrées ; m = plus grand angle déjà tracé sur la courbe ; le cercle reste en grand jusqu'à la tangente ; remise à zéro sous la question (w : 1 → 0 au début de la boucle suivante) */
    var PA = [[0.9, 14], [3, 30], [11, 30], [14.6, 90], [18.1, 90], [19.4, 45], [20.9, 45], [21.9, 60], [27, 60]];
    function drive(t){ var w = tour ? 1 - D.ease(D.u(t, 0, 0.9)) : 0; v = {a:w ? D.lerp(14, 60, w) : va(t, PA), s:t >= 3 ? 1 : 0, c:t >= 7 ? 1 : 0, t:t >= 18 ? D.u(t, 18.7, 19.3) : tour ? 1 - D.u(t, 0, 0.4) : 0, id:0, z:t < 3 ? w : D.ease(D.u(t, 18.1, 19.2))}; v.m = t > 14.4 ? 90 : Math.max(14, v.a); al.set(Math.min(89, Math.round(v.a))); }
    var TI = [[0, [["Un "], ["sinus", "OR"], [" peut-il dépasser 1 ?"]]],
      [3, [["Rayon 1 : "], ["sin α est la hauteur", "OR"]], ["sin 30° = opposé ÷ hypoténuse = 0,5 ÷ 1", "opposé ÷ hypoténuse = 0,5 ÷ 1"]],
      [7, [["Et "], ["cos α est la largeur", "VE"]], ["cos 30° = adjacent ÷ hypoténuse ≈ 0,87 ÷ 1", "adjacent ÷ hypoténuse ≈ 0,87 ÷ 1"]],
      [11, "On tourne jusqu'à 90°"],
      [14.6, [["Le sinus "], ["s'arrête à 1", "OR"]], "jamais plus haut que le rayon"],
      [18.1, [["La "], ["tangente", "BL"], [", elle, dépasse 1"]], "après 45°, tan α est plus grande que 1"],
      [22.4, [["Non : "], ["un sinus", "OR"], [" ne dépasse pas 1"]], ["un cosinus non plus, car le rayon vaut 1", "un cosinus non plus : le rayon vaut 1"]]];
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null; if (!G.p) return; wake = 2;
      if (Math.hypot(p.x - G.p[0], p.y - G.p[1]) < 34) best = "M"; else if (A && p.x > A.L - 12 && p.y > G.T - 10 && p.y < G.oy + 26) best = "C"; else if (Math.abs(Math.hypot(p.x - G.ox, p.y - G.oy) - G.R) < 16 && p.x > G.ox - 8 && p.y < G.oy + 8) best = "M";
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if ((type === "drag" || type === "down") && drag){ al.set(D.clamp(Math.round(drag === "M" || !A ? Math.atan2(G.oy - p.y, Math.max(1, p.x - G.ox)) / RD : A.ix(p.x)), 0, 89)); lire(); } if (type === "up") drag = null; });
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), a = v.a, r = a * RD, si = Math.sin(r), co = Math.cos(r), ta = Math.tan(r), fs = mob ? 18 : 20, ar = Math.round(a), sa = D.sg(Math.sin(ar * RD), 2), ca = D.sg(Math.cos(ar * RD), 2), tt = Math.tan(ar * RD), at = Math.abs(a - ar) < 0.02;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], h[0] ? 0.5 + 0.5 * D.u(t, h[0], h[0] + 0.25) : 1); else M.head(ctx, W, [["*M* ("], [n2(co), "VE"], [" ; "], [D.nz(si, si > 0.99 && si < 1 ? 4 : 2), "OR"], [")"]], ["la largeur est cos α, la hauteur est sin α", "largeur cos α, hauteur sin α"]);
      /* z : 0 = le cercle seul, en grand ; 1 = le cercle et les courbes ; q : place laissée à la tangente */
      if (on) zz = v.z; else { zz += (v.z - zz) * 0.16; if (Math.abs(v.z - zz) > 0.003) wake = Math.max(wake, 0.3); else zz = v.z; } var z = zz, q = v.t * z, R1 = Math.min(190, W * 0.405), R0 = Math.min(340, W - (mob ? 84 : 120) - 36 * v.t), R = G.R = D.lerp(R0, R1, z), ox = G.ox = D.lerp((W - R0 - 36 * v.t) / 2 - (mob ? 2 : 8), mob ? 30 : 42, z), T0y = 178, b0 = H - 76, oy = G.oy = D.lerp(Math.min(b0, (T0y + b0) / 2 + R / 2 + 10), b0, q), y1 = oy - R, T = G.T = D.lerp(Math.max(T0y, y1 - 40), T0y, q), mx = (oy - T) / R, pl = D.lerp(W + 10, (mob ? 30 : 42) + R1 + (mob ? 64 : 84), z), pr = pl + W - (mob ? 26 : 34) - (mob ? 30 : 42) - R1 - (mob ? 64 : 84), xr = D.lerp(ox + R + (mob ? 20 : 34), pr, z), P = G.p = [ox + R * co, oy - R * si], es = mob ? 25 : 31;
      /* égalités : mêmes places du début à la fin */
      var eg = function(nom, val, vu, col, x, y){ M.eq(ctx, [[nom + " " + (at ? ar + "°" : "α"), col], [vu && at ? val : " = ?", vu && at ? col : "GR"]], x, y, {s:es, mx:W * 0.43}); }, lib = !on || t >= 18.1;
      if (on && t < 3) M.eq(ctx, [["sin α", "OR"], " > 1 ?"], W / 2, 118, {s:mob ? 32 : 38}); else if (on && t >= 22.4){ M.eq(ctx, [["sin α", "OR"], " ≤ 1"], W * 0.255, 118, {s:mob ? 29 : 36}); M.eq(ctx, [["cos α", "VE"], " ≤ 1"], W * 0.75, 118, {s:mob ? 29 : 36}); } else if (on && lib) eg("tan", D.sg(tt, 2) + n2(tt), v.t > 0, "BL", W / 2, 118);
      else { eg("sin", sa + n2(si), v.s, "OR", W * 0.255, lib ? 104 : 118); eg("cos", ca + n2(co), v.c, "VE", W * 0.75, lib ? 104 : 118); if (lib) eg("tan", D.sg(tt, 2) + (tt > 999 ? D.fx(tt, 0) : n2(tt)), 1, "BL", W / 2, 144); }
      /* quart de cercle, axes, ligne de hauteur 1 */
      M.zone(ctx, function(x){ x.moveTo(ox, oy); x.arc(ox, oy, R, 0, -Math.PI / 2, true); x.closePath(); }, "GR", 0.06); M.fl(ctx, ox - 8, oy, ox + R + (mob ? 26 : 40), oy, "EN", 1.3, 9); M.fl(ctx, ox, oy + 8, ox, Math.max(T, y1 - 34), "EN", 1.3, 9); M.angle(ctx, ox, oy, R, -Math.PI / 2, 0, "EN");
      M.line(ctx, [[ox, y1], [xr, y1]], "RO", 1.5, [6, 5]); M.T(ctx, "1", Math.max(16.5, ox - (a > 80 ? mob ? 17 : 19 : 13)), y1, {s:fs, c:"RO", a:"center"}); M.T(ctx, "1", ox + R, oy + 17, {s:fs - 2, c:"GR", a:"center"});
      /* courbes à côté, à la même échelle verticale */
      var plot = function(fn){ var o = D.u(z, 0.84, 1); if (o <= 0) return; ctx.save(); ctx.globalAlpha *= o; fn(); ctx.restore(); }, A = G.A = null, F = [[Math.sin, "OR", v.s || on], [Math.cos, "VE", v.c], [Math.tan, "BL", v.t]];
      plot(function(){ A = G.A = M.axes(ctx, {L:pl, R:pr, T:T + 6, B:oy, x0:0, x1:90, y0:0, y1:(oy - T - 6) / R, xt:(mob ? [45, 90] : [30, 60, 90]).map(function(z){ return [z, z + "°"]; }), yt:[], nx:"α"});
      F.forEach(function(f){ if (!f[2]) return; var g = function(z){ var y = f[0](z * RD); return y > mx + 0.2 || z > 89.5 && f[1] === "BL" ? NaN : y; }; ctx.save(); ctx.globalAlpha *= +f[2]; if (v.m > a + 0.5) M.courbe(ctx, g, A, 0, v.m, M.pale(ctx, f[1], 0.62), 1.8); M.courbe(ctx, g, A, 0, Math.max(0.5, a), f[1], 3); ctx.restore(); }); });
      /* tangente au cercle, au point (1 ; 0) */
      if (v.t > 0){ ctx.save(); ctx.globalAlpha *= v.t; var yt = Math.max(T, oy - R * Math.min(ta, 50)), dh = ta > mx, xh = dh ? ox + (oy - T) / ta : ox + R; M.line(ctx, [[ox + R, oy], [ox + R, T]], M.pale(ctx, "BL", 0.62), 1.4); M.line(ctx, [P, [xh, yt]], M.pale(ctx, "BL", 0.3), 1.5, [5, 4]); if (dh) M.fl(ctx, ox + R, oy, ox + R, T, "BL", 4, 13); else M.line(ctx, [[ox + R, oy], [ox + R, yt]], "BL", 4); if (!dh && a > 1 && A && z > 0.9){ M.line(ctx, [[ox + R, yt], [A.X(a), yt]], M.pale(ctx, "BL", 0.3), 1.2, [2, 4]); M.pt(ctx, ox + R, yt, "BL", 4.5); }
        if (a > 9){ var ym = (oy + yt) / 2; if (Math.abs(ym - y1) < 15 || Math.abs(ym - P[1]) < 15) ym = Math.max(y1, P[1]) + 24; M.T(ctx, "tan α", ox + R + 8, Math.min(ym, oy - 16), {s:fs, c:"BL"}); } ctx.restore(); }
      /* triangle : rayon, hauteur, largeur */
      var vc = v.c ? 1 : 0; M.line(ctx, [[ox, oy], [P[0], oy]], vc ? "VE" : "EN", vc ? 4.5 : 1.6); M.line(ctx, [[P[0], oy], P], "OR", a > 82 ? 8 : 4.5); M.line(ctx, [[ox, oy], P], "EN", 2.8); if (a > 4 && a < 86) M.line(ctx, [[P[0] - 10, oy], [P[0] - 10, oy - 10], [P[0], oy - 10]], "EN", 1.2);
      plot(function(){ M.line(ctx, [P, [A.X(a), P[1]]], M.pale(ctx, "OR", 0.25), 1.3, [2, 4]); });
      if (a > 7) M.angle(ctx, ox, oy, 34, -r, 0, "EN", a > 21 ? "α" : "", fs); if (a > 12 && a < 80){ var n = [-si, co]; M.T(ctx, "1", ox + R * co * 0.56 + n[0] * 15, oy - R * si * 0.56 - n[1] * 15, {s:fs, a:"center"}); }
      if (a > 13) M.T(ctx, "sin α", a < 46 ? P[0] - 9 : P[0] + 9, (oy + P[1]) / 2 + (a < 46 ? 8 : 0), {s:fs, c:"OR", a:a < 46 ? "right" : "left"}); if (vc && a < 76) M.T(ctx, "cos α", ox + R * co / 2, oy + 17, {s:fs, c:"VE", a:"center"});
      /* points : M sur le cercle, et les valeurs sur les courbes */
      plot(function(){ if (v.t > 0 && ta <= mx && a < 89) M.pt(ctx, A.X(a), A.Y(ta), "BL", 5); if (vc) M.pt(ctx, A.X(a), A.Y(co), "VE", 5); if (on) M.pt(ctx, A.X(a), A.Y(si), "OR", 6.5); else M.poi(ctx, A.X(a), A.Y(si), "OR", 7); });
      M.poi(ctx, P[0], P[1], "EN", 8, on || drag ? null : T0); /* nom du point : à l'intérieur du quart de cercle, à gauche de M, puis à droite quand le rayon est presque vertical */
      var um = D.u(a, 64, 74), dm = um < 0.5 ? r + 2.36 : -0.62; ctx.save(); if (on) ctx.globalAlpha *= Math.abs(um * 2 - 1); M.T(ctx, "*M*", P[0] + 24 * Math.cos(dm) + (um < 0.5 ? 0 : 3), P[1] - 24 * Math.sin(dm), {s:fs, a:"center"}); ctx.restore();
      M.leg(ctx, W, H - 24, [["sin α : hauteur", "OR"], ["cos α : largeur", "VE"]].concat(v.t > 0 ? [["tan α : tangente", "BL"]] : []), mob ? 14 : 16.5); V.end();
      var f3 = function(z){ return D.nz(z, z > 0.999 && z < 1 ? 4 : 3); }; ro.set(0, v.c ? f3(co) : "?"); ro.set(1, v.s ? f3(si) : "?"); ro.set(2, v.t ? (a > 89.5 ? "n'existe pas" : f3(ta)) : "?"); ro.set(3, v.id ? "1" : "?");
      nt(on ? (t < 11 ? "L'hypoténuse est le rayon du cercle : elle vaut 1. Les deux autres côtés du triangle sont donc sin α et cos α." : t < 18.1 ? "Le point M reste sur le cercle : sa hauteur ne peut pas dépasser le rayon, qui vaut 1." : "tan α = opposé ÷ adjacent se lit sur la droite bleue, tangente au cercle.") : a === 0 ? "α = 0° : le triangle est aplati, sin α = 0 et cos α = 1." : ta > mx ? "tan α ≈ " + D.nz(ta, 1) + " sort de la page : elle grandit sans limite quand α approche 90°, alors que sin α et cos α restent sous 1." : "M a pour coordonnées (cos α ; sin α) et sin² α + cos² α = 1, quel que soit l'angle.", ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; tour++; } drive(demo.t); render(); } else if ((wake -= dt) > 0 || drag) render(); }).play();
  }
});
})();
/* </v8 m3-c10-cercle> */
/* <v8 m3-c10-pente> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un morceau de montagne vu en coupe, 100 m à l'horizontale ; on redresse la route et le rapporteur de la carte donne le vrai angle */
var Q = D.Q, H = 620, BL = "#1a5fa8", OR = "#c25a0c", RO = "#c8372d", nz = function(v, d){ return D.nz(v, d == null ? 1 : d); };
SFA.sim({
  id:"m3-c10-pente", ch:"c10", tag:"Pente d'une route", titre:"Pente en % et angle en degrés : pas la même chose",
  resume:"Une route à 10 % monte de 10 m pour 100 m en horizontal. Quel angle cela fait-il ?",
  but:"Tire le haut de la route (ou le curseur, ou un exemple) et compare le pourcentage et l'angle. Glisse à côté pour tourner la maquette. Que vaut 100 % ?",
  aRetenir:"pente (%) = dénivelé ÷ distance horizontale × 100 = tan α × 100. Pour trouver α, on tape arctan(pente ÷ 100) à la calculatrice : 10 % correspond à environ 5,7°.",
  piege:"100 % n'est pas la verticale : c'est une montée de 100 m pour 100 m en horizontal, soit 45°. La verticale (90°) n'a pas de pente en pourcentage.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 22.5, T0 = 0, G = {}, mem = {}, drag = false, orb = Q.orbite(c), v = {}, B = 0.56, ou = {get a(){ return Math.max(-0.74, orb.a - 0.22); }, get e(){ return orb.e; }};
    var pc = k.slider("Pente", 0, 100, 1, 10, "%", stop); [["Rampe d'accès 5 %", 5], ["Route de col 10 %", 10], ["Mur de Grammont ≈ 20 %", 20], ["45° = 100 %", 100]].forEach(function(b){ k.button(b[0], function(){ pc.set(b[1]); stop(); }); });
    var demo = D.demo(k, function(){ orb.remet(); drive(0); }), ro = k.readouts(["Angle α", "Dénivelé sur 100 m horizontaux", "Dénivelé sur 1 km horizontal", "Longueur réelle de route (1 km horizontal)"]), nt = D.note(k);
    function lire(){ v = {p:pc.value / 100, h:1, an:1, st:pc.value >= 20 ? 10 : 0, car:null}; }
    function stop(){ demo.stop(); lire(); }
    /* démo : h, an = dénivelé et angle connus ; st = marches de 10 m déjà posées ; car = [avance, opacité] */
    function drive(t){ v = {p:D.lerp(0.1, 1, D.ease(D.u(t, 10.5, 13.3))), h:(t >= 3 && t < 10.2) || t >= 13.6 ? 1 : 0, an:(t >= 6.6 && t < 10.2) || t >= 17 ? 1 : 0, st:t >= 13.6 ? D.u(t, 13.9, 16.7) * 10 : 0, car:t < 10.6 ? [0.06 + 0.9 * D.u(t, -0.6, 10.2), 1 - D.u(t, 10.2, 10.5)] : [0.06, D.u(t, 11, 11.6)]}; pc.set(Math.round(v.p * 100)); }
    var TI = [[0, "Route à 100 % : un mur vertical ?"],
      [3, [["10 % : on monte de "], ["10 m", OR]], "pour 100 m à l'horizontale"],
      [6.6, [["Et l'angle ? "], ["seulement 5,7°", RO]], "tan α = 10 ÷ 100 = 0,1"],
      [10.2, "On redresse la route"],
      [13.6, [["100 % : on monte de "], ["100 m", OR]], ["chaque fois qu'on avance de 10 m, on monte de 10 m", "10 m en avant, 10 m en haut"]],
      [17, [["Non : 100 %, c'est "], ["45°", RO]], ["on monte autant qu'on avance ; un mur, c'est 90°", "un mur vertical, c'est 90°"]]];
    /* vue qui tient dans le cadre, la montagne grandit sans sortir */
    function vue(W, nuit, y0, y1, p){ var U = Q.vue(1, 0, 0, nuit, ou), b = [1e9, 1e9, -1e9, -1e9], hp = Math.max(p + 0.06, p * 0.86 + 0.2); [[-0.06, -0.06, hp], [-0.06, B + 0.16, p + 0.05], [1.3, -0.06, 0.3], [1.34, B + 0.16, -0.1], [-0.06, B + 0.16, -0.1], [1.34, -0.06, -0.1]].forEach(function(q){ var z = U.I(q[0], q[1], q[2]); b = [Math.min(b[0], z[0]), Math.min(b[1], z[1]), Math.max(b[2], z[0]), Math.max(b[3], z[1])]; });
      var s = Math.min((W - 22) / (b[2] - b[0]), (y1 - y0) / (b[3] - b[1])); return Q.vue(s, W / 2 - s * (b[0] + b[2]) / 2, (y0 + y1) / 2 - s * (b[1] + b[3]) / 2, nuit, ou); }
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y; if (!Y) return; var h = Math.hypot(p.x - G.h[0], p.y - G.h[1]) < 34; if (orb.geste(type, p, h || p.y > G.yc)) return;
      if (type === "move"){ c.cv.style.cursor = p.y < G.yc ? "grab" : "default"; return; } if (type === "down" && h){ stop(); drag = true; G.y0 = p.y; G.p0 = v.p; G.vz = Y.vz; }
      if (drag && type === "drag"){ pc.set(D.clamp(Math.round((G.p0 + (G.y0 - p.y) / G.vz) * 100), 0, 100)); lire(); } if (type === "up") drag = false; });
    /* sapin planté à la hauteur z */
    function sapin(x, Y, a, b, z, h){ var n = Y.n ? ["#3d8a68", "#2a6b50", "#1a4636"] : ["#5fba87", "#379663", "#1f6a47"]; Y.tige(x, [a, b, z], [a, b, z + h * 0.3], h * 0.09, Y.n ? "#5a4230" : "#8a5f3b"); [[0.16, 0.6, 0.27], [0.4, 0.82, 0.21], [0.62, 1, 0.14]].forEach(function(e){ var p = Y.I(a, b, z + e[0] * h), q = Y.I(a, b, z + e[1] * h), rx = e[2] * h * Y.rx, ry = e[2] * h * Y.ry; x.beginPath(); x.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); x.lineTo(q[0], q[1]); x.closePath(); x.fillStyle = D.lin(x, p[0] - rx, 0, p[0] + rx, 0, [[0, n[0]], [0.45, n[1]], [1, n[2]]]); x.fill(); }); }
    /* voiture posée sur une pente d'angle A : u vers le haut de la route, h perpendiculaire à la route */
    function voiture(x, Y, a0, b0, z0, A, al){ var L = 0.155, l = 0.072, ca = Math.cos(A), sa = Math.sin(A), P = function(u, b, h){ return [a0 - ca * u + sa * h, b0 + b, z0 + sa * u + ca * h]; }, F = function(M, col){ Y.poly(x, M.map(function(q){ return P(q[0], q[1], q[2]); }), col); }, co = Y.n ? ["#e0564b", "#b43a31", "#8f2a24"] : ["#f0685c", "#d8453a", "#b2342b"], vi = Y.n ? ["#27405f", "#1c3049"] : ["#3c5f86", "#2b4767"];
      x.save(); x.globalAlpha *= al; F([[-0.006, -0.006, 0.001], [L + 0.006, -0.006, 0.001], [L + 0.006, l + 0.014, 0.001], [-0.006, l + 0.014, 0.001]], Y.n ? "#04101c" : "#39424e");
      F([[0, l, 0.014], [L, l, 0.014], [L, l, 0.040], [L * 0.94, l, 0.046], [0, l, 0.048]], co[1]); F([[0, 0, 0.014], [0, l, 0.014], [0, l, 0.048], [0, 0, 0.048]], co[2]); F([[0, 0, 0.048], [L * 0.94, 0, 0.046], [L * 0.94, l, 0.046], [0, l, 0.048]], co[0]);
      F([[L * 0.1, l * 0.94, 0.047], [L * 0.74, l * 0.94, 0.046], [L * 0.58, l * 0.9, 0.078], [L * 0.18, l * 0.9, 0.078]], vi[0]); F([[L * 0.1, l * 0.06, 0.047], [L * 0.1, l * 0.94, 0.047], [L * 0.18, l * 0.9, 0.078], [L * 0.18, l * 0.1, 0.078]], vi[1]); F([[L * 0.18, l * 0.1, 0.078], [L * 0.58, l * 0.1, 0.078], [L * 0.58, l * 0.9, 0.078], [L * 0.18, l * 0.9, 0.078]], co[0]);
      F([[L * 0.385, l * 0.92, 0.047], [L * 0.42, l * 0.92, 0.047], [L * 0.42, l * 0.9, 0.078], [L * 0.385, l * 0.9, 0.078]], co[1]); F([[-0.001, l * 0.08, 0.034], [-0.001, l * 0.24, 0.034], [-0.001, l * 0.24, 0.043], [-0.001, l * 0.08, 0.043]], "#ffd9a8"); F([[-0.001, l * 0.76, 0.034], [-0.001, l * 0.92, 0.034], [-0.001, l * 0.92, 0.043], [-0.001, l * 0.76, 0.043]], "#ffd9a8");
      [0.2, 0.78].forEach(function(w){ var R = [0.019, 0.009], i, j; for (j = 0; j < 2; j++){ var M = []; for (i = 0; i < 16; i++) M.push([L * w + R[j] * Math.cos(i / 16 * 6.2832), l + 0.002, 0.018 + R[j] * Math.sin(i / 16 * 6.2832)]); F(M, j ? "#c9d2dc" : "#1c232c"); } }); x.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), p = v.p, A = Math.atan(p), dg = A * 180 / Math.PI, pp = Math.round(p * 100), sg = Math.abs(dg - Math.round(dg * 10) / 10) < 1e-9 ? " = " : " ≈ ", i;
      Q.fond(ctx, c.W, c.H); if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3)); else Q.head(ctx, W, pp === 0 ? "0 % : la route est plate" : [[pp + " %"], [sg === " = " ? ", c'est " : ", c'est environ "], [nz(dg) + "°", RO]], pp === 100 ? ["on monte autant qu'on avance : ce n'est pas la verticale", "ce n'est pas la verticale"] : pp === 0 ? "tire le haut de la route pour la redresser" : "on monte de " + pp + " m pour 100 m à l'horizontale");
      var yc = G.yc = 444, Y = G.Y = vue(W, dk, mob ? 98 : 88, yc - 30, p), I = Y.I, r0 = 0.19, r1 = 0.39, z = function(a){ return p * (1 - a); }, tp = I(0, B, p);
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, [Y.S.toFixed(2), Y.CX.toFixed(1), Y.CY.toFixed(1)].join(), function(x){ Y.socle(x, -0.06, 1.34, -0.06, B + 0.16, {sol:"herbe", ep:0.07, pas:0.14}); });
        var he = dk ? ["#3c5a34", "#365230"] : ["#a9d08a", "#9cc57d"], te = dk ? ["#5b432e", "#4d3826", "#40301f"] : ["#c9a071", "#b88a5a", "#a57648"], rt = dk ? "#39424f" : "#5d6673", bd = dk ? "#8d9aab" : "#f2f4f7";
        /* ombre du bloc, coupe du terrain (face avant), puis dessus en herbe */
        if (p > 0.004){ Y.poly(ctx, [[0, B, 0.001], [1, B, 0.001], [0.8, B + 0.09, 0.001], [0, B + 0.09, 0.001]], dk ? "#000814" : "#3b2a17", 0.2);
          Y.poly(ctx, [[0, B, 0], [1, B, 0], [0, B, p]], te[0]); [[0.66, 1], [0.36, 2]].forEach(function(e){ Y.poly(ctx, [[0, B, 0], [1, B, 0], [1 - (1 - e[0]) * 0.4, B, p * (1 - e[0]) * 0.4 * e[0]], [0, B, p * e[0]]], te[e[1]]); }); }
        for (i = 0; i < 8; i++){ var a0 = i / 8, a1 = (i + 1) / 8; Y.poly(ctx, [[a0, 0, z(a0)], [a1, 0, z(a1)], [a1, B, z(a1)], [a0, B, z(a0)]], he[i % 2]); }
        /* route : à plat, puis en pente */
        [[1, 1.34, 0, 0], [0, 1, p, 0]].forEach(function(q){ var e = 0.0015; Y.poly(ctx, [[q[0], r0 - 0.012, q[2] + e], [q[1], r0 - 0.012, q[3] + e], [q[1], r1 + 0.012, q[3] + e], [q[0], r1 + 0.012, q[2] + e]], bd); Y.poly(ctx, [[q[0], r0, q[2] + e], [q[1], r0, q[3] + e], [q[1], r1, q[3] + e], [q[0], r1, q[2] + e]], rt); });
        for (i = 0; i < 13; i++){ a0 = 0.02 + i * 0.105; a1 = Math.min(1.34, a0 + 0.055); if (a0 < 1 && a1 > 1) a1 = 1; var mi = (r0 + r1) / 2; Y.poly(ctx, [[a0, mi - 0.006, Math.max(0, z(a0)) + 0.003], [a1, mi - 0.006, Math.max(0, z(a1)) + 0.003], [a1, mi + 0.006, Math.max(0, z(a1)) + 0.003], [a0, mi + 0.006, Math.max(0, z(a0)) + 0.003]], "#ffffff"); }
        [[0.05, 0.06, 0.2], [0.2, 0.1, 0.15], [0.42, 0.05, 0.19], [0.66, 0.09, 0.15], [0.86, 0.05, 0.18]].forEach(function(s){ sapin(ctx, Y, s[0], s[1], z(s[0]), s[2]); });
        /* panneau de pente */
        var q = I(1.16, 0.08, 0.27), R = Math.max(Y.S * 0.1, pp > 99 ? 33 : 26); Y.tige(ctx, [1.16, 0.08, 0], [1.16, 0.08, 0.2], 0.012, "#8a97a8"); ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(q[0], q[1] - R); ctx.lineTo(q[0] + R, q[1] + R * 0.72); ctx.lineTo(q[0] - R, q[1] + R * 0.72); ctx.closePath(); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = "#d23a30"; ctx.lineWidth = R * 0.24; ctx.stroke(); ctx.fill(); ctx.font = "800 " + Math.max(12.2, R * (pp > 99 ? 0.44 : 0.54)).toFixed(1) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#13233a"; ctx.fillText(on && t >= 10.2 && t < 13.6 ? "?" : pp + " %", q[0], q[1] + R * 0.34);
        /* voiture : sur le plat, puis dans la côte */
        var ca = on ? v.car : p <= 0.36 ? [0.02 + 0.94 * ((T0 * 0.1) % 1), Math.min(1, 12 * ((T0 * 0.1) % 1), 12 * (1 - (T0 * 0.1) % 1))] : [0.03, 1], po = 1.3 - 1.27 * ca[0]; if (ca[1] > 0.01) voiture(ctx, Y, po, 0.24, po > 1 ? 0 : z(po) + 0.002, po > 1 ? 0 : A * D.u(1 - po, 0, 0.06), ca[1]);
        /* marches : 10 m en avant, 10 × p m en haut */
        for (i = 0; i < v.st; i++){ var f = Math.min(1, v.st - i), x0 = 1 - i / 10, x1 = x0 - 0.1, zz = i / 10 * p; Y.tige(ctx, [x0, B, zz], [x0 - 0.1 * Math.min(1, f * 2), B, zz], Math.max(0.008, 2.6 / Y.S), dk ? "#7db2ff" : "#2f7fd1"); if (f > 0.5) Y.tige(ctx, [x1, B, zz], [x1, B, zz + p * 0.1 * (f * 2 - 1)], Math.max(0.008, 2.6 / Y.S), dk ? "#ffa25c" : "#f08a24"); }
        /* cotes : 100 m à l'horizontale, dénivelé à gauche ; angle marqué sur la coupe */
        var cb = dk ? "#9cc4ff" : BL, co = dk ? "#ffb070" : OR, mb = B + 0.075; Y.fleche(ctx, [0.5, mb, 0.002], [0, mb, 0.002], 2.6, cb); Y.fleche(ctx, [0.5, mb, 0.002], [1, mb, 0.002], 2.6, cb); if (p > 0.03) Y.fleche(ctx, [0, B + 0.02, 0], [0, B + 0.02, p], 3, co);
        if (p > 0.004){ var ra = D.lerp(0.34, 0.24, D.u(p, 0.1, 1)), M = [[1, B, 0]], N = []; for (i = 0; i <= 16; i++){ var w = A * i / 16; M.push([1 - ra * Math.cos(w), B, ra * Math.sin(w)]); N.push(I(1 - ra * Math.cos(w), B, ra * Math.sin(w))); } Y.poly(ctx, M, "#ffffff", 0.55); D.line(ctx, N, dk ? "#ff8a80" : RO, 2.6); G.an = N[8]; } else G.an = I(0.7, B, 0);
        ctx.beginPath(); ctx.arc(tp[0], tp[1], 9, 0, 6.2832); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = co; ctx.lineWidth = 3.4; ctx.stroke(); if (!on && !drag) D.appel(ctx, tp[0], tp[1], 11, OR, T0); G.h = tp; });
      /* étiquettes */
      var fs = mob ? 14 : 15.5, bm = I(0.3, B + 0.16, -0.05), tr = on && t >= 10.2 && t < 13.6, ho = [[v.h ? pp + " m" : "? m", OR, fs + 1]], hy = (tp[1] + I(0, B + 0.02, 0)[1]) / 2; Q.tag(ctx, bm[0], bm[1] + (mob ? 18 : 20), [[mob ? "100 m" : "100 m à l'horizontale", BL, fs]], I(0.34, B + 0.09, 0)[0], I(0.34, B + 0.09, 0)[1], W);
      if (!tr){ if (tp[0] > (mob ? 76 : 84) && p > 0.3) Q.tag(ctx, tp[0] - (mob ? 42 : 48), hy, ho, tp[0] - 3, hy, W); else Q.tag(ctx, tp[0] + (mob ? 34 : 40), tp[1] - 34, ho, tp[0] + 6, tp[1] - 9, W); var ai = I(0.97, B + 0.16, -0.05); Q.tag(ctx, Math.max(ai[0], bm[0] + (mob ? 74 : 152)), ai[1] + (mob ? 24 : 26), [[v.an ? "α" + sg + nz(dg) + "°" : "α = ?", RO, fs + 1]], p > 0.004 ? G.an[0] : null, G.an[1], W); }
      /* carte : un vrai rapporteur, sans perspective */
      var yb = H - 14, x0 = 14; Q.carte(ctx, x0, yc, W - 28, yb - yc); var R2 = mob ? 108 : 116, px = x0 + (mob ? 24 : 34), py = yb - 26, qx = px + R2 + (mob ? 36 : 54), ps = !tr;
      D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, R2, 0, -Math.PI / 2, true); ctx.closePath(); ctx.fillStyle = dk ? "#1d2f4b" : "#eef3f9"; ctx.fill(); ctx.strokeStyle = dk ? "#5d7aa3" : "#9db2cb"; ctx.lineWidth = 1.6; ctx.stroke(); for (i = 0; i <= 18; i++){ var w = i * 5 * Math.PI / 180, l = i % 9 === 0 ? 12 : i % 3 === 0 ? 9 : 5; D.line(ctx, [[px + Math.cos(w) * R2, py - Math.sin(w) * R2], [px + Math.cos(w) * (R2 - l), py - Math.sin(w) * (R2 - l)]], dk ? "#8fb0dd" : "#5c7390", i % 9 ? 1.2 : 2); }
        if (p > 0.004){ ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, R2 * 0.62, 0, -A, true); ctx.closePath(); ctx.fillStyle = dk ? "rgba(255,138,128,.34)" : "rgba(200,55,45,.20)"; ctx.fill(); } D.line(ctx, [[px, py], [px + Math.cos(A) * (R2 - 2), py - Math.sin(A) * (R2 - 2)]], dk ? "#ff8a80" : RO, 4); D.disc(ctx, px, py, 4.5, dk ? "#eef2f8" : "#13233a"); });
      D.T(ctx, "0°", px + R2 + 6, py, {s:13, w:800, c:D.MUT, a:"left"}); D.T(ctx, "45°", px + R2 * 0.707 + 5, py - R2 * 0.707 - 8, {s:13, w:800, c:D.MUT, a:"left"}); D.T(ctx, "90°", px + 6, py - R2 - 9, {s:13, w:800, c:D.MUT, a:"left"});
      var s1 = mob ? 15 : 18; D.T(ctx, "pente", qx, yc + 50, {s:s1 - 1, w:700, c:D.MUT, a:"left"}); D.seg(ctx, v.h ? [[pp + "", OR], [" ÷ "], ["100", BL], [" = " + pp + " %"]] : [["?", OR], [" ÷ "], ["100", BL]], qx, yc + 73, s1, "left"); D.T(ctx, "angle", qx, yc + 107, {s:s1 - 1, w:700, c:D.MUT, a:"left"}); D.T(ctx, v.an ? nz(dg) + "°" : "?", qx, yc + 132, {s:mob ? 25 : 30, w:800, c:RO, a:"left"});
      if (!mob) D.T(ctx, v.an ? "tan α = " + nz(p, 2) : "tan α = ?", qx + 96, yc + 133, {s:15.5, w:700, c:D.MUT, a:"left"});
      if (!SFA.studio) orb.conseil(ctx, W - 98, mob ? 92 : 92, T0); V.end();
      ro.set(0, v.an ? nz(dg) + "°" : "?"); ro.set(1, v.h ? pp + " m" : "?"); ro.set(2, v.h ? D.fx(10 * pp, 0) + " m" : "?"); ro.set(3, v.h ? D.fx(1000 * Math.sqrt(1 + p * p), 0) + " m" : "?");
      nt(on ? (t < 10.2 ? "La pente compare deux longueurs, l'angle se lit au rapporteur. La voiture est dessinée plus grande que nature." : t < 13.6 ? "Plus la route se redresse, plus le dénivelé grandit pour les mêmes 100 m à l'horizontale." : "tan α = 100 ÷ 100 = 1, donc α = 45° : la moitié d'un angle droit.") : pp === 100 ? "100 % = 45° : on monte autant qu'on avance. Ce n'est pas la verticale !" : pp > 36 ? "Une pente de " + pp + " % correspond à environ " + nz(dg) + "°. C'est plus que la rue la plus raide du livre Guinness des records : 34,8 % (Baldwin Street, en Nouvelle-Zélande)." : pp === 0 ? "Pente nulle : angle nul." : "Une pente de " + pp + " % correspond à " + nz(dg) + "° environ : tan α = " + nz(p, 2) + ".", ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m3-c10-pente> */
