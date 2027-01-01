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
/* Aides communes du cours de maths 4e (chargées avec le chapitre 1, utilisées par les autres chapitres) */
window.M4 = window.M4 || (function(){
  var S = window.SFA, P = S.draw.palette, M = {};
  M.D = Math.PI / 180;
  /* ratio du canevas selon la largeur (téléphone / ordinateur) */
  M.adapt = function(c, narrow, wide, bp){
    var want = c.W < (bp || 520) ? narrow : wide;
    if (c.ratio !== want){ c.ratio = want; c.resize(); return true; }
    return false;
  };
  /* repère orthonormé qui remplit le canevas : x dans [−R ; R], y selon la forme du canevas */
  M.plane = function(c, R, o){
    o = o || {};
    var L = o.l == null ? 10 : o.l, Rr = o.r == null ? 10 : o.r, T = o.t == null ? 10 : o.t, B = o.b == null ? 10 : o.b;
    var wpx = c.W - L - Rr, hpx = c.H - T - B, asp = hpx / wpx, cy = o.cy || 0;
    if (o.fit){ var need = 0; o.fit.forEach(function(q){ need = Math.max(need, Math.abs(q[0]), Math.abs(q[1] - cy) / asp); }); R = Math.max(R, Math.ceil(need + (o.pad == null ? 1.5 : o.pad))); }
    var ax = S.draw.axes(c, {x0:-R, x1:R, y0:-R * asp + cy, y1:R * asp + cy, l:L, r:Rr, t:T, b:B, stepX:o.step || (R > 9 ? 2 : 1), stepY:o.step || (R > 9 ? 2 : 1), grid:o.grid, hideZero:true, xl:o.xl, yl:o.yl, arrows:o.arrows});
    return ax;
  };
  /* poignées déplaçables : get() → [{id,x,y,r}] en pixels ; move(id, px, py) */
  M.grab = function(c, get, move, end){
    var cv = c.cv, cur = null;
    function pick(p){ var hs = get(), b = null, bd = 1e9; hs.forEach(function(h){ var d = Math.hypot(h.x - p.x, h.y - p.y); if (d < (h.r || 24) && d < bd){ bd = d; b = h; } }); return b; }
    c.pointer(function(t, p){
      if (t === "down"){ cur = pick(p); if (cur){ cv.style.cursor = "grabbing"; move(cur.id, p.x, p.y, true); } }
      else if (t === "drag"){ if (cur) move(cur.id, p.x, p.y, false); }
      else if (t === "move"){ cv.style.cursor = pick(p) ? "grab" : "default"; }
      else if (t === "up"){ if (end && cur) end(cur.id); cur = null; cv.style.cursor = pick(p) ? "grab" : "default"; }
    });
  };
  /* poignée : point plein avec anneau d'invitation */
  M.handle = function(c, x, y, col, r){
    var ctx = c.ctx; r = r || 8;
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r + 7, 0, 2 * Math.PI); ctx.strokeStyle = S.draw.tint(col, .35); ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.restore();
    S.draw.dot(c, x, y, r, col);
  };
  /* étiquette qui reste dans le canevas */
  M.lab = function(c, s, x, y, col, o){
    o = o || {}; var w = String(s).length * 6.6 + 14, h = (o.size || 11.5) + 8;
    var cx = Math.max(w / 2 + 4, Math.min(c.W - w / 2 - 4, x)), cy = Math.max(h / 2 + 3, Math.min(c.H - h / 2 - 3, y));
    S.draw.label(c, s, cx, cy, {color:col, size:o.size, math:o.math});
  };
  /* arc d'angles mathématiques (sens antihoraire, y vers le haut) */
  M.arc = function(c, cx, cy, r, a0, a1, col, w){
    var ctx = c.ctx; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(cx, cy, r, -a0, -a1, a1 > a0); ctx.stroke(); ctx.restore();
  };
  M.sector = function(c, cx, cy, r, a0, a1, col, alpha){
    var ctx = c.ctx; ctx.save(); ctx.fillStyle = S.draw.tint(col, alpha == null ? .18 : alpha);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, r, -a0, -a1, a1 > a0); ctx.closePath(); ctx.fill(); ctx.restore();
  };
  M.poly = function(c, pts, fill, stroke, w){
    var ctx = c.ctx; ctx.save(); ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
    if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.stroke(); } ctx.restore();
  };
  M.hint = function(c, s){ S.draw.text(c, s, 10, c.H - 11, {size:11, weight:700, color:P.grey, align:"left"}); };
  /* alignement d'un entier sur la grille */
  M.snap = function(v, lo, hi){ return Math.max(lo, Math.min(hi, Math.round(v))); };
  M.clamp = function(v, lo, hi){ return Math.max(lo, Math.min(hi, v)); };
  M.comp = function(x, y){ return "(" + S.fmt(x, 2) + " ; " + S.fmt(y, 2) + ")"; };
  return M;
})();

(function(){
var P = SFA.draw.palette;
var BASE = {
  x:  {n:"f(x) = x",   f:function(u){return u;}},
  sq: {n:"f(x) = x²",  f:function(u){return u*u;}},
  cu: {n:"f(x) = x³",  f:function(u){return u*u*u;}},
  inv:{n:"f(x) = 1/x", f:function(u){return Math.abs(u)<0.02?NaN:1/u;}},
  rt: {n:"f(x) = √x",  f:function(u){return u<0?NaN:Math.sqrt(u);}},
  ab: {n:"f(x) = |x|", f:function(u){return Math.abs(u);}}
};
var OPTS = Object.keys(BASE).map(function(k){return [k, BASE[k].n];});
function arg(h){ return h===0 ? "x" : (h>0 ? "x − "+SFA.fmt(h) : "x + "+SFA.fmt(-h)); }
function cbrt(v){ return v<0 ? -Math.pow(-v,1/3) : Math.pow(v,1/3); }

/* <v8 m4-c01-transformations> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un jet d'eau est une parabole ; on part de f(x) = x², on règle a, h et k (chacun a sa couleur et sa flèche) jusqu'à ce que la courbe suive le jet, puis le jet suit la courbe */
var FB = {sq: function(x){ return x * x; }, x: function(x){ return x; }, cu: function(x){ return x * x * x; }, inv: function(x){ return x === 0 ? NaN : 1 / x; }, rt: function(x){ return x < 0 ? NaN : Math.sqrt(x); }, ab: function(x){ return Math.abs(x); }};
var LF = [["sq", "x² (carré)"], ["x", "x (identité)"], ["cu", "x³ (cube)"], ["inv", "1/x (inverse)"], ["rt", "√x (racine carrée)"], ["ab", "|x| (valeur absolue)"]];
var nz1 = function(v, d){ return D.nz(v, d == null ? 1 : d); }, CIBLE = [-0.5, 3, 4.5];
SFA.sim({
  id: "m4-c01-transformations", ch: "c01", tag: "Classique",
  titre: "Transformer une fonction : a·f(x − h) + k",
  resume: "Pars de la fonction carré et règle a, h et k jusqu'à suivre un jet d'eau : g(x) = −0,5(x − 3)² + 4,5.",
  but: "Attrape la courbe bleue ou son sommet pour changer h et k, et le point violet pour changer a. La courbe grise est f, la courbe bleue est g. Essaie ensuite avec une autre fonction de base.",
  aRetenir: "g(x) = a·f(x − h) + k : h décale vers la droite (si h > 0), k vers le haut (si k > 0), a étire verticalement (ou aplatit, si a est entre −1 et 1) et, si a < 0, retourne la courbe par rapport à l'axe des abscisses.",
  piege: "Dans f(x − 3), la courbe se décale de 3 vers la DROITE : la parenthèse s'annule pour x = 3. Avec (x + 3), elle part vers la gauche.",
  build: function(k, S){
    var VH = 612, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28;
    var CA = D.VI, CH = D.OTX, CK = D.GREEN, st = {f: "sq", a: 1, h: 0, k: 0, T: 0, wake: 5, drag: null, dx: 0, dy: 0}, SL = {};
    var se = k.select("Fonction de base f", LF, "sq", function(v){ stop(); st.f = v; });
    function curseur(q, lab, m, v){ SL[q] = k.slider(lab, -m, m, 0.5, v, "", function(w){ stop(); st[q] = w; }); }
    curseur("a", "a : étirement et signe", 3, -0.5); curseur("h", "h : décalage horizontal", 5, 3); curseur("k", "k : décalage vertical", 5, 4.5);
    k.button("Revenir à g = f", function(){ stop(); st.a = 1; st.h = st.k = 0; sync(); });
    var demo = D.demo(k, function(){ st.f = "sq"; se.set("sq"); drive(0); }), ro = k.readouts(["g(x)", "Ensemble de définition", "Valeurs prises par g", "Zéros de g"]), nt = D.note(k);
    function r2(v){ return Math.round(v * 2) / 2 || 0; }
    function sync(){ ["a", "h", "k"].forEach(function(q){ var v = r2(st[q]); if (SL[q].value !== v) SL[q].set(v); }); }
    function stop(){ if (demo.on){ st.a = r2(st.a); st.h = r2(st.h); st.k = r2(st.k); sync(); } demo.stop(); }
    function g(x){ return st.a === 0 ? (isFinite(FB[st.f](x - st.h)) ? st.k : NaN) : st.a * FB[st.f](x - st.h) + st.k; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease(D.u(t, K[i - 1][0], K[i][0]))); return K[K.length - 1][1]; }
    function drive(t){ st.a = cle(t, [[2.2, 1], [4.2, -1], [5.3, -1], [6.4, -0.5], [19.4, -0.5], [20.7, -2], [24, -2], [25.2, -0.5]]); st.h = cle(t, [[7.1, 0], [8.6, 3], [14.8, 3], [16.4, -3], [18.2, -3], [19.3, 3]]); st.k = cle(t, [[9.2, 0], [10.7, 4.5]]); sync(); }
    function titre(t){ return D.titre(t, [[0, "Quelle formule pour ce jet ?", ["on part de f(x) = x^{2}, la fonction carré"]], [2.2, [["a < 0 : elle se retourne", CA]], ["a passe de 1 à −1 : le violet pointe vers le bas", "a passe de 1 à −1"]], [5.2, [["a = −0,5 : elle s'évase", CA]], ["chaque hauteur est divisée par deux"]],
      [7.1, [["h = 3 : 3 vers la droite", CH]], ["on écrit (x − 3) : la parenthèse s'annule en x = 3", "(x − 3) s'annule en x = 3"]], [9.2, [["k = 4,5 : 4,5 vers le haut", CK]], ["tous les points montent d'autant"]],
      [11, [["C'est le jet : ", D.INK], ["a = −0,5", CA], [", ", D.INK], ["h = 3", CH], [", ", D.INK], ["k = 4,5", CK]], ["même sommet (3 ; 4,5), mêmes zéros : 0 et 6"]],
      [14.6, "Et si on écrit (x + 3) ?", ["le signe dans la parenthèse est un piège"]], [16.4, [["(x + 3) : 3 vers la gauche", D.RED]], ["x + 3 = 0 donne x = −3 : le jet part du mauvais côté", "x + 3 = 0 donne x = −3"]],
      [19.2, "Et avec a = −2 ?", ["h et k gardent leur valeur : 3 et 4,5"]], [20.8, [["a = −2 : plus étroite", CA]], ["même sommet, zéros plus proches : 1,5 et 4,5"]],
      [24.2, [["a étire, ", CA], ["h décale, ", CH], ["k monte", CK]], ["trois réglages, à partir de la seule fonction carré"]]]); }
    /* ---- gestes : sommet (h ; k), point violet (h + 1 ; k + a), ou la courbe elle-même ---- */
    c.pointer(function(type, q){ var p = V.pt(q), z = null; if (!G.u) return; var x = (p.x - G.ox) / G.u, y = (G.oy - p.y) / G.u;
      if (type === "down" || type === "move"){ var da = Math.hypot(p.x - G.X(st.h + 1), p.y - G.Y(st.k + st.a)), ds = Math.hypot(p.x - G.X(st.h), p.y - G.Y(st.k)), i, dc = 1e9; if (p.y > G.t && p.y < G.b){ for (i = -8; i <= 8; i++){ var xx = x + i * 0.12, yy = g(xx); if (isFinite(yy)) dc = Math.min(dc, Math.hypot(p.x - G.X(xx), p.y - G.Y(yy))); } if (da < 20 && da <= ds) z = "a"; else if (ds < 24) z = "s"; else if (dc < 17) z = "c"; } }
      if (type === "move"){ c.cv.style.cursor = z === "a" ? "ns-resize" : z ? "grab" : "default"; return; }
      if (type === "down" && z){ stop(); st.drag = z; st.dx = z === "c" ? x - st.h : 0; st.dy = z === "c" ? y - st.k : 0; return; } if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return;
      if (st.drag === "a") st.a = D.clamp(r2(y - st.k), -3, 3); else { st.h = D.clamp(r2(x - st.dx), -5, 5); st.k = D.clamp(r2(y - st.dy), -5, 5); } sync(); k.redraw(); });
    /* ---- écritures ---- */
    function ecrire(A, H, K){ var f = st.f, d = H === 0 ? "x" : "x " + (H > 0 ? "− " : "+ ") + nz1(Math.abs(H)), par = H === 0 ? "x" : "(" + d + ")", fin = K === 0 ? "" : (K > 0 ? " + " : " − ") + nz1(Math.abs(K)), sa = A === 1 ? "" : A === -1 ? "−" : nz1(A), P, tx;
      if (A === 0) return {P: [[nz1(K), CK]], tx: nz1(K)}; function pc(o, e){ return H === 0 ? [["x" + (e || ""), D.INK]] : [[o || "(", D.INK], [d, CH], [(o ? "|" : ")") + (e || ""), D.INK]]; }
      if (f === "inv"){ P = [{f: [[[nz1(A), CA]], [[d, H === 0 ? D.INK : CH]]]}]; tx = nz1(A) + "/" + par; } else if (f === "rt"){ P = [[sa, CA], {q: [[d, H === 0 ? D.INK : CH]]}]; tx = sa + "√" + par; }
      else if (f === "ab"){ P = [[sa, CA]].concat(H === 0 ? [["|x|", D.INK]] : pc("|")); tx = sa + "|" + d + "|"; } else { var e = f === "sq" ? "^{2}" : f === "cu" ? "^{3}" : ""; P = [[sa, CA]].concat(pc("", e)); tx = sa + par + (f === "sq" ? "²" : f === "cu" ? "³" : ""); if (f === "x" && A === 1){ P = [[d, H === 0 ? D.INK : CH]]; tx = d; } }
      if (fin) P.push([fin, CK]); return {P: P.filter(function(z){ return !Array.isArray(z) || z[0] !== ""; }), tx: tx + fin}; }
    function zeros(){ var A = st.a, r = -st.k / A, u = []; if (A === 0) return null; switch (st.f){ case "x": u = [r]; break; case "sq": u = r > 1e-9 ? [-Math.sqrt(r), Math.sqrt(r)] : Math.abs(r) < 1e-9 ? [0] : []; break; case "cu": u = [Math.cbrt(r)]; break; case "inv": u = Math.abs(r) > 1e-9 ? [1 / r] : []; break; case "rt": u = r > -1e-9 ? [r * r] : []; break; case "ab": u = r > 1e-9 ? [-r, r] : Math.abs(r) < 1e-9 ? [0] : []; } return u.map(function(v){ return v + st.h; }); }
    function lz(Z){ return Z.map(function(v){ return (D.sg(v, 2) === " ≈ " ? "≈ " : "") + D.nz(v, 2); }); }
    /* ---- jet d'eau : buse en h − r, retombée en h + r, là où la parabole coupe la surface ---- */
    function jet(ctx, A, H, K, u){ if (!(A < -0.02 && K > 0.02)) return; var r = Math.sqrt(-K / A), dk = D.dk(ctx), T = st.T, i, N = 44, hi = [], lo = [], L = 2 * r;
      function pt(v, n){ var x = H - r + L * v, y = A * (x - H) * (x - H) + K, s = 2 * A * (x - H), q = Math.hypot(1, s); return [G.X(x) - n * s / q, G.Y(y) - n / q]; }
      D.raw(ctx, function(){ ctx.save();
        /* buse en acier, dans l'axe du départ */
        var s0 = 2 * A * -r, an = Math.atan2(-s0, 1), b = pt(0, 0); ctx.save(); ctx.translate(b[0], b[1]); ctx.rotate(an + Math.PI / 2); ctx.fillStyle = D.lin(ctx, -7, 0, 7, 0, [[0, "#6c7b90"], [0.4, "#e6ebf2"], [1, "#56657b"]]); ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(4, -2); ctx.lineTo(7, 22); ctx.lineTo(-7, 22); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#44536a"; D.rr(ctx, -9, 20, 18, 7, 2); ctx.fill(); ctx.restore();
        /* ondes à la retombée */
        var e = pt(1, 0); for (i = 0; i < 3; i++){ var w = (T * 0.55 + i / 3) % 1; ctx.strokeStyle = "rgba(255,255,255," + 0.8 * (1 - w) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(e[0], e[1] + 2, 6 + 30 * w, 2 + 6 * w, 0, 0, 6.2832); ctx.stroke(); }
        for (i = 0; i <= N; i++){ var v = i / N, n = 3.5 + 6 * v + Math.sin(v * 26 - T * 11) * 0.9 * v; hi.push(pt(v, n)); lo.unshift(pt(v, -n)); }
        ctx.beginPath(); hi.concat(lo).forEach(function(q, n){ if (n) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = D.lin(ctx, G.X(H - r), 0, G.X(H + r), 0, dk ? [[0, "rgba(120,190,245,.75)"], [1, "rgba(120,190,245,.4)"]] : [[0, "rgba(94,172,232,.85)"], [1, "rgba(94,172,232,.42)"]]); ctx.fill();
        for (i = 0; i < 46; i++){ var h1 = Math.sin(i * 12.9898) * 43758.5453, h2 = Math.sin(i * 78.233) * 12543.123; h1 -= Math.floor(h1); h2 -= Math.floor(h2); var vv = (i / 46 + T * 0.45) % 1, q = pt(vv, (h1 * 2 - 1) * (2.5 + 9 * vv)); D.disc(ctx, q[0], q[1], 1 + 1.7 * h2 * (0.5 + vv), i % 3 ? "rgba(255,255,255,.9)" : dk ? "rgba(150,205,250,.9)" : "rgba(60,140,205,.75)"); }
        for (i = 0; i < 9; i++){ var w2 = (T * 1.5 + i / 9) % 1, d = (i % 2 ? 1 : -1) * (5 + i * 2.1); D.disc(ctx, e[0] + d * w2, e[1] - (13 + (i % 4) * 4) * 4 * w2 * (1 - w2), 1.9 * (1 - w2 * 0.5), dk ? "rgba(170,215,250,.9)" : "rgba(70,150,215,.8)"); } ctx.restore(); }); }
    function lettre(ctx, t, x, y, col){ D.T(ctx, t, x, y, {s: 16, w: 800, c: col, halo: true}); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, f = st.f, i, A = Math.round(st.a * 10) / 10 || 0, H = Math.round(st.h * 10) / 10 || 0, K = Math.round(st.k * 10) / 10 || 0, eq = ecrire(A, H, K), Z = zeros(), eau = f === "sq", vuj = eau && st.a < -0.02 && st.k > 0.02, idem = st.a === 1 && st.h === 0 && st.k === 0;
      var pH = "(" + nz1(H) + " ; " + nz1(K) + ")", zt = Z && Z.length ? lz(Z) : [];
      if (on){ var h0 = titre(t); D.head(ctx, W, h0[1], h0[2]); }
      else D.head(ctx, W, A === 0 ? [["a = 0 : tout est aplati", D.RED]] : idem ? "a = 1, h = 0, k = 0 : g = f" : f === "sq" ? "Sommet " + pH + (st.a > 0 ? ", vers le haut" : ", vers le bas") : f === "ab" ? "Pointe en " + pH : f === "rt" ? "Départ en " + pH : f === "x" ? "Droite de pente " + nz1(A) : "Centre de symétrie " + pH,
        A === 0 ? [f === "inv" || f === "rt" ? "g est constante là où elle est définie" : "g est constante : une droite horizontale"] : idem ? ["bouge un réglage : la courbe bleue quitte la grise"] : !zt.length ? ["elle ne coupe pas l'axe des x : aucun zéro"] : [(zt.length > 1 ? "elle coupe l'axe des x en deux points : " : f === "sq" || f === "ab" ? "elle touche l'axe des x en un point : " : "elle coupe l'axe des x en un point : ") + zt.join(" et "), "zéro" + (zt.length > 1 ? "s" : "") + " de g : " + zt.join(" et ")]);
      /* ---- le repère : la surface de l'eau est l'axe des abscisses ---- */
      var y0 = 90, hs = 402, u = Math.min((W - 20) / 13.4, hs / 12.4), ox = W / 2, oy = Math.round(y0 + hs * 0.565), X = function(v){ return ox + v * u; }, Y = function(v){ return oy - v * u; }, xm = (W - 20) / 2 / u, yh = (oy - y0) / u, yb = (y0 + hs - oy) / u; G = {u: u, ox: ox, oy: oy, X: X, Y: Y, t: y0, b: y0 + hs};
      D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ if (eau){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, oy, dk ? [[0, "#16243a"], [1, "#1c3049"]] : [[0, "#ffffff"], [1, "#edf4fa"]]); ctx.fillRect(10, y0, W, oy - y0); ctx.fillStyle = D.lin(ctx, 0, oy, 0, y0 + hs, dk ? [[0, "#1f4a6e"], [1, "#152f4b"]] : [[0, "#c3e0f3"], [1, "#e2f0f9"]]); ctx.beginPath(); ctx.moveTo(10, oy); ctx.lineTo(W - 10, oy); ctx.lineTo(W - 10, y0 + hs); ctx.lineTo(10, y0 + hs); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dk ? "rgba(190,225,250,.18)" : "rgba(255,255,255,.75)"; ctx.lineWidth = 2; for (i = 0; i < 7; i++){ var yy = oy + 16 + i * 25, xx = 10 + ((i * 97 + st.T * (6 + i)) % (W + 60)) - 60; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + 14, yy - 4, xx + 28, yy); ctx.quadraticCurveTo(xx + 42, yy + 4, xx + 56, yy); ctx.stroke(); } }
        var gr = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; for (i = -Math.floor(xm); i <= xm; i++) D.line(ctx, [[X(i), y0], [X(i), y0 + hs]], gr, 1); for (i = -Math.floor(yb); i <= yh; i++) D.line(ctx, [[10, Y(i)], [W - 10, Y(i)]], gr, 1); });
      var buse = !vuj || on && t < 11 ? null : st.h - Math.sqrt(-st.k / st.a);
      if (eau){ if (on && t < 11) jet(ctx, CIBLE[0], CIBLE[1], CIBLE[2], u); else jet(ctx, st.a, st.h, st.k, u); }
      D.arrow(ctx, 10, oy, W - 13, oy, D.INK, 1.6, 9); D.arrow(ctx, X(0), y0 + hs, X(0), y0 + 5, D.INK, 1.6, 9);
      for (i = -Math.floor(xm - 0.6); i <= xm - 0.6; i++) if (i){ D.line(ctx, [[X(i), oy - 3], [X(i), oy + 3]], D.INK, 1.3);  }
      for (i = -Math.floor(yb - 0.6); i <= yh - 0.8; i++) if (i){ D.line(ctx, [[X(0) - 3, Y(i)], [X(0) + 3, Y(i)]], D.INK, 1.3); }
      /* ---- courbes ---- */
      function trace(fn, col, w, dash){ var P = [], n = 360, x, y, pr = null; function fin(){ if (P.length > 1) D.line(ctx, P, col, w, dash); P = []; } for (i = 0; i <= n; i++){ x = -xm + 2 * xm * i / n; y = fn(x); if (!isFinite(y) || pr !== null && f === "inv" && Math.abs(y - pr) > 20){ fin(); pr = isFinite(y) ? y : null; if (!isFinite(y)) continue; } if (Math.abs(y) < 60) P.push([X(x), Y(y)]); else fin(); pr = y; } fin(); }
      var fb = FB[f], f2 = f === "rt" ? function(x){ return x > -0.02 && x < 0.02 ? 0 : fb(x); } : fb; trace(f2, D.MUT, 2.4, [7, 5]);
      trace(f === "rt" ? function(x){ var d = x - st.h; return d > -2 * xm / 360 && d < 0 ? st.k : g(x); } : g, D.BLUE, 4);
      var he = !eau || dk ? (eau ? "rgba(28,64,97,.9)" : true) : "rgba(205,229,245,.92)"; for (i = -Math.floor(xm - 0.6); i <= xm - 0.6; i++) if (i && i % 2 === 0 && !(buse != null && Math.abs(i - buse + 0.25) < 0.55)) D.T(ctx, nz1(i), X(i), oy + 14, {s: 12.4, w: 700, c: D.MUT, halo: he}); for (i = -Math.floor(yb - 0.6); i <= yh - 0.8; i++) if (i && i % 2 === 0) D.T(ctx, nz1(i), X(0) - 8, Y(i), {s: 12.4, w: 700, c: D.MUT, a: "right", halo: i < 0 ? he : true});
      D.T(ctx, "x", W - 20, mob ? oy - 14 : oy + 13, {s: 14, w: 800, c: D.INK, halo: mob ? true : he}); D.T(ctx, "y", X(0) + 13, y0 + 13, {s: 14, w: 800, c: D.INK, halo: true});
      /* ---- flèches : h sur l'axe, k jusqu'au sommet, a un pas à droite du sommet ---- */
      var sx = X(st.h), sy = Y(st.k), ax = X(st.h + 1), ay = Y(st.k + st.a), LT = [];
      if (Math.abs(st.h) > 0.2){ D.arrow(ctx, X(0), oy, sx, oy, CH, 4, 12); LT.push(["h", (X(0) + sx) / 2, oy - 14, CH]); }
      if (Math.abs(st.k) > 0.2){ D.arrow(ctx, sx, oy, sx, sy + (st.k > 0 ? 8 : -8), CK, 4, 12); var gk = st.h >= 0 && st.h < 1.6 ? 14 : -14; LT.push(["k", sx + gk, (oy + sy) / 2, CK]); }
      D.line(ctx, [[sx, sy], [ax, sy]], CA, 1.8, [4, 3]); if (Math.abs(st.a) > 0.12) D.arrow(ctx, ax, sy, ax, ay + (st.a > 0 ? 7 : -7), CA, 3.6, 10); LT.push(["a", ax + (ax > W - 40 ? -12 : 14), (sy + ay) / 2 + (Math.abs(st.a) < 0.4 ? -12 : 0), CA]);
      /* zéros, étiquettes des courbes, poignées */
      if (Z && (!on || t > 11)) Z.forEach(function(z){ if (Math.abs(z) < xm){ D.raw(ctx, function(){ D.disc(ctx, X(z), oy, 6.5, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, X(z), oy, 4.6, D.BLUE); } });
      var PL = {sq: st.h < 0 ? [2.45, 6, 1, 0] : [-2.45, 6, -1, 0], x: [-4.4, -4.4, 1, 14], cu: [1.62, 4.25, 1, 0], inv: [-0.55, -1.8, -1, 0], rt: [5.2, 2.28, -1, -16], ab: st.h < 0 ? [4.4, 4.4, -1, -16] : [-4.4, 4.4, 1, -16]}[f], fl = "f(x) = " + {sq: "x^{2}", x: "x", cu: "x^{3}", inv: "1/x", rt: "√{x}", ab: "|x|"}[f], yf = Y(PL[1]) + PL[3]; if (yf < y0 + 18) yf = y0 + 18; D.T(ctx, idem ? "g = f" : fl, X(PL[0]) + PL[2] * 10, yf, {s: 14, w: 800, c: idem ? D.BLUE : D.MUT, a: PL[2] < 0 ? "right" : "left", halo: true});
      LT.forEach(function(z){ lettre(ctx, z[0], z[1], z[2], z[3]); }); D.dot(ctx, sx, sy, D.BLUE, 7); if (Math.abs(st.a) > 0.12 || !on) D.dot(ctx, ax, ay, CA, 6.5); if (!on && !st.drag){ D.appel(ctx, sx, sy, 8, D.BLUE, st.T); D.appel(ctx, ax, ay, 8, CA, st.T + 0.6); }
      ctx.restore();
      /* ---- la formule et le rôle de chaque nombre ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1, co = [CA, CH, CK], xx0 = [22, W * 0.44, W * 0.725], wc = [W * 0.44 - 32, W * 0.285 - 10, W * 0.275 - 20]; D.card(ctx, 10, y1, W - 20, hb); D.eq(ctx, [["g(x) = ", D.BLUE]].concat(eq.P), W / 2, y1 + (f === "inv" && A ? 26 : 29), {s: f === "inv" && A ? 20 : mob ? 22 : 26, a: "center", mx: W - 50});
      var ta = A === 0 ? ["tout est aplati"] : A === 1 ? ["aucun changement", "inchangée"] : A === -1 ? ["retournée"] : A < 0 ? (A > -1 ? ["retournée et aplatie", "retournée, aplatie"] : ["retournée et étirée", "retournée, étirée"]) : A < 1 ? ["aplatie"] : ["étirée en hauteur", "étirée"], aH = nz1(Math.abs(H)), aK = nz1(Math.abs(K));
      [["a = " + nz1(A), ta], ["h = " + nz1(H), H === 0 ? ["pas de décalage", "sur place"] : [aH + (H > 0 ? " vers la droite" : " vers la gauche"), aH + (H > 0 ? " à droite" : " à gauche")]], ["k = " + nz1(K), K === 0 ? ["pas de décalage", "sur place"] : [aK + (K > 0 ? " vers le haut" : " vers le bas"), (K > 0 ? "monte de " : "baisse de ") + aK]]].forEach(function(z, n){ D.raw(ctx, function(){ D.rr(ctx, xx0[n] - 6, y1 + 55, 3.5, 40, 2); ctx.fillStyle = D.nt(ctx, co[n]); ctx.fill(); }); D.T(ctx, z[0], xx0[n] + 4, y1 + 64, {s: mob ? 15 : 17, w: 800, c: co[n], a: "left"}); D.fit(ctx, z[1], xx0[n] + 4, y1 + 86, wc[n] - 4, {s: mob ? 12.6 : 14, w: 700, c: D.INK, a: "left"}); });
      V.end();
      /* ---- cases et note ---- */
      var df = f === "inv" ? "ℝ sauf " + nz1(H) : f === "rt" ? "[" + nz1(H) + " ; +∞[" : "ℝ", im = A === 0 ? "seulement " + nz1(K) : f === "x" || f === "cu" ? "ℝ" : f === "inv" ? "ℝ sauf " + nz1(K) : A > 0 ? "[" + nz1(K) + " ; +∞[" : "]−∞ ; " + nz1(K) + "]", ca = on && t < 11;
      ro.set(0, ca && t < 2.2 ? "?" : eq.tx); ro.set(1, df); ro.set(2, ca ? "?" : im); ro.set(3, ca ? "?" : Z === null ? (st.k === 0 ? (df === "ℝ" ? "tous les réels" : "tout l'ensemble de définition") : "aucun") : zt.length ? zt.join(" et ") : "aucun");
      var dh = H === 0 ? "" : "x " + (H > 0 ? "− " : "+ ") + nz1(Math.abs(H)) + " s'annule pour x = " + nz1(H) + " : la courbe est décalée de " + aH + " vers la " + (H > 0 ? "droite" : "gauche") + ". ";
      if (on) nt(t < 11 ? "La surface de l'eau est l'axe des abscisses. On cherche a, h et k pour que la courbe bleue suive le jet (valeurs d'exemple)." : t < 14.6 ? "Le jet suit g(x) = −0,5(x − 3)² + 4,5 : il sort en x = 0 et retombe en x = 6." : t < 19.2 ? "Regarde le signe dans la parenthèse : x − 3 s'annule pour x = 3, x + 3 s'annule pour x = −3." : t < 24.2 ? "Seul a change : le sommet (3 ; 4,5) reste en place, la courbe se resserre autour de lui." : "Chaque réglage agit seul. Touche la courbe, son sommet ou le point violet pour essayer.");
      else if (A === 0) nt("Avec a = 0, a·f(x − h) vaut toujours 0 : il ne reste que k = " + nz1(K) + ".", "warn");
      else if (eau && vuj) nt(dh + "Le jet suit la courbe : il sort en x " + D.sg(Z[0], 2).trim() + " " + D.nz(Z[0], 2) + " et retombe en x " + D.sg(Z[1], 2).trim() + " " + D.nz(Z[1], 2) + ".", "ok");
      else if (eau) nt(dh + "Pas de jet ici : il faut une parabole tournée vers le bas (a < 0) et un sommet au-dessus de l'eau (k > 0).");
      else nt(dh + "Le point (0 ; 0) du repère est envoyé en " + pH + ", et un pas à droite la courbe est " + (A > 0 ? "plus haut" : "plus bas") + " de " + nz1(Math.abs(A)) + (f === "inv" ? ". Les deux branches s'approchent des droites x = " + nz1(H) + " et y = " + nz1(K) + " sans les toucher." : "."));
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } var jt = st.f === "sq" && st.a < 0 && st.k > 0; if (demo.on || jt || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c01-transformations> */

/* ---------- lecture de graphe ---------- */
var LG = {
  cub:{n:"Cubique", f:function(x){return (x+2)*(x-1)*(x-3)/4;}, x0:-3.5,x1:4, y0:-12,y1:8, z:"−2 ; 1 ; 3"},
  abs:{n:"Valeur absolue", f:function(x){return Math.abs(x-1)-2;}, x0:-4,x1:6, y0:-4,y1:5, z:"−1 ; 3"},
  par:{n:"Parabole", f:function(x){return -0.5*(x+1)*(x+1)+4;}, x0:-6,x1:4, y0:-8,y1:5, z:"−1 − √8 ≈ −3,83 ; −1 + √8 ≈ 1,83"}
};
/* <v8 m4-c01-lecture> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la courbe est le profil d'un relief coupé en deux, l'axe des abscisses est le niveau de l'eau ; un robot à chenilles suit la courbe, le tableau de signes et de variations se remplit dessous */
var Q = D.Q, H = 620, VE = "#0f7a5c", BL = "#1a5fa8", RO = "#c8372d", OR = "#d9650f", nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
var R7 = Math.sqrt(76), XM = (4 - R7) / 6, Xm = (4 + R7) / 6;
var LR = {
  cub:{f:function(x){ return (x + 2) * (x - 1) * (x - 3) / 4; }, x0:-2.8, x1:3.6, z:[-2, 1, 3], ex:[XM, Xm], t:"−2 ; 1 ; 3", ar:[[3.42, -0.3, 0.28]]},
  abs:{f:function(x){ return Math.abs(x - 1) - 2; }, x0:-3, x1:5, z:[-1, 3], ex:[1], t:"−1 ; 3", ar:[[-2.45, -0.28, 0.36], [4.5, -0.3, 0.32]]},
  par:{f:function(x){ return -0.5 * (x + 1) * (x + 1) + 4; }, x0:-4.6, x1:2.6, z:[-1 - Math.sqrt(8), -1 + Math.sqrt(8)], ex:[-1], t:"−1 − √8 ≈ −3,83 ; −1 + √8 ≈ 1,83", ar:[]}};
/* titre en grand sur une ligne, ou sur deux si la largeur manque (ou si deux = vrai) ; L1, L2 = morceaux [[texte, couleur], …] */
function grand(ctx, W, L1, L2, deux){ var n = D.dk(ctx), s = W < 420 ? 26 : 30; function f(z){ return "900 " + z + "px Mulish, system-ui, sans-serif"; } function w(L){ return L.reduce(function(a, q){ return a + ctx.measureText(q[0]).width; }, 0); }
  function lig(L, y){ var x = (W - w(L)) / 2; L.forEach(function(q){ ctx.fillStyle = n ? (q[1] ? D.nt(ctx, q[1]) : "#ffffff") : q[1] || "#10305c"; ctx.fillText(q[0], x, y); x += ctx.measureText(q[0]).width; }); }
  D.raw(ctx, function(){ ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.font = f(s); var U = L1.concat([[" "]], L2); if (!deux && w(U) <= W - 32) lig(U, 38); else { while (Math.max(w(L1), w(L2)) > W - 32 && s > 15){ s -= 0.5; ctx.font = f(s); } lig(L1, 28); lig(L2, 60); } ctx.restore(); }); }
SFA.sim({
  id:"m4-c01-lecture", ch:"c01", tag:"Classique",
  titre:"Lire un graphe : un point qui se promène",
  resume:"La courbe devient un relief : un robot la suit, sous l'eau quand f(x) est négatif, au sec quand f(x) est positif. Le tableau de signes et de variations se remplit en même temps.",
  but:"Fais glisser le robot le long de la courbe (ou le trait du tableau, ou le curseur x). Le niveau de l'eau est l'axe des abscisses : lis le signe de f(x), les zéros, puis le sens de variation. Glisse la maquette pour la tourner.",
  aRetenir:"Les zéros sont les abscisses où la courbe coupe l'axe des x. Le signe de f(x) se lit sur la position par rapport à l'axe (au-dessus ou en dessous). La fonction est croissante là où la courbe monte quand x augmente.",
  piege:"« Croissante » ne veut pas dire « positive » : une fonction peut monter tout en restant négative. Et f(x) = 0 (zéros) n'est pas f(0) (ordonnée à l'origine).",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25.8, T0 = 0, G = {}, mem = {}, drag = null, vu = false, orb = Q.orbite(c), X = -1, tou = false;
    var sel = k.select("Courbe", [["cub", "Trois zéros (degré 3)"], ["abs", "Valeur absolue"], ["par", "Parabole"]], "cub", function(){ var L = LR[sel.value]; demo.stop(); borne(L); xs.set(Math.round((L.x0 + L.x1) / 2 * 10) / 10); lire(); });
    var xs = k.slider("x", -2.8, 3.6, 0.1, -1, "", function(){ demo.stop(); lire(); });
    var demo = D.demo(k, function(){ orb.remet(); tou = false; drive(0); }), ro = k.readouts(["Point (x ; f(x))", "Signe de f(x)", "Variation en ce point", "Zéros de f"]), nt = D.note(k);
    function borne(L){ xs.el.min = L.x0; xs.el.max = L.x1; }
    function lire(){ var L = LR[sel.value]; X = D.clamp(+xs.value, L.x0, L.x1); }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    function drive(t){ if (sel.value !== "cub"){ sel.set("cub"); borne(LR.cub); } X = va(t, [[0, -2.5], [3.3, -2.3], [6.9, -2], [9.7, -2], [12.3, XM], [12.6, XM], [16.1, 1], [17, 1], [19.2, Xm], [19.7, Xm], [22, 2.8], [30, 2.8]]); if (t < 3.3) X = D.lerp(-2.5, -2.3, t / 3.3); xs.set(Math.round(X * 10) / 10); }
    var TI = [[0],
      [3.3, [["Le robot monte, mais "], ["sous l'eau", BL]], ["f est croissante, f(x) est négatif"]],
      [6.9, [["À la surface : "], ["f(−2) = 0", RO]], ["le niveau de l'eau est l'axe des abscisses", "l'eau est l'axe des abscisses"]],
      [9.7, [["Il sort de l'eau : "], ["f(x) > 0", VE]]],
      [12.6, [["Il descend, mais "], ["au sec", VE]], ["f est décroissante, f(x) est positif"]],
      [16.1, [["Il replonge : "], ["f(1) = 0", RO]], ["puis f(x) est de nouveau négatif"]],
      [19.7, "Monter n'est pas être positif", ["il remonte, et il est encore sous l'eau"]]];
    /* ---- monde : x le long de a, hauteur f(x) le long de c, eau à c = 0 ---- */
    var A1 = 1.65, B1 = 0.5, SV = 0.22, BOT = -1.05, NS = 74, VU = {a:0, e:0};
    function monde(L){ var s = 2 * A1 / (L.x1 - L.x0); return {a:function(x){ return -A1 + (x - L.x0) * s; }, x:function(a){ return L.x0 + (a + A1) / s; }, s:s, g:function(a){ return L.f(L.x0 + (a + A1) / s) * SV; }}; }
    function cadre(W, nuit, y0, y1, m){ VU.a = D.clamp(orb.a - 0.36, -0.7, 0.7); VU.e = D.clamp(orb.e - 0.06, -0.35, 0.38); var U = Q.vue(1, 0, 0, nuit, VU), B = [1e9, 1e9, -1e9, -1e9], i, P = [[-A1, -B1, 0], [-A1, B1, 0], [A1, -B1, 0], [A1, B1, 0], [-A1, B1, BOT - 0.17], [A1, B1, BOT - 0.17], [A1, -B1, BOT - 0.17]]; for (i = 0; i <= 12; i++){ var a = -A1 + 2 * A1 * i / 12; P.push([a, -B1, m.g(a) + 0.10], [a, B1, m.g(a) + 0.16]); }
      P.forEach(function(q){ var p = U.I(q[0] + D.clamp(q[0], -0.05, 0.05), q[1] + D.clamp(q[1], -0.05, 0.05), q[2]); B = [Math.min(B[0], p[0]), Math.min(B[1], p[1]), Math.max(B[2], p[0]), Math.max(B[3], p[1])]; });
      var s = Math.min((W - 16) / (B[2] - B[0]), (y1 - y0) / (B[3] - B[1]), 134); return Q.vue(s, W / 2 - s * (B[0] + B[2]) / 2, (y0 + y1) / 2 - s * (B[1] + B[3]) / 2, nuit, VU); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), Y = G.Y, m = G.m, L = LR[sel.value]; if (!Y) return; var hr = G.r && Math.hypot(p.x - G.r[0], p.y - G.r[1]) < 40, ht = p.y > G.yc; if (type === "down") tou = true; if (orb.geste(type, p, hr || ht)) return;
      if (type === "move"){ c.cv.style.cursor = hr || (ht && p.x > G.L - 8) ? "ew-resize" : ht ? "default" : "grab"; return; } if (type === "down") drag = ht ? (p.x > G.L - 12 ? "t" : null) : "r";
      if (drag && (type === "drag" || type === "down" && drag === "t")){ var x = X, i, bd = 1e9; if (drag === "t") x = L.x0 + (p.x - G.L) / (G.R - G.L) * (L.x1 - L.x0); else for (i = 0; i <= 240; i++){ var a = -A1 + 2 * A1 * i / 240, P = Y.I(a, B1 - 0.16, m.g(a) + 0.07), d = Math.hypot(p.x - P[0], p.y - P[1]); if (d < bd){ bd = d; x = m.x(a); } } demo.stop(); vu = true; xs.set(D.clamp(Math.round(x * 10) / 10, L.x0, L.x1)); lire(); } if (type === "up") drag = null; });
    /* ---- relief : bandes du fond vers l'avant, eau par-dessus les bandes noyées ---- */
    function teinte(h, n){ var c = h > 0.10 ? D.mix("#b9cf86", "#8cbf74", (h - 0.10) * 4) : h > -0.02 ? "#f0dcae" : D.mix("#d9c59a", "#8fa3a0", -h * 1.6); return n ? D.mix(c, "#0c1a30", 0.42) : c; }
    function bande(x, Y, m, i, n){ var a = -A1 + 2 * A1 * i / NS, b = -A1 + 2 * A1 * (i + 1) / NS, h = m.g(a), q = m.g(b), cl = teinte((h + q) / 2, n), p = (q - h) / (b - a); Y.poly(x, [[a, -B1, h], [b, -B1, q], [b, B1, q], [a, B1, h]], D.shade(cl, D.clamp(-p * 0.10, -0.16, 0.10)));
      if (Math.min(h, q) < -0.001){ var aa = a, bb = b; if (h > 0) aa = a + (b - a) * h / (h - q); if (q > 0) bb = a + (b - a) * h / (h - q); Y.poly(x, [[aa, -B1, 0], [bb, -B1, 0], [bb, B1, 0], [aa, B1, 0]], n ? "#2f78b8" : "#5fb2e2", 0.60); } }
    function coupe(x, Y, m, n){ var i, P, E = n ? ["#7a5b41", "#62493a", "#4b3a33"] : ["#d6a877", "#bd8b5f", "#a17350"];
      [0, 0.24, 0.50].forEach(function(d, j){ P = [[-A1, B1, BOT]]; for (i = 0; i <= NS; i++){ var a = -A1 + 2 * A1 * i / NS; P.push([a, B1, Math.max(BOT, m.g(a) - d - (j ? 0.025 * Math.sin(a * 5 + j * 2) : 0))]); } P.push([A1, B1, BOT]); Y.poly(x, P, E[j]); var h = Math.max(BOT, m.g(A1) - d - (j ? 0.025 * Math.sin(A1 * 5 + j * 2) : 0)); Y.poly(x, [[A1, -B1, BOT], [A1, B1, BOT], [A1, B1, h], [A1, -B1, h]], D.shade(E[j], -0.14)); });
      /* eau vue dans la coupe */
      var Z = [], w = null; for (i = 0; i <= 200; i++){ var b = -A1 + 2 * A1 * i / 200, g = m.g(b); if (g < 0){ if (!w) w = []; w.push([b, g]); } if ((g >= 0 || i === 200) && w){ Z.push(w); w = null; } }
      Z.forEach(function(w){ var L0 = w[0][0], L1 = w[w.length - 1][0], K = [[L0, B1, 0], [L1, B1, 0]]; w.slice().reverse().forEach(function(z){ K.push([z[0], B1, z[1]]); }); Y.poly(x, K, n ? "#2c6fae" : "#4aa3d9", 0.62); if (L1 > A1 - 0.001) Y.poly(x, [[A1, -B1, m.g(A1)], [A1, B1, m.g(A1)], [A1, B1, 0], [A1, -B1, 0]], n ? "#245f98" : "#3d93c9", 0.72); }); return Z; }
    function robot(x, Y, a, c0, th, n){ var b = B1 - 0.16, ct = Math.cos(th), st = Math.sin(th), lo = [[-0.155, 0.02], [0.155, 0.02]], O = function(u, v, w){ return [a + u * ct - w * st, b + v, c0 + u * st + w * ct]; }, face = function(L, c){ Y.poly(x, L.map(function(z){ return O(z[0], z[1], z[2]); }), c); }, box = function(u0, u1, v0, v1, w0, w1, c){ var h = D.shade(c, 0.20), l = D.shade(c, -0.06), d = D.shade(c, -0.24); face([[u1, v0, w0], [u1, v1, w0], [u1, v1, w1], [u1, v0, w1]], d); face([[u0, v0, w1], [u1, v0, w1], [u1, v1, w1], [u0, v1, w1]], h); face([[u0, v1, w0], [u1, v1, w0], [u1, v1, w1], [u0, v1, w1]], l); };
      function chenille(v, al){ var c = n ? "#1a2536" : "#2b3646"; box(-0.15, 0.15, v - 0.03, v + 0.03, 0.012, 0.085, c); [-0.15, 0.15].forEach(function(u){ rond(u, v + 0.03, 0.048, 0.037, c); }); if (al) [-0.15, -0.05, 0.05, 0.15].forEach(function(u, j){ rond(u, v + 0.031, 0.048, j % 3 ? 0.020 : 0.026, n ? "#8fa2bd" : "#aeb9c8"); rond(u, v + 0.032, 0.048, 0.008, c); }); }
      function rond(u, v, w, r, col){ var o = O(u, v, w); Y.plan(x, o, [r * ct, 0, r * st], [-r * st, 0, r * ct], function(z){ z.beginPath(); z.arc(0, 0, 1, 0, 6.2832); z.fillStyle = col; z.fill(); }); }
      chenille(-0.10); box(-0.13, 0.13, -0.085, 0.085, 0.06, 0.125, OR); chenille(0.10, 1); box(-0.02, 0.085, -0.05, 0.05, 0.125, 0.185, "#f2f5f9"); face([[0.0, 0.051, 0.14], [0.065, 0.051, 0.14], [0.065, 0.051, 0.172], [0.0, 0.051, 0.172]], "#1f3a5f"); Y.tige(x, O(-0.09, -0.04, 0.125), O(-0.09, -0.04, 0.25), 0.010, n ? "#c9d4e6" : "#5b6b80"); var pt = Y.I.apply(null, O(-0.09, -0.04, 0.26)); D.disc(x, pt[0], pt[1], Math.max(2, Y.S * 0.020), T0 * 1.6 % 1 < 0.5 ? "#ff5a4a" : "#a5281c"); }
    /* ---- image ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, ti = D.titre(t, TI), dk = D.dk(ctx), L = LR[sel.value], f = L.f, y = f(X), m = G.m = monde(L), ze = L.z.some(function(z){ return Math.abs(z - X) < 1e-6; }) || Math.abs(y) < 1e-6, pe = L.ex.filter(function(e){ return Math.abs(e - X) < 0.055; })[0], up = f(X + 1e-3) > f(X - 1e-3), sg = ze ? RO : y > 0 ? VE : BL, tt = on ? t >= 22 : true, xv = on ? (tt ? L.x1 : X) : L.x1, xa = on ? -1.99 : 0;
      Q.fond(ctx, c.W, c.H); var mot = (ze ? "un zéro de f : la courbe coupe l'axe" : y > 0 ? "f(x) est positif" : "f(x) est négatif") + (pe != null ? (f(pe + 0.1) < f(pe) ? " ; maximum" : " ; minimum") + (sel.value === "cub" ? " local" : "") : " ; f est " + (up ? "croissante" : "décroissante"));
      if (on && !ti[0]) grand(ctx, W, [["Monter, est-ce"]], [["être positif ?"]]); else if (on) Q.head(ctx, W, ti[1], ti[2], 0.5 + 0.5 * D.u(t, ti[0], ti[0] + 0.25)); else Q.head(ctx, W, [["f(" + nz(X, 1) + ") " + (Math.abs(y * 100 - Math.round(y * 100)) < 1e-6 ? "= " : "≈ ") + nz(y), sg]], ze ? ["un zéro de f ; f est " + (up ? "croissante" : "décroissante")] : [mot]);
      SV = mob ? 0.27 : 0.22; BOT = -4.41 * SV - 0.08; var yc = G.yc = mob ? 404 : 432, Y = G.Y = cadre(W, dk, 82, yc - 22, m), I = Y.I, ar = m.a(X), ip = D.clamp(Math.floor((ar + 0.17 + A1) / (2 * A1) * NS) + 1, 0, NS), th = Math.atan((m.g(ar + 0.12) - m.g(ar - 0.12)) / 0.24), i;
      if (sel.value === "abs" && Math.abs(X - 1) * m.s < 0.13) th = Math.atan(SV / m.s) * D.clamp((X - 1) * m.s / 0.13, -1, 1);
      var cr = m.g(ar) + (sel.value === "abs" && Math.abs(X - 1) * m.s < 0.13 ? 0.02 : 0);
      Q.scene(ctx, function(){
        ctx.save(); ctx.translate(0, -BOT * Y.vz); Y.socle(ctx, -A1, A1, -B1, B1, {sol:"beton", ep:0.11}); ctx.restore();
        function arbres(j){ L.ar.forEach(function(z){ var a = m.a(z[0]); if (Math.floor((a + A1) / (2 * A1) * NS) === j){ ctx.save(); ctx.translate(0, -m.g(a) * Y.vz); Y.arbre(ctx, a, z[1], z[2], T0); ctx.restore(); } }); }
        for (i = 0; i < NS; i++){ bande(ctx, Y, m, i, dk); arbres(i); if (i === Math.min(ip, NS - 1)) robot(ctx, Y, ar, cr, th, dk); }
        var Z = coupe(ctx, Y, m, dk);
        /* reflets de l'eau */
        ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = dk ? "rgba(190,225,255,.35)" : "rgba(255,255,255,.75)"; ctx.lineWidth = 1.4; ctx.beginPath(); Z.forEach(function(w, q){ var L0 = w[0][0], L1 = w[w.length - 1][0]; for (var j = 0; j < 7; j++){ var b = -B1 + 0.10 + 0.8 * ((j * 0.618 + q * 0.3) % 1), a = L0 + 0.05 + (L1 - L0 - 0.16) * ((j * 0.37 + 0.03 * Math.sin(T0 * 0.8 + j)) % 1); if (L1 - L0 < 0.2 || m.g(a) > -0.05 || m.g(a + 0.09) > -0.05) continue; if (Math.abs(a - ar) < 0.24 && b > 0.1) continue; var P = I(a, b, 0), R = I(a + 0.09, b, 0); ctx.moveTo(P[0], P[1]); ctx.lineTo(R[0], R[1]); } }); ctx.stroke(); ctx.restore();
        /* niveau 0 sur la coupe, puis la courbe colorée selon le signe */
        D.line(ctx, [I(-A1, B1, 0), I(A1, B1, 0)], dk ? "#dfeaf8" : "#ffffff", 2, [7, 5]);
        var tr = function(x0, x1, col){ var P = [], j; for (j = 0; j <= 60; j++){ var a = m.a(D.lerp(x0, x1, j / 60)); P.push(I(a, B1, m.g(a))); } D.line(ctx, P, dk ? "#0f1c30" : "#ffffff", 6.5); D.line(ctx, P, col, 4); }, K = [L.x0].concat(L.z, [L.x1]); tr(L.x0, L.x1, dk ? "#aebbd0" : "#4a5870"); for (i = 0; i < K.length - 1; i++) if (K[i] < xv) tr(K[i], Math.min(xv, K[i + 1]), f((K[i] + K[i + 1]) / 2) > 0 ? (dk ? "#4fd0a2" : VE) : (dk ? "#8cc4ff" : "#0f4c8f"));
        /* hauteur f(x), du niveau de l'eau à la courbe */
        if (!ze){ var P0 = I(ar, B1, 0), P1 = I(ar, B1, m.g(ar)); D.line(ctx, [P0, P1], "#ffffff", 5); D.line(ctx, [P0, P1], sg, 2.8); }
        L.z.forEach(function(z){ if (z <= xv + 0.005){ var p = I(m.a(z), B1, 0); D.disc(ctx, p[0], p[1], 7, "#ffffff"); D.disc(ctx, p[0], p[1], 5, RO); } });
        var pc = I(ar, B1, m.g(ar)); D.disc(ctx, pc[0], pc[1], 8, "#ffffff"); D.disc(ctx, pc[0], pc[1], 5.5, sg); });
      var pr = G.r = I(ar, B1 - 0.16, m.g(ar) + 0.10); if (!on && !vu) D.appel(ctx, pr[0], pr[1], 24, OR, T0);
      /* étiquette du robot, et niveau de l'eau */
      var fs = mob ? 14 : 15.5, Xr = on ? Math.round(X * 10) / 10 : X, yr = f(Xr), txt = "f(" + nz(Xr, 1) + ") " + (Math.abs(yr * 10 - Math.round(yr * 10)) < 1e-6 ? "= " : "≈ ") + nz(yr, 1); if (!on || ze) txt = "f(" + nz(X, 1) + ") " + (Math.abs(y * 100 - Math.round(y * 100)) < 1e-6 ? "= " : "≈ ") + nz(y); if (on && !ze && Math.abs(yr) < 0.05) txt = "f(x) " + (y > 0 ? "> 0" : "< 0"); if (on && t < 3.3) txt = "f(x) ?"; if (pe != null && on) txt = nz(f(pe)) === nz(f(pe), 1) ? txt : "f(x) ≈ " + nz(f(pe));
      Q.tag(ctx, pr[0] + (X > (L.x0 + L.x1) / 2 ? -(mob ? 62 : 84) : mob ? 54 : 74), Math.max(98, pr[1] - (mob ? 54 : 70)), [[txt, sg, fs]], pr[0], pr[1] - Y.S * 0.16, W);
      var nv = I(A1 - 0.02, B1, 0); Q.tag(ctx, Math.min(W - 60, nv[0] - 10), nv[1] + (mob ? 44 : 50), [["niveau 0", D.MUT, mob ? 13 : 14]], nv[0] - 4, nv[1] + 2, W);
      /* carte : tableau de signes et de variations, à l'échelle de x */
      var x0 = 14, w0 = W - 28, cL = G.L = x0 + (mob ? 62 : 84), cR = G.R = x0 + w0 - 16, xp = function(x){ return cL + (x - L.x0) / (L.x1 - L.x0) * (cR - cL); }, y1 = yc + 34, h1 = 30, y2 = y1 + h1 + 12, h2 = H - 30 - y2; Q.carte(ctx, x0, yc, w0, H - yc - 14);
      D.T(ctx, "x", x0 + 14, yc + 17, {s:15, w:800, c:D.INK, a:"left"}); D.T(ctx, "signe", x0 + 14, y1 + h1 / 2, {s:14, w:800, c:D.INK, a:"left"}); D.T(ctx, mob ? "sens" : "variation", x0 + 14, y2 + h2 / 2, {s:14, w:800, c:D.INK, a:"left"});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(140,170,215,.12)" : "#eef2f7"; D.rr(ctx, cL, y1, cR - cL, h1, 6); ctx.fill(); ctx.save(); ctx.beginPath(); ctx.rect(cL, yc, D.clamp(xp(xv), cL, cR) - cL, 400); ctx.clip();
        var K = [L.x0].concat(L.z, [L.x1]), i; D.rr(ctx, cL, y1, cR - cL, h1, 6); ctx.clip(); for (i = 0; i < K.length - 1; i++){ var ps = f((K[i] + K[i + 1]) / 2) > 0; ctx.fillStyle = ps ? (dk ? "#1d6b52" : "#c9ecdd") : (dk ? "#234f86" : "#cfe2f8"); ctx.fillRect(xp(K[i]), y1, xp(K[i + 1]) - xp(K[i]), h1); } ctx.restore(); });
      var Ks = [L.x0].concat(L.z, [L.x1]), Ke = [L.x0].concat(L.ex, [L.x1]); for (i = 0; i < Ks.length - 1; i++){ var ps = f((Ks[i] + Ks[i + 1]) / 2) > 0, md = (Ks[i] + Ks[i + 1]) / 2; if (md <= xv) D.T(ctx, ps ? "+" : "−", xp(md) + (Math.abs(xp(md) - xp(X)) < 13 ? (xp(md) >= xp(X) ? 1 : -1) * (13 - Math.abs(xp(md) - xp(X))) : 0), y1 + h1 / 2, {s:22, w:900, c:ps ? VE : BL}); }
      L.z.forEach(function(z){ if (z <= xv + 0.005){ D.line(ctx, [[xp(z), y1], [xp(z), y1 + h1]], RO, 2); D.T(ctx, nz(z), xp(z), yc + 17, {s:15, w:800, c:RO}); } });
      var ya = y2 + 7, yb = y2 + h2 - 7; for (i = 0; i < Ke.length - 1; i++){ var a = Ke[i], b = Ke[i + 1], mo = f(b) > f(a), xa0 = xp(a) + (i ? 27 : 4), xb = xp(b) - (i < Ke.length - 2 ? 27 : 4), fr = D.clamp((xp(Math.min(xv, b)) - xa0) / (xb - xa0), 0, 1); if (xb - xa0 < 8) continue; if (fr > 0.08) D.arrow(ctx, xa0, mo ? yb : ya, D.lerp(xa0, xb, fr), D.lerp(mo ? yb : ya, mo ? ya : yb, fr), OR, 3.4, 11); }
      var xr = xp(X); D.line(ctx, [[xr, y1 - 4], [xr, H - 24]], sg, 2); D.dot(ctx, xr, H - 26, sg, 6.5);
      L.ex.forEach(function(e){ if (e <= xv + 0.005){ var hau = f(e) > f(e + 0.1); var te = nz(f(e)), le = D.tw(ctx, te, 14.5, 800) + 10, ye = hau ? ya + 2 : yb - 6; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(xp(e) - le / 2, ye - 10, le, 20); }); D.T(ctx, te, xp(e), ye, {s:14.5, w:800, c:OR}); D.T(ctx, nz(e), xp(e), yc + 17, {s:13.5, w:700, c:D.MUT}); } });
      if (on && !tt && xp(xv) < cR - 50) D.T(ctx, "?", (D.clamp(xp(xv), cL, cR) + cR) / 2, y1 + h1 / 2, {s:18, w:800, c:D.MUT});
      if (!SFA.studio && (!on || tou)) orb.conseil(ctx, 94, yc - 16, T0); V.end();
      ro.set(0, on && t < 3.3 ? "?" : pe != null && on ? "(" + nz(pe) + " ; " + nz(f(pe)) + ")" : "(" + nz(Xr, 1) + " ; " + nz(yr) + ")"); ro.set(1, ze ? "f(x) = 0 : un zéro" : y > 0 ? "f(x) > 0" : "f(x) < 0"); ro.set(2, pe != null ? (f(pe + 0.1) < f(pe) ? "maximum" : "minimum") + (sel.value === "cub" ? " local" : "") : up ? "croissante ↗" : "décroissante ↘"); ro.set(3, on && !tt ? L.z.filter(function(z){ return z <= xv + 0.005; }).map(function(z){ return nz(z); }).concat(["?"]).join(" ; ") : L.t);
      if (on && t < 3.3){ ro.set(1, "?"); ro.set(2, "?"); }
      nt(on ? "L'axe des abscisses est le niveau de l'eau : au-dessus, f(x) > 0 ; en dessous, f(x) < 0." : "Le signe se lit par rapport au niveau de l'eau, la variation sur la pente : " + (ze ? "ici la courbe coupe l'axe." : pe != null ? "ici la courbe change de sens, c'est un " + (f(pe + 0.1) < f(pe) ? "maximum" : "minimum") + "." : (up ? "ici la courbe monte" : "ici la courbe descend") + (y > 0 ? " et elle est au-dessus de l'axe." : " et elle est sous l'axe.")), ""); }
    drive(0); k.draw(function(){ if (!demo.on) lire(); render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 m4-c01-lecture> */

/* ---------- parité ---------- */
var PA = {
  sq:{n:"x²", f:function(x){return x*x;}},
  cu:{n:"x³", f:function(x){return x*x*x;}},
  mix:{n:"x² + x", f:function(x){return x*x+x;}},
  ab:{n:"|x|", f:function(x){return Math.abs(x);}},
  cx:{n:"x³ − 3x", f:function(x){return x*x*x-3*x;}},
  q4:{n:"x⁴ − 3x² + 1", f:function(x){return x*x*x*x-3*x*x+1;}},
  inv:{n:"1/x", f:function(x){return 1/x;}},
  sh:{n:"x² + 2", f:function(x){return x*x+2;}},
  sx:{n:"(x − 1)²", f:function(x){return (x-1)*(x-1);}}
};
SFA.sim({
  id:"m4-c01-parite", ch:"c01", tag:"Symétries",
  titre:"Pair, impair ou ni l'un ni l'autre ?",
  resume:"Compare f(a) et f(−a), puis regarde la courbe se refléter par rapport à l'axe y ou à l'origine.",
  but:"Choisis une fonction et fais glisser le point a sur la courbe. Compare f(a) et f(−a). Active les symétries : la courbe pointillée se superpose-t-elle à la courbe pleine ?",
  aRetenir:"f est paire si f(−x) = f(x) pour tout x (courbe symétrique par rapport à l'axe y). f est impaire si f(−x) = −f(x) (symétrique par rapport à l'origine).",
  piege:"Un seul x qui « marche » ne prouve rien : il faut f(−x) = f(x) (ou −f(x)) pour TOUS les x du domaine. Et la plupart des fonctions ne sont ni paires ni impaires.",
  build:function(k,S){
    var M=window.M4, c=k.canvas(0,{ratio:.75});
    var sel=k.select("Fonction",Object.keys(PA).map(function(i){return [i,"f(x) = "+PA[i].n];}),"cx");
    var av=k.slider("a",0.2,3,0.1,1.5,"");
    var t1=k.toggle("Miroir par rapport à l'axe y : courbe de f(−x) (orange)",true);
    var t2=k.toggle("Symétrie par rapport à l'origine : courbe de −f(−x) (vert)",false);
    var ro=k.readouts(["f(a)","f(−a)","−f(a)","Verdict"]);
    var ax=null;
    M.grab(c,function(){ return ax?[{id:"a",x:ax.X(av.value),y:ax.Y(0),r:9999}]:[]; },
      function(id,px){ av.set(M.clamp(Math.round(ax.ix(px)*10)/10,0.2,3)); k.redraw(); });
    k.draw(function(){
      var f=PA[sel.value].f, a=av.value, ctx=c.ctx;
      c.clear();
      ax=S.draw.axes(c,{x0:-4,x1:4,y0:-6,y1:6,xl:"x",yl:"y",stepX:1,stepY:2});
      var even=true,odd=true;
      for(var x=0.25;x<=4;x+=0.25){ if(Math.abs(f(x)-f(-x))>1e-9) even=false; if(Math.abs(f(x)+f(-x))>1e-9) odd=false; }
      if(t1.value) S.draw.fn(c,ax,function(x){return f(-x);},P.amber,2.4,[6,4]);
      if(t2.value) S.draw.fn(c,ax,function(x){return -f(-x);},P.green,2.4,[2,4]);
      S.draw.fn(c,ax,f,P.acc,3.4);
      var fa=f(a), fm=f(-a), ok=function(v){ return Math.abs(v)<=6; };
      /* guide a / −a */
      [[a,P.acc],[-a,P.red]].forEach(function(q){ var v=f(q[0]); S.draw.line(c,ax.X(q[0]),ax.Y(0),ax.X(q[0]),ax.Y(Math.max(-6,Math.min(6,v))),q[1],1.6,[4,3]); });
      if(ok(fa)&&ok(fm)&&Math.abs(fa-fm)>1e-9) S.draw.line(c,ax.X(-a),ax.Y(fm),ax.X(a),ax.Y(fa),P.grey,1.2,[2,4]);
      if(ok(fa)){ S.draw.dot(c,ax.X(a),ax.Y(fa),6.5,P.acc); M.lab(c,"f(a) = "+S.fmt(fa,2),ax.X(a)+(a>2?-46:46),ax.Y(fa)-14,P.acc,{size:10.5}); }
      if(ok(fm)){ S.draw.dot(c,ax.X(-a),ax.Y(fm),6.5,P.red); M.lab(c,"f(−a) = "+S.fmt(fm,2),ax.X(-a)+(a>2?46:-46),ax.Y(fm)+(Math.abs(fa-fm)<0.4?14:-14),P.red,{size:10.5}); }
      M.handle(c,ax.X(a),ax.Y(0),P.acc,6); S.draw.dot(c,ax.X(-a),ax.Y(0),4.5,P.red);
      M.lab(c,"a",ax.X(a),ax.Y(0)+16,P.acc,{size:10.5}); M.lab(c,"−a",ax.X(-a),ax.Y(0)+16,P.red,{size:10.5});
      var v=even?"paire":(odd?"impaire":"ni paire ni impaire"), vc=even?P.green:(odd?P.violet:P.red);
      S.draw.panel(c,ax.L+8,ax.T+8,138,28,{shadow:false});
      S.draw.text(c,"f est "+v,ax.L+77,ax.T+22,{size:12.5,weight:800,color:vc,align:"center"});
      ro.set(0,S.fmt(fa,2)); ro.set(1,S.fmt(fm,2)); ro.set(2,S.fmt(-fa,2));
      ro.set(3, v+(Math.abs(fa-fm)<1e-9&&!even?" (f(a) = f(−a) ici par hasard !)":""));
    });
  }
});

/* ---------- résolution graphique ---------- */
/* <v8 m4-c01-resolution> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : un ballon (courbe de f) franchit un câble tendu entre deux poteaux (droite de g) ; les croisements donnent f(x) = g(x), la bande verte au sol donne f(x) > g(x) ; le câble se règle à la main */
var XF = 10, YF = 7, fB = function(x){ return -0.2 * x * x + 2 * x; }, nz = function(v, d){ return D.nz(v, d == null ? 2 : d); };
var affine = function(m, p){ var s = Math.abs(m) < 1e-9 ? "" : (Math.abs(m - 1) < 1e-9 ? "x" : nz(m) + "x"); return !s ? nz(p) : p === 0 ? s : s + " + " + nz(p); };
SFA.sim({
  id: "m4-c01-resolution", ch: "c01", tag: "Graphique",
  titre: "Résoudre f(x) = g(x) et f(x) > g(x) sur le graphique",
  resume: "Un ballon passe par-dessus un câble : il le croise en x = 1 et en x = 8. Entre les deux, f(x) > g(x).",
  but: "Le ballon suit la courbe de f, le câble tendu entre les deux poteaux est la droite de g. Glisse le haut des poteaux pour régler le câble, glisse le ballon, et cherche un câble qui donne une seule solution, puis aucune.",
  aRetenir: "Résoudre f(x) = g(x) : lire les abscisses des points d'intersection. Résoudre f(x) > g(x) : lire les x pour lesquels la courbe de f est au-dessus de celle de g.",
  piege: "La solution est l'abscisse du point d'intersection (x = 1), pas son ordonnée (1,8). Et selon la droite, il y a 0, 1 ou 2 solutions.",
  build: function(k, S){
    var VH = 602, c = k.canvas(VH, {studio: true}), V = D.view(c, VH), tick = D.clock(), G = {}, TF = 28, CF = D.BLUE, CG = D.OTX;
    var st = {p: 1.6, q: 3.6, x: 0, T: 0, wake: 5, drag: null, vol: false}, SL = {};
    function curseur(z, lab, mx, stp, v, u){ SL[z] = k.slider(lab, 0, mx, stp, v, u, function(w){ stop(); st[z] = w; if (z === "x") st.vol = false; }); }
    curseur("p", "Poteau de gauche, à x = 0", YF, 0.2, 1.6, "m"); curseur("q", "Poteau de droite, à x = 10", YF, 0.2, 3.6, "m"); curseur("x", "Position x du ballon", XF, 0.1, 0, "m");
    k.button("Lancer le ballon", function(){ stop(); st.x = 0; st.vol = true; }, true); k.button("Câble au sol : f(x) = 0", function(){ stop(); st.p = st.q = 0; st.x = 0; st.vol = true; sync(); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Équation f(x) = g(x)", "Solutions", "f(x) > g(x) pour", "Hauteurs en ce moment"]), nt = D.note(k);
    function r2(v){ return Math.round(v * 5) / 5; }
    function sync(){ ["p", "q"].forEach(function(z){ var v = r2(st[z]); if (Math.abs(SL[z].value - v) > 1e-9) SL[z].set(v); }); SL.x.set(Math.round(st.x * 10) / 10); }
    function stop(){ if (demo.on){ st.p = r2(st.p); st.q = r2(st.q); sync(); } demo.stop(); }
    /* f(x) = g(x) : x² − (10 − 5m)x + 5p = 0 */
    function sol(){ var p = st.p, m = (st.q - p) / XF, s = (10 - 5 * m) / 2, d = s * s - 5 * p, R = d > 1e-7 ? [s - Math.sqrt(d), s + Math.sqrt(d)] : d > -1e-7 ? [s] : []; return {m: m, p: p, R: R}; }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function cle(t, K, e){ for (var i = 1; i < K.length; i++) if (t < K[i][0]){ var u = D.u(t, K[i - 1][0], K[i][0]); return D.lerp(K[i - 1][1], K[i][1], e ? D.ease(u) : u); } return K[K.length - 1][1]; }
    function drive(t){ st.vol = false; st.x = cle(t, [[0.5, 0], [2.2, 1], [4.1, 1], [6.9, 8], [8.5, 8], [9.2, 10], [12, 10], [12.01, 1], [15.1, 8], [15.2, 8], [15.21, 0], [16.6, 0], [18.5, 5], [20.6, 5], [21.6, 10], [22.4, 10], [22.41, 0], [22.9, 0], [25.4, 10]]);
      st.p = cle(t, [[15.2, 1.6], [16.4, 5], [21.8, 5], [22.7, 6]], 1); st.q = cle(t, [[15.2, 3.6], [16.4, 5], [21.8, 5], [22.7, 6]], 1); sync(); }
    function titre(t){ return D.titre(t, [[0, "Où croise-t-il le câble ?", ["le ballon suit la courbe de f, le câble est la droite de g", "ballon : courbe de f ; câble : droite de g"]], [2.2, [["x = 1 : même hauteur", D.GREEN]], ["f(1) = 1,8 et g(1) = 1,8 : une première solution", "f(1) = 1,8 et g(1) = 1,8"]],
      [4.1, "Il passe au-dessus", ["f(x) > g(x) : la bande verte s'allonge au sol"]], [6.9, [["x = 8 : même hauteur", D.GREEN]], ["f(8) = 3,2 et g(8) = 3,2 : une seconde solution", "f(8) = 3,2 et g(8) = 3,2"]],
      [9.2, [["Deux solutions : 1 et 8", D.GREEN]], ["l'équation f(x) = g(x) se lit sur l'axe des x"]], [12, [["f(x) > g(x) sur ]1 ; 8[", D.GREEN]], ["là où la courbe de f est au-dessus de la droite"]],
      [15.2, "Et si on monte le câble ?", ["les deux poteaux passent à 5 m"]], [18.5, [["Une seule solution : x = 5", CG]], ["le ballon frôle le câble au sommet : f(5) = 5"]],
      [21.8, "Encore un peu plus haut ?", ["les deux poteaux passent à 6 m"]], [24, [["Aucune solution", D.RED]], ["le ballon reste sous le câble : f(x) < g(x)"]]]); }
    /* ---- gestes : le haut des deux poteaux, le ballon, ou l'axe du sol ---- */
    c.pointer(function(type, e){ var p = V.pt(e), z = null; if (!G.X) return;
      if (type === "down" || type === "move"){ if (Math.hypot(p.x - G.X(st.x), p.y - G.Y(fB(st.x))) < 22) z = "x"; else if (Math.abs(p.x - G.X(0)) < 22 && Math.abs(p.y - G.Y(st.p)) < 24) z = "p"; else if (Math.abs(p.x - G.X(XF)) < 22 && Math.abs(p.y - G.Y(st.q)) < 24) z = "q"; else if (p.x > G.X(0) - 12 && p.x < G.X(XF) + 12 && p.y > G.t && p.y < G.b) z = "x"; }
      if (type === "move"){ c.cv.style.cursor = z === "x" ? "ew-resize" : z ? "ns-resize" : "default"; return; } if (type === "down" && z){ stop(); st.vol = false; st.drag = z; if (z !== "x") return; }
      if (type === "up"){ st.drag = null; k.redraw(); return; } if (!st.drag) return;
      if (st.drag === "x"){ var v = D.clamp(G.ix(p.x), 0, XF), b = Math.round(v * 10) / 10; sol().R.forEach(function(r){ if (Math.abs(r - v) < 0.12) b = r; }); st.x = b; } else st[st.drag] = D.clamp(r2(G.iy(p.y)), 0, YF); sync(); k.redraw(); });
    /* ---- ballon en volume : (x, y) = centre, r = rayon, a = rotation ---- */
    function ballon(ctx, x, y, r, a){ D.raw(ctx, function(){ ctx.save(); D.disc(ctx, x, y, r, D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.5, [[0, "#ffffff"], [0.55, "#dfe7f1"], [1, "#8ea2bd"]])); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = "#1a5fa8"; function pent(cx, cy, s, o){ ctx.beginPath(); for (var i = 0; i < 5; i++) ctx.lineTo(cx + s * Math.cos(o + i * 1.2566), cy + s * Math.sin(o + i * 1.2566)); ctx.closePath(); ctx.fill(); } pent(0, 0, r * 0.38, -1.5708); ctx.strokeStyle = "rgba(26,95,168,.75)"; ctx.lineWidth = Math.max(1, r * 0.1); for (var i = 0; i < 5; i++){ var g = -1.5708 + i * 1.2566; ctx.beginPath(); ctx.moveTo(Math.cos(g) * r * 0.38, Math.sin(g) * r * 0.38); ctx.lineTo(Math.cos(g) * r * 0.8, Math.sin(g) * r * 0.8); ctx.stroke(); pent(Math.cos(g) * r * 1.02, Math.sin(g) * r * 1.02, r * 0.34, g); } ctx.restore(); ctx.strokeStyle = "#174a7d"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }
    /* ---- image complète ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, s = sol(), R = s.R, n = R.length, i, x = st.x, xd = Math.round(x * 10) / 10; R.forEach(function(r){ if (Math.abs(r - x) < 0.004) xd = r; });
      var vf = fB(xd), vg = s.m * xd + s.p, ec = vf - vg, eg = Math.abs(ec) < 1e-6, gT = affine(Math.round(s.m * 100) / 100, Math.round(s.p * 10) / 10), eqT = "−0,2x² + 2x = " + gT, sR = R.map(function(r){ return "x" + D.sg(r, 2) + nz(r); }), ap = R.some(function(r){ return D.sg(r, 2) === " ≈ "; }), iT = n === 2 ? "]" + nz(R[0]) + " ; " + nz(R[1]) + "[" : "";
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (n === 2) D.head(ctx, W, [[sR[0] + " ou " + sR[1], D.GREEN]], [st.p === 0 && st.q === 0 ? "deux solutions : le ballon touche deux fois le sol" : "deux solutions : le ballon croise deux fois le câble"]);
      else if (n === 1) D.head(ctx, W, [["Une seule solution : " + sR[0], CG]], ["le ballon frôle le câble sans passer au-dessus"]);
      else D.head(ctx, W, [["Aucune solution", D.RED]], ["le ballon reste sous le câble : f(x) < g(x)"]);
      /* ---- la scène : le sol est l'axe des abscisses, le poteau de gauche l'axe des ordonnées ---- */
      var y0 = 90, hs = 362, gy = y0 + hs - 66, L = mob ? 44 : 52, RR = W - (mob ? 34 : 44), uy = (gy - y0 - 24) / YF, X = function(v){ return L + v / XF * (RR - L); }, Y = function(v){ return gy - v * uy; };
      G = {X: X, Y: Y, t: y0, b: y0 + hs, ix: function(q){ return (q - L) / (RR - L) * XF; }, iy: function(q){ return (gy - q) / uy; }}; D.card(ctx, 10, y0, W - 20, hs); ctx.save(); D.rr(ctx, 11, y0 + 1, W - 22, hs - 2, 12); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, y0, 0, gy, dk ? [[0, "#16243a"], [1, "#20344f"]] : [[0, "#eaf2fa"], [1, "#fbfcfe"]]); ctx.fillRect(10, y0, W, hs); ctx.fillStyle = dk ? "#223d55" : "#dbe8e2"; ctx.beginPath(); ctx.moveTo(10, gy - 13); for (i = 0; i <= 40; i++) ctx.lineTo(10 + (W - 20) * i / 40, gy - 46 - 15 * Math.sin(i * 0.19 + 0.4) - 5 * Math.sin(i * 0.5)); ctx.lineTo(W, gy - 13); ctx.closePath(); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, gy - 14, 0, gy + 18, dk ? [[0, "#2c5a4b"], [1, "#24493f"]] : [[0, "#a9d2b7"], [1, "#8fc3a3"]]); ctx.fillRect(10, gy - 14, W, 32); ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(10, gy + 18, W, 60); var gr = dk ? "rgba(150,180,230,.13)" : "rgba(19,35,58,.07)"; for (i = 1; i <= YF; i++) D.line(ctx, [[L, Y(i)], [RR, Y(i)]], gr, 1); for (i = 0; i <= XF; i++) D.line(ctx, [[X(i), Y(YF)], [X(i), gy]], gr, 1); });
      /* bande verte : les x où le ballon est au-dessus du câble */
      var bx1 = n === 2 ? R[0] : 0, bx2 = n === 2 ? (on && t < 9.2 ? Math.min(x, R[1]) : R[1]) : 0; if (on && t > 15.2) bx2 = 0; if (bx2 > bx1 + 0.01) D.raw(ctx, function(){ var cg = D.nt(ctx, D.GREEN); ctx.fillStyle = D.rgba(dk ? "#5fe0b4" : "#0f7a5c", 0.13); ctx.beginPath(); for (i = 0; i <= 40; i++){ var v = D.lerp(bx1, bx2, i / 40); ctx.lineTo(X(v), Y(fB(v))); } ctx.lineTo(X(bx2), Y(s.m * bx2 + s.p)); ctx.lineTo(X(bx1), Y(s.m * bx1 + s.p)); ctx.closePath(); ctx.fill(); ctx.fillStyle = cg; ctx.fillRect(X(bx1), gy - 4.5, X(bx2) - X(bx1), 9); });
      D.line(ctx, [[L - 6, gy], [RR + 14, gy]], D.INK, 1.6); for (i = 0; i <= XF; i++){ D.line(ctx, [[X(i), gy - 4], [X(i), gy + 4]], D.INK, 1.4); D.T(ctx, String(i), X(i), gy + 29, {s: 13, w: 700, c: D.MUT}); }
      for (i = 2; i <= 6; i += 2) D.T(ctx, String(i), L - (mob ? 11 : 13), Y(i), {s: 13, w: 700, c: D.MUT, a: "right", halo: true}); D.T(ctx, "y (m)", L + 14, y0 + 13, {s: 13, w: 800, c: D.INK, a: "left", halo: true}); D.T(ctx, "x (m)", W - 20, gy + 51, {s: 13, w: 800, c: D.INK, a: "right"});
      /* poteaux et câble */
      [[0, st.p], [XF, st.q]].forEach(function(z){ var px = X(z[0]), ty = Y(z[1]); D.raw(ctx, function(){ ctx.fillStyle = "rgba(15,27,45,.2)"; ctx.beginPath(); ctx.ellipse(px + 4, gy + 4, 13, 4, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = D.lin(ctx, px - 5, 0, px + 5, 0, dk ? [[0, "#6d7f9c"], [0.4, "#c4d0e2"], [1, "#56688a"]] : [[0, "#8a97aa"], [0.4, "#eef2f7"], [1, "#6a788d"]]); D.rr(ctx, px - 4.5, ty - 3, 9, gy + 5 - ty, 3); ctx.fill(); D.rr(ctx, px - 9, gy, 18, 6, 2); ctx.fillStyle = dk ? "#8fa1bf" : "#5c6b80"; ctx.fill(); }); });
      function courbe(a, b, col, w, dash){ var P = [], m = Math.max(2, Math.ceil((b - a) * 8)); for (i = 0; i <= m; i++){ var v = a + (b - a) * i / m; P.push([X(v), Y(fB(v))]); } D.line(ctx, P, col, w, dash); }
      courbe(0, XF, D.rgba(CF, 0.55), 2.4, [6, 6]); D.line(ctx, [[X(0), Y(st.p)], [X(XF), Y(st.q)]], CG, 4); if (!on) courbe(0, XF, CF, 3.4); else if (x > 0.02) courbe(0, x, CF, 4);
      /* nom des courbes */
      var xg = st.q >= 1.7 ? 9.35 : st.p >= 1.7 ? 0.65 : 5.6; D.T(ctx, "g", X(xg), Y(s.m * xg + s.p) - 14, {s: 18, w: 800, c: CG, halo: true}); var xf = 2.1, yf = Y(fB(xf)); D.T(ctx, "f", X(xf) - 15, yf - 10, {s: 18, w: 800, c: CF, halo: true});
      /* solutions : points d'intersection et leur abscisse au sol */
      var bas = gy - 27; R.forEach(function(r, j){ if (on && !(t > 9.2 && t < 15.2 || x >= r - 1e-6 && (t < 15.2 || t > 16.5))) return; var px = X(r), py = Y(fB(r)), col = n === 1 ? CG : D.GREEN; D.line(ctx, [[px, py], [px, gy]], col, 2, [5, 4]); D.raw(ctx, function(){ D.disc(ctx, px, gy, 6.5, dk ? "#0f1b2e" : "#ffffff"); D.disc(ctx, px, py, 9.5, dk ? "#0f1b2e" : "#ffffff"); }); D.disc(ctx, px, gy, 4.6, col); D.disc(ctx, px, py, 7, col);
        var w = D.tagW(ctx, sR[j], 14), g = n === 2 && j === 0 ? px - 8 - w > 16 : px + 8 + w > W - 14; D.tag(ctx, sR[j], g ? px - 8 : px + 8, bas, {s: 14, c: col, a: g ? "right" : "left"}); });
      /* le ballon : son ombre, sa position x, l'écart avec le câble */
      var px = X(x), py = Y(fB(x)), qy = Y(s.m * x + s.p), r = mob ? 13 : 15, haut = fB(x) - s.m * x - s.p; D.raw(ctx, function(){ ctx.fillStyle = "rgba(15,27,45,.28)"; ctx.beginPath(); ctx.ellipse(px, gy + 3, r * 0.9, 3.6, 0, 0, 6.2832); ctx.fill(); });
      if (Math.abs(haut) > 0.35 && x > 0.3 && x < 9.7){ var cc = haut > 0 ? D.GREEN : D.RED; D.line(ctx, [[px, py], [px, gy]], D.rgba("#7186a3", 0.8), 1.5, [4, 4]); D.arrow(ctx, px, qy, px, py + (haut > 0 ? r + 1 : -r - 1), cc, 3, 9); var te = nz(Math.abs(ec), 2) + " m", dl = px + 86 < W; if (Math.abs(haut) > 0.62 && (py + qy) / 2 < bas - 20) D.T(ctx, te, px + (dl ? 9 : -9), (py + qy) / 2 + (haut > 0 ? 4 : -4), {s: 14, w: 800, c: cc, a: dl ? "left" : "right", halo: true}); }
      ballon(ctx, px, py, r, x * 1.7); if (!on && !st.drag && !st.vol) D.appel(ctx, px, py, r + 1, CF, st.T);
      [[0, st.p], [XF, st.q]].forEach(function(z, j){ if (j === 0 && x < 0.3 && st.p < 0.5) return; D.dot(ctx, X(z[0]), Y(z[1]), CG, 7); if (!on && !st.drag) D.appel(ctx, X(z[0]), Y(z[1]), 8, CG, st.T + 0.5); });
      if ((!on || t > 12 && t < 15.2) && n === 2) D.tag(ctx, ap ? "f(x) > g(x) entre " + nz(R[0]) + " et " + nz(R[1]) : "f(x) > g(x) sur " + iT, mob ? 20 : W / 2, gy + 51, {s: mob ? 13 : 14, c: D.GREEN, a: mob ? "left" : "center"});
      ctx.restore();
      /* ---- les deux hauteurs, côte à côte ---- */
      var y1 = y0 + hs + 8, hb = VH - 10 - y1; D.card(ctx, 10, y1, W - 20, hb); D.eq(ctx, [["f(x) = g(x) : ", D.MUT], ["−0,2x^{2} + 2x", CF], [" = ", D.INK], [gT, CG]], 24, y1 + 23, {s: mob ? 16 : 19, a: "left", mx: W - 48});
      var x1 = mob ? 132 : 160, lx = W - 30 - x1; [["ballon", "f(", vf, CF], ["câble", "g(", vg, CG]].forEach(function(z, j){ var yy = y1 + 54 + j * 27, w = Math.max(3, z[2] / YF * lx), lab = z[1] + nz(xd) + ")" + (D.sg(xd, 2) === " ≈ " ? " ≈ " : D.sg(z[2], 2)) + nz(z[2]); D.T(ctx, lab, 24, yy, {s: mob ? 14 : 16, w: 800, c: z[3], a: "left"}); D.raw(ctx, function(){ var cn = D.nt(ctx, z[3]); D.rr(ctx, x1, yy - 9, lx, 18, 5); ctx.fillStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.05)"; ctx.fill(); D.rr(ctx, x1, yy - 9, w, 18, 5); ctx.fillStyle = D.lin(ctx, 0, yy - 9, 0, yy + 9, [[0, D.shade(cn, 0.22)], [1, cn]]); ctx.fill(); }); var wt = D.tw(ctx, z[0], 13, 700), din = w > wt + 16; D.raw(ctx, function(){ D.T(ctx, z[0], din ? x1 + 8 : x1 + w + 7, yy + 0.5, {s: 13, w: 700, c: din ? (dk ? "#0f1b2e" : "#ffffff") : D.nt(ctx, z[3]), a: "left"}); }); });
      D.fit(ctx, eg ? ["même hauteur : f(x) = g(x), ce x est solution de l'équation", "f(x) = g(x) : ce x est solution"] : ec > 0 ? ["le ballon est au-dessus du câble : f(x) > g(x)", "ballon au-dessus : f(x) > g(x)"] : ["le ballon est sous le câble : f(x) < g(x)", "ballon en dessous : f(x) < g(x)"], 24, y1 + 114, W - 48, {s: mob ? 14 : 15, w: 800, c: eg ? D.GREEN : D.INK, a: "left"});
      V.end();
      /* ---- cases et note ---- */
      var ca = on && (t < 9.2 || t > 15.2 && t < 18.5 || t > 21.8 && t < 24), ci = on && (t < 12 || t > 15.2 && t < 18.5 || t > 21.8 && t < 24);
      ro.set(0, eqT); ro.set(1, ca ? "?" : n ? sR.join(" ou ") : "aucune"); ro.set(2, ci ? "?" : n === 2 ? (ap ? "x entre environ " + nz(R[0]) + " et " + nz(R[1]) : "x dans " + iT) : "aucun x"); ro.set(3, "ballon " + nz(vf) + " m ; câble " + nz(vg) + " m");
      if (on) nt(t < 9.2 ? "Trajectoire d'exemple : f(x) = −0,2x² + 2x, x et y en mètres. Le câble relie le haut des deux poteaux : g(x) = 0,2x + 1,6." : t < 15.2 ? "Vérification : f(1) = −0,2 + 2 = 1,8 et g(1) = 0,2 + 1,6 = 1,8. En x = 8, les deux valent 3,2." : t < 18.5 ? "Le nombre de croisements dépend de la droite. Combien en reste-t-il ?" : t < 21.8 ? "La droite touche la courbe en un seul point, le sommet : une seule solution, x = 5." : t < 24 ? "On monte encore le câble d'un mètre." : "Le sommet du ballon est à 5 m, le câble à 6 m : les deux courbes n'ont aucun point commun.");
      else if (st.p === 0 && st.q === 0) nt("Câble au sol : g(x) = 0. Le ballon touche le sol en deux points, x = 0 et x = 10 : ce sont les solutions de f(x) = 0.", "ok");
      else if (n === 2) nt("Deux points d'intersection, donc deux solutions" + (ap ? " (arrondies à 0,01 près)" : "") + ". La réponse est l'abscisse, lue sur l'axe des x, pas la hauteur du croisement.", "ok");
      else if (n === 1) nt("La droite touche la courbe en un seul point : une seule solution. Le ballon n'est jamais strictement au-dessus du câble.", "warn");
      else nt("La droite passe au-dessus de toute la courbe : aucune solution. Descends un poteau pour retrouver un croisement. En Première, un calcul (le discriminant) annonce ce nombre de solutions.", "warn");
    }
    drive(0); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (st.vol){ st.x += dt * 3; if (st.x >= XF){ st.x = XF; st.vol = false; } sync(); st.wake = 5; } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
/* </v8 m4-c01-resolution> */

/* ---------- devine la fonction ---------- */
/* <v8 m4-c01-devine> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : une courbe rouge en pointillés, son équation se complète case par case ; h en orange, k en vert, a en bleu (mêmes couleurs que m4-c03-canonique) */
var M = D.M, H = 620, nz = function(v){ return D.nz(v, 2); };
SFA.sim({
  id:"m4-c01-devine", ch:"c01", tag:"Manipuler",
  titre:"Devine la courbe cachée",
  resume:"Une courbe rouge en pointillés, une équation pleine de « ? » : trouve le sommet, puis l'ouverture, et l'équation se complète.",
  but:"Lis d'abord le sommet de la courbe rouge, puis avance d'un pas à droite et regarde de combien elle monte ou descend. Fais glisser le point noir et la poignée bleue (ou les curseurs) pour recouvrir la courbe rouge, puis essaie une nouvelle courbe.",
  aRetenir:"Dans g(x) = a·f(x − h) + k, le point (h ; k) est le sommet (ou la pointe, ou le point de départ). Un pas à droite de ce point, la courbe a monté de a : elle descend si a est négatif.",
  piege:"Le signe de h trompe : x + 3 = x − (−3), donc h = −3 et la courbe est décalée vers la gauche. Si ta courbe est à l'envers, c'est le signe de a qu'il faut changer.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 28, T0 = 0, G = {}, drag = null, wake = 5, an = null;
    var F = {sq:function(u){ return u * u; }, ab:Math.abs, rt:function(u){ return u < -1e-9 ? NaN : Math.sqrt(Math.max(0, u)); }, cu:function(u){ return u * u * u; }}, NOM = {sq:"sommet", ab:"pointe", rt:"point de départ", cu:"centre"};
    var C1 = {f:"sq", a:2, h:3, k:-2}, C2 = {f:"ab", a:-1.5, h:-3, k:4}, cible = C1, v = {a:1, h:0, k:0};
    var fs = k.select("Fonction de départ f", [["sq", "x²"], ["ab", "|x|"], ["rt", "√x"], ["cu", "x³"]], "sq", function(){ stop("f"); });
    var a = k.slider("a", -3, 3, 0.5, 1, "", function(){ stop("a"); }), h = k.slider("h", -4, 4, 0.5, 0, "", function(){ stop("h"); }), kk = k.slider("k", -4, 4, 0.5, 0, "", function(){ stop("k"); });
    k.button("Nouvelle courbe", function(){ var L = [-2, -1.5, -1, -0.5, 0.5, 1, 1.5, 2], N = [-3, -2, -1, 0, 1, 2, 3], r = function(z){ return z[Math.floor(Math.random() * z.length)]; }, o = cible; demo.stop(); an = null; do { cible = {f:r(["sq", "ab", "rt", "cu"]), a:r(L), h:r(N), k:r(N)}; } while ((cible.h === 0 && cible.k === 0) || (cible.f === o.f && cible.h === o.h)); fs.set("sq"); a.set(1); h.set(0); kk.set(0); lire(); wake = 3; render(); }, true);
    k.button("Montrer la solution", function(){ if (demo.on){ stop(); } an = {t:0, d:{a:v.a, h:v.h, k:v.k}}; fs.set(cible.f); wake = 3; });
    var demo = D.demo(k, function(){ an = null; drive(0); }), ro = k.readouts(["Ta courbe", "Écart moyen entre les deux", "Courbe cachée"]), nt = D.note(k);
    function rd(z){ return Math.round(z * 2) / 2; }
    function lire(){ v = {a:+a.value, h:+h.value, k:+kk.value}; }
    function stop(q){ if (demo.on){ if (q !== "a") a.set(rd(v.a)); if (q !== "h") h.set(rd(v.h)); if (q !== "k") kk.set(rd(v.k)); if (q !== "f") fs.set(cible.f); } demo.stop(); an = null; lire(); wake = 2; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.ease(D.u(t, L[i - 1][0], L[i][0]))); return r; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var d = t >= 14.2; cible = d ? C2 : C1;
      v = d ? {h:va(t, [[18.6, 0], [20, -3]]), k:va(t, [[18.6, 0], [20, 4]]), a:va(t, [[21.9, 1], [23.3, -1.5]])} : {h:va(t, [[5, 0], [6.3, 3]]), k:va(t, [[6.3, 0], [7.4, -2]]), a:va(t, [[10.1, 1], [11.4, 2]])};
      fs.set(cible.f); a.set(rd(v.a)); h.set(rd(v.h)); kk.set(rd(v.k)); }
    var TI = [[0, "Quelle est son équation ?", null],
      [3.4, [["Son sommet : ("], ["3", "OR"], [" ; "], ["−2", "VE"], [")"]], ["on y amène *y* = *x*^{2}"]],
      [8.6, [["Un pas à droite : "], ["elle monte de 2", "BL"]], ["donc *a* = 2"]],
      [14.2, "Une autre, en pointe", null],
      [16.8, [["Sa pointe : ("], ["−3", "OR"], [" ; "], ["4", "VE"], [")"]], ["*x* − (−3) s'écrit *x* + 3"]],
      [20.6, [["Un pas à droite : "], ["elle descend de 1,5", "BL"]], ["donc *a* = −1,5"]],
      [23.8, "Le sommet, puis un pas : trouvée !", ["deux lectures donnent toute l'équation"]]];
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, best = null, bd = 28; if (!A) return; wake = 5;
      (G.p || []).forEach(function(z){ var d = Math.hypot(p.x - z[1], p.y - z[2]); if (d < bd){ bd = d; best = z[0]; } });
      if (type === "move"){ c.cv.style.cursor = best ? "grab" : "default"; return; } if (type === "down" && best){ stop(); drag = best; }
      if (type === "drag" && drag){ if (drag === "s"){ h.set(D.clamp(rd(A.ix(p.x)), -4, 4)); kk.set(D.clamp(rd(A.iy(p.y)), -4, 4)); } else a.set(D.clamp(rd(A.iy(p.y) - v.k), -3, 3)); lire(); }
      if (type === "up") drag = null; render(); });
    /* ---- équation : q = {a, h, k} ; une valeur null s'écrit « ? » ---- */
    function dans(z){ return z == null ? ["*x* − ", ["?", "OR"]] : z === 0 ? ["*x*"] : ["*x*", [(z > 0 ? " − " : " + ") + nz(Math.abs(z)), "OR"]]; }
    function eq(f, q){ var L = ["*y* = "], d = dans(q.h), nu = q.h === 0; if (q.a === 0){ L.push([nz(q.k == null ? 0 : q.k), "VE"]); return L; }
      if (q.a == null) L.push(["?", "BL"], " "); else if (q.a !== 1) L.push([q.a === -1 ? "−" : nz(q.a), "BL"]);
      if (f === "ab") L = L.concat(["|"], d, ["|"]); else if (f === "rt") L.push({q:d}); else if (nu) L.push("*x*^{" + (f === "sq" ? 2 : 3) + "}"); else L.push({p:d, e:f === "sq" ? "2" : "3"});
      if (q.k == null) L.push(" + ", ["?", "VE"]); else if (q.k) L.push([(q.k < 0 ? " − " : " + ") + nz(Math.abs(q.k)), "VE"]); return L; }
    function plat(L){ return L.map(function(q){ return typeof q === "string" ? q : q.p ? "(" + plat(q.p) + ")" + (q.e === "2" ? "²" : "³") : q.q ? "√(" + plat(q.q) + ")" : q[0]; }).join("").replace(/\*/g, "").replace("^{2}", "²").replace("^{3}", "³").replace("√(x)", "√x"); }
    function ecart(f, q){ var s = 0, n = 0, x, u, w; for (x = -6; x <= 6.001; x += 0.25){ u = cible.a * F[cible.f](x - cible.h) + cible.k; w = q.a * F[f](x - q.h) + q.k; if (isNaN(u) && isNaN(w)) continue; s += isNaN(u) || isNaN(w) ? 3 : Math.min(3, Math.abs(u - w)); n++; } return s / n; }
    /* ---- dessin ---- */
    function trace(ctx, A, f, q, x0, x1, col, w, dash){ var P = [], R = [], i, x, y; for (i = 0; i <= 260; i++){ x = x0 + (x1 - x0) * i / 260; y = q.a * F[f](x - q.h) + q.k; if (isNaN(y)){ continue; } P.push([A.X(x), A.Y(y)]); } if (f === "ab" || f === "rt"){ if (q.h > x0 && q.h < x1){ P.push([A.X(q.h), A.Y(q.k)]); P.sort(function(m, n){ return m[0] - n[0]; }); } }
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(A.L - 2, A.T - 2, A.R - A.L + 4, A.B - A.T + 4); ctx.clip(); }); if (P.length > 1) M.line(ctx, P, col, w, dash); ctx.restore(); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t, ti = D.titre(t, TI), mob = W < 420, f = on ? cible.f : fs.value, d2 = t >= 14.2, q = {a:rd(v.a), h:rd(v.h), k:rd(v.k)}, err = ecart(f, on || an ? q : v), ok = err < 0.005, t1 = d2 ? 16.8 : 3.4, t2 = d2 ? 20.6 : 8.6, t3 = d2 ? 23.4 : 11.5;
      var al = on ? Math.min(d2 ? D.u(t, 14.2, 14.6) : 1, d2 ? 1 - D.u(t, 27.6, 28) : 1 - D.u(t, 13.9, 14.2)) : 1;
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, ti[1], ti[2], D.u(t, ti[0] - 0.05, ti[0] + 0.25)); else if (ok) M.head(ctx, W, [["Trouvée : ta courbe la recouvre", "RO"]], ["essaie une nouvelle courbe"]); else M.head(ctx, W, "Recouvre la courbe rouge", f !== cible.f ? ["compare d'abord la forme : *x*^{2}, |*x*|, √*x* ou *x*^{3}"] : rd(v.h) !== cible.h || rd(v.k) !== cible.k ? ["amène le point noir sur son " + NOM[f], "place d'abord le point noir"] : ["le point est bien placé : règle maintenant *a*", "règle maintenant *a*"]);
      ctx.save(); ctx.globalAlpha *= al;
      /* l'équation : en démo, celle de la courbe rouge qui se complète ; sinon, celle de ta courbe */
      M.eq(ctx, on ? eq(cible.f, {a:t >= t2 + 0.5 ? cible.a : null, h:t >= t1 ? cible.h : null, k:t >= t1 ? cible.k : null}) : eq(f, an ? q : v), W / 2, 114, {s:mob ? 35 : 42, mx:W - 36});
      var T = 176, Bt = H - 54, L = 22, R = W - 30, U = Math.min((Bt - T) / 12.4, (R - L) / 11.2), hx = (R - L) / U / 2, hy = (Bt - T) / U / 2, i, gx = [], gy = [];
      /* repères de lecture : point (h ; k) de la courbe rouge en démo, le tien sinon */
      var ph = on ? cible : v, lu = on ? D.u(t, t1, t1 + 0.35) : 1, hb = ph.k > 0 || (ph.k === 0 && ph.a > 0) ? 1 : -1, kg = ph.h < 0 ? 1 : -1, px = function(z){ return (L + R) / 2 + z * U; }, py = function(z){ return (T + Bt) / 2 - z * U; };
      function pres(z){ var e, w; for (e = -0.45; e < 0.5; e += 0.15){ w = cible.a * F[cible.f](z + e - cible.h) + cible.k; if (w > -0.95 && w < 0.1) return true; } return false; }
      /* cases à laisser libres : le pas à droite et sa valeur */
      var hR = on ? cible.h : v.h, kR = on ? cible.k : v.k, aR = on ? cible.a : v.a, vp = on ? D.u(t, t2, t2 + 0.4) : 1, ls = mob ? 18 : 20, sx = px(hR), sy = py(kR), x1 = px(hR + 1), y1 = D.clamp(py(kR + aR), T, Bt), tA = (aR > 0 ? "+" : "") + nz(rd(aR)), wA = M.w(ctx, tA, ls), dr = x1 + 14 + wA < W - 4, yA = aR > 0.9 || aR < -0.9 ? (sy + y1) / 2 : y1 + (aR > 0 ? -10 : 10); if (!dr) yA = y1 + (aR > 0 ? -18 : 18);
      function libre(x, y){ return vp <= 0 || x + 11 < sx - 9 || x - 11 > x1 + 14 + wA || y + 9 < Math.min(sy - 12, y1 - 10, yA - 10) || y - 9 > Math.max(sy + 23, y1 + 10, yA + 10); }
      for (i = -Math.floor(hx); i <= hx; i++) gx.push([i, i % 2 || !i || pres(i) || !libre(px(i), py(0) + 15) || (lu > 0 && hb > 0 && Math.abs(i - ph.h) < 1.01) ? null : D.fx(i, 0)]); for (i = -6; i <= 6; i++) gy.push([i, i % 2 || !i || !libre(px(0) - 17, py(i)) || (lu > 0 && Math.abs(i - ph.k) < (kg < 0 ? 1.01 : 0.6)) ? null : D.fx(i, 0)]);
      var A = G.A = M.axes(ctx, {L:L, R:R, T:T, B:Bt, x0:-hx, x1:hx, y0:-hy, y1:hy, quad:true, xt:gx, yt:gy, nx:"*x*", ny:"*y*"}), X0 = A.X(0), Y0 = A.Y(0), hX = A.X(ph.h), kY = A.Y(ph.k);
      if (lu > 0){ ctx.save(); ctx.globalAlpha *= lu; if (ph.k) M.line(ctx, [[hX, Y0], [hX, kY]], "VE", 1.6, [5, 4]); if (ph.h) M.line(ctx, [[X0, kY], [hX, kY]], "OR", 1.6, [5, 4]);
        if (ph.h){ M.line(ctx, [[X0, Y0], [hX, Y0]], "OR", 4); M.T(ctx, nz(rd(ph.h)), hX, Y0 + hb * 18, {s:ls, c:"OR", a:"center"}); } if (ph.k){ M.line(ctx, [[X0, Y0], [X0, kY]], "VE", 4); M.T(ctx, nz(rd(ph.k)), X0 + kg * 12, kY, {s:ls, c:"VE", a:kg > 0 ? "left" : "right"}); } ctx.restore(); }
      /* la courbe cachée, en rouge, puis la tienne en noir, qui se trace, glisse et s'ouvre */
      var fin = ok && (!on || t > t3); trace(ctx, A, cible.f, cible, -hx, hx, "RO", fin ? 4.2 : 3.4, fin ? null : [9, 6]);
      var w0 = d2 ? 14.5 : 0.3, gg = on ? D.ease(D.u(t, w0, w0 + 1.7)) : 1; if (gg > 0.01 && !fin) trace(ctx, A, f, v, -hx, -hx + 2 * hx * gg, "EN", 2.8);
      if (on && gg < 1 && gg > 0){ var xe = -hx + 2 * hx * gg, ye = v.a * F[f](xe - v.h) + v.k; if (Math.abs(ye) < hy) M.pt(ctx, A.X(xe), A.Y(ye), "EN", 5); }
      /* un pas à droite : la courbe a monté de a */
      G.p = [];
      if (vp > 0){ ctx.save(); ctx.globalAlpha *= Math.min(1, vp * 1.5); M.fl(ctx, sx, sy, x1, sy, "GR", 1.8, 8); M.T(ctx, "1", (sx + x1) / 2, sy + (aR > 0 ? 14 : -14), {s:16, c:"GR", a:"center"}); if (Math.abs(aR) > 0.02) M.fl(ctx, x1, sy, x1, D.lerp(sy, y1, vp), "BL", 3.2, 11); M.T(ctx, tA, dr ? x1 + 11 : Math.min(x1 - wA / 2, W - 6 - wA), yA, {s:ls, c:"BL"}); ctx.restore();
        if (!on){ M.poi(ctx, x1, y1, "BL", 7); G.p.push(["a", x1, y1]); } }
      if (on){ if (lu > 0) M.pt(ctx, A.X(cible.h), A.Y(cible.k), "RO", 6.5); if (gg >= 1) M.pt(ctx, A.X(v.h), A.Y(v.k), "EN", lu > 0 ? 4.5 : 6); } else { M.poi(ctx, A.X(v.h), A.Y(v.k), "EN", 8.5, T0); G.p.push(["s", A.X(v.h), A.Y(v.k)]); }
      ctx.restore(); M.leg(ctx, W, H - 22, [["*a* : ouverture", "BL"], ["*h* : abscisse", "OR"], ["*k* : ordonnée", "VE"]], mob ? 14 : 16.5); V.end();
      /* cases et note */
      var tr = on ? t >= t3 : ok || !!an; ro.set(0, plat(eq(f, q))); ro.set(1, D.nz(err, 2).replace(/^0$/, ok ? "0" : "≈ 0")); ro.set(2, tr ? plat(eq(cible.f, cible)) : "?");
      nt(on ? "En rouge, la courbe à trouver ; en noir, la fonction de départ que l'on déplace." : ok ? "Les deux courbes sont confondues : l'équation de la courbe cachée est " + plat(eq(cible.f, cible)) + "." : q.a === 0 ? "Avec a = 0, il ne reste qu'une droite horizontale : choisis a différent de 0." : "Écart moyen : " + D.nz(err, 2) + ". Mesuré de x = −6 à x = 6 (chaque écart compte pour 3 au plus), il vaut 0 quand les deux courbes sont confondues.", ok && !on ? "ok" : ""); }
    drive(0); k.draw(function(){ if (!demo.on && !an) lire(); wake = 2; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); }
      else if (an){ an.t += dt; var u = D.ease(D.u(an.t, 0, 1.4)); v = {a:D.lerp(an.d.a, cible.a, u), h:D.lerp(an.d.h, cible.h, u), k:D.lerp(an.d.k, cible.k, u)}; a.set(rd(v.a)); h.set(rd(v.h)); kk.set(rd(v.k)); if (an.t > 1.5){ an = null; a.set(cible.a); h.set(cible.h); kk.set(cible.k); lire(); wake = 3; } render(); }
      else if ((wake -= dt) > 0 || drag) render(); }).play();
  }
});
})();
/* </v8 m4-c01-devine> */
})();
